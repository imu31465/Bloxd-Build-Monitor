# Changed — Bundle Modifications Report (Part 003 / 073)

- **Updated at**: `2026-12-22T01:01 JST`
- **Part**: `3 / 73` (**295** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 002](part-002.md) · [Part 004 →](part-004.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/113.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a · continued)

- **File**: `bundles/bloxd.io/chunks/js/113.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787)

#### 31. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1277-L1280` → after: `L274-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L274-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/113.js#L274-L279) · [Before (L1277-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/113.js#L1277-L1280)

```diff
-       const Rk = kk.querySelector(".InGameUi .TouchComponentsButtons");
-       if (!Rk) return wk;
-       const jk = {},
-         Yk = {};
+       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
+       const XE = LE(EE);
+       let uE = "";
+       const OE = [],
+         pE = [],
+         lE = new Map;
```

#### 32. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1282-L1534` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/113.js#L281) · [Before (L1282-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/113.js#L1282-L1534)

```diff
-         const kk = Rk.querySelector(`.TouchSlot${wk} > .TouchKey`);
-         if (kk) {
-           var Qk, Tk;
-           jk[wk] = kk.cloneNode(!0);
-           const Rk = (null !== (Qk = null === (Tk = kk.querySelector(".TouchKeyLabel")) || void 0 === Tk ? void 0 : Tk.textContent) && void 0 !== Qk ? Qk : "").split(/\s+/).filter((kk => !/[\d\xd7]/.test(kk))).join(" ");
-           Rk && (Yk[wk] = Rk)
-         }
-       }
-       const ck = Rk => {
-           const jk = kk.querySelector(`.InGameUi ${Rk}`);
-           return null !== jk && !jk.classList.contains("Hidden")
-         },
-         yk = [...kk.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((kk => kk.cloneNode(!0)));
-       return {
-         faces: Object.keys(jk).length > 0 ? jk : null,
-         names: Yk,
- ... (237 more removed lines; see GitHub link above)
+         if ("heading" === qE.kind) {
```

#### 33. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1536-L1549` → after: `L283-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/113.js#L283-L284) · [Before (L1536-L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/113.js#L1536-L1549)

```diff
-           return null !== (rk = Rk[jk]) && void 0 !== rk ? rk : kk(jk)
-         }))), [kk, Rk])
-       }
-   },
-   12654: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => Qk,
-       i: () => rk,
-       l: () => Yk
-     });
-     const rk = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
-     const Yk = new class {
-         constructor() {
-           this.lastSendMs = -1 / 0
+           const EE = (null !== (UE = lE.get(qE.anchor)) && void 0 !== UE ? UE : 0) + 1;
+           lE.set(qE.anchor, EE), EE > 1 && (qE.anchor = `${qE.anchor}-${EE}`)
```

#### 34. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1551-L1552` → after: `L286-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L286-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/113.js#L286-L288) · [Before (L1551-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/113.js#L1551-L1552)

```diff
-         claim(kk) {
-           return !(kk - this.lastSendMs < 2e3) && (this.lastSendMs = kk, !0)
+         if ("heading" === qE.kind && 1 === qE.level && !uE) {
+           uE = qE.text;
+           continue
```

#### 35. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1554-L1563` → after: `L290-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L290-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/113.js#L290-L295) · [Before (L1554-L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/113.js#L1554-L1563)

```diff
-         nextClaimMs() {
-           return this.lastSendMs + 2e3
-         }
-       },
-       Qk = (kk, Rk, jk) => {
-         if (!kk.startsWith("/")) return [];
-         const rk = [];
-         for (let Yk = Rk.length - 1; Yk >= 0 && rk.length < jk; Yk--) {
-           const jk = Rk[Yk].trim();
-           jk.startsWith(kk) && jk !== kk && !rk.includes(jk) && rk.push(jk)
+         if ("heading" === qE.kind && qE.level <= mE) {
+           pE.push({
+             heading: qE,
+             blocks: []
+           });
+           continue
```

#### 36. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1565-L1629` → after: `L297-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L297-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/113.js#L297-L298) · [Before (L1565-L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/113.js#L1565-L1629)

```diff
-         return rk
-       }
-   },
-   12790: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => Tk,
-       d: () => ck
-     });
-     var rk = jk(21),
-       Yk = jk(1802),
-       Qk = jk(117);
-     const wk = {
-       blockMined: {
-         pattern: [18],
-         priority: 1,
-         minGapMs: 120
- ... (49 more removed lines; see GitHub link above)
+         const EE = pE.at(-1);
+         EE ? EE.blocks.push(qE) : OE.push(qE)
```

#### 37. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1631-L1638` → after: `L300-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L300-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/113.js#L300-L312) · [Before (L1631-L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/113.js#L1631-L1638)

```diff
-       play(kk, Rk) {
-         var jk;
-         if (!this.deps.enabled()) return;
-         const rk = wk[kk],
-           Yk = null !== Rk && void 0 !== Rk ? Rk : rk.pattern;
-         if (null === Yk) return void console.warn("No vibration pattern for", kk);
-         const Qk = this.deps.now();
-         Qk - this.lastAnyAt < 40 && rk.priority < this.playingPriority || Qk - (null !== (jk = this.lastAt.get(kk)) && void 0 !== jk ? jk : -1 / 0) < rk.minGapMs || Qk < this.playingUntil && rk.priority < this.playingPriority || (this.lastAt.set(kk, Qk), this.lastAnyAt = Qk, this … [truncated]
+       const DE = EE => {
+         for (;
+           "rule" === (null === (mE = EE.at(-1)) || void 0 === mE ? void 0 : mE.kind);) {
+           var mE;
+           EE.pop()
+         }
+       };
+       DE(OE);
+       for (const qE of pE) DE(qE.blocks);
+       return {
+         title: uE,
+         intro: OE,
+         sections: pE
```

#### 38. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1659-L1677` → after: `L316-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L316-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/113.js#L316-L323) · [Before (L1659-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/113.js#L1659-L1677)

```diff
-     function Qk() {
-       return rk
-     }
-   },
-   7663: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => rk
-     });
-     const rk = {
-       minTarget: 44,
-       minFrequent: 60,
-       minGap: 8,
-       minText: 11,
-       reachPx: 360
-     }
-   },
- ... (3 more removed lines; see GitHub link above)
+     function eE(EE) {
+       return [{
+         heading: null,
+         blocks: EE.intro
+       }, ...EE.sections.map((EE => ({
+         heading: EE.heading,
+         blocks: EE.blocks
+       })))]
```

#### 39. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1681` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/113.js#L327) · [Before (L1681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/113.js#L1681)

```diff
-       return "object" === typeof kk ? kk.option : kk
+       return EE.flatMap((EE => "code" === EE.kind ? [EE] : "quote" === EE.kind ? AE(EE.blocks) : []))
```

#### 40. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1684-L1689` → after: `L330-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L330-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/113.js#L330-L348) · [Before (L1684-L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/113.js#L1684-L1689)

```diff
-     function Qk(kk, Rk) {
-       var jk;
-       if ("dropdown" === (null === (jk = kk.userInput) || void 0 === jk ? void 0 : jk.type) && "object" === typeof kk.userInput.dropdownOptions[0]) {
-         for (const jk of kk.userInput.dropdownOptions)
-           if (Yk(jk) === Rk) return "object" === typeof jk ? jk.cost : kk.cost;
-         console.error("Didn't find matching option for dropdown item. Item:", kk, "input:", Rk)
+     function PE(EE) {
+       switch (EE.kind) {
+         case "heading":
+         case "paragraph":
+           return EE.text;
+         case "code":
+           return EE.code;
+         case "table":
+           return [EE.header, ...EE.rows].map((EE => EE.join(" "))).join(" ");
+         case "list": {
+           const mE = EE => EE.map((EE => `${EE.text} ${mE(EE.children)}`)).join(" ");
+           return mE(EE.items)
+         }
+         case "quote":
+           return EE.blocks.map(PE).join(" ");
+         case "image":
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/114.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/114.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731)

#### 1. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/114.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/114.js#L2)

```diff
- export const ids = [114, 134];
+ export const ids = [114];
```

#### 2. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L4-L8011` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/114.js#L4-L9) · [Before (L4-L8011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/114.js#L4-L8011)

```diff
-     7714: (kk, Rk, jk) => {
-         jk.r(Rk), jk.d(Rk, {
-           default: () => TT
-         });
-         var rk = jk(76),
-           Yk = jk(1383),
-           Qk = jk.n(Yk),
-           wk = jk(2038),
-           Tk = jk(2044),
-           ck = jk(21),
-           yk = jk(94),
-           Uk = jk(7720),
-           Ak = jk(7725),
-           Ck = jk(7727),
-           Ek = jk(5378),
-           Gk = jk(1413);
- ... (7992 more removed lines; see GitHub link above)
+   7778: EE => {
+     EE.exports = '# Block Names (1592 blocks)\n#\n# Each block name listed below is the ROOT block - use it exactly as shown (no suffix).\n# Some blocks also have meta variants, indicated by codes in brackets.\n#\n# ROOT BLOCK: Use the block name exactly as listed (e.g. "Maple Do … [truncated]
+   }
+ };
+ Object.freeze(modules);
+ for (const EE in modules) Object.freeze(modules[EE]);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/115.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/115.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387)

#### 1. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L4-L518` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/115.js#L4-L5) · [Before (L4-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/115.js#L4-L518)

```diff
-   42346: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => Yk,
-       f: () => rk
-     });
-     const rk = 3,
-       Yk = {
-         recording: !1,
-         clipping: !1,
-         hasClipBuffer: !1,
-         seconds: 0
-       }
-   },
-   42354: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => Qk,
- ... (499 more removed lines; see GitHub link above)
+   7780: EE => {
+     EE.exports = "# Item Names (1572 items)\n\nWood Pickaxe\nStone Pickaxe\nIron Pickaxe\nGold Pickaxe\nDiamond Pickaxe\nMoonstone Pickaxe\nGolem Pickaxe\nWood Axe\nStone Axe\nIron Axe\nGold Axe\nDiamond Axe\nMoonstone Axe\nArtisan Axe\nWood Spade\nStone Spade\nIron Spade\nGold S … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/116.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/116.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6)

#### 1. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4-L104` → after: `L4-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/116.js#L4-L19) · [Before (L4-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/116.js#L4-L104)

```diff
-   7692: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => Tk,
-       f: () => ck,
-       g: () => Ck,
-       h: () => wk,
-       k: () => Ek,
-       l: () => Gk
-     });
-     var rk = jk(1802),
-       Yk = jk(7695);
-     const Qk = "skyblock_hub";
- 
-     function wk() {
-       var kk;
-       const Rk = (0, rk.e)();
- ... (85 more removed lines; see GitHub link above)
+     9618: (EE, mE, XE) => {
+       XE.d(mE, {
+         d: () => JE
+       });
+       var uE = XE(86),
+         OE = XE(1991),
+         pE = XE(2032),
+         lE = XE(2978),
+         UE = XE(1441),
+         DE = XE(2001),
+         qE = XE(1865),
+         CE = XE(1897),
+         IE = XE(1392),
+         cE = XE.n(IE),
+         LE = XE(9613),
+         ME = XE(1412);
```

#### 2. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L106-L108` → after: `L21-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/116.js#L21-L67) · [Before (L106-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/116.js#L106-L108)

```diff
-     function Ak(kk) {
-       return Uk(kk, null, "a leaderboard's rows")
-     }
+       function eE(EE) {
+         let {
+           info: mE,
+           className: XE
+         } = EE;
+         const {
+           statusText: uE,
+           rowText: OE
+         } = (0, LE.e)();
+         return (0, ME.jsxs)("div", {
+           className: cE()("GameApprovalInfoDetails", XE),
+           children: [(0, ME.jsxs)("div", {
+             className: cE()("GameApprovalInfoSummary", mE.overallPassed ? "Passed" : "Failed"),
+             children: [(0, ME.jsx)(CE.d, {
+               name: mE.overallPassed ? "circle-check" : "circle-xmark"
+             }), (0, ME.jsx)("span", {
+ ... (31 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L110-L114` → after: `L69-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L69-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/116.js#L69-L77) · [Before (L110-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/116.js#L110-L114)

```diff
-     function Ck(kk, Rk) {
-       var jk, rk;
-       return null !== Rk && void 0 !== Rk ? Rk : {
-         status: null !== (jk = kk.status) && void 0 !== jk ? jk : "loading",
-         entries: null !== (rk = kk.entries) && void 0 !== rk ? rk : []
+       function JE(EE) {
+         PE.NotificationProvider.showCustomPopup({
+           body: () => (0, ME.jsx)(TE, {
+             ...EE
+           }),
+           middleScreenPopupClassName: "ApprovalInfoPopup",
+           onClose: () => {},
+           unlockPointerKey: "approvalInfoPopup"
+         })
```

#### 4. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L116-L135` → after: `L79-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L79-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/116.js#L79-L171) · [Before (L116-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/116.js#L116-L135)

```diff
-     }
- 
-     function Ek(kk, Rk) {
-       return "number" === typeof kk && Number.isFinite(kk) && kk > 0 ? kk : Rk
-     }
- 
-     function Gk(kk, Rk) {
-       const jk = Ek(kk.size, 1);
-       let rk = Ek(kk.width, Ek(2.5 * jk, 2.5)),
-         Yk = Ek(kk.height, Ek(3.75 * jk, 3.75));
-       Number.isFinite(Qk * Yk / rk) && Number.isFinite(wk * rk / Yk) || (rk = 2.5, Yk = 3.75);
-       const Tk = Yk / rk,
-         ck = Math.max(1, Math.min(Qk, Rk / Tk));
-       return {
-         width: rk,
-         height: Yk,
- ... (4 more removed lines; see GitHub link above)
+ 
+       function TE(EE) {
+         let {
+           schematicId: mE,
+           canOverride: XE,
+           onApprovalChanged: IE
+         } = EE;
+         const {
+           t: cE
+         } = (0, AE.F)(), {
+           userContext: LE
+         } = (0, UE.d)(), PE = (0, lE.c)(), [JE, TE] = (0, uE.useState)(null), [yE, bE] = (0, uE.useState)(null), [HE, hE] = (0, uE.useState)(!1), jE = (0, uE.useCallback)((() => {
+           bE(null), pE.b.getGameApprovalInfo(LE, mE).then((EE => {
+             PE.current && TE(EE)
+           })).catch((EE => {
+             console.error("Failed to get game approval info", EE), PE.current && bE(cE("studio:approvalLoadFailed"))
+ ... (77 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L137` → after: `L173-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L173-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/116.js#L173-L186) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/116.js#L137)

```diff
-     }
+     },
+     7961: (EE, mE, XE) => {
+       XE.d(mE, {
+         c: () => cE
+       });
+       var uE = XE(1392),
+         OE = XE.n(uE),
+         pE = XE(1897),
+         lE = XE(2001),
+         UE = XE(5207),
+         DE = XE(848),
+         qE = XE(5154),
+         CE = XE(6553),
+         IE = XE(1412);
```

#### 6. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L139-L291` → after: `L188-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L188-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/116.js#L188-L214) · [Before (L139-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/116.js#L139-L291)

```diff
-     function Lk(kk, Rk, jk, wk, Uk, Ak) {
-       kk.setTransform(1, 0, 0, 1, 0, 0), kk.fillStyle = Yk.B.defaultNameTagBackground, kk.fillRect(0, 0, Rk, jk), kk.scale(Rk / wk.layoutWidth, jk / wk.layoutHeight), kk.translate((wk.layoutWidth - Qk) / 2, 0),
-         function(kk, Rk, jk, Qk) {
-           var wk, Uk, Ak, Ck;
-           const {
-             top: Ek,
-             around: Gk,
-             showPlayerText: Lk,
-             localPlayerDbId: Bk
-           } = jk, {
-             whiteUiText: Ik,
-             grayUiText: dk,
-             yellowUiText: lk
-           } = Yk.B;
-           kk.textBaseline = "middle";
-           const Sk = function(Rk, jk, rk, Yk, Qk, wk) {
- ... (137 more removed lines; see GitHub link above)
+       function cE(EE) {
+         let {
+           game: mE
+         } = EE;
+         const XE = (0, DE.is99NightsCrazyGamesBundle)() ? "large" : "small",
+           uE = (0, qE.e)(mE, XE),
+           cE = (0, UE.g)(uE),
+           LE = void 0 !== cE.blurhash;
+         return (0, IE.jsxs)("div", {
+           className: "SchematicImageContainer",
+           children: [cE.isLoading && !LE && (0, IE.jsx)(lE.b, {
+             loaderType: "Secondary"
+           }), !cE.failed && (null !== cE.src || LE) && (0, IE.jsx)("div", {
+             className: OE()("SchematicImage", CE.k, {
+               SchematicImageFadeIn: cE.fadeIn && !LE
+             }),
+ ... (11 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L293-L315` → after: `L216-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L216-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/116.js#L216-L244) · [Before (L293-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/116.js#L293-L315)

```diff
-       return Rk[Rk.length - 1] += rk, Rk
-     }
-     var Uk = jk(41429);
- 
-     function Ak(kk, Rk, jk) {
-       const rk = "object" === typeof kk && null !== kk ? kk : {},
-         Yk = function(kk, Rk, jk) {
-           if (!Array.isArray(kk) || 0 === kk.length) return [];
-           const rk = [{
-             width: 0,
-             height: 0,
-             y: 0,
-             items: []
-           }];
-           for (const Qk of (0, Uk.j)(kk, Uk.d.DEFAULT_FONT_SIZE, jk)) {
-             if ("text" !== Qk.kind) {
- ... (7 more removed lines; see GitHub link above)
+     },
+     9613: (EE, mE, XE) => {
+       XE.d(mE, {
+         d: () => UE,
+         e: () => lE
+       });
+       var uE = XE(460),
+         OE = XE(1530);
+       const pE = {
+         manuallyApproved: "studio:approvalStatusManuallyApproved",
+         manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
+         manuallyDenied: "studio:approvalStatusManuallyDenied",
+         autoApproved: "studio:approvalStatusAutoApproved",
+         notApproved: "studio:approvalStatusNotApproved",
+         notIndexed: "studio:approvalStatusNotIndexed"
+       };
+ ... (13 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L317-L335` → after: `L246-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L246-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/116.js#L246-L253) · [Before (L317-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/116.js#L317-L335)

```diff
-               continue
-             }
-             if (0 === Qk.text.length) continue;
-             const kk = rk[rk.length - 1].items.reduce(((kk, Rk) => kk + ("text" === Rk.content.kind ? ck(Rk.content.text) : Rk.chars)), 0);
-             yk(Qk.text, kk).forEach(((kk, Rk) => {
-               Rk > 0 && rk.push({
-                 width: 0,
-                 height: 0,
-                 y: 0,
-                 items: []
-               }), kk.length > 0 && rk[rk.length - 1].items.push({
-                 content: {
-                   ...Qk,
-                   text: kk
-                 },
-                 chars: kk.length,
- ... (3 more removed lines; see GitHub link above)
+             switch (XE.kind) {
+               case "ownerAccountAge": {
+                 const mE = XE.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
+                 return {
+                   label: EE("studio:approvalAccountAgeLabel"),
+                   value: lE(EE(mE, {
+                     age: pE(mE, XE.accountAgeMs)
+                   }), XE.minAccountAgeDays)
```

#### 9. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L381-L481` → after: `L256-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L256-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/116.js#L256-L287) · [Before (L381-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/116.js#L381-L481)

```diff
-           }(0, Uk.k)(rk, kk)
-         }
-       }
-     }
-     var Ck = jk(41444),
-       Ek = jk(446);
- 
-     function Gk(kk) {
-       const Rk = /(\d*\.?\d+)px/.exec(kk);
-       return Rk ? Number(Rk[1]) : null
-     }
- 
-     function Lk(kk) {
-       return kk.split(/[\s,]+/).pop()
-     }
-     let Dk = !1;
- ... (85 more removed lines; see GitHub link above)
+               case "sinceUnbannedOrUnmuted":
+                 return {
+                   label: EE("studio:approvalSinceUnbannedLabel"), value: lE(pE("studio:approvalSinceUnbannedLabel", XE.sinceMs), XE.minDays)
+                 };
+               case "reportHold": {
+                 const {
+                   detail: mE
+                 } = XE;
+                 if (null === mE) return {
+                   label: EE("studio:approvalUnderInvestigation"),
+                   value: null
+                 };
+                 const uE = mE.weightedReporters.toFixed(1),
+                   OE = mE.threshold.toFixed(1),
+                   lE = EE("studio:approvalReportHoldLabel", {
+                     hours: mE.windowHours
+ ... (16 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L523-L570` → after: `L293-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L293-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/116.js#L293-L364) · [Before (L523-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/116.js#L523-L570)

```diff
-       },
-       Bk = 256,
-       Ik = 1024,
-       dk = {
-         width: 1,
-         height: 7 / 8
-       };
-     var lk = jk(7695);
-     const Sk = {
-       leaderboard: ""
-     };
-     var qk = jk(41522),
-       nk = jk(41415);
-     const Kk = 2048,
-       ak = 256,
-       pk = 10,
- ... (32 more removed lines; see GitHub link above)
+       }
+ 
+       function UE(EE) {
+         return null === EE.manualOverride && EE.rows.some((EE => "reportHold" === EE.kind && !EE.passed))
+       }
+     },
+     8082: (EE, mE, XE) => {
+       XE.d(mE, {
+         e: () => AE
+       });
+       var uE = XE(86),
+         OE = XE(1392),
+         pE = XE.n(OE),
+         lE = XE(8038),
+         UE = XE(2001),
+         DE = XE(1530),
+ ... (56 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L572-L592` → after: `L366-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L366-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/116.js#L366-L376) · [Before (L572-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/116.js#L572-L592)

```diff
-       }), vk(nk.d.MultilineText, {
-         box: {
-           content: ["Ag"]
-         },
-         shown: null
-       }), ...rk.c.map(((kk, Rk) => vk(nk.d.Board, {
-         shared: {
-           text: "Ag",
-           textSize: Rk
-         },
-         w: 0,
-         h: 0
-       })))];
- 
-     function Vk(kk) {
-       qk.k.load().then((() => {
- ... (5 more removed lines; see GitHub link above)
+         const {
+           getRootProps: SE,
+           getInputProps: iE,
+           isDragActive: sE,
+           open: RE
+         } = (0, lE.d)({
+           onDrop: QE,
+           noClick: !0,
+           noKeyboard: !0,
+           useFsAccessApi: !1,
+           disabled: AE
```

#### 12. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L594-L616` → after: `L378-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L378-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/116.js#L378-L487) · [Before (L594-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/116.js#L594-L616)

```diff
-         var jk;
-         Rk && (jk = Rk.canvas, ik.map((kk => Wk(kk, jk))))
-       }))
-     }
-     let sk = qk.z;
- 
-     function uk() {
-       Xk.clear(), xk.clear()
-     }
- 
-     function Pk(kk, Rk) {
-       const jk = kk.get(Rk);
-       return void 0 !== jk && (kk.delete(Rk), kk.set(Rk, jk)), jk
-     }
- 
-     function mk(kk, Rk, jk) {
- ... (7 more removed lines; see GitHub link above)
+         return (0, eE.jsxs)("div", {
+           className: "CustomTexturePackContainer",
+           children: [(0, eE.jsxs)("div", {
+             className: "CustomTextureWarning",
+             children: [JE("settingsMenu:customTextureWarning"), ".", (0, eE.jsx)("br", {}), JE("settingsMenu:viewDocumentation"), ":", " ", (0, eE.jsx)("a", {
+               href: "https://github.com/Bloxdy/texturePacks",
+               target: "_blank",
+               rel: "noreferrer",
+               children: "github.com/Bloxdy/texturePacks"
+             })]
+           }), bE && (0, eE.jsxs)("div", {
+             className: "CustomTextureError",
+             children: [JE("general:error"), ": ", bE]
+           }), hE && (0, eE.jsx)("div", {
+             className: "CustomTextureError",
+             children: hE
+ ... (94 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L618` → after: `L489-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L489-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/116.js#L489-L508) · [Before (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/116.js#L618)

```diff
-       if (kk === nk.d.MultilineText) {
+     },
+     8077: (EE, mE, XE) => {
+       XE.d(mE, {
+         e: () => eE,
+         f: () => AE
+       });
+       var uE = XE(6188),
+         OE = XE(3007),
+         pE = XE(86),
+         lE = XE(1392),
+         UE = XE.n(lE),
+         DE = XE(1607),
+         qE = XE(2001),
+         CE = XE(6181),
+         IE = XE(1850),
+         cE = XE(8082),
+ ... (4 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L620-L631` → after: `L510-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L510-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/116.js#L510-L534) · [Before (L620-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/116.js#L620-L631)

```diff
-         const kk = JSON.parse(Rk),
-           rk = JSON.stringify(null !== (Yk = kk.box) && void 0 !== Yk ? Yk : null),
-           Qk = "number" === typeof kk.shown ? kk.shown : null;
-         let wk = Pk(xk, rk);
-         void 0 === wk && (wk = Ak(kk.box, jk, Zk), mk(xk, rk, wk));
-         const Tk = null === Qk ? null : Math.min(Math.max(0, Math.floor(Qk)), wk.chars),
-           ck = wk;
-         return {
-           width: ck.width,
-           height: ck.height,
-           draw: kk => {
-             ck.draw(kk, Tk)
+         const [, mE] = (0, pE.useReducer)((EE => EE + 1), 0);
+ 
+         function XE(EE) {
+           CE.c.setFromJson(EE, "player");
+           const XE = CE.c.saveTexturePack(),
+             uE = CE.c.toJson();
+           XE.then((EE => {
+             EE && (0, LE.e)(uE)
+           })), mE()
+         }
+         async function lE(EE) {
+           if (CE.c.getId() !== EE.metaData.id) {
+             if (CE.c.getId() === OE.q.CUSTOM && CE.c.getFromFolderName()) {
+               const EE = IE.NotificationProvider.showPromptPopup({
+                 title: "settingsMenu:loseChangesTitle",
+                 subtitle: "settingsMenu:loseChangesSubtitle",
+ ... (9 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L635-L664` → after: `L559-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L559-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/116.js#L559-L687) · [Before (L635-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/116.js#L635-L664)

```diff
-       if (kk === nk.d.Board) return function(kk, Rk) {
-         var jk;
-         if (!Rk.canSeePlayerWrittenText) return null;
-         const {
-           shared: Yk,
-           w: Qk = 0,
-           h: wk = 0
-         } = kk, Tk = !Qk;
-         let ck;
-         if (Tk) {
-           var yk, Uk;
-           ck = null !== (yk = null === Yk || void 0 === Yk || null === (Uk = Yk.text) || void 0 === Uk ? void 0 : Uk.toString()) && void 0 !== yk ? yk : ""
-         } else {
-           if ("string" !== typeof(null === Yk || void 0 === Yk ? void 0 : Yk.text)) return null;
-           ck = Yk.text
-         }
- ... (14 more removed lines; see GitHub link above)
+ 
+       function AE(EE) {
+         let {
+           id: mE,
+           isSelected: XE,
+           setSelected: lE,
+           disabled: CE = !1
+         } = EE;
+         const [IE, cE] = (0, pE.useState)(!0), [LE, eE] = (0, pE.useState)(""), [AE, PE] = (0, pE.useState)(""), [oE, JE] = (0, pE.useState)(""), TE = (0, pE.useRef)({});
+         return (0, pE.useEffect)((() => {
+           (0, uE.k)(mE).then((EE => {
+             var mE;
+             EE && (TE.current = EE, cE(!1), eE(TE.current.metaData.name), PE(TE.current.metaData.author), JE(null !== (mE = TE.current.metaData.previewImage) && void 0 !== mE ? mE : ""))
+           })).catch((EE => {
+             console.warn(`Failed to fetch texture pack ${mE}`, EE)
+           }))
+ ... (113 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L667-L668` → after: `L690-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L690-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/116.js#L690-L734) · [Before (L667-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/116.js#L667-L668)

```diff
-       }(JSON.parse(Rk), Zk);
-       if (kk === nk.d.Leaderboard) return function(kk, Rk, jk) {
+         load(EE, mE, XE) {
+           EE !== this.userContext && (this.userContext = EE, this.states = new Map, this.fetching.clear(), this.generations.clear());
+           const uE = this.states.get(mE);
+           if (this.fetching.has(mE) || "loaded" === (null === uE || void 0 === uE ? void 0 : uE.kind) && !XE) return;
+           this.fetching.add(mE), "loaded" !== (null === uE || void 0 === uE ? void 0 : uE.kind) && this.set(mE, UE);
+           const pE = mE === DE ? {} : {
+               dbId: mE
+             },
+             lE = this.generations.get(mE),
+             qE = XE => {
+               var uE;
+               EE === this.userContext && (this.fetching.delete(mE), lE === this.generations.get(mE) && ("loaded" !== XE.kind && "loaded" === (null === (uE = this.states.get(mE)) || void 0 === uE ? void 0 : uE.kind) || this.set(mE, XE)))
+             };
+           OE.b.makeSocialApiRequest("/social/creator-monetisation/status", EE, pE, {
+             retries: 2
+           }).then((EE => {
+ ... (29 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L670-L704` → after: `L736-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L736-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/116.js#L736-L748) · [Before (L670-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/116.js#L670-L704)

```diff
-         const Yk = (0, lk.n)(kk.opts, Sk),
-           Qk = (0, lk.f)(Yk, jk),
-           wk = {
-             top: (0, lk.j)(Yk, (0, lk.q)(kk.top)),
-             around: null !== (rk = kk.around) && void 0 !== rk ? rk : null,
-             showPlayerText: Rk.canSeePlayerWrittenText,
-             localPlayerDbId: Rk.localPlayerDbId
-           };
-         return {
-           width: Qk.pixelWidth,
-           height: Qk.pixelHeight,
-           draw: kk => {
-             const {
-               a: Rk,
-               d: jk
-             } = kk.getTransform();
- ... (19 more removed lines; see GitHub link above)
+         let {
+           refresh: XE = !1
+         } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const {
+           userContext: OE,
+           isUserContextUpdating: CE
+         } = (0, lE.d)(), IE = null !== EE && void 0 !== EE ? EE : DE, cE = (0, pE.e)(qE);
+         return (0, uE.useEffect)((() => {
+           CE || qE.load(OE, IE, XE)
+         }), [OE, CE, IE, XE]), null !== (mE = cE.get(IE)) && void 0 !== mE ? mE : UE
+       }
+ 
+       function IE(EE, mE) {
```

#### 18. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L706-L748` → after: `L750-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L750-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/116.js#L750-L787) · [Before (L706-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/116.js#L706-L748)

```diff
-         yk !== tk && (tk = yk, uk());
-         const [Uk] = kk, Ak = Hk.decode(kk.subarray(1));
-         Uk !== nk.d.Board && Uk !== nk.d.Leaderboard || (Zk.boardDrawn(Ak, Uk === nk.d.Leaderboard), Zk.canSeePlayerWrittenText && Zk.glyphsShown(Ak));
-         const Ck = Uk === nk.d.Leaderboard && (0, Qk.s)("boards") ? performance.now() : null;
-         let Ek;
-         ck.save();
-         try {
-           Ek = hk(Uk, Ak, ck)
-         } finally {
-           ck.restore()
-         }
-         if (null === Ek || !(Ek.width > 0 && Ek.height > 0)) return [0, 0];
-         const Gk = Math.min(1, Kk / Ek.width, Kk / Ek.height),
-           Lk = kk => rk ? function(kk) {
-             const Rk = 2 ** Math.ceil(Math.log2(kk));
-             return Math.min(ek, Rk - kk > kk - Rk / 2 ? Rk / 2 : Rk)
- ... (27 more removed lines; see GitHub link above)
+         return mE || !EE ? mE : "loaded" === XE.kind ? null !== XE.status.tab : null
+       }
+       const cE = new class {
+         constructor() {
+           this.prefetched = null
+         }
+         prefetch(EE) {
+           const mE = {
+             userContext: EE,
+             response: this.fetch(EE)
+           };
+           this.prefetched = mE;
+           const XE = () => {
+             this.prefetched === mE && (this.prefetched = null)
+           };
+           return mE.response.then((EE => {
+ ... (22 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L750-L805` → after: `L789-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L789-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/116.js#L789-L794) · [Before (L750-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/116.js#L750-L805)

```diff
-     }
-   },
-   41517: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       B: () => Uk,
-       D: () => Ak,
-       G: () => Ik,
-       I: () => bk,
-       J: () => Bk,
-       K: () => lk,
-       c: () => Yk,
-       f: () => Gk,
-       j: () => wk,
-       m: () => Lk,
-       p: () => dk,
-       s: () => Ck,
- ... (40 more removed lines; see GitHub link above)
+       async function ME(EE, mE) {
+         return await OE.b.makeSocialApiRequest("/social/creator-monetisation/accept", EE, {
+           agreementVersion: mE
+         }, {
+           retries: 1
+         })
```

#### 20. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L807-L817` → after: `L796-L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L796-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/116.js#L796-L810) · [Before (L807-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/116.js#L807-L817)

```diff
-     }
- 
-     function Ak(kk, Rk, jk) {
-       const rk = Uk(kk, Rk),
-         {
-           numLines: Qk,
-           charsPerLine: wk
-         } = Yk[jk];
-       return {
-         numLines: Math.max(1, Math.floor(Qk / Tk * rk.height)),
-         charsPerLine: Math.max(1, Math.floor(wk * rk.width))
+     },
+     9587: (EE, mE, XE) => {
+       XE.d(mE, {
+         d: () => IE,
+         g: () => lE,
+         k: () => UE
+       });
+       XE(9584);
+       var uE = XE(86),
+         OE = XE(7804),
+         pE = XE(1412);
+       const lE = /\[([^\][\n]{1,200})\]\(([^)\s]{1,500})\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*\s][^*]*)\*|`([^`]+)`/g;
+ 
+       function UE(EE, mE) {
+         return EE === mE ? EE : `${EE} (${mE})`
```

#### 21. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L819-L866` → after: `L812-L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L812-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/116.js#L812-L827) · [Before (L819-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/116.js#L819-L866)

```diff
-     }
- 
-     function Ck(kk, Rk, jk, rk) {
-       const {
-         numLines: Yk,
-         charsPerLine: Qk
-       } = Ak(jk, rk, Rk);
-       return qk(kk, Yk, Qk, !1)
-     }
-     const Ek = Math.max(...Yk.map(((kk, Rk) => {
-         const {
-           numLines: jk,
-           charsPerLine: rk
-         } = Ak(yk, yk, Rk);
-         return jk * (3 * rk + 1)
-       }))),
- ... (32 more removed lines; see GitHub link above)
+ 
+       function DE(EE) {
+         const mE = [];
+         let XE = 0;
+         for (const uE of EE.matchAll(lE)) {
+           uE.index > XE && mE.push(EE.slice(XE, uE.index));
+           const [, OE, lE, DE, qE, CE, IE] = uE;
+           void 0 !== OE ? mE.push(UE(OE, lE)) : void 0 !== DE || void 0 !== qE ? mE.push((0, pE.jsx)("strong", {
+             children: null !== DE && void 0 !== DE ? DE : qE
+           }, uE.index)) : void 0 !== CE ? mE.push((0, pE.jsx)("em", {
+             children: CE
+           }, uE.index)) : mE.push((0, pE.jsx)("code", {
+             children: IE
+           }, uE.index)), XE = uE.index + uE[0].length
+         }
+         return XE < EE.length && mE.push(EE.slice(XE)), mE
```

#### 22. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L868-L891` → after: `L829-L32672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L829-L32672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/116.js#L829-L32672) · [Before (L868-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/116.js#L868-L891)

```diff
-     };
- 
-     function Sk(kk, Rk) {
-       const {
-         numLines: jk,
-         charsPerLine: rk
-       } = lk[Rk];
-       return qk(kk, jk, rk, !1)
-     }
- 
-     function qk(kk, Rk, jk, rk, Yk) {
-       (Yk || rk) && (kk = kk.slice(0, null !== Yk && void 0 !== Yk ? Yk : Rk * jk));
-       const Qk = kk.split("\n");
-       if (Qk.length > Rk && Qk.splice(Rk, Qk.length - Rk), !rk)
-         for (let wk = 0; wk < Qk.length; wk++) {
-           const kk = Qk[wk];
- ... (8 more removed lines; see GitHub link above)
+ 
+       function qE(EE, mE) {
+         let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+         const uE = EE.map(((EE, mE) => (0, pE.jsxs)("li", {
+           children: [DE(EE.text), EE.children.length > 0 && qE(EE.children, !1)]
+         }, mE)));
+         return mE ? (0, pE.jsx)("ol", {
+           start: XE,
+           children: uE
+         }) : (0, pE.jsx)("ul", {
+           children: uE
+         })
+       }
+ 
+       function CE(EE, mE) {
+         switch (EE.kind) {
+ ... (31828 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/117.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/117.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41)

#### 1. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/117.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/117.js#L4)

```diff
-   7706: (kk, Rk, jk) => {
+   7807: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/117.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/117.js#L6)

```diff
-       reportCarriedGlLossWait: () => Yk
+       default: () => uE
```

#### 3. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L8-L16` → after: `L8-L4680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L8-L4680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/117.js#L8-L4680) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/117.js#L8-L16)

```diff
-     var rk = jk(6890);
- 
-     function Yk(kk) {
-       try {
-         (0, rk.d)(kk.message, kk.code, void 0, {}, {})
-       } catch (Rk) {
-         console.warn("Couldn't report the last page's WebGL context wait", Rk)
-       }
-     }
+     const uE = String.raw`export interface GameApi {
+ 		/** The ID of the player running the code.
+ 		 *
+ 		 * Lobby code usually has nobody running it, so this is null.
+ 		 */
+ 		myId: string | null
+ 		/** The position of the code block or press to code board */
+ 		thisPos: [number, number, number]
+ 		/** The owner of the current custom lobby */
+ 		lobbyOwnerId: string | null
+ 		/**
+  * Get position of a player / entity.
+  * @param entityId
+  */
+ getPosition(entityId: EntityId): Pos
+ /**
+ ... (4657 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/118.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/118.js` (69 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29)

#### 1. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L4-L146` → after: `L4-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L4-L19) · [Before (L4-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L4-L146)

```diff
-   7722: kk => {
-     function Rk(kk) {
-       return kk instanceof Map ? kk.clear = kk.delete = kk.set = function() {
-         throw new Error("map is read-only")
-       } : kk instanceof Set && (kk.add = kk.clear = kk.delete = function() {
-         throw new Error("set is read-only")
-       }), Object.freeze(kk), Object.getOwnPropertyNames(kk).forEach((jk => {
-         const rk = kk[jk],
-           Yk = typeof rk;
-         "object" !== Yk && "function" !== Yk || Object.isFrozen(rk) || Rk(rk)
-       })), kk
-     }
-     class jk {
-       constructor(kk) {
-         void 0 === kk.data && (kk.data = {}), this.data = kk.data, this.isMatchIgnored = !1
-       }
- ... (127 more removed lines; see GitHub link above)
+   7895: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => AE,
+       g: () => PE
+     });
+     var uE = XE(1392),
+       OE = XE.n(uE),
+       pE = XE(86),
+       lE = XE(1530),
+       UE = XE(7900),
+       DE = XE(2599),
+       qE = XE(4247),
+       CE = XE(7904),
+       IE = XE(1412);
+     const cE = new WeakMap;
+     let LE = 0;
```

#### 2. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L149` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L22-L23) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L149)

```diff
-       return Gk("(?=", kk, ")")
+       let mE = cE.get(EE);
+       return void 0 === mE && (mE = LE++, cE.set(EE, mE)), mE
```

#### 3. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L153` → after: `L27-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L27-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L27-L40) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L153)

```diff
-       return Gk("(?:", kk, ")*")
+       let {
+         piece: mE
+       } = EE;
+       return "space" === mE.kind ? (0, IE.jsx)(IE.Fragment, {
+         children: mE.text
+       }) : (0, IE.jsx)("span", {
+         className: "DialogueWord",
+         style: {
+           "--word-delay": `${mE.delayMs}ms`
+         },
+         children: (0, IE.jsx)(UE.c, {
+           text: "icon" === mE.kind ? `[[${mE.icon}]]` : mE.text
+         })
+       })
```

#### 4. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L157-L171` → after: `L44-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L44-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L44-L66) · [Before (L157-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L157-L171)

```diff
-       return Gk("(?:", kk, ")?")
-     }
- 
-     function Gk() {
-       for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
-       return Rk.map((kk => Uk(kk))).join("")
-     }
- 
-     function Lk() {
-       for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
-       const rk = function(kk) {
-         const Rk = kk[kk.length - 1];
-         return "object" === typeof Rk && Rk.constructor === Object ? (kk.splice(kk.length - 1, 1), Rk) : {}
-       }(Rk);
-       return "(" + (rk.capture ? "" : "?:") + Rk.map((kk => Uk(kk))).join("|") + ")"
+       let {
+         display: mE
+       } = EE;
+       const {
+         selectedLanguage: XE
+       } = (0, lE.F)(), uE = (0, pE.useMemo)((() => (0, CE.d)((0, CE.f)(mE).plan.pieces)), [mE, XE.code]);
+       return (0, IE.jsxs)("div", {
+         className: OE()("Dialogue", {
+           DialogueAnimateIn: !1 !== mE.animateIn
+         }),
+         children: [mE.speakerName && (0, IE.jsx)(DE.c, {
+           text: mE.speakerName,
+           className: "DialogueSpeaker"
+         }), (0, IE.jsx)("p", {
+           className: "DialogueLine",
+           children: uE.map(((EE, mE) => 1 === EE.length && "space" === EE[0].kind ? EE[0].text : (0, IE.jsx)("span", {
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L175` → after: `L92-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L92-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L92-L116) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L175)

```diff
-       return new RegExp(kk.toString() + "|").exec("").length - 1
+       let {
+         text: mE
+       } = EE;
+       const XE = [];
+       let UE = "";
+       return (0, OE.Jc)(mE).forEach(((EE, mE) => {
+         if ("string" === typeof EE || !(0, pE.f)(EE.icon)) return void(UE += "string" === typeof EE ? EE : EE.icon);
+         const OE = Math.max(0, UE.trimEnd().search(/\S{1,12}$/));
+         XE.push((0, lE.jsxs)(uE.Fragment, {
+           children: [UE.slice(0, OE), (0, lE.jsxs)("span", {
+             className: "InlineIconTextGlue",
+             children: [UE.slice(OE), (0, lE.jsx)("span", {
+               className: "InlineIconTextIcon",
+               role: "img",
+               "aria-label": EE.icon,
+               children: (0, lE.jsx)(pE.e, {
+ ... (9 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L177-L179` → after: `L118-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L118-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L118-L129) · [Before (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L177-L179)

```diff
-     const bk = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;
- 
-     function Bk(kk, Rk) {
+   },
+   7816: (EE, mE, XE) => {
+     XE.d(mE, {
+       h: () => oE,
+       e: () => PE
+     });
+     var uE = XE(86),
+       OE = XE(1979),
+       pE = XE(2599),
+       lE = XE(7819),
+       UE = XE(1412);
+     const DE = (0, uE.memo)((function(EE) {
```

#### 7. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L181-L192` → after: `L131-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L131-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L131-L154) · [Before (L181-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L181-L192)

```diff
-         joinWith: jk
-       } = Rk, rk = 0;
-       return kk.map((kk => {
-         rk += 1;
-         const Rk = rk;
-         let jk = Uk(kk),
-           Yk = "";
-         for (; jk.length > 0;) {
-           const kk = bk.exec(jk);
-           if (!kk) {
-             Yk += jk;
-             break
+         initialParameters: mE
+       } = EE;
+       const XE = (0, uE.useRef)(null),
+         OE = (0, uE.useRef)(null),
+         DE = (0, uE.useRef)(0),
+         qE = (0, uE.useRef)(null),
+         CE = mE.description,
+         IE = mE.ku,
+         {
+           scale: cE,
+           rotation: LE
+         } = null !== mE && void 0 !== mE ? mE : {},
+         ME = (0, lE.h)();
+       return (0, uE.useEffect)((() => {
+         const EE = ME.onFrame((() => {
+           const EE = ME.getState();
+ ... (8 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L194` → after: `L156-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L156-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L156-L158) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L194)

```diff
-           Yk += jk.substring(0, kk.index), jk = jk.substring(kk.index + kk[0].length), "\\" === kk[0][0] && kk[1] ? Yk += "\\" + String(Number(kk[1]) + Rk) : (Yk += kk[0], "(" === kk[0] && rk++)
+         }));
+         return () => {
+           clearTimeout(qE.current), EE()
```

#### 9. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L196-L298` → after: `L160-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L160-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L160-L169) · [Before (L196-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L196-L298)

```diff
-         return Yk
-       })).map((kk => `(${kk})`)).join(jk)
-     }
-     const Ik = "[a-zA-Z]\\w*",
-       dk = "[a-zA-Z_]\\w*",
-       lk = "\\b\\d+(\\.\\d+)?",
-       Sk = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
-       qk = "\\b(0b[01]+)",
-       nk = {
-         HA: "\\\\[\\s\\S]",
-         relevance: 0
-       },
-       Kk = {
-         scope: "string",
-         HA: "'",
-         end: "'",
- ... (87 more removed lines; see GitHub link above)
+       }), [ME]), (0, UE.jsx)(UE.Fragment, {
+         children: (0, UE.jsxs)("div", {
+           className: "QTEProgressBarWrapper",
+           style: {
+             ...null !== cE && {
+               "--scale": cE
+             },
+             ...null !== LE && {
+               "--rotation": `${LE}deg`
+             }
```

#### 10. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L300-L301` → after: `L171-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L171-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L171-L224) · [Before (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L300-L301)

```diff
-           "on:end": (kk, Rk) => {
-             Rk.data._beginMatch !== kk[1] && Rk.ignoreMatch()
+           children: [(0, UE.jsx)("progress", {
+             id: "catch",
+             max: 100,
+             className: "QTEProgressBar",
+             ref: XE
+           }), (0, UE.jsx)("span", {
+             className: "QTEProgressBarInteractionIndicator",
+             ref: OE,
+             children: (0, UE.jsx)(pE.c, {
+               text: [{
+                 icon: IE
+               }]
+             })
+           }), (0, UE.jsx)("div", {
+             className: "QTEProgressBarDescription",
+             children: (0, UE.jsx)(pE.c, {
+ ... (38 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L304-L326` → after: `L282-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L282-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L282-L306) · [Before (L304-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L304-L326)

```diff
-       },
-       HASH_COMMENT_MODE: Hk,
-       IDENT_RE: Ik,
-       MATCH_NOTHING_RE: /\b\B/,
-       METHOD_GUARD: vk,
-       NUMBER_MODE: Zk,
-       NUMBER_RE: lk,
-       PHRASAL_WORDS_MODE: {
-         HA: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
-       },
-       QUOTE_STRING_MODE: ak,
-       REGEXP_MODE: xk,
-       RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
-       SHEBANG: function() {
-         let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         const Rk = /^#![ ]*\//;
- ... (7 more removed lines; see GitHub link above)
+       })),
+       LE = (0, uE.memo)((function(EE) {
+         let {
+           initialParameters: mE
+         } = EE;
+         const XE = (0, uE.useRef)(null),
+           OE = (0, uE.useRef)(null),
+           DE = (0, uE.useRef)(null),
+           qE = (0, uE.useRef)(!1),
+           CE = mE.description,
+           IE = null === mE || void 0 === mE ? void 0 : mE.icon,
+           cE = (0, lE.h)();
+         return (0, uE.useEffect)((() => {
+           const EE = cE.onFrame((() => {
+             const EE = cE.getState();
+             if (!EE.isActive) return;
+ ... (9 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L328-L337` → after: `L308-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L308-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L308-L502) · [Before (L328-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L328-L337)

```diff
-         }, kk)
-       },
-       TITLE_MODE: Jk,
-       UNDERSCORE_IDENT_RE: dk,
-       UNDERSCORE_TITLE_MODE: Nk
-     });
- 
-     function ik(kk, Rk) {
-       "." === kk.input[kk.index - 1] && Rk.ignoreMatch()
-     }
+         }), [cE]), (0, UE.jsxs)("div", {
+           className: "QTEGravityBar",
+           children: [(0, UE.jsx)("div", {
+             className: "QTEGravityBarDescription",
+             children: (0, UE.jsx)(pE.c, {
+               text: CE
+             })
+           }), (0, UE.jsx)("progress", {
+             max: 100,
+             className: "QTEGravityBarProgress",
+             ref: DE
+           }), (0, UE.jsxs)("div", {
+             className: "QTEGravityBarTrack",
+             children: [(0, UE.jsx)("div", {
+               className: "QTEGravityBarCatchZone",
+               ref: XE
+ ... (179 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L339-L340` → after: `L504-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L504-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L504-L531) · [Before (L339-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L339-L340)

```diff
-     function Vk(kk, Rk) {
-       void 0 !== kk.className && (kk.scope = kk.className, delete kk.className)
+     function PE(EE) {
+       let {
+         qte: mE
+       } = EE;
+       switch (mE.type) {
+         case "progressBar":
+           return (0, UE.jsx)(DE, {
+             initialParameters: mE.parameters
+           });
+         case "timedClick":
+           return (0, UE.jsx)(cE, {
+             initialParameters: mE.parameters
+           });
+         case "gravityBar":
+           return (0, UE.jsx)(LE, {
+             initialParameters: mE.parameters
+ ... (12 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L343-L344` → after: `L565-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L565-L566) · [Before (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L343-L344)

```diff
-     function sk(kk, Rk) {
-       Rk && kk.beginKeywords && (kk.HA = "\\b(" + kk.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", kk.__beforeBegin = ik, kk.keywords = kk.keywords || kk.beginKeywords, delete kk.beginKeywords, void 0 === kk.relevance && (kk.relevance = 0))
+     function DE() {
+       return (0, uE.useContext)(UE)
```

#### 15. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L347-L348` → after: `L595-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L595-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L595-L598) · [Before (L347-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L347-L348)

```diff
-     function uk(kk, Rk) {
-       Array.isArray(kk.illegal) && (kk.illegal = Lk(...kk.illegal))
+     function HE(EE) {
+       let mE = 2166136261;
+       for (let XE = 0; XE < EE.length; XE++) mE ^= EE.charCodeAt(XE), mE = Math.imul(mE, 16777619);
+       return (mE >>> 0) / 4294967295 * 2 - 1
```

#### 16. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L351-L354` → after: `L601-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L601-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L601-L611) · [Before (L351-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L351-L354)

```diff
-     function Pk(kk, Rk) {
-       if (kk.match) {
-         if (kk.HA || kk.end) throw new Error("begin & end are not supported with match");
-         kk.HA = kk.match, delete kk.match
+     function hE(EE) {
+       var mE;
+       if (TE.test(EE)) return 1;
+       const XE = EE.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
+         uE = XE.replace(/[^0-9]/g, "");
+       if (uE.length > 0 && !/\p{L}/u.test(XE)) return Math.min(uE.length, 4);
+       const OE = null !== (mE = XE.match(bE)) && void 0 !== mE ? mE : [];
+       if (0 === OE.length) {
+         var pE, lE;
+         const EE = null !== (pE = null === (lE = XE.match(/\p{L}/gu)) || void 0 === lE ? void 0 : lE.length) && void 0 !== pE ? pE : 0;
+         return 0 === EE ? 0 : Math.min(Math.max(1, Math.round(EE / 2.5)), LE)
```

#### 17. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L358-L359` → after: `L618-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L618-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L618-L619) · [Before (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L358-L359)

```diff
-     function mk(kk, Rk) {
-       void 0 === kk.relevance && (kk.relevance = 1)
+     function jE(EE) {
+       return EE.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
```

#### 18. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L383-L388` → after: `L622-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L622-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L622-L624) · [Before (L383-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L383-L388)

```diff
-       function Yk(kk, jk) {
-         Rk && (jk = jk.map((kk => kk.toLowerCase()))), jk.forEach((function(Rk) {
-           const jk = Rk.split("|");
-           rk[jk[0]] = [kk, Wk(jk[0], jk[1])]
-         }))
-       }
+     function zE(EE) {
+       const mE = EE.replace(/[^\p{L}]/gu, "");
+       return mE.length >= 2 && mE === mE.toUpperCase() && mE !== mE.toLowerCase()
```

#### 19. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L392-L394` → after: `L628-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L628-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L628-L720) · [Before (L392-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L392-L394)

```diff
-       return Rk ? Number(Rk) : function(kk) {
-         return gk.includes(kk.toLowerCase())
-       }(kk) ? 0 : 1
+       var XE;
+       const LE = mE && (0, uE.k)(mE),
+         ME = null !== (XE = null === LE || void 0 === LE ? void 0 : LE.syllableMs) && void 0 !== XE ? XE : uE.c,
+         JE = function(EE) {
+           const mE = [];
+           for (const uE of (0, OE.Jc)(EE))
+             if ("string" === typeof uE)
+               for (const EE of uE.split(/(\s+)/)) {
+                 if ("" === EE) continue;
+                 if (/^\s+$/.test(EE)) {
+                   mE.push({
+                     kind: "space",
+                     text: EE
+                   });
+                   continue
+                 }
+ ... (77 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L396-L407` → after: `L722-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L722-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L722-L724) · [Before (L396-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L396-L407)

```diff
-     const Ok = {},
-       Mk = kk => {
-         console.error(kk)
-       },
-       kR = function(kk) {
-         for (var Rk = arguments.length, jk = new Array(Rk > 1 ? Rk - 1 : 0), rk = 1; rk < Rk; rk++) jk[rk - 1] = arguments[rk];
-         console.log(`WARN: ${kk}`, ...jk)
-       },
-       RR = (kk, Rk) => {
-         Ok[`${kk}/${Rk}`] || (console.log(`Deprecated as of ${kk}. ${Rk}`), Ok[`${kk}/${Rk}`] = !0)
-       },
-       jR = new Error;
+     var SE = XE(1530),
+       iE = XE(1580),
+       sE = XE(2633);
```

#### 21. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L409-L417` → after: `L726-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L726-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L726-L729) · [Before (L409-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L409-L417)

```diff
-     function rR(kk, Rk, jk) {
-       let {
-         key: rk
-       } = jk, Yk = 0;
-       const Qk = kk[rk],
-         wk = {},
-         Tk = {};
-       for (let ck = 1; ck <= Rk.length; ck++) Tk[ck + Yk] = Qk[ck], wk[ck + Yk] = !0, Yk += Dk(Rk[ck - 1]);
-       kk[rk] = Tk, kk[rk]._emit = wk, kk[rk]._multi = !0
+     function RE(EE) {
+       if ("string" === typeof EE) return EE;
+       const mE = iE.c.get().getCurrentLanguageCode();
+       return (0, SE.s)(mE, EE.translationKey, (0, SE.r)(EE.params, sE.b.shown))
```

#### 22. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L421-L449` → after: `L733-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L733-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L733-L738) · [Before (L421-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L421-L449)

```diff
-       ! function(kk) {
-         kk.scope && "object" === typeof kk.scope && null !== kk.scope && (kk.beginScope = kk.scope, delete kk.scope)
-       }(kk), "string" === typeof kk.beginScope && (kk.beginScope = {
-           _wrap: kk.beginScope
-         }), "string" === typeof kk.endScope && (kk.endScope = {
-           _wrap: kk.endScope
-         }),
-         function(kk) {
-           if (Array.isArray(kk.HA)) {
-             if (kk.skip || kk.excludeBegin || kk.returnBegin) throw Mk("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), jR;
-             if ("object" !== typeof kk.beginScope || null === kk.beginScope) throw Mk("beginScope must be object"), jR;
-             rR(kk, kk.HA, {
-               key: "beginScope"
-             }), kk.HA = Bk(kk.HA, {
-               joinWith: ""
-             })
- ... (13 more removed lines; see GitHub link above)
+       const mE = void 0 === EE.voice ? null : (0, uE.o)(EE.voice),
+         XE = mE && (0, uE.k)(mE);
+       return {
+         plan: QE(RE(EE.line), XE),
+         synth: XE
+       }
```

#### 23. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L453-L454` → after: `L742-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L742-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L742-L803) · [Before (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L453-L454)

```diff
-       function Rk(Rk, jk) {
-         return new RegExp(Uk(Rk), "m" + (kk.case_insensitive ? "i" : "") + (kk.unicodeRegex ? "u" : "") + (jk ? "g" : ""))
+       const mE = [];
+       let XE = [];
+       for (const [OE, pE] of EE.entries()) {
+         var uE;
+         "space" === pE.kind && (" " !== pE.text || "icon" !== (null === (uE = EE[OE + 1]) || void 0 === uE ? void 0 : uE.kind)) ? (XE.length > 0 && mE.push(XE), mE.push([pE]), XE = []) : XE.push(pE)
+       }
+       return XE.length > 0 && mE.push(XE), mE
+     }
+   },
+   7828: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => TE,
+       f: () => PE
+     });
+     var uE = XE(1801),
+       OE = XE(33);
+ ... (46 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L456-L458` → after: `L805-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L805-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L805-L818) · [Before (L456-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L456-L458)

```diff
-       class jk {
-         constructor() {
-           this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
+       tearDown() {
+         this.isCompleted = !0, this.cleanup(), this.implementation.tearDown()
+       }
+     }
+     const ME = new uE.c,
+       eE = new Map;
+     let AE = null;
+     const PE = {
+       progressBar: class {
+         constructor(EE, mE, XE) {
+           var uE, OE, pE, lE;
+           this.resolveRequest = mE, this.tearDownNotification = XE, this.progress = 0, this.nu = void 0, this.Vu = void 0, this.Yu = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
+           const UE = EE;
+           this.nu = null !== (uE = UE.nu) && void 0 !== uE ? uE : .075, this.Vu = null !== (OE = UE.Vu) && void 0 !== OE ? OE : 1, this.progress = null !== (pE = UE.vu) && void 0 !== pE ? pE : 30, this.Yu = null !== (lE = UE.Yu) && void 0 !== lE && lE, this.parameters = UE
```

#### 25. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L460-L461` → after: `L820-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L820-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L820-L821) · [Before (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L460-L461)

```diff
-         addRule(kk, Rk) {
-           Rk.position = this.position++, this.matchIndexes[this.matchAt] = Rk, this.regexes.push([Rk, kk]), this.matchAt += Dk(kk) + 1
+         handleMouseInput(EE) {
+           EE && !this.isCompleted && (this.clickCount++, this.progress += this.Vu, this.progress >= 100 && this.complete(!0))
```

#### 26. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L463-L468` → after: `L823-L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L823-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L823-L827) · [Before (L463-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L463-L468)

```diff
-         compile() {
-           0 === this.regexes.length && (this.exec = () => null);
-           const kk = this.regexes.map((kk => kk[1]));
-           this.matcherRe = Rk(Bk(kk, {
-             joinWith: "|"
-           }), !0), this.lastIndex = 0
+         handleTick() {
+           if (!this.isCompleted)
+             if (this.progress -= this.nu, this.Yu && this.progress <= 0) this.complete(!1);
+             else if (this.progress <= 0) this.progress = 0;
+           else if (this.progress >= 100) return void this.complete(!0)
```

#### 27. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L470-L476` → after: `L829-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L829-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L829-L830) · [Before (L470-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L470-L476)

```diff
-         exec(kk) {
-           this.matcherRe.lastIndex = this.lastIndex;
-           const Rk = this.matcherRe.exec(kk);
-           if (!Rk) return null;
-           const jk = Rk.findIndex(((kk, Rk) => Rk > 0 && void 0 !== kk)),
-             rk = this.matchIndexes[jk];
-           return Rk.splice(0, jk), Object.assign(Rk, rk)
+         complete(EE) {
+           this.isCompleted = !0, this.resolveRequest(EE)
```

#### 28. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L478-L481` → after: `L832-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L832-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L832-L841) · [Before (L478-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L478-L481)

```diff
-       }
-       class rk {
-         constructor() {
-           this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
+         getState() {
+           return {
+             type: this.type,
+             parameters: this.parameters,
+             state: {
+               progress: this.progress,
+               clickCount: this.clickCount
+             },
+             isActive: !0
+           }
```

#### 29. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L483-L489` → after: `L843-L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L843-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L843-L844) · [Before (L483-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L483-L489)

```diff
-         getMatcher(kk) {
-           if (this.multiRegexes[kk]) return this.multiRegexes[kk];
-           const Rk = new jk;
-           return this.rules.slice(kk).forEach((kk => {
-             let [jk, rk] = kk;
-             return Rk.addRule(jk, rk)
-           })), Rk.compile(), this.multiRegexes[kk] = Rk, Rk
+         tearDown() {
+           this.tearDownNotification()
```

#### 30. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L491-L492` → after: `L846-L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L846-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L846-L850) · [Before (L491-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L491-L492)

```diff
-         resumingScanAtSamePosition() {
-           return 0 !== this.regexIndex
+       },
+       timedClick: class {
+         constructor(EE, mE, XE) {
+           var uE;
+           this.resolveRequest = mE, this.tearDownNotification = XE, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = EE, this.timeWindowMs = null !== (uE = this.parameters.Zu) && void … [truncated]
```

#### 31. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L494-L495` → after: `L852-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L852-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L852-L854) · [Before (L494-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L494-L495)

```diff
-         considerAll() {
-           this.regexIndex = 0
+         handleMouseInput(EE) {
+           if (!EE || this.isCompleted) return;
+           Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
```

#### 32. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L497-L498` → after: `L856-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L856-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L856-L858) · [Before (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L497-L498)

```diff
-         addRule(kk, Rk) {
-           this.rules.push([kk, Rk]), "HA" === Rk.type && this.count++
+         handleTick() {
+           if (this.isCompleted) return;
+           Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
```

#### 33. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L500-L509` → after: `L860-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L860-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L860-L861) · [Before (L500-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L500-L509)

```diff
-         exec(kk) {
-           const Rk = this.getMatcher(this.regexIndex);
-           Rk.lastIndex = this.lastIndex;
-           let jk = Rk.exec(kk);
-           if (this.resumingScanAtSamePosition())
-             if (jk && jk.index === this.lastIndex);
-             else {
-               const Rk = this.getMatcher(0);
-               Rk.lastIndex = this.lastIndex + 1, jk = Rk.exec(kk)
-             } return jk && (this.regexIndex += jk.position + 1, this.regexIndex === this.count && this.considerAll()), jk
+         complete(EE) {
+           this.isCompleted = !0, this.resolveRequest(EE)
```

#### 34. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L511-L514` → after: `L863-L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L863-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L863-L883) · [Before (L511-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L511-L514)

```diff
-       }
-       if (kk.compilerExtensions || (kk.compilerExtensions = []), kk.contains && kk.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
-       return kk.classNameAliases = Yk(kk.classNameAliases || {}),
-         function jk(Qk, wk) {
+         getState() {
+           const EE = Date.now() - this.startTime,
+             mE = Math.max(0, this.timeWindowMs - EE);
+           return {
+             type: this.type,
+             parameters: this.parameters,
+             state: {
+               timeRemaining: mE,
+               Zu: this.timeWindowMs
+             },
+             isActive: !0
+           }
+         }
+         tearDown() {
+           this.tearDownNotification()
+         }
+ ... (5 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L516-L583` → after: `L885-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L885-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L885-L888) · [Before (L516-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L516-L583)

```diff
-           if (Qk.isCompiled) return Tk;
-           [Vk, Pk, YR, hk].forEach((kk => kk(Qk, wk))), kk.compilerExtensions.forEach((kk => kk(Qk, wk))), Qk.__beforeBegin = null, [sk, uk, mk].forEach((kk => kk(Qk, wk))), Qk.isCompiled = !0;
-           let ck = null;
-           return "object" === typeof Qk.keywords && Qk.keywords.$pattern && (Qk.keywords = Object.assign({}, Qk.keywords), ck = Qk.keywords.$pattern, delete Qk.keywords.$pattern), ck = ck || /\w+/, Qk.keywords && (Qk.keywords = ek(Qk.keywords, kk.case_insensitive)), Tk.keywordPat … [truncated]
-             return function(kk) {
-               kk.variants && !kk.cachedVariants && (kk.cachedVariants = kk.variants.map((function(Rk) {
-                 return Yk(kk, {
-                   variants: null
-                 }, Rk)
-               })));
-               if (kk.cachedVariants) return kk.cachedVariants;
-               if (wR(kk)) return Yk(kk, {
-                 starts: kk.starts ? Yk(kk.starts) : null
-               });
-               if (Object.isFrozen(kk)) return Yk(kk);
-               return kk
- ... (52 more removed lines; see GitHub link above)
+           this.parameters = {
+             ...OE,
+             EO: pE.c.clamp(OE.EO, .05, 1)
+           }, this.progress = null !== (uE = OE.vu) && void 0 !== uE ? uE : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
```

#### 36. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L585-L596` → after: `L890-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L890-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L890-L891) · [Before (L585-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L585-L596)

```diff
- 
-         function bk(kk, Rk, jk) {
-           let rk = "",
-             Yk = "";
-           "object" === typeof Rk ? (rk = kk, jk = Rk.ignoreIllegals, Yk = Rk.language) : (RR("10.7.0", "highlight(lang, code, ...args) has been deprecated."), RR("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), Yk … [truncated]
-           const Qk = {
-             code: rk,
-             language: Yk
-           };
-           ak("before:highlight", Qk);
-           const wk = Qk.result ? Qk.result : Bk(Qk.language, Qk.code, jk);
-           return wk.code = Qk.code, ak("after:highlight", wk), wk
+         handleMouseInput(EE) {
+           this.isMouseDown = EE
```

#### 37. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L598-L731` → after: `L893-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L893-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L893-L936) · [Before (L598-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L598-L731)

```diff
- 
-         function Bk(kk, Rk, Yk, Qk) {
-           const ck = Object.create(null);
- 
-           function yk() {
-             if (!ak.keywords) return void zk.addText(Fk);
-             let kk = 0;
-             ak.keywordPatternRe.lastIndex = 0;
-             let Rk = ak.keywordPatternRe.exec(Fk),
-               jk = "";
-             for (; Rk;) {
-               jk += Fk.substring(kk, Rk.index);
-               const Yk = Sk.case_insensitive ? Rk[0].toLowerCase() : Rk[0],
-                 Qk = (rk = Yk, ak.keywords[rk]);
-               if (Qk) {
-                 const [kk, rk] = Qk;
- ... (118 more removed lines; see GitHub link above)
+         handleTick(EE) {
+           this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(EE))
+         }
+         updateMover() {
+           this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
+           const EE = Math.sign(this.moverTarget - this.moverPosition);
+           this.moverPosition += EE * this.parameters.mO * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
+         }
+         pickNewMoverTarget() {
+           this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
+         }
+         randomNumTicksUntilDirectionChange() {
+           const EE = pE.c.clamp(1 - .7 * this.parameters.XO, 0, 1.4);
+           return Math.floor(60 * EE + 40 * Math.random())
+         }
+         updateCatchZone() {
+ ... (28 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L733-L794` → after: `L938-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L938-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L938-L964) · [Before (L733-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L733-L794)

```diff
-           const Sk = qk(kk);
-           if (!Sk) throw Mk(Tk.replace("{}", kk)), new Error('Unknown language: "' + kk + '"');
-           const nk = QR(Sk);
-           let Kk = "",
-             ak = Qk || nk;
-           const pk = {},
-             zk = new Uk.__emitter(Uk);
-           ! function() {
-             const kk = [];
-             for (let Rk = ak; Rk !== Sk; Rk = Rk.parent) Rk.scope && kk.unshift(Rk.scope);
-             kk.forEach((kk => zk.openNode(kk)))
-           }();
-           let Fk = "",
-             Hk = 0,
-             Zk = 0,
-             tk = 0,
- ... (46 more removed lines; see GitHub link above)
+         }
+         tearDown() {
+           this.tearDownNotification()
+         }
+       },
+       precisionBar: class {
+         constructor(EE, mE, XE) {
+           var uE, OE, lE, UE, DE;
+           this.resolveRequest = mE, this.tearDownNotification = XE, this.startTime = void 0, this.speed = void 0, this.UO = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
+           const qE = EE;
+           this.parameters = {
+             ...qE,
+             speed: null !== (uE = qE.speed) && void 0 !== uE ? uE : .5,
+             UO: pE.c.clamp(qE.UO, .05, 1),
+             label: null !== (OE = qE.label) && void 0 !== OE ? OE : [{
+               str: "Click when the marker is within the green zone."
+ ... (11 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L797-L822` → after: `L967-L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L967-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L967-L968) · [Before (L797-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L797-L822)

```diff
- 
-         function Ik(kk, Rk) {
-           Rk = Rk || Uk.languages || Object.keys(rk);
-           const jk = function(kk) {
-               const Rk = {
-                 value: cR(kk),
-                 illegal: !1,
-                 relevance: 0,
-                 _top: ck,
-                 _emitter: new Uk.__emitter(Uk)
-               };
-               return Rk._emitter.addText(kk), Rk
-             }(kk),
-             Yk = Rk.filter(qk).filter(Kk).map((Rk => Bk(Rk, kk, !1)));
-           Yk.unshift(jk);
-           const Qk = Yk.sort(((kk, Rk) => {
- ... (10 more removed lines; see GitHub link above)
+         handleTick() {
+           this.isCompleted || this.updateMarkerPosition()
```

#### 40. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L824-L843` → after: `L970-L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L970-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L970-L984) · [Before (L824-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L824-L843)

```diff
- 
-         function dk(kk) {
-           let Rk = null;
-           const jk = function(kk) {
-             let Rk = kk.className + " ";
-             Rk += kk.parentNode ? kk.parentNode.className : "";
-             const jk = Uk.languageDetectRe.exec(Rk);
-             if (jk) {
-               const Rk = qk(jk[1]);
-               return Rk || (kR(Tk.replace("{}", jk[1])), kR("Falling back to no-highlight mode for this block.", kk)), Rk ? jk[1] : "no-highlight"
-             }
-             return Rk.split(/\s+/).find((kk => Dk(kk) || qk(kk)))
-           }(kk);
-           if (Dk(jk)) return;
-           if (ak("before:highlightElement", {
-               el: kk,
- ... (4 more removed lines; see GitHub link above)
+         updateMarkerPosition() {
+           const EE = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
+           this.markerPosition = EE <= .5 ? 2 * EE : 2 - 2 * EE
+         }
+         complete(EE) {
+           this.isCompleted = !0, this.resolveRequest(EE)
+         }
+         getState() {
+           return this.updateMarkerPosition(), {
+             type: this.type,
+             parameters: this.parameters,
+             state: {
+               markerPosition: this.markerPosition
+             },
+             isActive: !0
```

#### 41. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L868-L874` → after: `L987-L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L987-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L987-L988) · [Before (L868-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L868-L874)

```diff
-         let lk = !1;
- 
-         function Sk() {
-           if ("loading" === document.readyState) return lk || window.addEventListener("DOMContentLoaded", (function() {
-             Sk()
-           }), !1), void(lk = !0);
-           document.querySelectorAll(Uk.cssSelector).forEach(dk)
+         tearDown() {
+           this.tearDownNotification()
```

#### 42. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L876-L878` → after: `L990-L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L990-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L990-L993) · [Before (L876-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L876-L878)

```diff
- 
-         function qk(kk) {
-           return kk = (kk || "").toLowerCase(), rk[kk] || rk[Yk[kk]]
+       },
+       rhythmClick: class {
+         constructor(EE, mE, XE) {
+           this.resolveRequest = mE, this.tearDownNotification = XE, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = EE, this.shrinkStartT … [truncated]
```

#### 43. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L880-L887` → after: `L995-L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L995-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L995-L1001) · [Before (L880-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L880-L887)

```diff
- 
-         function nk(kk, Rk) {
-           let {
-             languageName: jk
-           } = Rk;
-           "string" === typeof kk && (kk = [kk]), kk.forEach((kk => {
-             Yk[kk.toLowerCase()] = jk
-           }))
+         handleMouseInput(EE) {
+           if (!EE || this.isCompleted) return;
+           const mE = this.getOuterCircleProgress();
+           if (mE <= this.parameters.IO && mE >= -this.parameters.IO) {
+             if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.qO) return void this.complete(!0)
+           } else this.handleMiss();
+           this.shrinkStartTime = Date.now()
```

#### 44. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L889-L892` → after: `L1003-L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1003-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L1003-L1004) · [Before (L889-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L889-L892)

```diff
- 
-         function Kk(kk) {
-           const Rk = qk(kk);
-           return Rk && !Rk.disableAutodetect
+         handleMiss() {
+           this.misses++, this.lastClickResult = !1, !(0, lE.H)(this.parameters.cO) && this.misses > this.parameters.cO ? this.complete(!1) : this.shrinkStartTime = Date.now()
```

#### 45. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L894-L899` → after: `L1006-L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1006-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L1006-L1008) · [Before (L894-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L894-L899)

```diff
- 
-         function ak(kk, Rk) {
-           const jk = kk;
-           Qk.forEach((function(kk) {
-             kk[jk] && kk[jk](Rk)
-           }))
+         handleTick() {
+           if (this.isCompleted) return;
+           this.getOuterCircleProgress() < -this.parameters.IO && this.handleMiss()
```

#### 46. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L901-L955` → after: `L1010-L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1010-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L1010-L1027) · [Before (L901-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L901-L955)

```diff
-         Object.assign(kk, {
-           highlight: bk,
-           highlightAuto: Ik,
-           highlightAll: Sk,
-           highlightElement: dk,
-           highlightBlock: function(kk) {
-             return RR("10.7.0", "highlightBlock will be removed entirely in v12.0"), RR("10.7.0", "Please use highlightElement now."), dk(kk)
-           },
-           configure: function(kk) {
-             Uk = yR(Uk, kk)
-           },
-           initHighlighting: () => {
-             Sk(), RR("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
-           },
-           initHighlightingOnLoad: function() {
-             Sk(), RR("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
- ... (39 more removed lines; see GitHub link above)
+         getOuterCircleProgress() {
+           return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.CO
+         }
+         complete(EE) {
+           this.isCompleted = !0, this.resolveRequest(EE)
+         }
+         getState() {
+           return {
+             type: this.type,
+             parameters: this.parameters,
+             state: {
+               outerCircleProgress: this.getOuterCircleProgress(),
+               successes: this.successes,
+               qO: this.parameters.qO,
+               misses: this.misses,
+               lastClickResult: this.lastClickResult
+ ... (2 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L957-L972` → after: `L1029-L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1029-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L1029-L1102) · [Before (L957-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L957-L972)

```diff
-         }), kk.debugMode = function() {
-           wk = !1
-         }, kk.safeMode = function() {
-           wk = !0
-         }, kk.versionString = "11.11.1", kk.regex = {
-           concat: Gk,
-           lookahead: Ak,
-           either: Lk,
-           optional: Ek,
-           anyNumberOfTimes: Ck
-         };
-         for (const jk in fk) "object" === typeof fk[jk] && Rk(fk[jk]);
-         return Object.assign(kk, fk), kk
-       },
-       CR = AR({});
-     CR.newInstance = () => AR({}), kk.exports = CR, CR.HighlightJS = CR, CR.default = CR
+         }
+         tearDown() {
+           this.tearDownNotification()
+         }
+       }
+     };
+ 
+     function oE() {
+       (0, CE.j)(UE.A.Qte, AE ? UE.A.Qte : 0), AE ? OE.n.DI("qteStateUpdated", AE.getState()) : OE.n.DI("qteStateUpdated", {
+         type: null,
+         typeSpecificParameters: null,
+         isActive: !1
+       })
+     }
+     class JE {
+       constructor(EE, mE) {
+ ... (58 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L974` → after: `L1104-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1104-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L1104-L1111) · [Before (L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L974)

```diff
-   7720: (kk, Rk, jk) => {
+   7880: (EE, mE, XE) => {
+     function uE(EE) {
+       return `#${[0,1,2].map((mE=>Math.round(Math.min(255,Math.max(0,EE[mE]))).toString(16).padStart(2,"0"))).join("")}`
+     }
+ 
+     function OE(EE) {
+       return [parseInt(EE.slice(1, 3), 16), parseInt(EE.slice(3, 5), 16), parseInt(EE.slice(5, 7), 16)]
+     }
```

#### 49. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L976-L978` → after: `L1113-L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1113-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L1113-L1115) · [Before (L976-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L976-L978)

```diff
-       c: () => rk
-     });
-     const rk = jk(7722)
+       d: () => OE,
+       g: () => uE
+     })
```

#### 50. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L980` → after: `L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L1117) · [Before (L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L980)

```diff
-   7725: (kk, Rk, jk) => {
+   7912: (EE, mE, XE) => {
```

#### 51. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L982` → after: `L1119-L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1119-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L1119-L1123) · [Before (L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L982)

```diff
-       c: () => Ak
+       c: () => OE,
+       d: () => uE,
+       g: () => pE,
+       k: () => DE,
+       o: () => lE
```

#### 52. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L984-L1178` → after: `L1125-L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1125-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L1125-L1141) · [Before (L984-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L984-L1178)

```diff
-     const rk = "[A-Za-z$_][0-9A-Za-z$_]*",
-       Yk = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugge … [truncated]
-       Qk = ["true", "false", "null", "undefined", "NaN", "Infinity"],
-       wk = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigU … [truncated]
-       Tk = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
-       ck = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
-       yk = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
-       Uk = [].concat(ck, wk, Tk);
- 
-     function Ak(kk) {
-       const Rk = kk.regex,
-         jk = rk,
-         Ak = "<>",
-         Ck = "</>",
-         Ek = {
-           HA: /<[A-Za-z0-9\\._:-]+/,
- ... (179 more removed lines; see GitHub link above)
+     const uE = ["sine", "triangle", "square", "sawtooth"],
+       OE = 55,
+       pE = {
+         soft: {
+           waveform: "sine",
+           pitchHz: 300,
+           glideSemitones: -.5,
+           durationMs: 80,
+           attackMs: 6,
+           releaseMs: 18,
+           lowpassHz: null,
+           volume: .6,
+           intonation: {
+             variationSemitones: 1.2,
+             declineSemitones: 1.5,
+             questionRiseSemitones: 3.5,
+ ... (1 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1180-L1196` → after: `L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L1143) · [Before (L1180-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L1180-L1196)

```diff
-           label: "func.def",
-           contains: [zk],
-           illegal: /%/
-         };
-       const tk = {
-         match: Rk.concat(/\b/, (Xk = [...ck, "super", "import"].map((kk => `${kk}\\s*\\(`)), Rk.concat("(?!", Xk.join("|"), ")")), jk, Rk.lookahead(/\s*\(/)),
-         className: "title.function",
-         relevance: 0
-       };
-       var Xk;
-       const xk = {
-           HA: Rk.concat(/\./, Rk.lookahead(Rk.concat(jk, /(?![0-9A-Za-z$_(])/))),
-           end: jk,
-           excludeBegin: !0,
-           keywords: "prototype",
-           className: "property",
- ... (1 more removed lines; see GitHub link above)
+           syllableMs: 60
```

#### 54. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1198-L1202` → after: `L1145-L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1145-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L1145-L1158) · [Before (L1198-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L1198-L1202)

```diff
-         Jk = {
-           match: [/get|set/, /\s+/, jk, /(?=\()/],
-           className: {
-             1: "keyword",
-             3: "title.function"
+         regular: {
+           waveform: "triangle",
+           pitchHz: 195,
+           glideSemitones: -.6,
+           durationMs: 70,
+           attackMs: 2,
+           releaseMs: 12,
+           lowpassHz: null,
+           volume: 1,
+           intonation: {
+             variationSemitones: 1.5,
+             declineSemitones: 2,
+             questionRiseSemitones: 4,
+             exclaimLiftSemitones: 2
```

#### 55. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1204-L1206` → after: `L1160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L1160) · [Before (L1204-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L1204-L1206)

```diff
-           contains: [{
-             HA: /\(\)/
-           }, zk]
+           syllableMs: 52
```

#### 56. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1208-L1214` → after: `L1162-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1162-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L1162-L1175) · [Before (L1208-L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L1208-L1214)

```diff
-         Nk = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + kk.UNDERSCORE_IDENT_RE + ")\\s*=>",
-         vk = {
-           match: [/const|var|let/, /\s+/, jk, /\s*/, /=\s*/, /(async\s*)?/, Rk.lookahead(Nk)],
-           keywords: "async",
-           className: {
-             1: "keyword",
-             3: "title.function"
+         dark: {
+           waveform: "sawtooth",
+           pitchHz: 80,
+           glideSemitones: -.6,
+           durationMs: 85,
+           attackMs: 6,
+           releaseMs: 16,
+           lowpassHz: 420,
+           volume: 1.05,
+           intonation: {
+             variationSemitones: 1,
+             declineSemitones: 3.5,
+             questionRiseSemitones: 2.5,
+             exclaimLiftSemitones: 1
```

#### 57. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1216-L1224` → after: `L1177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L1177) · [Before (L1216-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L1216-L1224)

```diff
-           contains: [zk]
-         };
-       return {
-         name: "JavaScript",
-         aliases: ["js", "jsx", "mjs", "cjs"],
-         keywords: Gk,
-         exports: {
-           PARAMS_CONTAINS: pk,
-           CLASS_REFERENCE: Hk
+           syllableMs: 64
```

#### 58. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1226-L1313` → after: `L1179-L1192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1179-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L1179-L1192) · [Before (L1226-L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L1226-L1313)

```diff
-         illegal: /#(?![$_A-z])/,
-         contains: [kk.SHEBANG({
-           label: "shebang",
-           binary: "node",
-           relevance: 5
-         }), {
-           label: "use_strict",
-           className: "meta",
-           relevance: 10,
-           HA: /^\s*['"]use (strict|asm)['"]/
-         }, kk.APOS_STRING_MODE, kk.QUOTE_STRING_MODE, dk, lk, Sk, qk, nk, {
-           match: /\$\d+/
-         }, Bk, Hk, {
-           scope: "attr",
-           match: jk + Rk.lookahead(":"),
-           relevance: 0
- ... (72 more removed lines; see GitHub link above)
+         "high-pitched": {
+           waveform: "triangle",
+           pitchHz: 300,
+           glideSemitones: -.8,
+           durationMs: 55,
+           attackMs: 2,
+           releaseMs: 10,
+           lowpassHz: null,
+           volume: .8,
+           intonation: {
+             variationSemitones: 2.2,
+             declineSemitones: 2,
+             questionRiseSemitones: 5,
+             exclaimLiftSemitones: 3
```

#### 59. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1315-L1392` → after: `L1194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L1194) · [Before (L1315-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L1315-L1392)

```diff
-           contains: [zk]
-         }, tk, {
-           relevance: 0,
-           match: /\b[A-Z][A-Z_0-9]+\b/,
-           className: "variable.constant"
-         }, Fk, Jk, {
-           match: /\$[(.]/
-         }]
-       }
-     }
-   },
-   7727: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => Ck
-     });
-     const rk = "[A-Za-z$_][0-9A-Za-z$_]*",
- ... (62 more removed lines; see GitHub link above)
+           syllableMs: 44
```

#### 60. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1394-L1524` → after: `L1196-L1209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1196-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L1196-L1209) · [Before (L1394-L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L1394-L1524)

```diff
-         Ik = {
-           className: "subst",
-           HA: "\\$\\{",
-           end: "\\}",
-           keywords: Gk,
-           contains: []
-         },
-         dk = {
-           HA: ".?html`",
-           end: "",
-           starts: {
-             end: "`",
-             returnEnd: !1,
-             contains: [kk.BACKSLASH_ESCAPE, Ik],
-             subLanguage: "xml"
-           }
- ... (115 more removed lines; see GitHub link above)
+         gruff: {
+           waveform: "sawtooth",
+           pitchHz: 105,
+           glideSemitones: -.8,
+           durationMs: 75,
+           attackMs: 4,
+           releaseMs: 14,
+           lowpassHz: 900,
+           volume: .85,
+           intonation: {
+             variationSemitones: 1.2,
+             declineSemitones: 3,
+             questionRiseSemitones: 3,
+             exclaimLiftSemitones: 2
```

#### 61. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1526-L1542` → after: `L1211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L1211) · [Before (L1526-L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L1526-L1542)

```diff
-           label: "func.def",
-           contains: [zk],
-           illegal: /%/
-         };
-       const tk = {
-         match: Rk.concat(/\b/, (Xk = [...ck, "super", "import"].map((kk => `${kk}\\s*\\(`)), Rk.concat("(?!", Xk.join("|"), ")")), jk, Rk.lookahead(/\s*\(/)),
-         className: "title.function",
-         relevance: 0
-       };
-       var Xk;
-       const xk = {
-           HA: Rk.concat(/\./, Rk.lookahead(Rk.concat(jk, /(?![0-9A-Za-z$_(])/))),
-           end: jk,
-           excludeBegin: !0,
-           keywords: "prototype",
-           className: "property",
- ... (1 more removed lines; see GitHub link above)
+           syllableMs: 58
```

#### 62. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1544-L1548` → after: `L1213-L1226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1213-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L1213-L1226) · [Before (L1544-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L1544-L1548)

```diff
-         Jk = {
-           match: [/get|set/, /\s+/, jk, /(?=\()/],
-           className: {
-             1: "keyword",
-             3: "title.function"
+         lively: {
+           waveform: "square",
+           pitchHz: 230,
+           glideSemitones: .6,
+           durationMs: 55,
+           attackMs: 2,
+           releaseMs: 10,
+           lowpassHz: 2400,
+           volume: .5,
+           intonation: {
+             variationSemitones: 2.6,
+             declineSemitones: 1.5,
+             questionRiseSemitones: 5,
+             exclaimLiftSemitones: 3.5
```

#### 63. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1550-L1552` → after: `L1228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L1228) · [Before (L1550-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L1550-L1552)

```diff
-           contains: [{
-             HA: /\(\)/
-           }, zk]
+           syllableMs: 44
```

#### 64. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1554-L1560` → after: `L1230-L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1230-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L1230-L1243) · [Before (L1554-L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L1554-L1560)

```diff
-         Nk = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + kk.UNDERSCORE_IDENT_RE + ")\\s*=>",
-         vk = {
-           match: [/const|var|let/, /\s+/, jk, /\s*/, /=\s*/, /(async\s*)?/, Rk.lookahead(Nk)],
-           keywords: "async",
-           className: {
-             1: "keyword",
-             3: "title.function"
+         posh: {
+           waveform: "triangle",
+           pitchHz: 175,
+           glideSemitones: 1.2,
+           durationMs: 90,
+           attackMs: 6,
+           releaseMs: 20,
+           lowpassHz: 2e3,
+           volume: 1,
+           intonation: {
+             variationSemitones: 2,
+             declineSemitones: 4,
+             questionRiseSemitones: 5,
+             exclaimLiftSemitones: 2.5
```

#### 65. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1562-L1570` → after: `L1245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L1245) · [Before (L1562-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L1562-L1570)

```diff
-           contains: [zk]
-         };
-       return {
-         name: "JavaScript",
-         aliases: ["js", "jsx", "mjs", "cjs"],
-         keywords: Gk,
-         exports: {
-           PARAMS_CONTAINS: pk,
-           CLASS_REFERENCE: Hk
+           syllableMs: 60
```

#### 66. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1572-L1659` → after: `L1247-L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1247-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L1247-L1260) · [Before (L1572-L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L1572-L1659)

```diff
-         illegal: /#(?![$_A-z])/,
-         contains: [kk.SHEBANG({
-           label: "shebang",
-           binary: "node",
-           relevance: 5
-         }), {
-           label: "use_strict",
-           className: "meta",
-           relevance: 10,
-           HA: /^\s*['"]use (strict|asm)['"]/
-         }, kk.APOS_STRING_MODE, kk.QUOTE_STRING_MODE, dk, lk, Sk, qk, nk, {
-           match: /\$\d+/
-         }, Bk, Hk, {
-           scope: "attr",
-           match: jk + Rk.lookahead(":"),
-           relevance: 0
- ... (72 more removed lines; see GitHub link above)
+         mechanical: {
+           waveform: "square",
+           pitchHz: 140,
+           glideSemitones: 0,
+           durationMs: 60,
+           attackMs: 0,
+           releaseMs: 4,
+           lowpassHz: 1400,
+           volume: .55,
+           intonation: {
+             variationSemitones: 0,
+             declineSemitones: 0,
+             questionRiseSemitones: 0,
+             exclaimLiftSemitones: 0
```

#### 67. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1661-L1669` → after: `L1262-L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1262-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L1262-L1271) · [Before (L1661-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L1661-L1669)

```diff
-           contains: [zk]
-         }, tk, {
-           relevance: 0,
-           match: /\b[A-Z][A-Z_0-9]+\b/,
-           className: "variable.constant"
-         }, Fk, Jk, {
-           match: /\$[(.]/
-         }]
-       }
+           syllableMs: 62
+         }
+       };
+ 
+     function lE(EE) {
+       return "string" !== typeof EE ? EE : Object.hasOwn(pE, EE) ? pE[EE] : null
+     }
+ 
+     function UE(EE, mE, XE) {
+       return Math.min(XE, Math.max(mE, EE))
```

#### 68. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1673-L1703` → after: `L1275-L1293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1275-L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L1275-L1293) · [Before (L1673-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L1673-L1703)

```diff
-       const Rk = kk.regex,
-         jk = Ak(kk),
-         wk = rk,
-         Tk = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
-         ck = {
-           HA: [/namespace/, /\s+/, kk.IDENT_RE],
-           beginScope: {
-             1: "keyword",
-             3: "title.class"
-           }
-         },
-         Ck = {
-           beginKeywords: "interface",
-           end: /\{/,
-           excludeEnd: !0,
-           keywords: {
- ... (15 more removed lines; see GitHub link above)
+       const mE = UE(EE.durationMs, 10, 500),
+         XE = UE(EE.attackMs, 0, mE),
+         {
+           intonation: OE
+         } = EE;
+       return {
+         waveform: uE.includes(EE.waveform) ? EE.waveform : "sine",
+         pitchHz: UE(EE.pitchHz, 20, 4e3),
+         glideSemitones: UE(EE.glideSemitones, -24, 24),
+         durationMs: mE,
+         attackMs: XE,
+         releaseMs: UE(EE.releaseMs, 0, mE - XE),
+         lowpassHz: null === EE.lowpassHz ? null : UE(EE.lowpassHz, 20, 2e4),
+         volume: UE(EE.volume, 0, 2),
+         intonation: {
+           variationSemitones: UE(OE.variationSemitones, 0, 6),
+ ... (3 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L1705-L1723` → after: `L1295-L1296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R1295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L1295-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/118.js#L1295-L1296) · [Before (L1705-L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/118.js#L1705-L1723)

```diff
-         Lk = (kk, Rk, jk) => {
-           const rk = kk.contains.findIndex((kk => kk.label === Rk));
-           if (-1 === rk) throw new Error("can not find mode to replace");
-           kk.contains.splice(rk, 1, jk)
-         };
-       Object.assign(jk.keywords, Ek), jk.exports.PARAMS_CONTAINS.push(Gk);
-       const Dk = jk.contains.find((kk => "attr" === kk.scope)),
-         bk = Object.assign({}, Dk, {
-           match: Rk.concat(wk, Rk.lookahead(/\s*\?:/))
-         });
-       jk.exports.PARAMS_CONTAINS.push([jk.exports.CLASS_REFERENCE, Dk, bk]), jk.contains = jk.contains.concat([Gk, ck, Ck, bk]), Lk(jk, "shebang", kk.SHEBANG()), Lk(jk, "use_strict", {
-         className: "meta",
-         relevance: 10,
-         HA: /^\s*['"]use strict['"]/
-       });
-       return jk.contains.find((kk => "func.def" === kk.label)).relevance = 0, Object.assign(jk, {
- ... (3 more removed lines; see GitHub link above)
+         syllableMs: UE(EE.syllableMs, 25, 200)
+       }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/119.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/119.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050)

#### 1. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/119.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/119.js#L2)

```diff
- export const ids = [119];
+ export const ids = [119, 120];
```

#### 2. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4-L114` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/119.js#L4) · [Before (L4-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/119.js#L4-L114)

```diff
-   7733: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => Lk
-     });
-     const rk = '# Callbacks\n\nPlayers can use World Code in custom worlds get functions they\'ve written to run when game events happen. These special functions are called callbacks. The world code can be viewed by pressing F8 by default. Initially the world code will have this  … [truncated]
-       Yk = '# Client Options\n\nA player\'s "Client Options" impact what they are capable of doing in the world. For example you can give them a double jump by setting the player\'s `airJumpCount` to `1`. Alternatively their health bar can be increased by setting their `maxHealth … [truncated]
-       Qk = '# Entity Settings\n\nAn "Entity Setting" impacts how a player sees or interacts with another player or entity.\nE.g. Player 1 could have an otherEntitySetting for entity 2 as opacity set to 0.5. This means player 1 sees entity 2 as partly see-through. Player1 is the r … [truncated]
-       wk = '# Mob Settings\n\nThese impact the behaviour of mobs, what they look like, and how they sound. These can either be set on a per-mob basis or the default can be set for all mobs of a particular type.\nThese API methods allow you to modify mob settings:\n\n```js\n/**\n  … [truncated]
-       Tk = '# Vehicle Settings\n\nA vehicle is something you get into and ride, like a boat or a kart. A physics type is a list of settings describing how something moves - its weight, speed, steering, and so on. The two are separate: riding a vehicle normally changes your physic … [truncated]
-       ck = "# API Reference\n\n## addCustomKillfeedMessage\nAdd a custom killfeed message to the killfeed\n\n### Parameters:\n| Parameter | Type | Description |\n|-----------|------|-------------|\n| killer | ` { eId: EntityId } \\| { name: string; colour: string } ` | The entity … [truncated]
-     var yk = jk(7737),
-       Uk = jk(7741);
-     const Ak = '# How-Tos\n\nThis contains a quick list of tutorials for some features that may be harder to understand on first glance.\n\n## Variations\n\nCustom games now support *variations*, which allow you to create your own alterations of gameplay.\n\n### Custom Games\n\nI … [truncated]
-       Ck = '# Snippets\n\nShort pieces of code to copy into a code block and change to suit your world. In a code block or board, `myId` is the player who ran it. In World Code, use the player ID a callback is given instead.\n\n## Make the player jump\n\nSets the player\'s veloci … [truncated]
- 
-     function Ek(kk) {
- ... (95 more removed lines; see GitHub link above)
+   7849: (EE, mE, XE) => {
```

#### 3. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L119` → after: `L36-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L36-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/119.js#L36-L43) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/119.js#L119)

```diff
-       g: () => rk,
+       eb: () => IE,
+       ec: () => KE,
+       fb: () => CE,
+       hb: () => DE,
+       hc: () => nE,
+       i: () => oE,
+       ib: () => SE,
+       jc: () => aE,
```

#### 4. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L121` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/119.js#L45-L46) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/119.js#L121)

```diff
-       n: () => bk,
+       lc: () => YE,
+       mb: () => qE,
```

#### 5. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L126` → after: `L732-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L732-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/119.js#L732-L738) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/119.js#L126)

```diff
-       y: () => Lk
+       xb: () => wE,
+       xc: () => Mm,
+       xd: () => uE.oc,
+       yb: () => Um,
+       yc: () => OE.l,
+       ye: () => KE,
+       zb: () => CE
```

#### 6. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L128` → after: `L740-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L740-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/119.js#L740-L767) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/119.js#L128)

```diff
-     const rk = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;
+     var uE = XE(7849),
+       OE = XE(4218);
+     const pE = Math.round(1e3 / uE.Ec),
+       lE = 4,
+       UE = 2;
+ 
+     function DE() {
+       return crypto.getRandomValues(new Uint32Array(UE))
+     }
+     const qE = {
+         Ok: 0,
+         Errors: 1,
+         Fatal: 2
+       },
+       CE = 16,
+       IE = {
+ ... (12 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L131-L135` → after: `L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/119.js#L770) · [Before (L131-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/119.js#L131-L135)

```diff
-       try {
-         return decodeURIComponent(kk.slice(1))
-       } catch {
-         return kk.slice(1)
-       }
+       return (EE.nametagsHidden ? HE.NametagsHidden : 0) | (EE.crouchToggle ? HE.CrouchToggle : 0) | (EE.bhopDisabled ? HE.BhopDisabled : 0) | (EE.disableBobbing ? HE.DisableBobbing : 0) | (EE.ezTowering ? HE.EzTowering | HE.EzTowerJump : 0) | (EE.ezBridging ? HE.EzBridging : 0)  … [truncated]
```

#### 8. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L139` → after: `L809-L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L809-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/119.js#L809-L814) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/119.js#L139)

```diff
-       return kk.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
+       const mE = {
+         off: 0,
+         lit: LE.CellLight,
+         all: LE.CellLight | LE.CellLightUnlit
+       } [EE.cellLight];
+       return (EE.showFog ? LE.ShowFog : 0) | (EE.lighting ? LE.Lighting : 0) | (EE.chunkFade ? LE.ChunkFade : 0) | mE
```

#### 9. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L141` → after: `L816-L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L816-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/119.js#L816-L859) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/119.js#L141)

```diff
-     const wk = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${rk.source}`, "g");
+     const bE = {
+         ResetFirst: 1,
+         AdStart: 2,
+         PreventMovement: 4,
+         AdEnd: 8,
+         PayloadMaxBytes: 1 << 20
+       },
+       HE = {
+         NametagsHidden: 1,
+         CrouchToggle: 2,
+         BhopDisabled: 4,
+         DisableBobbing: 8,
+         EzTowering: 16,
+         EzBridging: 32,
+         ShowChunkBorders: 64,
+         TouchWalk: 128,
+ ... (28 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L144` → after: `L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/119.js#L862) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/119.js#L144)

```diff
-       return 2 === kk.length ? Rk.replace(/^ (.*) $/, "$1") : Rk
+       return (EE | mE << 8) >>> 0
```

#### 11. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L148` → after: `L866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/119.js#L866) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/119.js#L148)

```diff
-       return "" === kk.trim()
+       return 255 & EE
```

#### 12. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L152-L154` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/119.js#L870) · [Before (L152-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/119.js#L152-L154)

```diff
-       const Rk = [];
-       for (const jk of kk.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) Rk.length > 0 && Rk[Rk.length - 1].endsWith("\\") ? Rk[Rk.length - 1] += `|${jk}` : Rk.push(jk);
-       return Rk.map((kk => kk.trim().replaceAll("\\|", "|")))
+       return EE >>> 8
```

#### 13. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L160-L182` → after: `L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/119.js#L874) · [Before (L160-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/119.js#L160-L182)

```diff
-       const Rk = [],
-         jk = [{
-           indent: -1,
-           items: Rk
-         }];
-       let rk = null;
-       for (const Yk of kk) {
-         const kk = Yk.match(Uk);
-         if (!kk) {
-           rk && (rk.text += ` ${Yk.trim()}`);
-           continue
-         }
-         const Rk = kk[1].replace(/\t/g, "  ").length;
-         for (; Rk <= jk[jk.length - 1].indent;) jk.pop();
-         rk = {
-           text: kk[3].trim(),
- ... (7 more removed lines; see GitHub link above)
+       return EE + 3 & -4
```

#### 14. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L186-L270` → after: `L910-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L910-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/119.js#L910-L999) · [Before (L186-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/119.js#L186-L270)

```diff
-       const Rk = kk.replace(/\r\n/g, "\n").split("\n"),
-         jk = [];
-       let rk = 0;
-       for (; rk < Rk.length;) {
-         const kk = Rk[rk];
-         if (ck(kk)) {
-           rk++;
-           continue
-         }
-         const Yk = kk.match(/^\s*```\s*(\w*)\s*$/);
-         if (Yk) {
-           const kk = [];
-           for (rk++; rk < Rk.length && !/^\s*```\s*$/.test(Rk[rk]);) kk.push(Rk[rk]), rk++;
-           rk++, jk.push({
-             kind: "code",
-             lang: Yk[1] || "text",
- ... (69 more removed lines; see GitHub link above)
+       return EE === kE.WorldgenSeed || EE === kE.Generate
+     }
+     const ZE = 4,
+       dE = 99,
+       aE = {
+         PAIRS_MAX: 16,
+         FIXED_WORDS: 2,
+         PAIR_WORDS: 2,
+         WORDS_MAX: 34
+       },
+       tE = {
+         BYTES: 12,
+         WEBGPU: 1,
+         GL: 2,
+         WEBGPU_LOSSES_MAX: 2,
+         LOST: 0,
+ ... (74 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L310-L312` → after: `L1004-L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L1004-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/119.js#L1004-L1012) · [Before (L310-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/119.js#L310-L312)

```diff
-         title: rk,
-         intro: Yk,
-         sections: Qk
+         status: EE[uE.W.Status],
+         lastError: EE[uE.W.LastError],
+         lastErrorDetail: EE[uE.W.LastErrorDetail],
+         errorCount: EE[uE.W.ErrorCount],
+         frameIndex: EE[uE.W.FrameIndex],
+         tickIndex: EE[uE.W.TickIndex],
+         renderPending: EE[uE.W.RenderPending],
+         firstView: EE[uE.W.FirstView],
+         chunksCancelled: EE[uE.W.ChunksCancelled]
```

#### 16. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L317-L323` → after: `L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R1025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/119.js#L1025) · [Before (L317-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/119.js#L317-L323)

```diff
-       return [{
-         heading: null,
-         blocks: kk.intro
-       }, ...kk.sections.map((kk => ({
-         heading: kk.heading,
-         blocks: kk.blocks
-       })))]
+       return "none" !== EE
```

#### 17. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L326-L327` → after: `L1028-L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L1028-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/119.js#L1028-L1037) · [Before (L326-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/119.js#L326-L327)

```diff
-     function Dk(kk) {
-       return kk.flatMap((kk => "code" === kk.kind ? [kk] : "quote" === kk.kind ? Dk(kk.blocks) : []))
+     function pE(EE, mE) {
+       if (!EE) return "none";
+       switch (mE) {
+         case uE.mb.Drawn:
+           return "drawn";
+         case uE.mb.Paced:
+           return "paced";
+         default:
+           return "skipped"
+       }
```

#### 18. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L331-L349` → after: `L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/119.js#L1041) · [Before (L331-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/119.js#L331-L349)

```diff
-       switch (kk.kind) {
-         case "heading":
-         case "paragraph":
-           return kk.text;
-         case "code":
-           return kk.code;
-         case "table":
-           return [kk.header, ...kk.rows].map((kk => kk.join(" "))).join(" ");
-         case "list": {
-           const Rk = kk => kk.map((kk => `${kk.text} ${Rk(kk.children)}`)).join(" ");
-           return Rk(kk.items)
-         }
-         case "quote":
-           return kk.blocks.map(bk).join(" ");
-         case "image":
-           return kk.alt;
- ... (3 more removed lines; see GitHub link above)
+       return "drawn" === EE
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/120.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/120.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72)

#### 1. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L4-L5` → after: `L4-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L4-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/120.js#L4-L632) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/120.js#L4-L5)

```diff
-   7737: kk => {
-     kk.exports = '# Block Names (1592 blocks)\n#\n# Each block name listed below is the ROOT block - use it exactly as shown (no suffix).\n# Some blocks also have meta variants, indicated by codes in brackets.\n#\n# ROOT BLOCK: Use the block name exactly as listed (e.g. "Maple Do … [truncated]
+   7849: (EE, mE, XE) => {
+     XE.d(mE, {
+       $: () => cE,
+       Bb: () => xE,
+       C: () => zE,
+       Cc: () => Em,
+       E: () => Xm,
+       Ec: () => OE,
+       Fb: () => wE,
+       Fc: () => Om,
+       G: () => ME,
+       Gb: () => tE,
+       H: () => RE,
+       I: () => mm,
+       J: () => sE,
+       Kb: () => dE,
+ ... (613 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/121.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/121.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a)

#### 1. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4-L5` → after: `L4-L1184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/121.js#L4-L1184) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/121.js#L4-L5)

```diff
-   7741: kk => {
-     kk.exports = "# Item Names (1572 items)\n\nWood Pickaxe\nStone Pickaxe\nIron Pickaxe\nGold Pickaxe\nDiamond Pickaxe\nMoonstone Pickaxe\nGolem Pickaxe\nWood Axe\nStone Axe\nIron Axe\nGold Axe\nDiamond Axe\nMoonstone Axe\nArtisan Axe\nWood Spade\nStone Spade\nIron Spade\nGold S … [truncated]
+   38891: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => qE,
+       g: () => DE,
+       k: () => UE
+     });
+     var uE = XE(170);
+     const OE = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2]," … [truncated]
+     let pE = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
+       lE = OE;
+     new Map, new Map, new Map;
+ 
+     function UE(EE) {
+       var mE;
+       return null !== (mE = (0, uE.e)(pE, EE)) && void 0 !== mE ? mE : null
+     }
+ ... (1165 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/122.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/122.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260)

#### 1. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L4-L810` → after: `L4-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L4-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/122.js#L4-L56) · [Before (L4-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/122.js#L4-L810)

```diff
-     9578: (kk, Rk, jk) => {
-       jk.d(Rk, {
-         c: () => Ik
-       });
-       var rk = jk(76),
-         Yk = jk(1970),
-         Qk = jk(2015),
-         wk = jk(3014),
-         Tk = jk(1454),
-         ck = jk(1982),
-         yk = jk(1842),
-         Uk = jk(1867),
-         Ak = jk(1383),
-         Ck = jk.n(Ak),
-         Ek = jk(9572),
-         Gk = jk(1413);
- ... (791 more removed lines; see GitHub link above)
+   43682: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => pE,
+       f: () => lE
+     });
+     var uE = XE(33);
+     let OE = !1;
+ 
+     function pE() {
+       return OE
+     }
+ 
+     function lE(EE) {
+       OE !== EE && (OE = EE, uE.n.DI("replayViewer|videoExportChanged"))
+     }
+   },
+ ... (37 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L812-L827` → after: `L58-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L58-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/122.js#L58-L131) · [Before (L812-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/122.js#L812-L827)

```diff
- 
-       function ck(kk) {
-         const Rk = [];
-         let jk = 0;
-         for (const rk of kk.matchAll(wk)) {
-           rk.index > jk && Rk.push(kk.slice(jk, rk.index));
-           const [, Yk, wk, ck, yk, Uk, Ak] = rk;
-           void 0 !== Yk ? Rk.push(Tk(Yk, wk)) : void 0 !== ck || void 0 !== yk ? Rk.push((0, Qk.jsx)("strong", {
-             children: null !== ck && void 0 !== ck ? ck : yk
-           }, rk.index)) : void 0 !== Uk ? Rk.push((0, Qk.jsx)("em", {
-             children: Uk
-           }, rk.index)) : Rk.push((0, Qk.jsx)("code", {
-             children: Ak
-           }, rk.index)), jk = rk.index + rk[0].length
-         }
-         return jk < kk.length && Rk.push(kk.slice(jk)), Rk
+     }
+   },
+   41697: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => cE,
+       g: () => CE,
+       j: () => LE,
+       n: () => IE
+     });
+     var uE = XE(460),
+       OE = XE(1163),
+       pE = XE(1250),
+       lE = XE(51);
+     const UE = {
+         idStorageKey: "playSessionId",
+         lastActivityStorageKey: "playSessionLastActivityMs",
+ ... (58 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L830-L840` → after: `L135-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/122.js#L135-L137) · [Before (L830-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/122.js#L830-L840)

```diff
-       function yk(kk, Rk) {
-         let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-         const rk = kk.map(((kk, Rk) => (0, Qk.jsxs)("li", {
-           children: [ck(kk.text), kk.children.length > 0 && yk(kk.children, !1)]
-         }, Rk)));
-         return Rk ? (0, Qk.jsx)("ol", {
-           start: jk,
-           children: rk
-         }) : (0, Qk.jsx)("ul", {
-           children: rk
-         })
+     function UE() {
+       return null === pE ? null : {
+         ...pE
```

#### 4. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L842-L891` → after: `L139-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L139-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/122.js#L139-L163) · [Before (L842-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/122.js#L842-L891)

```diff
- 
-       function Uk(kk, Rk) {
-         switch (kk.kind) {
-           case "heading":
-             return kk.level <= 2 ? (0, Qk.jsx)("h3", {
-               children: ck(kk.text)
-             }, Rk) : (0, Qk.jsx)("h4", {
-               children: ck(kk.text)
-             }, Rk);
-           case "paragraph":
-             return (0, Qk.jsx)("p", {
-               children: ck(kk.text)
-             }, Rk);
-           case "list":
-             return (0, Qk.jsx)(rk.Fragment, {
-               children: yk(kk.items, kk.ordered)
- ... (34 more removed lines; see GitHub link above)
+     }
+ 
+     function DE(EE) {
+       var mE;
+       null !== (mE = OE) && void 0 !== mE && mE(EE) && (pE = {
+         ...EE
+       })
+     }
+     const qE = 1;
+ 
+     function CE() {
+       return function(EE, mE) {
+         return null === EE ? mE : null === mE ? EE : Math.min(EE, mE)
+       }("undefined" === typeof location ? null : function(EE) {
+         const mE = new URLSearchParams(EE).get("renderDistanceMax");
+         if (null === mE || !/^\d{1,2}$/.test(mE)) return null;
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L893-L907` → after: `L165-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L165-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/122.js#L165-L194) · [Before (L893-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/122.js#L893-L907)

```diff
- 
-       function Ak(kk) {
-         let {
-           markdown: Rk
-         } = kk, jk = 0;
-         return (0, Qk.jsx)("div", {
-           className: "StudioAiAnswerText",
-           children: (0, Yk.E)(Rk).map(((kk, Rk) => {
-             if ("list" !== kk.kind || !kk.ordered) return jk = 0, Uk(kk, Rk);
-             const Yk = jk + 1;
-             return jk += kk.items.length, (0, Qk.jsx)(rk.Fragment, {
-               children: yk(kk.items, !0, Yk)
-             }, Rk)
-           }))
-         })
+     }
+ 
+     function cE(EE, mE) {
+       return null === mE ? EE : IE(null !== EE && void 0 !== EE ? EE : {
+         horizontal: 1 / 0,
+         vertical: 1 / 0
+       }, mE)
+     }
+   },
+   7858: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => DE,
+       f: () => pE,
+       i: () => UE
+     });
+     var uE = XE(4218),
+ ... (14 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L909-L3925` → after: `L196-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L196-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/122.js#L196-L206) · [Before (L909-L3925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/122.js#L909-L3925)

```diff
-     },
-     7939: (kk, Rk, jk) => {
-         jk.r(Rk), jk.d(Rk, {
-           default: () => Ru
-         });
-         var rk = jk(76),
-           Yk = jk(2044),
-           Qk = jk(1383),
-           wk = jk.n(Qk),
-           Tk = jk(1356),
-           ck = jk(446),
-           yk = jk(460),
-           Uk = jk(782),
-           Ak = jk(472),
-           Ck = jk(2069),
-           Ek = jk(1348),
- ... (3001 more removed lines; see GitHub link above)
+     }
+ 
+     function DE(EE) {
+       const mE = OE.d[255 & EE];
+       if (void 0 === mE) return;
+       const XE = EE >>> 8 & 255,
+         pE = {
+           action: mE,
+           down: 0 !== (XE & uE.e.Down),
+           flags: XE,
+           press: EE >>> 16
```

#### 7. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L3927-L32686` → after: `L208-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L208-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/122.js#L208-L280) · [Before (L3927-L32686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/122.js#L3927-L32686)

```diff
- 
-         function QY(kk) {
-           let {
-             layout: Rk,
-             view: jk,
-             hover: rk,
-             edgeDraftFromKey: Yk,
-             draftPath: Qk,
-             draftTarget: Tk,
-             isDraftTargetValid: ck,
-             onItemPointerEnter: yk,
-             onItemPointerLeave: Uk
-           } = kk;
-           const Ak = (kk, Rk) => null !== rk && ("node" === rk.kind ? kk.fromKey === rk.key || kk.toKey === rk.key : rk.edgeIndex === Rk),
-             Ck = kk => {
-               if (null === rk) return !1;
- ... (28744 more removed lines; see GitHub link above)
+       for (const uE of lE) uE(pE)
+     }
+   },
+   43767: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => OE,
+       e: () => pE
+     });
+     let uE = null;
+ 
+     function OE(EE, mE) {
+       uE = {
+         conn: EE,
+         reason: mE
+       }
+     }
+ ... (57 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/123.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/123.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496)

#### 1. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/123.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/123.js#L4-L6)

```diff
-   7769: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       default: () => rk
+   9657: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => DE
```

#### 2. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L8-L4681` → after: `L8-L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L8-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/123.js#L8-L1181) · [Before (L8-L4681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/123.js#L8-L4681)

```diff
-     const rk = String.raw`export interface GameApi {
- 		/** The ID of the player running the code.
- 		 *
- 		 * Lobby code usually has nobody running it, so this is null.
- 		 */
- 		myId: string | null
- 		/** The position of the code block or press to code board */
- 		thisPos: [number, number, number]
- 		/** The owner of the current custom lobby */
- 		lobbyOwnerId: string | null
- 		/**
-  * Get position of a player / entity.
-  * @param entityId
-  */
- getPosition(entityId: EntityId): Pos
- /**
- ... (4658 more removed lines; see GitHub link above)
+     XE(9659);
+     var uE = XE(1530),
+       OE = XE(2317),
+       pE = XE(1412);
+     const lE = "help@bloxd.io";
+ 
+     function UE(EE, mE, XE) {
+       return "deletionPending" === XE.reason ? EE("creatorMonetise:heldDeletionPending") : null === XE.until ? EE("creatorMonetise:heldBanned") : EE("creatorMonetise:heldBannedUntil", {
+         date: (0, uE.e)(mE, "creatorMonetise:heldBannedUntil", XE.until, {
+           dateStyle: "medium"
+         })
+       })
+     }
+ 
+     function DE(EE) {
+       let {
+ ... (1158 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/124.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/124.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c)

#### 1. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L2)

```diff
- export const ids = [124];
+ export const ids = [124, 700];
```

#### 2. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L4)

```diff
-   7847: (kk, Rk, jk) => {
+   54337: (EE, mE, XE) => {
```

#### 3. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L6-L7` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L6-L12) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L6-L7)

```diff
-       c: () => Dk,
-       e: () => bk
+       d: () => LE,
+       h: () => cE,
+       k: () => IE,
+       o: () => qE,
+       s: () => lE,
+       w: () => CE,
+       z: () => UE
```

#### 4. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L9-L19` → after: `L14-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L14-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L14-L46) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L9-L19)

```diff
-     var rk = jk(1383),
-       Yk = jk.n(rk),
-       Qk = jk(76),
-       wk = jk(1528),
-       Tk = jk(7851),
-       ck = jk(2571),
-       yk = jk(4311),
-       Uk = jk(7853),
-       Ak = jk(1413);
-     const Ck = new WeakMap;
-     let Ek = 0;
+     var uE = XE(86),
+       OE = XE(54299),
+       pE = XE(54309);
+     const lE = new class {
+       constructor() {
+         this.status = null, this.listeners = new Set, this.statusRequest = new OE.ServerBotStatusRequest("/ai-helper/bot-xd/status", "Bot.xd", (EE => {
+           this.setStatus(EE)
+         }), (() => {
+           this.setStatus(null)
+         })), this.getStatus = () => this.status, this.subscribe = EE => (this.listeners.add(EE), () => {
+           this.listeners.delete(EE)
+         })
+       }
+       setStatus(EE) {
+         this.status = EE;
+         for (const mE of this.listeners) mE()
+ ... (17 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L22-L23` → after: `L49-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L49-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L49-L61) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L22-L23)

```diff
-       let Rk = Ck.get(kk);
-       return void 0 === Rk && (Rk = Ek++, Ck.set(kk, Rk)), Rk
+       var mE;
+       let XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       switch (EE.availability) {
+         case "guest":
+           return "Sign in and play for a week to use Bot.xd.";
+         case "tooNew":
+           return `Bot.xd unlocks in ${(0,pE.d)((null!==(mE=EE.availableFrom)&&void 0!==mE?mE:XE)-XE)}.`;
+         case "noUsageLeft":
+           return `You've used this week's Bot.xd usage.${DE(EE,XE)}`;
+         case "ok":
+         case "unavailable":
+           return null
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L27-L40` → after: `L65-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L65-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L65-L77) · [Before (L27-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L27-L40)

```diff
-       let {
-         piece: Rk
-       } = kk;
-       return "space" === Rk.kind ? (0, Ak.jsx)(Ak.Fragment, {
-         children: Rk.text
-       }) : (0, Ak.jsx)("span", {
-         className: "DialogueWord",
-         style: {
-           "--word-delay": `${Rk.delayMs}ms`
-         },
-         children: (0, Ak.jsx)(Tk.d, {
-           text: "icon" === Rk.kind ? `[[${Rk.icon}]]` : Rk.text
-         })
-       })
+       var mE;
+       let XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       switch (EE.availability) {
+         case "guest":
+           return !0;
+         case "tooNew":
+           return (null !== (mE = EE.availableFrom) && void 0 !== mE ? mE : 0) > XE;
+         case "noUsageLeft":
+           return EE.resetsAt > XE;
+         case "ok":
+         case "unavailable":
+           return !1
+       }
```

#### 7. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L44-L66` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L81) · [Before (L44-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L44-L66)

```diff
-       let {
-         display: Rk
-       } = kk;
-       const {
-         selectedLanguage: jk
-       } = (0, wk.D)(), rk = (0, Qk.useMemo)((() => (0, Uk.d)((0, Uk.e)(Rk).plan.pieces)), [Rk, jk.code]);
-       return (0, Ak.jsxs)("div", {
-         className: Yk()("Dialogue", {
-           DialogueAnimateIn: !1 !== Rk.animateIn
-         }),
-         children: [Rk.speakerName && (0, Ak.jsx)(ck.e, {
-           text: Rk.speakerName,
-           className: "DialogueSpeaker"
-         }), (0, Ak.jsx)("p", {
-           className: "DialogueLine",
-           children: rk.map(((kk, Rk) => 1 === kk.length && "space" === kk[0].kind ? kk[0].text : (0, Ak.jsx)("span", {
- ... (7 more removed lines; see GitHub link above)
+       return `This needs more Bot.xd usage than you have left. Start a new chat or ask in fewer words.${DE(EE,arguments.length>1&&void 0!==arguments[1]?arguments[1]:Date.now())}`
```

#### 8. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L92-L116` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L85) · [Before (L92-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L92-L116)

```diff
-       let {
-         text: Rk
-       } = kk;
-       const jk = [];
-       let Tk = "";
-       return (0, Yk.sc)(Rk).forEach(((kk, Rk) => {
-         if ("string" === typeof kk || !(0, Qk.g)(kk.icon)) return void(Tk += "string" === typeof kk ? kk : kk.icon);
-         const Yk = Math.max(0, Tk.trimEnd().search(/\S{1,12}$/));
-         jk.push((0, wk.jsxs)(rk.Fragment, {
-           children: [Tk.slice(0, Yk), (0, wk.jsxs)("span", {
-             className: "InlineIconTextGlue",
-             children: [Tk.slice(Yk), (0, wk.jsx)("span", {
-               className: "InlineIconTextIcon",
-               role: "img",
-               "aria-label": kk.icon,
-               children: (0, wk.jsx)(Qk.c, {
- ... (9 more removed lines; see GitHub link above)
+       return "guest" === (null === EE || void 0 === EE ? void 0 : EE.availability) ? "Log in to use Bot.xd." : null
```

#### 9. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L505-L531` → after: `L89-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L89-L91) · [Before (L505-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L505-L531)

```diff
-       let {
-         qte: Rk
-       } = kk;
-       switch (Rk.type) {
-         case "progressBar":
-           return (0, Tk.jsx)(ck, {
-             initialParameters: Rk.parameters
-           });
-         case "timedClick":
-           return (0, Tk.jsx)(Ck, {
-             initialParameters: Rk.parameters
-           });
-         case "gravityBar":
-           return (0, Tk.jsx)(Ek, {
-             initialParameters: Rk.parameters
-           });
- ... (11 more removed lines; see GitHub link above)
+       var mE, XE;
+       const uE = null === EE ? "" : null !== (mE = qE(EE)) && void 0 !== mE ? mE : "ok" === EE.availability ? (0, pE.t)(EE) : "";
+       return null !== (XE = cE(EE)) && void 0 !== XE ? XE : `Bloxd's own AI. ${uE}`.trim()
```

#### 10. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L551` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L94) · [Before (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L551)

```diff
-   7779: (kk, Rk, jk) => {
+   54292: (EE, mE, XE) => {
```

#### 11. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L553-L554` → after: `L96-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L96-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L96-L105) · [Before (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L553-L554)

```diff
-       c: () => Tk,
-       d: () => ck
+       b: () => eE,
+       f: () => PE,
+       h: () => hE,
+       k: () => yE,
+       l: () => oE,
+       p: () => JE,
+       s: () => bE,
+       t: () => AE,
+       v: () => ME,
+       z: () => HE
```

#### 12. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L556-L563` → after: `L107-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L107-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L107-L147) · [Before (L556-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L556-L563)

```diff
-     var rk = jk(76),
-       Yk = jk(1663),
-       Qk = jk(7784);
-     const wk = {
-         getState: () => Qk.d.getCurrentState(),
-         onFrame: Yk.X
-       },
-       Tk = (0, rk.createContext)(wk);
+     XE(1562);
+     var uE = XE(54252);
+     XE(54297);
+     const OE = 6e4;
+     new class {
+       constructor() {
+         this.calls = new Map, this.fullUntil = new Map
+       }
+       record(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+         this.calls.set(EE, [...this.recent(EE, mE), mE])
+       }
+       markFull(EE) {
+         var mE;
+         let XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now(),
+           uE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+ ... (25 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L565-L566` → after: `L149-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L149-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L149-L156) · [Before (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L565-L566)

```diff
-     function ck() {
-       return (0, rk.useContext)(Tk)
+     function pE(EE) {
+       return EE > 36e5
+     }
+ 
+     function lE(EE, mE) {
+       var XE;
+       const uE = null === (XE = EE.headers.get(mE)) || void 0 === XE ? void 0 : XE.trim();
+       return void 0 !== uE && /^\d+$/.test(uE) ? Number(uE) : null
```

#### 14. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L596-L598` → after: `L160-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L160-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L160-L166) · [Before (L596-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L596-L598)

```diff
-       let Rk = 2166136261;
-       for (let jk = 0; jk < kk.length; jk++) Rk ^= kk.charCodeAt(jk), Rk = Math.imul(Rk, 16777619);
-       return (Rk >>> 0) / 4294967295 * 2 - 1
+       var mE;
+       const XE = null !== (mE = lE(EE, "retry-after")) && void 0 !== mE ? mE : lE(EE, "ratelimit-reset");
+       return null === XE ? null : 1e3 * XE
+     }
+ 
+     function DE(EE, mE) {
+       return `${function(EE){var mE;if("string"===typeof EE)return EE;if(429!==EE.status)return`http-${EE.status}`;if(pE(null!==(mE=UE(EE))&&void 0!==mE?mE:0))return"yearly-limit";const XE=lE(EE,"retry-after");return null===XE?"busy":`busy-ra${XE}`}(mE)}__${EE.replace(/[^A-Za-z0- … [truncated]
```

#### 15. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L603-L611` → after: `L192-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L192-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L192-L199) · [Before (L603-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L603-L611)

```diff
-       if (dk.test(kk)) return 1;
-       const jk = kk.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
-         rk = jk.replace(/[^0-9]/g, "");
-       if (rk.length > 0 && !/\p{L}/u.test(jk)) return Math.min(rk.length, 4);
-       const Yk = null !== (Rk = jk.match(Sk)) && void 0 !== Rk ? Rk : [];
-       if (0 === Yk.length) {
-         var Qk, wk;
-         const kk = null !== (Qk = null === (wk = jk.match(/\p{L}/gu)) || void 0 === wk ? void 0 : wk.length) && void 0 !== Qk ? Qk : 0;
-         return 0 === kk ? 0 : Math.min(Math.max(1, Math.round(kk / 2.5)), Ek)
+       return {
+         format: null !== (mE = EE.callFormat) && void 0 !== mE ? mE : "simple",
+         nativeTools: !0 === EE.nativeTools
+       }
+     }
+     class eE extends Error {
+       constructor(EE, mE) {
+         super(`World Code AI ${EE}`), this.reason = EE, this.why = mE
```

#### 16. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L619` → after: `L204-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L204-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L204-L227) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L619)

```diff
-       return kk.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
+       switch (EE) {
+         case "busy":
+           return "Bot.xd is busy right now.";
+         case "tooLarge":
+         case "failed":
+           return "The AI couldn't answer this time. Try again, or ask in fewer words.";
+         case "timeout":
+           return "Bot.xd was thinking for too long and timed out.";
+         case "turnedAway":
+           return "Bot.xd was unable to answer.";
+         case "unavailable":
+           return "Bot.xd (free) can't answer for now.";
+         case "checkUnavailable":
+           return "The safety check isn't available right now."
+       }
+     }
+ ... (8 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L623-L624` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L231) · [Before (L623-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L623-L624)

```diff
-       const Rk = kk.replace(/[^\p{L}]/gu, "");
-       return Rk.length >= 2 && Rk === Rk.toUpperCase() && Rk !== Rk.toLowerCase()
+       return "mcp" === EE ? "simple" : EE
```

#### 18. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L627-L704` → after: `L234-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L234-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L234-L273) · [Before (L627-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L627-L704)

```diff
-     function pk(kk, Rk) {
-       var jk;
-       const Ek = Rk && (0, rk.j)(Rk),
-         Gk = null !== (jk = null === Ek || void 0 === Ek ? void 0 : Ek.syllableMs) && void 0 !== jk ? jk : rk.b,
-         Ik = function(kk) {
-           const Rk = [];
-           for (const rk of (0, Yk.sc)(kk))
-             if ("string" === typeof rk)
-               for (const kk of rk.split(/(\s+)/)) {
-                 if ("" === kk) continue;
-                 if (/^\s+$/.test(kk)) {
-                   Rk.push({
-                     kind: "space",
-                     text: kk
-                   });
-                   continue
- ... (62 more removed lines; see GitHub link above)
+     function JE(EE, mE, XE, uE) {
+       let OE = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+       return TE(EE, mE, XE, oE(uE), OE).answer
+     }
+ 
+     function TE(EE, mE, XE, OE, pE) {
+       const lE = XE.flatMap((EE => {
+         const mE = (0, cE.i)(EE.name, EE.args);
+         return null === mE ? [] : [(0, LE.n)((0, uE.c)(OE), mE.name, mE.args)]
+       }));
+       let UE = !1;
+       return 0 !== lE.length || 0 !== (0, cE.j)(EE, OE).length || EE.includes("```") || (lE.push(...pE ? [] : (0, cE.e)(mE, OE, qE.t)), UE = lE.length > 0), {
+         answer: [EE, ...lE].join("\n\n").trim(),
+         hasCallsFromReasoning: UE
+       }
+     }
+ ... (24 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L706` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L275) · [Before (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L706)

```diff
-           Fk += rk * Gk + (Lk.test(bk.text) ? wk : Bk.test(bk.text) ? Qk : 0)
+           mE(uE)
```

#### 20. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L727-L729` → after: `L281-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L281-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L281-L288) · [Before (L727-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L727-L729)

```diff
-       if ("string" === typeof kk) return kk;
-       const Rk = Fk.i.get().getCurrentLanguageCode();
-       return (0, zk.r)(Rk, kk.translationKey, (0, zk.o)(kk.params, Hk.e.shown))
+       return EE.map((EE => ({
+         type: "function",
+         function: {
+           name: EE.name,
+           description: EE.description,
+           parameters: EE.inputSchema
+         }
+       })))
```

#### 21. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L732-L737` → after: `L291-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L291-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L291-L311) · [Before (L732-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L732-L737)

```diff
-     function tk(kk) {
-       const Rk = void 0 === kk.voice ? null : (0, rk.l)(kk.voice),
-         jk = Rk && (0, rk.j)(Rk);
-       return {
-         plan: pk(Zk(kk.line), jk),
-         synth: jk
+     function HE(EE, mE, XE, uE, OE) {
+       var pE;
+       let lE = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         UE = mE;
+       var DE;
+       EE.nativeTools && lE && (UE = null !== (DE = function(EE) {
+         const mE = EE.trimStart(),
+           XE = CE.exec(mE),
+           uE = IE.exec(mE);
+         if (null === XE || null !== uE && uE.index < XE.index) return null;
+         const OE = mE.slice(XE.index + XE[0].length);
+         return "" === OE.trim() ? null : OE
+       }(UE)) && void 0 !== DE ? DE : UE);
+       UE = UE.replace(/<think>[\s\S]*?<\/think>/g, "").trim();
+       const qE = TE(UE, XE, uE, null !== (pE = EE.callFormat) && void 0 !== pE ? pE : "simple", OE);
+       return "" === qE.answer ? null : {
+ ... (5 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L742-L748` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L316-L317) · [Before (L742-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L742-L748)

```diff
-       const Rk = [];
-       let jk = [];
-       for (const [Yk, Qk] of kk.entries()) {
-         var rk;
-         "space" === Qk.kind && (" " !== Qk.text || "icon" !== (null === (rk = kk[Yk + 1]) || void 0 === rk ? void 0 : rk.kind)) ? (jk.length > 0 && Rk.push(jk), Rk.push([Qk]), jk = []) : jk.push(Qk)
-       }
-       return jk.length > 0 && Rk.push(jk), Rk
+       const mE = EE.trim();
+       return mE.length <= 400 && !/<tool_call|<function=|<\|channel\|>|```/.test(mE) && !/^\s*(?:\d+[.)]|[-*\u2022])\s/m.test(mE) && /^(?:I['\u2019]ll|I will|I['\u2019]m going to|We(?:['\u2019]ll| will| need to| should)|Let me(?! know)|Will|Need to)\s(?!not\b|never\b)[^.!?\n]*\b( … [truncated]
```

#### 23. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L751` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L320) · [Before (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L751)

```diff
-   7784: (kk, Rk, jk) => {
+   54297: (EE, mE, XE) => {
```

#### 24. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L753-L754` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L322) · [Before (L753-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L753-L754)

```diff
-       d: () => dk,
-       h: () => bk
+       d: () => CE
```

#### 25. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L756-L767` → after: `L324-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L324-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L324-L375) · [Before (L756-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L756-L767)

```diff
-     var rk = jk(1779),
-       Yk = jk(29);
-     var Qk = jk(472);
-     var wk = jk(776);
-     var Tk = jk(4281),
-       ck = jk(7786),
-       yk = jk(7809),
-       Uk = jk(7683);
-     class Ak {
-       constructor(kk, Rk, jk, rk, Yk, Qk) {
-         this.id = kk, this.type = Rk, this.parameters = jk, this.tearDownNotification = rk, this.onDonePromise = Yk, this.resolveRequest = Qk
-       }
+     var uE = XE(54302),
+       OE = XE(54299);
+     const pE = 15e3,
+       lE = uE.e;
+     let UE = [],
+       DE = 0,
+       qE = null;
+ 
+     function CE() {
+       DE += 1, IE()
+     }
+ 
+     function IE() {
+       qE ??= setTimeout((() => {
+         cE()
+       }), pE)
+ ... (36 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L771-L780` → after: `L378-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L378-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L378-L380) · [Before (L771-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L771-L780)

```diff
-       constructor(kk, Rk, jk, rk, Yk, Qk) {
-         this.id = kk, this.type = Rk, this.parameters = jk, this.resolveRequest = rk, this.onDonePromise = Yk, this.tearDownNotification = Qk, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.i … [truncated]
-         const wk = bk[Rk];
-         if (!wk) throw console.error(`No QTE implementation registered for type: ${Rk}`), new Error(`No QTE implementation registered for type: ${Rk}`);
-         this.implementation = new wk(jk, (kk => {
-           this.isCompleted = !0, this.resolveRequest(kk)
-         }), this.tearDownNotification), this.setupInputHandlers()
-       }
-       setupInputHandlers() {
-         this.mouseSub = Yk.l.subscribe("QTEMouseState", (kk => {
+       constructor(EE, mE, XE, OE) {
+         let pE;
+         this.path = EE, this.botName = mE, this.onStatus = XE, this.pending = null, uE.n.subscribe("userContextUpdated", (EE => {
```

#### 27. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L782` → after: `L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L382) · [Before (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L782)

```diff
-             isDown: Rk
+             whamm: mE
```

#### 28. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L784-L792` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L384) · [Before (L784-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L784-L792)

```diff
-           this.isCompleted || this.implementation.handleMouseInput(Rk)
-         })), this.stopInputActions = (0, yk.j)((kk => {
-           this.isCompleted || !Ck.has(kk.action) && !(0, yk.f)(kk) || this.implementation.handleMouseInput(kk.down)
-         })), this.tickSub = Yk.l.subscribe("noaTick", (kk => {
-           if (this.isCompleted) return;
-           const Rk = kk / 1e3;
-           this.implementation.handleTick(Rk)
-         })), this.stopShellTicks = (0, ck.v)((() => {
-           this.isCompleted || this.implementation.handleTick(Tk.r / 1e3)
+           void 0 !== pE && mE !== pE && OE(), pE = mE
```

#### 29. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L795-L806` → after: `L387-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L387-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L387-L395) · [Before (L795-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L795-L806)

```diff
-       cleanup() {
-         var kk, Rk;
-         this.mouseSub && (Yk.l.unsubscribe(this.mouseSub), this.mouseSub = null), null === (kk = this.stopInputActions) || void 0 === kk || kk.call(this), this.stopInputActions = null, null === (Rk = this.stopShellTicks) || void 0 === Rk || Rk.call(this), this.stopShellTicks = nu … [truncated]
-       }
-       async waitUntilDone() {
-         await this.onDonePromise
-       }
-       getState() {
-         return this.implementation.getState()
-       }
-       tearDown() {
-         this.isCompleted = !0, this.cleanup(), this.implementation.tearDown()
+       run() {
+         let {
+           fresh: EE
+         } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           fresh: !1
+         };
+         return EE && null !== this.pending ? this.pending.then((() => this.run())) : (this.pending ??= OE(this.path, {}).then((EE => (this.onStatus(EE), EE))).catch((EE => (console.warn(`AI Helper: ${this.botName}'s usage couldn't be checked`, EE), null))).finally((() => {
+           this.pending = null
+         })), this.pending)
```

#### 30. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L809-L1031` → after: `L398-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L398-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L398-L444) · [Before (L809-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L809-L1031)

```diff
-     const Gk = new rk.d,
-       Lk = new Map;
-     let Dk = null;
-     const bk = {
-       progressBar: class {
-         constructor(kk, Rk, jk) {
-           var rk, Yk, Qk, wk;
-           this.resolveRequest = Rk, this.tearDownNotification = jk, this.progress = 0, this.wQ = void 0, this.TQ = void 0, this.cQ = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
-           const Tk = kk;
-           this.wQ = null !== (rk = Tk.wQ) && void 0 !== rk ? rk : .075, this.TQ = null !== (Yk = Tk.TQ) && void 0 !== Yk ? Yk : 1, this.progress = null !== (Qk = Tk.QQ) && void 0 !== Qk ? Qk : 30, this.cQ = null !== (wk = Tk.cQ) && void 0 !== wk && wk, this.parameters = Tk
-         }
-         handleMouseInput(kk) {
-           kk && !this.isCompleted && (this.clickCount++, this.progress += this.TQ, this.progress >= 100 && this.complete(!0))
-         }
-         handleTick() {
-           if (!this.isCompleted)
- ... (207 more removed lines; see GitHub link above)
+   },
+   54309: (EE, mE, XE) => {
+     XE.d(mE, {
+       B: () => QE,
+       F: () => WE,
+       G: () => jE,
+       H: () => BE,
+       I: () => yE,
+       L: () => sE,
+       N: () => AE,
+       O: () => PE,
+       c: () => ME,
+       d: () => fE,
+       g: () => LE,
+       h: () => gE,
+       i: () => xE,
+ ... (31 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1034` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L461) · [Before (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L1034)

```diff
-     };
+     }
```

#### 32. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1037-L1041` → after: `L464-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L464-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L464-L466) · [Before (L1037-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L1037-L1041)

```diff
-       (0, Uk.e)(Tk.w.Qte, Dk ? Tk.w.Qte : 0), Dk ? Yk.l.EA("qteStateUpdated", Dk.getState()) : Yk.l.EA("qteStateUpdated", {
-         type: null,
-         typeSpecificParameters: null,
-         isActive: !1
-       })
+       try {
+         window.localStorage.setItem(cE, "1")
+       } catch {}
```

#### 33. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1043-L1045` → after: `L468-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L468-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L468-L473) · [Before (L1043-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L1043-L1045)

```diff
-     class Ik {
-       constructor(kk, Rk) {
-         this.resultPromise = kk, this.tearDownQTE = Rk
+ 
+     function eE() {
+       try {
+         return "undefined" !== typeof window && "1" === window.sessionStorage.getItem(IE)
+       } catch {
+         return !1
```

#### 34. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1047-L1049` → after: `L475-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L475-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L475-L495) · [Before (L1047-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L1047-L1049)

```diff
-       static create(kk, Rk, jk) {
-         const rk = Promise.race([kk, Rk]);
-         return new Ik(rk, jk)
+     }
+     const AE = new class {
+       constructor() {
+         this.state = void 0, this.listeners = new Set, this.statusRequest = new UE.ServerBotStatusRequest("/ai-helper/super-bot-xd/status", DE, (EE => {
+           this.setStatus(EE)
+         }), (() => {
+           this.update({
+             status: null
+           })
+         })), this.getState = () => this.state, this.subscribe = EE => (this.listeners.add(EE), () => {
+           this.listeners.delete(EE)
+         }), this.state = {
+           picked: eE(),
+           status: null,
+           canBuySuperRank: null,
+           holdsSuperGems: null
+ ... (5 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1051-L1052` → after: `L497-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L497-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L497-L499) · [Before (L1051-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L1051-L1052)

```diff
-       async getResult() {
-         return await this.resultPromise
+       isAnswering() {
+         var EE;
+         return this.state.picked && "ok" === (null === (EE = this.state.status) || void 0 === EE ? void 0 : EE.availability)
```

#### 36. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1054-L1082` → after: `L501-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L501-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L501-L504) · [Before (L1054-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L1054-L1082)

```diff
-     }
-     class dk {
-       static queueQTE(kk, Rk, jk) {
-         let rk, Yk;
-         const Qk = new Promise((kk => {
-             rk = kk
-           })),
-           wk = new Promise((kk => {
-             Yk = () => {
-               kk("qteTornDown")
-             }
-           })),
-           Tk = Promise.race([Qk, wk]).then((() => {})),
-           ck = new Ak(kk, Rk, jk, Yk, Tk, rk);
-         return Lk.set(kk, ck), Gk.enqueue(ck), Dk || this.processNextQTE(), Ik.create(Qk, wk, Yk)
-       }
- ... (13 more removed lines; see GitHub link above)
+       gL() {
+         pE.m.select(null), this.update({
+           picked: !0
+         })
```

#### 37. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1084-L1087` → after: `L506-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L506-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L506-L509) · [Before (L1084-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L1084-L1087)

```diff
-       static cancelQTE(kk) {
-         if (Dk && Dk.id === kk) return Dk.tearDown(), Dk = null, Bk(), void this.processNextQTE();
-         const Rk = Lk.get(kk);
-         Rk && (Lk.delete(kk), Rk.tearDownNotification())
+       unpick() {
+         this.update({
+           picked: !1
+         })
```

#### 38. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1089-L1095` → after: `L511-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L511-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L511-L526) · [Before (L1089-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L1089-L1095)

```diff
-       static getCurrentState() {
-         return Dk ? Dk.getState() : {
-           type: null,
-           parameters: null,
-           state: null,
-           isActive: !1
-         }
+       setStatus(EE) {
+         const mE = this.state.picked && HE(EE, this.state) && LE(EE.provider);
+         this.update({
+           status: EE,
+           picked: mE
+         })
+       }
+       setCanBuySuperRank(EE) {
+         this.updateBuying({
+           canBuySuperRank: EE
+         })
+       }
+       setHoldsSuperGems(EE) {
+         this.updateBuying({
+           holdsSuperGems: EE
+         })
```

#### 39. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1097-L1100` → after: `L528-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L528-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L528-L551) · [Before (L1097-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L1097-L1100)

```diff
-       static reset() {
-         Dk && (Dk.tearDown(), Dk = null), Lk.forEach(((kk, Rk) => {
-           this.cancelQTE(Rk)
-         })), Gk.emptyQueue(), Lk.clear(), Bk()
+       updateBuying(EE) {
+         const {
+           status: mE
+         } = this.state, XE = {
+           ...this.state,
+           ...EE
+         };
+         this.update({
+           ...EE,
+           picked: this.state.picked && (null === mE || HE(mE, XE))
+         })
+       }
+       refresh(EE) {
+         return this.statusRequest.run(EE)
+       }
+       update(EE) {
+ ... (8 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1103-L1104` → after: `L561-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L561-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L561-L562) · [Before (L1103-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L1103-L1104)

```diff
-   },
-   7836: (kk, Rk, jk) => {
+     const oE = "Get Hyper Rank to use Super Bot.xd.";
+ 
```

#### 41. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1106` → after: `L564-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L564-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L564-L576) · [Before (L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L1106)

```diff
-       return `#${[0,1,2].map((Rk=>Math.round(Math.min(255,Math.max(0,kk[Rk]))).toString(16).padStart(2,"0"))).join("")}`
+       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       if (null === EE) return "Checking whether Super Bot.xd can answer for you\u2026";
+       switch (EE.availability) {
+         case "ok":
+           return null;
+         case "guest":
+         case "tooNew":
+           return oE;
+         case "noUsageLeft":
+           return EE.isSuper ? `You've used this week's Super Bot.xd usage. It comes back ${function(EE,mE){const XE=Math.ceil((EE-mE)/36e5);if(XE<=24)return XE<=1?"within the hour":`in ${XE} hours`;return`in ${fE(EE-mE)}`}(EE.resetsAt,mE)}.` : oE;
+         case "unavailable":
+           return "Super Bot.xd can't answer right now. Try again later."
+       }
```

#### 42. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1110` → after: `L580-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L580-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L580-L664) · [Before (L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L1110)

```diff
-       return [parseInt(kk.slice(1, 3), 16), parseInt(kk.slice(3, 5), 16), parseInt(kk.slice(5, 7), 16)]
+       return null !== EE && !EE.isSuper && "noUsageLeft" === EE.availability
+     }
+ 
+     function yE(EE, mE) {
+       var XE;
+       let {
+         canBuySuperRank: uE,
+         holdsSuperGems: OE
+       } = mE;
+       return (!1 !== uE || !0 === OE) && (null !== (XE = null === EE || void 0 === EE ? void 0 : EE.usagePointsPerGem) && void 0 !== XE ? XE : 0) > 0
+     }
+ 
+     function bE(EE, mE) {
+       return yE(EE, mE) && ("noUsageLeft" === EE.availability || "guest" === EE.availability || "tooNew" === EE.availability)
+     }
+ 
+ ... (69 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1117` → after: `L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L667) · [Before (L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L1117)

```diff
-   7862: (kk, Rk, jk) => {
+   54213: (EE, mE, XE) => {
```

#### 44. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1119-L1121` → after: `L669-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L669-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L669-L672) · [Before (L1119-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L1119-L1121)

```diff
-       b: () => Yk,
-       f: () => rk,
-       i: () => Qk,
+       B: () => DE,
+       c: () => cE,
+       e: () => LE,
+       g: () => UE,
```

#### 45. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1123` → after: `L674-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L674-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L674-L680) · [Before (L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L1123)

```diff
-       l: () => wk
+       k: () => oE,
+       m: () => AE,
+       n: () => PE,
+       r: () => CE,
+       t: () => JE,
+       w: () => eE,
+       x: () => qE
```

#### 46. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1125-L1264` → after: `L682-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L682-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L682-L689) · [Before (L1125-L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L1125-L1264)

```diff
-     const rk = ["sine", "triangle", "square", "sawtooth"],
-       Yk = 55,
-       Qk = {
-         soft: {
-           waveform: "sine",
-           pitchHz: 300,
-           glideSemitones: -.5,
-           durationMs: 80,
-           attackMs: 6,
-           releaseMs: 18,
-           lowpassHz: null,
-           volume: .6,
-           intonation: {
-             variationSemitones: 1.2,
-             declineSemitones: 1.5,
-             questionRiseSemitones: 3.5,
- ... (124 more removed lines; see GitHub link above)
+     var uE = XE(54087),
+       OE = XE.n(uE);
+     const pE = 10,
+       lE = 7;
+ 
+     function UE(EE, mE) {
+       return OE().isCallExpression(EE) && OE().isPropertyAccessExpression(EE.expression) && "api" === EE.expression.expression.getText(mE)
+     }
```

#### 47. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1267` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L692) · [Before (L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L1267)

```diff
-       return "string" !== typeof kk ? kk : Object.hasOwn(Qk, kk) ? Qk[kk] : null
+       return (null !== EE && void 0 !== EE && EE.isUnion() ? EE.types : EE ? [EE] : []).filter((EE => EE.isStringLiteral())).map((EE => EE.value))
```

#### 48. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1270-L1271` → after: `L695-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L695-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L695-L702) · [Before (L1270-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L1270-L1271)

```diff
-     function Tk(kk, Rk, jk) {
-       return Math.min(jk, Math.max(Rk, kk))
+     function qE(EE, mE) {
+       var XE;
+       const uE = EE.getPropertiesOfType(EE.getNonNullableType(mE)),
+         OE = null !== (XE = uE.find((EE => "color" === EE.name))) && void 0 !== XE ? XE : uE[0];
+       if (!OE) return;
+       const pE = EE.typeToString(EE.getNonNullableType(EE.getTypeOfSymbol(OE))),
+         lE = "color" === OE.name ? '"red"' : pE.includes("number") ? "1" : "boolean" === pE ? "true" : '"..."';
+       return `{ ${OE.name}: ${lE} }`
```

#### 49. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1275-L1295` → after: `L706-L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L706-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/124.js#L706-L732) · [Before (L1275-L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/124.js#L1275-L1295)

```diff
-       const Rk = Tk(kk.durationMs, 10, 500),
-         jk = Tk(kk.attackMs, 0, Rk),
-         {
-           intonation: Yk
-         } = kk;
-       return {
-         waveform: rk.includes(kk.waveform) ? kk.waveform : "sine",
-         pitchHz: Tk(kk.pitchHz, 20, 4e3),
-         glideSemitones: Tk(kk.glideSemitones, -24, 24),
-         durationMs: Rk,
-         attackMs: jk,
-         releaseMs: Tk(kk.releaseMs, 0, Rk - jk),
-         lowpassHz: null === kk.lowpassHz ? null : Tk(kk.lowpassHz, 20, 2e4),
-         volume: Tk(kk.volume, 0, 2),
-         intonation: {
-           variationSemitones: Tk(Yk.variationSemitones, 0, 6),
- ... (5 more removed lines; see GitHub link above)
+       const mE = EE.replace(/\s+/g, " ");
+       return mE.length > 40 ? `${mE.slice(0,37)}...` : mE
+     }
+ 
+     function IE(EE) {
+       return EE.isUnion() ? EE.types.every((EE => 0 !== (EE.flags & OE().TypeFlags.Object))) : 0 !== (EE.flags & OE().TypeFlags.Object)
+     }
+ 
+     function cE(EE, mE) {
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const uE = EE.getNonNullableType(mE);
+       if (uE.isUnion()) {
+         const mE = [...new Set(uE.types.map((mE => cE(EE, mE, XE))))];
+         return mE.length > lE ? `${mE.slice(0,lE).join(" or ")} or ...` : mE.join(" or ")
+       }
+       if (uE.isStringLiteral()) return `"${uE.value}"`;
+ ... (11 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/125.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/125.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c)

#### 1. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/125.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/125.js#L2)

```diff
- export const ids = [125, 126];
+ export const ids = [125];
```

#### 2. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/125.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/125.js#L4)

```diff
-   7802: (kk, Rk, jk) => {
+   7904: (EE, mE, XE) => {
```

#### 3. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L32-L55` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/125.js#L7) · [Before (L32-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/125.js#L32-L55)

```diff
-       dc: () => hk,
-       e: () => Mk,
-       eb: () => yk,
-       gc: () => Vk,
-       hb: () => Dk,
-       i: () => lk,
-       kb: () => Lk,
-       kc: () => uk,
-       m: () => Ok,
-       mc: () => Pk,
-       n: () => Gk,
-       nb: () => Zk,
-       oc: () => pk,
-       p: () => ak,
-       rb: () => Xk,
-       s: () => Wk,
- ... (8 more removed lines; see GitHub link above)
+       f: () => BE
```

#### 4. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L57-L363` → after: `L9-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/125.js#L9-L14) · [Before (L57-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/125.js#L57-L363)

```diff
-     const rk = 32,
-       Yk = 33.333333333333336,
-       Qk = {
-         AbiVersion: 0,
-         Status: 1,
-         LastError: 2,
-         ErrorCount: 3,
-         FrameIndex: 4,
-         TicksRun: 5,
-         TicksDropped: 6,
-         Alpha: 7,
-         NetOutPtr: 8,
-         NetOutLen: 9,
-         WorkerOutPtr: 10,
-         WorkerOutLen: 11,
-         EventsPtr: 12,
- ... (291 more removed lines; see GitHub link above)
+     var uE = XE(7912),
+       OE = XE(452);
+     const pE = 120,
+       lE = 260,
+       UE = 1.15,
+       DE = 1.2,
```

#### 5. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L365-L570` → after: `L16-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/125.js#L16-L18) · [Before (L365-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/125.js#L365-L570)

```diff
-       hk = {
-         UiText: 0,
-         Environment: 6,
-         Hud: 12,
-         Count: 19
-       },
-       gk = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShi … [truncated]
-       ek = {
-         SkyTable: 600,
-         SkyImagesReady: 601,
-         SkyTableHeaderBytes: 8,
-         SkyTableEntryBytes: 92,
-         SkyImagesReadyBytes: 32,
-         KindNone: 0,
-         KindCustom: 1,
-         KindEarth: 2,
- ... (190 more removed lines; see GitHub link above)
+       CE = 1.08,
+       IE = .8,
+       cE = .95,
```

#### 6. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L572-L705` → after: `L20-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L20-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/125.js#L20-L28) · [Before (L572-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/125.js#L572-L705)

```diff
-       kR = {
-         GameCodeMessage: 4,
-         NewOtherEntitySettings: 23,
-         NewClientOptions: 37,
-         Chat: 64,
-         ChatRemoved: 108,
-         UiRequestPopup: 8,
-         TaskProgress: 9,
-         CustomKillfeed: 15,
-         TopRightHelper: 24,
-         NewUiRequest: 51,
-         PlayerKilled: 61,
-         OverShopInfo: 43,
-         ShowShopTutorial: 76,
-         SetCookie: 0,
-         LeaveValues: 85,
- ... (118 more removed lines; see GitHub link above)
+       ME = "[\"')\\]\u300d\u300f\uff09]*",
+       eE = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${ME}$`),
+       AE = new RegExp(`[?\uff1f]${ME}$`),
+       PE = new RegExp(`[!\uff01]${ME}$`),
+       oE = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
+       JE = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
+       TE = new RegExp(`[${JE}]`),
+       yE = new RegExp(`[${JE}]|[^${JE}]+`, "g"),
+       bE = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;
```

#### 7. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L707-L708` → after: `L30-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L30-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/125.js#L30-L33) · [Before (L707-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/125.js#L707-L708)

```diff
-     function ck() {
-       return crypto.getRandomValues(new Uint32Array(Tk))
+     function HE(EE) {
+       let mE = 2166136261;
+       for (let XE = 0; XE < EE.length; XE++) mE ^= EE.charCodeAt(XE), mE = Math.imul(mE, 16777619);
+       return (mE >>> 0) / 4294967295 * 2 - 1
```

#### 8. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L731` → after: `L37-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L37-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/125.js#L37-L50) · [Before (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/125.js#L731)

```diff
-       return (kk.nametagsHidden ? qk.NametagsHidden : 0) | (kk.crouchToggle ? qk.CrouchToggle : 0) | (kk.bhopDisabled ? qk.BhopDisabled : 0) | (kk.disableBobbing ? qk.DisableBobbing : 0) | (kk.ezTowering ? qk.EzTowering | qk.EzTowerJump : 0) | (kk.ezBridging ? qk.EzBridging : 0)  … [truncated]
+       var mE;
+       if (TE.test(EE)) return 1;
+       const XE = EE.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
+         uE = XE.replace(/[^0-9]/g, "");
+       if (uE.length > 0 && !/\p{L}/u.test(XE)) return Math.min(uE.length, 4);
+       const OE = null !== (mE = XE.match(bE)) && void 0 !== mE ? mE : [];
+       if (0 === OE.length) {
+         var pE, lE;
+         const EE = null !== (pE = null === (lE = XE.match(/\p{L}/gu)) || void 0 === lE ? void 0 : lE.length) && void 0 !== pE ? pE : 0;
+         return 0 === EE ? 0 : Math.min(Math.max(1, Math.round(EE / 2.5)), LE)
+       }
+       const UE = XE.replace(/[^\p{L}]/gu, ""),
+         DE = OE.length > 1 && "e" === OE.at(-1) && UE.endsWith("e") && !UE.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(EE.replace(/[^\p{L}]/gu, ""));
+       return Math.min(OE.length - (DE ? 1 : 0), LE)
```

#### 9. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L770-L775` → after: `L54-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L54-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/125.js#L54-L59) · [Before (L770-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/125.js#L770-L775)

```diff
-       const Rk = {
-         off: 0,
-         lit: Ek.CellLight,
-         all: Ek.CellLight | Ek.CellLightUnlit
-       } [kk.cellLight];
-       return (kk.showFog ? Ek.ShowFog : 0) | (kk.lighting ? Ek.Lighting : 0) | (kk.chunkFade ? Ek.ChunkFade : 0) | Rk
+       return EE.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
+     }
+ 
+     function zE(EE) {
+       const mE = EE.replace(/[^\p{L}]/gu, "");
+       return mE.length >= 2 && mE === mE.toUpperCase() && mE !== mE.toLowerCase()
```

#### 10. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L823` → after: `L63-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L63-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/125.js#L63-L155) · [Before (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/125.js#L823)

```diff
-       return (kk | Rk << 8) >>> 0
+       var XE;
+       const LE = mE && (0, uE.k)(mE),
+         ME = null !== (XE = null === LE || void 0 === LE ? void 0 : LE.syllableMs) && void 0 !== XE ? XE : uE.c,
+         JE = function(EE) {
+           const mE = [];
+           for (const uE of (0, OE.Jc)(EE))
+             if ("string" === typeof uE)
+               for (const EE of uE.split(/(\s+)/)) {
+                 if ("" === EE) continue;
+                 if (/^\s+$/.test(EE)) {
+                   mE.push({
+                     kind: "space",
+                     text: EE
+                   });
+                   continue
+                 }
+ ... (77 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L827` → after: `L162-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L162-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/125.js#L162-L164) · [Before (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/125.js#L827)

```diff
-       return 255 & kk
+       if ("string" === typeof EE) return EE;
+       const mE = iE.c.get().getCurrentLanguageCode();
+       return (0, SE.s)(mE, EE.translationKey, (0, SE.r)(EE.params, sE.b.shown))
```

#### 12. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L831` → after: `L168-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L168-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/125.js#L168-L173) · [Before (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/125.js#L831)

```diff
-       return kk >>> 8
+       const mE = void 0 === EE.voice ? null : (0, uE.o)(EE.voice),
+         XE = mE && (0, uE.k)(mE);
+       return {
+         plan: QE(RE(EE.line), XE),
+         synth: XE
+       }
```

#### 13. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L835` → after: `L177-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L177-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/125.js#L177-L183) · [Before (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/125.js#L835)

```diff
-       return kk + 3 & -4
+       const mE = [];
+       let XE = [];
+       for (const [OE, pE] of EE.entries()) {
+         var uE;
+         "space" === pE.kind && (" " !== pE.text || "icon" !== (null === (uE = EE[OE + 1]) || void 0 === uE ? void 0 : uE.kind)) ? (XE.length > 0 && mE.push(XE), mE.push([pE]), XE = []) : XE.push(pE)
+       }
+       return XE.length > 0 && mE.push(XE), mE
```

#### 14. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L837-L849` → after: `L185-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L185-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/125.js#L185-L309) · [Before (L837-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/125.js#L837-L849)

```diff
-     const vk = 16777216,
-       fk = 20;
-     const ik = 8,
-       Vk = 8,
-       sk = 16777216,
-       uk = {
-         JobResult: 1,
-         WorkerStarted: 2,
-         WorkerLost: 3,
-         WorldgenResult: 4,
-         WorldgenStarted: 5,
-         WorldgenLost: 6
-       },
+   },
+   64401: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => om
+     });
+     var uE = XE(43748),
+       OE = XE(3930),
+       pE = XE(9793),
+       lE = XE(9704);
+     const UE = pE.m.map((EE => {
+         const mE = (0, pE.j)(EE.source, EE.reach).map((EE => lE.f[EE].id)),
+           XE = "water" === EE.family;
+         return Object.freeze({
+           name: EE.kind,
+           family: EE.family,
+           reach: EE.reach,
+ ... (109 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L851-L855` → after: `L311-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L311-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/125.js#L311-L316) · [Before (L851-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/125.js#L851-L855)

```diff
-         Ok: 0,
-         Refused: 1,
-         Trapped: 2,
-         NotHeld: 3,
-         HeapRefused: 4
+         power: [0, 0],
+         lift: 0,
+         spread: 0,
+         count: 1,
+         blendMode: OE.c.Standard,
+         soft: !1
```

#### 16. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L859-L860` → after: `L319-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L319-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/125.js#L319-L324) · [Before (L859-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/125.js#L859-L860)

```diff
-         Lost: 0,
-         Gone: 1
+         colours: yE,
+         alpha: 1,
+         size: [.08, .09],
+         life: [2, 2],
+         ...bE,
+         hold: .95
```

#### 17. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L863-L867` → after: `L327-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L327-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/125.js#L327-L330) · [Before (L863-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/125.js#L863-L867)

```diff
-         Init: 1,
-         Mesh: 2,
-         WorldgenSeed: 3,
-         Generate: 4,
-         Retire: 5
+         ...HE,
+         life: [JE, JE],
+         lift: -24,
+         hold: .7
```

#### 18. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L871` → after: `L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/125.js#L334) · [Before (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/125.js#L871)

```diff
-       return kk === gk.WorldgenSeed || kk === gk.Generate
+       return Math.sqrt(2 * (EE / 4 - TE) / 24)
```

#### 19. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L873-L923` → after: `L336-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L336-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/125.js#L336-L341) · [Before (L873-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/125.js#L873-L923)

```diff
-     const Wk = 4,
-       Ok = 99,
-       Mk = {
-         PAIRS_MAX: 16,
-         FIXED_WORDS: 2,
-         PAIR_WORDS: 2,
-         WORDS_MAX: 34
-       },
-       kR = {
-         BYTES: 12,
-         WEBGPU: 1,
-         GL: 2,
-         WEBGPU_LOSSES_MAX: 2,
-         LOST: 0,
-         PIPELINE_FAILED: 1,
-         RESTORE_LOST: 2
- ... (35 more removed lines; see GitHub link above)
+ 
+     function zE(EE) {
+       const mE = lE.f[EE];
+       return 0 !== EE && !mE.model && !mE.Oc && !mE.transTex
+     }
+     const QE = [(0, ME.f)(0, ...yE), (0, ME.f)(.35, [228, 92, 24], [220, 84, 22]), (0, ME.f)(.85, [206, 70, 18], [198, 64, 16]), (0, ME.f)(1, [196, 62, 16], [188, 56, 14])],
```

#### 20. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L925-L926` → after: `L343-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L343-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/125.js#L343-L347) · [Before (L925-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/125.js#L925-L926)

```diff
-         Crit: 1,
-         HitSelf: 2
+         ...bE,
+         ramp: QE,
+         size: [.09, .12],
+         life: [.8, 1.4],
+         shrinkFrom: .82
```

#### 21. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L929-L931` → after: `L652-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L652-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/125.js#L652-L664) · [Before (L929-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/125.js#L929-L931)

```diff
-         KbParticles: 1,
-         Crit: 2,
-         Watched: 4
+         colours: [
+           [255, 205, 95],
+           [255, 120, 35]
+         ],
+         alpha: 1,
+         size: [.05, .09],
+         life: [1.2, 2.2],
+         power: [.5, 1],
+         lift: -.1,
+         spread: .3,
+         count: 1,
+         blendMode: OE.c.Add,
+         soft: !1
```

#### 22. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L934-L937` → after: `L667-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L667-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/125.js#L667-L679) · [Before (L934-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/125.js#L934-L937)

```diff
-         BYTES: 16,
-         STRING_TYPE_BYTES: 24,
-         STRING_TYPE: 65535,
-         ERROR: 65534
+         colours: [
+           [255, 185, 60],
+           [255, 85, 20]
+         ],
+         alpha: 1,
+         size: [.06, .11],
+         life: [.45, .8],
+         power: [1.6, 2.6],
+         lift: -9,
+         spread: .55,
+         count: 6,
+         blendMode: OE.c.Add,
+         soft: !1
```

#### 23. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L940-L943` → after: `L682-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L682-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/125.js#L682-L695) · [Before (L940-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/125.js#L940-L943)

```diff
-         None: 0,
-         Bytes: 1,
-         Msgpack: 2,
-         MsgpackBin: 3
+         colours: [
+           [72, 66, 64],
+           [46, 43, 43]
+         ],
+         alpha: [.35, .5],
+         size: [.18, .3],
+         life: [1.4, 2.2],
+         power: [.35, .6],
+         lift: .1,
+         spread: .15,
+         count: 1,
+         blendMode: OE.c.Standard,
+         soft: !1,
+         texture: "pixel_puff_6"
```

#### 24. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L947-L953` → after: `L698-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L698-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/125.js#L698-L703) · [Before (L947-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/125.js#L947-L953)

```diff
-         Activated: 1,
-         Error: 2,
-         Left: 3,
-         Closed: 4,
-         Held: 5,
-         Resumed: 6,
-         ResumeRefused: 7
+         ...um,
+         size: [.165, .3],
+         life: [2.2, 3.4],
+         power: [.3, .5],
+         lift: .08,
+         spread: .12
```

#### 25. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L955` → after: `L705-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L705-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/125.js#L705-L867) · [Before (L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/125.js#L955)

```diff
-       BR = 67108864;
+       pm = [.45, 0, .45],
+       lm = [.04, 0, .04],
+       Um = [.08, 0, .08],
+       Dm = [.35, 0, .35];
+ 
+     function qm(EE, mE) {
+       return Math.ceil((mE * EE.life[1] + 1) * EE.count)
+     }
+     const Cm = qm(mm, 4),
+       Im = qm(Xm, .5),
+       cm = qm(um, .5),
+       Lm = qm(Om, .6);
+ 
+     function Mm(EE, mE, XE, uE, OE, pE, lE) {
+       EE.xs[mE] = XE, EE.ys[mE] = uE, EE.zs[mE] = OE, EE.blockIds[mE] = pE, EE.surfaceYs[mE] = lE
+     }
+ ... (147 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L958-L960` → after: `L870-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L870-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/125.js#L870-L962) · [Before (L958-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/125.js#L958-L960)

```diff
-       for (const [Rk, jk] of Object.entries(rk.m))
-         if (jk === kk) return Rk;
-       return `Unknown${kk}`
+       const [
+         [mE, XE, uE],
+         [OE, pE, lE]
+       ] = EE.colours, [UE, DE] = "number" === typeof EE.alpha ? [EE.alpha, EE.alpha] : EE.alpha, qE = {
+         minColor: [mE, XE, uE, UE],
+         maxColor: [OE, pE, lE, DE]
+       }, CE = [{
+         timeFraction: 0,
+         ...qE
+       }];
+       return EE.hold && CE.push({
+         timeFraction: EE.hold,
+         ...qE
+       }), CE.push({
+         timeFraction: 1,
+         minColor: [mE, XE, uE, 0],
+ ... (77 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L964-L973` → after: `L982-L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L982-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/125.js#L982-L1008) · [Before (L964-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/125.js#L964-L973)

```diff
-       return {
-         status: kk[rk.K.Status],
-         lastError: kk[rk.K.LastError],
-         lastErrorDetail: kk[rk.K.LastErrorDetail],
-         errorCount: kk[rk.K.ErrorCount],
-         frameIndex: kk[rk.K.FrameIndex],
-         tickIndex: kk[rk.K.TickIndex],
-         renderPending: kk[rk.K.RenderPending],
-         firstView: kk[rk.K.FirstView],
-         chunksCancelled: kk[rk.K.ChunksCancelled]
+       const mE = uE.f[EE];
+       return !!mE && EE !== uE.c && !mE.model && !mE.Oc && !1 !== mE.solid && !mE.RY
+     }
+     class DE {
+       constructor(EE) {
+         this.model = EE, this.reshapeOffsets = [...lE, [0, -1, 0]]
+       }
+       handles(EE) {
+         const mE = uE.f[EE];
+         return (null === mE || void 0 === mE ? void 0 : mE.model) === this.model && void 0 !== mE.attachedTop
+       }
+       affects(EE) {
+         return this.handles(EE) || UE(EE) || (0, pE.k)(uE.f[EE])
+       }
+       shape(EE, mE, XE, lE, DE) {
+         let qE = this.handles(EE(mE, XE + 1, lE)) ? OE.k : 0;
+ ... (11 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L977` → after: `L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/125.js#L1012) · [Before (L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/125.js#L977)

```diff
-   7795: (kk, Rk, jk) => {
+   7912: (EE, mE, XE) => {
```

#### 29. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L981` → after: `L1015-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L1015-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/125.js#L1015-L1018) · [Before (L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/125.js#L981)

```diff
-       d: () => Yk
+       d: () => uE,
+       g: () => pE,
+       k: () => DE,
+       o: () => lE
```

#### 30. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L983` → after: `L1020-L1159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L1020-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/125.js#L1020-L1159) · [Before (L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/125.js#L983)

```diff
-     var rk = jk(7800);
+     const uE = ["sine", "triangle", "square", "sawtooth"],
+       OE = 55,
+       pE = {
+         soft: {
+           waveform: "sine",
+           pitchHz: 300,
+           glideSemitones: -.5,
+           durationMs: 80,
+           attackMs: 6,
+           releaseMs: 18,
+           lowpassHz: null,
+           volume: .6,
+           intonation: {
+             variationSemitones: 1.2,
+             declineSemitones: 1.5,
+             questionRiseSemitones: 3.5,
+ ... (124 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L986` → after: `L1162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR1162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/125.js#L1162) · [Before (L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/125.js#L986)

```diff
-       return "none" !== kk
+       return "string" !== typeof EE ? EE : Object.hasOwn(pE, EE) ? pE[EE] : null
```

#### 32. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L989-L998` → after: `L1165-L1166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR1165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L1165-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/125.js#L1165-L1166) · [Before (L989-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/125.js#L989-L998)

```diff
-     function Qk(kk, Rk) {
-       if (!kk) return "none";
-       switch (Rk) {
-         case rk.T.Drawn:
-           return "drawn";
-         case rk.T.Paced:
-           return "paced";
-         default:
-           return "skipped"
-       }
+     function UE(EE, mE, XE) {
+       return Math.min(XE, Math.max(mE, EE))
```

#### 33. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L1002` → after: `L1170-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L1170-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/125.js#L1170-L1191) · [Before (L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/125.js#L1002)

```diff
-       return "drawn" === kk
+       const mE = UE(EE.durationMs, 10, 500),
+         XE = UE(EE.attackMs, 0, mE),
+         {
+           intonation: OE
+         } = EE;
+       return {
+         waveform: uE.includes(EE.waveform) ? EE.waveform : "sine",
+         pitchHz: UE(EE.pitchHz, 20, 4e3),
+         glideSemitones: UE(EE.glideSemitones, -24, 24),
+         durationMs: mE,
+         attackMs: XE,
+         releaseMs: UE(EE.releaseMs, 0, mE - XE),
+         lowpassHz: null === EE.lowpassHz ? null : UE(EE.lowpassHz, 20, 2e4),
+         volume: UE(EE.volume, 0, 2),
+         intonation: {
+           variationSemitones: UE(OE.variationSemitones, 0, 6),
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/126.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/126.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b)

#### 1. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L4-L55` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/126.js#L4-L13) · [Before (L4-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/126.js#L4-L55)

```diff
-   7802: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       Bb: () => Jk,
-       Bc: () => kR,
-       D: () => Tk,
-       Eb: () => gk,
-       Gb: () => mk,
-       H: () => rk,
-       K: () => Qk,
-       Kb: () => sk,
-       Lb: () => Nk,
-       M: () => Sk,
-       P: () => RR,
-       Pb: () => ik,
-       Q: () => Ck,
-       Rb: () => vk,
- ... (36 more removed lines; see GitHub link above)
+   7917: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       Howl: () => OE.Howl,
+       Howler: () => OE.Howler,
+       howlerOutput: () => DE,
+       howlerResumed: () => HE,
+       musicOutput: () => TE,
+       readyAudioContext: () => jE,
+       resumeHowler: () => bE,
+       whenAudioOutput: () => AE
```

#### 2. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L57-L598` → after: `L15-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L15-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/126.js#L15-L179) · [Before (L57-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/126.js#L57-L598)

```diff
-     const rk = 32,
-       Yk = 33.333333333333336,
-       Qk = {
-         AbiVersion: 0,
-         Status: 1,
-         LastError: 2,
-         ErrorCount: 3,
-         FrameIndex: 4,
-         TicksRun: 5,
-         TicksDropped: 6,
-         Alpha: 7,
-         NetOutPtr: 8,
-         NetOutLen: 9,
-         WorkerOutPtr: 10,
-         WorkerOutLen: 11,
-         EventsPtr: 12,
- ... (526 more removed lines; see GitHub link above)
+     var uE, OE = XE(7919),
+       pE = XE(1190),
+       lE = XE(7228);
+     const UE = OE.Howler,
+       DE = UE;
+ 
+     function qE() {
+       var EE, mE;
+       if (UE.ctx || !UE.usingWebAudio || "undefined" === typeof AudioContext || !(0, lE.h)()) return;
+       const XE = navigator.audioSession;
+       let uE;
+       "auto" === (null === XE || void 0 === XE ? void 0 : XE.type) && (XE.type = "ambient");
+       try {
+         uE = new AudioContext({
+           sampleRate: 44100
+         })
+ ... (149 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/127.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/127.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009)

#### 1. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/127.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/127.js#L2)

```diff
- export const ids = [126, 127];
+ export const ids = [126, 127, 248];
```

#### 2. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/127.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/127.js#L4)

```diff
-   45420: (kk, Rk, jk) => {
+   7917: (EE, mE, XE) => {
```

#### 3. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L6` → after: `L6-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L6-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/127.js#L6-L13) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/127.js#L6)

```diff
-       default: () => Qk
+       Howl: () => OE.Howl,
+       Howler: () => OE.Howler,
+       howlerOutput: () => DE,
+       howlerResumed: () => HE,
+       musicOutput: () => TE,
+       readyAudioContext: () => jE,
+       resumeHowler: () => bE,
+       whenAudioOutput: () => AE
```

#### 4. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8-L9` → after: `L15-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/127.js#L15-L19) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/127.js#L8-L9)

```diff
-     var rk = jk(45423),
-       Yk = jk.n(rk);
+     var uE, OE = XE(7919),
+       pE = XE(1190),
+       lE = XE(7228);
+     const UE = OE.Howler,
+       DE = UE;
```

#### 5. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11-L25805` → after: `L21-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L21-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/127.js#L21-L29) · [Before (L11-L25805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/127.js#L11-L25805)

```diff
-     function Qk(kk) {
-       var Rk = [],
-         jk = [],
-         rk = null;
- 
-       function Qk(jk, Yk) {
-         var Qk = rk[jk],
-           Tk = rk[Yk];
-         Qk && Tk && (function(kk, Rk, jk, rk) {
-           if (kk.GYk) return Rk.GYk ? function(kk, Rk) {
-             var jk = (kk[3] - kk[0]) / 2,
-               rk = (Rk[3] - Rk[0]) / 2,
-               Yk = kk[0] + jk - (Rk[0] + rk),
-               Qk = kk[2] + jk - (Rk[2] + rk),
-               wk = jk + rk;
-             return Yk * Yk + Qk * Qk <= wk * wk
- ... (25779 more removed lines; see GitHub link above)
+     function qE() {
+       var EE, mE;
+       if (UE.ctx || !UE.usingWebAudio || "undefined" === typeof AudioContext || !(0, lE.h)()) return;
+       const XE = navigator.audioSession;
+       let uE;
+       "auto" === (null === XE || void 0 === XE ? void 0 : XE.type) && (XE.type = "ambient");
+       try {
+         uE = new AudioContext({
+           sampleRate: 44100
```

#### 6. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L25811-L25831` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/127.js#L53) · [Before (L25811-L25831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/127.js#L25811-L25831)

```diff
-       const Rk = new Set,
-         jk = (kk, jk) => {
-           const rk = null === jk ? null : new Set(jk.map((kk => kk.toLowerCase())));
-           for (const Yk of kk.bones) {
-             const kk = Yk.name.toLowerCase();
-             (null === rk || rk.has(kk)) && Rk.add(kk)
-           }
-         };
-       for (const rk of kk.layers)
-         for (const kk of Tk(rk)) jk(kk, rk.bones);
-       for (const rk of kk.actions.values()) jk(rk.clip.clip, rk.bones);
-       return Rk
-     }
- 
-     function* wk(kk) {
-       for (const Rk of kk.layers) yield* ck(Rk);
- ... (5 more removed lines; see GitHub link above)
+       UE.ctx && UE.masterGain ? EE() : ME.push(EE)
```

#### 7. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L25834-L25921` → after: `L56-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L56-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/127.js#L56-L59) · [Before (L25834-L25921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/127.js#L25834-L25921)

```diff
-     function* ck(kk) {
-       for (const jk of [...kk.states.values(), kk.fallback])
-         for (const kk of null !== (Rk = null === jk || void 0 === jk ? void 0 : jk.children) && void 0 !== Rk ? Rk : []) {
-           var Rk;
-           yield kk.clip
-         }
-     }
-   },
-   45165: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => Tk
-     });
-     var rk = jk(45172),
-       Yk = jk(45125),
-       Qk = jk(44781),
-       wk = jk(45133);
- ... (72 more removed lines; see GitHub link above)
+     function PE() {
+       for (; UE._html5AudioPool.length < UE.html5PoolSize;) {
+         const EE = new Audio;
+         EE._unlocked = !0, UE._releaseHtml5Audio(EE)
```

#### 8. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L25923-L25987` → after: `L61-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L61-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/127.js#L61-L66) · [Before (L25923-L25987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/127.js#L25923-L25987)

```diff
-     }
-   },
-   45120: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => Ek,
-       d: () => Gk,
-       h: () => lk,
-       k: () => qk,
-       m: () => Bk,
-       o: () => Dk,
-       q: () => bk
-     });
-     var rk = jk(45125),
-       Yk = jk(45133);
-     const Qk = /^-?\d+(\.\d+f?)?$/,
-       wk = "{([",
- ... (49 more removed lines; see GitHub link above)
+       for (const mE of UE._howls)
+         if (!mE._webAudio)
+           for (const XE of mE._getSoundIds()) {
+             var EE;
+             const uE = null === (EE = mE._soundById(XE)) || void 0 === EE ? void 0 : EE._node;
+             uE && !uE._unlocked && (uE._unlocked = !0, uE.load())
```

#### 9. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26085-L26092` → after: `L69-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L69-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/127.js#L69-L115) · [Before (L26085-L26092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/127.js#L26085-L26092)

```diff
- 
-     function qk(kk) {
-       return "object" === typeof kk && null !== kk && !Array.isArray(kk)
-     }
-   },
-   45105: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => Tj
+     UE._setup = function() {
+       if (null === eE || void 0 === eE || eE.call(this), UE.ctx && UE.masterGain && ME.length > 0) {
+         const mE = ME;
+         ME = [];
+         for (const XE of mE) try {
+           XE()
+         } catch (EE) {
+           console.error("Audio output waiter failed", EE)
+         }
+       }
+     }, (0, lE.h)() && (UE._unlockAudio = () => {
+       const EE = UE.ctx;
+       if (UE._audioUnlocked || !EE) return;
+       UE.autoUnlock = !1;
+       const mE = EE.createBuffer(1, 1, 22050);
+       UE._scratchBuffer = mE;
+ ... (31 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26094-L26305` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/127.js#L117-L118) · [Before (L26094-L26305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/127.js#L26094-L26305)

```diff
-     const rk = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"67","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12},"armsFree":{"from":"aiming","sca … [truncated]
-       Yk = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Amphibious Buggy","inputs":{"turn":{"from":"turnRate","scale":1.625,"min":-4.5,"max":4.5,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6},"blur":{"from":"groundSpe … [truncated]
-       Qk = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Armored Car","inputs":{"turn":{"from":"turnRate","scale":1.688,"min":-3.4,"max":3.4,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6},"fwd_lag":{"from":"forwardSpee … [truncated]
-       wk = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Armour Collector","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":7.794,"offset":12.665,"min":43.86,"max":68.17,"rise":12,"fall":12},"armsFree":{"from … [truncated]
-       Tk = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Bear","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12}},"variables":{"swing":"swing","fac … [truncated]
-       ck = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Black Kart","inputs":{"turn":{"from":"turnRate","scale":1.406,"min":-5.3,"max":5.3,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6}},"variables":{"turn":"turn","fw … [truncated]
-       yk = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Blue Kart","inputs":{"turn":{"from":"turnRate","scale":1.406,"min":-5.3,"max":5.3,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6}},"variables":{"turn":"turn","fwd … [truncated]
-       Uk = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Bobino Musculino","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12},"armsFree":{"from":"ai … [truncated]
-       Ak = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Brown Kart","inputs":{"turn":{"from":"turnRate","scale":1.406,"min":-5.3,"max":5.3,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6}},"variables":{"turn":"turn","fw … [truncated]
-       Ck = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Camel","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12}},"variables":{"swing":"swing","hi … [truncated]
-       Ek = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Capitano Explovissimo","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12},"armsFree":{"from … [truncated]
-       Gk = JSON.parse('{"format_version":"1.8.0","animations":{"animation.car.front_roll":{"loop":true,"animation_length":1,"bones":{"FrontLeftWheel":{"rotation":["q.anim_time * 360",0,0]},"FrontRightWheel":{"rotation":["q.anim_time * 360",0,0]}}},"animation.car.back_roll":{"loop … [truncated]
-       Lk = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Cave Golem","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":7.336,"offset":11.92,"min":41.28,"max":64.16,"rise":12,"fall":12},"armsFree":{"from":"aimi … [truncated]
-       Dk = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"City Mini","inputs":{"turn":{"from":"turnRate","scale":1.625,"min":-5.3,"max":5.3,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6},"blur":{"from":"groundSpeed","mi … [truncated]
-       bk = JSON.parse('{"format_version":"1.8.0","animations":{"animation.cosmetic.furry_kitsune_tails":{"loop":true,"animation_length":2,"bones":{"KitsuneTail":{"rotation":{"0.0":{"post":[0,22.5,0],"lerp_mode":"catmullrom"},"1.0":{"post":[0,-22.5,0],"lerp_mode":"catmullrom"},"2. … [truncated]
-       Bk = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Cow","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12}},"variables":{"swing":"swing","hit_ … [truncated]
- ... (196 more removed lines; see GitHub link above)
+     let oE = 0;
+     const JE = null === (uE = UE._autoSuspend) || void 0 === uE ? void 0 : uE.bind(OE.Howler);
```

#### 11. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26308-L26445` → after: `L121-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L121-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/127.js#L121-L131) · [Before (L26308-L26445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/127.js#L26308-L26445)

```diff
-       return wj ??= (0, Yj.o)(Qj, "builtIn"), wj
-     }
-   },
-   45133: (kk, Rk, jk) => {
-     function rk(kk, Rk, jk) {
-       if ("+" !== kk && "-" !== kk && "*" !== kk && "/" !== kk) return null;
-       const rk = Rk.evaluate,
-         Yk = jk.evaluate,
-         Qk = jk.constant;
-       if (null !== Qk) {
-         if ("/" === kk) return 0 === Qk ? () => 0 : kk => rk(kk) / Qk;
-         if (void 0 !== Rk.query) {
-           const jk = Rk.query;
-           switch (kk) {
-             case "+":
-               return kk => kk.queries[jk] + Qk;
- ... (122 more removed lines; see GitHub link above)
+       jE();
+       const {
+         ctx: EE,
+         masterGain: mE
+       } = UE;
+       return EE && mE ? {
+         ctx: EE,
+         destination: mE,
+         holdAwake: EE => {
+           var mE, XE;
+           (oE += EE ? 1 : -1, EE) ? null === (mE = UE._autoResume) || void 0 === mE || mE.call(UE): null === (XE = UE._autoSuspend) || void 0 === XE || XE.call(UE)
```

#### 12. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26447-L26706` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/127.js#L133) · [Before (L26447-L26706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/127.js#L26447-L26706)

```diff
-         in_elastic: kk => 0 === kk || 1 === kk ? kk : -(2 ** (10 * (kk - 1))) * ck(kk - 1, .7),
-         out_elastic: kk => 0 === kk || 1 === kk ? kk : 2 ** (2 * kk * -10) * ck(2 * kk, .7) + 1,
-         in_out_elastic(kk) {
-           if (0 === kk || 1 === kk) return kk;
-           const Rk = 2 * kk - 1;
-           return 2 * kk < 1 ? 2 ** (10 * Rk) * ck(Rk, .65) * -.5 : 2 ** (-10 * Rk) * ck(Rk, .65) * .5 + 1
-         }
-       },
-       Uk = kk => ((kk + 180) % 360 + 180) % 360,
-       Ak = kk => ({
-         arity: 1,
-         apply: Rk => kk(Rk)
-       }),
-       Ck = kk => ({
-         arity: 2,
-         apply: (Rk, jk) => kk(Rk, jk)
- ... (244 more removed lines; see GitHub link above)
+         sleep: () => {
```

#### 13. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26708-L26863` → after: `L135-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L135-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/127.js#L135-L147) · [Before (L26708-L26863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/127.js#L26708-L26863)

```diff
-           const Yk = this.peek(),
-             Qk = Yk.kind === Hk.Operator ? dk.get(Yk.text) : void 0;
-           if (void 0 === Qk || Qk.precedence < kk) return Rk;
-           this.index++;
-           const wk = this.parseBinary(Qk.rightAssociative ? Qk.precedence : Qk.precedence + 1),
-             Tk = null !== (jk = rk(Yk.text, Rk, wk)) && void 0 !== jk ? jk : lk(Yk.text, Rk.evaluate, wk.evaluate);
-           Rk = this.compositeNode([Rk, wk], Tk)
-         }
-       }
-       parseUnary() {
-         const kk = this.peek();
-         if (kk.kind !== Hk.Operator || "-" !== kk.text && "+" !== kk.text && "!" !== kk.text) return this.parsePrimary();
-         this.index++, this.enterNesting();
-         const Rk = this.parseUnary();
-         this.depth--;
-         const jk = Rk.evaluate;
- ... (140 more removed lines; see GitHub link above)
+           if (oE > 0 || "suspending" === UE.state || "running" !== EE.state) return;
+           yE(), null === (mE = UE._autoSuspend) || void 0 === mE || mE.call(UE);
+           const XE = UE._suspendTimer;
+           if (null === XE || void 0 === XE) return;
+           clearTimeout(XE), UE._suspendTimer = null, UE.state = "suspending";
+           const uE = () => {
+             var EE, mE;
+             (UE.state = "suspended", UE._resumeAfterSuspend) && (delete UE._resumeAfterSuspend, null === (EE = UE._autoResume) || void 0 === EE || EE.call(UE), null === (mE = UE._autoSuspend) || void 0 === mE || mE.call(UE))
+           };
+           EE.suspend().then(uE, uE)
+         },
+         wake: bE
+       } : null
```

#### 14. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26880-L26881` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/127.js#L150-L151) · [Before (L26880-L26881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/127.js#L26880-L26881)

```diff
-     function wk(kk, Rk) {
-       return null !== Rk && void 0 !== Rk ? Rk : kk ? 0 : rk.e.ezBridgeGrowMs
+     function yE() {
+       UE._suspendTimer && (clearTimeout(UE._suspendTimer), UE._suspendTimer = null)
```

#### 15. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26890-L26897` → after: `L154-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L154-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/127.js#L154-L158) · [Before (L26890-L26897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/127.js#L26890-L26897)

```diff
-     function ck(kk, Rk, jk, rk, Yk) {
-       for (const [Qk, wk, ck] of Tk) {
-         if (Yk) {
-           const kk = Rk + .5 + .5 * Qk,
-             jk = rk + .5 + .5 * ck;
-           if (Qk * (Yk[0] - kk) + ck * (Yk[2] - jk) <= 0) continue
-         }
-         if (kk(Rk + Qk, jk + wk, rk + ck)) return !0
+     function bE() {
+       const EE = UE.ctx;
+       if (EE && "running" !== EE.state) {
+         if ("suspending" === UE.state) return UE._resumeAfterSuspend = !0, void EE.resume().catch((() => {}));
+         yE(), EE.resume().then(hE, (() => {}))
```

#### 16. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26922-L26935` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/127.js#L162-L163) · [Before (L26922-L26935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/127.js#L26922-L26935)

```diff
-     function Lk(kk, Rk, jk) {
-       let rk = 1 / 0;
-       for (let Yk = 0; Yk < 3; Yk++) {
-         if (0 === Rk[Yk]) continue;
-         const Qk = Rk[Yk] > 0 ? jk[Yk] + 1 : jk[Yk];
-         rk = Math.min(rk, (Qk - kk[Yk]) / Rk[Yk])
-       }
-       return rk
-     }
-     const Dk = Math.sqrt(3)
-   },
-   45562: (kk, Rk, jk) => {
-     function rk(kk) {
-       return void 0 !== kk && null !== kk && kk > 0 ? kk : void 0
+     function HE() {
+       "suspending" !== UE.state ? hE() : UE._resumeAfterSuspend = !0
```

#### 17. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26938-L26948` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/127.js#L166) · [Before (L26938-L26948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/127.js#L26938-L26948)

```diff
-     function Yk(kk, Rk) {
-       var jk, Yk;
-       const Qk = kk.msPerRound,
-         wk = rk(Rk.fireRate),
-         Tk = void 0 === wk ? void 0 : 60 / wk * 1e3,
-         ck = null !== Tk && void 0 !== Tk ? Tk : Qk,
-         yk = rk(Rk.fireRateWithHeldTouch),
-         Uk = void 0 === yk ? ck : 60 / yk * 1e3,
-         Ak = rk(Rk.cadenceMs),
-         Ck = null !== (jk = null !== (Yk = null !== Ak && void 0 !== Ak ? Ak : Tk) && void 0 !== Yk ? Yk : kk.cadenceMs) && void 0 !== jk ? jk : Qk,
-         Ek = void 0 !== (Gk = Rk.equipDelay) && null !== Gk && Gk >= 0 ? Gk : void 0;
+     function hE() {
```

#### 18. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L26950-L27567` → after: `L168-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L168-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/127.js#L168-L170) · [Before (L26950-L27567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/127.js#L26950-L27567)

```diff
-       const Lk = Rk => null !== Ek && void 0 !== Ek ? Ek : Rk || void 0 !== Ak ? void 0 : kk.equipDelay;
-       return {
-         mouseMs: ck,
-         touchMs: Uk,
-         cadenceMs: Ck,
-         mouseEquipDelay: Lk(void 0 !== wk),
-         touchEquipDelay: Lk(void 0 !== wk || void 0 !== yk)
-       }
-     }
- 
-     function Qk(kk, Rk) {
-       return Rk ? kk.touchMs : kk.mouseMs
-     }
-     jk.d(Rk, {
-       A: () => Yk,
-       d: () => ck,
- ... (602 more removed lines; see GitHub link above)
+       UE.state = "running";
+       for (const mE of UE._howls) mE._emit("resume");
+       null === (EE = UE._autoSuspend) || void 0 === EE || EE.call(UE)
```

#### 19. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27570-L27575` → after: `L173-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L173-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/127.js#L173-L175) · [Before (L27570-L27575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/127.js#L27570-L27575)

```diff
-     function Qk(kk) {
-       if (!jk.o(rk, kk)) {
-         var Rk = new Error("Cannot find module '" + kk + "'");
-         throw Rk.code = "MODULE_NOT_FOUND", Rk
-       }
-       return rk[kk]
+     function jE() {
+       var EE;
+       (UE.volume(), UE.ctx && UE.autoUnlock) && (null === (EE = UE._unlockAudio) || void 0 === EE || EE.call(UE))
```

#### 20. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27577-L27579` → after: `L177-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/127.js#L177-L179) · [Before (L27577-L27579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/127.js#L27577-L27579)

```diff
-     Yk.keys = function() {
-       return Object.keys(rk)
-     }, Yk.resolve = Qk, kk.exports = Yk, Yk.id = 44828
+     JE && (UE._autoSuspend = () => oE > 0 ? OE.Howler : JE()), Promise.all([XE.e(249), XE.e(248)]).then((() => XE(13247))).catch((EE => {
+       console.error("Button click sound failed to load", EE)
+     }))
```

#### 21. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27581-L27582` → after: `L181-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L181-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/127.js#L181-L194) · [Before (L27581-L27582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/127.js#L27581-L27582)

```diff
-   45539: kk => {
-     kk.exports = "data:font/ttf;base64,AAEAAAAPAIAAAwBwR0RFRvJw+uoAA0KIAAACPE9TLzITxQuEAAABeAAAAGBjbWFwwhPxPQAAGngAAEKmY3Z0ICkQEMoAAGwEAAAAqGZwZ21iLwN/AABdIAAADgxnYXNwAAAAEAADQoAAAAAIZ2x5ZnEZfskAAIWYAAJ5xmhlYWQdrwaIAAAA/AAAADZoaGVhAnQGnQAAATQAAAAkaG10eK3Lsr4AAAHYAAAYnmxvY2EG+iY0A … [truncated]
+   13247: (EE, mE, XE) => {
+     XE.r(mE);
+     var uE = XE(7917),
+       OE = XE(13256),
+       pE = XE(13259),
+       lE = XE(2302);
+     let UE = null;
+     (0, lE.d)((EE => {
+       UE ??= new uE.Howl({
+         src: [...(0, pE.k)("uiClick").src]
+       });
+       const mE = UE.play(OE.b);
+       (0, OE.f)(UE, .5 * EE, mE)
+     }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/128.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/128.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf)

#### 1. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/128.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/128.js#L2)

```diff
- export const ids = [128];
+ export const ids = [126, 128];
```

#### 2. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L4-L9` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/128.js#L4-L7) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/128.js#L4-L9)

```diff
-   12591: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => Tk,
-       i: () => Qk,
-       l: () => wk,
-       m: () => ck
+   38398: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       countDecodesAs: () => IE,
+       decodedAudio: () => cE
```

#### 3. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L11-L65` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/128.js#L9-L11) · [Before (L11-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/128.js#L11-L65)

```diff
-     var rk = jk(2633);
- 
-     function Yk() {
-       var kk, Rk;
-       return null !== (kk = null === (Rk = rk.c.get("_spectatorHud")) || void 0 === Rk ? void 0 : Rk.watchingId) && void 0 !== kk ? kk : null
-     }
- 
-     function Qk() {
-       return null !== Yk()
-     }
- 
-     function wk(kk) {
-       return function() {
-         Qk() || kk(...arguments)
-       }
-     }
- ... (39 more removed lines; see GitHub link above)
+     var uE = XE(6021),
+       OE = XE(7917);
+     const pE = OE.Howler,
```

#### 4. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L67-L117` → after: `L13-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L13-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/128.js#L13-L19) · [Before (L67-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/128.js#L67-L117)

```diff
- 
-     function Ek() {
-       return Uk
-     }
- 
-     function Gk(kk) {
-       const Rk = new Set(kk);
-       (0, Yk.d)(Rk, Uk) || (Uk = Rk, Qk.l.EA(wk, Uk))
-     }
- 
-     function Lk() {
-       return Ak
-     }
- 
-     function Dk(kk) {
-       0 === kk.size && 0 === Ak.size || (Ak = new Map(kk), Qk.l.EA(Tk, Ak))
- ... (35 more removed lines; see GitHub link above)
+     let UE = 0;
+     const DE = {
+         song: 0,
+         sound: 0
+       },
+       qE = new WeakMap,
+       CE = new WeakSet;
```

#### 5. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L120-L124` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/128.js#L22) · [Before (L120-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/128.js#L120-L124)

```diff
-       const jk = {
-         variation: kk,
-         itemName: Rk
-       };
-       Qk.l.EA(yk, jk)
+       return qE.set(EE, mE), EE
```

#### 6. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L128-L186` → after: `L26-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L26-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/128.js#L26-L29) · [Before (L128-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/128.js#L128-L186)

```diff
-       Gk([]), Dk(new Map), Bk([])
-     }
- 
-     function qk() {
-       return (0, rk.b)(wk, Ek)
-     }
- 
-     function nk() {
-       return (0, rk.b)(Tk, Lk)
-     }
- 
-     function Kk() {
-       return (0, rk.b)(ck, bk)
-     }
-   },
-   42088: (kk, Rk, jk) => {
- ... (43 more removed lines; see GitHub link above)
+       return {
+         bytes: UE,
+         songsDecoded: DE.song,
+         soundsDecoded: DE.sound
```

#### 7. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L191-L256` → after: `L34-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L34-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/128.js#L34-L58) · [Before (L191-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/128.js#L191-L256)

```diff
-       kk.preventDefault(), kk.stopPropagation()
-     }
- 
-     function Gk(kk) {
-       Ek(kk);
-       const Rk = document.activeElement;
-       Rk instanceof HTMLElement && Rk !== document.body && Rk.blur()
-     }
-     class Lk {
-       constructor(kk) {
-         this.getContainer = kk, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
-       }
-       setFade(kk, Rk) {
-         var jk;
-         if (!this.elements && Rk <= 0) return;
-         const {
- ... (50 more removed lines; see GitHub link above)
+       if (CE.has(EE)) return;
+       CE.add(EE);
+       const mE = 1 === EE.decodeAudioData.length,
+         XE = EE.decodeAudioData.bind(EE);
+       EE.decodeAudioData = (EE, uE, OE) => {
+         const CE = EE => {
+           const mE = pE._howls.filter((EE => "loaded" !== EE._state));
+           try {
+             null === uE || void 0 === uE || uE(EE)
+           } finally {
+             const XE = mE.find((EE => "loaded" === EE._state));
+             void 0 !== XE && "string" === typeof XE._src && function(EE, mE, XE) {
+               var uE;
+               UE += XE - (null !== (uE = lE.get(mE)) && void 0 !== uE ? uE : 0), lE.set(mE, XE);
+               const OE = qE.get(EE);
+               void 0 !== OE && DE[OE]++
+ ... (9 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L260-L324` → after: `L77-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L77-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/128.js#L77-L86) · [Before (L260-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/128.js#L260-L324)

```diff
-   42283: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       D: () => ck,
-       F: () => Uk,
-       e: () => rk,
-       g: () => Yk,
-       j: () => Ck,
-       l: () => Ak,
-       o: () => Tk,
-       s: () => Gk,
-       v: () => Lk,
-       z: () => yk
-     });
-     const rk = Math.PI / 2 - .001,
-       Yk = .0066 * Math.PI / 180,
-       Qk = 2 * Math.PI,
- ... (49 more removed lines; see GitHub link above)
+   7917: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       Howl: () => OE.Howl,
+       Howler: () => OE.Howler,
+       howlerOutput: () => DE,
+       howlerResumed: () => HE,
+       musicOutput: () => TE,
+       readyAudioContext: () => jE,
+       resumeHowler: () => bE,
+       whenAudioOutput: () => AE
```

#### 9. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L326-L340` → after: `L88-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L88-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/128.js#L88-L92) · [Before (L326-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/128.js#L326-L340)

```diff
-     var rk = jk(42283);
-     const Yk = -10 * Math.PI / 180,
-       Qk = 80 * Math.PI / 180,
-       wk = 10 * Math.PI / 180;
-     let Tk = 0,
-       ck = 0;
- 
-     function yk(kk, Rk, jk) {
-       const Yk = jk * rk.g;
-       Tk += kk * Yk, ck += Rk * Yk
-     }
- 
-     function Uk(kk) {
-       kk.dragHeading = Tk, kk.dragPitch = ck, Tk = 0, ck = 0
-     }
+     var uE, OE = XE(7919),
+       pE = XE(1190),
+       lE = XE(7228);
+     const UE = OE.Howler,
+       DE = UE;
```

#### 10. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L343-L387` → after: `L95-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L95-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/128.js#L95-L105) · [Before (L343-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/128.js#L343-L387)

```diff
-       Tk = 0, ck = 0
-     }
-     class Ck {
-       constructor() {
-         this.yaw = 0, this.pitch = 0, this.framePitch = 0
-       }
-       update(kk) {
-         var Rk, jk;
-         const Yk = null !== (Rk = kk.dragHeading) && void 0 !== Rk ? Rk : 0,
-           Qk = null !== (jk = kk.dragPitch) && void 0 !== jk ? jk : 0;
-         if (this.framePitch = 0, !Number.isFinite(Yk) || !Number.isFinite(Qk) || 0 === Yk && 0 === Qk) return;
-         this.yaw = (0, rk.D)(0, this.yaw + Yk);
-         const wk = Math.max(-Math.PI, Math.min(Math.PI, this.pitch + Qk));
-         this.framePitch = wk - this.pitch, this.pitch = wk
-       }
-       get turned() {
- ... (29 more removed lines; see GitHub link above)
+       var EE, mE;
+       if (UE.ctx || !UE.usingWebAudio || "undefined" === typeof AudioContext || !(0, lE.h)()) return;
+       const XE = navigator.audioSession;
+       let uE;
+       "auto" === (null === XE || void 0 === XE ? void 0 : XE.type) && (XE.type = "ambient");
+       try {
+         uE = new AudioContext({
+           sampleRate: 44100
+         })
+       } catch {
+         return
```

#### 11. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L390-L404` → after: `L110-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L110-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/128.js#L110-L123) · [Before (L390-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/128.js#L390-L404)

```diff
-   },
-   42571: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => wk,
-       f: () => Yk,
-       j: () => Qk,
-       l: () => rk,
-       m: () => Uk,
-       p: () => Ak,
-       s: () => ck
-     });
-     const rk = [0, 0, 1, 1],
-       Yk = [.42, 0, 1, 1],
-       Qk = [0, 0, .58, 1],
-       wk = [.42, 0, .58, 1];
+     UE._mobileUnloaded = !0;
+     const CE = UE.volume.bind(OE.Howler);
+     UE.volume = function() {
+       return qE(), CE(...arguments)
+     };
+     const IE = UE.mute.bind(OE.Howler);
+     UE.mute = EE => (qE(), IE(EE));
+     const cE = OE.Howl.prototype,
+       LE = cE.init;
+     cE.init = function(EE) {
+       return qE(), LE.call(this, EE)
+     };
+     let ME = [];
+     const eE = UE._setup;
```

#### 12. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L407-L413` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/128.js#L126) · [Before (L407-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/128.js#L407-L413)

```diff
-       return Math.min(1, Math.max(0, kk))
-     }
- 
-     function ck(kk, Rk, jk) {
-       const rk = 1 - jk,
-         Yk = jk * jk;
-       return 3 * (rk * rk) * jk * kk + 3 * rk * Yk * Rk + Yk * jk
+       UE.ctx && UE.masterGain ? EE() : ME.push(EE)
```

#### 13. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L416-L439` → after: `L129-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L129-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/128.js#L129-L132) · [Before (L416-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/128.js#L416-L439)

```diff
-     function yk(kk, Rk, jk) {
-       const rk = 1 - jk;
-       return 3 * (rk * rk) * kk + 6 * rk * jk * (Rk - kk) + 3 * (jk * jk) * (1 - Rk)
-     }
- 
-     function Uk(kk, Rk) {
-       const jk = Tk(kk);
-       if (0 === jk || 1 === jk) return jk;
-       const rk = Tk(Rk[0]),
-         Yk = Rk[1],
-         Qk = Tk(Rk[2]),
-         wk = Rk[3];
-       if (rk === Yk && Qk === wk) return jk;
-       let Uk = jk,
-         Ak = !1;
-       for (let Ck = 0; Ck < 8; Ck++) {
- ... (8 more removed lines; see GitHub link above)
+     function PE() {
+       for (; UE._html5AudioPool.length < UE.html5PoolSize;) {
+         const EE = new Audio;
+         EE._unlocked = !0, UE._releaseHtml5Audio(EE)
```

#### 14. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L441-L448` → after: `L134-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L134-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/128.js#L134-L149) · [Before (L441-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/128.js#L441-L448)

```diff
-       if (!Ak) {
-         let kk = 0,
-           Rk = 1;
-         Uk = jk;
-         for (let Yk = 0; Yk < 12; Yk++) {
-           const Yk = ck(rk, Qk, Uk);
-           if (Math.abs(Yk - jk) < 1e-6) break;
-           jk > Yk ? kk = Uk : Rk = Uk, Uk = (kk + Rk) / 2
+       for (const mE of UE._howls)
+         if (!mE._webAudio)
+           for (const XE of mE._getSoundIds()) {
+             var EE;
+             const uE = null === (EE = mE._soundById(XE)) || void 0 === EE ? void 0 : EE._node;
+             uE && !uE._unlocked && (uE._unlocked = !0, uE.load())
+           }
+     }
+     UE._setup = function() {
+       if (null === eE || void 0 === eE || eE.call(this), UE.ctx && UE.masterGain && ME.length > 0) {
+         const mE = ME;
+         ME = [];
+         for (const XE of mE) try {
+           XE()
+         } catch (EE) {
+           console.error("Audio output waiter failed", EE)
```

#### 15. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L451-L521` → after: `L152-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L152-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/128.js#L152-L179) · [Before (L451-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/128.js#L451-L521)

```diff
-       return ck(Yk, wk, Uk)
-     }
- 
-     function Ak(kk) {
-       switch (kk) {
-         case "linear":
-           return rk;
-         case "easeIn":
-           return Yk;
-         case "easeOut":
-           return Qk;
-         case "easeInOut":
-           return wk;
-         default:
-           return kk
-       }
- ... (55 more removed lines; see GitHub link above)
+     }, (0, lE.h)() && (UE._unlockAudio = () => {
+       const EE = UE.ctx;
+       if (UE._audioUnlocked || !EE) return;
+       UE.autoUnlock = !1;
+       const mE = EE.createBuffer(1, 1, 22050);
+       UE._scratchBuffer = mE;
+       const XE = new AbortController;
+       let uE = "afterPaint";
+       const OE = () => {
+           var uE;
+           if (UE._audioUnlocked) return;
+           null === (uE = UE._autoResume) || void 0 === uE || uE.call(UE);
+           const OE = EE.createBufferSource();
+           OE.buffer = mE, OE.connect(EE.destination), OE.start(0), EE.resume().catch((() => {})), OE.onended = () => {
+             OE.disconnect(0), UE._audioUnlocked = !0, XE.abort();
+             for (const EE of UE._howls) EE._emit("unlock")
+ ... (12 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L523-L532` → after: `L181-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L181-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/128.js#L181-L188) · [Before (L523-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/128.js#L523-L532)

```diff
-       for (const rk of wk) rk(Qk)
-     }
-   },
-   42216: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => Ek,
-       c: () => Ck,
-       e: () => Lk,
-       f: () => dk,
-       g: () => Ak
+       for (const pE of ["touchstart", "touchend"]) document.addEventListener(pE, DE, {
+         capture: !0,
+         signal: XE.signal
+       });
+       for (const pE of lE.c) document.addEventListener(pE, qE, {
+         capture: !0,
+         signal: XE.signal
+       })
```

#### 17. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L534-L547` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/128.js#L190-L191) · [Before (L534-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/128.js#L534-L547)

```diff
-     var rk = jk(21),
-       Yk = jk(4281),
-       Qk = jk(4290),
-       wk = jk(4292),
-       Tk = jk(4435),
-       ck = jk(29);
-     let yk = !1;
-     const Uk = [0, 0];
- 
-     function Ak(kk, Rk) {
-       if (yk = 0 !== kk || 0 !== Rk, (0, wk.b)() && yk) return !1;
-       const jk = (0, Qk.t)(Yk.j.Joystick, 0, kk, Rk, 0);
-       return jk && (Uk[0] = kk, Uk[1] = Rk), jk
-     }
+     let oE = 0;
+     const JE = null === (uE = UE._autoSuspend) || void 0 === uE ? void 0 : uE.bind(OE.Howler);
```

#### 18. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L550` → after: `L194-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L194-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/128.js#L194-L220) · [Before (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/128.js#L550)

```diff
-       return yk
+       jE();
+       const {
+         ctx: EE,
+         masterGain: mE
+       } = UE;
+       return EE && mE ? {
+         ctx: EE,
+         destination: mE,
+         holdAwake: EE => {
+           var mE, XE;
+           (oE += EE ? 1 : -1, EE) ? null === (mE = UE._autoResume) || void 0 === mE || mE.call(UE): null === (XE = UE._autoSuspend) || void 0 === XE || XE.call(UE)
+         },
+         sleep: () => {
+           var mE;
+           if (oE > 0 || "suspending" === UE.state || "running" !== EE.state) return;
+           yE(), null === (mE = UE._autoSuspend) || void 0 === mE || mE.call(UE);
+ ... (11 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L562-L563` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/128.js#L223-L224) · [Before (L562-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/128.js#L562-L563)

```diff
-     function Gk(kk) {
-       return kk.classList.contains("TouchKeyHit") && Dk() ? null : kk.firstElementChild
+     function yE() {
+       UE._suspendTimer && (clearTimeout(UE._suspendTimer), UE._suspendTimer = null)
```

#### 20. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L566-L572` → after: `L227-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L227-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/128.js#L227-L231) · [Before (L566-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/128.js#L566-L572)

```diff
-     function Lk(kk) {
-       return kk.classList.contains("TouchKeyHit") && !kk.classList.contains("CanvasZone") ? {
-         whole: !Dk(),
-         keyBox: null
-       } : {
-         whole: !1,
-         keyBox: bk(Gk(kk))
+     function bE() {
+       const EE = UE.ctx;
+       if (EE && "running" !== EE.state) {
+         if ("suspending" === UE.state) return UE._resumeAfterSuspend = !0, void EE.resume().catch((() => {}));
+         yE(), EE.resume().then(hE, (() => {}))
```

#### 21. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L577-L584` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/128.js#L236) · [Before (L577-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/128.js#L577-L584)

```diff
-       return document.documentElement.classList.contains(Tk.p)
-     }
- 
-     function bk(kk) {
-       return !(kk instanceof HTMLElement) || kk.offsetWidth <= 0 || kk.offsetHeight <= 0 ? null : {
-         width: kk.offsetWidth,
-         height: kk.offsetHeight
-       }
+       "suspending" !== UE.state ? hE() : UE._resumeAfterSuspend = !0
```

#### 22. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L587-L589` → after: `L239-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L239-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/128.js#L239-L243) · [Before (L587-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/128.js#L587-L589)

```diff
-     function Bk(kk, Rk) {
-       const jk = kk => Math.min(65535, Math.round(4 * kk));
-       return (jk(kk) | jk(Rk) << 16) >>> 0
+     function hE() {
+       var EE;
+       UE.state = "running";
+       for (const mE of UE._howls) mE._emit("resume");
+       null === (EE = UE._autoSuspend) || void 0 === EE || EE.call(UE)
```

#### 23. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L592-L597` → after: `L246-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L246-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/128.js#L246-L248) · [Before (L592-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/128.js#L592-L597)

```diff
-     function Ik(kk) {
-       return {
-         x: kk.left + kk.width / 2,
-         y: kk.top + kk.height / 2,
-         radius: Math.min(kk.width, kk.height) / 2
-       }
+     function jE() {
+       var EE;
+       (UE.volume(), UE.ctx && UE.autoUnlock) && (null === (EE = UE._unlockAudio) || void 0 === EE || EE.call(UE))
```

#### 24. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L599-L662` → after: `L250-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/128.js#L250-L251) · [Before (L599-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/128.js#L599-L662)

```diff
-     const dk = new class {
-       constructor(kk) {
-         this.write = kk, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
-       }
-       set(kk, Rk) {
-         let jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         Rk ? this.elements.set(kk, {
-           element: Rk,
-           hidden: jk
-         }) : this.elements.delete(kk), this.measureOne(kk)
-       }
-       measure() {
-         let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
-           left: this.canvasLeft,
-           top: this.canvasTop
-         };
- ... (48 more removed lines; see GitHub link above)
+     JE && (UE._autoSuspend = () => oE > 0 ? OE.Howler : JE()), Promise.all([XE.e(249), XE.e(248)]).then((() => XE(13247))).catch((EE => {
+       console.error("Button click sound failed to load", EE)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/129.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/129.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15)

#### 1. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/129.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/129.js#L2)

```diff
- export const ids = [129];
+ export const ids = [126, 128, 129];
```

#### 2. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L4` → after: `L4-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L4-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/129.js#L4-L297) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/129.js#L4)

```diff
-   44017: (kk, Rk, jk) => {
+   38398: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       countDecodesAs: () => IE,
+       decodedAudio: () => cE
+     });
+     var uE = XE(6021),
+       OE = XE(7917);
+     const pE = OE.Howler,
+       lE = new Map;
+     let UE = 0;
+     const DE = {
+         song: 0,
+         sound: 0
+       },
+       qE = new WeakMap,
+       CE = new WeakSet;
+ ... (278 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L7-L14` → after: `L300-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L300-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/129.js#L300-L358) · [Before (L7-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/129.js#L7-L14)

```diff
-       e: () => wk
-     });
-     var rk = jk(29);
-     let Yk = !1;
- 
-     function Qk() {
-       return Yk
-     }
+       e: () => LE,
+       f: () => ME
+     });
+     var uE = XE(25),
+       OE = XE(1284),
+       pE = XE(5845),
+       lE = XE(33),
+       UE = XE(962);
+ 
+     function DE(EE, mE, XE) {
+       const uE = XE => {
+           (0, OE.b)(mE(), (() => {
+             "inGame" === mE() ? EE.whenSettled(XE) : XE()
+           }))
+         },
+         pE = lE.n.subscribe("appManagerUpdated|gameState", (mE => {
+ ... (43 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L17-L20` → after: `L361-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L361-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/129.js#L361-L520) · [Before (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/129.js#L17-L20)

```diff
-       Yk !== kk && (Yk = kk, rk.l.EA("replayViewer|videoExportChanged"))
-     }
-   },
-   39320: (kk, Rk, jk) => {
+       return OE = EE, () => {
+         OE === EE && (OE = null)
+       }
+     }
+ 
+     function lE() {
+       return null !== OE
+     }
+ 
+     function UE(EE, mE, XE, pE) {
+       const lE = function(EE, mE) {
+         return "randomCannon" === EE || "randomFirecracker" === EE ? "explosion" : EE.startsWith("gun") ? /_shot_|^headshot/.test(mE) ? "combat" : null : EE.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(mE) ? "combat" : /^(chestOpen|chestClose|doorOpen|d … [truncated]
+       }(EE, mE);
+       if (null === lE || !OE) return;
+       XE * XE + pE * pE >= uE && OE(lE, Math.PI / 2 - Math.atan2(pE, XE))
+     }
+ ... (144 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L184-L190` → after: `L528-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L528-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/129.js#L528-L590) · [Before (L184-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/129.js#L184-L190)

```diff
-       let {
-         action: Rk,
-         flags: jk
-       } = kk;
-       return "mid-fire" === Rk && 0 !== (jk & rk.d.AltLeftClick)
-     }
-     const wk = new Set;
+       return EE.replace(/[_\-\s]*\d+$/, "") || EE
+     }
+ 
+     function OE(EE, mE, XE) {
+       return XE <= 0 ? 0 : EE * XE / Math.max(mE, XE)
+     }
+ 
+     function pE(EE, mE) {
+       const XE = EE.getDurationMs();
+       return XE > 0 ? EE.loudness * Math.max(0, 1 - (mE - EE.startMs) / XE) : 0
+     }
+     class lE {
+       constructor() {
+         let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
+           mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
+         this.maxVoices = EE, this.maxPerGroup = mE, this.voices = []
+ ... (47 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L193-L195` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/129.js#L593) · [Before (L193-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/129.js#L193-L195)

```diff
-       return wk.add(kk), () => {
-         wk.delete(kk)
-       }
+       return Math.min(2e4, EE.sampleRate / 2)
```

#### 7. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L199-L216` → after: `L597-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L597-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/129.js#L597-L638) · [Before (L199-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/129.js#L199-L216)

```diff
-       const Rk = Yk.b[255 & kk];
-       if (void 0 === Rk) return;
-       const jk = kk >>> 8 & 255,
-         Qk = {
-           action: Rk,
-           down: 0 !== (jk & rk.d.Down),
-           flags: jk,
-           press: kk >>> 16
-         };
-       for (const rk of wk) rk(Qk)
-     }
-   },
-   44104: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => Yk,
-       g: () => Qk
- ... (2 more removed lines; see GitHub link above)
+       LE = EE, oE()
+     }
+ 
+     function PE(EE) {
+       EE !== ME && (0, uE.k)("audio") && (0, uE.f)("audio", "lava: muffle " + (EE ? "on" : "off")), ME = EE, oE()
+     }
+ 
+     function oE() {
+       const EE = ME ? "lava" : LE ? "water" : null;
+       if (EE === IE) return;
+       const {
+         ctx: mE,
+         masterGain: XE
+       } = OE.howlerOutput;
+       if (!mE || !XE) return IE = null, void((0, uE.k)("audio") && (0, uE.f)("audio", `muffle: no audio output yet, not muffled (${null!==EE&&void 0!==EE?EE:"out"})`));
+       IE = EE, null !== cE && (clearTimeout(cE), cE = null), qE && qE.context === mE && CE || (qE = mE.createBiquadFilter(), qE.type = "lowpass", qE.Q.value = pE[null !== EE && void 0 !== EE ? EE : "water"].q, CE = !1);
+ ... (26 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L219-L231` → after: `L641-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L641-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/129.js#L641-L648) · [Before (L219-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/129.js#L219-L231)

```diff
-       rk = {
-         conn: kk,
-         reason: Rk
-       }
-     }
- 
-     function Qk(kk) {
-       var Rk;
-       const jk = (null === (Rk = rk) || void 0 === Rk ? void 0 : Rk.conn) === kk ? rk.reason : null;
-       return rk = null, jk
-     }
-   },
-   41528: (kk, Rk, jk) => {
+       try {
+         EE.disconnect(mE)
+       } catch {}
+     }(0, OE.whenAudioOutput)((function() {
+       (LE || ME) && oE()
+     }))
+   },
+   38456: (EE, mE, XE) => {
```

#### 9. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L234-L276` → after: `L651-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L651-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/129.js#L651-L729) · [Before (L234-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/129.js#L234-L276)

```diff
-       e: () => ck,
-       h: () => Tk,
-       k: () => yk
-     });
-     var rk = jk(2617);
-     let Yk = null,
-       Qk = 0;
-     const wk = new Set;
- 
-     function Tk() {
-       return Yk
-     }
- 
-     function ck() {
-       return Qk
-     }
- ... (27 more removed lines; see GitHub link above)
+       d: () => uE
+     });
+     class uE {
+       constructor(EE) {
+         this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = EE
+       }
+       setMultiplierType(EE, mE) {
+         var XE;
+         this.multipliers[EE] = mE, null === (XE = this._onUpdate) || void 0 === XE || XE.call(this)
+       }
+       removeMultiplier(EE) {
+         var mE;
+         delete this.multipliers[EE], null === (mE = this._onUpdate) || void 0 === mE || mE.call(this)
+       }
+       getMultiplierType(EE) {
+         return this.multipliers[EE]
+ ... (63 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/130.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/130.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a)

#### 1. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/130.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/130.js#L2)

```diff
- export const ids = [130];
+ export const ids = [126, 130];
```

#### 2. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/130.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/130.js#L4-L6)

```diff
-   9630: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => ck
+   41663: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       recoverAudio: () => UE
```

#### 3. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8-L134` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/130.js#L8-L11) · [Before (L8-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/130.js#L8-L134)

```diff
-     jk(9633);
-     var rk = jk(1528),
-       Yk = jk(2319),
-       Qk = jk(1413);
-     const wk = "help@bloxd.io";
- 
-     function Tk(kk, Rk, jk) {
-       return "deletionPending" === jk.reason ? kk("creatorMonetise:heldDeletionPending") : null === jk.until ? kk("creatorMonetise:heldBanned") : kk("creatorMonetise:heldBannedUntil", {
-         date: (0, rk.e)(Rk, "creatorMonetise:heldBannedUntil", jk.until, {
-           dateStyle: "medium"
-         })
-       })
-     }
- 
-     function ck(kk) {
-       let {
- ... (111 more removed lines; see GitHub link above)
+     var uE = XE(1190),
+       OE = XE(7917),
+       pE = XE(7228);
+     let lE = null;
```

#### 4. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L138-L140` → after: `L15-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L15-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/130.js#L15-L154) · [Before (L138-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/130.js#L138-L140)

```diff
-       let {
-         listing: jk,
-         sku: rk
+       const XE = OE.howlerOutput.ctx;
+       if (!XE) return;
+       if (null === (mE = lE) || void 0 === mE || mE.abort(), lE = null, "hidden" !== document.visibilityState && ("running" === XE.state ? (0, OE.howlerResumed)() : (0, OE.resumeHowler)(), EE()), "running" === XE.state) return;
+       const UE = new AbortController;
+       lE = UE;
+       const DE = EE => {
+         "running" !== XE.state ? (0, uE.b)(EE.timeStamp, OE.resumeHowler) : UE.abort()
+       };
+       for (const uE of pE.d) document.addEventListener(uE, DE, {
+         capture: !0,
+         signal: UE.signal
+       });
+       XE.addEventListener("statechange", (() => {
+         "running" === XE.state && UE.abort()
+       }), {
+         signal: UE.signal
+ ... (124 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L142-L238` → after: `L156-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L156-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/130.js#L156-L196) · [Before (L142-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/130.js#L142-L238)

```diff
-       const {
-         t: Yk
-       } = (0, Tk.D)();
-       return (0, Bk.jsxs)("div", {
-         className: "CreatorProductRowText",
-         children: [(0, Bk.jsx)("div", {
-           className: "CreatorProductRowName",
-           children: null !== (Rk = null === jk || void 0 === jk ? void 0 : jk.name) && void 0 !== Rk ? Rk : rk
-         }), null !== jk && "" !== jk.description && (0, Bk.jsx)("div", {
-           className: "CreatorProductRowDescription",
-           children: jk.description
-         }), (0, Bk.jsx)("div", {
-           className: "CreatorProductRowSku",
-           children: Yk("creatorMonetise:skuShort", {
-             sku: rk
-           })
- ... (81 more removed lines; see GitHub link above)
+       return EE && mE ? {
+         ctx: EE,
+         destination: mE,
+         holdAwake: EE => {
+           var mE, XE;
+           (oE += EE ? 1 : -1, EE) ? null === (mE = UE._autoResume) || void 0 === mE || mE.call(UE): null === (XE = UE._autoSuspend) || void 0 === XE || XE.call(UE)
+         },
+         sleep: () => {
+           var mE;
+           if (oE > 0 || "suspending" === UE.state || "running" !== EE.state) return;
+           yE(), null === (mE = UE._autoSuspend) || void 0 === mE || mE.call(UE);
+           const XE = UE._suspendTimer;
+           if (null === XE || void 0 === XE) return;
+           clearTimeout(XE), UE._suspendTimer = null, UE.state = "suspending";
+           const uE = () => {
+             var EE, mE;
+ ... (25 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L240-L292` → after: `L198-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L198-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/130.js#L198-L208) · [Before (L240-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/130.js#L240-L292)

```diff
-       let {
-         product: jk,
-         assets: rk,
-         isDeveloper: Qk,
-         onEdit: Ak,
-         onProduct: Ck,
-         inReviewQueue: Dk = !1
-       } = kk;
-       const {
-         t: bk
-       } = (0, Tk.D)(), lk = null !== (Rk = jk.live) && void 0 !== Rk ? Rk : jk.draft;
-       return (0, Bk.jsxs)(yk.b, {
-         level: 2,
-         surface: "card",
-         as: "li",
-         className: Yk()("CreatorProductRow", {
- ... (37 more removed lines; see GitHub link above)
+       UE.state = "running";
+       for (const mE of UE._howls) mE._emit("resume");
+       null === (EE = UE._autoSuspend) || void 0 === EE || EE.call(UE)
+     }
+ 
+     function jE() {
+       var EE;
+       (UE.volume(), UE.ctx && UE.autoUnlock) && (null === (EE = UE._unlockAudio) || void 0 === EE || EE.call(UE))
+     }
+     JE && (UE._autoSuspend = () => oE > 0 ? OE.Howler : JE()), Promise.all([XE.e(249), XE.e(248)]).then((() => XE(13247))).catch((EE => {
+       console.error("Button click sound failed to load", EE)
```

#### 7. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L294-L1175` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/130.js#L210) · [Before (L294-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/130.js#L294-L1175)

```diff
-   },
-   9864: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => yk,
-       f: () => Uk
-     });
-     var rk = jk(1528),
-       Yk = jk(1833),
-       Qk = jk(1970),
-       wk = jk(1454),
-       Tk = jk(9869),
-       ck = jk(1413);
- 
-     function yk(kk) {
-       let {
-         product: Rk,
- ... (866 more removed lines; see GitHub link above)
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/131.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/131.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430)

#### 1. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/131.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/131.js#L2)

```diff
- export const ids = [131, 728];
+ export const ids = [131];
```

#### 2. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L4-L15966` → after: `L5-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L5-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/131.js#L5-L9) · [Before (L4-L15966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/131.js#L4-L15966)

```diff
-   55635: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => Ek,
-       g: () => Ck,
-       k: () => Ak,
-       n: () => yk,
-       p: () => wk,
-       r: () => Uk,
-       u: () => Tk
-     });
-     var rk = jk(76),
-       Yk = jk(55598),
-       Qk = jk(55608);
-     const wk = new class {
-       constructor() {
-         this.status = null, this.listeners = new Set, this.statusRequest = new Yk.ServerBotStatusRequest("/ai-helper/bot-xd/status", "Bot.xd", (kk => {
- ... (15947 more removed lines; see GitHub link above)
+   7919: (EE, mE, XE) => {
+     var uE;
+     ! function() {
+       var OE = function() {
+         this.init()
```

#### 3. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L15968-L16056` → after: `L11-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L11-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/131.js#L11-L27) · [Before (L15968-L16056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/131.js#L15968-L16056)

```diff
-     let Tk = Qk.o.filter((kk => Yk[kk.name]));
-     for (const ck of ["remember", "plan"]) Tk.filter((kk => !(0, Qk.e)(kk.name))).length > wk && (Tk = Tk.filter((kk => kk.name !== ck)));
-     return Tk
-   }
-   const Uk = {
-     worldCode: new Set(["write_file", "edit_file", "replace_function", "use_prefab", "edit_code_in_place", "export_game", "ask_creator", "plan", "remember", "view_file", "view_chunk", "view_game_state", "get_docs", "find_names", "view_prefab", "view_errors"]),
-     codeBlock: new Set(["write_file", "edit_file", "replace_function", "add_world_code", "edit_code_in_place", "switch_to_world_code", "ask_creator", "view_world_code", "view_chunk", "view_game_state", "get_docs", "find_names", "view_errors"])
-   };
- 
-   function Ak(kk) {
-     const Rk = Uk[kk ? "codeBlock" : "worldCode"];
-     return Qk.o.filter((kk => Rk.has(kk.name)))
-   }
- 
-   function Ck(kk, Rk, jk) {
-     return rk.k[kk].formatCall(Rk, jk)
- ... (73 more removed lines; see GitHub link above)
+       OE.prototype = {
+         init: function() {
+           var EE = this || pE;
+           return EE._counter = 1e3, EE._html5AudioPool = [], EE.html5PoolSize = 10, EE._codecs = {}, EE._howls = [], EE._muted = !1, EE._volume = 1, EE._canPlayEvent = "canplaythrough", EE._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, E … [truncated]
+         },
+         volume: function(EE) {
+           var mE = this || pE;
+           if (EE = parseFloat(EE), mE.ctx || LE(), "undefined" !== typeof EE && EE >= 0 && EE <= 1) {
+             if (mE._volume = EE, mE._muted) return mE;
+             mE.usingWebAudio && mE.masterGain.gain.setValueAtTime(EE, pE.ctx.currentTime);
+             for (var XE = 0; XE < mE._howls.length; XE++)
+               if (!mE._howls[XE]._webAudio)
+                 for (var uE = mE._howls[XE]._getSoundIds(), OE = 0; OE < uE.length; OE++) {
+                   var lE = mE._howls[XE]._soundById(uE[OE]);
+                   lE && lE._node && (lE._node.volume = lE._volume * EE)
+                 }
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L16059-L16086` → after: `L31-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L31-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/131.js#L31-L40) · [Before (L16059-L16086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/131.js#L16059-L16086)

```diff
-         required: ["path", "content"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !0,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "edit_file",
-       title: "Change part of a file",
-       description: "Changes one part of a file: the lines in search become the lines in replace",
-       inputSchema: {
-         type: "object",
-         properties: {
-           path: {
- ... (12 more removed lines; see GitHub link above)
+         mute: function(EE) {
+           var mE = this || pE;
+           mE.ctx || LE(), mE._muted = EE, mE.usingWebAudio && mE.masterGain.gain.setValueAtTime(EE ? 0 : mE._volume, pE.ctx.currentTime);
+           for (var XE = 0; XE < mE._howls.length; XE++)
+             if (!mE._howls[XE]._webAudio)
+               for (var uE = mE._howls[XE]._getSoundIds(), OE = 0; OE < uE.length; OE++) {
+                 var lE = mE._howls[XE]._soundById(uE[OE]);
+                 lE && lE._node && (lE._node.muted = !!EE || lE._muted)
+               }
+           return mE
```

#### 5. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L16088-L16115` → after: `L42-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L42-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/131.js#L42-L44) · [Before (L16088-L16115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/131.js#L16088-L16115)

```diff
-         required: ["path", "search", "replace"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !0,
-         idempotentHint: !1,
-         openWorldHint: !1
-       }
-     }, {
-       name: "replace_function",
-       title: "Replace a function",
-       description: "Replaces one whole function or callback, found by its name, with new code; adds it at the end when the file has none by that name",
-       inputSchema: {
-         type: "object",
-         properties: {
-           path: {
- ... (12 more removed lines; see GitHub link above)
+         stop: function() {
+           for (var EE = this || pE, mE = 0; mE < EE._howls.length; mE++) EE._howls[mE].stop();
+           return EE
```

#### 6. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L16117-L16144` → after: `L46-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L46-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/131.js#L46-L48) · [Before (L16117-L16144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/131.js#L16117-L16144)

```diff
-         required: ["path", "name", "code"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !0,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "insert_code",
-       title: "Add new code",
-       description: "Adds new code to a file without changing any code already there",
-       inputSchema: {
-         type: "object",
-         properties: {
-           path: {
- ... (12 more removed lines; see GitHub link above)
+         unload: function() {
+           for (var EE = this || pE, mE = EE._howls.length - 1; mE >= 0; mE--) EE._howls[mE].unload();
+           return EE.usingWebAudio && EE.ctx && "undefined" !== typeof EE.ctx.close && (EE.ctx.close(), EE.ctx = null, LE()), EE
```

#### 7. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L16146-L16173` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/131.js#L50-L51) · [Before (L16146-L16173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/131.js#L16146-L16173)

```diff
-         required: ["path", "after", "code"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !1,
-         idempotentHint: !1,
-         openWorldHint: !1
-       }
-     }, {
-       name: "use_prefab",
-       title: "Use a ready-made game",
-       description: "Puts a prefab (ready-made, tested code for a game or a feature) into a file, with its settings filled in. The code goes in by itself and fits around the code already there",
-       inputSchema: {
-         type: "object",
-         properties: {
-           name: {
- ... (12 more removed lines; see GitHub link above)
+         codecs: function(EE) {
+           return (this || pE)._codecs[EE.replace(/^x-/, "")]
```

#### 8. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L16175-L16193` → after: `L53-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L53-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/131.js#L53-L64) · [Before (L16175-L16193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/131.js#L16175-L16193)

```diff
-         required: ["name"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "add_world_code",
-       title: "Add to World Code",
-       description: "For a code block: the part of the request that needs World Code, which the creator adds there",
-       inputSchema: {
-         type: "object",
-         properties: {
-           code: {
- ... (3 more removed lines; see GitHub link above)
+         _setup: function() {
+           var EE = this || pE;
+           if (EE.state = EE.ctx && EE.ctx.state || "suspended", EE._autoSuspend(), !EE.usingWebAudio)
+             if ("undefined" !== typeof Audio) try {
+               "undefined" === typeof(new Audio).oncanplaythrough && (EE._canPlayEvent = "canplay")
+             } catch (mE) {
+               EE.noAudio = !0
+             } else EE.noAudio = !0;
+           try {
+             (new Audio).muted && (EE.noAudio = !0)
+           } catch (mE) {}
+           return EE.noAudio || EE._setupCodecs(), EE
```

#### 9. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L16195-L16217` → after: `L66-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L66-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/131.js#L66-L155) · [Before (L16195-L16217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/131.js#L16195-L16217)

```diff
-         required: ["code"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "edit_code_in_place",
-       title: "Change my code now",
-       description: "Changes one part of the code open in the editor straight away, as the Apply button does: the lines in search become the lines in replace",
-       inputSchema: {
-         type: "object",
-         properties: {
-           why: wk,
- ... (7 more removed lines; see GitHub link above)
+         _setupCodecs: function() {
+           var EE = this || pE,
+             mE = null;
+           try {
+             mE = "undefined" !== typeof Audio ? new Audio : null
+           } catch (CE) {
+             return EE
+           }
+           if (!mE || "function" !== typeof mE.canPlayType) return EE;
+           var XE = mE.canPlayType("audio/mpeg;").replace(/^no$/, ""),
+             uE = EE._navigator ? EE._navigator.userAgent : "",
+             OE = uE.match(/OPR\/([0-6].)/g),
+             lE = OE && parseInt(OE[0].split("/")[1], 10) < 33,
+             UE = -1 !== uE.indexOf("Safari") && -1 === uE.indexOf("Chrome"),
+             DE = uE.match(/Version\/(.*?) /),
+             qE = UE && DE && parseInt(DE[1], 10) < 15;
+ ... (74 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L16220-L16255` → after: `L158-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L158-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/131.js#L158-L231) · [Before (L16220-L16255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/131.js#L16220-L16255)

```diff
-         required: ["search", "replace"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !0,
-         idempotentHint: !1,
-         openWorldHint: !1
-       },
-       _meta: {
-         appliesAtOnce: !0
-       }
-     }, {
-       name: "export_game",
-       title: "Save my game",
-       description: "Saves the world and its code as the creator's custom game, as the Code Editor's Export button does. Only this call saves: an answer that says it saved without it saves nothing",
-       inputSchema: {
- ... (20 more removed lines; see GitHub link above)
+         _autoResume: function() {
+           var EE = this;
+           if (EE.ctx && "undefined" !== typeof EE.ctx.resume && pE.usingWebAudio) return "running" === EE.state && "interrupted" !== EE.ctx.state && EE._suspendTimer ? (clearTimeout(EE._suspendTimer), EE._suspendTimer = null) : "suspended" === EE.state || "running" === EE.state & … [truncated]
+             EE.state = "running";
+             for (var mE = 0; mE < EE._howls.length; mE++) EE._howls[mE]._emit("resume")
+           })), EE._suspendTimer && (clearTimeout(EE._suspendTimer), EE._suspendTimer = null)) : "suspending" === EE.state && (EE._resumeAfterSuspend = !0), EE
+         }
+       };
+       var pE = new OE,
+         lE = function(EE) {
+           EE.src && 0 !== EE.src.length ? this.init(EE) : console.error("An array of source files must be passed with any new Howl.")
+         };
+       lE.prototype = {
+         init: function(EE) {
+           var mE = this;
+           return pE.ctx || LE(), mE._autoplay = EE.autoplay || !1, mE._format = "string" !== typeof EE.format ? EE.format : [EE.format], mE._html5 = EE.html5 || !1, mE._muted = EE.mute || !1, mE._loop = EE.loop || !1, mE._pool = EE.pool || 5, mE._preload = "boolean" !== typeof EE … [truncated]
+ ... (58 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L16258-L16283` → after: `L234-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L234-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/131.js#L234-L307) · [Before (L16258-L16283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/131.js#L16258-L16283)

```diff
-         required: []
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "ask_creator",
-       title: "Ask you a question",
-       description: "Asks the creator one multiple-choice question instead of changing code, only when the request is too unclear to build anything sensible. Never asks for personal details",
-       inputSchema: {
-         type: "object",
-         properties: {
-           question: {
- ... (10 more removed lines; see GitHub link above)
+         play: function(EE, mE) {
+           var XE = this,
+             uE = null;
+           if ("number" === typeof EE) uE = EE, EE = null;
+           else {
+             if ("string" === typeof EE && "loaded" === XE._state && !XE._sprite[EE]) return null;
+             if ("undefined" === typeof EE && (EE = "__default", !XE._playLock)) {
+               for (var OE = 0, lE = 0; lE < XE._sounds.length; lE++) XE._sounds[lE].fI && !XE._sounds[lE]._ended && (OE++, uE = XE._sounds[lE]._id);
+               1 === OE ? EE = null : uE = null
+             }
+           }
+           var UE = uE ? XE._soundById(uE) : XE._inactiveSound();
+           if (!UE) return null;
+           if (uE && !EE && (EE = UE._sprite || "__default"), "loaded" !== XE._state) {
+             UE._sprite = EE, UE._ended = !1;
+             var DE = UE._id;
+ ... (58 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L16286-L16303` → after: `L311-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L311-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/131.js#L311-L327) · [Before (L16286-L16303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/131.js#L16286-L16303)

```diff
-         required: ["question", "choices"]
-       },
-       annotations: {
-         readOnlyHint: !0,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "plan",
-       title: "Plan a big request in steps",
-       description: "Splits a big request into 2 to 5 small steps instead of building it all at once. The creator builds and tries them one at a time. Writes no code: never in the same answer as a change",
-       inputSchema: {
-         type: "object",
-         properties: {
-           steps: {
- ... (2 more removed lines; see GitHub link above)
+         pause: function(EE) {
+           var mE = this;
+           if ("loaded" !== mE._state || mE._playLock) return mE._queue.push({
+             event: "pause",
+             action: function() {
+               mE.pause(EE)
+             }
+           }), mE;
+           for (var XE = mE._getSoundIds(EE), uE = 0; uE < XE.length; uE++) {
+             mE._clearTimer(XE[uE]);
+             var OE = mE._soundById(XE[uE]);
+             if (OE && !OE.fI && (OE._seek = mE.seek(XE[uE]), OE._rateSeek = 0, OE.fI = !0, mE._stopFade(XE[uE]), OE._node))
+               if (mE._webAudio) {
+                 if (!OE._node.bufferSource) continue;
+                 "undefined" === typeof OE._node.bufferSource.stop ? OE._node.bufferSource.noteOff(0) : OE._node.bufferSource.stop(0), mE._cleanBuffer(OE._node)
+               } else isNaN(OE._node.duration) && OE._node.duration !== 1 / 0 || OE._node.pause();
+ ... (1 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L16306-L16323` → after: `L331-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L331-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/131.js#L331-L342) · [Before (L16306-L16323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/131.js#L16306-L16323)

```diff
-         required: ["steps"]
-       },
-       annotations: {
-         readOnlyHint: !0,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "remember",
-       title: "Remember something about your game",
-       description: "Suggests one short note about the creator's game (its idea, rules, or names in it) to keep in AI notes, which goes with every later request. The creator says yes or no before it is kept. Never personal details",
-       inputSchema: {
-         type: "object",
-         properties: {
-           note: {
- ... (2 more removed lines; see GitHub link above)
+         stop: function(EE, mE) {
+           var XE = this;
+           if ("loaded" !== XE._state || XE._playLock) return XE._queue.push({
+             event: "stop",
+             action: function() {
+               XE.stop(EE)
+             }
+           }), XE;
+           for (var uE = XE._getSoundIds(EE), OE = 0; OE < uE.length; OE++) {
+             XE._clearTimer(uE[OE]);
+             var pE = XE._soundById(uE[OE]);
+             pE && (pE._seek = pE._start || 0, pE._rateSeek = 0, pE.fI = !0, pE._ended = !0, XE._stopFade(uE[OE]), pE._node && (XE._webAudio ? pE._node.bufferSource && ("undefined" === typeof pE._node.bufferSource.stop ? pE._node.bufferSource.noteOff(0) : pE._node.bufferSource.sto … [truncated]
```

#### 14. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L16326-L16343` → after: `L346-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L346-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/131.js#L346-L356) · [Before (L16326-L16343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/131.js#L16326-L16343)

```diff
-         required: ["note"]
-       },
-       annotations: {
-         readOnlyHint: !1,
-         destructiveHint: !1,
-         idempotentHint: !0,
-         openWorldHint: !1
-       }
-     }, {
-       name: "view_file",
-       title: "Look at a file",
-       description: "Shows the whole code of one of the creator's files, from the list of their files. Look at a file before changing it",
-       inputSchema: {
-         type: "object",
-         properties: {
-           path: {
- ... (2 more removed lines; see GitHub link above)
+         mute: function(EE, mE) {
+           var XE = this;
+           if ("loaded" !== XE._state || XE._playLock) return XE._queue.push({
+             event: "mute",
+             action: function() {
+               XE.mute(EE, mE)
+             }
+           }), XE;
+           if ("undefined" === typeof mE) {
+             if ("boolean" !== typeof EE) return XE._muted;
+             XE._muted = EE
```
