# Changed — Bundle Modifications Report (Part 018 / 080)

- **Updated at**: `2026-12-17T01:00 JST`
- **Part**: `18 / 80` (**294** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 017](part-017.md) · [Part 019 →](part-019.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/343.js` (f5x29.8b65fa83 → kqlyxh.90a31328 · continued)

- **File**: `bundles/bloxd.io/chunks/js/343.js` (107 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2)

#### 87. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1336-L1338` → after: `L10663-L10687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R10663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L10663-L10687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L10663-L10687) · [Before (L1336-L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1336-L1338)

```diff
-       invSwap(DD, JD) {
-         const FD = this.core.jDD(DD, JD);
-         return this.afterCall(), FD
+       async deserializeAndPreloadCanvasEvents(II, JI) {
+         if (!this.canvasEventMap.has(JI)) {
+           const iI = {
+             isUnchanged: !0
+           };
+           if ("commands" in II) {
+             const pI = await Promise.all(II.commands.map((async II => {
+               const JI = await Promise.all(II.args.map(Iw(this.imageMap, null, iI)));
+               return {
+                 ...II,
+                 args: JI
+               }
+             })));
+             !1 === iI.isUnchanged && this.canvasEventMap.set(JI, {
+               ...II,
+               commands: pI
+ ... (9 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1340-L1342` → after: `L10689-L10850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R10689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L10689-L10850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L10689-L10850) · [Before (L1340-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1340-L1342)

```diff
-       invMove(DD, JD, FD) {
-         const kD = this.core.uDD(DD, JD, FD);
-         return this.afterCall(), kD
+       applyIncremental(II, JI) {
+         var iI, pI, rI;
+         const {
+           data: mI
+         } = II;
+         switch (mI.source) {
+           case WE.Mutation:
+             try {
+               this.applyMutation(mI, JI)
+             } catch (EI) {
+               this.warn(`Exception in mutation ${EI.message||EI}`, mI)
+             }
+             break;
+           case WE.Drag:
+           case WE.TouchMove:
+           case WE.MouseMove:
+ ... (146 more added lines; see GitHub link above)
```

#### 89. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1344-L1346` → after: `L10852-L11020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R10852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L10852-L11020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L10852-L11020) · [Before (L1344-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1344-L1346)

```diff
-       invQuickMove(DD, JD, FD, kD) {
-         const sD = this.core.pDD(DD, JD, FD, kD);
-         return this.afterCall(), sD
+       applyMutation(II, JI) {
+         if (this.config.useVirtualDom && !this.usingVirtualDom && JI && (this.usingVirtualDom = !0, sm(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
+           for (const wI in this.legacy_missingNodeRetryMap) try {
+             const II = this.legacy_missingNodeRetryMap[wI],
+               JI = fm(II.node, this.virtualDom, this.mirror);
+             JI && (II.node = JI)
+           } catch (gI) {
+             this.warn(gI)
+           }
+         const iI = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
+         II.removes = II.removes.filter((JI => !!iI.YG(JI.id) || (this.warnNodeNotFound(II, JI.id), !1))), II.removes.forEach((JI => {
+           var pI;
+           const rI = iI.YG(JI.id);
+           if (!rI) return;
+           let mI = iI.YG(JI.parentId);
+           if (!mI) return this.warnNodeNotFound(II, JI.parentId);
+ ... (153 more added lines; see GitHub link above)
```

#### 90. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1348-L1350` → after: `L11022-L11043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R11022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L11022-L11043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L11022-L11043) · [Before (L1348-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1348-L1350)

```diff
-       invRemove(DD, JD, FD) {
-         const kD = this.core.zDD(DD, JD, FD);
-         return this.afterCall(), kD
+       applyScroll(II, JI) {
+         var iI, pI;
+         const rI = this.mirror.YG(II.id);
+         if (!rI) return this.debugNodeNotFound(II, II.id);
+         const mI = this.mirror.getMeta(rI);
+         if (rI === this.iframe.contentDocument) null == (iI = this.iframe.contentWindow) || iI.scrollTo({
+           top: II.y,
+           left: II.x,
+           behavior: JI ? "auto" : "smooth"
+         });
+         else if ((null == mI ? void 0 : mI.type) === tE.Document) null == (pI = rI.defaultView) || pI.scrollTo({
+           top: II.y,
+           left: II.x,
+           behavior: JI ? "auto" : "smooth"
+         });
+         else try {
+ ... (6 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1352-L1354` → after: `L11045-L11050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R11045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L11045-L11050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L11045-L11050) · [Before (L1352-L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1352-L1354)

```diff
-       invEnchant(DD, JD, FD, kD, sD) {
-         const UD = this.core.dDD(DD, JD, FD, kD, sD);
-         return this.afterCall(), UD
+       applyInput(II) {
+         const JI = this.mirror.YG(II.id);
+         if (!JI) return this.debugNodeNotFound(II, II.id);
+         try {
+           JI.checked = II.isChecked, JI.value = II.text
+         } catch (iI) {}
```

#### 92. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1356-L1358` → after: `L11052-L11078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R11052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L11052-L11078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L11052-L11078) · [Before (L1356-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1356-L1358)

```diff
-       craft(DD, JD, FD) {
-         const kD = this.core.craft(DD, JD, FD);
-         return this.afterCall(), kD
+       applySelection(II) {
+         try {
+           const JI = new Set,
+             iI = II.Lk.map((II => {
+               let {
+                 start: iI,
+                 startOffset: pI,
+                 end: rI,
+                 endOffset: mI
+               } = II;
+               const EI = this.mirror.YG(iI),
+                 gI = this.mirror.YG(rI);
+               if (!EI || !gI) return;
+               const wI = new Range;
+               wI.setStart(EI, pI), wI.setEnd(gI, mI);
+               const MI = EI.ownerDocument,
+ ... (11 more added lines; see GitHub link above)
```

#### 93. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1360-L1362` → after: `L11080-L11083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R11080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L11080-L11083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L11080-L11083) · [Before (L1360-L1362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1360-L1362)

```diff
-       salvage(DD, JD, FD) {
-         const kD = this.core.salvage(DD, JD, FD);
-         return this.afterCall(), kD
+       applyStyleSheetMutation(II) {
+         var JI;
+         let iI = null;
+         II.styleId ? iI = this.styleMirror.getStyle(II.styleId) : II.id && (iI = (null == (JI = this.mirror.YG(II.id)) ? void 0 : JI.sheet) || null), iI && (II.source === WE.StyleSheetRule ? this.applyStyleSheetRule(II, iI) : II.source === WE.StyleDeclaration && this.applyStyleDe … [truncated]
```

#### 94. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1364-L1366` → after: `L11085-L11122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R11085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L11085-L11122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L11085-L11122) · [Before (L1364-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1364-L1366)

```diff
-       selectSlot(DD) {
-         const JD = this.core.EDD(DD);
-         return this.afterCall(), JD
+       applyStyleSheetRule(II, JI) {
+         var iI, pI, rI, mI;
+         if (null == (iI = II.adds) || iI.forEach((II => {
+             let {
+               rule: iI,
+               index: pI
+             } = II;
+             try {
+               if (Array.isArray(pI)) {
+                 const {
+                   positions: II,
+                   index: rI
+                 } = cE(pI), mI = yE(JI.cssRules, II);
+                 null == mI || mI.insertRule(iI, rI)
+               } else {
+                 const II = void 0 === pI ? void 0 : Math.min(pI, JI.cssRules.length);
+ ... (22 more added lines; see GitHub link above)
```

#### 95. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1368-L1370` → after: `L11124-L11132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R11124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L11124-L11132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L11124-L11132) · [Before (L1368-L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1368-L1370)

```diff
-       closeChest() {
-         const DD = this.core.Y_();
-         return this.afterCall(), DD
+       applyStyleDeclaration(II, JI) {
+         if (II.set) {
+           const iI = yE(JI.rules, II.index);
+           (null == iI ? void 0 : iI.style) && iI.style.setProperty(II.set.property, II.set.value, II.set.priority)
+         }
+         if (II.remove) {
+           const iI = yE(JI.rules, II.index);
+           (null == iI ? void 0 : iI.style) && iI.style.removeProperty(II.remove.property)
+         }
```

#### 96. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1372-L1374` → after: `L11134-L11154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R11134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L11134-L11154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L11134-L11154) · [Before (L1372-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1372-L1374)

```diff
-       itemAttributesBatch(DD) {
-         const JD = this.core.tDD(DD);
-         return this.afterCall(), JD
+       applyAdoptedStyleSheet(II) {
+         var JI;
+         const iI = this.mirror.YG(II.id);
+         if (!iI) return;
+         null == (JI = II.styles) || JI.forEach((II => {
+           var JI;
+           let pI = null,
+             rI = null;
+           if (KE(iI) ? rI = (null == (JI = iI.ownerDocument) ? void 0 : JI.defaultView) || null : "#document" === iI.nodeName && (rI = iI.defaultView), rI) try {
+             pI = new rI.CSSStyleSheet, this.styleMirror.add(pI, II.styleId), this.applyStyleSheetRule({
+               source: WE.StyleSheetRule,
+               adds: II.rules
+             }, pI)
+           } catch (mI) {}
+         }));
+         let pI = 0;
+ ... (5 more added lines; see GitHub link above)
```

#### 97. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1376-L1378` → after: `L11156-L11174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R11156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L11156-L11174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L11156-L11174) · [Before (L1376-L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1376-L1378)

```diff
-       itemNames() {
-         const DD = this.core.hK();
-         return this.afterCall(), DD
+       legacy_resolveMissingNode(II, JI, iI, pI) {
+         const {
+           previousId: rI,
+           nextId: mI
+         } = pI, EI = rI && II[rI], gI = mI && II[mI];
+         if (EI) {
+           const {
+             node: pI,
+             mutation: rI
+           } = EI;
+           JI.insertBefore(pI, iI), delete II[rI.node.id], delete this.legacy_missingNodeRetryMap[rI.node.id], (rI.previousId || rI.nextId) && this.legacy_resolveMissingNode(II, JI, pI, rI)
+         }
+         if (gI) {
+           const {
+             node: pI,
+             mutation: rI
+ ... (3 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1380-L1382` → after: `L11176-L11185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R11176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L11176-L11185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L11176-L11185) · [Before (L1380-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1380-L1382)

```diff
-       blockProps() {
-         const DD = this.core.T_();
-         return this.afterCall(), DD
+       moveAndHover(II, JI, iI, pI, rI) {
+         const mI = this.mirror.YG(iI);
+         if (!mI) return this.debugNodeNotFound(rI, iI);
+         const EI = ZE(mI, this.iframe),
+           gI = II * EI.absoluteScale + EI.x,
+           wI = JI * EI.absoluteScale + EI.y;
+         this.mouse.style.left = `${gI}px`, this.mouse.style.top = `${wI}px`, pI || this.drawMouseTail({
+           x: gI,
+           y: wI
+         }), this.hoverElements(mI)
```

#### 99. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1384-L1386` → after: `L11187-L11201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R11187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L11187-L11201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L11187-L11201) · [Before (L1384-L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1384-L1386)

```diff
-       itemProps() {
-         const DD = this.core.eDD();
-         return this.afterCall(), DD
+       drawMouseTail(II) {
+         if (!this.mouseTail) return;
+         const {
+           lineCap: JI,
+           lineWidth: iI,
+           strokeStyle: pI,
+           duration: rI
+         } = !0 === this.config.mouseTail ? Mw : Object.assign({}, Mw, this.config.mouseTail), mI = () => {
+           if (!this.mouseTail) return;
+           const II = this.mouseTail.getContext("2d");
+           II && this.tailPositions.length && (II.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), II.beginPath(), II.lineWidth = iI, II.lineCap = JI, II.strokeStyle = pI, II.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((JI => I … [truncated]
+         };
+         this.tailPositions.push(II), mI(), setTimeout((() => {
+           this.tailPositions = this.tailPositions.filter((JI => JI !== II)), mI()
+         }), rI / this.speedService.state.context.timer.speed)
```

#### 100. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1388-L1390` → after: `L11203-L11209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R11203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L11203-L11209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L11203-L11209) · [Before (L1388-L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1388-L1390)

```diff
-       salvageRecipe(DD) {
-         const JD = this.core.mDD(DD);
-         return this.afterCall(), JD
+       hoverElements(II) {
+         var JI;
+         null == (JI = this.lastHoveredRootNode || this.iframe.contentDocument) || JI.querySelectorAll(".\\:hover").forEach((II => {
+           II.classList.remove(":hover")
+         })), this.lastHoveredRootNode = II.getRootNode();
+         let iI = II;
+         for (; iI;) iI.classList && iI.classList.add(":hover"), iI = iI.parentElement
```

#### 101. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1392-L1394` → after: `L11211-L11212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R11211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L11211-L11212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L11211-L11212) · [Before (L1392-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1392-L1394)

```diff
-       craftingView(DD, JD, FD) {
-         const kD = this.core.P_(DD, JD, FD);
-         return this.afterCall(), kD
+       isUserInteraction(II) {
+         return II.type === bE.IncrementalSnapshot && (II.data.source > WE.Mutation && II.data.source <= WE.Input)
```

#### 102. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1396-L1398` → after: `L11214-L11219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R11214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L11214-L11219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L11214-L11219) · [Before (L1396-L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1396-L1398)

```diff
-       directorView() {
-         const DD = this.core.I6();
-         return this.afterCall(), DD
+       backToNormal() {
+         this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
+           type: "BACK_TO_NORMAL"
+         }), this.emitter.emit(sE.SkipEnd, {
+           speed: this.speedService.state.context.normalSpeed
+         }))
```

#### 103. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1400-L1402` → after: `L11221-L11222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R11221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L11221-L11222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L11221-L11222) · [Before (L1400-L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1400-L1402)

```diff
-       directorDefaultPose() {
-         const DD = this.core.l_();
-         return this.afterCall(), DD
+       warnNodeNotFound(II, JI) {
+         this.warn(`Node with id '${JI}' not found. `, II)
```

#### 104. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1404-L1406` → after: `L11224-L11225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R11224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L11224-L11225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L11224-L11225) · [Before (L1404-L1406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1404-L1406)

```diff
-       directorEntity(DD) {
-         const JD = this.core.Q_(DD);
-         return this.afterCall(), JD
+       warnCanvasMutationFailed(II, JI) {
+         this.warn("Has error on canvas update", JI, "canvas mutation:", II)
```

#### 105. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1408-L1410` → after: `L11227-L11228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R11227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L11227-L11228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L11227-L11228) · [Before (L1408-L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1408-L1410)

```diff
-       directorPose(DD, JD, FD, kD, sD, UD) {
-         const xD = this.core.A_(DD, JD, FD, kD, sD, UD);
-         return this.afterCall(), xD
+       debugNodeNotFound(II, JI) {
+         this.debug(`Node with id '${JI}' not found. `, II)
```

#### 106. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1412-L1414` → after: `L11230-L11234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R11230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L11230-L11234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L11230-L11234) · [Before (L1412-L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1412-L1414)

```diff
-       passTimings(DD) {
-         const JD = this.core.GDD(DD);
-         return this.afterCall(), JD
+       warn() {
+         if (this.config.showWarning) {
+           for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
+           this.config.logger.warn(ww, ...JI)
+         }
```

#### 107. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1416-L1418` → after: `L11236-L11240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R11236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L11236-L11240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/343.js#L11236-L11240) · [Before (L1416-L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/343.js#L1416-L1418)

```diff
-       drawCensus() {
-         const DD = this.core.H6();
-         return this.afterCall(), DD
+       debug() {
+         if (this.config.showDebug) {
+           for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
+           this.config.logger.log(ww, ...JI)
+         }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/344.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/344.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5)

#### 1. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L4-L8` → after: `L5-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L5-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/344.js#L5-L24) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/344.js#L4-L8)

```diff
-   43855: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => uD,
-       d: () => dD,
-       e: () => xD
+   44125: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       FirebaseError: () => pI.d,
+       SDK_VERSION: () => pI.g,
+       _DEFAULT_ENTRY_NAME: () => pI.h,
+       bY: () => pI.l,
+       _addOrOverwriteComponent: () => pI.m,
+       _apps: () => pI.n,
+       _clearComponents: () => pI.q,
+       _components: () => pI.u,
+       _getProvider: () => pI.w,
+       _registerComponent: () => pI.z,
+       _removeServiceInstance: () => pI.D,
+       deleteApp: () => pI.E,
+       getApp: () => pI.J,
+       getApps: () => pI.H,
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L10-L1123` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/344.js#L26-L27) · [Before (L10-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/344.js#L10-L1123)

```diff
-     var kD = FD(43861),
-       sD = FD(7543),
-       UD = FD(43868);
- 
-     function xD(DD) {
-       return DD.payloadKind === sD.xc.Msgpack ? (0, kD.e)(DD.payload) : void 0
-     }
- 
-     function dD(DD, JD) {
-       if (JD.payloadKind === sD.xc.Bytes || JD.payloadKind === sD.xc.MsgpackBin) return (0, UD.c)(DD, JD.payload)
-     }
- 
-     function uD(DD) {
-       return null !== DD && "object" === typeof DD
-     }
-   },
- ... (1098 more removed lines; see GitHub link above)
+     var pI = iI(44130);
+     (0, pI.O)("firebase", "9.23.0", "app")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/345.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/345.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89)

#### 1. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/345.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/345.js#L4)

```diff
-   44033: (DD, JD, FD) => {
+   44142: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L6-L7` → after: `L7-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L7-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/345.js#L7-L30) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/345.js#L6-L7)

```diff
-       b: () => sD,
-       d: () => UD
+       B: () => CI,
+       F: () => VI,
+       J: () => xI,
+       L: () => uI,
+       N: () => kI,
+       O: () => SI,
+       P: () => PI,
+       R: () => LI,
+       U: () => nI,
+       V: () => HI,
+       Y: () => qI,
+       Z: () => DI,
+       ab: () => XI,
+       c: () => eI,
+       e: () => yI,
+       eb: () => AI,
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L9` → after: `L32-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L32-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/345.js#L32-L196) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/345.js#L9)

```diff
-     let kD = Number.NEGATIVE_INFINITY;
+     const pI = function(II) {
+         const JI = [];
+         let iI = 0;
+         for (let pI = 0; pI < II.length; pI++) {
+           let rI = II.charCodeAt(pI);
+           rI < 128 ? JI[iI++] = rI : rI < 2048 ? (JI[iI++] = rI >> 6 | 192, JI[iI++] = 63 & rI | 128) : 55296 === (64512 & rI) && pI + 1 < II.length && 56320 === (64512 & II.charCodeAt(pI + 1)) ? (rI = 65536 + ((1023 & rI) << 10) + (1023 & II.charCodeAt(++pI)), JI[iI++] = rI >> 1 … [truncated]
+         }
+         return JI
+       },
+       rI = {
+         byteToCharMap_: null,
+         charToByteMap_: null,
+         byteToCharMapWebSafe_: null,
+         charToByteMapWebSafe_: null,
+         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
+         get ENCODED_VALS() {
+ ... (149 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L12` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/345.js#L199) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/345.js#L12)

```diff
-       kD = performance.now()
+       return "undefined" !== typeof navigator && "string" === typeof navigator.userAgent ? navigator.userAgent : ""
```

#### 5. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L15-L16` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/345.js#L202-L203) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/345.js#L15-L16)

```diff
-     function UD(DD, JD) {
-       return JD - kD <= DD
+     function DI() {
+       return "undefined" !== typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(PI())
```

#### 6. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L18-L32` → after: `L205-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L205-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/345.js#L205-L208) · [Before (L18-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/345.js#L18-L32)

```diff
-   },
-   44009: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => kD
-     });
-     const kD = {
-       stop: () => kD,
-       fade: () => kD,
-       rate: () => kD,
-       getVolume: () => 0,
-       getRelativeVolume: () => 0,
-       setRelativeVolume: () => kD,
-       setPannerAttr: () => kD,
-       setPosition: () => kD,
-       setMuffle: () => kD
+ 
+     function LI() {
+       const II = "object" === typeof chrome ? chrome.runtime : "object" === typeof browser ? browser.runtime : void 0;
+       return "object" === typeof II && void 0 !== II.id
```

#### 7. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L47-L48` → after: `L211-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L211-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/345.js#L211-L220) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/345.js#L47-L48)

```diff
-     function uD(DD) {
-       xD = !0;
+     function XI() {
+       return "object" === typeof navigator && "ReactNative" === navigator.product
+     }
+ 
+     function HI() {
+       const II = PI();
+       return II.indexOf("MSIE ") >= 0 || II.indexOf("Trident/") >= 0
+     }
+ 
+     function qI() {
```

#### 8. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L50-L52` → after: `L222-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L222-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/345.js#L222-L224) · [Before (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/345.js#L50-L52)

```diff
-         DD()
-       } finally {
-         xD = !1
+         return "object" === typeof indexedDB
+       } catch (II) {
+         return !1
```

#### 9. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L57-L69` → after: `L283-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L283-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/345.js#L283-L361) · [Before (L57-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/345.js#L57-L69)

```diff
-       if (xD) return !1;
-       switch (DD) {
-         case kD.Q.MouseDown:
-         case kD.Q.MouseUp:
-         case kD.Q.TouchStart:
-         case kD.Q.TouchEnd:
-         case kD.Q.TouchCancel:
-         case kD.Q.TouchButton:
-           return !0;
-         case kD.Q.KeyDown:
-         case kD.Q.KeyUp:
-           return 0 === (JD & sD.f.Repeat) && !(0, UD.d)(document.activeElement);
-         default:
+       if (II === JI) return !0;
+       const iI = Object.keys(II),
+         pI = Object.keys(JI);
+       for (const rI of iI) {
+         if (!pI.includes(rI)) return !1;
+         const iI = II[rI],
+           mI = JI[rI];
+         if (FI(iI) && FI(mI)) {
+           if (!CI(iI, mI)) return !1
+         } else if (iI !== mI) return !1
+       }
+       for (const rI of pI)
+         if (!iI.includes(rI)) return !1;
+       return !0
+     }
+ 
+ ... (63 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L75-L77` → after: `L405-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L405-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/345.js#L405-L412) · [Before (L75-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/345.js#L75-L77)

```diff
-       dD || (dD = !0, queueMicrotask((() => {
-         dD = !1, DD()
-       })))
+       let JI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oI;
+       const iI = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jI) * Math.pow(JI, II),
+         pI = Math.round(sI * iI * (Math.random() - .5) * 2);
+       return Math.min(fI, iI + pI)
+     }
+ 
+     function SI(II) {
+       return II && II._delegate ? II._delegate : II
```

#### 11. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L80-L86` → after: `L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/345.js#L415) · [Before (L80-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/345.js#L80-L86)

```diff
-   44120: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => kD
-     });
-     const kD = 2e3
-   },
-   44131: (DD, JD, FD) => {
+   44130: (II, JI, iI) => {
```

#### 12. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L88-L90` → after: `L417-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L417-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/345.js#L417-L434) · [Before (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/345.js#L88-L90)

```diff
-       c: () => xD,
-       d: () => UD,
-       g: () => sD
+       d: () => mI.i,
+       g: () => xJ,
+       h: () => zI,
+       l: () => iJ,
+       m: () => pJ,
+       n: () => IJ,
+       q: () => gJ,
+       u: () => JJ,
+       w: () => mJ,
+       z: () => rJ,
+       D: () => EJ,
+       E: () => DJ,
+       J: () => eJ,
+       H: () => PJ,
+       K: () => kJ,
+       N: () => XJ,
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L92` → after: `L436-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L436-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/345.js#L436-L490) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/345.js#L92)

```diff
-     let kD = null;
+     var pI = iI(44133),
+       rI = iI(44150),
+       mI = iI(44142);
+     let EI, gI;
+     const wI = new WeakMap,
+       MI = new WeakMap,
+       uI = new WeakMap,
+       xI = new WeakMap,
+       kI = new WeakMap;
+     let eI = {
+       get(II, JI, iI) {
+         if (II instanceof IDBTransaction) {
+           if ("done" === JI) return MI.get(II);
+           if ("objectStoreNames" === JI) return II.objectStoreNames || uI.get(II);
+           if ("store" === JI) return iI.objectStoreNames[1] ? void 0 : iI.objectStore(iI.objectStoreNames[0])
+         }
+ ... (39 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L95` → after: `L493-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L493-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/345.js#L493-L624) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/345.js#L95)

```diff
-       kD = DD
+       if (II instanceof IDBRequest) return function(II) {
+         const JI = new Promise(((JI, iI) => {
+           const pI = () => {
+               II.removeEventListener("success", rI), II.removeEventListener("error", mI)
+             },
+             rI = () => {
+               JI(LI(II.result)), pI()
+             },
+             mI = () => {
+               iI(II.error), pI()
+             };
+           II.addEventListener("success", rI), II.addEventListener("error", mI)
+         }));
+         return JI.then((JI => {
+           JI instanceof IDBCursor && wI.set(JI, II)
+         })).catch((() => {})), kI.set(JI, II), JI
+ ... (116 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L99` → after: `L628-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L628-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/345.js#L628-L644) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/345.js#L99)

```diff
-       kD === DD && (kD = null)
+       const JI = II.name;
+       if (JJ.has(JI)) return nI.debug(`There were multiple attempts to register component ${JI}.`), !1;
+       JJ.set(JI, II);
+       for (const iI of IJ.values()) iJ(iI, II);
+       return !0
+     }
+ 
+     function mJ(II, JI) {
+       const iI = II.container.getProvider("heartbeat").getImmediate({
+         optional: !0
+       });
+       return iI && iI.triggerHeartbeat(), II.container.getProvider(JI)
+     }
+ 
+     function EJ(II, JI) {
+       let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : zI;
+ ... (1 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L104` → after: `L750-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L750-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/345.js#L750-L761) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/345.js#L104)

```diff
-       null === (DD = kD) || void 0 === DD || DD()
+       let mI = null !== (rI = BI[II]) && void 0 !== rI ? rI : II;
+       iI && (mI += `-${iI}`);
+       const EI = mI.match(/\s|\//),
+         gI = JI.match(/\s|\//);
+       if (EI || gI) {
+         const II = [`Unable to register library "${mI}" with version "${JI}":`];
+         return EI && II.push(`library name "${mI}" contains illegal characters (whitespace or "/")`), EI && gI && II.push("and"), gI && II.push(`version name "${JI}" contains illegal characters (whitespace or "/")`), void nI.warn(II.join(" "))
+       }
+       rJ(new pI.f(`${mI}-version`, (() => ({
+         library: mI,
+         version: JI
+       })), "VERSION"))
```

#### 17. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L106-L107` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/345.js#L763) · [Before (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/345.js#L106-L107)

```diff
-   },
-   44015: (DD, JD, FD) => {
+ 
```

#### 18. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L109-L110` → after: `L765-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L765-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/345.js#L765-L934) · [Before (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/345.js#L109-L110)

```diff
-       if (!Object.prototype.hasOwnProperty.call(DD, JD)) throw new TypeError("attempted to use private field on non-instance");
-       return DD
+       if (null !== II && "function" !== typeof II) throw MJ.create("invalid-log-argument");
+       (0, rI.g)(II, JI)
+     }
+ 
+     function HJ(II) {
+       (0, rI.f)(II)
+     }
+     const qJ = "firebase-heartbeat-store";
+     let hJ = null;
+ 
+     function ZJ() {
+       return hJ || (hJ = function(II, JI) {
+         let {
+           blocked: iI,
+           upgrade: pI,
+           blocking: rI,
+ ... (154 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L113-L114` → after: `L941-L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L941-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/345.js#L941-L1116) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/345.js#L113-L114)

```diff
-       e: () => kD
-     })
+       e: () => gI,
+       f: () => rI
+     });
+     var pI = iI(44142);
+     class rI {
+       constructor(II, JI, iI) {
+         this.name = II, this.instanceFactory = JI, this.type = iI, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null
+       }
+       setInstantiationMode(II) {
+         return this.instantiationMode = II, this
+       }
+       setMultipleInstances(II) {
+         return this.multipleInstances = II, this
+       }
+       setServiceProps(II) {
+         return this.serviceProps = II, this
+ ... (160 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L116` → after: `L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/345.js#L1118) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/345.js#L116)

```diff
-   44018: (DD, JD, FD) => {
+   44150: (II, JI, iI) => {
```

#### 21. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L118` → after: `L1120-L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L1120-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/345.js#L1120-L1123) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/345.js#L118)

```diff
-       d: () => sD
+       c: () => rI,
+       e: () => MI,
+       f: () => uI,
+       g: () => xI
```

#### 22. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L120` → after: `L1125-L1201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L1125-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/345.js#L1125-L1201) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/345.js#L120)

```diff
-     var kD = 0;
+     const pI = [];
+     var rI;
+     ! function(II) {
+       II[II.DEBUG = 0] = "DEBUG", II[II.VERBOSE = 1] = "VERBOSE", II[II.INFO = 2] = "INFO", II[II.WARN = 3] = "WARN", II[II.ERROR = 4] = "ERROR", II[II.SILENT = 5] = "SILENT"
+     }(rI || (rI = {}));
+     const mI = {
+         debug: rI.DEBUG,
+         verbose: rI.VERBOSE,
+         info: rI.INFO,
+         warn: rI.WARN,
+         error: rI.ERROR,
+         silent: rI.SILENT
+       },
+       EI = rI.INFO,
+       gI = {
+         [rI.DEBUG]: "log",
+ ... (61 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L123` → after: `L1204-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L1204-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/345.js#L1204-L1232) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/345.js#L123)

```diff
-       return "__private_" + kD++ + "_" + DD
+       pI.forEach((JI => {
+         JI.setLogLevel(II)
+       }))
+     }
+ 
+     function xI(II, JI) {
+       for (const iI of pI) {
+         let pI = null;
+         JI && JI.level && (pI = mI[JI.level]), iI.userLogHandler = null === II ? null : function(JI, iI) {
+           for (var mI = arguments.length, EI = new Array(mI > 2 ? mI - 2 : 0), gI = 2; gI < mI; gI++) EI[gI - 2] = arguments[gI];
+           const wI = EI.map((II => {
+             if (null == II) return null;
+             if ("string" === typeof II) return II;
+             if ("number" === typeof II || "boolean" === typeof II) return II.toString();
+             if (II instanceof Error) return II.message;
+             try {
+ ... (13 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/346.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/346.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a)

#### 1. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L4-L8` → after: `L5-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/346.js#L5-L18) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/346.js#L4-L8)

```diff
-   44158: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => tD,
-       h: () => uD,
-       l: () => zD
+   44159: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       getAnalytics: () => RJ,
+       getGoogleAnalyticsClientId: () => vJ,
+       initializeAnalytics: () => QJ,
+       isSupported: () => UJ,
+       logEvent: () => ii,
+       setAnalyticsCollectionEnabled: () => Ii,
+       setConsent: () => ri,
+       setCurrentScreen: () => lJ,
+       setDefaultEventParameters: () => Ji,
+       setUserId: () => zJ,
+       setUserProperties: () => BJ,
+       settings: () => OJ
```

#### 2. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L10-L17` → after: `L20-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L20-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/346.js#L20-L53) · [Before (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/346.js#L10-L17)

```diff
-     var kD = FD(2719),
-       sD = FD(1573),
-       UD = FD(43852),
-       xD = FD(43855),
-       dD = FD(43873);
-     const uD = new class {
-       constructor() {
-         this.members = new Map
+     var pI = iI(44130),
+       rI = iI(44150),
+       mI = iI(44142),
+       EI = iI(44133);
+     let gI, wI;
+     const MI = new WeakMap,
+       uI = new WeakMap,
+       xI = new WeakMap,
+       kI = new WeakMap,
+       eI = new WeakMap;
+     let PI = {
+       get(II, JI, iI) {
+         if (II instanceof IDBTransaction) {
+           if ("done" === JI) return uI.get(II);
+           if ("objectStoreNames" === JI) return II.objectStoreNames || xI.get(II);
+           if ("store" === JI) return iI.objectStoreNames[1] ? void 0 : iI.objectStore(iI.objectStoreNames[0])
+ ... (18 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L19-L36` → after: `L55-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L55-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/346.js#L55-L476) · [Before (L19-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/346.js#L19-L36)

```diff
-       apply(DD) {
-         const JD = {
-           added: [],
-           removed: [],
-           settingChanges: []
-         };
-         for (const kD of DD.kF) {
-           let DD = this.members.get(kD.sF);
-           if (DD || (DD = {
-               name: null,
-               settings: {}
-             }, this.members.set(kD.sF, DD), JD.added.push(kD.sF)), null !== kD.UF && (DD.name = kD.UF), null !== kD.xF || kD.dF.length > 0) {
-             const FD = null === kD.xF ? {} : JSON.parse(kD.xF);
-             Object.assign(DD.settings, FD);
-             for (const JD of kD.dF) delete DD.settings[JD], FD[JD] = void 0;
-             JD.settingChanges.push({
- ... (2 more removed lines; see GitHub link above)
+     }
+ 
+     function LI(II) {
+       return "function" === typeof II ? DI(II) : (II instanceof IDBTransaction && function(II) {
+         if (uI.has(II)) return;
+         const JI = new Promise(((JI, iI) => {
+           const pI = () => {
+               II.removeEventListener("complete", rI), II.removeEventListener("error", mI), II.removeEventListener("abort", mI)
+             },
+             rI = () => {
+               JI(), pI()
+             },
+             mI = () => {
+               iI(II.error || new DOMException("AbortError", "AbortError")), pI()
+             };
+           II.addEventListener("complete", rI), II.addEventListener("error", mI), II.addEventListener("abort", mI)
+ ... (406 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L40-L46` → after: `L558-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L558-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/346.js#L558-L571) · [Before (L40-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/346.js#L40-L46)

```diff
-         for (const kD of DD.uF) {
-           const DD = this.members.get(kD);
-           var FD;
-           if (DD) this.members.delete(kD), JD.removed.push({
-             playerId: kD,
-             name: null !== (FD = DD.name) && void 0 !== FD ? FD : void 0
-           })
+       },
+       PJ = II => {
+         const JI = II.getProvider("app").getImmediate(),
+           iI = (0, pI.w)(JI, kJ).getImmediate();
+         return {
+           getId: () => async function(II) {
+             const JI = II,
+               {
+                 installationEntry: iI,
+                 registrationPromise: pI
+               } = await iJ(JI);
+             return pI ? pI.catch(console.error) : gJ(JI).catch(console.error), iI.fid
+           }(iI),
+           getToken: II => uJ(iI, II)
```

#### 5. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L48-L51` → after: `L573-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L573-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/346.js#L573-L599) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/346.js#L48-L51)

```diff
-         return JD
-       }
-       has(DD) {
-         return this.members.has(DD)
+       };
+     (0, pI.z)(new EI.f(kJ, eJ, "PUBLIC")), (0, pI.z)(new EI.f("installations-internal", PJ, "PRIVATE")), (0, pI.O)(yI, cI), (0, pI.O)(yI, cI, "esm2017");
+     const DJ = "analytics",
+       LJ = "https://www.googletagmanager.com/gtag/js",
+       XJ = new rI.e("@firebase/analytics"),
+       HJ = {
+         "already-exists": "A Firebase Analytics instance with the appId {$id}  already exists. Only one Firebase Analytics instance can be created for each appId.",
+         "already-initialized": "initializeAnalytics() cannot be called again with different options than those it was initially called with. It can be called again with the same options to return the existing instance, or getAnalytics() can be used to get a reference to the alrea … [truncated]
+         "already-initialized-settings": "Firebase Analytics has already been initialized.settings() must be called before initializing any Analytics instanceor it will have no effect.",
+         "interop-component-reg-failed": "Firebase Analytics Interop Component failed to instantiate: {$reason}",
+         "invalid-analytics-context": "Firebase Analytics is not supported in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}",
+         "indexeddb-unavailable": "IndexedDB unavailable or restricted in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}",
+         "fetch-throttle": "The config fetch request timed out while in an exponential backoff state. Unix timestamp in milliseconds when fetch request throttling ends: {$throttleEndTimeMillis}.",
+         "config-fetch-failed": "Dynamic config fetch failed: [{$httpStatus}] {$responseMessage}",
+         "no-api-key": 'The "apiKey" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid API key.',
+         "no-app-id": 'The "appId" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid app ID.',
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L53-L54` → after: `L601-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L601-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/346.js#L601-L675) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/346.js#L53-L54)

```diff
-       ids() {
-         return [...this.members.keys()]
+       return II
+     }
+ 
+     function ZJ(II) {
+       return Promise.all(II.map((II => II.catch((II => II)))))
+     }
+ 
+     function KJ(II, JI) {
+       const iI = function(II, JI) {
+           let iI;
+           return window.trustedTypes && (iI = window.trustedTypes.createPolicy(II, JI)), iI
+         }("firebase-js-sdk-policy", {
+           createScriptURL: hJ
+         }),
+         pI = document.createElement("script"),
+         rI = `${LJ}?l=${II}&id=${JI}`;
+ ... (59 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L56-L58` → after: `L677-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L677-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/346.js#L677-L682) · [Before (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/346.js#L56-L58)

```diff
-       getName(DD) {
-         var JD, FD;
-         return null !== (JD = null === (FD = this.members.get(DD)) || void 0 === FD ? void 0 : FD.name) && void 0 !== JD ? JD : void 0
+     }
+     const cJ = new class {
+       constructor() {
+         let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+           JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
+         this.throttleMetadata = II, this.intervalMillis = JI
```

#### 8. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L60-L62` → after: `L684-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L684-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/346.js#L684-L685) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/346.js#L60-L62)

```diff
-       getSettings(DD) {
-         var JD;
-         return null === (JD = this.members.get(DD)) || void 0 === JD ? void 0 : JD.settings
+       getThrottleMetadata(II) {
+         return this.throttleMetadata[II]
```

#### 9. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L64-L66` → after: `L687-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/346.js#L687-L688) · [Before (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/346.js#L64-L66)

```diff
-       getSetting(DD, JD) {
-         var FD;
-         return null === (FD = this.members.get(DD)) || void 0 === FD ? void 0 : FD.settings[JD]
+       setThrottleMetadata(II, JI) {
+         this.throttleMetadata[II] = JI
```

#### 10. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L68-L69` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/346.js#L690-L691) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/346.js#L68-L69)

```diff
-       clear() {
-         this.members.clear()
+       deleteThrottleMetadata(II) {
+         delete this.throttleMetadata[II]
```

#### 11. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L75` → after: `L696-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L696-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/346.js#L696-L728) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/346.js#L75)

```diff
-       return pD[DD]
+       return new Headers({
+         Accept: "application/json",
+         "x-goog-api-key": II
+       })
+     }
+     async function CJ(II) {
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cJ,
+         iI = arguments.length > 2 ? arguments[2] : void 0;
+       const {
+         appId: pI,
+         apiKey: rI,
+         measurementId: mI
+       } = II.options;
+       if (!pI) throw qJ.create("no-app-id");
+       if (!rI) {
+         if (mI) return {
+ ... (17 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L77` → after: `L730-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L730-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/346.js#L730-L816) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/346.js#L77)

```diff
-     const jD = new sD.c;
+     async function FJ(II, JI, iI) {
+       let {
+         throttleEndTimeMillis: pI,
+         backoffCount: rI
+       } = JI, EI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : cJ;
+       var gI;
+       const {
+         appId: wI,
+         measurementId: MI
+       } = II;
+       try {
+         await
+         function(II, JI) {
+           return new Promise(((iI, pI) => {
+             const rI = Math.max(JI - Date.now(), 0),
+               mI = setTimeout(iI, rI);
+ ... (71 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L80` → after: `L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/346.js#L819) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/346.js#L80)

```diff
-       return jD.add(DD)
+       VJ = II
```

#### 14. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L84-L109` → after: `L823-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L823-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/346.js#L823-L840) · [Before (L84-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/346.js#L84-L109)

```diff
-       jD.callEach(DD, "a roster listener")
-     }(0, dD.l)(UD.bb, (DD => {
-       const JD = (0, xD.d)(UD.bb, DD);
-       if (void 0 === JD) return;
-       const FD = JD.kF.some((DD => {
-           let {
-             sF: JD,
-             UF: FD
-           } = DD;
-           return null !== FD && uD.has(JD) && uD.getName(JD) !== FD
-         })),
-         {
-           added: sD,
-           removed: dD,
-           settingChanges: pD
-         } = uD.apply(JD),
- ... (10 more removed lines; see GitHub link above)
+       AJ = II
+     }
+     async function GJ(II, JI, iI, pI, rI, EI, gI) {
+       var wI;
+       const MI = CJ(II);
+       MI.then((JI => {
+         iI[JI.measurementId] = JI.appId, II.options.measurementId && JI.measurementId !== II.options.measurementId && XJ.warn(`The measurement ID in the local Firebase config (${II.options.measurementId}) does not match the measurement ID fetched from the server (${JI.measurement … [truncated]
+       })).catch((II => XJ.error(II))), JI.push(MI);
+       const uI = async function() {
+         if (!(0, mI.Y)()) return XJ.warn(qJ.create("indexeddb-unavailable", {
+           errorInfo: "IndexedDB is not available in this environment."
+         }).message), !1;
+         try {
+           await (0, mI.jb)()
+         } catch (II) {
+           return XJ.warn(qJ.create("indexeddb-unavailable", {
+ ... (2 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L111-L132` → after: `L842-L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L842-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/346.js#L842-L855) · [Before (L111-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/346.js#L111-L132)

```diff
-         kD.b.replaceAll(DD)
-       }(), eD({
-         kind: "roster",
-         members: jD,
-         settings: zD
-       })
-     })), (0, dD.l)(UD.Q, (DD => {
-       const JD = (0, xD.d)(UD.Q, DD);
-       if (void 0 !== JD) {
-         for (const {
-             GD: DD,
-             BD: FD,
-             LD: kD
-           }
-           of JD) pD[DD] = {
-           ...pD[DD],
- ... (6 more removed lines; see GitHub link above)
+         return !0
+       }().then((II => II ? pI.getId() : void 0)), [xI, kI] = await Promise.all([MI, uI]);
+       (function(II) {
+         const JI = window.document.getElementsByTagName("script");
+         for (const iI of Object.values(JI))
+           if (iI.src && iI.src.includes(LJ) && iI.src.includes(II)) return iI;
+         return null
+       })(EI) || KJ(EI, xI.measurementId), VJ && (rI("consent", "default", VJ), bJ(void 0)), rI("js", new Date);
+       const eI = null !== (wI = null === gI || void 0 === gI ? void 0 : gI.config) && void 0 !== wI ? wI : {};
+       return eI.origin = "firebase", eI.update = !0, null != kI && (eI.firebase_id = kI), rI("config", xI.measurementId, eI), AJ && (rI("set", AJ), WJ(void 0)), xI.measurementId
+     }
+     class jJ {
+       constructor(II) {
+         this.app = II
```

#### 16. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L134-L156` → after: `L857-L866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L857-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/346.js#L857-L866) · [Before (L134-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/346.js#L134-L156)

```diff
-     })), (0, dD.f)((() => {
-       uD.clear(), pD = {}, kD.b.clear(), eD({
-         kind: "reset",
-         resume: !1
-       })
-     })), (0, dD.i)((() => {
-       uD.clear(), eD({
-         kind: "reset",
-         resume: !0
-       })
-     }))
-   },
-   56485: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       packetTapSource: () => tD
-     });
- ... (7 more removed lines; see GitHub link above)
+       _delete() {
+         return delete oJ[this.app.options.appId], Promise.resolve()
+       }
+     }
+     let oJ = {},
+       fJ = [];
+     const sJ = {};
+     let tJ, SJ, TJ = "dataLayer",
+       dJ = "gtag",
+       aJ = !1;
```

#### 17. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L159-L177` → after: `L869-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L869-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/346.js#L869-L888) · [Before (L159-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/346.js#L159-L177)

```diff
-       const JD = DD.host(),
-         FD = [],
-         kD = [NaN, NaN, NaN];
-       let UD = Number.MAX_SAFE_INTEGER,
-         xD = !1;
-       if (null !== JD && void 0 !== JD && JD.isCoreRunning)
-         if (JD.api.readPosition(JD.api.localId, kD)) {
-           xD = JD.chunks.isLoaded(kD[0], kD[1], kD[2]);
-           const DD = JD.api.apiView;
-           UD = Math.max(Math.abs(sD.y.localVel(DD, 0, 0)), Math.abs(sD.y.localVel(DD, 0, 1)), Math.abs(sD.y.localVel(DD, 0, 2))), xD || FD.push("the player's chunk isn't stored")
-         } else FD.push("the local player hasn't spawned");
-       else FD.push("no game session");
-       const dD = DD.header();
-       let zD = !0;
-       if (DD.rendererBound()) {
-         var jD, tD;
- ... (3 more removed lines; see GitHub link above)
+       if (aJ) throw qJ.create("already-initialized");
+       II.dataLayerName && (TJ = II.dataLayerName), II.gtagName && (dJ = II.gtagName)
+     }
+ 
+     function YJ(II, JI, iI) {
+       ! function() {
+         const II = [];
+         if ((0, mI.R)() && II.push("This is a browser extension environment."), (0, mI.m)() || II.push("Cookies are not available."), II.length > 0) {
+           const JI = II.map(((II, JI) => `(${JI+1}) ${II}`)).join(" "),
+             iI = qJ.create("invalid-analytics-context", {
+               errorInfo: JI
+             });
+           XJ.warn(iI.message)
+         }
+       }();
+       const pI = II.options.appId;
+ ... (4 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L179-L190` → after: `L890-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L890-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/346.js#L890-L911) · [Before (L179-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/346.js#L179-L190)

```diff
-       const eD = xD ? 0 : 1;
-       return {
-         gameState: uD.e.get("gameState"),
-         playerChunkReady: xD,
-         pendingChunks: eD,
-         pendingByQueue: {
-           playerChunk: eD
-         },
-         sceneReady: zD,
-         notReady: FD,
-         playerPosition: kD,
-         playerSpeed: UD
+       if (null != oJ[pI]) throw qJ.create("already-exists", {
+         id: pI
+       });
+       if (!aJ) {
+         ! function(II) {
+           let JI = [];
+           Array.isArray(window[II]) ? JI = window[II] : window[II] = JI
+         }(TJ);
+         const {
+           wrappedGtag: II,
+           gtagCore: JI
+         } = function(II, JI, iI, pI, rI) {
+           let mI = function() {
+             for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
+             window[pI].push(arguments)
+           };
+ ... (6 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L204-L273` → after: `L925-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L925-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/346.js#L925-L943) · [Before (L204-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/346.js#L204-L273)

```diff
-       const JD = () => {
-           const DD = (0, dD.h)();
-           return null !== DD && void 0 !== DD && DD.isCoreRunning ? DD : null
-         },
-         FD = [0, 0, 0];
-       return {
-         loadState: () => {
-           const FD = zD({
-               host: dD.h,
-               ...DD
-             }),
-             kD = JD(),
-             [UD, xD, uD] = FD.playerPosition;
-           let pD = 0;
-           if (kD && Number.isFinite(UD) && Number.isFinite(xD) && Number.isFinite(uD))
-             for (const [DD, JD, dD] of jD) kD.chunks.isLoaded(UD + DD * sD.L, xD + JD * sD.L, uD + dD * sD.L) || pD++;
- ... (54 more removed lines; see GitHub link above)
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const iI = (0, pI.w)(II, DJ);
+       if (iI.isInitialized()) {
+         const II = iI.getImmediate();
+         if ((0, mI.B)(JI, iI.getOptions())) return II;
+         throw qJ.create("already-initialized")
+       }
+       return iI.initialize({
+         options: JI
+       })
+     }
+     async function UJ() {
+       if ((0, mI.R)()) return !1;
+       if (!(0, mI.m)()) return !1;
+       if (!(0, mI.Y)()) return !1;
+       try {
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/347.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/347.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373)

#### 1. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L4-L21` → after: `L5-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L5-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/347.js#L5-L88) · [Before (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/347.js#L4-L21)

```diff
-   44217: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       iconPackKib: () => tD,
-       loadIconPack: () => uD,
-       packedBlockTexture: () => zD,
-       packedItemSprite: () => jD
-     });
-     let kD = null,
-       sD = null,
-       UD = null;
-     const xD = new Map,
-       dD = new Set;
- 
-     function uD() {
-       const DD = "static/media/iconpack.d2e34e1b24e7103e.bin";
-       return UD ??= (async () => {
- ... (2 more removed lines; see GitHub link above)
+     44161: (II, JI, iI) => {
+         iI.r(JI), iI.d(JI, {
+           ActionCodeOperation: () => kI,
+           ActionCodeURL: () => vJ,
+           AuthCredential: () => sJ,
+           AuthErrorCodes: () => XI,
+           EmailAuthCredential: () => YJ,
+           EmailAuthProvider: () => BJ,
+           FacebookAuthProvider: () => ri,
+           FactorId: () => wI,
+           GithubAuthProvider: () => Ei,
+           GoogleAuthProvider: () => mi,
+           OAuthCredential: () => QJ,
+           OAuthProvider: () => ii,
+           OperationType: () => xI,
+           PhoneAuthCredential: () => lJ,
+ ... (68 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L23-L33` → after: `L90-L3176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L90-L3176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/347.js#L90-L3176) · [Before (L23-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/347.js#L23-L33)

```diff
-         if (!JD.ok) throw new Error(`HTTP ${JD.status}`);
-         const UD = await JD.blob(),
-           xD = new DataView(await UD.slice(0, 4).arrayBuffer()).getUint32(0, !0),
-           dD = JSON.parse(await UD.slice(4, 4 + xD).text());
-         let uD = 4 + xD;
-         const pD = DD => {
-             const JD = new Map;
-             for (const [FD, kD] of DD) JD.set(FD, {
-               start: uD,
-               end: uD + kD
-             }), uD += kD;
+         var pI = iI(44142),
+           rI = iI(44130);
+ 
+         function mI(II, JI) {
+           var iI = {};
+           for (var pI in II) Object.prototype.hasOwnProperty.call(II, pI) && JI.indexOf(pI) < 0 && (iI[pI] = II[pI]);
+           if (null != II && "function" === typeof Object.getOwnPropertySymbols) {
+             var rI = 0;
+             for (pI = Object.getOwnPropertySymbols(II); rI < pI.length; rI++) JI.indexOf(pI[rI]) < 0 && Object.prototype.propertyIsEnumerable.call(II, pI[rI]) && (iI[pI[rI]] = II[pI[rI]])
+           }
+           return iI
+         }
+         Object.create;
+         Object.create;
+         "function" === typeof SuppressedError && SuppressedError;
+         var EI = iI(44150),
+ ... (3071 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L36-L72` → after: `L3928-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R3928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L3928-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/347.js#L3928-L4026) · [Before (L36-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/347.js#L36-L72)

```diff
-           zD = pD(dD.blocks),
-           jD = pD(dD.items);
-         if (uD !== UD.size) throw new Error(`its header lists ${uD} bytes of its ${UD.size}`);
-         return kD = UD, sD = {
-           blocks: zD,
-           items: jD
-         }, !0
-       })().catch((DD => (UD = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", DD), !1))), UD
-     }
- 
-     function pD(DD, JD, FD) {
-       if (null === FD) return null;
-       const UD = `${DD}/${JD}`;
-       if (null === kD || null === sD) return dD.add(UD), FD;
-       const uD = xD.get(UD);
-       if (void 0 !== uD) return uD;
- ... (21 more removed lines; see GitHub link above)
+           ar = new Map([
+             ["identitytoolkit.googleapis.com", "p"],
+             ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
+             ["test-identitytoolkit.sandbox.googleapis.com", "t"]
+           ]);
+ 
+         function Or(II) {
+           const JI = II.config;
+           nI(JI.authDomain, II, "auth-domain-config-required");
+           const iI = JI.emulator ? WI(JI, "emulator/auth/iframe") : `https://${II.config.authDomain}/__/auth/iframe`,
+             mI = {
+               apiKey: JI.apiKey,
+               appName: II.name,
+               v: rI.g
+             },
+             EI = ar.get(II.config.apiHost);
+ ... (83 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/348.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/348.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25)

#### 1. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/348.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/348.js#L4)

```diff
-   44235: (DD, JD, FD) => {
+   44170: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/348.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/348.js#L6)

```diff
-       default: () => kD
+       VenatusHashedEmailId: () => xI,
+       hashEmailForVenatus: () => uI,
+       normaliseEmailForVenatus: () => MI,
+       startVenatusHashedEmailId: () => kI
```

#### 3. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L8-L63` → after: `L11-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L11-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/348.js#L11-L60) · [Before (L8-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/348.js#L8-L63)

```diff
-     const kD = {
-       welcome: FD.p + "static/media/welcome.be414805a7c783d387a7.svg",
-       games_10: FD.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
-       games_25: FD.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
-       games_100: FD.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
-       games_1000: FD.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
-       play_hour: FD.p + "static/media/play_hour.e5c21282e59766955a85.svg",
-       play_3_hours: FD.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
-       play_10_hours: FD.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
-       first_win: FD.p + "static/media/first_win.61235402b633372c130b.svg",
-       wins_25: FD.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
-       wins_250: FD.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
-       try_again: FD.p + "static/media/try_again.cc21320de2af593b8f51.svg",
-       losses_100: FD.p + "static/media/losses_100.f8513593a160579d325e.svg",
-       losses_1000: FD.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
-       blocks_placed_100: FD.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
- ... (40 more removed lines; see GitHub link above)
+     var pI = iI(1108),
+       rI = iI(1222),
+       mI = iI(1821),
+       EI = iI(6252),
+       gI = iI(19),
+       wI = iI(1488);
+ 
+     function MI(II) {
+       const JI = II.trim().toLowerCase(),
+         iI = JI.lastIndexOf("@");
+       return "gmail.com" !== JI.slice(iI + 1) ? JI : `${JI.slice(0,iI).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
+     }
+     async function uI(II) {
+       const JI = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(MI(II)));
+       return (0, EI.l)(new Uint8Array(JI))
+     }
+ ... (34 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/349.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/349.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1)

#### 1. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L4-L9` → after: `L4-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/349.js#L4-L144) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/349.js#L4-L9)

```diff
-   44551: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       AchievementsMenuBody: () => CD,
-       AchievementsTabLabel: () => SD,
-       AchievementsTabShown: () => ID,
-       default: () => nD
+   44180: (II, JI, iI) => {
+     iI.d(JI, {
+       $: () => vJ,
+       $b: () => RI,
+       $d: () => ZI,
+       $e: () => Vi,
+       $f: () => li,
+       Ab: () => gJ,
+       Ac: () => xJ,
+       Ad: () => wI,
+       Ae: () => ji,
+       Af: () => zi,
+       C: () => RJ,
+       Cc: () => CI,
+       Cd: () => uI,
+       De: () => fi,
+ ... (125 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L11-L28` → after: `L146-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L146-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/349.js#L146-L802) · [Before (L11-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/349.js#L11-L28)

```diff
-     FD(41656);
-     var kD = FD(66),
-       sD = FD(414),
-       UD = FD(1324),
-       xD = FD(1447),
-       dD = FD(1902),
-       uD = FD(44559),
-       pD = FD(44600),
-       zD = FD(44607),
-       jD = FD(44632),
-       tD = FD(44692),
-       eD = FD(44640),
-       yD = FD(44701),
-       hD = FD(41681),
-       rD = FD(44719),
-       GD = FD(38275),
- ... (2 more removed lines; see GitHub link above)
+     const pI = -2147483648,
+       rI = 12,
+       mI = 12,
+       EI = 4095,
+       gI = {
+         Lifeform: 1,
+         Throwable: 2,
+         Mesh: 3,
+         Audio: 4,
+         Item: 5
+       },
+       wI = {
+         Alive: 1,
+         Crouching: 2,
+         OnGround: 4,
+         InFluid: 8,
+ ... (641 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L30-L53` → after: `L804-L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L804-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/349.js#L804-L859) · [Before (L30-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/349.js#L30-L53)

```diff
-     function SD(DD) {
-       var JD, FD;
-       let {
-         labelled: kD
-       } = DD;
-       const {
-         t: sD,
-         selectedLanguage: UD
-       } = (0, xD.I)(), {
-         claimable: dD
-       } = (0, pD.c)(), uD = (0, pD.f)(), zD = (0, hD.i)(uD ? null : yD.i), jD = (0, yD.l)("loaded" === zD.status ? zD.response : null, null), tD = uD ? dD.length : null !== (JD = null === (FD = jD.snapshot) || void 0 === FD ? void 0 : FD.claimable.length) && void 0 !== JD ? JD :  … [truncated]
-       return (0, BD.jsxs)(BD.Fragment, {
-         children: [(0, BD.jsx)("span", {
-           className: kD ? "PauseMenuIconName" : "VisuallyHidden",
-           children: sD("achievements:tab")
-         }), tD > 0 && (0, BD.jsx)("span", {
- ... (8 more removed lines; see GitHub link above)
+     function Mi(II, JI, iI, pI, rI) {
+       var mI, EI, gI, wI, MI, uI, xI, kI, eI, PI, DI, LI, XI, HI, qI, hI, ZI, KI, yI, cI, nI, CI, FI, NI, AI;
+       switch (II) {
+         case 32:
+           return 4 === pI && (null === (mI = rI.tickEnd) || void 0 === mI || mI.call(rI, XJ.Tx(JI, iI)), !0);
+         case 33:
+           return 12 === pI && (null === (EI = rI.entitySpawned) || void 0 === EI || EI.call(rI, HJ.serverId(JI, iI), HJ.index(JI, iI), HJ.kind(JI, iI)), !0);
+         case 34:
+           return 12 === pI && (null === (gI = rI.entityDespawned) || void 0 === gI || gI.call(rI, HJ.serverId(JI, iI), HJ.index(JI, iI), HJ.kind(JI, iI)), !0);
+         case 39:
+           return !(pI < 20) && (null === (wI = rI.changeBlockFail) || void 0 === wI || wI.call(rI, qJ.pos(JI, iI, 0), qJ.pos(JI, iI, 1), qJ.pos(JI, iI, 2), qJ.actual(JI, iI), qJ.dataLen(JI, iI), iI + 20, pI - 20), !0);
+         case 46:
+           return 0 === pI && (null === (MI = rI.changeBlockFailEnd) || void 0 === MI || MI.call(rI), !0);
+         case 48:
+           return 20 === pI && (null === (uI = rI.inventoryEvent) || void 0 === uI || uI.call(rI, hJ.what(JI, iI), hJ.value(JI, iI), hJ.pos(JI, iI, 0), hJ.pos(JI, iI, 1), hJ.pos(JI, iI, 2), hJ.block(JI, iI)), !0);
+         case 49:
+ ... (40 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L56-L63` → after: `L862-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L862-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/349.js#L862-L914) · [Before (L56-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/349.js#L56-L63)

```diff
-       claim: async DD => {
-         if (!uD.achievementClientState.claim(DD)) throw new Error("The claim request wasn't sent");
-         (0, hD.h)()
-       },
-       claimAll: async () => {
-         if (!uD.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
-         (0, hD.h)()
-       }
+       SetChunkAddDistance: 2,
+       WatchEntityInfo: 66,
+       EventResync: 67,
+       WatchPromptPick: 68,
+       SetLocalDbId: 69,
+       SetAltVeto: 128,
+       EnchantOfferRequest: 130,
+       ClearPickupDelay: 131,
+       SyncOpMarker: 132,
+       SetHooks: 133,
+       SetPublicLobby: 144,
+       ClickCodeBlock: 145,
+       Send: 256,
+       Leave: 257,
+       SetPaused: 258,
+       ParticleBurst: 320,
+ ... (37 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L66-L91` → after: `L918-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L918-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/349.js#L918-L919) · [Before (L66-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/349.js#L66-L91)

```diff
-     function nD() {
-       const DD = (0, pD.c)(),
-         JD = !0 === DD.hidden;
-       (0, kD.useEffect)((() => {
-         JD && UD.d.openPage(sD.n.SETTINGS)
-       }), [JD]);
-       const FD = (0, pD.f)(),
-         xD = (0, eD.h)(),
-         [uD] = (0, kD.useState)(rD.e);
-       (0, kD.useEffect)((() => {
-         (0, dD.reportAnalyticsClick)({
-           id: "achievements.open_menu"
-         }), (0, rD.d)()
-       }), []);
-       const zD = (0, hD.i)(FD ? null : yD.i),
-         jD = (0, yD.l)("loaded" === zD.status ? zD.response : null, yD.e);
- ... (10 more removed lines; see GitHub link above)
+     function ki(II) {
+       return xi.buffer !== II.buffer && (xi = new Uint8Array(II.buffer)), xi
```

#### 6. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L94-L113` → after: `L922-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L922-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/349.js#L922-L925) · [Before (L94-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/349.js#L94-L113)

```diff
-     function qD(DD) {
-       let {
-         failed: JD
-       } = DD;
-       const {
-         t: FD
-       } = (0, xD.I)();
-       return (0, BD.jsx)(GD.e, {
-         className: "AchievementsMenu",
-         children: (0, BD.jsx)("div", {
-           className: "AchievementsMenuInner",
-           children: (0, BD.jsx)("div", {
-             className: "AchievementsMenuHeader",
-             children: JD && (0, BD.jsx)("span", {
-               className: "AchievementsMenuNotice",
-               children: FD("achievements:loadFailed")
- ... (4 more removed lines; see GitHub link above)
+     function ei(II, JI, iI) {
+       const pI = II.Ax(66, JI, 4);
+       if (pI < 0) return !1;
+       return II.view.setUint8(pI + 0, iI), !0
```

#### 7. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L116-L125` → after: `L928-L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L928-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/349.js#L928-L931) · [Before (L116-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/349.js#L116-L125)

```diff
-     function ID(DD) {
-       let {
-         children: JD
-       } = DD;
-       const {
-         hidden: FD
-       } = (0, pD.c)();
-       return !0 === FD ? null : (0, BD.jsx)(BD.Fragment, {
-         children: JD
-       })
+     function Pi(II, JI, iI) {
+       const pI = II.Ax(67, JI, 4);
+       if (pI < 0) return !1;
+       return II.view.setUint32(pI + 0, iI, !0), !0
```

#### 8. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L127-L128` → after: `L933-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L933-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/349.js#L933-L937) · [Before (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/349.js#L127-L128)

```diff
-     async function cD(DD) {
-       if (!uD.achievementClientState.setShowcase(DD)) throw new Error("The showcase request wasn't sent")
+ 
+     function Di(II, JI, iI) {
+       const pI = II.Ax(68, JI, 4);
+       if (pI < 0) return !1;
+       return II.view.setUint8(pI + 0, iI), !0
```

#### 9. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L131-L187` → after: `L940-L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L940-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/349.js#L940-L945) · [Before (L131-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/349.js#L131-L187)

```diff
-     function CD(DD) {
-       let {
-         snapshot: JD,
-         canChange: FD,
-         saveShowcase: kD = (FD ? cD : null),
-         claims: sD = (FD ? fD : null),
-         friends: UD,
-         openOnKey: dD = null,
-         tabsInMenuBar: uD = !0
-       } = DD;
-       const {
-         t: eD
-       } = (0, xD.I)(), yD = {
-         claims: sD,
-         saveShowcase: kD,
-         rarities: (0, pD.b)(),
- ... (41 more removed lines; see GitHub link above)
+     function Li(II, JI, iI, pI) {
+       const rI = II.Ax(69, JI, 4 + pI.length);
+       if (rI < 0) return !1;
+       const mI = II.view;
+       return mI.setUint8(rI + 0, iI), ki(mI).set(pI, mI.byteOffset + rI + 4), !0
+     }
```

#### 10. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L189-L193` → after: `L947-L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L947-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/349.js#L947-L1133) · [Before (L189-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/349.js#L189-L193)

```diff
-     function UD(DD) {
-       sD = {
-         key: DD,
-         atMs: performance.now()
-       }
+     function Xi(II, JI, iI, pI, rI) {
+       const mI = II.Ax(128, JI, 4 + rI.length);
+       if (mI < 0) return !1;
+       const EI = II.view;
+       return EI.setUint8(mI + 0, iI), EI.setUint16(mI + 2, pI, !0), ki(EI).set(rI, EI.byteOffset + mI + 4), !0
+     }
+ 
+     function Hi(II, JI, iI) {
+       const pI = II.Ax(131, JI, 4);
+       if (pI < 0) return !1;
+       return II.view.setInt32(pI + 0, iI, !0), !0
+     }
+ 
+     function qi(II, JI, iI) {
+       const pI = II.Ax(132, JI, 4);
+       if (pI < 0) return !1;
+ ... (171 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L196-L197` → after: `L1136-L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L1136-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/349.js#L1136-L1139) · [Before (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/349.js#L196-L197)

```diff
-     function xD() {
-       return sD && performance.now() - sD.atMs < kD ? sD.key : null
+     function Oi(II, JI, iI) {
+       const pI = II.Ax(398, JI, 4);
+       if (pI < 0) return !1;
+       return II.view.setUint32(pI + 0, iI, !0), !0
```

#### 12. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L200-L201` → after: `L1142-L1419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L1142-L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/349.js#L1142-L1419) · [Before (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/349.js#L200-L201)

```diff
-     function dD() {
-       sD = null
+     function Yi(II, JI, iI, pI, rI) {
+       const mI = II.Ax(399, JI, 12);
+       if (mI < 0) return !1;
+       const EI = II.view;
+       return EI.setUint32(mI + 0, iI, !0), EI.setUint32(mI + 4, pI, !0), EI.setFloat32(mI + 8, rI, !0), !0
+     }
+ 
+     function Ri(II, JI, iI) {
+       const pI = II.Ax(400, JI, 128);
+       if (pI < 0) return !1;
+       const rI = II.view;
+       for (let mI = 0; mI < 32; mI++) rI.setFloat32(pI + 0 + 4 * mI, iI[mI], !0);
+       return !0
+     }
+ 
+     function Qi(II, JI, iI) {
+ ... (262 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/350.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/350.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea)

#### 1. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/350.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/350.js#L4)

```diff
-   44607: (DD, JD, FD) => {
+   44207: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/350.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/350.js#L6)

```diff
-       c: () => AD
+       b: () => wI,
+       f: () => gI,
+       g: () => EI
```

#### 3. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L8-L342` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/350.js#L10-L16) · [Before (L8-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/350.js#L8-L342)

```diff
-     var kD = FD(66),
-       sD = FD(84),
-       UD = FD(1319),
-       xD = FD.n(UD),
-       dD = FD(4323),
-       uD = FD(41676),
-       pD = FD(1447),
-       zD = FD(2458),
-       jD = FD(38277),
-       tD = FD(6797),
-       eD = FD(44609),
-       yD = FD(44616),
-       hD = FD(1862),
-       rD = FD(1761),
-       GD = FD(1788),
-       BD = FD(44632),
- ... (319 more removed lines; see GitHub link above)
+     var pI = iI(44212),
+       rI = iI(7856),
+       mI = iI(44220);
+ 
+     function EI(II) {
+       return II.payloadKind === rI.qc.Msgpack ? (0, pI.c)(II.payload) : void 0
+     }
```

#### 4. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L345-L557` → after: `L19-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L19-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/350.js#L19-L40) · [Before (L345-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/350.js#L345-L557)

```diff
-       let {
-         endsIn: FD = null,
-         ...kD
-       } = DD, {
-         endsIn: sD = null,
-         ...UD
-       } = JD;
-       return (0, ED.Ed)(kD, UD) && (0, ED.Ed)(FD, sD)
-     }
-     var ND = FD(44625);
- 
-     function aD(DD) {
-       let {
-         snapshot: JD,
-         set: FD,
-         badges: kD,
- ... (197 more removed lines; see GitHub link above)
+       if (JI.payloadKind === rI.qc.Bytes || JI.payloadKind === rI.qc.MsgpackBin) return (0, mI.b)(II, JI.payload)
+     }
+ 
+     function wI(II) {
+       return null !== II && "object" === typeof II
+     }
+   },
+   44227: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => xI,
+       c: () => kI,
+       d: () => eI,
+       g: () => uI,
+       j: () => LI
+     });
+     var pI = iI(7856),
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L560-L591` → after: `L43-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L43-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/350.js#L43-L86) · [Before (L560-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/350.js#L560-L591)

```diff
-       return JD.offsetHeight + (parseFloat(getComputedStyle(DD).rowGap) || 0)
-     }
- 
-     function AD(DD) {
-       let {
-         snapshot: JD,
-         context: FD,
-         openOnKey: UD = null,
-         tabsInMenuBar: hD
-       } = DD;
-       const {
-         t: rD
-       } = (0, pD.I)(), [GD, BD] = (0, kD.useState)(null), LD = (0, kD.useRef)(null), SD = (0, kD.useRef)(null), ID = (0, kD.useRef)(null), cD = (0, kD.useRef)(null), ZD = (0, kD.useRef)(null), TD = (0, kD.useRef)(null), iD = (0, nD.r)(JD.shown.sets), mD = (0, kD.useMemo)((() => ( … [truncated]
-         const [FD, sD] = (0, kD.useState)(null), UD = JD && !1 !== FD, {
-           cabinet: xD,
-           column: dD,
- ... (16 more removed lines; see GitHub link above)
+       let iI = mI.get(II);
+       return iI || (iI = new Set, mI.set(II, iI)), iI.add(JI), () => {
+         iI.delete(JI)
+       }
+     }
+ 
+     function xI() {
+       return 0 !== wI
+     }
+ 
+     function kI(II) {
+       return EI.add(II), () => {
+         EI.delete(II)
+       }
+     }
+ 
+ ... (28 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L593-L606` → after: `L88-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L88-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/350.js#L88-L211) · [Before (L593-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/350.js#L593-L606)

```diff
-         }), [xD, dD, uD, UD]);
-         const zD = (0, kD.useRef)(null);
-         return (0, kD.useLayoutEffect)((() => {
-           if (null === FD) return;
-           const DD = zD.current;
-           if (zD.current = UD, !1 !== DD || !UD) return;
-           const JD = dD.current,
-             kD = uD.current,
-             sD = pD.current,
-             xD = null === sD || void 0 === sD ? void 0 : sD.querySelector(".AchievementCabinetBadge.Picked");
-           if (JD && kD && sD && xD) {
-             const DD = xD.getBoundingClientRect(),
-               FD = sD.getBoundingClientRect().top - DD.top;
-             FD > 0 && FD < WD(JD, kD) + DD.height && (sD.scrollTop -= FD)
+       },
+       close: function(II) {
+         MI = Math.max(MI, II, wI), 0 !== wI && (wI = 0, DI(!1))
+       }
+     }
+   },
+   44212: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => rI,
+       f: () => uI
+     });
+     const pI = new TextDecoder;
+ 
+     function rI(II) {
+       const JI = new mI(II),
+         iI = JI.value();
+ ... (108 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L608-L631` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/350.js#L213) · [Before (L608-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/350.js#L608-L631)

```diff
-         }), [dD, uD, pD, UD, FD]), UD
-       }({
-         cabinet: ZD,
-         column: ID,
-         showcase: cD,
-         shelves: LD
-       }, ED && JD.showcase.length > 0), MD = (0, kD.useMemo)((() => (0, nD.i)(JD, iD)), [JD, iD]), {
-         after: oD
-       } = (0, tD.f)(LD, "y", `${KD}|${YD}|${MD.length>0}`), {
-         saveShowcase: vD
-       } = FD, AD = (0, qD.f)(), DJ = (0, lD.c)(JD.showcase, vD && !AD ? DD => {
-         vD(DD).catch((DD => {
-           console.warn("Couldn't save the achievement showcase", DD)
-         }))
-       } : null, LD), JJ = (0, kD.useMemo)((() => mD.map((DD => ({
-         set: DD,
- ... (8 more removed lines; see GitHub link above)
+           return rI
```

#### 8. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L633-L650` → after: `L215-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L215-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/350.js#L215-L236) · [Before (L633-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/350.js#L633-L650)

```diff
-       })), [xJ, dJ] = (0, kD.useState)(null !== kJ), [uJ, pJ] = (0, kD.useState)((() => ({
-         withRecord: JD.hasRecord,
-         key: null !== kJ && void 0 !== kJ ? kJ : (0, yD.r)(JD, JJ[0].badges)
-       })));
-       !uJ.withRecord && JD.hasRecord && pJ({
-         withRecord: !0,
-         key: null !== kJ && void 0 !== kJ ? kJ : (0, yD.r)(JD, JJ[0].badges)
-       }), (0, kD.useEffect)((() => {
-         if (null === kJ) return;
-         const DD = requestAnimationFrame((() => {
-           var DD;
-           const JD = null === (DD = LD.current) || void 0 === DD ? void 0 : DD.querySelector(".AchievementCabinetBadge.Picked");
-           null === JD || void 0 === JD || JD.scrollIntoView({
-             block: window.matchMedia(OD).matches ? "start" : "nearest"
-           })
-         }));
- ... (2 more removed lines; see GitHub link above)
+         return pI.decode(iI.subarray(JI, JI + II))
+       }
+       bin(II) {
+         const JI = this.take(II);
+         return this.bytes.subarray(JI, JI + II)
+       }
+       enter() {
+         if (++this.depth > 512) throw new Error("msgpack: nested too deep")
+       }
+       array(II) {
+         this.enter();
+         const JI = [];
+         for (let iI = 0; iI < II; iI++) JI.push(this.value());
+         return this.depth--, JI
+       }
+       map(II) {
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L652-L682` → after: `L238-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L238-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/350.js#L238-L257) · [Before (L652-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/350.js#L652-L682)

```diff
-       }), []);
-       const zJ = null !== GD && void 0 !== GD ? GD : uJ.key,
-         jJ = null === zJ ? null : (0, yD.j)(FJ, zJ),
-         tJ = (0, kD.useCallback)(((DD, JD) => {
-           BD(DD), UJ(null), dJ(!0), null !== JD && window.matchMedia(OD).matches && requestAnimationFrame((() => {
-             var DD;
-             !0 === (null === (DD = (0, zD.g)()) || void 0 === DD ? void 0 : DD.badgePickScrollsOnlyUnderSheet) ? function(DD, JD) {
-               const FD = null === JD || void 0 === JD ? void 0 : JD.querySelector(".AchievementCabinetDetail");
-               if (!JD || !FD) return void console.warn("Achievement cabinet: no sheet to lift the picked badge clear of");
-               const kD = JD.getBoundingClientRect().bottom - FD.offsetHeight,
-                 sD = DD.getBoundingClientRect().bottom + 8 - kD;
-               var UD;
-               sD > 0 && (null === (UD = DD.closest(".AchievementCabinetShelves")) || void 0 === UD || UD.scrollBy({
-                 top: sD,
-                 behavior: "smooth"
-               }))
- ... (15 more removed lines; see GitHub link above)
+         return this.depth--, JI
+       }
+       ext(II) {
+         const JI = this.view.getInt8(this.take(1)),
+           iI = this.take(II);
+         if (0 !== JI) {
+           if (-1 === JI) {
+             if (1 === II) return new Date(NaN);
+             if (4 === II) return new Date(1e3 * this.view.getUint32(iI, !1));
+             if (8 === II) {
+               const II = this.view.getUint32(iI, !1),
+                 JI = II >>> 2,
+                 pI = 4294967296 * (3 & II) + this.view.getUint32(iI + 4, !1);
+               return new Date(1e3 * pI + JI / 1e6)
+             }
+             if (12 === II) {
+ ... (4 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L684-L827` → after: `L259-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L259-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/350.js#L259-L342) · [Before (L684-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/350.js#L684-L827)

```diff
-         }));
-       (0, PD.e)(JD).length > 0 && eJ.push({
-         value: wD,
-         icon: "hammer",
-         label: rD("achievements:creatorGames")
-       });
-       const yJ = (0, eD.b)({
-           pages: eJ.map((DD => DD.value)),
-           bodyRef: LD,
-           innerRef: SD,
-           tabsRef: TD,
-           mountedCount: eJ.length,
-           lastMounted: null
-         }),
-         hJ = DD => {
-           if (DD !== wD) {
- ... (128 more removed lines; see GitHub link above)
+           throw new Error(`msgpack: ext type ${JI} of ${II} bytes`)
+         }
+       }
+     }
+     const EI = new TextEncoder,
+       gI = -(2n ** 63n),
+       wI = 2n ** 63n - 1n,
+       MI = 2n ** 64n - 1n;
+ 
+     function uI(II) {
+       const JI = new xI;
+       return JI.value(II, 0), JI.bytes()
+     }
+     class xI {
+       constructor() {
+         this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
+ ... (68 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L830` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/350.js#L345) · [Before (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/350.js#L830)

```diff
-   44609: (DD, JD, FD) => {
+   44220: (II, JI, iI) => {
```

#### 12. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L834-L893` → after: `L349-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L349-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/350.js#L349-L366) · [Before (L834-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/350.js#L834-L893)

```diff
-     var kD = FD(66);
- 
-     function sD(DD) {
-       let {
-         pages: JD,
-         bodyRef: FD,
-         innerRef: sD,
-         tabsRef: UD,
-         mountedCount: xD,
-         lastMounted: dD,
-         placeFocused: uD
-       } = DD;
-       const pD = (0, kD.useRef)(new Map),
-         [zD, jD] = (0, kD.useState)(null),
-         tD = (0, kD.useRef)(zD),
-         eD = (0, kD.useRef)(0),
- ... (44 more removed lines; see GitHub link above)
+     var pI = iI(44199);
+     const rI = new TextDecoder("utf-8", {
+       ignoreBOM: !0
+     });
+     class mI {
+       constructor(II) {
+         this.buf = II, this.at = 0, this.view = null
+       }
+       bool() {
+         return 0 !== this.u8()
+       }
+       long() {
+         let II = this.u8(),
+           JI = 127 & II,
+           iI = 128;
+         for (; 128 & II;) {
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L895-L921` → after: `L368-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L368-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/350.js#L368-L387) · [Before (L895-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/350.js#L895-L921)

```diff
-       }), []);
-       const qD = (0, kD.useRef)(new Map);
-       return {
-         lit: rD,
-         held: zD,
-         jumpTo: DD => {
-           BD(DD), LD(DD)
-         },
-         placeHeld: SD,
-         sectionRef: DD => {
-           let JD = qD.current.get(DD);
-           return void 0 === JD && (JD = JD => {
-             JD ? pD.current.set(DD, JD) : pD.current.delete(DD)
-           }, qD.current.set(DD, JD)), JD
-         },
-         scrollerProps: {
- ... (11 more removed lines; see GitHub link above)
+         return JI % 2 === 1 ? -(JI + 1) / 2 : JI / 2
+       }
+       float() {
+         const II = this.take(4);
+         return this.floats().getFloat32(II, !0)
+       }
+       double() {
+         const II = this.take(8);
+         return this.floats().getFloat64(II, !0)
+       }
+       str() {
+         const II = this.size(),
+           JI = this.take(II),
+           iI = JI + II;
+         if (II <= 32) {
+           let II = "";
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/351.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/351.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df)

#### 1. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/351.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/351.js#L4-L6)

```diff
-   44755: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       LobbyManageView: () => mD
+   44405: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => rI,
+       d: () => mI
```

#### 2. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L8-L28` → after: `L9-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L9-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/351.js#L9-L45) · [Before (L8-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/351.js#L8-L28)

```diff
-     var kD = FD(66),
-       sD = FD(1902),
-       UD = FD(42447),
-       xD = FD(4173),
-       dD = FD(4177),
-       uD = FD(42306),
-       pD = FD(1319),
-       zD = FD.n(pD),
-       jD = FD(1447),
-       tD = FD(38795),
-       eD = FD(1788),
-       yD = FD(1875),
-       hD = FD(44760),
-       rD = FD(44768),
-       GD = FD(44781),
-       BD = FD(44790),
- ... (5 more removed lines; see GitHub link above)
+     let pI = Number.NEGATIVE_INFINITY;
+ 
+     function rI() {
+       pI = performance.now()
+     }
+ 
+     function mI(II, JI) {
+       return JI - pI <= II
+     }
+   },
+   44385: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => pI
+     });
+     const pI = {
+       stop: () => pI,
+ ... (21 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L31-L109` → after: `L48-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L48-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/351.js#L48-L53) · [Before (L31-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/351.js#L31-L109)

```diff
-       let {
-         sectionRef: JD,
-         held: FD,
-         heading: kD,
-         children: sD
-       } = DD;
-       return (0, qD.jsxs)("section", {
-         ref: JD,
-         className: "ScrollSection",
-         "data-pad-initial-area": FD || void 0,
-         children: [kD && (0, qD.jsx)("div", {
-           className: "ScrollSectionHeading",
-           "data-pad-focusable": FD || void 0,
-           "data-pad-unavailable": FD || void 0,
-           children: (0, qD.jsx)(nD.e, {
-             label: kD
- ... (63 more removed lines; see GitHub link above)
+       EI = !0;
+       try {
+         II()
+       } finally {
+         EI = !1
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L112-L200` → after: `L56-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L56-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/351.js#L56-L70) · [Before (L112-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/351.js#L112-L200)

```diff
-     function TD(DD) {
-       var JD;
-       const {
-         t: FD
-       } = (0, jD.I)(), {
-         pages: UD,
-         landing: xD
-       } = DD, dD = (0, kD.useRef)(null), uD = (0, kD.useRef)(null), pD = (0, kD.useRef)(null), [eD] = (0, kD.useState)(null !== (JD = null === xD || void 0 === xD ? void 0 : xD.page) && void 0 !== JD ? JD : null), yD = null !== eD && UD.includes(eD) ? [eD, ...UD.filter((DD => DD  … [truncated]
-         const JD = (0, LD.b)((0, LD.d)(DD.manage.state.rules, (DD => DD.value)));
-         return Math.max(1, Math.ceil(JD.length / ZD))
-       })), GD = yD.flatMap((DD => "rules" === DD ? Array(rD).fill(DD) : [DD])), BD = (0, hD.e)(1, GD.length), nD = GD.slice(0, BD), TD = new Set(nD), iD = BD < GD.length, mD = iD ? nD.filter((DD => "rules" === DD)).length * ZD : 1 / 0, KD = (0, kD.useRef)(DD.focusRequest);
-       KD.current = DD.focusRequest;
-       const ED = (0, cD.b)({
-           pages: UD,
-           bodyRef: dD,
-           innerRef: uD,
- ... (73 more removed lines; see GitHub link above)
+     function MI(II, JI) {
+       if (EI) return !1;
+       switch (II) {
+         case pI.L.MouseDown:
+         case pI.L.MouseUp:
+         case pI.L.TouchStart:
+         case pI.L.TouchEnd:
+         case pI.L.TouchCancel:
+         case pI.L.TouchButton:
+           return !0;
+         case pI.L.KeyDown:
+         case pI.L.KeyUp:
+           return 0 === (JI & rI.e.Repeat) && !(0, mI.e)(document.activeElement);
+         default:
+           return !1
```

#### 5. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L205-L230` → after: `L75-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L75-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/351.js#L75-L77) · [Before (L205-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/351.js#L205-L230)

```diff
-       let {
-         leaderboard: JD
-       } = DD;
-       const FD = (0, uD.e)(),
-         pD = (0, dD.f)((0, UD.c)()),
-         zD = (0, xD.l)(),
-         [jD, tD] = (0, kD.useState)((() => iD(zD))),
-         [eD, yD] = (0, kD.useState)(null);
-       return (0, kD.useEffect)((() => {
-         null === zD && (0, sD.reportAnalyticsClick)({
-           id: "lobby_manage.open",
-           value: "menu_tab"
-         })
-       }), []), (0, kD.useEffect)((() => {
-         null !== zD && (tD((DD => (null === DD || void 0 === DD ? void 0 : DD.seq) === zD.seq ? DD : iD(zD))), void 0 !== zD.focusName && "players" === zD.page ? yD({
-           name: zD.focusName,
- ... (10 more removed lines; see GitHub link above)
+       gI || (gI = !0, queueMicrotask((() => {
+         gI = !1, II()
+       })))
```

#### 6. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L233` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/351.js#L80) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/351.js#L233)

```diff
-   44609: (DD, JD, FD) => {
+   44494: (II, JI, iI) => {
```

#### 7. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L235` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/351.js#L82) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/351.js#L235)

```diff
-       b: () => sD
+       e: () => pI
```

#### 8. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L237` → after: `L84-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L84-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/351.js#L84-L92) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/351.js#L237)

```diff
-     var kD = FD(66);
+     const pI = 2e3
+   },
+   44501: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => EI,
+       c: () => mI,
+       g: () => rI
+     });
+     let pI = null;
```

#### 9. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L240-L327` → after: `L95-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L95-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/351.js#L95-L123) · [Before (L240-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/351.js#L240-L327)

```diff
-       let {
-         pages: JD,
-         bodyRef: FD,
-         innerRef: sD,
-         tabsRef: UD,
-         mountedCount: xD,
-         lastMounted: dD,
-         placeFocused: uD
-       } = DD;
-       const pD = (0, kD.useRef)(new Map),
-         [zD, jD] = (0, kD.useState)(null),
-         tD = (0, kD.useRef)(zD),
-         eD = (0, kD.useRef)(0),
-         [yD, hD] = (0, kD.useState)(JD[0]),
-         rD = null !== zD && void 0 !== zD ? zD : JD.includes(yD) ? yD : JD[0],
-         GD = (0, kD.useRef)(uD);
- ... (72 more removed lines; see GitHub link above)
+       pI = II
+     }
+ 
+     function mI(II) {
+       pI === II && (pI = null)
+     }
+ 
+     function EI() {
+       var II;
+       null === (II = pI) || void 0 === II || II()
+     }
+   },
+   44388: (II, JI, iI) => {
+     function pI(II, JI) {
+       if (!Object.prototype.hasOwnProperty.call(II, JI)) throw new TypeError("attempted to use private field on non-instance");
+       return II
+ ... (13 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/352.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/352.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130)

#### 1. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/352.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/352.js#L4)

```diff
-   44632: (DD, JD, FD) => {
+   44530: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/352.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/352.js#L6)

```diff
-       d: () => jD,
+       b: () => kI,
```

#### 3. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/352.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/352.js#L8)

```diff
-       f: () => pD
+       i: () => uI
```

#### 4. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L10-L28` → after: `L10-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/352.js#L10-L17) · [Before (L10-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/352.js#L10-L28)

```diff
-     var kD = FD(66),
-       sD = FD(1447),
-       UD = FD(1862),
-       xD = FD(44616),
-       dD = FD(41669),
-       uD = FD(1349);
- 
-     function pD(DD) {
-       const [JD, FD] = (0, kD.useState)(null), [sD, UD] = (0, kD.useState)(null);
-       return {
-         claiming: JD === DD,
-         failed: sD === DD,
-         send: JD => {
-           FD(DD), UD(null), JD().catch((JD => {
-             console.warn("Couldn't claim achievements", JD), UD(DD)
-           })).finally((() => {
- ... (3 more removed lines; see GitHub link above)
+     var pI = iI(2687),
+       rI = iI(1683),
+       mI = iI(44199),
+       EI = iI(44207),
+       gI = iI(44227);
+     const wI = new class {
+       constructor() {
+         this.members = new Map
```

#### 5. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L30-L315` → after: `L19-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L19-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/352.js#L19-L36) · [Before (L30-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/352.js#L30-L315)

```diff
-     }
- 
-     function zD(DD) {
-       let {
-         badge: JD,
-         claims: FD,
-         className: kD,
-         failedClassName: zD
-       } = DD;
-       const {
-         t: jD,
-         selectedLanguage: tD
-       } = (0, sD.I)(), eD = pD(JD.key), yD = (0, xD.l)(JD);
-       return yD ? yD.here ? (0, uD.jsxs)(uD.Fragment, {
-         children: [(0, uD.jsx)(UD.q, {
-           className: kD,
- ... (270 more removed lines; see GitHub link above)
+       apply(II) {
+         const JI = {
+           added: [],
+           removed: [],
+           settingChanges: []
+         };
+         for (const pI of II.xJ) {
+           let II = this.members.get(pI.kJ);
+           if (II || (II = {
+               name: null,
+               settings: {}
+             }, this.members.set(pI.kJ, II), JI.added.push(pI.kJ)), null !== pI.eJ && (II.name = pI.eJ), null !== pI.PJ || pI.DJ.length > 0) {
+             const iI = null === pI.PJ ? {} : JSON.parse(pI.PJ);
+             Object.assign(II.settings, iI);
+             for (const JI of pI.DJ) delete II.settings[JI], iI[JI] = void 0;
+             JI.settingChanges.push({
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L317-L348` → after: `L38-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L38-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/352.js#L38-L45) · [Before (L317-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/352.js#L317-L348)

```diff
-           })]
-         })]
-       })
-     }
- 
-     function LD(DD, JD, FD, kD) {
-       return kD ? FD ? DD("achievements:otherFriendsHaveOne") : DD("achievements:otherFriendsHaveMany", {
-         count: JD
-       }) : FD ? DD("achievements:friendsHaveOne") : DD("achievements:friendsHaveMany", {
-         count: JD
-       })
-     }
- 
-     function SD(DD) {
-       let {
-         friend: JD
- ... (16 more removed lines; see GitHub link above)
+           }
+         }
+         for (const pI of II.LJ) {
+           const II = this.members.get(pI);
+           var iI;
+           if (II) this.members.delete(pI), JI.removed.push({
+             playerId: pI,
+             name: null !== (iI = II.name) && void 0 !== iI ? iI : void 0
```

#### 7. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L367-L460` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/352.js#L50-L51) · [Before (L367-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/352.js#L367-L460)

```diff
-     }
-   },
-   44692: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => zD
-     });
-     var kD = FD(1319),
-       sD = FD.n(kD),
-       UD = FD(41696),
-       xD = FD(1447),
-       dD = FD(1788),
-       uD = FD(41669),
-       pD = FD(1349);
- 
-     function zD(DD) {
-       let {
- ... (78 more removed lines; see GitHub link above)
+       has(II) {
+         return this.members.has(II)
```

#### 8. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L462-L504` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/352.js#L53-L54) · [Before (L462-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/352.js#L462-L504)

```diff
-       return FD
-     }
-   },
-   44652: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => jD,
-       f: () => zD
-     });
-     var kD = FD(66),
-       sD = FD(1927),
-       UD = FD(1393),
-       xD = FD(41681);
-     let dD = 0;
-     const uD = new Set;
- 
-     function pD(DD) {
- ... (27 more removed lines; see GitHub link above)
+       ids() {
+         return [...this.members.keys()]
```

#### 9. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L506-L517` → after: `L56-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L56-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/352.js#L56-L60) · [Before (L506-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/352.js#L506-L517)

```diff
-     }
-   },
-   44685: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => xD,
-       e: () => UD
-     });
-     var kD = FD(4316);
- 
-     function sD(DD, JD) {
-       let FD = 0;
-       for (const UD in DD.unlocks) {
+       getName(II) {
+         var JI, iI;
+         return null !== (JI = null === (iI = this.members.get(II)) || void 0 === iI ? void 0 : iI.name) && void 0 !== JI ? JI : void 0
+       }
+       getSettings(II) {
```

#### 10. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L519` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/352.js#L62) · [Before (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/352.js#L519)

```diff
-         (null === (sD = (0, kD.j)(UD)) || void 0 === sD ? void 0 : sD.scope) === JD && FD++
+         return null === (JI = this.members.get(II)) || void 0 === JI ? void 0 : JI.settings
```

#### 11. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L521-L556` → after: `L64-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/352.js#L64-L66) · [Before (L521-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/352.js#L521-L556)

```diff
-       return FD
-     }
- 
-     function UD(DD) {
-       const {
-         creatorSet: JD
-       } = DD, FD = [];
-       if (JD) {
-         const {
-           scope: UD,
-           name: xD
-         } = JD.game, dD = JD.achievements.map((JD => {
-           const FD = (0, kD.f)(UD, JD.id),
-             sD = Object.hasOwn(DD.unlocks, FD) ? DD.unlocks[FD] : null,
-             xD = Object.hasOwn(DD.counters, FD) ? DD.counters[FD] : 0;
-           return {
- ... (20 more removed lines; see GitHub link above)
+       getSetting(II, JI) {
+         var iI;
+         return null === (iI = this.members.get(II)) || void 0 === iI ? void 0 : iI.settings[JI]
```

#### 12. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L558-L588` → after: `L68-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L68-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/352.js#L68-L72) · [Before (L558-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/352.js#L558-L588)

```diff
-       for (const kD of DD.creatorGames) kD.scope !== (null === JD || void 0 === JD ? void 0 : JD.game.scope) && FD.push({
-         scope: kD.scope,
-         name: kD.name,
-         current: !1,
-         unlocked: sD(DD, kD.scope),
-         total: null,
-         achievements: []
-       });
-       return FD
-     }
- 
-     function xD(DD, JD) {
-       const FD = (0, kD.j)(JD);
-       if (!FD || !(0, kD.g)(FD.scope)) return null;
-       const [sD] = UD(DD), xD = null !== sD && void 0 !== sD && sD.current && sD.scope === FD.scope ? sD.achievements.find((DD => DD.key === JD)) : void 0;
-       return xD ? {
- ... (15 more removed lines; see GitHub link above)
+       clear() {
+         this.members.clear()
+       }
+     };
+     let MI = {};
```

#### 13. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L590-L618` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/352.js#L74-L75) · [Before (L590-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/352.js#L590-L618)

```diff
-     function uD() {
-       const {
-         userContext: DD,
-         isUserContextUpdating: JD
-       } = (0, UD.b)(), [FD, uD] = (0, kD.useState)(null);
-       return (0, kD.useEffect)((() => {
-         if (JD) return;
-         let FD = !0;
-         return uD(null),
-           function(DD, JD) {
-             var FD;
-             if ((null === (FD = dD) || void 0 === FD ? void 0 : FD.userContext) === DD && JD - dD.requestedAtMs < xD) return dD.response;
-             const kD = sD.b.makeSocialApiRequest("/social/get-friends-achievements", DD, {}),
-               UD = {
-                 userContext: DD,
-                 response: kD,
- ... (13 more removed lines; see GitHub link above)
+     function uI(II) {
+       return MI[II]
```

#### 14. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L620` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/352.js#L77) · [Before (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/352.js#L620)

```diff
-     let pD = null;
+     const xI = new rI.b;
```

#### 15. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L622-L627` → after: `L79-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/352.js#L79-L80) · [Before (L622-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/352.js#L622-L627)

```diff
-     function zD(DD, JD) {
-       if (pD) return pD(JD);
-       const FD = {
-         achKey: JD
-       };
-       return sD.b.makeSocialApiRequest("/social/get-achievement-friends", DD, FD).then((DD => DD.achFriends))
+     function kI(II) {
+       return xI.add(II)
```

#### 16. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L650-L696` → after: `L83-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L83-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/352.js#L83-L109) · [Before (L650-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/352.js#L650-L696)

```diff
-     function jD(DD, JD) {
-       const [FD, xD] = (0, kD.useState)(null), dD = (0, kD.useRef)(DD);
-       (0, kD.useEffect)((() => {
-         dD.current = DD
-       }), [DD]);
-       const pD = (0, kD.useMemo)((() => {
-         var JD;
-         if (null === DD || void 0 === DD || !DD.achView || !DD.achAll) return null;
-         const kD = (null === FD || void 0 === FD ? void 0 : FD.over) === DD ? FD : null,
-           xD = null === (JD = DD.achOwnClaimable) || void 0 === JD ? void 0 : JD.filter((DD => !(null !== kD && void 0 !== kD && kD.claimed.includes(DD))));
-         let dD;
-         if (xD && DD.achOwnAll) dD = function(DD, JD, FD) {
-           var kD;
-           const sD = {
-             ...JD.achClaims
-           };
- ... (31 more removed lines; see GitHub link above)
+     function eI(II) {
+       xI.callEach(II, "a roster listener")
+     }(0, gI.g)(mI.cb, (II => {
+       const JI = (0, EI.f)(mI.cb, II);
+       if (void 0 === JI) return;
+       const iI = JI.xJ.some((II => {
+           let {
+             kJ: JI,
+             eJ: iI
+           } = II;
+           return null !== iI && wI.has(JI) && wI.getName(JI) !== iI
+         })),
+         {
+           added: rI,
+           removed: gI,
+           settingChanges: MI
+ ... (11 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L698-L722` → after: `L111-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L111-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/352.js#L111-L123) · [Before (L698-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/352.js#L698-L722)

```diff
-         return null !== kD && void 0 !== kD && kD.showcase ? {
-           ...dD,
-           showcase: kD.showcase
-         } : dD
-       }), [DD, FD]);
-       if (!JD) return {
-         snapshot: pD,
-         saveShowcase: null,
-         claims: null
-       };
-       const zD = DD => {
-           const JD = dD.current;
-           JD && xD((FD => DD((null === FD || void 0 === FD ? void 0 : FD.over) === JD ? FD : {
-             over: JD,
-             showcase: null,
-             claimed: []
- ... (9 more removed lines; see GitHub link above)
+         pI.b.replaceAll(II)
+       }(), eI({
+         kind: "roster",
+         members: xI,
+         settings: uI
+       })
+     })), (0, gI.g)(mI.Q, (II => {
+       const JI = (0, EI.f)(mI.Q, II);
+       if (void 0 !== JI) {
+         for (const {
+             mI: II,
+             EI: iI,
+             gI: pI
```

#### 18. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L725-L740` → after: `L129-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L129-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/352.js#L129-L132) · [Before (L725-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/352.js#L725-L740)

```diff
-       return {
-         snapshot: pD,
-         saveShowcase: async DD => {
-           const FD = await JD.saveShowcase(DD);
-           zD((DD => ({
-             ...DD,
-             showcase: FD
-           })))
-         },
-         claims: {
-           claim: jD,
-           claimAll: () => {
-             var DD;
-             return jD(null !== (DD = null === pD || void 0 === pD ? void 0 : pD.claimable) && void 0 !== DD ? DD : [])
-           }
-         }
+         eI({
+           kind: "cosmetics",
+           updates: JI
+         })
```

#### 19. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L742` → after: `L134-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L134-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/352.js#L134-L144) · [Before (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/352.js#L742)

```diff
-     }
+     })), (0, gI.c)((() => {
+       wI.clear(), MI = {}, pI.b.clear(), eI({
+         kind: "reset",
+         resume: !1
+       })
+     })), (0, gI.d)((() => {
+       wI.clear(), eI({
+         kind: "reset",
+         resume: !0
+       })
+     }))
```

#### 20. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L744-L746` → after: `L146-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L146-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/352.js#L146-L148) · [Before (L744-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/352.js#L744-L746)

```diff
-   44688: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => ZD
+   57172: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       packetTapSource: () => kI
```

#### 21. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L748-L750` → after: `L150-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L150-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/352.js#L150-L156) · [Before (L748-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/352.js#L748-L750)

```diff
-     var kD = FD(66),
-       sD = FD(41676),
-       UD = FD(44616);
+     var pI = iI(2706),
+       rI = iI(44180),
+       mI = iI(7844),
+       EI = iI(44530),
+       gI = iI(41948),
+       wI = iI(12),
+       MI = (iI(1829), iI(42437), iI(7856));
```

#### 22. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L752-L771` → after: `L158-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L158-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/352.js#L158-L177) · [Before (L752-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/352.js#L752-L771)

```diff
-     function xD(DD, JD, FD) {
-       const kD = [...DD];
-       return FD < kD.length ? [kD[JD], kD[FD]] = [kD[FD], kD[JD]] : kD.push(...kD.splice(JD, 1)), kD
-     }
- 
-     function dD(DD, JD, FD) {
-       let kD;
-       if ("shelf" === JD.from) {
-         if (null === JD.badge.face.unlockedAt || "off" === FD) return null;
-         kD = function(DD, JD, FD) {
-           const kD = DD.findIndex((DD => (0, UD.c)(JD, DD))),
-             sD = [...DD];
-           return -1 !== kD ? (sD[kD] = JD.face.key, xD(sD, kD, FD)) : (FD < sD.length ? sD[FD] = JD.face.key : sD.push(JD.face.key), sD)
-         }(DD, JD.badge, FD)
-       } else {
-         if (JD.index < 0 || JD.index >= DD.length) return null;
- ... (4 more removed lines; see GitHub link above)
+     function uI(II) {
+       const JI = II.host(),
+         iI = [],
+         pI = [NaN, NaN, NaN];
+       let mI = Number.MAX_SAFE_INTEGER,
+         EI = !1;
+       if (null !== JI && void 0 !== JI && JI.isCoreRunning)
+         if (JI.api.readPosition(JI.api.localId, pI)) {
+           EI = JI.chunks.isLoaded(pI[0], pI[1], pI[2]);
+           const II = JI.api.apiView;
+           mI = Math.max(Math.abs(rI.v.localVel(II, 0, 0)), Math.abs(rI.v.localVel(II, 0, 1)), Math.abs(rI.v.localVel(II, 0, 2))), EI || iI.push("the player's chunk isn't stored")
+         } else iI.push("the local player hasn't spawned");
+       else iI.push("no game session");
+       const gI = II.header();
+       let uI = !0;
+       if (II.rendererBound()) {
+ ... (4 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L773-L789` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/352.js#L179) · [Before (L773-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/352.js#L773-L789)

```diff
-       return kD.length === DD.length && kD.every(((JD, FD) => JD === DD[FD])) || kD.length > sD.h ? null : kD
-     }
-     const uD = 400,
-       pD = 8,
-       zD = 24,
-       jD = 48,
-       tD = .84,
-       eD = 50,
-       yD = "data-achievement-drop",
-       hD = {
-         phase: "idle"
-       },
-       rD = {
-         type: "none"
-       };
- 
- ... (1 more removed lines; see GitHub link above)
+       const eI = EI ? 0 : 1;
```

#### 24. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L791-L792` → after: `L181-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L181-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/352.js#L181-L190) · [Before (L791-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/352.js#L791-L792)

```diff
-         state: DD,
-         effect: JD
+         gameState: wI.d.get("gameState"),
+         playerChunkReady: EI,
+         pendingChunks: eI,
+         pendingByQueue: {
+           playerChunk: eI
+         },
+         sceneReady: uI,
+         notReady: iI,
+         playerPosition: pI,
+         playerSpeed: mI
```

#### 25. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L850-L858` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/352.js#L205-L206) · [Before (L850-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/352.js#L850-L858)

```diff
-           if (null === nD) return null;
-           const DD = (JD = qD.x, FD = qD.y, kD = nD.height, {
-             x: JD,
-             y: FD - zD - kD / 2
-           });
-           var JD, FD, kD;
-           nD.moveTo(DD.x, DD.y);
-           const sD = ID(DD.x, DD.y);
-           return ZD = "number" === typeof sD || "row" === sD, "row" === sD ? null : sD
+           const II = (0, gI.i)();
+           return null !== II && void 0 !== II && II.isCoreRunning ? II : null
```

#### 26. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L860-L923` → after: `L208-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L208-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/352.js#L208-L227) · [Before (L860-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/352.js#L860-L923)

```diff
-         iD = (DD, JD) => {
-           qD = {
-             x: DD,
-             y: JD
-           }, UD().over(FD, TD())
-         },
-         mD = DD => {
-           const JD = DD - SD;
-           if (SD = DD, yD = requestAnimationFrame(mD), null === kD || !CD || ZD) return;
-           const FD = kD.getBoundingClientRect(),
-             sD = kD.scrollTop;
-           kD.scrollTop += function(DD, JD, FD, kD) {
-             const sD = Math.min(jD, (FD - JD) / 3);
-             if (sD <= 0) return 0;
-             const UD = DD < JD + sD ? -(JD + sD - DD) : DD > FD - sD ? DD - (FD - sD) : 0;
-             if (0 === UD) return 0;
- ... (48 more removed lines; see GitHub link above)
+         iI = [0, 0, 0];
+       return {
+         loadState: () => {
+           const iI = uI({
+               host: gI.i,
+               ...II
+             }),
+             pI = JI(),
+             [mI, EI, wI] = iI.playerPosition;
+           let MI = 0;
+           if (pI && Number.isFinite(mI) && Number.isFinite(EI) && Number.isFinite(wI))
+             for (const [II, JI, gI] of xI) pI.chunks.isLoaded(mI + II * rI.G, EI + JI * rI.G, wI + gI * rI.G) || MI++;
+           else MI = 1;
+           return {
+             ...iI,
+             pendingChunks: MI,
+ ... (4 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L931-L1002` → after: `L231-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L231-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/352.js#L231-L233) · [Before (L931-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/352.js#L931-L1002)

```diff
-         YD = DD => {
-           const JD = function(DD, JD) {
-             switch (JD.type) {
-               case "press": {
-                 if ("idle" !== DD.phase) return GD(DD, rD);
-                 const {
-                   pointerId: FD,
-                   x: kD,
-                   y: sD
-                 } = JD;
-                 return GD({
-                   phase: "pending",
-                   pointerId: FD,
-                   startX: kD,
-                   startY: sD,
-                   x: kD,
- ... (56 more removed lines; see GitHub link above)
+         ticksRun: () => {
+           var JI, iI;
+           return null !== (JI = null === (iI = II.header()) || void 0 === iI ? void 0 : iI.tickIndex) && void 0 !== JI ? JI : null
```

#### 28. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L1004-L1107` → after: `L235-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L235-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/352.js#L235-L242) · [Before (L1004-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/352.js#L1004-L1107)

```diff
-         {
-           signal: MD
-         } = VD;
-       return window.addEventListener("pointerdown", (DD => {
-         YD({
-           type: "pointerDown",
-           pointerId: DD.pointerId
-         })
-       }), {
-         capture: !0,
-         signal: MD
-       }), window.addEventListener("pointermove", (DD => {
-         YD({
-           type: "move",
-           pointerId: DD.pointerId,
-           x: DD.clientX,
- ... (88 more removed lines; see GitHub link above)
+         pose: () => {
+           const II = JI();
+           if (null === II || void 0 === II || !II.api.readPosition(II.api.localId, iI)) return null;
+           const pI = II.api.apiView;
+           return {
+             p: [iI[0], iI[1], iI[2]],
+             h: rI.v.heading(pI, 0),
+             pi: rI.v.pitch(pI, 0)
```

#### 29. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L1136-L1138` → after: `L245-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L245-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/352.js#L245-L249) · [Before (L1136-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/352.js#L1136-L1138)

```diff
-         drop: (FD, kD) => {
-           const sD = null === kD ? null : dD(DD, FD, kD);
-           tD(), null !== sD && (null === JD || void 0 === JD || JD(sD))
+         eye: () => {
+           const II = JI();
+           if (!II) return null;
+           const iI = II.api.apiView;
+           return [rI.v.UJI(iI, 0, 0), rI.v.UJI(iI, 0, 1), rI.v.UJI(iI, 0, 2)]
```

#### 30. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L1140-L1222` → after: `L251-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L251-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/352.js#L251-L268) · [Before (L1140-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/352.js#L1140-L1222)

```diff
-         cancel: tD
-       }), hD = DD.join("\n"), {
-         cancel: rD
-       } = eD;
-       (0, kD.useEffect)((() => {
-         rD(), clearTimeout(jD.current), UD(null), uD(null)
-       }), [hD, rD]);
-       const GD = JD => null === sD ? null : dD(DD, sD, JD),
-         BD = DD => ({
-           [yD]: SD(DD),
-           onDragOver: JD => {
-             JD.currentTarget.contains(JD.target) && (JD.stopPropagation(), null !== GD(DD) ? (JD.preventDefault(), JD.dataTransfer.dropEffect = "move", uD(DD)) : uD(null))
-           },
-           onDragLeave: JD => {
-             (function(DD) {
-               const {
- ... (67 more removed lines; see GitHub link above)
+         look: II => {
+           const iI = JI();
+           return !!iI && (iI.clientApi.turnCamera([II[0], II[1], II[2]], 0), !0)
+         },
+         move: II => {
+           var iI;
+           const pI = JI();
+           return null !== (iI = null === pI || void 0 === pI ? void 0 : pI.padMove(II.x, II.y, II.speed, II.headingOffset, II.padBits, 0)) && void 0 !== iI && iI
+         },
+         blockAt: (II, iI, pI) => {
+           const rI = JI();
+           return rI ? rI.chunks.XE(II, iI, pI) : null
+         },
+         roomPlayers: () => EI.e.ids().length,
+         otherPlayerNames: () => {
+           var II;
+ ... (2 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L1224` → after: `L270-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L270-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/352.js#L270-L273) · [Before (L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/352.js#L1224)

```diff
-         off: () => null === JD ? {} : BD("off")
+         clientOption: II => pI.d.values[II],
+         onTicks: II => (0, mI.B)((JI => {
+           JI > 0 && II()
+         }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/353.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/353.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3)

#### 1. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L4-L8` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/353.js#L4-L9) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/353.js#L4-L8)

```diff
-   44719: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => dD,
-       e: () => xD,
-       g: () => UD
+   44597: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       iconPackKib: () => kI,
+       loadIconPack: () => wI,
+       packedBlockTexture: () => uI,
+       packedItemSprite: () => xI
```

#### 2. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L10-L11` → after: `L11-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L11-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/353.js#L11-L15) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/353.js#L10-L11)

```diff
-     const kD = 5e3;
-     let sD = null;
+     let pI = null,
+       rI = null,
+       mI = null;
+     const EI = new Map,
+       gI = new Set;
```

#### 3. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L13-L17` → after: `L17-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L17-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/353.js#L17-L63) · [Before (L13-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/353.js#L13-L17)

```diff
-     function UD(DD) {
-       sD = {
-         key: DD,
-         atMs: performance.now()
-       }
+     function wI() {
+       const II = "static/media/iconpack.d2e34e1b24e7103e.bin";
+       return mI ??= (async () => {
+         const JI = await fetch(`${iI.p}${II}`, {
+           priority: "low"
+         });
+         if (!JI.ok) throw new Error(`HTTP ${JI.status}`);
+         const mI = await JI.blob(),
+           EI = new DataView(await mI.slice(0, 4).arrayBuffer()).getUint32(0, !0),
+           gI = JSON.parse(await mI.slice(4, 4 + EI).text());
+         let wI = 4 + EI;
+         const MI = II => {
+             const JI = new Map;
+             for (const [iI, pI] of II) JI.set(iI, {
+               start: wI,
+               end: wI + pI
+ ... (31 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L21-L191` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/353.js#L67) · [Before (L21-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/353.js#L21-L191)

```diff
-       return sD && performance.now() - sD.atMs < kD ? sD.key : null
-     }
- 
-     function dD() {
-       sD = null
-     }
-   },
-   45788: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       LegacyAchievementsMenuBody: () => CD,
-       LegacyAchievementsTabLabel: () => SD,
-       LegacyAchievementsTabShown: () => ID,
-       default: () => nD
-     });
-     FD(41656);
-     var kD = FD(66),
- ... (155 more removed lines; see GitHub link above)
+       return null === pI ? 0 : Math.round(pI.size / 1024)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/354.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/354.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248)

#### 1. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/354.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/354.js#L4)

```diff
-   44722: (DD, JD, FD) => {
+   44617: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/354.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/354.js#L6)

```diff
-       BloxdInformation: () => eD
+       default: () => pI
```

#### 3. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L8-L151` → after: `L8-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L8-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/354.js#L8-L63) · [Before (L8-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/354.js#L8-L151)

```diff
-     var kD = FD(1447),
-       sD = FD(66),
-       UD = FD(105),
-       xD = FD(1862),
-       dD = FD(791),
-       uD = FD(1788),
-       pD = FD(1349);
-     const zD = (0, sD.lazy)((() => Promise.all([FD.e(174), FD.e(722)]).then((() => FD(9391))))),
-       jD = (0, sD.lazy)((() => FD.e(177).then((() => FD(9406)))));
- 
-     function tD() {
-       return (0, pD.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, pD.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: "Security Exploit Bounty Program"
- ... (128 more removed lines; see GitHub link above)
+     const pI = {
+       welcome: iI.p + "static/media/welcome.be414805a7c783d387a7.svg",
+       games_10: iI.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
+       games_25: iI.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
+       games_100: iI.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
+       games_1000: iI.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
+       play_hour: iI.p + "static/media/play_hour.e5c21282e59766955a85.svg",
+       play_3_hours: iI.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
+       play_10_hours: iI.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
+       first_win: iI.p + "static/media/first_win.61235402b633372c130b.svg",
+       wins_25: iI.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
+       wins_250: iI.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
+       try_again: iI.p + "static/media/try_again.cc21320de2af593b8f51.svg",
+       losses_100: iI.p + "static/media/losses_100.f8513593a160579d325e.svg",
+       losses_1000: iI.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
+       blocks_placed_100: iI.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
+ ... (40 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/355.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/355.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de)

#### 1. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/355.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/355.js#L4)

```diff
-   44728: (DD, JD, FD) => {
+   44962: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L6-L7` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/355.js#L6-L9) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/355.js#L6-L7)

```diff
-       blankPhotoCode: () => uD,
-       reportBlankPhoto: () => pD
+       AchievementsMenuBody: () => CI,
+       AchievementsTabLabel: () => hI,
+       AchievementsTabShown: () => cI,
+       default: () => KI
```

#### 3. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L9-L19` → after: `L11-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L11-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/355.js#L11-L30) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/355.js#L9-L19)

```diff
-     var kD = FD(2522),
-       sD = FD(1578),
-       UD = FD(105),
-       xD = FD(938),
-       dD = FD(6632);
- 
-     function uD(DD, JD, FD, kD, sD) {
-       return `${DD}-${JD}-${null===FD?"noloss":FD>=kD?"loss_photo":`loss_${(0,dD.j)(kD-FD)}`}-${sD}`
-     }
- 
-     function pD(DD, JD, FD, dD) {
+     iI(42060);
+     var pI = iI(66),
+       rI = iI(453),
+       mI = iI(1429),
+       EI = iI(1566),
+       gI = iI(2048),
+       wI = iI(44965),
+       MI = iI(45008),
+       uI = iI(45012),
+       xI = iI(45036),
+       kI = iI(45104),
+       eI = iI(45051),
+       PI = iI(45111),
+       DI = iI(42082),
+       LI = iI(45132),
+       XI = iI(38624),
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L21-L24` → after: `L32-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L32-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/355.js#L32-L201) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/355.js#L21-L24)

```diff
-       const jD = (0, UD.getOperatingSystem)(),
-         tD = "ios" === jD ? `ios_${(0,xD.c)()}` : jD,
-         eD = uD(null !== (pD = null === (zD = (0, sD.ab)().gameRender()) || void 0 === zD ? void 0 : zD.renderer) && void 0 !== pD ? pD : "unknown", tD, dD, FD, JD);
-       (0, kD.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${DD} times on ${(0,UD.getBrowserName)()}, then ${JD}`), eD)
+       let {
+         labelled: pI
+       } = II;
+       const {
+         t: rI,
+         selectedLanguage: mI
+       } = (0, EI.D)(), {
+         claimable: gI
+       } = (0, MI.f)(), wI = (0, MI.j)(), uI = (0, DI.g)(wI ? null : PI.e), xI = (0, PI.i)("loaded" === uI.status ? uI.response : null, null), kI = wI ? gI.length : null !== (JI = null === (iI = xI.snapshot) || void 0 === iI ? void 0 : iI.claimable.length) && void 0 !== JI ? JI :  … [truncated]
+       return (0, HI.jsxs)(HI.Fragment, {
+         children: [(0, HI.jsx)("span", {
+           className: pI ? "PauseMenuIconName" : "VisuallyHidden",
+           children: rI("achievements:tab")
+         }), kI > 0 && (0, HI.jsx)("span", {
+           className: "AchievementsTabCount",
+           role: "img",
+ ... (154 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/356.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/356.js` (57 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9)

#### 1. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L4)

```diff
-   44781: (DD, JD, FD) => {
+   45012: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L6)

```diff
-       d: () => mD
+       c: () => BI
```

#### 3. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L9-L38` → after: `L9-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L9-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L9-L33) · [Before (L9-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L9-L38)

```diff
-       sD = FD(6837),
-       UD = FD(1447),
-       xD = FD(2772),
-       dD = FD(2100),
-       uD = FD(1902),
-       pD = FD(5340),
-       zD = FD(1862),
-       jD = FD(1875),
-       tD = FD(2677),
-       eD = FD(42180),
-       yD = FD(42193),
-       hD = FD(42191),
-       rD = FD(42186),
-       GD = FD(3082),
-       BD = FD(42306),
-       LD = FD(5348),
- ... (14 more removed lines; see GitHub link above)
+       rI = iI(88),
+       mI = iI(1427),
+       EI = iI.n(mI),
+       gI = iI(4572),
+       wI = iI(42073),
+       MI = iI(1566),
+       uI = iI(4646),
+       xI = iI(38629),
+       kI = iI(7136),
+       eI = iI(45015),
+       PI = iI(45023),
+       DI = iI(2008),
+       LI = iI(1868),
+       XI = iI(1908),
+       HI = iI(45036),
+       qI = iI(45045),
+ ... (9 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L43-L49` → after: `L37-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L37-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L37-L43) · [Before (L43-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L43-L49)

```diff
-         state: sD,
-         lobbyName: uD,
-         listed: zD,
-         isListed: jD,
-         nB: tD,
-         uZ: eD,
-         statusOf: yD
+         badge: JI,
+         snapshot: iI,
+         context: rI,
+         shownKey: mI,
+         onShowTier: gI,
+         onClose: wI,
+         nowMs: uI
```

#### 5. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L54-L171` → after: `L48-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L48-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L48-L66) · [Before (L54-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L54-L171)

```diff
-       } = (0, UD.I)(), BD = (0, dD.j)(), bD = (0, xD.l)("players"), TD = null === bD.localId ? null : null !== (JD = null === (FD = bD.byId[bD.localId]) || void 0 === FD ? void 0 : FD.name) && void 0 !== JD ? JD : null, iD = (0, kD.useMemo)((() => (0, rD.k)(BD.friends, uD, sD.her … [truncated]
-         let {
-           refused: JD,
-           listed: FD,
-           here: kD,
-           friends: sD,
-           excluded: UD
-         } = DD;
-         const xD = ID(UD),
-           dD = DD => DD.filter((DD => {
-             const JD = DD.toLowerCase();
-             return !xD.has(JD) && (xD.add(JD), !0)
-           }));
-         return {
-           added: [],
-           refused: dD(JD),
- ... (102 more removed lines; see GitHub link above)
+       } = (0, MI.D)(), LI = (0, PI.z)(JI, mI), yI = (0, PI.s)(JI, LI), cI = null === LI.unlockedAt, AI = (0, CI.l)(xI, LI), jI = cI ? LI : JI.next, oI = null === jI || null === jI.countsIn || jI.hidden ? null : (0, CI.j)(xI, jI.countsIn, jI.scope, jI.countsInMaxPerMinute), fI = r … [truncated]
+         after: dI
+       } = (0, kI.e)(SI, "y", LI.key), aI = (0, pI.useRef)(!0);
+       return (0, pI.useEffect)((() => {
+         var II;
+         null === mI || aI.current || (null === (II = TI.current) || void 0 === II || II.focus());
+         aI.current = !1
+       }), [mI]), (0, NI.jsxs)(FI.d, {
+         level: 3,
+         size: "medium",
+         surface: "panel",
+         ref: SI,
+         className: EI()("AchievementCabinetDetail", (0, qI.h)(LI.difficulty), {
+           MoreBelow: dI
+         }),
+         children: [(0, NI.jsx)(DI.Q, {
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L173` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L68) · [Before (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L173)

```diff
-             status: FD
+             name: "xmark"
```

#### 7. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L182-L190` → after: `L71-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L71-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L71-L101) · [Before (L182-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L182-L190)

```diff
-           className: "LobbyManageRuleRow",
-           children: [(0, VD.jsx)("div", {
-             className: "SliderText",
-             children: kD("lobbyManage:description")
-           }), (0, VD.jsx)(CD.f, {
-             value: FD.description,
-             ariaLabel: kD("lobbyManage:description"),
-             wide: !0,
-             onSave: DD => sD("description", DD)
+           ref: TI,
+           className: "AchievementCabinetDetailHead",
+           tabIndex: -1,
+           children: [(0, NI.jsx)(ZI.b, {
+             className: "AchievementCabinetDetailIcon",
+             scope: LI.scope,
+             id: LI.id,
+             locked: cI,
+             hidden: LI.hidden
+           }), (0, NI.jsxs)("div", {
+             className: "AchievementCabinetDetailHeading",
+             children: [(0, NI.jsx)("span", {
+               className: "AchievementCabinetDetailTitle",
+               children: (0, CI.G)(xI, LI)
+             }), (0, NI.jsxs)("span", {
+               className: "AchievementCabinetDetailSub",
+ ... (15 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L192-L200` → after: `L103-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L103-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L103-L106) · [Before (L192-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L192-L200)

```diff
-         }), xD("description"), (0, VD.jsxs)("div", {
-           className: "LobbyManageRuleRow",
-           children: [(0, VD.jsx)("div", {
-             className: "SliderText",
-             children: kD("lobbyManage:emojis")
-           }), (0, VD.jsx)(CD.f, {
-             value: FD.emojis,
-             ariaLabel: kD("lobbyManage:emojis"),
-             onSave: DD => sD("emojis", DD)
+         }), (AI || null !== oI) && (0, NI.jsxs)("p", {
+           className: "AchievementCabinetDetailDescription",
+           children: [AI, null !== oI && (0, NI.jsx)(WI, {
+             text: oI
```

#### 9. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L202-L212` → after: `L108-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L108-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L108-L117) · [Before (L202-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L202-L212)

```diff
-         }), xD("emojis"), (0, VD.jsxs)("div", {
-           className: "LobbyManageRuleRow",
-           children: [(0, VD.jsx)("div", {
-             className: "SliderText",
-             children: kD("lobbyManage:colour")
-           }), (0, VD.jsx)(iD, {
-             value: FD.colour,
-             ariaLabel: kD("lobbyManage:colour"),
-             onSave: DD => {
-               sD("colour", DD)
-             }
+         }), (0, NI.jsx)(VI, {
+           view: LI
+         }), fI && (0, NI.jsx)(nI.e, {
+           rarity: fI
+         }), null !== LI.companion && (0, NI.jsxs)("span", {
+           className: "AchievementCabinetDetailCompanion",
+           children: [(0, NI.jsx)(XI.d, {
+             name: "user-group"
+           }), xI("achievements:earnedWith", {
+             name: LI.companion
```

#### 10. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L214-L277` → after: `L119-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L119-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L119-L148) · [Before (L214-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L214-L277)

```diff
-         }), xD("colour")]
-       })
-     }
- 
-     function iD(DD) {
-       let {
-         value: JD,
-         ariaLabel: FD,
-         onSave: sD
-       } = DD;
-       const UD = (0, kD.useRef)(null),
-         xD = (0, kD.useRef)({
-           value: JD,
-           onSave: sD
-         });
-       xD.current = {
- ... (48 more removed lines; see GitHub link above)
+         }), rI.friends && (0, NI.jsx)(hI.b, {
+           friends: rI.friends,
+           achievementKey: LI.key,
+           companion: LI.companion
+         }), (rI.claims || rI.saveShowcase) && (0, NI.jsxs)("div", {
+           className: EI()("AchievementCabinetDetailActions", {
+             Hidden: cI
+           }),
+           children: [rI.claims && (0, NI.jsx)(HI.d, {
+             badge: JI,
+             claims: rI.claims,
+             className: "AchievementCabinetDetailAction",
+             failedClassName: "AchievementCabinetDetailActionFailed"
+           }), null !== JI.face.unlockedAt && rI.saveShowcase && (0, NI.jsx)(GI, {
+             badge: JI,
+             snapshot: iI,
+ ... (14 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L288-L290` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L154) · [Before (L288-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L288-L290)

```diff
-         manage: FD,
-         lobbyName: xD,
-         worldCode: tD
+         view: JI
```

#### 12. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L293-L321` → after: `L157-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L157-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L157-L163) · [Before (L293-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L293-L321)

```diff
-         t: BD
-       } = (0, UD.I)(), {
-         settings: LD,
-         loading: SD,
-         change: fD,
-         retry: nD,
-         refresh: qD
-       } = (0, eD.i)(xD), ID = (0, dD.j)(), {
-         state: cD
-       } = FD, iD = (0, kD.useRef)(LD);
-       iD.current = LD;
-       const mD = KD(null !== (JD = cD.whitelist) && void 0 !== JD ? JD : []),
-         ED = null !== cD.whitelist;
-       (0, kD.useEffect)((() => {
-         const DD = iD.current;
-         null !== DD && (DD.visibility !== cD.visibility || ED && KD(DD.whitelist) !== mD) && qD()
- ... (13 more removed lines; see GitHub link above)
+         t: iI,
+         selectedLanguage: pI
+       } = (0, MI.D)();
+       return null !== JI.unlockedAt ? (0, NI.jsx)("span", {
+         className: "AchievementCabinetDetailDate",
+         children: JI.undated ? iI("achievements:earned") : iI("achievements:unlockedOn", {
+           date: (0, CI.b)(pI.code, JI.unlockedAt)
```

#### 13. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L323-L423` → after: `L165-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L165-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L165-L170) · [Before (L323-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L323-L423)

```diff
-       }, ND = async DD => {
-         if (null === LD || DD === LD.visibility) return;
-         (0, uD.reportAnalyticsClick)({
-           id: "lobby_manage.set_mode",
-           value: DD
-         });
-         const JD = "whitelist" === DD ? (0, rD.h)((0, rD.k)(ID.friends, xD, cD.here.map((DD => DD.name))), GD.e.getRecentlyInvited(xD), LD.whitelist) : [],
-           FD = await YD({
-             setVisibility: DD
-           }, (JD => ({
-             ...JD,
-             visibility: DD
-           })));
-         MD("mode", FD), null === FD || "error" in FD || await (async DD => {
-           for (const JD of (0, rD.n)(DD, sD.C))
-             if (!await fD({
- ... (85 more removed lines; see GitHub link above)
+       }) : JI.hidden ? (0, NI.jsx)("span", {
+         className: "AchievementCabinetDetailSecret",
+         children: iI("achievements:secretProgress")
+       }) : JI.progress && (0, NI.jsx)(cI.e, {
+         value: JI.progress.value,
+         target: JI.progress.target
```

#### 14. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L430-L431` → after: `L176-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L176-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L176-L178) · [Before (L430-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L430-L431)

```diff
-         manage: FD,
-         lobbyName: kD
+         view: JI,
+         next: iI,
+         onPick: pI
```

#### 15. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L434-L446` → after: `L181-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L181-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L181-L220) · [Before (L434-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L434-L446)

```diff
-         t: sD
-       } = (0, UD.I)(), {
-         state: xD
-       } = FD, dD = (0, BD.f)(), zD = null !== (JD = xD.whitelist) && void 0 !== JD ? JD : [];
-       return (0, VD.jsxs)("div", {
-         className: "LobbyManagePage",
-         children: [(0, VD.jsxs)(ZD.d, {
-           className: "LobbyManageBox",
-           children: [(0, VD.jsx)(pD.e, {
-             label: sD("worldSocial:whoCanJoin")
-           }), (0, VD.jsx)("div", {
-             className: "LobbyManageModeText",
-             children: sD(`worldSocial:${xD.visibility}`)
+         t: rI,
+         selectedLanguage: mI
+       } = (0, MI.D)(), gI = null === JI.unlockedAt, wI = gI ? (0, CI.M)(rI, mI.code, JI.xp) : JI.undated ? rI("achievements:earned") : (0, CI.b)(mI.code, JI.unlockedAt);
+       return (0, NI.jsxs)("button", {
+         type: "button",
+         className: EI()("AchievementCabinetTier", (0, qI.h)(JI.difficulty), {
+           Locked: gI,
+           Next: iI
+         }),
+         onClick: pI,
+         children: [(0, NI.jsx)(ZI.b, {
+           scope: JI.scope,
+           id: JI.id,
+           locked: gI,
+           hidden: JI.hidden,
+           lockBadge: !1
+ ... (24 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L516` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L228) · [Before (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L516)

```diff
-         status: JD
+         text: JI
```

#### 17. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L518-L520` → after: `L230-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L230-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L230-L236) · [Before (L518-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L518-L520)

```diff
-       return (0, jD.jsx)("span", {
-         className: UD()("LobbyManageStatus", {
-           LobbyManageStatusRefused: !JD.ok
+       return (0, NI.jsx)(LI.g, {
+         delayShow: 0,
+         tapToggles: !0,
+         edgeGap: 8,
+         tooltipInner: (0, NI.jsx)("div", {
+           className: "CircleInfoTooltip",
+           children: JI
```

#### 18. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L522-L523` → after: `L238-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L238-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L238-L244) · [Before (L522-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L522-L523)

```diff
-         children: (0, jD.jsx)(dD.d, {
-           text: JD.text
+         children: (0, NI.jsx)("button", {
+           type: "button",
+           className: "AchievementCabinetDetailCountsIn",
+           "aria-label": JI,
+           children: (0, NI.jsx)(XI.d, {
+             name: "circle-question"
+           })
```

#### 19. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L530-L535` → after: `L251-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L251-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L251-L253) · [Before (L530-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L530-L535)

```diff
-         names: JD,
-         cap: FD,
-         filterFrom: sD,
-         moreLabel: UD,
-         reveal: dD = null,
-         renderRow: tD
+         badge: JI,
+         snapshot: iI,
+         save: rI
```

#### 20. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L539-L559` → after: `L257-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L257-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L257-L265) · [Before (L539-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L539-L559)

```diff
-       } = (0, xD.I)(), [yD, hD] = (0, kD.useState)(!1), [rD, GD] = (0, kD.useState)(""), BD = yD || null !== dD && JD.indexOf(dD) >= FD, LD = (BD || JD.length <= FD) && null !== sD && JD.length > sD, SD = rD.trim().toLowerCase();
-       let fD = BD ? JD : JD.slice(0, FD);
-       return LD && "" !== SD && (fD = fD.filter((DD => DD.toLowerCase().includes(SD)))), (0, jD.jsxs)(jD.Fragment, {
-         children: [LD && (0, jD.jsx)(uD.b, {
-           className: "LobbyManageFilter",
-           placeholderText: eD("lobbyManage:findName"),
-           ariaLabel: eD("lobbyManage:findName"),
-           onValueChange: DD => {
-             GD(DD)
-           }
-         }), fD.length > 0 && (0, jD.jsx)("div", {
-           className: "PlayerRows",
-           children: fD.map(((DD, JD) => tD(DD, fD.length - JD)))
-         }), !BD && JD.length > FD && (0, jD.jsx)("div", {
-           className: "LobbyManageMore",
-           children: (0, jD.jsx)(pD.e, {
- ... (5 more removed lines; see GitHub link above)
+       } = (0, MI.D)(), [EI, gI] = (0, pI.useState)(!1), uI = (0, yI.g)(), [xI, kI] = (0, pI.useState)(null), eI = II => (0, PI.b)(JI, II), HI = iI.showcase.some(eI), qI = !HI && iI.showcase.length >= wI.e;
+       return (0, NI.jsxs)(NI.Fragment, {
+         children: [(0, NI.jsx)(LI.g, {
+           tooltipInner: mI("achievements:showcaseFull"),
+           hideTooltip: !qI,
+           children: (0, NI.jsxs)(DI.V, {
+             className: "AchievementCabinetDetailAction",
+             active: HI,
+             disabled: qI || EI || uI,
```

#### 21. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L561-L562` → after: `L267-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L267-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L267-L276) · [Before (L561-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L561-L562)

```diff
-               hD(!0)
-             }
+               const II = JI.face.key;
+               gI(!0), kI(null), rI(HI ? iI.showcase.filter((II => !eI(II))) : [...iI.showcase, II]).catch((JI => {
+                 console.warn("Couldn't save the achievement showcase", JI), kI(II)
+               })).finally((() => {
+                 gI(!1)
+               }))
+             },
+             children: [(0, NI.jsx)(XI.d, {
+               name: "star"
+             }), mI(HI ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
```

#### 22. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L567-L647` → after: `L284-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L284-L285) · [Before (L567-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L567-L647)

```diff
- 
-     function yD(DD) {
-       let {
-         value: JD,
-         placeholder: FD,
-         ariaLabel: sD,
-         maxLength: xD,
-         wide: dD = !1,
-         onSave: pD
-       } = DD;
-       const zD = (0, kD.useRef)(null),
-         [tD, eD] = (0, kD.useState)(0),
-         yD = (0, kD.useRef)(!0),
-         hD = (0, kD.useRef)(null),
-         rD = (0, kD.useRef)({
-           value: JD,
- ... (65 more removed lines; see GitHub link above)
+     var jI = iI(468);
+     const oI = (0, pI.memo)((function(II) {
```

#### 23. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L649-L655` → after: `L287-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L287-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L287-L293) · [Before (L649-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L649-L655)

```diff
-         name: xD,
-         place: fD,
-         openedIn: nD,
-         isYou: qD,
-         manage: ID,
-         hiddenNames: cD,
-         zIndex: CD
+         badge: JI,
+         rarities: iI,
+         picked: pI,
+         onPick: rI,
+         dragProps: mI,
+         endsIn: gI = null,
+         caption: wI = null
```

#### 24. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L660-L740` → after: `L298-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L298-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L298-L333) · [Before (L660-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L660-L740)

```diff
-       } = (0, sD.I)(), [bD, TD] = (0, kD.useState)(null), {
-         state: iD
-       } = ID, mD = `player:${xD}`, KD = (0, pD.h)(fD, null !== iD.gamemodes), ED = ID.statusOf(mD), YD = ID.isPending(mD), MD = (0, hD.f)(), ND = Date.now(), aD = DD => {
-         var JD, FD;
-         return null !== (JD = null === (FD = (DD => iD.roles.find((JD => JD.role === DD)))(DD)) || void 0 === FD ? void 0 : FD.label) && void 0 !== JD ? JD : DD
-       }, RD = DD => {
-         const JD = SD[DD];
-         return void 0 === JD ? void 0 : ZD(JD)
-       }, HD = "here" === fD.section || "away" === fD.section ? fD.player : null, oD = null !== (JD = MD.get("role")) && void 0 !== JD ? JD : null === HD || void 0 === HD ? void 0 : HD.role, gD = "here" === fD.section ? fD.player.id : null, {
-         playerSocialPreview: vD,
-         isFriend: PD
-       } = null === gD ? {
-         playerSocialPreview: (0, eD.e)(xD, null),
-         isFriend: !1
-       } : (0, tD.f)(gD, xD), lD = function() {
-         ID.send(...arguments)
- ... (65 more removed lines; see GitHub link above)
+       } = (0, MI.D)(), {
+         face: kI
+       } = JI, eI = JI.tiers.length > 1, DI = iI.get(kI.key), LI = (0, PI.i)(JI), XI = null !== LI, HI = [(0, CI.G)(uI, kI), ...DI ? [(0, CI.x)(uI, xI.code, DI)] : [], ...XI ? [uI("achievements:toClaimTag")] : [], ...gI ? [(0, CI.r)(uI, xI.code, gI)] : [], ...null !== wI ? [wI] :  … [truncated]
+       return (0, NI.jsxs)("button", {
+         ...mI,
+         type: "button",
+         className: EI()("AchievementCabinetBadge", {
+           Picked: pI,
+           ToClaim: XI
+         }),
+         "aria-pressed": pI,
+         title: HI,
+         onClick: II => {
+           rI(JI.key, II.currentTarget)
+         },
+         children: [(0, NI.jsxs)("span", {
+ ... (20 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L742-L851` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L335) · [Before (L742-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L742-L851)

```diff
-             }), (0, BD.jsx)(dD.l, {
-               className: "LobbyManageIconButton SmallTextLight",
-               onClick: () => {
-                 TD(null)
-               },
-               children: ZD("general:cancel")
-             })]
-           }), null === bD && (0, BD.jsxs)(BD.Fragment, {
-             children: [(0, BD.jsxs)("div", {
-               className: "LobbyManageChoices",
-               children: [KD.gamemode && null !== HD && (0, BD.jsx)(yD.e, {
-                 options: (null !== (FD = iD.gamemodes) && void 0 !== FD ? FD : []).map((DD => ({
-                   value: DD.value,
-                   label: (0, rD.b)(ZD, DD.label, cD)
-                 }))),
-                 value: null !== (UD = MD.get("gamemode")) && void 0 !== UD ? UD : HD.gamemode,
- ... (94 more removed lines; see GitHub link above)
+             }, II.key)))
```

#### 26. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L853` → after: `L337-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L337-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L337-L340) · [Before (L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L853)

```diff
-         })
+         }), null !== wI && (0, NI.jsx)("span", {
+           className: "AchievementCabinetBadgeCaption",
+           children: wI
+         })]
```

#### 27. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L856-L859` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L354) · [Before (L856-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L856-L859)

```diff
-     var nD = FD(5439);
-     const qD = 5,
-       ID = 20,
-       cD = 20;
+     var sI = iI(45028);
```

#### 28. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L864-L866` → after: `L358-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L358-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L358-L368) · [Before (L864-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L864-L866)

```diff
-         manage: tD,
-         focusRequest: eD,
-         onFocused: yD
+         snapshot: JI,
+         set: iI,
+         badges: pI,
+         summary: rI,
+         retiresAtMs: mI,
+         nowMs: gI,
+         rarities: wI,
+         picked: uI,
+         onPick: xI,
+         dragProps: kI,
+         sectionRef: eI
```

#### 29. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L869-L892` → after: `L371-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L371-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L371-L376) · [Before (L869-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L869-L892)

```diff
-         t: hD
-       } = (0, sD.I)(), rD = (0, UD.l)("players"), LD = (0, UD.l)("hiddenPlayerNames"), SD = (0, kD.useRef)(null), {
-         state: CD
-       } = tD, ZD = null === rD.localId ? null : null !== (JD = null === (FD = rD.byId[rD.localId]) || void 0 === FD ? void 0 : FD.name) && void 0 !== JD ? JD : null, [VD] = (0, kD.useState)((() => (0, pD.r)(CD, ZD))), bD = (0, pD.n)(VD, CD, ZD), [TD, iD] = (0, kD.useState)(!1), m … [truncated]
-       (0, kD.useEffect)((() => {
-         var DD, JD;
-         if (null === eD) return;
-         const FD = null === (DD = SD.current) || void 0 === DD ? void 0 : DD.querySelector(`[data-lobby-manage-row="${CSS.escape(eD.name)}"]`);
-         null === FD || void 0 === FD || FD.scrollIntoView({
-           block: "center"
-         }), null === FD || void 0 === FD || null === (JD = FD.querySelector(".ProfilePreview")) || void 0 === JD || JD.focus({
-           preventScroll: !0
-         }), yD(eD.seq)
-       }), [null === eD || void 0 === eD ? void 0 : eD.seq]);
-       const ED = DD => (JD, FD) => (0, BD.jsx)(fD, {
-         name: JD,
- ... (8 more removed lines; see GitHub link above)
+         t: PI,
+         selectedLanguage: DI
+       } = (0, MI.D)(), LI = DI.code, HI = (0, sI.r)(JI, iI.scope), qI = null === mI || rI.mastered ? null : (0, KI.c)(mI, gI), hI = PI("achievements:toClaim", {
+         count: rI.toClaim.toLocaleString(LI)
+       });
+       return (0, NI.jsxs)("section", {
```

#### 30. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L894-L944` → after: `L378-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L378-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L378-L388) · [Before (L894-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L894-L944)

```diff
-         className: "LobbyManagePage LobbyManagePlayers",
-         children: [bD.here.length > 0 && (0, BD.jsxs)(nD.d, {
-           className: "LobbyManageBox",
-           children: [(0, BD.jsxs)("div", {
-             className: "LobbyManageBoxHeading",
-             children: [(0, BD.jsx)(xD.e, {
-               label: hD("lobbyManage:here"),
-               meta: CD.here.length
-             }), mD >= pD.o && !TD && (0, BD.jsxs)(dD.T, {
-               className: "LobbyManageTitleAction SmallTextLight",
-               padDestructive: !0,
-               disabled: tD.isPending("kickAll"),
-               onClick: () => {
-                 iD(!0)
-               },
-               children: [(0, BD.jsx)(uD.e, {
- ... (35 more removed lines; see GitHub link above)
+         className: "AchievementCabinetShelf",
+         children: [(0, NI.jsxs)("div", {
+           className: "AchievementCabinetShelfLabel",
+           children: [rI.mastered && (0, NI.jsx)(XI.d, {
+             name: "crown"
+           }), (0, NI.jsx)("span", {
+             children: (0, CI.A)(PI, iI.scope)
+           }), HI > 0 && (0, NI.jsx)("span", {
+             className: "AchievementCabinetShelfSecrets",
+             children: 1 === HI ? PI("achievements:secretsEarnedOne") : PI("achievements:secretsEarnedMany", {
+               count: HI.toLocaleString(LI)
```

#### 31. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L946-L963` → after: `L390-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L390-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L390-L395) · [Before (L946-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L946-L963)

```diff
-           }), (0, BD.jsx)(GD.c, {
-             names: bD.here,
-             cap: bD.here.length,
-             filterFrom: cD,
-             moreLabel: "",
-             renderRow: ED("here")
-           })]
-         }), bD.away.length > 0 && (0, BD.jsxs)(nD.d, {
-           className: "LobbyManageBox",
-           children: [(0, BD.jsx)(xD.e, {
-             label: hD("lobbyManage:notHere"),
-             meta: bD.away.length
-           }), (0, BD.jsx)(GD.c, {
-             names: bD.away,
-             cap: qD,
-             filterFrom: null,
- ... (2 more removed lines; see GitHub link above)
+           }), qI && (0, NI.jsx)("span", {
+             className: "AchievementCabinetShelfEndsIn",
+             children: (0, CI.r)(PI, LI, qI)
+           }), (0, NI.jsx)("span", {
+             className: EI()("AchievementCabinetShelfCount", {
+               Mastered: rI.mastered
```

#### 32. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L965-L981` → after: `L397-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L397-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L397-L405) · [Before (L965-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L965-L981)

```diff
-             reveal: null !== (zD = null === eD || void 0 === eD ? void 0 : eD.name) && void 0 !== zD ? zD : null,
-             renderRow: ED("away")
-           })]
-         }), bD.banned.length > 0 && (0, BD.jsxs)(nD.d, {
-           className: "LobbyManageBox",
-           children: [(0, BD.jsx)(xD.e, {
-             label: hD("lobbyManage:banned"),
-             meta: bD.banned.length
-           }), (0, BD.jsx)(GD.c, {
-             names: bD.banned,
-             cap: qD,
-             filterFrom: ID,
-             moreLabel: hD("lobbyManage:allCount", {
-               count: bD.banned.length
-             }),
-             reveal: null !== (jD = null === eD || void 0 === eD ? void 0 : eD.name) && void 0 !== jD ? jD : null,
- ... (1 more removed lines; see GitHub link above)
+             children: PI("achievements:unlockedCount", {
+               unlocked: rI.unlocked,
+               total: rI.total
+             })
+           }), rI.toClaim > 0 && (0, NI.jsx)("span", {
+             className: "AchievementCabinetShelfClaim",
+             title: hI,
+             "aria-label": hI,
+             children: rI.toClaim.toLocaleString(LI)
```

#### 33. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L986-L1008` → after: `L425-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L425-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L425-L426) · [Before (L986-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L986-L1008)

```diff
-   },
-   44790: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => nD
-     });
-     var kD = FD(66),
-       sD = FD(1447),
-       UD = FD(2772),
-       xD = FD(1902),
-       dD = FD(5340),
-       uD = FD(42306),
-       pD = FD(9546),
-       zD = FD(1761),
-       jD = FD(1862),
-       tD = FD(5051),
-       eD = FD(2204),
- ... (7 more removed lines; see GitHub link above)
+ 
+     function SI(II) {
```

#### 34. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L1010-L1016` → after: `L428-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L428-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L428-L432) · [Before (L1010-L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L1010-L1016)

```diff
-         rule: FD,
-         value: kD,
-         status: UD,
-         pending: xD,
-         hiddenNames: dD,
-         PuD: uD,
-         onAction: eD
+         groups: JI,
+         rarities: iI,
+         picked: pI,
+         onPick: rI,
+         dragProps: mI
```

#### 35. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L1019-L1071` → after: `L435-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L435-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L435-L443) · [Before (L1019-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L1019-L1071)

```diff
-         t: yD
-       } = (0, sD.I)(), LD = DD => uD(FD, DD), fD = (DD, JD) => {
-         eD(FD, DD, JD)
-       }, nD = (0, hD.b)(yD, FD.label, dD), qD = FD.info ? (0, hD.b)(yD, FD.info, dD) : void 0, ID = FD.placeholder ? (0, hD.b)(yD, FD.placeholder, dD) : void 0, cD = (null !== (JD = FD.options) && void 0 !== JD ? JD : []).map((DD => ({
-         value: DD.value,
-         label: (0, hD.b)(yD, DD.label, dD)
-       }))), CD = Math.max(0, ...cD.map((DD => function(DD) {
-         let JD = 0;
-         for (const FD of DD) JD += BD.test(FD) ? 2 : 1;
-         return JD
-       }(DD.label)))), ZD = UD && (0, GD.jsx)("div", {
-         className: "LobbyManageRuleStatus",
-         children: (0, GD.jsx)(rD.d, {
-           status: UD
-         })
-       }), VD = (0, GD.jsxs)("div", {
- ... (37 more removed lines; see GitHub link above)
+         t: EI,
+         selectedLanguage: gI
+       } = (0, MI.D)();
+       return (0, NI.jsxs)("section", {
+         className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
+         children: [(0, NI.jsx)("div", {
+           className: "AchievementCabinetShelfLabel",
+           children: (0, NI.jsx)("span", {
+             children: EI("achievements:limitedTime")
```

#### 36. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L1073-L1114` → after: `L445-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L445-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L445-L473) · [Before (L1073-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L1073-L1114)

```diff
-         }), ("number" === FD.kind || "text" === FD.kind) && (0, GD.jsx)(rD.f, {
-           value: null === kD ? "" : String(kD),
-           placeholder: ID,
-           ariaLabel: nD,
-           onSave: DD => {
-             const JD = DD.trim(),
-               kD = Number(JD);
-             return LD("number" === FD.kind && "" !== JD && Number.isFinite(kD) ? kD : JD)
-           }
-         }), "action" === FD.kind && (0, GD.jsxs)("div", {
-           className: "LobbyManageRuleInput",
-           children: [cD.length > 3 && (0, GD.jsx)(tD.e, {
-             options: cD,
-             value: {
-               value: "",
-               label: null !== ID && void 0 !== ID ? ID : nD
- ... (26 more removed lines; see GitHub link above)
+         }), JI.map((II => {
+           var JI;
+           let {
+             set: wI,
+             badges: MI
+           } = II;
+           return (0, NI.jsxs)("div", {
+             className: "AchievementCabinetLimitedTimeGroup",
+             children: [wI && (0, NI.jsx)("span", {
+               className: "AchievementCabinetLimitedTimeGame",
+               children: (0, CI.A)(EI, wI.scope)
+             }), (0, NI.jsx)(FI.d, {
+               level: 3,
+               surface: "panel",
+               className: "AchievementCabinetShelfItems",
+               children: MI.map((II => {
+ ... (13 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L1116` → after: `L475-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L475-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L475-L477) · [Before (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L1116)

```diff
-     }));
+     }
+     var TI = iI(45082),
+       dI = iI(38638);
```

#### 38. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L1120-L1122` → after: `L481-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L481-L482) · [Before (L1120-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L1120-L1122)

```diff
-         names: JD,
-         pending: FD,
-         onAction: UD
+         tabs: JI,
+         onPick: iI
```

#### 39. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L1124-L1129` → after: `L484-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L484-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L484-L501) · [Before (L1124-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L1124-L1129)

```diff
-       const {
-         t: xD
-       } = (0, sD.I)(), dD = (0, kD.useRef)(null), [uD, pD] = (0, kD.useState)(""), zD = () => {
-         const DD = uD.trim();
-         "" !== DD && (UD(DD, "add"), dD.current && (dD.current.value = ""), pD(""))
-       };
+       const rI = (0, pI.useRef)(null),
+         mI = JI.map((II => II.value)).join(),
+         {
+           before: gI,
+           after: wI
+         } = (0, kI.e)(rI, "x", mI),
+         MI = (II, JI) => {
+           const iI = rI.current,
+             pI = II * iI.clientWidth * .75,
+             mI = (0, kI.c)(iI, "x", iI.scrollLeft + pI),
+             EI = II < 0 ? iI.firstElementChild : iI.lastElementChild;
+           (II < 0 ? !mI.before : !mI.after) && EI instanceof HTMLElement && document.activeElement === JI && JI.matches(":focus-visible") && EI.focus({
+             preventScroll: !0
+           }), iI.scrollBy({
+             left: pI,
+             behavior: "smooth"
+ ... (2 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L1131-L1142` → after: `L503-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L503-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L503-L516) · [Before (L1131-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L1131-L1142)

```diff
-         className: "LobbyManageNames",
-         children: [JD.map((DD => (0, GD.jsxs)("div", {
-           className: "LobbyManageName",
-           children: [(0, GD.jsx)("span", {
-             className: "LobbyManageNameText",
-             children: DD
-           }), (0, GD.jsx)(jD.l, {
-             className: "LobbyManageIconButton SmallTextLight",
-             ariaLabel: xD("lobbyManage:removeName", {
-               name: DD
-             }),
-             disabled: FD,
+         className: "AchievementSetPickerFrame",
+         children: [gI && (0, NI.jsx)(OI, {
+           direction: -1,
+           onClick: MI
+         }), (0, NI.jsx)("div", {
+           ref: rI,
+           className: EI()("AchievementSetPicker", {
+             FadeBefore: gI,
+             FadeAfter: wI
+           }),
+           children: JI.map((II => (0, NI.jsxs)("button", {
+             type: "button",
+             className: "AchievementSetPickerChip",
+             onMouseDown: DI.cb,
```

#### 41. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L1144-L1158` → after: `L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L518) · [Before (L1144-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L1144-L1158)

```diff
-               UD(DD, "remove")
-             },
-             children: (0, GD.jsx)(yD.e, {
-               name: "xmark"
-             })
-           })]
-         }, DD))), (0, GD.jsxs)("div", {
-           className: "LobbyManageRuleInput",
-           children: [(0, GD.jsx)(eD.b, {
-             domRef: dD,
-             placeholderText: xD("lobbyManage:namePlaceholder"),
-             ariaLabel: xD("lobbyManage:namePlaceholder"),
-             maxLength: 32,
-             onValueChange: DD => {
-               pD(DD)
+               iI(II.value)
```

#### 42. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L1160-L1166` → after: `L520-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L520-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L520-L526) · [Before (L1160-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L1160-L1166)

```diff
-             onEnter: zD
-           }), (0, GD.jsx)(jD.l, {
-             className: "SmallTextLight",
-             disabled: FD || "" === uD.trim(),
-             onClick: zD,
-             children: xD("lobbyManage:addHere")
-           })]
+             children: [(0, NI.jsx)(dI.b, {
+               icon: II.icon
+             }), II.label]
+           }, II.value)))
+         }), wI && (0, NI.jsx)(OI, {
+           direction: 1,
+           onClick: MI
```

#### 43. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L1174-L1175` → after: `L533-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L533-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L533-L534) · [Before (L1174-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L1174-L1175)

```diff
-         manage: JD,
-         rowsShown: FD
+         direction: JI,
+         onClick: iI
```

#### 44. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L1179-L1251` → after: `L538-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L538-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L538-L549) · [Before (L1179-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L1179-L1251)

```diff
-       } = (0, sD.I)(), zD = (0, UD.l)("hiddenPlayerNames"), {
-         rules: jD
-       } = JD.state, tD = (0, uD.f)(), eD = DD => {
-         const JD = tD.get(DD.key);
-         return void 0 === JD ? DD.value : JD
-       }, yD = (0, fD.d)(jD, eD), [hD] = (0, kD.useState)((() => (0, fD.b)(yD).map((DD => DD.key)))), rD = FD === 1 / 0 ? null : new Set(hD.slice(0, FD)), BD = DD => null === rD || rD.has(DD.key), {
-         hold: SD
-       } = tD, nD = (0, kD.useCallback)(((DD, FD) => {
-         (0, xD.reportAnalyticsClick)({
-           id: "lobby_manage.set_rule",
-           value: DD.key
-         });
-         const kD = JD.send({
-           type: "setRule",
-           key: DD.key,
-           value: FD
- ... (57 more removed lines; see GitHub link above)
+       } = (0, MI.D)();
+       return (0, NI.jsx)("button", {
+         type: "button",
+         className: EI()("AchievementSetPickerArrow", JI < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
+         "aria-label": pI(JI < 0 ? "achievements:setsBack" : "achievements:setsMore"),
+         "data-pad-ignore": !0,
+         onClick: II => {
+           iI(JI, II.currentTarget)
+         },
+         children: (0, NI.jsx)(XI.d, {
+           name: JI < 0 ? "caret-left" : "caret-right"
+         })
```

#### 45. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L1254-L1261` → after: `L552-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L552-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L552-L557) · [Before (L1254-L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L1254-L1261)

```diff
-   },
-   44770: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => UD,
-       f: () => xD
-     });
-     var kD = FD(424),
-       sD = FD(1447);
+     var YI = iI(45091),
+       RI = iI(45099);
+     const QI = "(max-width: 600px), (orientation: portrait) and (max-width: 700px)",
+       UI = .6,
+       lI = 120,
+       vI = "creatorGames";
```

#### 46. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L1263-L1274` → after: `L559-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L559-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L559-L560) · [Before (L1263-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L1263-L1274)

```diff
-     function UD(DD, JD, FD) {
-       return JD.map((JD => {
-         if ("string" === typeof JD) return JD;
-         const kD = "str" in JD ? JD.str : JD;
-         return "string" === typeof kD ? kD : "entityName" in kD ? kD.entityName : "translationKey" in kD ? DD(kD.translationKey, (0, sD.u)(kD.params, FD)) : ""
-       })).join("")
-     }
- 
-     function xD(DD, JD, FD, UD, xD) {
-       return xD - UD < 6e4 ? DD(`${FD}JustNow`) : DD(FD, {
-         time: (0, kD.hb)((0, sD.s)(JD, FD), UD, xD)
-       })
+     function zI(II, JI) {
+       return JI.offsetHeight + (parseFloat(getComputedStyle(II).rowGap) || 0)
```

#### 47. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L1290-L1294` → after: `L563-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L563-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L563-L577) · [Before (L1290-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L1290-L1294)

```diff
-     function sD(DD, JD) {
-       return kD.map((FD => {
-         let {
-           group: kD,
-           title: sD
+     function BI(II) {
+       let {
+         snapshot: JI,
+         context: iI,
+         openOnKey: mI = null,
+         tabsInMenuBar: DI
+       } = II;
+       const {
+         t: LI
+       } = (0, MI.D)(), [XI, HI] = (0, pI.useState)(null), qI = (0, pI.useRef)(null), hI = (0, pI.useRef)(null), cI = (0, pI.useRef)(null), nI = (0, pI.useRef)(null), FI = (0, pI.useRef)(null), VI = (0, pI.useRef)(null), bI = (0, KI.r)(JI.shown.sets), WI = (0, pI.useMemo)((() => ( … [truncated]
+         const [iI, rI] = (0, pI.useState)(null), mI = JI && !1 !== iI, {
+           cabinet: EI,
+           column: gI,
+           showcase: wI,
+           shelves: MI
```

#### 48. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L1296-L1300` → after: `L579-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L579-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L579-L606) · [Before (L1296-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L1296-L1300)

```diff
-         const UD = DD.filter((DD => DD.group === kD && void 0 === DD.parent)).map((FD => {
-           const kD = !0 === JD(FD) ? DD.filter((DD => DD.parent === FD.key)) : [];
-           return {
-             rule: FD,
-             children: kD
+         (0, pI.useLayoutEffect)((() => {
+           const II = EI.current,
+             JI = gI.current,
+             iI = wI.current;
+           if (null === II || null === JI || null === iI) return;
+           const pI = () => {
+             const pI = window.matchMedia(QI).matches ? II.clientHeight * UI : 0;
+             rI(JI.clientHeight - pI - zI(JI, iI) >= lI)
+           };
+           pI();
+           const mI = new ResizeObserver(pI);
+           return mI.observe(JI), mI.observe(iI), () => {
+             mI.disconnect()
+           }
+         }), [EI, gI, wI, mI]);
+         const uI = (0, pI.useRef)(null);
+ ... (12 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L1303-L1306` → after: `L649-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L649-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L649-L650) · [Before (L1303-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L1303-L1306)

```diff
-         return {
-           group: kD,
-           title: sD,
-           items: UD
+         return () => {
+           cancelAnimationFrame(II)
```

#### 50. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L1308-L1316` → after: `L652-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L652-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L652-L674) · [Before (L1308-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L1308-L1316)

```diff
-       }))
-     }
- 
-     function UD(DD) {
-       return DD.flatMap((DD => {
-         let {
-           items: JD
-         } = DD;
-         return JD.flatMap((DD => {
+       }), []);
+       const uJ = null !== XI && void 0 !== XI ? XI : wJ.key,
+         xJ = null === uJ ? null : (0, PI.h)(iJ, uJ),
+         kJ = (0, pI.useCallback)(((II, JI) => {
+           HI(II), mJ(null), gJ(!0), null !== JI && window.matchMedia(QI).matches && requestAnimationFrame((() => {
+             var II;
+             !0 === (null === (II = (0, uI.r)()) || void 0 === II ? void 0 : II.badgePickScrollsOnlyUnderSheet) ? function(II, JI) {
+               const iI = null === JI || void 0 === JI ? void 0 : JI.querySelector(".AchievementCabinetDetail");
+               if (!JI || !iI) return void console.warn("Achievement cabinet: no sheet to lift the picked badge clear of");
+               const pI = JI.getBoundingClientRect().bottom - iI.offsetHeight,
+                 rI = II.getBoundingClientRect().bottom + 8 - pI;
+               var mI;
+               rI > 0 && (null === (mI = II.closest(".AchievementCabinetShelves")) || void 0 === mI || mI.scrollBy({
+                 top: rI,
+                 behavior: "smooth"
+               }))
+ ... (7 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L1318-L1319` → after: `L676-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L676-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L676-L677) · [Before (L1318-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L1318-L1319)

```diff
-             rule: JD,
-             children: FD
+             set: JI,
+             summary: iI
```

#### 52. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L1321-L1323` → after: `L679-L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L679-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L679-L827) · [Before (L1321-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L1321-L1323)

```diff
-           return [JD, ...FD]
-         }))
-       }))
+           return {
+             value: JI.scope,
+             icon: iI.mastered ? "crown" : JI.scope === gI.mb ? "user" : "gamepad",
+             label: (0, CI.A)(LI, JI.scope)
+           }
+         }));
+       (0, YI.c)(JI).length > 0 && eJ.push({
+         value: vI,
+         icon: "hammer",
+         label: LI("achievements:creatorGames")
+       });
+       const PJ = (0, eI.c)({
+           pages: eJ.map((II => II.value)),
+           bodyRef: qI,
+           innerRef: hI,
+           tabsRef: VI,
+ ... (133 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L1326` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L830) · [Before (L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L1326)

```diff
-   44760: (DD, JD, FD) => {
+   45015: (II, JI, iI) => {
```

#### 54. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L1328` → after: `L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L832) · [Before (L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L1328)

```diff
-       e: () => UD
+       c: () => rI
```

#### 55. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L1330-L1331` → after: `L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L834) · [Before (L1330-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L1330-L1331)

```diff
-     var kD = FD(66),
-       sD = FD(6184);
+     var pI = iI(66);
```

#### 56. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L1333-L1341` → after: `L836-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L836-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L836-L922) · [Before (L1333-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L1333-L1341)

```diff
-     function UD(DD, JD) {
-       const [FD, UD] = (0, kD.useState)(DD), xD = FD >= JD;
-       return xD && FD !== 1 / 0 && UD(1 / 0), (0, kD.useLayoutEffect)((() => {
-         if (xD) return;
-         let DD = !0;
-         return (0, sD.g)().then((() => {
-           DD && UD((DD => DD + 1))
-         })), () => {
-           DD = !1
+     function rI(II) {
+       let {
+         pages: JI,
+         bodyRef: iI,
+         innerRef: rI,
+         tabsRef: mI,
+         mountedCount: EI,
+         lastMounted: gI,
+         placeFocused: wI
+       } = II;
+       const MI = (0, pI.useRef)(new Map),
+         [uI, xI] = (0, pI.useState)(null),
+         kI = (0, pI.useRef)(uI),
+         eI = (0, pI.useRef)(0),
+         [PI, DI] = (0, pI.useState)(JI[0]),
+         LI = null !== uI && void 0 !== uI ? uI : JI.includes(PI) ? PI : JI[0],
+ ... (71 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L1343` → after: `L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/356.js#L924) · [Before (L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/356.js#L1343)

```diff
-       }), [FD, xD]), xD ? 1 / 0 : FD
+       }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/357.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/357.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b)

#### 1. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L4` → after: `L4-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L4-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/357.js#L4-L233) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/357.js#L4)

```diff
-   45589: (DD, JD, FD) => {
+   45178: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       LobbyManageView: () => WI
+     });
+     var pI = iI(66),
+       rI = iI(2048),
+       mI = iI(42792),
+       EI = iI(4398),
+       gI = iI(4405),
+       wI = iI(42649),
+       MI = iI(1427),
+       uI = iI.n(MI),
+       xI = iI(1566),
+       kI = iI(39137),
+       eI = iI(1908),
+       PI = iI(2021),
+ ... (214 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L187-L278` → after: `L237-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L237-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/357.js#L237-L239) · [Before (L187-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/357.js#L187-L278)

```diff
-     var kD = FD(12684),
-       sD = FD(12723);
-     const UD = [
-       [1, 0, 0],
-       [-1, 0, 0],
-       [0, 0, 1],
-       [0, 0, -1],
-       [0, 1, 0],
-       [0, -1, 0]
-     ];
-     var xD = FD(12730),
-       dD = FD(45434),
-       uD = FD(12728);
-     const pD = {
-       1: [0, -1],
-       2: [-1, 0],
- ... (76 more removed lines; see GitHub link above)
+     var pI = iI(66);
+ 
+     function rI(II) {
```

#### 3. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L280-L281` → after: `L241-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L241-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/357.js#L241-L247) · [Before (L280-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/357.js#L280-L281)

```diff
-         rot: UD,
-         half: xD
+         pages: JI,
+         bodyRef: iI,
+         innerRef: rI,
+         tabsRef: mI,
+         mountedCount: EI,
+         lastMounted: gI,
+         placeFocused: wI
```

#### 4. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L283-L340` → after: `L249-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L249-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/357.js#L249-L325) · [Before (L283-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/357.js#L283-L340)

```diff
-       const [dD, uD] = (0, cD.j)(UD, xD), pD = VD(DD, JD + dD, FD, kD + uD);
-       return null !== pD && pD.rot === UD && pD.half === cD.n[xD]
-     }
-     var iD = FD(12793);
-     var mD = FD(45623),
-       KD = FD(12740);
- 
-     function ED(DD) {
-       const JD = kD.h[DD];
-       if (void 0 === JD || 0 === DD) return null;
-       const {
-         rootName: FD,
-         rot: sD,
-         open: UD,
-         metaStr: xD
-       } = JD.meta;
- ... (42 more removed lines; see GitHub link above)
+       const MI = (0, pI.useRef)(new Map),
+         [uI, xI] = (0, pI.useState)(null),
+         kI = (0, pI.useRef)(uI),
+         eI = (0, pI.useRef)(0),
+         [PI, DI] = (0, pI.useState)(JI[0]),
+         LI = null !== uI && void 0 !== uI ? uI : JI.includes(PI) ? PI : JI[0],
+         XI = (0, pI.useRef)(wI);
+       XI.current = wI;
+       const HI = II => {
+           kI.current = II, xI(II)
+         },
+         qI = II => {
+           var JI;
+           const pI = iI.current,
+             rI = MI.current.get(II);
+           void 0 !== rI && (!0 !== (null === (JI = XI.current) || void 0 === JI ? void 0 : JI.call(XI, rI)) && (null === rI.previousElementSibling ? pI.scrollTop = 0 : rI.scrollIntoView({
+ ... (61 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/358.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/358.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786)

#### 1. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/358.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/358.js#L4)

```diff
-   45406: (DD, JD, FD) => {
+   45036: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L8-L12` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/358.js#L8) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/358.js#L8-L12)

```diff
-       h: () => jD,
-       l: () => dD,
-       n: () => LD,
-       q: () => uD,
-       r: () => tD
+       h: () => MI
```

#### 3. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14-L29` → after: `L10-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L10-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/358.js#L10-L59) · [Before (L14-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/358.js#L14-L29)

```diff
-     var kD = FD(12773),
-       sD = FD(12684);
-     const UD = kD.m.map((DD => {
-         const JD = (0, kD.h)(DD.source, DD.reach).map((DD => sD.h[DD].id)),
-           FD = "water" === DD.family;
-         return Object.freeze({
-           name: DD.kind,
-           family: DD.family,
-           reach: DD.reach,
-           stepTicks: FD ? 5 : 10,
-           slopeDistance: FD ? 4 : 2,
-           sourceId: sD.h[DD.source].id,
-           fallingId: sD.h[(0, kD.d)(DD.source)].id,
-           flowingIds: Object.freeze(JD),
-           makesSources: "placedWater" === DD.kind,
-           stillId: sD.h[DD.still].id
+     var pI = iI(66),
+       rI = iI(1566),
+       mI = iI(2008),
+       EI = iI(45023),
+       gI = iI(42071),
+       wI = iI(1453);
+ 
+     function MI(II) {
+       const [JI, iI] = (0, pI.useState)(null), [rI, mI] = (0, pI.useState)(null);
+       return {
+         claiming: JI === II,
+         failed: rI === II,
+         send: JI => {
+           iI(II), mI(null), JI().catch((JI => {
+             console.warn("Couldn't claim achievements", JI), mI(II)
+           })).finally((() => {
+ ... (34 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L31-L46` → after: `L61-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L61-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/358.js#L61-L176) · [Before (L31-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/358.js#L31-L46)

```diff
-       })),
-       xD = new Map;
-     for (const fD of UD) xD.set(fD.sourceId, Object.freeze({
-       kind: fD,
-       state: "source",
-       distance: 0
-     })), xD.set(fD.fallingId, Object.freeze({
-       kind: fD,
-       state: "falling",
-       distance: 0
-     })), fD.flowingIds.forEach(((DD, JD) => {
-       xD.set(DD, Object.freeze({
-         kind: fD,
-         state: "flowing",
-         distance: JD + 1
-       }))
+       }) : null
+     }
+ 
+     function xI(II) {
+       let {
+         snapshot: JI,
+         claims: iI,
+         className: pI,
+         failedClassName: EI
+       } = II;
+       const {
+         t: gI,
+         selectedLanguage: uI
+       } = (0, rI.D)(), xI = MI("all"), kI = JI.claimable.length;
+       return 0 === kI ? null : (0, wI.jsxs)(wI.Fragment, {
+         children: [(0, wI.jsx)(mI.p, {
+ ... (100 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L50-L75` → after: `L180-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L180-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/358.js#L180-L232) · [Before (L50-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/358.js#L50-L75)

```diff
-       return UD.find((JD => JD.name === DD))
-     }
- 
-     function uD(DD) {
-       return null === DD ? void 0 : xD.get(DD)
-     }
-     const pD = new Uint8Array(65536);
-     for (const [fD, nD] of xD) pD[fD] = "source" === nD.state ? 1 : 2;
-     const zD = new Map;
-     for (const fD of UD) zD.set(fD.stillId, fD.family);
- 
-     function jD(DD) {
-       var JD, FD;
-       return null !== (JD = null === (FD = uD(DD)) || void 0 === FD ? void 0 : FD.kind.family) && void 0 !== JD ? JD : tD(DD)
-     }
- 
- ... (10 more removed lines; see GitHub link above)
+       let {
+         view: JI
+       } = II;
+       const {
+         t: iI,
+         selectedLanguage: pI
+       } = (0, EI.D)(), rI = null === JI.unlockedAt;
+       return (0, kI.jsxs)(gI.d, {
+         level: 2,
+         surface: rI ? "panel" : "card",
+         className: mI()("AchievementRow", {
+           Locked: rI
+         }),
+         children: [(0, kI.jsx)(wI.b, {
+           className: "AchievementRowIcon",
+           scope: JI.scope,
+ ... (37 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L78-L82` → after: `L235-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L235-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/358.js#L235-L480) · [Before (L78-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/358.js#L78-L82)

```diff
-       return JD && "water" === DD ? yD : 0
-     }
-     const rD = 64,
-       GD = 15,
-       BD = 128;
+       return null !== JI && II.achName.toLowerCase() === JI.toLowerCase()
+     }
+     var kI = iI(5608),
+       eI = iI(5038),
+       PI = iI(1481),
+       DI = iI(2253),
+       LI = iI(45051),
+       XI = iI(1453);
+ 
+     function HI(II) {
+       let {
+         friends: JI,
+         achievementKey: iI,
+         companion: pI
+       } = II;
+       const {
+ ... (230 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L85-L94` → after: `L483-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L483-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/358.js#L483-L504) · [Before (L85-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/358.js#L85-L94)

```diff
-       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SD() + 1,
-         JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kD.c,
-         FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kD.b;
-       const sD = new Uint8Array(DD);
-       for (const kD of UD) {
-         const UD = ("water" === kD.family ? 1 : 2) << 4,
-           uD = JD && "water" === kD.family ? BD : 0,
-           pD = UD | uD | hD(kD.family, JD);
-         for (const JD of [kD.stillId, kD.sourceId]) JD < DD && (sD[JD] = pD);
-         for (const JD of [kD.fallingId, ...kD.flowingIds]) JD < DD && (sD[JD] = FD ? UD | uD | rD | ("flowing" !== (dD = xD.get(JD)).state ? 0 : 2 + Math.round(12 * dD.distance / dD.kind.reach)) : pD)
+       const [II, JI] = (0, pI.useState)(gI > 0);
+       return (0, pI.useEffect)((() => {
+         const II = () => {
+           JI(gI > 0)
+         };
+         return II(), wI.add(II), () => {
+           wI.delete(II)
+         }
+       }), []), II
+     }
+     async function xI(II) {
+       MI(gI + 1);
+       try {
+         const JI = {
+             achKeys: [...II]
+           },
+ ... (6 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L96` → after: `L506-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L506-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/358.js#L506-L520) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/358.js#L96)

```diff
-       var dD;
+     }
+   },
+   45091: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => EI,
+       c: () => mI
+     });
+     var pI = iI(4566);
+ 
+     function rI(II, JI) {
+       let iI = 0;
+       for (const mI in II.unlocks) {
+         var rI;
+         (null === (rI = (0, pI.j)(mI)) || void 0 === rI ? void 0 : rI.scope) === JI && iI++
+       }
```

#### 9. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L101-L103` → after: `L591-L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L591-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/358.js#L591-L1243) · [Before (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/358.js#L101-L103)

```diff
-       let DD = 0;
-       for (const JD of UD) DD = Math.max(DD, JD.stillId, JD.sourceId, JD.fallingId, ...JD.flowingIds);
-       return DD
+       const {
+         userContext: II,
+         isUserContextUpdating: JI
+       } = (0, mI.b)(), [iI, wI] = (0, pI.useState)(null);
+       return (0, pI.useEffect)((() => {
+         if (JI) return;
+         let iI = !0;
+         return wI(null),
+           function(II, JI) {
+             var iI;
+             if ((null === (iI = gI) || void 0 === iI ? void 0 : iI.userContext) === II && JI - gI.requestedAtMs < EI) return gI.response;
+             const pI = rI.e.makeSocialApiRequest("/social/get-friends-achievements", II, {}),
+               mI = {
+                 userContext: II,
+                 response: pI,
+                 requestedAtMs: JI
+ ... (637 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/359.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/359.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa)

#### 1. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/359.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/359.js#L4)

```diff
-   45703: (DD, JD, FD) => {
+   45132: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/359.js#L6-L8) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/359.js#L6-L7)

```diff
-       e: () => fD,
-       g: () => LD
+       d: () => gI,
+       g: () => EI,
+       i: () => mI
```

#### 3. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L9-L19` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/359.js#L10-L11) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/359.js#L9-L19)

```diff
-     var kD = FD(43307),
-       sD = FD(43310),
-       UD = FD(43112),
-       xD = FD(43276),
-       dD = FD(43305),
-       uD = FD(43300),
-       pD = FD(43163),
-       zD = FD(43177),
-       jD = FD(43403),
-       tD = FD(43494),
-       eD = FD(43360);
+     const pI = 5e3;
+     let rI = null;
```

#### 4. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L21-L32` → after: `L13-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L13-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/359.js#L13-L16) · [Before (L21-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/359.js#L21-L32)

```diff
-     function yD(DD, JD) {
-       let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const kD = JD.width,
-         sD = JD.height;
-       if (DD instanceof Float32Array) {
-         let JD = DD.byteLength / DD.BYTES_PER_ELEMENT;
-         const FD = new Uint8Array(JD);
-         for (; --JD >= 0;) {
-           let kD = DD[JD];
-           kD < 0 ? kD = 0 : kD > 1 && (kD = 1), FD[JD] = 255 * kD
-         }
-         DD = FD
+     function mI(II) {
+       rI = {
+         key: II,
+         atMs: performance.now()
```

#### 5. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L34-L43` → after: `L18-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L18-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/359.js#L18-L80) · [Before (L34-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/359.js#L34-L43)

```diff
-       const UD = document.createElement("canvas");
-       UD.width = kD, UD.height = sD;
-       const xD = UD.getContext("2d");
-       if (!xD) return null;
-       const dD = xD.createImageData(kD, sD);
-       if (dD.data.set(DD), xD.putImageData(dD, 0, 0), FD) {
-         const DD = document.createElement("canvas");
-         DD.width = kD, DD.height = sD;
-         const JD = DD.getContext("2d");
-         return JD ? (JD.translate(0, sD), JD.scale(1, -1), JD.drawImage(UD, 0, 0), DD.toDataURL("image/png")) : null
+     }
+ 
+     function EI() {
+       return rI && performance.now() - rI.atMs < pI ? rI.key : null
+     }
+ 
+     function gI() {
+       rI = null
+     }
+   },
+   46256: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       LegacyAchievementsMenuBody: () => CI,
+       LegacyAchievementsTabLabel: () => hI,
+       LegacyAchievementsTabShown: () => cI,
+       default: () => KI
+ ... (47 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L45` → after: `L82-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L82-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/359.js#L82-L105) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/359.js#L45)

```diff
-       return UD.toDataURL("image/png")
+     };
+ 
+     function KI() {
+       const II = (0, uI.f)(),
+         JI = (0, uI.j)(),
+         iI = (0, PI.i)(),
+         [rI] = (0, pI.useState)(XI.g);
+       (0, pI.useEffect)((() => {
+         (0, wI.reportAnalyticsClick)({
+           id: "achievements.open_menu"
+         }), (0, XI.d)()
+       }), []);
+       const mI = (0, LI.g)(JI ? null : DI.e),
+         EI = (0, DI.i)("loaded" === mI.status ? mI.response : null, DI.d);
+       return JI || null !== EI.snapshot ? (0, HI.jsx)(CI, {
+         snapshot: JI ? II : EI.snapshot,
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L49-L54` → after: `L109-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L109-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/359.js#L109-L141) · [Before (L49-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/359.js#L49-L54)

```diff
-       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const kD = DD.getInternalTexture();
-       if (!kD) return null;
-       const sD = DD._readPixelsSync(JD, FD);
-       return sD ? yD(sD, DD.getSize(), kD.invertY) : null
+       let {
+         failed: JI
+       } = II;
+       const {
+         t: iI
+       } = (0, gI.D)();
+       return (0, HI.jsx)("div", {
+         className: "AchievementsMenu",
+         children: (0, HI.jsx)("div", {
+           className: "AchievementsMenuInner",
+           children: (0, HI.jsx)("div", {
+             className: "AchievementsMenuHeader",
+             children: JI && (0, HI.jsx)("span", {
+               className: "AchievementsMenuNotice",
+               children: iI("achievements:loadFailed")
+             })
+ ... (17 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L57-L62` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/359.js#L144) · [Before (L57-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/359.js#L57-L62)

```diff
-       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const kD = DD.getInternalTexture();
-       if (!kD) return null;
-       const sD = await DD.readPixels(JD, FD);
-       return sD ? yD(sD, DD.getSize(), kD.invertY) : null
+       if (!MI.achievementClientState.setShowcase(II)) throw new Error("The showcase request wasn't sent")
```

#### 9. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L538-L539` → after: `L147-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L147-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/359.js#L147-L191) · [Before (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/359.js#L538-L539)

```diff
-     function fD() {
-       SD || (SD = !0, (0, uD.c)("BABYLON.Texture", LD), BD.b._TextureParser = LD.Parse)
+     function CI(II) {
+       let {
+         snapshot: JI,
+         canChange: iI,
+         saveShowcase: pI = (iI ? nI : null),
+         claims: rI = (iI ? ZI : null),
+         friends: mI,
+         openOnKey: EI = null
+       } = II;
+       const {
+         t: wI
+       } = (0, gI.D)(), MI = {
+         claims: rI,
+         saveShowcase: pI,
+         rarities: (0, uI.b)(),
+         friends: mI
+ ... (29 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/360.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/360.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99)

#### 1. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/360.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/360.js#L4-L6)

```diff
-   45791: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => PD
+   45134: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       BloxdInformation: () => eI
```

#### 2. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L8-L77` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/360.js#L8-L16) · [Before (L8-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/360.js#L8-L77)

```diff
-     var kD = FD(66),
-       sD = FD(1319),
-       UD = FD.n(sD),
-       xD = FD(41676),
-       dD = FD(1447),
-       uD = FD(1788),
-       pD = FD(6797),
-       zD = FD(44616),
-       jD = FD(424),
-       tD = FD(12636),
-       eD = FD(41669),
-       yD = FD(1349);
-     const hD = (0, kD.memo)((function(DD) {
-       let {
-         badge: JD,
-         rarities: FD,
- ... (54 more removed lines; see GitHub link above)
+     var pI = iI(1566),
+       rI = iI(66),
+       mI = iI(114),
+       EI = iI(2008),
+       gI = iI(870),
+       wI = iI(1908),
+       MI = iI(1453);
+     const uI = (0, rI.lazy)((() => Promise.all([iI.e(179), iI.e(728)]).then((() => iI(9778))))),
+       xI = (0, rI.lazy)((() => iI.e(182).then((() => iI(9797)))));
```

#### 3. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L79-L133` → after: `L18-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L18-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/360.js#L18-L39) · [Before (L79-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/360.js#L79-L133)

```diff
-     function rD(DD, JD) {
-       let {
-         endsIn: FD = null,
-         ...kD
-       } = DD, {
-         endsIn: sD = null,
-         ...UD
-       } = JD;
-       return (0, jD.Ed)(kD, UD) && (0, jD.Ed)(FD, sD)
-     }
-     var GD = FD(1862),
-       BD = FD(1761),
-       LD = FD(44632),
-       SD = FD(44634),
-       fD = FD(44637),
-       nD = FD(44647),
- ... (39 more removed lines; see GitHub link above)
+     function kI() {
+       return (0, MI.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, MI.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: "Security Exploit Bounty Program"
+         }), (0, MI.jsx)("p", {
+           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
+         }), (0, MI.jsx)("h3", {
+           children: "1. How to Report"
+         }), (0, MI.jsxs)("p", {
+           children: ["Please follow the instructions on", " ", (0, MI.jsx)("a", {
+             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
+             target: "_blank",
+             rel: "noreferrer",
+             children: "this form"
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L135-L165` → after: `L41-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L41-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/360.js#L41-L70) · [Before (L135-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/360.js#L135-L165)

```diff
-         }), (0, yD.jsxs)("div", {
-           ref: HD,
-           className: "AchievementCabinetDetailHead",
-           tabIndex: -1,
-           children: [(0, yD.jsx)(tD.d, {
-             className: "AchievementCabinetDetailIcon",
-             scope: ID.scope,
-             id: ID.id,
-             locked: mD,
-             hidden: ID.hidden
-           }), (0, yD.jsxs)("div", {
-             className: "AchievementCabinetDetailHeading",
-             children: [(0, yD.jsx)("span", {
-               className: "AchievementCabinetDetailTitle",
-               children: (0, eD.E)(BD, ID)
-             }), (0, yD.jsxs)("span", {
- ... (15 more removed lines; see GitHub link above)
+         }), (0, MI.jsx)("p", {
+           children: "A: If you've left any contact details, you will typically receive a response within two to four weeks, but we will try to respond as soon as possible."
+         }), (0, MI.jsx)("p", {
+           children: (0, MI.jsx)("b", {
+             children: "Q: Can I remain anonymous?"
+           })
+         }), (0, MI.jsx)("p", {
+           children: "A: Yes, but we will be unable to contact you for rewards if you do not leave any contact details."
+         }), (0, MI.jsx)("p", {
+           children: (0, MI.jsx)("b", {
+             children: "Q: What if multiple people report the same exploit, complete with repro steps?"
+           })
+         }), (0, MI.jsx)("p", {
+           children: "A: Typically, only the first reporter will receive the reward."
+         }), (0, MI.jsx)("p", {
+           children: (0, MI.jsx)("b", {
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L168-L212` → after: `L73-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L73-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/360.js#L73-L78) · [Before (L168-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/360.js#L168-L212)

```diff
-         }), (KD || null !== YD) && (0, yD.jsxs)("p", {
-           className: "AchievementCabinetDetailDescription",
-           children: [KD, null !== YD && (0, yD.jsx)(TD, {
-             text: YD
-           })]
-         }), (0, yD.jsx)(VD, {
-           view: ID
-         }), MD && (0, yD.jsx)(cD.b, {
-           rarity: MD
-         }), null !== ID.companion && (0, yD.jsxs)("span", {
-           className: "AchievementCabinetDetailCompanion",
-           children: [(0, yD.jsx)(uD.e, {
-             name: "user-group"
-           }), BD("achievements:earnedWith", {
-             name: ID.companion
-           })]
- ... (29 more removed lines; see GitHub link above)
+         }), (0, MI.jsx)("p", {
+           children: (0, MI.jsx)("b", {
+             children: "Q: I'm banned in Bloxd, am I still eligible to submit exploits through this program?"
+           })
+         }), (0, MI.jsx)("p", {
+           children: "A: Yes, as long as you follow the rules laid out with respect to the exploit you are reporting. I.e. don't abuse or share the exploit, etc."
```

#### 6. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L217-L319` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/360.js#L83) · [Before (L217-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/360.js#L217-L319)

```diff
-     function VD(DD) {
-       let {
-         view: JD
-       } = DD;
-       const {
-         t: FD,
-         selectedLanguage: kD
-       } = (0, dD.I)();
-       return null !== JD.unlockedAt ? (0, yD.jsx)("span", {
-         className: "AchievementCabinetDetailDate",
-         children: JD.undated ? FD("achievements:earned") : FD("achievements:unlockedOn", {
-           date: (0, eD.c)(kD.code, JD.unlockedAt)
-         })
-       }) : JD.hidden ? (0, yD.jsx)("span", {
-         className: "AchievementCabinetDetailSecret",
-         children: FD("achievements:secretProgress")
- ... (87 more removed lines; see GitHub link above)
+     function eI() {
```

#### 7. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L322-L341` → after: `L86-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L86-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/360.js#L86-L93) · [Before (L322-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/360.js#L322-L341)

```diff
-       } = (0, dD.I)(), [pD, jD] = (0, kD.useState)(!1), tD = (0, qD.f)(), [eD, hD] = (0, kD.useState)(null), rD = DD => (0, zD.c)(JD, DD), LD = FD.showcase.some(rD), SD = !LD && FD.showcase.length >= xD.h;
-       return (0, yD.jsxs)(yD.Fragment, {
-         children: [(0, yD.jsx)(BD.f, {
-           tooltipInner: UD("achievements:showcaseFull"),
-           hideTooltip: !SD,
-           children: (0, yD.jsxs)(GD.X, {
-             className: "AchievementCabinetDetailAction",
-             active: LD,
-             disabled: SD || pD || tD,
-             onClick: () => {
-               const DD = JD.face.key;
-               jD(!0), hD(null), sD(LD ? FD.showcase.filter((DD => !rD(DD))) : [...FD.showcase, DD]).catch((JD => {
-                 console.warn("Couldn't save the achievement showcase", JD), hD(DD)
-               })).finally((() => {
-                 jD(!1)
-               }))
- ... (4 more removed lines; see GitHub link above)
+       } = (0, pI.D)(), [JI, iI] = (0, rI.useState)("partnersAndCredits"), eI = {
+         partnersAndCredits: {
+           title: mI.featureFlags.usePartnerLinks ? II("homePage:partnersAndCredits") : II("homePage:credits"),
+           content: (0, MI.jsxs)(MI.Fragment, {
+             children: [(0, MI.jsx)("div", {
+               className: "BloxdInformationHeader FullyFancyText",
+               children: mI.featureFlags.usePartnerLinks ? II("homePage:partnersAndCredits") : II("homePage:credits")
+             }), mI.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
```

#### 8. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L343-L367` → after: `L95-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L95-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/360.js#L95-L102) · [Before (L343-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/360.js#L343-L367)

```diff
-         }), eD === JD.face.key && (0, yD.jsx)("span", {
-           className: "AchievementCabinetDetailActionFailed",
-           children: UD("achievements:showcaseFailed")
-         })]
-       })
-     }
- 
-     function mD(DD) {
-       let {
-         groups: JD,
-         rarities: FD,
-         picked: kD,
-         onPick: sD,
-         dragProps: UD
-       } = DD;
-       const {
- ... (9 more removed lines; see GitHub link above)
+         },
+         bloxdIngameRules: {
+           title: II("homePage:bloxdIngameRules"),
+           content: (0, MI.jsxs)(MI.Fragment, {
+             children: [(0, MI.jsx)("div", {
+               className: "BloxdInformationHeader FullyFancyText",
+               children: II("homePage:bloxdIngameRules")
+             }), "\n\t\t\t\t\t1. Be respectful of others.\n\n\t\t\t\t\t2. Don't harass or bully other players.\n\n\t\t\t\t\t3. Discriminatory jokes and hate speech (attacks on an individual or group based on their race, ethnicity, national origin, sex, gender, sexual orientation,  … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L369-L425` → after: `L104-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L104-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/360.js#L104-L122) · [Before (L369-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/360.js#L369-L425)

```diff
-         }), JD.map((DD => {
-           var JD;
-           let {
-             set: dD,
-             badges: pD
-           } = DD;
-           return (0, yD.jsxs)("div", {
-             className: "AchievementCabinetLimitedTimeGroup",
-             children: [dD && (0, yD.jsx)("span", {
-               className: "AchievementCabinetLimitedTimeGame",
-               children: (0, eD.u)(xD, dD.scope)
-             }), (0, yD.jsx)(CD.e, {
-               level: 3,
-               surface: "panel",
-               className: "AchievementCabinetShelfItems",
-               children: pD.map((DD => {
- ... (41 more removed lines; see GitHub link above)
+         },
+         privacyPolicy: {
+           title: II("homePage:privacyPolicy"),
+           content: (0, MI.jsx)(rI.Suspense, {
+             fallback: null,
+             children: (0, MI.jsx)(uI, {})
+           })
+         },
+         termsOfService: {
+           title: II("homePage:termsOfService"),
+           content: (0, MI.jsx)(rI.Suspense, {
+             fallback: null,
+             children: (0, MI.jsx)(xI, {})
+           })
+         },
+         securityExploitBounties: {
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L428-L431` → after: `L125-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L125-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/360.js#L125-L146) · [Before (L428-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/360.js#L428-L431)

```diff
-         className: "AchievementSetPickerFrame",
-         children: [hD && (0, yD.jsx)(ND, {
-           direction: -1,
-           onClick: GD
+         className: "BloxdInformation",
+         children: [(0, MI.jsxs)("div", {
+           className: "BloxdInformationSectionList",
+           children: [Object.keys(eI).map((pI => (0, MI.jsx)(EI.V, {
+             active: JI === pI,
+             onClick: () => {
+               iI(pI)
+             },
+             children: II(eI[pI].title)
+           }, pI))), mI.featureFlags.usePartnerLinks && (0, MI.jsx)(MI.Fragment, {
+             children: (0, MI.jsxs)(EI.V, {
+               onClick: () => {
+                 window.open("https://www.crazygames.com/c/io")
+               },
+               children: [(0, MI.jsx)(wI.d, {
+                 name: "arrow-up-right-from-square"
+ ... (6 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L433-L783` → after: `L148-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/360.js#L148-L149) · [Before (L433-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/360.js#L433-L783)

```diff
-           ref: jD,
-           className: UD()("AchievementSetPicker", {
-             FadeBefore: hD,
-             FadeAfter: rD
-           }),
-           children: [FD.map((DD => {
-             const FD = (0, ED.x)(JD, DD);
-             return (0, yD.jsx)(aD, {
-               name: (0, eD.u)(uD, DD.scope),
-               count: uD("achievements:unlockedCount", {
-                 unlocked: FD.unlocked,
-                 total: FD.total
-               }),
-               toClaim: FD.toClaim,
-               mastered: FD.mastered,
-               onClick: () => {
- ... (335 more removed lines; see GitHub link above)
+           className: "BloxdInformationText",
+           children: ["SiteUsed: ", gI.siteUsed, " | SubSiteUsed: ", gI.subsiteUsed]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/361.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/361.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4)

#### 1. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/361.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/361.js#L4)

```diff
-   45796: (DD, JD, FD) => {
+   45140: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/361.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/361.js#L6)

```diff
-       LegacyShaderPackCategory: () => bD
+       blankPhotoCode: () => wI,
+       reportBlankPhoto: () => MI
```

#### 3. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L8-L38` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/361.js#L9-L13) · [Before (L8-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/361.js#L8-L38)

```diff
-     var kD = FD(66),
-       sD = FD(1862),
-       UD = FD(1447),
-       xD = FD(105),
-       dD = FD(9478),
-       uD = FD(987),
-       pD = FD(5576),
-       zD = FD(9517),
-       jD = FD(9502),
-       tD = FD(5597),
-       eD = FD(9509),
-       yD = FD(5601),
-       hD = FD(7630),
-       rD = FD(9546),
-       GD = FD(44740),
-       BD = FD(9471),
- ... (15 more removed lines; see GitHub link above)
+     var pI = iI(2462),
+       rI = iI(1689),
+       mI = iI(114),
+       EI = iI(998),
+       gI = iI(6920);
```

#### 4. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L40-L41` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/361.js#L15-L16) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/361.js#L40-L41)

```diff
-     function VD(DD) {
-       return null !== DD && void 0 === DD.preset ? DD : null
+     function wI(II, JI, iI, pI, rI) {
+       return `${II}-${JI}-${null===iI?"noloss":iI>=pI?"loss_photo":`loss_${(0,gI.m)(pI-iI)}`}-${rI}`
```

#### 5. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L44-L204` → after: `L19-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L19-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/361.js#L19-L24) · [Before (L44-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/361.js#L44-L204)

```diff
-     function bD(DD) {
-       var JD;
-       let {
-         setApplySettingsCallback: FD
-       } = DD;
-       const {
-         t: bD
-       } = (0, UD.I)(), TD = (0, LD.e)(), [iD, mD] = (0, kD.useState)(null), [KD, ED] = (0, kD.useState)(null), [YD, MD] = (0, kD.useState)(null), [ND, aD] = (0, kD.useState)(null), [RD] = (0, kD.useState)(uD.l), [HD, oD] = (0, kD.useState)(!1), [gD, vD] = (0, kD.useState)(!0), [P … [truncated]
-         loading: wD,
-         error: WD,
-         setError: AD,
-         onFiles: DJ
-       } = (0, BD.e)((async DD => {
-         const JD = await (0, dD.loadPageShaderPackCompiler)();
-         if (!JD) return void AD(bD("shaderPack:compilerUnavailable"));
-         MD(JD);
- ... (145 more removed lines; see GitHub link above)
+     function MI(II, JI, iI, gI) {
+       var MI, uI;
+       const xI = (0, mI.getOperatingSystem)(),
+         kI = "ios" === xI ? `ios_${(0,EI.e)()}` : xI,
+         eI = wI(null !== (MI = null === (uI = (0, rI.$)().gameRender()) || void 0 === uI ? void 0 : uI.renderer) && void 0 !== MI ? MI : "unknown", kI, gI, iI, JI);
+       (0, pI.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${II} times on ${(0,mI.getBrowserName)()}, then ${JI}`), eI)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/362.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/362.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46)

#### 1. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/362.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/362.js#L4-L6)

```diff
-   45800: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       LegacyLobbyManageView: () => VD
+   45207: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => WI
```

#### 2. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L9-L46` → after: `L9-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L9-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/362.js#L9-L54) · [Before (L9-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/362.js#L9-L46)

```diff
-       sD = FD(1902),
-       UD = FD(42447),
-       xD = FD(4173),
-       dD = FD(4177),
-       uD = FD(42306),
-       pD = FD(1319),
-       zD = FD.n(pD),
-       jD = FD(1447),
-       tD = FD(1788),
-       eD = FD(1875),
-       yD = FD(5340),
-       hD = FD(4850),
-       rD = FD(44760);
-     var GD = FD(44768),
-       BD = FD(44781),
-       LD = FD(44790),
- ... (22 more removed lines; see GitHub link above)
+       rI = iI(7172),
+       mI = iI(1566),
+       EI = iI(2734),
+       gI = iI(2243),
+       wI = iI(2048),
+       MI = iI(5605),
+       uI = iI(2008),
+       xI = iI(2021),
+       kI = iI(2640),
+       eI = iI(42526),
+       PI = iI(42542),
+       DI = iI(42538),
+       LI = iI(42530),
+       XI = iI(3112),
+       HI = iI(42649),
+       qI = iI(5608),
+ ... (30 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L48-L53` → after: `L56-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L56-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/362.js#L56-L60) · [Before (L48-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/362.js#L48-L53)

```diff
-           page: JD,
-           manage: FD,
-           leaderboard: sD,
-           focusRequest: UD,
-           onFocused: xD,
-           ruleRowsShown: dD
+           refused: JI,
+           listed: iI,
+           here: pI,
+           friends: rI,
+           excluded: mI
```

#### 4. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L55-L58` → after: `L62-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L62-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/362.js#L62-L139) · [Before (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/362.js#L55-L58)

```diff
-         return "leaderboard" === JD ? (0, fD.jsx)(kD.Suspense, {
-           fallback: (0, fD.jsx)("div", {
-             className: "LobbyManageLoading",
-             children: (0, fD.jsx)(eD.c, {})
+         const EI = cI(mI),
+           gI = II => II.filter((II => {
+             const JI = II.toLowerCase();
+             return !EI.has(JI) && (EI.add(JI), !0)
+           }));
+         return {
+           added: [],
+           refused: gI(JI),
+           listed: gI(iI),
+           suggested: gI([...pI, ...rI])
+         }
+       }({
+         refused: rI.refused.map((II => II.name)),
+         listed: uI,
+         here: rI.here.map((II => II.name)),
+         friends: bI.flatMap((II => "here" === II.place ? [] : [II.friend.name])),
+ ... (62 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L60-L71` → after: `L141-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L141-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/362.js#L141-L152) · [Before (L60-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/362.js#L60-L71)

```diff
-           children: sD
-         }) : "joining" === JD ? (0, fD.jsx)(BD.d, {
-           manage: FD
-         }) : "rules" === JD ? (0, fD.jsx)(LD.d, {
-           manage: FD,
-           rowsShown: dD
-         }) : (0, fD.jsx)(GD.e, {
-           manage: FD,
-           focusRequest: UD,
-           onFocused: xD
-         })
-       }));
+           renderRow: tI
+         }), (0, NI.jsx)(CI.c, {
+           names: sI.suggested,
+           cap: yI,
+           filterFrom: null,
+           moreLabel: DI("lobbyManage:allCount", {
+             count: sI.suggested.length
+           }),
+           renderRow: tI
+         })]
+       })
+     }
```

#### 6. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L75` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/362.js#L156-L157) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/362.js#L75)

```diff
-         page: JD
+         manage: JI,
+         listing: iI
```

#### 7. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L79-L80` → after: `L161-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L161-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/362.js#L161-L178) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/362.js#L79-L80)

```diff
-       } = (0, jD.I)(), kD = nD[JD];
-       return (0, fD.jsxs)(fD.Fragment, {
+       } = (0, mI.D)(), rI = (II, iI) => ((0, wI.reportAnalyticsClick)({
+         id: "lobby_manage.set_listing",
+         value: II
+       }), JI.send({
+         type: "setListing",
+         field: II,
+         value: iI
+       }, `listing:${II}`)), EI = II => {
+         const iI = JI.statusOf(`listing:${II}`);
+         return iI && !iI.ok && (0, NI.jsx)("div", {
+           className: "LobbyManageFieldError",
+           children: (0, NI.jsx)(CI.f, {
+             status: iI
+           })
+         })
+       };
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L82-L85` → after: `L180-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L180-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/362.js#L180-L422) · [Before (L82-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/362.js#L82-L85)

```diff
-           name: kD.icon
-         }), " ", (0, fD.jsx)("span", {
-           className: "LobbyManagePageTitle",
-           children: FD(kD.title)
+           label: pI("lobbyManage:inWorldsList")
+         }), (0, NI.jsxs)("div", {
+           className: "LobbyManageRuleRow",
+           children: [(0, NI.jsx)("div", {
+             className: "SliderText",
+             children: pI("lobbyManage:description")
+           }), (0, NI.jsx)(CI.i, {
+             value: iI.description,
+             ariaLabel: pI("lobbyManage:description"),
+             wide: !0,
+             onSave: II => rI("description", II)
+           })]
+         }), EI("description"), (0, NI.jsxs)("div", {
+           className: "LobbyManageRuleRow",
+           children: [(0, NI.jsx)("div", {
+             className: "SliderText",
+ ... (227 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L94-L150` → after: `L435-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L435-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/362.js#L435-L536) · [Before (L94-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/362.js#L94-L150)

```diff
-       } = (0, jD.I)(), {
-         pages: UD,
-         landing: xD
-       } = DD, dD = (0, kD.useRef)(null), uD = (0, kD.useRef)(null), pD = (0, kD.useRef)(null), tD = (0, kD.useRef)(new Map), [eD, GD] = (0, kD.useState)(null), BD = (0, kD.useRef)(eD), LD = (0, kD.useRef)(0), [CD, ZD] = (0, kD.useState)(UD[0]), VD = null !== eD && void 0 !== eD ? … [truncated]
-         const JD = (0, SD.b)((0, SD.d)(DD.manage.state.rules, (DD => DD.value)));
-         return Math.max(1, Math.ceil(JD.length / qD))
-       })), mD = TD.flatMap((DD => "rules" === DD ? Array(iD).fill(DD) : [DD])), KD = (0, rD.e)(1, mD.length), ED = mD.slice(0, KD), YD = new Set(ED), MD = KD < mD.length, ND = MD ? ED.filter((DD => "rules" === DD)).length * qD : 1 / 0, aD = (0, kD.useRef)(DD.focusRequest);
-       aD.current = DD.focusRequest;
-       const RD = DD => {
-           BD.current = DD, GD(DD)
-         },
-         HD = () => {
-           var DD, JD;
-           dD.current.style.scrollPaddingTop = `${null!==(DD=null===(JD=pD.current)||void 0===JD?void 0:JD.offsetHeight)&&void 0!==DD?DD:0}px`
-         },
-         oD = DD => {
- ... (41 more removed lines; see GitHub link above)
+       } = (0, mI.D)(), {
+         state: EI
+       } = iI, gI = (0, HI.d)(), uI = null !== (JI = EI.whitelist) && void 0 !== JI ? JI : [];
+       return (0, NI.jsxs)("div", {
+         className: "LobbyManagePage",
+         children: [(0, NI.jsxs)(FI.c, {
+           className: "LobbyManageBox",
+           children: [(0, NI.jsx)(MI.e, {
+             label: rI("worldSocial:whoCanJoin")
+           }), (0, NI.jsx)("div", {
+             className: "LobbyManageModeText",
+             children: rI(`worldSocial:${EI.visibility}`)
+           })]
+         }), "whitelist" === EI.visibility && EI.you.canEditWhitelist && (0, NI.jsx)(AI, {
+           state: EI,
+           lobbyName: pI,
+ ... (86 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L152-L156` → after: `L538-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L538-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/362.js#L538-L589) · [Before (L152-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/362.js#L152-L156)

```diff
-         onFocused: lD
-       } = DD, OD = (0, kD.useCallback)((DD => {
-         null !== BD.current && oD(BD.current), lD(DD)
-       }), [lD]);
-       (0, kD.useLayoutEffect)((() => {
+         t: eI
+       } = (0, EI.D)(), [PI, DI] = (0, pI.useState)(!1), [LI, XI] = (0, pI.useState)(""), HI = PI || null !== gI && JI.indexOf(gI) >= iI, qI = (HI || JI.length <= iI) && null !== rI && JI.length > rI, hI = LI.trim().toLowerCase();
+       let ZI = HI ? JI : JI.slice(0, iI);
+       return qI && "" !== hI && (ZI = ZI.filter((II => II.toLowerCase().includes(hI)))), (0, xI.jsxs)(xI.Fragment, {
+         children: [qI && (0, xI.jsx)(wI.e, {
+           className: "LobbyManageFilter",
+           placeholderText: eI("lobbyManage:findName"),
+           ariaLabel: eI("lobbyManage:findName"),
+           onValueChange: II => {
+             XI(II)
+           }
+         }), ZI.length > 0 && (0, xI.jsx)("div", {
+           className: "PlayerRows",
+           children: ZI.map(((II, JI) => kI(II, ZI.length - JI)))
+         }), !HI && JI.length > iI && (0, xI.jsx)("div", {
+           className: "LobbyManageMore",
+ ... (36 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L158-L164` → after: `L591-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L591-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/362.js#L591-L694) · [Before (L158-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/362.js#L158-L164)

```diff
-         null !== DD && (!MD || UD.indexOf(mD[KD - 1]) < UD.indexOf(DD)) && oD(DD)
-       }), [KD]), (0, kD.useEffect)((() => {
-         const DD = new ResizeObserver((() => {
-           null !== BD.current ? oD(BD.current) : HD()
-         }));
-         return DD.observe(dD.current), DD.observe(uD.current), () => {
-           DD.disconnect()
+         DI.current = null, null !== II && II !== LI.current.value && LI.current.onSave(II).then((() => {
+           PI.current && eI((II => II + 1))
+         }))
+       };
+       return (0, pI.useEffect)((() => {
+         null === DI.current && uI.current && (uI.current.value = JI)
+       }), [JI, kI]), (0, pI.useEffect)((() => () => {
+         PI.current = !1, XI()
+       }), []), (0, xI.jsx)("div", {
+         className: mI()("LobbyManageRuleInput", {
+           LobbyManageRuleInputWide: gI
+         }),
+         onBlur: XI,
+         children: (0, xI.jsx)(wI.e, {
+           domRef: uI,
+           defaultValue: JI,
+ ... (88 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L166-L170` → after: `L696-L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L696-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/362.js#L696-L890) · [Before (L166-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/362.js#L166-L170)

```diff
-       }), []), (0, kD.useLayoutEffect)((() => {
-         const DD = pD.current,
-           JD = null === DD || void 0 === DD ? void 0 : DD.querySelector(".SegmentedToggleOptionSelected");
-         JD && (DD.scrollLeft = Math.min(JD.offsetLeft, Math.max(DD.scrollLeft, JD.offsetLeft + JD.offsetWidth - DD.clientWidth)))
-       }), [VD]);
+       } else "banned" === cI.section ? null !== cI.bannedAt && (zI = (0, HI.f)(VI, bI.code, "lobbyManage:bannedAgo", cI.bannedAt, TI)) : "banned" === nI && (zI = VI("lobbyManageEntry:unbanned"));
+       return (0, hI.jsx)("div", {
+         className: "LobbyManagePlayerRow",
+         "data-lobby-manage-row": yI,
+         children: (0, hI.jsxs)(xI.f, {
+           playerSocialPreview: UI,
+           isFriend: QI,
+           onFriendRemoved: II => {
+             DI.d.removeFriendFromState(II)
+           },
+           status: zI,
+           opensProfileCard: !CI && (0, kI.l)(!0, yI, NI),
+           zIndex: AI,
+           children: [null !== WI && (0, hI.jsxs)("div", {
+             className: "LobbyManageButtons",
+             children: ["ban" === WI.kind && (0, hI.jsxs)(gI.Q, {
+ ... (179 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L173-L212` → after: `L893-L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L893-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/362.js#L893-L906) · [Before (L173-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/362.js#L173-L212)

```diff
-         className: "MenuBody LobbyManageBody",
-         onScroll: () => {
-           null === BD.current ? vD() : Math.abs(dD.current.scrollTop - LD.current) > 1 && PD()
-         },
-         onClick: DD => {
-           var JD;
-           null !== (JD = pD.current) && void 0 !== JD && JD.contains(DD.target) || PD()
-         },
-         onFocus: DD => {
-           var JD;
-           const FD = null === BD.current ? null : tD.current.get(BD.current);
-           !FD || FD.contains(DD.target) || null !== (JD = pD.current) && void 0 !== JD && JD.contains(DD.target) || PD()
-         },
-         children: [UD.length > 1 && (0, fD.jsx)("div", {
-           ref: pD,
-           className: "LobbyManageChips",
- ... (24 more removed lines; see GitHub link above)
+         className: "LobbyManagePage LobbyManagePlayers",
+         children: [AI.here.length > 0 && (0, hI.jsxs)(cI.c, {
+           className: "LobbyManageBox",
+           children: [(0, hI.jsxs)("div", {
+             className: "LobbyManageBoxHeading",
+             children: [(0, hI.jsx)(EI.e, {
+               label: DI("lobbyManage:here"),
+               meta: ZI.here.length
+             }), WI >= MI.q && !VI && (0, hI.jsxs)(gI.S, {
+               className: "LobbyManageTitleAction SmallTextLight",
+               padDestructive: !0,
+               disabled: kI.isPending("kickAll"),
+               onClick: () => {
+                 bI(!0)
```

#### 14. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L214-L231` → after: `L908-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L908-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/362.js#L908-L937) · [Before (L214-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/362.js#L214-L231)

```diff
-               className: "LobbyManageSection",
-               "data-pad-initial-area": FD || void 0,
-               children: [UD.length > 1 && (0, fD.jsx)("div", {
-                 className: "LobbyManageSectionHeading",
-                 "data-pad-focusable": FD || void 0,
-                 "data-pad-unavailable": FD || void 0,
-                 children: (0, fD.jsx)(yD.e, {
-                   label: (0, fD.jsx)(cD, {
-                     page: JD
-                   })
-                 })
-               }), (0, fD.jsx)(ID, {
-                 page: JD,
-                 manage: DD.manage,
-                 leaderboard: DD.leaderboard,
-                 focusRequest: DD.focusRequest,
- ... (2 more removed lines; see GitHub link above)
+               children: [(0, hI.jsx)(wI.d, {
+                 name: "person-falling-burst"
+               }), " ", DI("lobbyManage:kickAll")]
+             })]
+           }), VI && WI >= MI.q && (0, hI.jsxs)("div", {
+             className: "LobbyManageConfirm",
+             children: [(0, hI.jsx)("span", {
+               className: "LobbyManageConfirmText",
+               children: DI("lobbyManage:kickAllConfirm", {
+                 count: WI
+               })
+             }), (0, hI.jsxs)("div", {
+               className: "LobbyManageButtons",
+               children: [(0, hI.jsx)(gI.Q, {
+                 className: "LobbyManageIconButton SmallTextLight",
+                 analyticsClick: {
+ ... (14 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L233-L234` → after: `L939-L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L939-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/362.js#L939-L981) · [Before (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/362.js#L233-L234)

```diff
-             }, JD)
-           }))
+             })]
+           }), GI && (0, hI.jsx)("div", {
+             className: "LobbyManageBoxStatus",
+             children: (0, hI.jsx)(qI.f, {
+               status: GI
+             })
+           }), (0, hI.jsx)(qI.c, {
+             names: AI.here,
+             cap: AI.here.length,
+             filterFrom: FI,
+             moreLabel: "",
+             renderRow: jI("here")
+           })]
+         }), AI.away.length > 0 && (0, hI.jsxs)(cI.c, {
+           className: "LobbyManageBox",
+           children: [(0, hI.jsx)(EI.e, {
+ ... (27 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L240-L243` → after: `L1118-L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L1118-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/362.js#L1118-L1167) · [Before (L240-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/362.js#L240-L243)

```diff
-       return void 0 === (null === DD || void 0 === DD ? void 0 : DD.page) ? null : {
-         page: DD.page,
-         seq: DD.seq
-       }
+       let {
+         names: JI,
+         pending: iI,
+         onAction: mI
+       } = II;
+       const {
+         t: EI
+       } = (0, rI.D)(), gI = (0, pI.useRef)(null), [wI, MI] = (0, pI.useState)(""), uI = () => {
+         const II = wI.trim();
+         "" !== II && (mI(II, "add"), gI.current && (gI.current.value = ""), MI(""))
+       };
+       return (0, XI.jsxs)("div", {
+         className: "LobbyManageNames",
+         children: [JI.map((II => (0, XI.jsxs)("div", {
+           className: "LobbyManageName",
+           children: [(0, XI.jsx)("span", {
+ ... (34 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L248` → after: `L1173-L1174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L1173-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/362.js#L1173-L1174) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/362.js#L248)

```diff
-         leaderboard: JD
+         manage: JI,
+         rowsShown: iI
```

#### 18. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L250-L274` → after: `L1176-L1272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L1176-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/362.js#L1176-L1272) · [Before (L250-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/362.js#L250-L274)

```diff
-       const FD = (0, uD.e)(),
-         pD = (0, dD.f)((0, UD.c)()),
-         zD = (0, xD.l)(),
-         [jD, tD] = (0, kD.useState)((() => ZD(zD))),
-         [eD, yD] = (0, kD.useState)(null);
-       return (0, kD.useEffect)((() => {
-         null === zD && (0, sD.reportAnalyticsClick)({
-           id: "lobby_manage.open",
-           value: "menu_tab"
-         })
-       }), []), (0, kD.useEffect)((() => {
-         null !== zD && (tD((DD => (null === DD || void 0 === DD ? void 0 : DD.seq) === zD.seq ? DD : ZD(zD))), void 0 !== zD.focusName && "players" === zD.page ? yD({
-           name: zD.focusName,
-           seq: zD.seq
-         }) : (0, xD.i)(zD.seq))
-       }), [null === zD || void 0 === zD ? void 0 : zD.seq]), null === FD ? null : (0, fD.jsx)("div", {
- ... (9 more removed lines; see GitHub link above)
+       const {
+         t: MI
+       } = (0, rI.D)(), uI = (0, mI.n)("hiddenPlayerNames"), {
+         rules: xI
+       } = JI.state, kI = (0, wI.d)(), eI = II => {
+         const JI = kI.get(II.key);
+         return void 0 === JI ? II.value : JI
+       }, PI = (0, ZI.c)(xI, eI), [DI] = (0, pI.useState)((() => (0, ZI.b)(PI).map((II => II.key)))), LI = iI === 1 / 0 ? null : new Set(DI.slice(0, iI)), HI = II => null === LI || LI.has(II.key), {
+         hold: hI
+       } = kI, KI = (0, pI.useCallback)(((II, iI) => {
+         (0, EI.reportAnalyticsClick)({
+           id: "lobby_manage.set_rule",
+           value: II.key
+         });
+         const pI = JI.send({
+           type: "setRule",
+ ... (81 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/363.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/363.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a)

#### 1. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4-L6` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L4-L12) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L4-L6)

```diff
-   55414: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       default: () => kk
+   46072: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => xI,
+       g: () => pI,
+       k: () => MI,
+       m: () => rI,
+       p: () => EI,
+       s: () => gI,
+       w: () => wI
```

#### 2. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8-L72` → after: `L14-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L14-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L14-L21) · [Before (L8-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L8-L72)

```diff
-     var kD = FD(55423),
-       sD = FD(55479),
-       UD = FD(55487),
-       xD = FD(66),
-       dD = FD(84),
-       uD = FD(55508),
-       pD = FD(55517),
-       zD = FD(7511),
-       jD = FD(55524),
-       tD = FD(2677),
-       eD = FD(55527),
-       yD = FD(55543),
-       hD = FD.n(yD),
-       rD = FD(55494),
-       GD = FD(55502),
-       BD = FD(1875),
- ... (49 more removed lines; see GitHub link above)
+     const pI = 1.001,
+       rI = .501,
+       mI = .025,
+       EI = .75,
+       gI = .375,
+       wI = 1 - (1 - EI) / (1 - gI);
+     const MI = .08,
+       uI = 4;
```

#### 3. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L74-L100` → after: `L23-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L23-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L23-L27) · [Before (L74-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L74-L100)

```diff
-     function lD(DD, JD) {
-       const FD = [],
-         kD = [];
-       for (const [, xD] of DD) {
-         const DD = JD - xD.lastMoved < HD;
-         if (FD.push({
-             pos: xD.head,
-             decoration: VD.d.widget({
-               widget: new PD(xD.colour, xD.playerName, DD),
-               side: 1
-             })
-           }), xD.anchor !== xD.head) {
-           const DD = Math.min(xD.anchor, xD.head),
-             JD = Math.max(xD.anchor, xD.head);
-           kD.push({
-             from: DD,
- ... (11 more removed lines; see GitHub link above)
+     function xI() {
+       const II = rI,
+         JI = mI,
+         iI = II - JI / 2,
+         pI = (2 * II - 2 * JI) / (2 * uI - 1),
```

#### 4. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L102-L154` → after: `L29-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L29-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L29-L58) · [Before (L102-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L102-L154)

```diff
-       for (const xD of FD) UD.push({
-         bias: 1,
-         deco: xD.decoration,
-         from: xD.pos,
-         to: xD.pos
-       });
-       for (const xD of kD) UD.push({
-         bias: 0,
-         deco: xD.decoration,
-         from: xD.from,
-         to: xD.to
-       });
-       UD.sort(((DD, JD) => DD.from - JD.from || DD.deco.startSide - JD.deco.startSide || DD.bias - JD.bias));
-       for (const xD of UD) sD.add(xD.from, xD.to, xD.deco);
-       return sD.finish()
-     }
- ... (37 more removed lines; see GitHub link above)
+       for (const rI of [-iI, iI])
+         for (const mI of [-iI, iI])
+           for (let iI = 0; iI < uI; iI++) {
+             const gI = -II + JI + pI * (2 * iI + .5);
+             EI.push([pI, JI, JI, gI, rI, mI]), EI.push([JI, pI, JI, rI, gI, mI]), EI.push([JI, JI, pI, rI, mI, gI])
+           }
+       for (const rI of [-iI, iI])
+         for (const II of [-iI, iI])
+           for (const pI of [-iI, iI]) EI.push([JI, JI, JI, rI, II, pI]);
+       return EI
+     }
+   },
+   46114: (II, JI, iI) => {
+     iI.d(JI, {
+       D: () => KI,
+       F: () => yI,
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L156-L359` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L60) · [Before (L156-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L156-L359)

```diff
-     const QD = ZD.C.define(),
-       XD = VD.d.mark({
-         class: "CodeInsertFlash"
-       }),
-       wD = ZD.G.define({
-         create: () => VD.d.none,
-         update(DD, JD) {
-           let FD = DD.map(JD.changes);
-           for (const kD of JD.effects) kD.is(QD) && (FD = kD.value ? VD.d.set(XD.range(kD.value.from, kD.value.to)) : VD.d.none);
-           return FD
-         },
-         provide: DD => VD.h.wD.from(DD)
-       }),
-       WD = ZD.G.define({
-         create: () => !1,
-         update: (DD, JD) => DD || void 0 !== JD.annotation(ZD.J.userEvent) && !JD.annotation(ZD.J.remote)
- ... (188 more removed lines; see GitHub link above)
+     var pI = iI(13077);
```

#### 6. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L362` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L63) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L362)

```diff
-       return DD >= 10 ? 5 * Math.round(DD / 5) : Math.max(1, Math.round(DD))
+       return Math.floor(II).toLocaleString("en-US")
```

#### 7. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L366-L367` → after: `L74-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L74-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L74-L85) · [Before (L366-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L366-L367)

```diff
-       return DD < 10 ? Math.round(10 * DD) / 10 : DD < 1e3 ? Math.round(DD) : 100 * Math.round(DD / 100)
-     }
+       const JI = II.split("|")[0];
+       return (0, pI.m)(JI) ? JI === pI.c ? "cryo" : "water" : null
+     }
+     const eI = [
+         [1, 0, 0],
+         [-1, 0, 0],
+         [0, 1, 0],
+         [0, -1, 0],
+         [0, 0, 1],
+         [0, 0, -1]
+       ],
+       PI = 63;
```

#### 8. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L370-L373` → after: `L88-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L88-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L88-L101) · [Before (L370-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L370-L373)

```diff
-       const JD = Math.floor(DD / 1e3);
-       return JD < 60 ? {
-         unit: "s",
-         count: JD
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       const iI = JI ? function(II, JI, iI) {
+         const pI = eI.findIndex((pI => {
+           let [rI, mI, EI] = pI;
+           return rI === II && mI === JI && EI === iI
+         }));
+         return pI < 0 ? 0 : 1 << pI
+       }(JI[0], JI[1], JI[2]) : 0;
+       return "maker" === II ? {
+         kind: II,
+         faces: iI
+       } : "user" === II ? {
+         kind: II,
+         faces: PI & ~iI
```

#### 9. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L375-L376` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L103-L104) · [Before (L375-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L375-L376)

```diff
-         unit: "min",
-         count: Math.floor(JD / 60)
+         kind: II,
+         faces: PI
```

#### 10. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L382-L383` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L108-L109) · [Before (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L382-L383)

```diff
-     function BJ(DD, JD) {
-       return (0, dJ.B)(GJ.g.get().getCurrentLanguageCode(), DD, JD)
+     function LI(II) {
+       return "pipe" === II || "tank" === II || "maker" === II
```

#### 11. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L386-L387` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L112-L113) · [Before (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L386-L387)

```diff
-     function LJ() {
-       return GJ.g.get().getCurrentLanguageCode() === GJ.e.ENGLISH ? rJ.p : new Map
+     function XI(II, JI, iI) {
+       return 0 !== (II.faces & 1 << iI) && 0 !== (JI.faces & 1 << (1 ^ iI)) && (LI(II.kind) || LI(JI.kind))
```

#### 12. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L391-L401` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L171) · [Before (L391-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L391-L401)

```diff
-       let {
-         agoMs: FD
-       } = DD;
-       if (null === FD || FD < 1e3) return JD("codeEditorWhatRan:justNow");
-       const {
-         unit: kD,
-         count: sD
-       } = hJ(FD);
-       return JD("s" === kD ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
-         count: String(sD)
-       })
+       return 1e3 * (null !== JI && void 0 !== JI ? JI : 0) / II.opMs
```

#### 13. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L404-L411` → after: `L174-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L174-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L174-L205) · [Before (L404-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L404-L411)

```diff
-     function fJ(DD, JD) {
-       let {
-         errors: FD
-       } = DD;
-       return 1 === FD ? JD("codeEditorConsole:activityErrorsOne") : JD("codeEditorConsole:activityErrors", {
-         count: String(FD)
-       })
-     }
+     function ZI(II) {
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       const iI = hI(qI["Coolant Mixer"], xI) * JI;
+       return II <= 0 ? 0 : Math.ceil(II / iI - 1e-9)
+     }
+     const KI = "baf2Water",
+       yI = "baf2WaterRequest"
+   },
+   46103: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => sI,
+       h: () => tI
+     });
+     var pI = iI(12989),
+       rI = iI(13020);
+     const mI = [
+ ... (16 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L413-L422` → after: `L207-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L207-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L207-L209) · [Before (L413-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L413-L422)

```diff
-     function nJ(DD, JD) {
-       let {
-         ms: FD
-       } = DD;
-       const kD = yJ(FD);
-       return kD < 1e3 ? JD("codeEditorWhatRan:msTotal", {
-         ms: String(kD)
-       }) : JD("codeEditorWhatRan:secondsTotal", {
-         seconds: (kD / 1e3).toFixed(1)
-       })
+     function uI(II) {
+       let [JI, iI] = II;
+       return [-iI, JI]
```

#### 15. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L426-L440` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L213) · [Before (L426-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L426-L440)

```diff
-       let FD;
-       return "waiting" === DD.state ? JD("codeEditorWhatRan:notYet") : (FD = "running" === DD.state ? JD("codeEditorWhatRan:running", {
-         count: String(eJ(DD.perSecond))
-       }) : 1 === DD.runs ? JD("codeEditorWhatRan:ranOnce", {
-         ago: SJ(DD, JD)
-       }) : JD("codeEditorWhatRan:ranTimes", {
-         count: String(DD.runs),
-         ago: SJ(DD, JD)
-       }), FD = JD("codeEditorWhatRan:withTotal", {
-         label: FD,
-         total: nJ(DD, JD)
-       }), DD.errors > 0 ? JD("codeEditorWhatRan:withErrors", {
-         label: FD,
-         errors: fJ(DD, JD)
-       }) : FD)
+       return II[0] === JI[0] && II[1] === JI[1]
```

#### 16. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L443-L458` → after: `L216-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L216-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L216-L242) · [Before (L443-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L443-L458)

```diff
-     function IJ(DD, JD, FD) {
-       const kD = FD.get(DD);
-       return void 0 === kD ? JD("codeEditorWhatRan:waitsForUnknown") : JD("codeEditorWhatRan:waitsFor", {
-         when: kD
-       })
-     }
-     const cJ = 1e3,
-       CJ = 3e3,
-       ZJ = ZD.C.define(),
-       VJ = ZD.G.define({
-         create: () => null,
-         update(DD, JD) {
-           for (const FD of JD.effects) FD.is(ZJ) && (DD = FD.value);
-           return DD
-         }
-       });
+     function kI(II, JI) {
+       return II[0] * JI[0] + II[1] * JI[1] === 0
+     }
+     const eI = [
+       [1, 0, 0],
+       [-1, 0, 0],
+       [0, 0, 1],
+       [0, 0, -1]
+     ];
+     var PI = iI(13065);
+ 
+     function DI(II, JI, iI, pI, rI) {
+       return JI < PI.m || JI >= PI.m + PI.p || Math.floor(II / PI.s) === Math.floor(pI / PI.s) && Math.floor(iI / PI.s) === Math.floor(rI / PI.s)
+     }
+     const LI = "Splitter",
+       XI = "Sorting Gate",
+ ... (11 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L461-L474` → after: `L245-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L245-L246) · [Before (L461-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L461-L474)

```diff
-       var JD;
-       return JSON.stringify(null !== (JD = null === DD || void 0 === DD ? void 0 : DD.map((DD => {
-         let {
-           callback: JD,
-           state: FD,
-           runs: kD,
-           errors: sD,
-           ms: UD,
-           fresh: xD,
-           perSecond: dD,
-           agoMs: uD
-         } = DD;
-         return [JD, FD, kD, sD, yJ(UD), xD, eJ(dD), null === uD ? null : hJ(uD)]
-       }))) && void 0 !== JD ? JD : null)
+       var JI, iI;
+       return null !== (JI = null === (iI = pI.e[II]) || void 0 === iI ? void 0 : iI.meta.rootName) && void 0 !== JI ? JI : ""
```

#### 18. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L478-L517` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L250) · [Before (L478-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L478-L517)

```diff
-       var JD;
-       let {
-         source: FD,
-         now: kD
-       } = DD;
-       const {
-         activity: sD,
-         runs: UD
-       } = FD.getState();
-       return null === sD || "notStarted" === (null === (JD = (0, pJ.l)(UD)) || void 0 === JD ? void 0 : JD.verdict) ? null : function(DD, JD) {
-         const FD = Math.max(1, DD.windowMs / 1e3);
-         return DD.callbacks.filter((DD => {
-           let {
-             callback: JD
-           } = DD;
-           return JD !== jJ.i
- ... (24 more removed lines; see GitHub link above)
+       return KI(II) === PI.f && (0, PI.P)(pI.e[II].name)
```

#### 19. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L521-L566` → after: `L262-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L262-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L262-L266) · [Before (L521-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L521-L566)

```diff
-       return VD.m.fromClass(class {
-         constructor(JD) {
-           this.view = JD, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = bJ(JD.state.field(VJ)), this.unsubscribe = DD.source.subscribe((() => {
-             this.refresh()
-           })), this.clock = window.setInterval((() => {
-             this.refresh()
-           }), cJ)
-         }
-         refresh() {
-           let JD = TJ(DD);
-           const FD = this.view.state.field(VJ);
-           null === JD && null !== FD ? (this.clearedAt ??= DD.now(), DD.now() - this.clearedAt < CJ && (JD = FD)) : this.clearedAt = null;
-           const kD = bJ(JD);
-           kD !== this.shown && (this.shown = kD, this.view.dispatch({
-             effects: ZJ.of(JD)
-           }))
- ... (30 more removed lines; see GitHub link above)
+       var JI, iI;
+       const rI = null === (JI = pI.e[II]) || void 0 === JI ? void 0 : JI.meta;
+       return (null === rI || void 0 === rI ? void 0 : rI.rootName) !== nI.k ? null : {
+         rot: null !== (iI = rI.rot) && void 0 !== iI ? iI : 1,
+         half: (0, nI.c)(rI.rootName, rI.metaStr)
```

#### 20. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L570-L576` → after: `L270-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L270-L271) · [Before (L570-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L570-L576)

```diff
-     function EJ(DD) {
-       let {
-         state: JD,
-         fresh: FD,
-         errors: kD
-       } = DD;
-       return `WhatRan-${JD}${FD?" WhatRanFresh":""}${kD>0?" WhatRanErrors":""}`
+     function NI(II, JI, iI, pI) {
+       return FI(II(JI, iI, pI))
```

#### 21. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L581-L582` → after: `L280-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L280-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L280-L281) · [Before (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L581-L582)

```diff
-         translate: FD,
-         plainWords: kD
+         rot: mI,
+         half: EI
```

#### 22. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L584-L630` → after: `L283-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L283-L284) · [Before (L584-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L584-L630)

```diff
-       const sD = DD.field(VJ);
-       if (null === sD) return VD.d.none;
-       const UD = new Map(sD.map((DD => [DD.callback, DD]))),
-         xD = (JD, FD) => DD.sliceDoc(JD, FD),
-         dD = kD(),
-         uD = [];
-       for (const {
-           callback: pD,
-           from: zD,
-           to: jD
-         }
-         of
-         function(DD, JD, FD) {
-           const kD = new Map;
-           for (let sD = DD.topNode.firstChild; null !== sD; sD = sD.nextSibling)
-             for (const DD of zJ(sD, JD)) {
- ... (31 more removed lines; see GitHub link above)
+       const [gI, wI] = (0, nI.h)(mI, EI), MI = NI(II, JI + gI, iI, pI + wI);
+       return null !== MI && MI.rot === mI && MI.half === nI.l[EI]
```

#### 23. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L634-L877` → after: `L291-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L291-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L291-L303) · [Before (L634-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L634-L877)

```diff
-       return ZD.G.define({
-         create: JD => YJ(JD, DD),
-         update: (JD, FD) => FD.state.field(VJ) !== FD.startState.field(VJ, !1) || FD.docChanged || (0, ND.tb)(FD.state) !== (0, ND.tb)(FD.startState) ? YJ(FD.state, DD) : JD,
-         provide: DD => VD.h.wD.from(DD)
-       })
-     }
-     var NJ = FD(55474);
-     const aJ = "#e45649",
-       RJ = "#383a42",
-       HJ = "#696c77",
-       oJ = "#986801",
-       gJ = "#e5e5e6",
-       vJ = "#fafafa",
-       PJ = "#eaeaeb",
-       lJ = "#526fff",
-       OJ = VD.h.theme({
- ... (228 more removed lines; see GitHub link above)
+       const JI = pI.e[II];
+       if (void 0 === JI || 0 === II) return null;
+       const {
+         rootName: iI,
+         rot: rI,
+         open: mI,
+         metaStr: EI
+       } = JI.meta;
+       return "door" !== pI.e[iI].model || iI.startsWith("_") || null === rI || null === mI ? null : {
+         root: iI,
+         rot: rI,
+         open: mI,
+         hingeRight: (0, GI.i)(EI)
```

#### 24. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L882-L919` → after: `L308-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L308-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L308-L318) · [Before (L882-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L882-L919)

```diff
-       const JD = [],
-         FD = new Map,
-         kD = [];
-       let sD = 1,
-         UD = 0;
-       for (; UD < DD.length;) {
-         const dD = DD[UD];
-         if ("\n" === dD) sD++, UD++;
-         else if ("/" === dD && "/" === DD[UD + 1]) UD = DD.indexOf("\n", UD), UD = -1 === UD ? DD.length : UD;
-         else if ("/" === dD && "*" === DD[UD + 1]) {
-           const JD = DD.indexOf("*/", UD + 2),
-             FD = -1 === JD ? DD.length : JD + 2;
-           sD += DD.slice(UD, FD).split("\n").length - 1, UD = FD
-         } else if ("'" === dD || '"' === dD || "`" === dD) {
-           const {
-             end: JD
- ... (22 more removed lines; see GitHub link above)
+       let {
+         root: JI,
+         rot: iI,
+         open: rI,
+         hingeRight: mI
+       } = II;
+       return mI ? (0, pI.g)((0, GI.p)(JI, iI, rI)) : 1 !== iI || rI ? (0, pI.g)(`${JI}|meta|rot${iI}|${rI?"open":"closed"}`) : (0, pI.g)(JI)
+     }
+     const fI = [new class {
+       constructor() {
+         this.reshapeOffsets = eI
```

#### 25. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L921-L924` → after: `L320-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L320-L322) · [Before (L921-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L921-L924)

```diff
-       return {
-         code: DD,
-         logCalls: JD,
-         closingBrace: FD
+       handles(II) {
+         var JI;
+         return "Stairs" === (null === (JI = pI.e[II]) || void 0 === JI ? void 0 : JI.model)
```

#### 26. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L926-L939` → after: `L324-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L324-L325) · [Before (L926-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L926-L939)

```diff
-     }
- 
-     function uF(DD, JD) {
-       const FD = new RegExp(`^[ \\t]*(?:export[ \\t]+)?(?:(?:const|let|var|function)[ \\t]+|globalThis[ \\t]*\\.[ \\t]*)?${kD=JD,kD.replace(/[$.*+?^()[\]{}|\\]/g,"\\$&")}[ \\t]*(?:=(?!=)|\\()`, "gm");
-       var kD;
-       const sD = [...DD.matchAll(FD)];
-       if (1 !== sD.length) return;
-       const {
-         index: UD
-       } = sD[0];
-       return {
-         line: DD.slice(0, UD).split("\n").length,
-         index: UD,
-         end: UD + sD[0][0].length
+       affects(II) {
+         return this.handles(II)
```

#### 27. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L941-L956` → after: `L327-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L327-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L327-L340) · [Before (L941-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L941-L956)

```diff
-     }
- 
-     function pF(DD, JD) {
-       var FD;
-       return null === (FD = uF(DD, JD)) || void 0 === FD ? void 0 : FD.line
-     }
- 
-     function zF(DD, JD) {
-       const FD = uF(DD.code, JD);
-       if (!FD) return;
-       const kD = DD.code.indexOf("\n", DD.code.indexOf("\n", FD.end) + 1),
-         sD = -1 === kD ? DD.code.length : kD;
-       for (const [UD, xD] of DD.closingBrace)
-         if (UD >= FD.end && UD < sD) return {
-           from: UD,
-           to: xD
+       shape(II, JI, iI, rI, mI) {
+         const EI = this.stairsOf(mI),
+           gI = this.cornerAt(II, JI, iI, rI, EI),
+           MI = EI.half === wI.e.top ? "top" : "bot";
+         return (0, pI.g)(`${pI.e[mI].meta.rootName}|meta|rot${EI.rot}|${MI}${null===gI?"":`|${gI}`}`)
+       }
+       stairsOf(II) {
+         const {
+           rot: JI,
+           halfblockPlacement: iI
+         } = pI.e[II].meta;
+         return {
+           rot: JI,
+           half: iI
```

#### 28. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L966-L1000` → after: `L343-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L343-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L343-L345) · [Before (L966-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L966-L1000)

```diff
-       if (FD !== jJ.i && !sD.has(FD)) return;
-       const UD = DD.logCalls.filter((DD => {
-         if (null !== DD.literal && !JD.startsWith(`"${DD.literal}`)) return !1;
-         for (const [JD, kD] of sD)
-           if (JD !== FD && DD.pos > kD.from && DD.pos < kD.to) return !1;
-         return !0
-       }));
-       return 1 === UD.length ? UD[0].line : void 0
-     }
- 
-     function tF(DD) {
-       var JD;
-       const FD = DD.runs.at(-1);
-       return "pending" === (null === FD || void 0 === FD ? void 0 : FD.verdict) ? null : null !== (JD = null === FD || void 0 === FD ? void 0 : FD.id) && void 0 !== JD ? JD : 0
-     }
- 
- ... (19 more removed lines; see GitHub link above)
+       stairsAt(II, JI, iI, pI) {
+         const rI = II(JI, iI, pI);
+         return this.handles(rI) ? this.stairsOf(rI) : null
```

#### 29. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1002-L1033` → after: `L347-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L347-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L347-L361) · [Before (L1002-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L1002-L1033)

```diff
-     }
- 
-     function hF(DD) {
-       return ("error" === DD.kind ? 2 : 0) + ("line" === DD.anchor ? 1 : 0)
-     }
- 
-     function rF(DD, JD, FD, kD) {
-       var sD;
-       const UD = DD.runs.at(-1),
-         xD = null !== (sD = null === UD || void 0 === UD ? void 0 : UD.callbacks) && void 0 !== sD ? sD : [],
-         dD = new Map,
-         uD = DD => {
-           const JD = dD.get(DD.line);
-           dD.set(DD.line, JD ? function(DD, JD) {
-             const [FD, kD] = hF(JD) > hF(DD) || hF(JD) === hF(DD) && JD.lastAt >= DD.lastAt ? [JD, DD] : [DD, JD];
-             return {
- ... (16 more removed lines; see GitHub link above)
+       cornerAt(II, JI, iI, pI, rI) {
+         let {
+           rot: mI,
+           half: EI
+         } = rI;
+         const gI = MI[mI],
+           wI = rI => {
+             let [gI, wI] = rI;
+             const MI = this.stairsAt(II, JI + gI, iI, pI + wI);
+             return null !== MI && MI.rot === mI && MI.half === EI
+           },
+           eI = this.stairsAt(II, JI + gI[0], iI, pI + gI[1]);
+         if (null !== eI && eI.half === EI) {
+           const II = MI[eI.rot];
+           if (kI(gI, II) && !wI([-II[0], -II[1]])) return xI(II, uI(gI)) ? "outerLeft" : "outerRight"
```

#### 30. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1035-L1041` → after: `L363-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L363-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L363-L366) · [Before (L1035-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L1035-L1041)

```diff
-         const DD = zD.codeBlock && JD === wJ.c ? jJ.i : zD.callback;
-         if (void 0 === DD) continue;
-         if ("log" === zD.kind) {
-           pD ??= dF(FD);
-           const JD = jF(pD, zD.text, DD, xD);
-           void 0 !== JD && uD(yF(zD, JD, "line"));
-           continue
+         const PI = this.stairsAt(II, JI - gI[0], iI, pI - gI[1]);
+         if (null !== PI && PI.half === EI) {
+           const II = MI[PI.rot];
+           if (kI(gI, II) && !wI(II)) return xI(II, uI(gI)) ? "innerLeft" : "innerRight"
```

#### 31. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1043-L1044` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L368) · [Before (L1043-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L1043-L1044)

```diff
-         const sD = DD === jJ.i ? void 0 : pF(FD, DD);
-         void 0 !== sD && uD(yF(zD, sD, "callback"))
+         return null
```

#### 32. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1046-L1065` → after: `L370-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L370-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L370-L372) · [Before (L1046-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L1046-L1065)

```diff
-       return [...dD.values()].sort(((DD, JD) => DD.line - JD.line))
-     }
- 
-     function GF(DD, JD) {
-       return (0, dJ.B)(GJ.g.get().getCurrentLanguageCode(), `codeEditorConsoleNotes:${DD}`, JD)
-     }
- 
-     function BF(DD, JD, FD) {
-       const kD = document.createElement(DD);
-       return kD.className = JD, FD.appendChild(kD), kD
-     }
-     class LF {
-       constructor(DD) {
-         this.dom = document.createElement("div"), this.title = void 0, this.value = void 0, this.count = void 0, this.where = void 0, this.stale = void 0, this.raw = void 0, this.rawText = void 0, this.dom.className = "cm-codeNotePopover", this.dom.setAttribute("role", "dialog");
-         const JD = BF("div", "cm-codeNotePopoverHeader", this.dom);
-         this.title = BF("strong", "cm-codeNotePopoverTitle", JD);
- ... (4 more removed lines; see GitHub link above)
+     }, new class {
+       constructor() {
+         this.reshapeOffsets = mI, this.rootIds = new Set(rI.i.map((II => (0, pI.g)(II))))
```

#### 33. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1067` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L374) · [Before (L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L1067)

```diff
-       show(DD) {
+       handles(II) {
```

#### 34. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1069-L1076` → after: `L376-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L376-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L376-L377) · [Before (L1069-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L1069-L1076)

```diff
-         const FD = "error" === DD.kind;
-         this.dom.classList.toggle("cm-codeNotePopoverError", FD), this.title.textContent = FD ? DD.text : GF("logTitle"), this.value.hidden = FD, this.value.textContent = FD ? "" : DD.text, this.count.hidden = DD.count < 2, this.count.textContent = GF(FD ? "happened" : "printed", … [truncated]
-           count: String(DD.count)
-         }), this.where.textContent = GF(function(DD) {
-           return "log" === DD.kind ? "whereLog" : "callback" === DD.anchor ? "whereCallback" : DD.emptyValue ? "whereEmpty" : "whereLine"
-         }(DD), {
-           callback: null !== (JD = DD.callback) && void 0 !== JD ? JD : ""
-         }), this.stale.hidden = !DD.stale, this.raw.hidden = !FD || DD.raw === DD.text, this.rawText.textContent = DD.raw
+         const iI = null === (JI = pI.e[II]) || void 0 === JI ? void 0 : JI.meta;
+         return void 0 !== iI && this.rootIds.has(iI.rootId)
```
