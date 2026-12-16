# Changed — Bundle Modifications Report (Part 009 / 083)

- **Updated at**: `2026-12-17T00:52 JST`
- **Part**: `9 / 83` (**281** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 008](part-008.md) · [Part 010 →](part-010.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/174.js` (f5x29.8b65fa83 → kqlyxh.90a31328 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/174.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390)

#### 17. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L593-L1509` → after: `L208-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L208-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/174.js#L208-L211) · [Before (L593-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/174.js#L593-L1509)

```diff
-       return (0, hD.jsxs)(hD.Fragment, {
-         children: [(0, hD.jsx)("h3", {
-           children: "3.3 Service Providers"
-         }), (0, hD.jsx)("p", {
-           children: "We work with trusted third-party service providers to help operate the website and apps and deliver services effectively. These providers only receive the data necessary to perform their functions and are required to maintain the confidentiality and security  … [truncated]
-         }), (0, hD.jsx)("h4", {
-           children: "Hosting and Data Storage"
-         }), (0, hD.jsxs)("table", {
-           children: [(0, hD.jsxs)("tr", {
-             children: [(0, hD.jsx)("td", {
-               children: (0, hD.jsx)("p", {
-                 children: "Service Provider"
-               })
-             }), (0, hD.jsx)("td", {
-               children: (0, hD.jsx)("p", {
-                 children: "What They Collect"
- ... (901 more removed lines; see GitHub link above)
+       const {
+         t: rI
+       } = (0, wI.D)(), mI = () => {
+         pI(JI)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1511-L1514` → after: `L213-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L213-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/174.js#L213-L229) · [Before (L1511-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/174.js#L1511-L1514)

```diff
-     new Set;
- 
-     function nD(DD, JD) {
-       return DD.replace(/^the /, "").localeCompare(JD.replace(/^the /, ""))
+       switch (JI.kind) {
+         case "xpBoost":
+           return (0, CI.jsx)(eI.p, {
+             className: "MetaInventoryItemAction",
+             disabled: iI,
+             onClick: mI,
+             children: rI("metaInventory:use")
+           });
+         case "giftVoucher":
+         case "gameGold":
+           return (0, CI.jsx)(eI.g, {
+             className: "MetaInventoryItemAction",
+             disabled: iI,
+             onClick: mI,
+             children: rI("giftVoucher" === JI.kind ? "metaInventory:gift" : "metaInventory:claim")
+           })
+ ... (1 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1516-L1518` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/174.js#L231) · [Before (L1516-L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/174.js#L1516-L1518)

```diff
-     const qD = new Intl.ListFormat("en-GB", {
-       type: "conjunction"
-     });
+     const GI = new Set;
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1520` → after: `L233-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L233-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/174.js#L233-L239) · [Before (L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/174.js#L1520)

```diff
-     function ID() {
+     function jI(II) {
+       let {
+         stack: JI,
+         busy: iI,
+         newIds: rI,
+         onAct: mI
+       } = II;
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1522-L1674` → after: `L241-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L241-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/174.js#L241-L260) · [Before (L1522-L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/174.js#L1522-L1674)

```diff
-         countries: DD,
-         subdivisions: JD
-       } = function(DD) {
-         const JD = [],
-           FD = [];
-         for (const [kD, sD] of Object.entries(SD))
-           if ("bySubdivision" === sD.status) {
-             const JD = Object.entries(fD).filter((JD => {
-               let [FD, sD] = JD;
-               return FD.startsWith(`${kD}-`) && DD(sD)
-             })).map((DD => {
-               let [, JD] = DD;
-               return JD.name
-             }));
-             JD.length > 0 && FD.push({
-               country: sD.name,
- ... (137 more removed lines; see GitHub link above)
+         t: EI
+       } = (0, wI.D)(), [gI, MI] = (0, pI.useState)(!1), [uI] = JI.items, xI = JI.items.some((II => rI.has(II.id))), {
+         title: kI,
+         detail: PI
+       } = (0, cI.e)(uI, EI), DI = () => {
+         MI((II => !II))
+       };
+       return (0, CI.jsxs)("div", {
+         className: "MetaInventoryItem",
+         onClick: DI,
+         children: [xI && (0, CI.jsx)("span", {
+           className: "MetaInventoryItemNew",
+           children: EI("metaInventory:new")
+         }), (0, CI.jsxs)("div", {
+           className: "MetaInventoryItemArt",
+           children: [(0, CI.jsx)(cI.d, {
+ ... (4 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1676-L1690` → after: `L262-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L262-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/174.js#L262-L278) · [Before (L1676-L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/174.js#L1676-L1690)

```diff
-         }), (0, hD.jsx)("p", {
-           children: "Sale and Sharing of Personal Information: Our advertising partners listed in section 3.3 may collect identifiers and internet or other electronic network activity information through cookies and similar technologies on our website to deliver and measure ads.  … [truncated]
-         }), (0, hD.jsx)("p", {
-           children: "Under the CCPA, you have the right to:"
-         }), (0, hD.jsxs)("ul", {
-           children: [(0, hD.jsx)("li", {
-             children: "Know: Request the categories and specific pieces of personal information we have collected about you, and how we use and disclose it."
-           }), (0, hD.jsx)("li", {
-             children: "Delete: Request the deletion of personal information we have collected from you."
-           }), (0, hD.jsx)("li", {
-             children: "Correct: Ask us to correct inaccurate personal information we hold about you."
-           }), (0, hD.jsx)("li", {
-             children: "Opt Out of Sale or Sharing: Opt out of the sale or sharing of your personal information."
-           }), (0, hD.jsx)("li", {
-             children: "Non-Discrimination: Exercise any of these rights without being treated differently by us."
+         }), (0, CI.jsxs)("div", {
+           ...(0, eI.fb)(),
+           "data-pad-focusable": !0,
+           "aria-expanded": gI,
+           className: "MetaInventoryItemText",
+           onClick: II => {
+             II.stopPropagation(), DI()
+           },
+           children: [(0, CI.jsx)("div", {
+             className: "MetaInventoryItemTitle",
+             children: kI
+           }), (0, CI.jsx)("div", {
+             className: "MetaInventoryItemDetail",
+             children: PI
+           }), gI && (0, CI.jsx)("div", {
+             className: "MetaInventoryItemDetail",
+ ... (1 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1692-L1696` → after: `L280-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L280-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/174.js#L280-L289) · [Before (L1692-L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/174.js#L1692-L1696)

```diff
-         }), (0, hD.jsxs)("p", {
-           children: ["To opt out of the sale or sharing of your personal information, use the \u201cDo Not Sell My Personal Information\u201d link shown to California visitors in the footer of our home page and at the top of this Privacy Policy, or email us at", " ", (0, hD.jsx)( … [truncated]
-             href: "mailto:privacy@bloxd.io",
-             children: "privacy@bloxd.io"
-           }), ". To exercise your other rights, contact us as described in section 8.3. You may also ask an authorized agent to make a request on your behalf; we may ask the agent for proof of your permission and ask you to verify your identity with us."]
+         }), (0, CI.jsx)("div", {
+           className: "MetaInventoryItemActionSlot",
+           onClick: II => {
+             II.stopPropagation()
+           },
+           children: (0, CI.jsx)(WI, {
+             item: uI,
+             busy: iI,
+             onAct: mI
+           })
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1703` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/174.js#L296) · [Before (L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/174.js#L1703)

```diff
-         section: JD
+         boost: JI
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1705-L1740` → after: `L298-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L298-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/174.js#L298-L306) · [Before (L1705-L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/174.js#L1705-L1740)

```diff
-       return (0, hD.jsxs)(hD.Fragment, {
-         children: [(0, hD.jsxs)("h3", {
-           children: [JD, " The AI Helper in the Code Editor"]
-         }), (0, hD.jsx)("p", {
-           children: "The Code Editor\u2019s AI Helper answers questions about the code of games made in Bloxd.io. To answer, the AI is sent your question, your game\u2019s code, the recent messages in that chat, errors your game showed and the AI notes you kept. When the AI looks … [truncated]
-         }), (0, hD.jsxs)("ul", {
-           children: [(0, hD.jsxs)("li", {
-             children: ["Bot.xd: our game servers send them to OpenAI, a company in the United States, whose AI model answers, with a code made from your account ID that doesn\u2019t say who you are, so OpenAI can spot misuse. OpenAI doesn\u2019t train its AI on them and keeps the … [truncated]
-               href: BD.j,
-               children: "business privacy terms"
-             }), " say."]
-           }), (0, hD.jsx)("li", {
-             children: "Super Bot.xd: our game servers send them to DeepSeek, a company in China, or to OVHcloud when Super Bot.xd runs on its models. We ask for your consent before you first use DeepSeek."
-           }), (0, hD.jsxs)("li", {
-             children: ["ChatGPT: on our website, when Bot.xd or Super Bot.xd can\u2019t answer you (it is busy or isn\u2019t working, you have no usage left or you can\u2019t use it yet), or you turned the safety check off, you can ask ChatGPT instead. We open it in a new tab tha … [truncated]
-               href: BD.o,
- ... (20 more removed lines; see GitHub link above)
+       const {
+         t: iI
+       } = (0, wI.D)();
+       return (0, CI.jsx)("span", {
+         className: "MetaInventorySectionNote",
+         children: iI("metaInventory:running", {
+           multiplier: JI.multiplier,
+           minutes: Math.max(1, Math.ceil(JI.endsInMs / 6e4))
+         })
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1746` → after: `L312-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L312-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/174.js#L312-L317) · [Before (L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/174.js#L1746)

```diff
-         section: JD
+         title: JI,
+         stacks: iI,
+         busy: pI,
+         newIds: rI,
+         onAct: mI,
+         note: EI
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1748-L1831` → after: `L319-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L319-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/174.js#L319-L331) · [Before (L1748-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/174.js#L1748-L1831)

```diff
-       return (0, hD.jsxs)(hD.Fragment, {
-         children: [(0, hD.jsx)("h4", {
-           children: "AI Helper"
-         }), (0, hD.jsxs)("table", {
-           children: [(0, hD.jsxs)("tr", {
-             children: [(0, hD.jsx)("td", {
-               children: (0, hD.jsx)("p", {
-                 children: "Service Provider"
-               })
-             }), (0, hD.jsx)("td", {
-               children: (0, hD.jsx)("p", {
-                 children: "What They Collect"
-               })
-             }), (0, hD.jsx)("td", {
-               children: (0, hD.jsx)("p", {
-                 children: "What They Do"
- ... (68 more removed lines; see GitHub link above)
+       return 0 === iI.length ? null : (0, CI.jsxs)("section", {
+         className: "MetaInventorySection",
+         children: [(0, CI.jsxs)("h2", {
+           className: "MetaInventorySectionTitle SmallTextBold",
+           children: [JI, EI]
+         }), (0, CI.jsx)("div", {
+           className: "MetaInventoryGrid",
+           children: iI.map((II => (0, CI.jsx)(jI, {
+             stack: II,
+             busy: pI,
+             newIds: rI,
+             onAct: mI
+           }, II.key)))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1839` → after: `L339-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L339-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/174.js#L339-L408) · [Before (L1839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/174.js#L1839)

```diff
-       } = (0, UD.I)(), JD = !(0, dD.shouldUseUkPrivacyPolicy)(), FD = eD.b ? "2.7" : "2.5";
+       } = (0, wI.D)(), JI = (0, kI.useNavigatePreserveSearch)(), iI = (0, rI.r)(), {
+         userContext: HI,
+         isUserContextUpdating: qI
+       } = (0, LI.b)(), ZI = (0, nI.z)(HI), KI = (0, nI.l)(), [yI, cI] = (0, pI.useState)(!1);
+       (0, pI.useEffect)((() => {
+         EI.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), (0, VI.d)()
+       }), [iI.key]);
+       const NI = () => {
+         const II = (0, kI.getPreviousLocation)();
+         null === II || II.startsWith("/play") ? JI((0, mI.i)({
+           name: HI.getPlayerName()
+         })) : JI(-1)
+       };
+       (0, DI.b)(NI);
+ ... (54 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1841` → after: `L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/174.js#L410) · [Before (L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/174.js#L1841)

```diff
-         className: "LegalText",
+         className: "MetaInventoryPage",
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1843-L1847` → after: `L412-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L412-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/174.js#L412-L417) · [Before (L1843-L1847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/174.js#L1843-L1847)

```diff
-           className: "BloxdInformationHeader FullyFancyText",
-           children: DD("homePage:privacyPolicy")
-         }), (0, hD.jsx)("p", {
-           children: (0, hD.jsxs)("em", {
-             children: ["Last updated: ", tD.h.toLocaleDateString()]
+           className: "MetaInventoryPageBackground",
+           children: (0, CI.jsx)("div", {
+             className: "MetaInventoryPageBackgroundTexture",
+             style: {
+               backgroundImage: `url(${gI})`
+             }
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1849-L1985` → after: `L419-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L419-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/174.js#L419-L479) · [Before (L1849-L1985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/174.js#L1849-L1985)

```diff
-         }), (0, hD.jsx)("p", {
-           children: "This Privacy Policy outlines how Bloxd LTD collects, uses, and protects your information when you visit and interact with Bloxd.io. This document is intended to provide clarity on our practices and your rights concerning your data."
-         }), (0, hD.jsx)("h2", {
-           children: "1. Who We Are"
-         }), (0, hD.jsx)("p", {
-           children: "At Bloxd.io, we take your privacy\u2014and the privacy of your children\u2014very seriously. This Privacy Policy explains how we collect, use, and protect the information of both you and your child when you use our website. Our goal is to make sure you unders … [truncated]
-         }), (0, hD.jsx)("p", {
-           children: "Whether you\u2019re a parent, guardian, or player, this document is designed to provide you with clear and straightforward information about our privacy practices. We\u2019re committed to providing a safe and enjoyable environment for our younger players whil … [truncated]
-         }), (0, hD.jsx)(GD, {
-           allowsPersonalizedAds: JD
-         }), eD.b && (0, hD.jsxs)(hD.Fragment, {
-           children: [(0, hD.jsx)(cD, {}), (0, hD.jsx)(CD, {})]
-         }), (0, hD.jsx)(VD, {
-           section: FD
-         }), (0, hD.jsx)("h2", {
-           children: "3. Third-Party Data Use"
- ... (121 more removed lines; see GitHub link above)
+         }), (0, CI.jsx)("div", {
+           className: "MetaInventoryPageHeader",
+           children: (0, CI.jsx)(PI.d, {
+             onClick: NI,
+             children: II("general:back")
+           })
+         }), (0, CI.jsxs)("div", {
+           className: "MetaInventoryPageBody",
+           children: [(0, CI.jsxs)("h1", {
+             className: "MetaInventoryPageTitle FullyFancyText",
+             children: [(0, CI.jsx)(XI.c, {}), II("metaInventory:title")]
+           }), dI && (0, CI.jsx)("div", {
+             className: "MetaInventoryPageMessage",
+             children: (0, CI.jsx)(xI.d, {})
+           }), null === ZI && !dI && (0, CI.jsxs)("div", {
+             className: "MetaInventoryPageMessage",
+ ... (45 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1999-L2015` → after: `L499-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L499-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/174.js#L499-L512) · [Before (L1999-L2015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/174.js#L1999-L2015)

```diff
-       const {
-         adMobPrivacyOptionsRequired: DD
-       } = (0, zD.p)(["adMobPrivacyOptionsRequired"]);
-       if (!DD) return null;
-       return (0, hD.jsx)(uD.h, {
-         className: "PrivacyChoicesButton",
-         onClick: () => {
-           (async () => {
-             try {
-               await jD.appBridge.request("ads.showPrivacyOptions", {})
-             } catch (DD) {
-               console.error("Failed to open AdMob privacy options:", DD)
-             }
-           })()
-         },
-         children: "Manage Privacy Choices"
- ... (1 more removed lines; see GitHub link above)
+       const II = (0, mI.f)();
+       if (function() {
+           const [II, JI] = (0, pI.useState)((() => gI.NotificationProvider.hasPopup()));
+           return (0, pI.useEffect)((() => {
+             const II = () => {
+               JI(gI.NotificationProvider.hasPopup())
+             };
+             return II(), gI.NotificationProvider.subscribePopupChanges(II)
+           }), []), II
+         }()) return "other";
+       if (0 === II.length) return null;
+       if ((0, EI.l)(II)) return "hub";
+       const JI = (0, EI.r)(II);
+       return JI === rI.r.SETTINGS ? "settings" : JI === rI.r.SEASON_PASS && (0, wI.C)() ? "blockPass" : "other"
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L2019-L2034` → after: `L516-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/174.js#L516-L517) · [Before (L2019-L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/174.js#L2019-L2034)

```diff
-       return (0, sD.useEffect)((() => {
-         const DD = window.location.hash.slice(1);
-         var JD;
-         "" !== DD && (null === (JD = document.getElementById(DD)) || void 0 === JD || JD.scrollIntoView())
-       }), []), (0, hD.jsxs)(hD.Fragment, {
-         children: [(0, xD.isDiscordClient)() && (0, hD.jsx)(hD.Fragment, {
-           children: (0, hD.jsx)(uD.h, {
-             className: "PrivacyChoicesButton",
-             onClick: () => {
-               (0, pD.m)()
-             },
-             children: "Adjust Discord Privacy Choices"
-           })
-         }), (0, hD.jsx)(iD, {}), (0, hD.jsx)(yD.c, {
-           className: "PrivacyPolicyLinks"
-         }), (0, hD.jsx)(TD, {})]
+       mI.b.close({
+         gameState: "landingPage"
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/175.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/175.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/175.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/175.js#L4)

```diff
-   9399: (DD, JD, FD) => {
+   9729: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L10-L13` → after: `L7-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L7-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/175.js#L7-L241) · [Before (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/175.js#L10-L13)

```diff
-       h: () => zD,
-       j: () => pD,
-       k: () => uD,
-       o: () => dD
+       e: () => wI
+     });
+     var pI = iI(5093),
+       rI = iI(4115),
+       mI = iI(5273),
+       EI = iI(1453);
+ 
+     function gI(II) {
+       let {
+         item: JI
+       } = II;
+       if ("giftVoucher" === JI.kind) {
+         const II = (0, pI.e)(JI.pack);
+         return null === II ? null : (0, EI.jsx)("img", {
+           className: "MetaInventoryItemArtPicture",
+           src: II,
+ ... (219 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L15-L22` → after: `L243-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L243-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/175.js#L243-L741) · [Before (L15-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/175.js#L15-L22)

```diff
-     var kD = FD(1447),
-       sD = FD(9403),
-       UD = FD(1349);
-     const xD = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       dD = "https://openai.com/policies/terms-of-use/",
-       uD = "https://openai.com/policies/privacy-policy/",
-       pD = "https://openai.com/enterprise-privacy/",
-       zD = "https://legal.mistral.ai/terms/privacy-policy";
+     var pI = iI(66),
+       rI = iI(2089),
+       mI = iI(805),
+       EI = iI(468),
+       gI = iI(2207),
+       wI = iI(1630),
+       MI = iI(2114),
+       uI = iI(2066),
+       xI = iI(5596);
+     const kI = {
+       retries: 2,
+       minTimeout: 2e3
+     };
+     var eI = iI(1477),
+       PI = iI(2200),
+       DI = iI(1481),
+ ... (483 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L27` → after: `L769-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L769-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/175.js#L769-L915) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/175.js#L27)

```diff
-       } = (0, kD.I)();
+       } = (0, XI.D)(), rI = gJ(), mI = null !== (JI = null === iI || void 0 === iI ? void 0 : iI.tags.filter(JJ)) && void 0 !== JI ? JI : [];
+       return iI && 0 !== mI.length ? (0, bI.jsxs)("div", {
+         className: "PlayerProfileTags",
+         children: [(0, bI.jsx)("div", {
+           className: "PlayerProfileTagsTitle SmallTextBold",
+           children: pI("homePage:profileTagsTitle")
+         }), (0, bI.jsx)("div", {
+           className: "PlayerProfileTagsList",
+           children: mI.map((II => {
+             const JI = rI(II);
+             return (0, bI.jsx)("button", {
+               type: "button",
+               className: NI()("PlayerProfileTag", EJ[iJ(II).rarity]),
+               onClick: () => {
+                 var JI;
+                 rJ.NotificationProvider.showCustomPopup({
+ ... (131 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L29-L34` → after: `L917-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L917-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/175.js#L917-L942) · [Before (L29-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/175.js#L29-L34)

```diff
-         children: [DD("aiHelperSafetyCheck:notice"), " ", (0, UD.jsx)(sD.b, {
-           href: pD,
-           children: DD("aiHelperSafetyCheck:openAiPrivacy")
-         }), " ", (0, UD.jsx)(sD.b, {
-           href: zD,
-           children: DD("aiHelperSafetyCheck:privacyPolicy")
+         children: [(0, bI.jsxs)("div", {
+           className: "PlayerProfilePrivacyHeading",
+           children: [(0, bI.jsx)("div", {
+             className: "PlayerProfilePrivacySectionLabel SmallTextBold",
+             children: pI("friendsFeed:privacyTitle")
+           }), (0, bI.jsx)("div", {
+             className: "PlayerProfilePrivacyHeadingSubtitle SmallTextLight",
+             children: pI("friendsFeed:privacySubtitle")
+           })]
+         }), (0, bI.jsx)(hJ, {
+           labelKey: "friendsFeed:privacyPlays",
+           className: "PlayerProfilePrivacySectionLongOptions",
+           values: xJ.h,
+           valueLabelKeys: HJ,
+           value: JI.ffPlays,
+           onChange: II => {
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L42-L46` → after: `L1057-L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR1057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L1057-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/175.js#L1057-L1094) · [Before (L42-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/175.js#L42-L46)

```diff
-       } = (0, kD.I)();
-       return (0, UD.jsxs)(UD.Fragment, {
-         children: [DD("superBotXd:deepSeekNotice"), " ", (0, UD.jsx)(sD.b, {
-           href: xD,
-           children: DD("superBotXd:deepSeekPrivacyPolicy")
+       } = (0, XI.D)(), {
+         userContext: JI
+       } = (0, DI.b)(), iI = (0, NJ.z)(JI);
+       if (null === iI || 0 === iI.items.length) return null;
+       const pI = (0, CJ.b)(iI.items),
+         rI = function(II) {
+           return II.items.filter((II => II.isNew)).length
+         }(iI) > 0;
+       return (0, bI.jsxs)("section", {
+         className: "MetaInventoryProfileRow",
+         children: [(0, bI.jsxs)("h2", {
+           className: "MetaInventoryProfileRowTitle SmallTextBold",
+           children: [(0, bI.jsx)(cJ.c, {}), II("metaInventory:title")]
+         }), (0, bI.jsxs)(KI.LinkPreserveSearch, {
+           className: "MetaInventoryProfileRowLink",
+           to: FJ.d,
+ ... (22 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L54-L61` → after: `L1256-L1788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L1256-L1788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/175.js#L1256-L1788) · [Before (L54-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/175.js#L54-L61)

```diff
-       } = (0, kD.I)();
-       return (0, UD.jsxs)(UD.Fragment, {
-         children: [DD("aiHelperChatGpt:notice"), " ", (0, UD.jsx)(sD.b, {
-           href: dD,
-           children: DD("aiHelperChatGpt:terms")
-         }), " ", (0, UD.jsx)(sD.b, {
-           href: uD,
-           children: DD("aiHelperChatGpt:privacyPolicy")
+       } = (0, XI.D)(), AI = (0, eI.w)(), {
+         playerName: VI,
+         playerUrlName: GI
+       } = (0, rI.A)(), jI = (0, rI.r)(), oI = (0, mI.e)(jI.pathname), sI = oI && ("urlId" in oI ? `urlId:${oI.urlId}` : `name:${oI.lowerCaseName}`), TI = (0, pI.useRef)(sI);
+       TI.current = sI;
+       const {
+         userContext: dI,
+         isUserContextUpdating: aI
+       } = (0, DI.b)(), OI = (0, pI.useRef)(null), YI = (0, pI.useRef)(null), QI = (0, pI.useRef)(null), UI = (0, pI.useRef)(!1), lI = (0, pI.useRef)(null), zI = (0, pI.useRef)((0, EI.nc)(Ii)), [BI, IJ] = (0, pI.useState)((() => {
+         const II = oI && cI.b.peek(dI, oI);
+         return II ? {
+           status: "loaded",
+           profile: II,
+           playerKey: sI
+         } : {
+           status: "loading"
+ ... (517 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/176.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/176.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/176.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/176.js#L2)

```diff
- export const ids = [175, 176, 722];
+ export const ids = [176];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L4` → after: `L4-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L4-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/176.js#L4-L167) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/176.js#L4)

```diff
-   9403: (DD, JD, FD) => {
+   38565: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       MetaInventoryTutorial: () => AI
+     });
+     iI(9720);
+     var pI = iI(66),
+       rI = iI(88),
+       mI = iI(2089),
+       EI = iI(12),
+       gI = iI(12277),
+       wI = iI(1566),
+       MI = iI(2008),
+       uI = iI(1868),
+       xI = iI(38574),
+       kI = iI(1481),
+       eI = iI(6729),
+ ... (148 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L6` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/176.js#L169-L170) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/176.js#L6)

```diff
-       b: () => sD
+       d: () => uI,
+       g: () => MI
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L8` → after: `L172-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L172-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/176.js#L172-L230) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/176.js#L8)

```diff
-     var kD = FD(1349);
+     var pI = iI(66),
+       rI = iI(453),
+       mI = iI(1429),
+       EI = iI(1441),
+       gI = iI(1857),
+       wI = iI(5422);
+ 
+     function MI() {
+       const II = (0, mI.f)();
+       if (function() {
+           const [II, JI] = (0, pI.useState)((() => gI.NotificationProvider.hasPopup()));
+           return (0, pI.useEffect)((() => {
+             const II = () => {
+               JI(gI.NotificationProvider.hasPopup())
+             };
+             return II(), gI.NotificationProvider.subscribePopupChanges(II)
+ ... (43 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L12` → after: `L234-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L234-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/176.js#L234-L361) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/176.js#L12)

```diff
-         href: JD,
+         tutorial: JI,
+         step: iI,
+         enabled: pI = !0
+       } = II;
+       const rI = PI(JI);
+       return pI && rI === iI
+     }
+ 
+     function XI(II, JI) {
+       const iI = (0, kI.n)(II),
+         pI = iI.indexOf(JI);
+       return !iI.slice(pI + 1).some((JI => (0, kI.t)(II, JI)))
+     }
+ 
+     function HI(II, JI, iI, pI) {
+       let {
+ ... (112 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L15-L22` → after: `L364-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L364-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/176.js#L364-L454) · [Before (L15-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/176.js#L15-L22)

```diff
-       return (0, kD.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: JD,
-         target: "_blank",
-         rel: "noreferrer noopener",
-         children: [FD, " ", (0, kD.jsx)("span", {
-           "aria-hidden": "true",
-           children: "\u2197"
+       const {
+         getArrowProps: PI,
+         getTooltipProps: DI,
+         setTooltipRef: LI,
+         setTriggerRef: XI,
+         update: HI
+       } = (0, gI.b)({
+         placement: iI,
+         trigger: null,
+         visible: !0,
+         interactive: !0,
+         closeOnOutsideClick: !1,
+         offset: [0, xI]
+       });
+       (0, mI.useLayoutEffect)((() => {
+         XI(JI)
+ ... (75 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L27` → after: `L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/176.js#L474) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/176.js#L27)

```diff
-   9399: (DD, JD, FD) => {
+   12277: (II, JI, iI) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L33` → after: `L477-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L477-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/176.js#L477-L554) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/176.js#L33)

```diff
-       h: () => zD,
+       f: () => kI,
+       g: () => rI.g,
+       h: () => rI.h,
+       k: () => rI.j,
+       n: () => rI.m
+     });
+     var pI = iI(3227),
+       rI = iI(1653);
+     const mI = II => {
+         const JI = [];
+         let iI = II;
+         for (; iI && iI !== document.body;) {
+           const II = getComputedStyle(iI).zIndex;
+           "auto" !== II && JI.push(Number(II) || 0), iI = iI.parentElement
+         }
+         return JI.reverse()
+ ... (62 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L36` → after: `L557-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L557-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/176.js#L557-L561) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/176.js#L36)

```diff
-       o: () => dD
+       n: () => KI,
+       o: () => bI,
+       q: () => VI,
+       t: () => nI,
+       x: () => jI
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L38-L45` → after: `L563-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L563-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/176.js#L563-L588) · [Before (L38-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/176.js#L38-L45)

```diff
-     var kD = FD(1447),
-       sD = FD(9403),
-       UD = FD(1349);
-     const xD = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       dD = "https://openai.com/policies/terms-of-use/",
-       uD = "https://openai.com/policies/privacy-policy/",
-       pD = "https://openai.com/enterprise-privacy/",
-       zD = "https://legal.mistral.ai/terms/privacy-policy";
+     var pI = iI(32);
+     const rI = {
+         codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
+         worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
+       },
+       mI = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
+       EI = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
+       gI = mI.filter((II => "docsButton" !== II)),
+       wI = EI.filter((II => "aiHelperButton" !== II)),
+       MI = "codeEditorTutorials",
+       uI = {
+         codeBlockIntro: "codeBlockIntroShown",
+         worldCodeIntro: "worldCodeIntroShown"
+       },
+       xI = {
+         welcome: "welcomeComplete",
+ ... (10 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L48-L59` → after: `L591-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L591-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/176.js#L591-L593) · [Before (L48-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/176.js#L48-L59)

```diff
-       const {
-         t: DD
-       } = (0, kD.I)();
-       return (0, UD.jsxs)(UD.Fragment, {
-         children: [DD("aiHelperSafetyCheck:notice"), " ", (0, UD.jsx)(sD.b, {
-           href: pD,
-           children: DD("aiHelperSafetyCheck:openAiPrivacy")
-         }), " ", (0, UD.jsx)(sD.b, {
-           href: zD,
-           children: DD("aiHelperSafetyCheck:privacyPolicy")
-         })]
-       })
+       HI.forEach((II => {
+         II()
+       }))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L63-L71` → after: `L597-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L597-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/176.js#L597-L687) · [Before (L63-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/176.js#L63-L71)

```diff
-       const {
-         t: DD
-       } = (0, kD.I)();
-       return (0, UD.jsxs)(UD.Fragment, {
-         children: [DD("superBotXd:deepSeekNotice"), " ", (0, UD.jsx)(sD.b, {
-           href: xD,
-           children: DD("superBotXd:deepSeekPrivacyPolicy")
-         })]
-       })
+       if (!kI) {
+         const II = pI.g.getItem(MI);
+         kI = {
+           codeBlockIntroShown: !1,
+           worldCodeIntroShown: !1,
+           welcomeComplete: !1,
+           docsOverviewComplete: !1,
+           aiHelperOverviewComplete: !1,
+           ..."object" === typeof II && null !== II ? II : {}
+         }
+       }
+       return kI
+     }
+ 
+     function ZI(II) {
+       const JI = hI();
+ ... (75 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L75-L88` → after: `L691-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L691-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/176.js#L691-L709) · [Before (L75-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/176.js#L75-L88)

```diff
-       const {
-         t: DD
-       } = (0, kD.I)();
-       return (0, UD.jsxs)(UD.Fragment, {
-         children: [DD("aiHelperChatGpt:notice"), " ", (0, UD.jsx)(sD.b, {
-           href: dD,
-           children: DD("aiHelperChatGpt:terms")
-         }), " ", (0, UD.jsx)(sD.b, {
-           href: uD,
-           children: DD("aiHelperChatGpt:privacyPolicy")
-         })]
-       })
-     }
-   }
+       (LI || 0 !== PI.size || 0 !== DI.size) && (LI = null, PI.clear(), DI.clear(), qI())
+     }
+ 
+     function oI(II, JI) {
+       const iI = JI ? II : eI === II ? null : eI;
+       iI !== eI && (eI = iI, qI())
+     }
+ 
+     function fI(II, JI) {
+       XI.has(II) === JI && (JI ? XI.delete(II) : XI.add(II), qI())
+     }
+ 
+     function sI(II) {
+       return HI.add(II), () => {
+         HI.delete(II)
+       }
+ ... (3 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/177.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/177.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703)

#### 1. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/177.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/177.js#L4)

```diff
-   9406: (DD, JD, FD) => {
+   9747: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L8-L9` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/177.js#L8-L26) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/177.js#L8-L9)

```diff
-     var kD = FD(1447),
-       sD = FD(1349);
+     var pI = iI(66),
+       rI = iI(2089),
+       mI = iI(805),
+       EI = iI(2679),
+       gI = iI(1429),
+       wI = iI(9727),
+       MI = iI(1566),
+       uI = iI(1908),
+       xI = iI(2021),
+       kI = iI(2083),
+       eI = iI(2008),
+       PI = iI(7113),
+       DI = iI(1481),
+       LI = iI(9754),
+       XI = iI(9765),
+       HI = iI(1453);
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L14-L16` → after: `L31-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L31-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/177.js#L31-L60) · [Before (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/177.js#L14-L16)

```diff
-       } = (0, kD.I)();
-       return (0, sD.jsxs)("div", {
-         className: "LegalText",
+       } = (0, MI.D)(), JI = (0, kI.useNavigatePreserveSearch)(), iI = (0, rI.r)(), {
+         userContext: LI,
+         isUserContextUpdating: qI
+       } = (0, DI.b)(), {
+         feed: hI,
+         answer: KI,
+         refetch: yI
+       } = (0, XI.l)(LI, qI ? null : XI.i);
+       (0, pI.useEffect)((() => {
+         EI.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), gI.b.close({
+           gameState: "landingPage"
+         })
+       }), [iI.key]);
+       const cI = (0, mI.i)({
+ ... (14 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L18-L22` → after: `L62-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L62-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/177.js#L62-L67) · [Before (L18-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/177.js#L18-L22)

```diff
-           className: "BloxdInformationHeader FullyFancyText",
-           children: DD("homePage:termsOfService")
-         }), (0, sD.jsx)("p", {
-           children: (0, sD.jsx)("em", {
-             children: "Last updated: December 14, 2026"
+           className: "FriendsFeedPageBackground",
+           children: (0, HI.jsx)("div", {
+             className: "FriendsFeedPageBackgroundTexture",
+             style: {
+               backgroundImage: `url(${wI})`
+             }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L24-L45` → after: `L69-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L69-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/177.js#L69-L90) · [Before (L24-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/177.js#L24-L45)

```diff
-         }), (0, sD.jsx)("p", {
-           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
-         }), (0, sD.jsx)("h3", {
-           children: "1. General Information"
-         }), (0, sD.jsx)("p", {
-           children: "We may update these Terms at any time. When we do, we\u2019ll post the revised version on our website with the new effective date. Your continued use of Bloxd.io after the changes take effect means you accept the updated Terms. If you do not agree to the chan … [truncated]
-         }), (0, sD.jsx)("h3", {
-           children: "2. Definitions"
-         }), (0, sD.jsx)("p", {
-           children: (0, sD.jsxs)("ul", {
-             children: [(0, sD.jsx)("li", {
-               children: '"Account" means the account you create to access the Services.'
-             }), (0, sD.jsx)("li", {
-               children: '"Company" refers to Bloxd LTD and its affiliates, subsidiaries, and associated entities.'
-             }), (0, sD.jsx)("li", {
-               children: '"Services" includes the Bloxd.io website, our iOS and Android apps, games, content, and related services provided by us.'
- ... (6 more removed lines; see GitHub link above)
+         }), (0, HI.jsx)("div", {
+           className: "FriendsFeedPageHeader",
+           children: (0, HI.jsx)(eI.e, {
+             onClick: nI,
+             children: II("general:back")
+           })
+         }), (0, HI.jsxs)("div", {
+           className: "FriendsFeedPageBody",
+           children: [(0, HI.jsx)("h1", {
+             className: "FriendsFeedPageTitle FullyFancyText",
+             children: II("friendsFeed:title")
+           }), "failed" === KI && (0, HI.jsxs)("div", {
+             className: "FriendsFeedPageMessage",
+             children: [(0, HI.jsx)(uI.d, {
+               name: "face-dizzy"
+             }), (0, HI.jsx)("div", {
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L47-L98` → after: `L92-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L92-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/177.js#L92-L96) · [Before (L47-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/177.js#L47-L98)

```diff
-           })
-         }), (0, sD.jsx)("h3", {
-           children: "3. Age Requirements"
-         }), (0, sD.jsx)("p", {
-           children: "To use Bloxd.io, you must be at least 13 years old. If you are under 13, you need permission from a parent or guardian. By using our Services, you confirm that you meet this age or permission requirement."
-         }), (0, sD.jsx)("h3", {
-           children: "4. Account Creation and Security"
-         }), (0, sD.jsx)("p", {
-           children: (0, sD.jsxs)("ul", {
-             children: [(0, sD.jsx)("li", {
-               children: "Account Information: You agree to provide accurate and complete information when creating your account. You are responsible for keeping your account information secure and confidential."
-             }), (0, sD.jsx)("li", {
-               children: "Account Security: Notify us immediately if you suspect unauthorized access to your account. We are not liable for any loss or damage arising from your failure to secure your account."
-             })]
-           })
-         }), (0, sD.jsx)("h3", {
- ... (36 more removed lines; see GitHub link above)
+           }), "waiting" === KI && (0, HI.jsx)("div", {
+             className: "FriendsFeedPageMessage",
+             children: (0, HI.jsx)(xI.d, {})
+           }), hI && hI.entries.length > 0 && (0, HI.jsx)(ZI, {
+             feed: hI
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/178.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/178.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/178.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/178.js#L4)

```diff
-   9415: (DD, JD, FD) => {
+   44112: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L8-L27` → after: `L9-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L9-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/178.js#L9-L303) · [Before (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/178.js#L8-L27)

```diff
-     var kD = FD(1875),
-       sD = FD(66),
-       UD = FD(121),
-       xD = FD(1952),
-       dD = FD(412),
-       uD = FD(414),
-       pD = FD(2578);
-     const zD = new URL(dD.n[uD.e.PRODUCTION]).origin;
-     var jD = FD(1349);
- 
-     function tD() {
-       const DD = (0, xD.u)();
-       return (0, sD.useEffect)((() => {
-         const JD = UD.currentUrl.getSearchParam("code");
-         UD.currentUrl.removeSearchParam("code"), null === JD && (console.error("No authorization code found in the URL"), window.close());
-         const FD = {
- ... (4 more removed lines; see GitHub link above)
+     var pI = iI(66),
+       rI = iI(1427),
+       mI = iI.n(rI),
+       EI = iI(468),
+       gI = iI(805),
+       wI = iI(4581),
+       MI = iI(2114),
+       uI = iI(1566),
+       xI = iI(5220),
+       kI = iI(1639),
+       eI = iI(4325),
+       PI = iI(2987),
+       DI = iI(2083),
+       LI = iI(1908),
+       XI = iI(1477),
+       HI = iI(9754),
+ ... (279 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L29-L39` → after: `L305-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L305-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/178.js#L305-L535) · [Before (L29-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/178.js#L29-L39)

```diff
-           null === (kD = window.opener) || void 0 === kD || kD.postMessage(FD, DD)
-         }
-         var sD;
-         setTimeout((() => {
-           window.close()
-         }), 1e3)
-       })), (0, jD.jsx)("div", {
-         className: "AuthCallback",
-         children: (0, jD.jsx)(kD.c, {
-           showFace: !0,
-           loading: !0
+           return null !== (JI = null === wI || void 0 === wI ? void 0 : wI.getFriendsFeedAchievementTitle(II)) && void 0 !== JI ? JI : null
+         },
+         formatMinutes: xI.d
+       })), [gI.code, wI]), DI = JI.viewerName.toLowerCase(), LI = (0, HI.i)(iI), hI = (0, uI.m)(gI.code, "friendsFeed:today"), KI = (0, XI.w)();
+       return (0, ZI.jsx)(kI.d, {
+         level: 2,
+         surface: "panel",
+         className: mI()("PlayerProfileFriendsFeedList", {
+           PlayerProfileFriendsFeedListPortrait: KI
+         }),
+         children: LI.map((II => (0, ZI.jsxs)("div", {
+           className: "PlayerProfileFriendsFeedDay",
+           children: [(0, ZI.jsx)("div", {
+             className: "PlayerProfileFriendsFeedDayLabel SmallTextLight",
+             children: (0, HI.d)(EI, hI, II.dayStart, eI)
+           }), (0, ZI.jsx)("ul", {
+ ... (215 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/179.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/179.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/179.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/179.js#L2)

```diff
- export const ids = [179];
+ export const ids = [179, 180];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L4` → after: `L4-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L4-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/179.js#L4-L89) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/179.js#L4)

```diff
-   9422: (DD, JD, FD) => {
+   9795: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => rI
+     });
+     var pI = iI(1453);
+ 
+     function rI(II) {
+       let {
+         href: JI,
+         children: iI
+       } = II;
+       return (0, pI.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: JI,
+         target: "_blank",
+         rel: "noreferrer noopener",
+ ... (70 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L9-L34` → after: `L95-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L95-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/179.js#L95-L105) · [Before (L9-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/179.js#L9-L34)

```diff
-       sD = FD(1952),
-       UD = FD(1319),
-       xD = FD.n(UD),
-       dD = FD(414),
-       uD = FD(7637),
-       pD = FD(1788),
-       zD = FD(1942),
-       jD = FD(6774),
-       tD = FD(1862),
-       eD = FD(6352),
-       yD = FD(5051),
-       hD = FD(6780),
-       rD = FD(2204),
-       GD = FD(6770),
-       BD = FD(1385),
-       LD = FD(1324),
- ... (10 more removed lines; see GitHub link above)
+       mI = iI(1566),
+       EI = iI(870),
+       gI = iI(958),
+       wI = iI(2008),
+       MI = iI(1821),
+       uI = iI(12),
+       xI = iI(2358),
+       kI = iI(5755),
+       eI = iI(5760),
+       PI = iI(6128),
+       DI = iI(1453);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L38-L41` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/179.js#L109) · [Before (L38-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/179.js#L38-L41)

```diff
-         pack: JD,
-         view: FD,
-         favourite: kD,
-         notice: sD
+         allowsPersonalizedAds: JI
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L43-L85` → after: `L111-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L111-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/179.js#L111-L149) · [Before (L43-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/179.js#L43-L85)

```diff
-       const {
-         width: UD,
-         height: dD
-       } = uD.w.thumb, {
-         live: jD
-       } = JD;
-       return (0, bD.jsx)("div", {
-         className: "ShaderPackCard",
-         children: (0, bD.jsxs)(VD.e, {
-           level: 3,
-           size: "medium",
-           interactive: !0,
-           surface: "raised",
-           className: "ShaderPackCardTile",
-           children: [(0, bD.jsxs)(zD.LinkPreserveSearch, {
-             to: (0, CD.eb)(JD.packId),
- ... (27 more removed lines; see GitHub link above)
+       return (0, DI.jsxs)(DI.Fragment, {
+         children: [(0, DI.jsx)("h2", {
+           children: "4. Cookies and Tracking Technologies"
+         }), (0, DI.jsx)("h3", {
+           children: "4.1 What Are Cookies?"
+         }), (0, DI.jsx)("p", {
+           children: "Cookies are small data files stored on your device that help identify you when you visit a website. They allow the site to remember your preferences and provide a smoother experience."
+         }), (0, DI.jsx)("h3", {
+           children: "4.2 Types of Cookies We Use"
+         }), (0, DI.jsx)("p", {
+           children: "We use different types of cookies to enhance your experience and ensure that Bloxd.io\xa0functions properly. Here\u2019s what each type of cookie does:"
+         }), (0, DI.jsxs)("table", {
+           children: [(0, DI.jsxs)("tr", {
+             children: [(0, DI.jsx)("td", {
+               children: (0, DI.jsx)("p", {
+                 children: "Type of Cookie"
+ ... (23 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L87-L97` → after: `L151-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L151-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/179.js#L151-L205) · [Before (L87-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/179.js#L87-L97)

```diff
-           }), jD && (0, bD.jsxs)("div", {
-             className: "ShaderPackCardStats",
-             children: [(0, bD.jsxs)("div", {
-               className: "ShaderPackCardUses SmallTextBold",
-               children: [(0, bD.jsx)(pD.e, {
-                 name: "download"
-               }), (0, cD.N)(jD.downloads)]
-             }), kD && (0, bD.jsx)(tD.z, {
-               onClick: kD.onToggle,
-               isLiked: !0 === kD.isFavourite,
-               isLoading: null === kD.isFavourite
+           }), (0, DI.jsxs)("tr", {
+             children: [(0, DI.jsx)("td", {
+               children: (0, DI.jsx)("p", {
+                 children: "Analytical Cookies"
+               })
+             }), (0, DI.jsx)("td", {
+               children: (0, DI.jsx)("p", {
+                 children: "Help us understand how players use the site by collecting anonymized data (e.g., pages visited)."
+               })
+             }), (0, DI.jsx)("td", {
+               children: (0, DI.jsx)("p", {
+                 children: "Tracking the number of visitors or identifying popular game features."
+               })
+             })]
+           }), (0, DI.jsxs)("tr", {
+             children: [(0, DI.jsx)("td", {
+ ... (39 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L100` → after: `L208-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L208-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/179.js#L208-L222) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/179.js#L100)

```diff
-         })
+         }), (0, DI.jsx)("h3", {
+           children: "4.3 Managing Cookies"
+         }), (0, DI.jsx)("p", {
+           children: "You can control cookie settings through your browser. Below are links to guides on how to manage cookies for common browsers:"
+         }), (0, DI.jsxs)("ul", {
+           children: [(0, DI.jsx)("li", {
+             children: "Google Chrome: Go to Settings > Privacy and Security > Clear browsing data > Cookies and other site data."
+           }), (0, DI.jsx)("li", {
+             children: "Mozilla Firefox: Go to Options > Privacy & Security > Cookies and Site Data > Clear Data."
+           }), (0, DI.jsx)("li", {
+             children: "Safari: Go to Preferences > Privacy > Manage Website Data > Remove All."
+           }), (0, DI.jsx)("li", {
+             children: "Microsoft Edge: Go to Settings > Cookies and site permissions > Manage and delete cookies and site data."
+           })]
+         })]
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L107-L112` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/179.js#L228) · [Before (L107-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/179.js#L107-L112)

```diff
-         results: JD,
-         loading: FD,
-         failed: kD,
-         onRetry: sD,
-         view: UD,
-         previewView: dD
+         allowsPersonalizedAds: JI
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L114-L128` → after: `L230-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L230-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/179.js#L230-L309) · [Before (L114-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/179.js#L114-L128)

```diff
-       const {
-         t: uD
-       } = (0, qD.I)(), pD = (0, iD.j)(), zD = Date.now(), jD = null === JD ? 0 : "owned" === JD.kind ? JD.packs.length : JD.page.results.length;
-       return (0, bD.jsxs)("div", {
-         className: xD()("ShaderPackBrowseResults", {
-           Loading: FD && null !== JD
-         }),
-         children: [FD && null === JD && (0, bD.jsx)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: (0, bD.jsx)(ID.c, {})
-         }), kD && (0, bD.jsxs)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: [uD("shaderPackListing:loadFailed"), (0, bD.jsx)(tD.h, {
-             onClick: sD,
-             children: uD("general:tryAgain")
+       return (0, DI.jsxs)(DI.Fragment, {
+         children: [(0, DI.jsx)("h2", {
+           children: "2. Information We Collect, Why We Collect It, and How It Is Used"
+         }), (0, DI.jsx)("h3", {
+           children: "2.1 Visitors"
+         }), (0, DI.jsx)("h4", {
+           children: "2.1.1 Data Collection and Usage"
+         }), (0, DI.jsxs)("p", {
+           children: ["When you interact with Bloxd.io, certain data is collected to ensure the website operates correctly and securely. By default, we apply the highest level of privacy protection for all visitors. This means that we collect only the minimal amount of information … [truncated]
+         }), (0, DI.jsxs)("table", {
+           children: [(0, DI.jsxs)("tr", {
+             children: [(0, DI.jsx)("td", {
+               children: (0, DI.jsx)("p", {
+                 children: "Type of Information"
+               })
+             }), (0, DI.jsx)("td", {
+ ... (64 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L130-L158` → after: `L311-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L311-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/179.js#L311-L583) · [Before (L130-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/179.js#L130-L158)

```diff
-         }), "listing" === (null === JD || void 0 === JD ? void 0 : JD.kind) && jD > 0 && (0, bD.jsx)("div", {
-           className: "ShaderPackBrowseGrid",
-           children: JD.page.results.map((DD => (0, bD.jsx)(TD, {
-             pack: {
-               packId: DD.packId,
-               name: DD.name,
-               live: DD
-             },
-             view: dD,
-             favourite: {
-               isFavourite: pD.isFavourite(DD.packId),
-               onToggle: () => {
-                 pD.toggle(DD.packId)
-               }
-             }
-           }, DD.packId)))
- ... (13 more removed lines; see GitHub link above)
+         }), (0, DI.jsx)("p", {
+           children: "Visitors can also buy from the store without logging in; section 2.3.3 describes what is collected when they do."
+         }), (0, DI.jsx)("p", {
+           children: "On our mobile apps, your phone keeps your guest login in its own backup (the iPhone Keychain, or Google's Block Store on Android, end-to-end encrypted where your phone supports it), so reinstalling or moving to a new phone usually keeps your account. Deleting … [truncated]
+         }), (0, DI.jsxs)("p", {
+           children: ["Data Retention:\xa0Data related to visitors is retained as long as the account is active, or ", pI, " months after your last play session. If a user requests account deletion, the associated data will be deleted promptly, typically within 30 days after the r … [truncated]
+         }), (0, DI.jsx)("h3", {
+           children: "2.2 Chat Rooms"
+         }), (0, DI.jsx)("p", {
+           children: "Bloxd.io includes online social features, such as chat rooms, where players can interact. We implement several measures to ensure chat safety:"
+         }), (0, DI.jsxs)("ul", {
+           children: [(0, DI.jsx)("li", {
+             children: "Automated Moderation: Tools are used to automatically detect and filter inappropriate content."
+           }), (0, DI.jsx)("li", {
+             children: "Manual Moderation: Human moderators review flagged content to ensure compliance with our chat safety rules."
+           }), (0, DI.jsx)("li", {
+ ... (257 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L164-L181` → after: `L590-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L590-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/179.js#L590-L591) · [Before (L164-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/179.js#L164-L181)

```diff
-       return "mine" === DD.section ? "shaderPackListing:noOwnPacks" : (0, CD.z)(DD) ? "general:noResults" : "favourites" === DD.section ? "shaderPackListing:noFavourites" : "general:noResults"
-     }
-     var ED = FD(9449);
-     const YD = 24,
-       MD = {
-         favourites: "general:favourites",
-         mine: "shaderPackListing:mine"
-       };
- 
-     function ND() {
-       var DD, JD, FD, UD;
-       const {
-         t: ID
-       } = (0, qD.I)(), cD = (0, zD.useNavigatePreserveSearch)(), ZD = (0, sD.p)(), {
-         userContext: VD,
-         isUserContextUpdating: TD
- ... (2 more removed lines; see GitHub link above)
+       let {
+         allowsPersonalizedAds: JI
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L183-L288` → after: `L593-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L593-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/179.js#L593-L683) · [Before (L183-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/179.js#L183-L288)

```diff
-       (0, kD.useEffect)((() => {
-         lD(null !== QD && void 0 !== QD ? QD : ""), OD.current && (OD.current.value = null !== QD && void 0 !== QD ? QD : "")
-       }), [QD]);
-       const [XD, wD] = (0, kD.useState)(null), [WD, AD] = (0, kD.useState)(!1), [DJ, JJ] = (0, kD.useState)(!1), [FJ, kJ] = (0, kD.useState)(0), sJ = (0, kD.useRef)(0), UJ = JSON.stringify(vD), xJ = (0, CD.t)();
- 
-       function dJ() {
-         null !== xJ ? (cD(xJ), LD.d.openPage(dD.n.SETTINGS, {
-           openSettingsCategory: "Ct"
-         })) : cD("/")
-       }
- 
-       function uJ(DD) {
-         gD((JD => {
-           (0, CD.sb)(JD, {
-             ...vD,
-             pageNumber: 1,
- ... (90 more removed lines; see GitHub link above)
+       return (0, DI.jsxs)(DI.Fragment, {
+         children: [(0, DI.jsx)("h3", {
+           children: "3.3 Service Providers"
+         }), (0, DI.jsx)("p", {
+           children: "We work with trusted third-party service providers to help operate the website and apps and deliver services effectively. These providers only receive the data necessary to perform their functions and are required to maintain the confidentiality and security  … [truncated]
+         }), (0, DI.jsx)("h4", {
+           children: "Hosting and Data Storage"
+         }), (0, DI.jsxs)("table", {
+           children: [(0, DI.jsxs)("tr", {
+             children: [(0, DI.jsx)("td", {
+               children: (0, DI.jsx)("p", {
+                 children: "Service Provider"
+               })
+             }), (0, DI.jsx)("td", {
+               children: (0, DI.jsx)("p", {
+                 children: "What They Collect"
+ ... (75 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L290-L294` → after: `L685-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L685-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/179.js#L685-L695) · [Before (L290-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/179.js#L290-L294)

```diff
-               }), Object.keys(MD).map((DD => (0, bD.jsx)(tD.X, {
-                 active: vD.section === DD,
-                 onClick: () => {
-                   uJ({
-                     section: DD
+               }), (0, DI.jsx)("td", {
+                 children: (0, DI.jsx)("p", {
+                   children: "What They Do"
+                 })
+               })]
+             }), (0, DI.jsxs)("tr", {
+               children: [(0, DI.jsx)("td", {
+                 children: (0, DI.jsx)("p", {
+                   children: (0, DI.jsx)("a", {
+                     href: "https://www.anthropic.com/legal/commercial-terms",
+                     children: "Anthropic"
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L308-L318` → after: `L698-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L698-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/179.js#L698-L705) · [Before (L308-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/179.js#L308-L318)

```diff
-               }), (0, bD.jsx)(rD.b, {
-                 className: "ShaderPackBrowseSearchInput",
-                 placeholderText: ID("shaderPackListing:searchPlaceholder"),
-                 maxLength: uD.Q,
-                 defaultValue: PD,
-                 domRef: OD,
-                 onValueChange: lD,
-                 onEnter: pJ
-               }), (0, bD.jsx)(tD.h, {
-                 onClick: pJ,
-                 children: ID("general:search")
+               }), (0, DI.jsx)("td", {
+                 children: (0, DI.jsx)("p", {
+                   children: "What our staff\u2019s AI tools read from session recordings (section 2.5) and shared AI Helper chats (section 2.7)"
+                 })
+               }), (0, DI.jsx)("td", {
+                 children: (0, DI.jsx)("p", {
+                   children: "Runs AI models our staff use to find and fix problems in the game and to improve the AI Helper."
+                 })
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L320-L329` → after: `L707-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L707-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/179.js#L707-L722) · [Before (L320-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/179.js#L320-L329)

```diff
-             }), !eJ && (0, bD.jsxs)(tD.X, {
-               className: xD()("ShaderPackBrowseFilterToggle", {
-                 Open: aD
-               }),
-               pressed: aD,
-               onClick: () => {
-                 RD(!aD)
-               },
-               children: [ID("shaderPackListing:filter"), " ", (0, bD.jsx)(pD.e, {
-                 name: aD ? "angle-up" : "angle-down"
+             }), (0, DI.jsxs)("tr", {
+               children: [(0, DI.jsx)("td", {
+                 children: (0, DI.jsx)("p", {
+                   children: (0, DI.jsx)("a", {
+                     href: HI.i,
+                     children: "OpenAI"
+                   })
+                 })
+               }), (0, DI.jsx)("td", {
+                 children: (0, DI.jsx)("p", {
+                   children: "What our staff\u2019s AI tools read from session recordings (section 2.5) and shared AI Helper chats (section 2.7)"
+                 })
+               }), (0, DI.jsx)("td", {
+                 children: (0, DI.jsx)("p", {
+                   children: "Runs AI models our staff use to find and fix problems in the game and to improve the AI Helper."
+                 })
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L331-L366` → after: `L724-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L724-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/179.js#L724-L748) · [Before (L331-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/179.js#L331-L366)

```diff
-             }), (0, bD.jsx)("div", {
-               className: "ShaderPackBrowseSpace"
-             }), nD.featureFlags.settings.canUseShaderPacks && (0, bD.jsxs)(tD.q, {
-               onClick: () => {
-                 cD(CD.hb)
-               },
-               children: [(0, bD.jsx)(pD.e, {
-                 name: "upload"
-               }), " ", ID("shaderPackListing:publish")]
-             })]
-           }), !eJ && aD && (0, bD.jsxs)("div", {
-             className: "ShaderPackBrowseFeatures",
-             children: [CD.E.map((DD => {
-               const JD = (0, CD.o)(vD, DD),
-                 FD = ID(CD.R[DD]);
-               return (0, bD.jsx)(tD.X, {
- ... (20 more removed lines; see GitHub link above)
+             })]
+           })]
+         }), (0, DI.jsx)("h4", {
+           children: "Website Security and Performance"
+         }), (0, DI.jsxs)("table", {
+           children: [(0, DI.jsxs)("tr", {
+             children: [(0, DI.jsx)("td", {
+               children: (0, DI.jsx)("p", {
+                 children: "Service Provider"
+               })
+             }), (0, DI.jsx)("td", {
+               children: (0, DI.jsx)("p", {
+                 children: "What They Collect"
+               })
+             }), (0, DI.jsx)("td", {
+               children: (0, DI.jsx)("p", {
+ ... (9 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L368-L382` → after: `L750-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L750-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/179.js#L750-L765) · [Before (L368-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/179.js#L368-L382)

```diff
-               }, DD)
-             })), yJ && (0, bD.jsx)(tD.X, {
-               className: xD()("ShaderPackBrowseFeature", {
-                 Without: "without" === vD.banned
-               }),
-               active: "with" === vD.banned,
-               pressed: null !== vD.banned,
-               onClick: () => {
-                 const DD = "without" === vD.banned && !HD.current && (0, CD.v)(vD);
-                 uJ({
-                   banned: (0, CD.F)(vD.banned),
-                   ...DD && {
-                     withFeatures: [],
-                     withoutFeatures: []
-                   }
+               })
+             }), (0, DI.jsx)("td", {
+               children: (0, DI.jsx)("p", {
+                 children: "IP addresses, browser types, device information"
+               })
+             }), (0, DI.jsx)("td", {
+               children: (0, DI.jsx)("p", {
+                 children: "Provides\xa0website security, performance optimization, and protection against malicious attacks."
+               })
+             })]
+           }), (0, DI.jsxs)("tr", {
+             children: [(0, DI.jsx)("td", {
+               children: (0, DI.jsx)("p", {
+                 children: (0, DI.jsx)("a", {
+                   href: "https://policies.google.com/privacy",
+                   children: "Google reCAPTCHA"
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L384-L396` → after: `L767-L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L767-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/179.js#L767-L1068) · [Before (L384-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/179.js#L384-L396)

```diff
-               },
-               children: (0, bD.jsxs)("span", {
-                 className: "ShaderPackBrowseFeatureLabel",
-                 children: [(0, bD.jsxs)("span", {
-                   className: "ShaderPackBrowseFeatureReserve",
-                   children: [(0, bD.jsx)(pD.e, {
-                     name: "check"
-                   }), " BANNED"]
-                 }), (0, bD.jsxs)("span", {
-                   children: [null !== vD.banned && (0, bD.jsx)(pD.e, {
-                     name: "with" === vD.banned ? "check" : "xmark"
-                   }), " BANNED"]
-                 })]
+               })
+             }), (0, DI.jsx)("td", {
+               children: (0, DI.jsx)("p", {
+                 children: "IP addresses, browser types, device information"
+               })
+             }), (0, DI.jsx)("td", {
+               children: (0, DI.jsx)("p", {
+                 children: "Protection against malicious attacks."
+               })
+             })]
+           })]
+         }), (0, DI.jsx)("h4", {
+           children: "Advertising Management"
+         }), (0, DI.jsxs)("table", {
+           children: [(0, DI.jsxs)("tr", {
+             children: [(0, DI.jsx)("td", {
+ ... (286 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L434-L437` → after: `L1075-L1517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L1075-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/179.js#L1075-L1517) · [Before (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/179.js#L434-L437)

```diff
-   },
-   9431: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => dD
+     const hI = {
+         CA: {
+           name: "Canada",
+           status: "bySubdivision"
+         },
+         US: {
+           name: "the United States",
+           status: "bySubdivision"
+         },
+         AT: {
+           name: "Austria",
+           status: "off"
+         },
+         AX: {
+           name: "\xc5land",
+           status: "off"
+ ... (427 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L439-L442` → after: `L1519-L1699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR1519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L1519-L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/179.js#L1519-L1699) · [Before (L439-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/179.js#L439-L442)

```diff
-     var kD = FD(1319),
-       sD = FD.n(kD),
-       UD = FD(1447),
-       xD = FD(1349);
+ 
+     function cI() {
+       const {
+         countries: II,
+         subdivisions: JI
+       } = function(II) {
+         const JI = [],
+           iI = [];
+         for (const [pI, rI] of Object.entries(hI))
+           if ("bySubdivision" === rI.status) {
+             const JI = Object.entries(ZI).filter((JI => {
+               let [iI, rI] = JI;
+               return iI.startsWith(`${pI}-`) && II(rI)
+             })).map((II => {
+               let [, JI] = II;
+               return JI.name
+ ... (165 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L446-L447` → after: `L1703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR1703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/179.js#L1703) · [Before (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/179.js#L446-L447)

```diff
-         item: JD,
-         className: FD
+         section: JI
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L449-L457` → after: `L1705-L1741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L1705-L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/179.js#L1705-L1741) · [Before (L449-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/179.js#L449-L457)

```diff
-       const {
-         t: kD
-       } = (0, UD.I)();
-       return null === JD.renderId || JD.previewsOutdated ? (0, xD.jsx)("div", {
-         className: sD()("ShaderPackPreviewsNotice", FD),
-         children: (0, xD.jsx)("span", {
-           children: kD(null === JD.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
-         })
-       }) : null
+       return (0, DI.jsxs)(DI.Fragment, {
+         children: [(0, DI.jsxs)("h3", {
+           children: [JI, " The AI Helper in the Code Editor"]
+         }), (0, DI.jsx)("p", {
+           children: "The Code Editor\u2019s AI Helper answers questions about the code of games made in Bloxd.io. To answer, the AI is sent your question, your game\u2019s code, the recent messages in that chat, errors your game showed and the AI notes you kept. When the AI looks … [truncated]
+         }), (0, DI.jsxs)("ul", {
+           children: [(0, DI.jsxs)("li", {
+             children: ["Bot.xd: our game servers send them to OpenAI, a company in the United States, whose AI model answers, with a code made from your account ID that doesn\u2019t say who you are, so OpenAI can spot misuse. OpenAI doesn\u2019t train its AI on them and keeps the … [truncated]
+               href: HI.i,
+               children: "business privacy terms"
+             }), " say."]
+           }), (0, DI.jsx)("li", {
+             children: "Super Bot.xd: our game servers send them to DeepSeek, a company in China, or to OVHcloud when Super Bot.xd runs on its models. We ask for your consent before you first use DeepSeek."
+           }), (0, DI.jsxs)("li", {
+             children: ["ChatGPT: on our website, when Bot.xd or Super Bot.xd can\u2019t answer you (it is busy or isn\u2019t working, you have no usage left or you can\u2019t use it yet), or you turned the safety check off, you can ask ChatGPT instead. We open it in a new tab tha … [truncated]
+               href: HI.m,
+ ... (21 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L473-L475` → after: `L1746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR1746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/179.js#L1746) · [Before (L473-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/179.js#L473-L475)

```diff
-         selected: JD,
-         onSelect: FD,
-         imageUrl: kD
+         section: JI
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L479-L489` → after: `L1839-L2026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR1839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L1839-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/179.js#L1839-L2026) · [Before (L479-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/179.js#L479-L489)

```diff
-       } = (0, xD.I)();
-       return (0, uD.jsx)("div", {
-         className: "ShaderPackViewPicker",
-         children: UD.M.map((DD => {
-           const UD = kD(DD);
-           return (0, uD.jsxs)("button", {
-             type: "button",
-             "aria-pressed": DD === JD,
-             className: sD()("ShaderPackViewOption", {
-               Selected: DD === JD
-             }),
+       } = (0, mI.D)(), JI = !(0, gI.shouldUseUkPrivacyPolicy)(), iI = eI.c ? "2.7" : "2.5";
+       return (0, DI.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, DI.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: II("homePage:privacyPolicy")
+         }), (0, DI.jsx)("p", {
+           children: (0, DI.jsxs)("em", {
+             children: ["Last updated: ", kI.j.toLocaleDateString()]
+           })
+         }), (0, DI.jsx)("p", {
+           children: "This Privacy Policy outlines how Bloxd LTD collects, uses, and protects your information when you visit and interact with Bloxd.io. This document is intended to provide clarity on our practices and your rights concerning your data."
+         }), (0, DI.jsx)("h2", {
+           children: "1. Who We Are"
+         }), (0, DI.jsx)("p", {
+           children: "At Bloxd.io, we take your privacy\u2014and the privacy of your children\u2014very seriously. This Privacy Policy explains how we collect, use, and protect the information of both you and your child when you use our website. Our goal is to make sure you unders … [truncated]
+ ... (172 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L491` → after: `L2028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR2028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/179.js#L2028) · [Before (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/179.js#L491)

```diff
-               FD(DD)
+               (0, MI.p)()
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L493-L503` → after: `L2030-L2034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR2030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L2030-L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/179.js#L2030-L2034) · [Before (L493-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/179.js#L493-L503)

```diff
-             children: [null !== UD && (0, uD.jsx)("img", {
-               src: UD,
-               alt: "",
-               loading: "lazy",
-               draggable: !1
-             }), (0, uD.jsx)("span", {
-               className: "SmallTextBold",
-               children: pD(dD.nb[DD])
-             })]
-           }, DD)
-         }))
+             children: "Adjust Discord Privacy Choices"
+           })
+         }), (0, DI.jsx)(bI, {}), (0, DI.jsx)(PI.b, {
+           className: "PrivacyPolicyLinks"
+         }), (0, DI.jsx)(VI, {})]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/180.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/180.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/180.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/180.js#L4)

```diff
-   9546: (DD, JD, FD) => {
+   9787: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/180.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/180.js#L6)

```diff
-       d: () => hD,
+       WorldCodeAiChatGptNotice: () => eI,
+       WorldCodeAiDeepSeekNotice: () => kI,
+       WorldCodeAiMistralNotice: () => xI,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L8-L9` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/180.js#L10-L13) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/180.js#L8-L9)

```diff
-       f: () => rD,
-       g: () => SD
+       h: () => uI,
+       i: () => MI,
+       j: () => wI,
+       m: () => gI
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L11-L22` → after: `L15-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L15-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/180.js#L15-L22) · [Before (L11-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/180.js#L11-L22)

```diff
-     var kD = FD(66),
-       sD = FD(9549),
-       UD = FD(6565),
-       xD = FD(1761),
-       dD = FD(4850),
-       uD = FD(1319),
-       pD = FD.n(uD),
-       zD = FD(1748),
-       jD = FD(2481),
-       tD = FD(9542),
-       eD = FD(9577),
-       yD = FD(1349);
+     var pI = iI(1566),
+       rI = iI(9795),
+       mI = iI(1453);
+     const EI = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
+       gI = "https://openai.com/policies/terms-of-use/",
+       wI = "https://openai.com/policies/privacy-policy/",
+       MI = "https://openai.com/enterprise-privacy/",
+       uI = "https://legal.mistral.ai/terms/privacy-policy";
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L24-L350` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/180.js#L24) · [Before (L24-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/180.js#L24-L350)

```diff
-     function hD(DD) {
-       let {
-         label: JD,
-         onClick: FD,
-         checked: kD,
-         circleInfoText: sD,
-         className: dD,
-         disabled: uD,
-         note: zD
-       } = DD;
-       return (0, yD.jsxs)("div", {
-         "aria-disabled": uD || void 0,
-         "data-pad-focusable": !0,
-         className: pD()("SettingBox CheckboxContainer", {
-           [dD]: dD,
-           SettingBoxDisabled: uD
- ... (311 more removed lines; see GitHub link above)
+     function xI() {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L353-L827` → after: `L27-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L27-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/180.js#L27-L34) · [Before (L353-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/180.js#L353-L827)

```diff
-       } = (0, fD.I)(), dD = (0, zD.useNavigatePreserveSearch)(), {
-         userContext: uD
-       } = (0, BD.b)(), [tD, eD] = (0, kD.useState)(!1), [yD, hD] = (0, kD.useState)(null), [rD, GD] = (0, kD.useState)(!1), {
-         packId: SD,
-         name: nD,
-         description: qD,
-         live: TD
-       } = JD;
-       async function iD(DD) {
-         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sD;
-         eD(!0), hD(null);
-         try {
-           await DD(), JD()
-         } catch (FD) {
-           console.error("Failed to change a shader pack", FD), hD((0, ZD.C)(FD, xD, "shaderPackListing:ownerActionFailed"))
-         } finally {
- ... (459 more removed lines; see GitHub link above)
+       } = (0, pI.D)();
+       return (0, mI.jsxs)(mI.Fragment, {
+         children: [II("aiHelperSafetyCheck:notice"), " ", (0, mI.jsx)(rI.d, {
+           href: MI,
+           children: II("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, mI.jsx)(rI.d, {
+           href: uI,
+           children: II("aiHelperSafetyCheck:privacyPolicy")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L836-L903` → after: `L42-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L42-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/180.js#L42-L46) · [Before (L836-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/180.js#L836-L903)

```diff
-       } = (0, fD.I)(), FD = (0, zD.useNavigatePreserveSearch)(), {
-         packId: UD
-       } = (0, sD.u)(), {
-         userContext: xD,
-         isUserContextUpdating: dD
-       } = (0, BD.b)(), [eD, hD] = (0, kD.useState)(null), [rD, SD] = (0, kD.useState)(null), [nD, qD] = (0, kD.useState)(0), ID = (0, kD.useRef)(0);
- 
-       function cD() {
-         var DD;
-         null !== (DD = (0, zD.getPreviousLocation)()) && void 0 !== DD && DD.startsWith(ZD.$) ? FD(-1) : FD(ZD.$)
-       }(0, GD.c)(cD), (0, MD.b)(), (0, kD.useEffect)((() => {
-         if (dD || void 0 === UD) return;
-         const DD = ++ID.current;
-         SD(null), LD.b.getShaderPack(xD, UD).then((JD => {
-           ID.current === DD && hD(JD)
-         })).catch((JD => {
- ... (52 more removed lines; see GitHub link above)
+       } = (0, pI.D)();
+       return (0, mI.jsxs)(mI.Fragment, {
+         children: [II("superBotXd:deepSeekNotice"), " ", (0, mI.jsx)(rI.d, {
+           href: EI,
+           children: II("superBotXd:deepSeekPrivacyPolicy")
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L908-L925` → after: `L51-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L51-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/180.js#L51-L61) · [Before (L908-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/180.js#L908-L925)

```diff
-     function JJ(DD) {
-       let {
-         item: JD,
-         favourites: FD,
-         packUse: kD
-       } = DD;
-       const sD = FD.isFavourite(JD.packId);
-       return (0, VD.jsxs)("div", {
-         className: "ShaderPackInformationActions",
-         children: [SD.featureFlags.settings.canUseShaderPacks && (0, VD.jsx)(AD, {
-           packUse: kD
-         }), (0, VD.jsx)(jD.z, {
-           className: "ShaderPackInformationLike",
-           onClick: () => {
-             FD.toggle(JD.packId)
-           },
- ... (2 more removed lines; see GitHub link above)
+     function eI() {
+       const {
+         t: II
+       } = (0, pI.D)();
+       return (0, mI.jsxs)(mI.Fragment, {
+         children: [II("aiHelperChatGpt:notice"), " ", (0, mI.jsx)(rI.d, {
+           href: gI,
+           children: II("aiHelperChatGpt:terms")
+         }), " ", (0, mI.jsx)(rI.d, {
+           href: wI,
+           children: II("aiHelperChatGpt:privacyPolicy")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/181.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/181.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/181.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/181.js#L2)

```diff
- export const ids = [181, 189];
+ export const ids = [180, 181, 728];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/181.js#L4-L6) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/181.js#L4-L12)

```diff
-   9509: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       SHADER_PACK_PRESETS: () => uD,
-       isShaderPackPreset: () => pD,
-       loadShaderPackPreset: () => jD,
-       shippedPresetOf: () => zD,
-       toStoredPreset: () => tD,
-       turnOffFailedPreset: () => yD,
-       withCurrentPreset: () => eD
+   9795: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => rI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L14-L19` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/181.js#L8) · [Before (L14-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/181.js#L14-L19)

```diff
-     var kD = FD(9476),
-       sD = FD(9517),
-       UD = FD(5597),
-       xD = FD(1200),
-       dD = FD(5564);
-     const uD = ["low", "high", "ultra"];
+     var pI = iI(1453);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L22-L77` → after: `L11-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L11-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/181.js#L11-L24) · [Before (L22-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/181.js#L22-L77)

```diff
-       return uD.includes(DD)
-     }
- 
-     function zD(DD) {
-       return pD(DD.preset) ? DD.preset : void 0
-     }
-     async function jD(DD) {
-       const {
-         PRESET_SOURCES: JD
-       } = await FD.e(274).then((() => FD(38112)));
-       return (0, kD.f)(JD[DD])
-     }
- 
-     function tD(DD, JD, FD) {
-       return {
-         ...(0, sD.toStoredShaderPack)(DD, JD),
- ... (40 more removed lines; see GitHub link above)
+       let {
+         href: JI,
+         children: iI
+       } = II;
+       return (0, pI.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: JI,
+         target: "_blank",
+         rel: "noreferrer noopener",
+         children: [iI, " ", (0, pI.jsx)("span", {
+           "aria-hidden": "true",
+           children: "\u2197"
+         })]
+       })
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L80` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/181.js#L27) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/181.js#L80)

```diff
-   9476: (DD, JD, FD) => {
+   9787: (II, JI, iI) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L82-L83` → after: `L29-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L29-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/181.js#L29-L36) · [Before (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/181.js#L82-L83)

```diff
-       d: () => pD,
-       f: () => zD
+       WorldCodeAiChatGptNotice: () => eI,
+       WorldCodeAiDeepSeekNotice: () => kI,
+       WorldCodeAiMistralNotice: () => xI,
+       e: () => EI,
+       h: () => uI,
+       i: () => MI,
+       j: () => wI,
+       m: () => gI
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L85-L202` → after: `L38-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L38-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/181.js#L38-L45) · [Before (L85-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/181.js#L85-L202)

```diff
-     var kD = FD(5586),
-       sD = FD(5579),
-       UD = FD(5924);
-     const xD = 33554432,
-       dD = 1024,
-       uD = 65536;
-     async function pD(DD) {
-       const JD = (0, UD.q)(DD);
-       if (JD) {
-         if (JD.size > xD) throw new UD.d("shaderPack:loadZipTooBig", {
-           megabytes: String(xD / 1048576)
-         });
-         return async function(DD) {
-           return jD((0, UD.l)(DD, dD).map((JD => ({
-             path: JD.path,
-             read: FD => (0, UD.p)(DD, JD, FD)
- ... (102 more removed lines; see GitHub link above)
+     var pI = iI(1566),
+       rI = iI(9795),
+       mI = iI(1453);
+     const EI = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
+       gI = "https://openai.com/policies/terms-of-use/",
+       wI = "https://openai.com/policies/privacy-policy/",
+       MI = "https://openai.com/enterprise-privacy/",
+       uI = "https://legal.mistral.ai/terms/privacy-policy";
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L204-L297` → after: `L47-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L47-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/181.js#L47-L59) · [Before (L204-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/181.js#L204-L297)

```diff
-     function tD(DD, JD) {
-       try {
-         return new TextDecoder("utf-8", {
-           fatal: !0
-         }).decode(DD)
-       } catch (FD) {
-         throw new UD.d("shaderPack:loadNotUtf8", {
-           path: JD
-         }, {
-           cause: FD
-         })
-       }
-     }
-   },
-   9517: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
- ... (78 more removed lines; see GitHub link above)
+     function xI() {
+       const {
+         t: II
+       } = (0, pI.D)();
+       return (0, mI.jsxs)(mI.Fragment, {
+         children: [II("aiHelperSafetyCheck:notice"), " ", (0, mI.jsx)(rI.d, {
+           href: MI,
+           children: II("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, mI.jsx)(rI.d, {
+           href: uI,
+           children: II("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L301-L318` → after: `L63-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L63-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/181.js#L63-L71) · [Before (L301-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/181.js#L301-L318)

```diff
-       return rD((async () => {
-         await UD.d.removeItem(jD)
-       }))
-     }
- 
-     function nD(DD, JD) {
-       return rD((async () => null === await (0, pD.i)(!0) && ID(DD, JD)))
-     }
- 
-     function qD(DD, JD, FD) {
-       return rD((async () => JSON.stringify(await (0, pD.i)()) === JSON.stringify(DD) && (null === JD ? (await cD(), !0) : ID(JD, FD))))
-     }
-     async function ID(DD, JD) {
-       const FD = await UD.d.setItem(pD.e, DD);
-       return FD && YD(DD, JD), FD
-     }
- ... (2 more removed lines; see GitHub link above)
+       const {
+         t: II
+       } = (0, pI.D)();
+       return (0, mI.jsxs)(mI.Fragment, {
+         children: [II("superBotXd:deepSeekNotice"), " ", (0, mI.jsx)(rI.d, {
+           href: EI,
+           children: II("superBotXd:deepSeekPrivacyPolicy")
+         })]
+       })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L322-L396` → after: `L75-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L75-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/181.js#L75-L86) · [Before (L322-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/181.js#L322-L396)

```diff
-       return rD(cD)
-     }
- 
-     function ZD(DD) {
-       return rD((async () => {
-         const JD = await (0, pD.i)(!0);
-         return !(null === JD || !DD(JD)) && (await cD(), !0)
-       }))
-     }
- 
-     function VD(DD, JD) {
-       return "active" === bD(DD, JD).kind
-     }
- 
-     function bD(DD, JD) {
-       var FD;
- ... (59 more removed lines; see GitHub link above)
+       const {
+         t: II
+       } = (0, pI.D)();
+       return (0, mI.jsxs)(mI.Fragment, {
+         children: [II("aiHelperChatGpt:notice"), " ", (0, mI.jsx)(rI.d, {
+           href: gI,
+           children: II("aiHelperChatGpt:terms")
+         }), " ", (0, mI.jsx)(rI.d, {
+           href: wI,
+           children: II("aiHelperChatGpt:privacyPolicy")
+         })]
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/182.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/182.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914)

#### 1. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/182.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/182.js#L4)

```diff
-   9478: (DD, JD, FD) => {
+   9797: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/182.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/182.js#L6)

```diff
-       loadPageShaderPackCompiler: () => yJ
+       default: () => mI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L8-L132` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/182.js#L8-L9) · [Before (L8-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/182.js#L8-L132)

```diff
-     var kD = {};
-     FD.r(kD), FD.d(kD, {
-       i9: () => sD,
-       rY: () => UD,
-       default: () => PD,
-       N7: () => xD,
-       R7: () => dD,
-       initSync: () => vD,
-       HD: () => uD,
-       fY: () => pD,
-       Z2: () => zD,
-       I5: () => jD,
-       pT: () => tD,
-       Y5: () => eD,
-       VY: () => yD,
-       K8: () => hD
- ... (109 more removed lines; see GitHub link above)
+     var pI = iI(1566),
+       rI = iI(1453);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L415-L766` → after: `L13-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L13-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/182.js#L13-L244) · [Before (L415-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/182.js#L415-L766)

```diff
-         instance: FD,
-         module: kD
-       } = await async function(DD, JD) {
-         if ("function" === typeof Response && DD instanceof Response) {
-           if (!DD.ok) throw new Error(`failed to fetch Wasm: ${DD.status} ${DD.statusText} fetching '${DD.url}'`);
-           if ("function" === typeof WebAssembly.instantiateStreaming) try {
-             return await WebAssembly.instantiateStreaming(DD, JD)
-           } catch (FD) {
-             if (! function(DD) {
-                 switch (DD) {
-                   case "basic":
-                   case "cors":
-                   case "default":
-                     return !0
-                 }
-                 return !1
- ... (336 more removed lines; see GitHub link above)
+         t: II
+       } = (0, pI.D)();
+       return (0, rI.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, rI.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: II("homePage:termsOfService")
+         }), (0, rI.jsx)("p", {
+           children: (0, rI.jsx)("em", {
+             children: "Last updated: December 14, 2026"
+           })
+         }), (0, rI.jsx)("p", {
+           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
+         }), (0, rI.jsx)("h3", {
+           children: "1. General Information"
+         }), (0, rI.jsx)("p", {
+ ... (216 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/183.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/183.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95)

#### 1. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/183.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/183.js#L2)

```diff
- export const ids = [183, 278];
+ export const ids = [183];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/183.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/183.js#L4)

```diff
-   38157: (DD, JD, FD) => {
+   9805: (II, JI, iI) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/183.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/183.js#L6-L10)

```diff
-       CAPPED_COUNTS_VISIT_CAP: () => UD,
-       reportCappedWasmFailure: () => uD,
-       reportUncappedWasmFailure: () => dD,
-       reportWasmCrash: () => sD,
-       reportWasmFailure: () => xD
+       default: () => kI
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L12-L44` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/183.js#L8-L16) · [Before (L12-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/183.js#L12-L44)

```diff
-     var kD = FD(2522);
- 
-     function sD(DD) {
-       (0, kD.reportClientError)("wasm_load", DD.message, DD.code)
-     }
-     const UD = kD.MAX_ERRORS_PER_VISIT - 4;
- 
-     function xD(DD, JD, FD, sD) {
-       (0, kD.reportClientError)(DD, JD, FD, !1, kD.MAX_ERRORS_PER_VISIT, {
-         context: sD
-       })
-     }
- 
-     function dD(DD, JD, FD, sD) {
-       (0, kD.reportClientError)(DD, JD, FD, !1, 1 / 0, {
-         context: sD
- ... (17 more removed lines; see GitHub link above)
+     var pI = iI(2021),
+       rI = iI(66),
+       mI = iI(121),
+       EI = iI(2089),
+       gI = iI(448),
+       wI = iI(453),
+       MI = iI(2513);
+     const uI = new URL(gI.k[wI.e.PRODUCTION]).origin;
+     var xI = iI(1453);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L47-L94` → after: `L19-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L19-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/183.js#L19-L29) · [Before (L47-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/183.js#L47-L94)

```diff
-       return xD()('(()=>{var DD={d:(JD,FD)=>{for(var kD in FD)DD.o(FD,kD)&&!DD.o(JD,kD)&&Object.defineProperty(JD,kD,{enumerable:!0,get:FD[kD]})},o:(DD,JD)=>Object.prototype.hasOwnProperty.call(DD,JD),r:DD=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(D … [truncated]
-     }
-     var uD = FD(3297),
-       pD = FD(41165),
-       zD = FD(9484);
-     let jD = null;
- 
-     function tD() {
-       return jD ??= (async () => (0, pD.d)((() => (0, uD.v)(new URL(new URL(new FD.U(FD(41174)).href, globalThis.location?.href).href), (0, zD.c)("bloxd_wasm_textures", "optional")))))().catch((DD => {
-         throw function(DD, JD) {
-           return new Error(`${DD}: ${JD instanceof Error?`${JD.name}: ${JD.message}`:String(JD)}`, {
-             cause: JD
-           })
-         }((0, uD.C)(DD), DD)
-       })), jD
-     }
- ... (32 more removed lines; see GitHub link above)
+       const II = (0, EI.A)();
+       return (0, rI.useEffect)((() => {
+         const JI = mI.currentUrl.getSearchParam("code");
+         mI.currentUrl.removeSearchParam("code"), null === JI && (console.error("No authorization code found in the URL"), window.close());
+         const iI = {
+           type: `oauth_authentication_${II.providerName}`,
+           code: JI
+         };
+         for (const II of (rI = window.location.origin) === uI ? [rI, `https://${MI.d}`] : [rI]) {
+           var pI;
+           null === (pI = window.opener) || void 0 === pI || pI.postMessage(iI, II)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L292-L538` → after: `L32-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L32-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/183.js#L32-L41) · [Before (L292-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/183.js#L292-L538)

```diff
-         this.worker.terminate(), null === (DD = this.abandonStep) || void 0 === DD || DD.call(this)
-       }
-       request(DD, JD, FD) {
-         return new Promise(((kD, sD) => {
-           if (void 0 !== this.failure) return void sD(this.failure);
-           let UD = rD.o.None,
-             xD = 0,
-             dD = null;
-           const uD = () => {
-             var DD;
-             null === (DD = dD) || void 0 === DD || DD.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
-           };
-           this.abandonStep = () => {
-             uD(), sD(new Error("the texture worker was terminated"))
-           }, this.worker.onmessage = JD => {
-             let {
- ... (231 more removed lines; see GitHub link above)
+         setTimeout((() => {
+           window.close()
+         }), 1e3)
+       })), (0, xI.jsx)("div", {
+         className: "AuthCallback",
+         children: (0, xI.jsx)(pI.d, {
+           showFace: !0,
+           loading: !0
+         })
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/184.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/184.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533)

#### 1. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/184.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/184.js#L4-L7)

```diff
-   43926: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => dD,
-       g: () => uD
+   9814: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       default: () => sI
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L9-L12` → after: `L8-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L8-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/184.js#L8-L174) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/184.js#L9-L12)

```diff
-     var kD = FD(41165),
-       sD = FD(43931),
-       UD = FD(5763),
-       xD = FD(3138);
+     var pI = iI(66),
+       rI = iI(2089),
+       mI = iI(1427),
+       EI = iI.n(mI),
+       gI = iI(453),
+       wI = iI(7943),
+       MI = iI(1908),
+       uI = iI(2083),
+       xI = iI(7121),
+       kI = iI(2008),
+       eI = iI(6638),
+       PI = iI(5349),
+       DI = iI(7125),
+       LI = iI(2346),
+       XI = iI(7113),
+       HI = iI(1481),
+ ... (151 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L15-L19` → after: `L177-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L177-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/184.js#L177-L435) · [Before (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/184.js#L15-L19)

```diff
-       (0, xD.k)() && (0, kD.o)()
-     }
- 
-     function uD() {
-       (0, UD.h)() && (0, sD.l)()
+       var II, JI, iI, mI;
+       const {
+         t: cI
+       } = (0, yI.D)(), nI = (0, uI.useNavigatePreserveSearch)(), FI = (0, rI.r)(), {
+         userContext: NI,
+         isUserContextUpdating: VI
+       } = (0, HI.b)(), [GI, sI] = (0, bI.l)(), [tI, SI] = (0, bI.i)(), TI = (0, pI.useRef)(!1), [dI, aI] = (0, xI.m)(), OI = (0, CI.H)(dI), [YI, RI] = (0, pI.useState)(null !== (II = OI.searchQuery) && void 0 !== II ? II : ""), QI = (0, pI.useRef)(null), {
+         searchQuery: UI
+       } = OI;
+       (0, pI.useEffect)((() => {
+         RI(null !== UI && void 0 !== UI ? UI : ""), QI.current && (QI.current.value = null !== UI && void 0 !== UI ? UI : "")
+       }), [UI]);
+       const [lI, vI] = (0, pI.useState)(null), [zI, BI] = (0, pI.useState)(!1), [IJ, JJ] = (0, pI.useState)(!1), [iJ, pJ] = (0, pI.useState)(0), rJ = (0, pI.useRef)(0), mJ = JSON.stringify(OI), EJ = (0, CI.p)();
+ 
+       function gJ() {
+         null !== EJ ? (nI(EJ), qI.b.openPage(gI.r.SETTINGS, {
+ ... (243 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L22` → after: `L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/184.js#L438) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/184.js#L22)

```diff
-   43946: (DD, JD, FD) => {
+   9819: (II, JI, iI) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L24-L25` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/184.js#L440) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/184.js#L24-L25)

```diff
-       d: () => pD,
-       h: () => zD
+       e: () => gI
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L27-L40` → after: `L442-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L442-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/184.js#L442-L460) · [Before (L27-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/184.js#L27-L40)

```diff
-     var kD = FD(43951),
-       sD = FD(43912),
-       UD = FD(6623),
-       xD = FD(977),
-       dD = FD(41450),
-       uD = FD(43926);
-     async function pD(DD, JD) {
-       return await Promise.all([(0, UD.h)(void 0, !0), (0, xD.l)()]), (0, uD.d)(), (0, uD.g)(), (0, kD.p)(DD, sD.g, {
-         ...JD,
-         memoryMaximumBytes: (0, dD.o)()
-       })
-     }
-     async function zD() {
-       return await (0, UD.h)(void 0, !0), (0, kD.t)((0, dD.o)())
+     var pI = iI(1427),
+       rI = iI.n(pI),
+       mI = iI(1566),
+       EI = iI(1453);
+ 
+     function gI(II) {
+       let {
+         item: JI,
+         className: iI
+       } = II;
+       const {
+         t: pI
+       } = (0, mI.D)();
+       return null === JI.renderId || JI.previewsOutdated ? (0, EI.jsx)("div", {
+         className: rI()("ShaderPackPreviewsNotice", iI),
+         children: (0, EI.jsx)("span", {
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L43-L49` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/184.js#L463) · [Before (L43-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/184.js#L43-L49)

```diff
-   43924: (DD, JD, FD) => {
-     DD.exports = FD.p + "static/media/bloxd_wasm_models_bg.e540c3045f88cc8879f4.wasm"
-   },
-   43917: (DD, JD, FD) => {
-     DD.exports = FD.p + "static/media/bloxd_wasm_workers_bg.54a57e68329665644cd7.wasm"
-   },
-   43951: (DD, JD, FD) => {
+   9830: (II, JI, iI) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L51-L58` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/184.js#L465) · [Before (L51-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/184.js#L51-L58)

```diff
-       c: () => GD,
-       f: () => fD,
-       g: () => cD,
-       k: () => hD,
-       o: () => qD,
-       p: () => rD,
-       q: () => BD,
-       t: () => SD
+       e: () => MI
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L60-L70` → after: `L467-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L467-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/184.js#L467-L472) · [Before (L60-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/184.js#L60-L70)

```diff
-     var kD = FD(3289),
-       sD = FD(3313),
-       UD = FD(41165),
-       xD = FD(9484),
-       dD = FD(7353),
-       uD = FD(43931);
-     let pD = null,
-       zD = !1;
-     const jD = new Map,
-       tD = new Map;
-     let eD = null;
+     var pI = iI(1427),
+       rI = iI.n(pI),
+       mI = iI(7943),
+       EI = iI(1566),
+       gI = iI(7938),
+       wI = iI(1453);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L73-L167` → after: `L475-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L475-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/184.js#L475-L505) · [Before (L73-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/184.js#L73-L167)

```diff
-       const JD = JD => DD.filter((DD => jD.get(DD)?.state === JD)).length,
-         FD = JD("compiled");
-       return FD > 0 && FD === DD.length ? "compiled" : FD + JD("compiling") > 0 ? "compiling" : "none"
-     }
- 
-     function hD() {
-       return eD ?? yD([...jD.keys()])
-     }
- 
-     function rD(DD, JD, FD) {
-       if (null === pD) pD = nD(DD, JD, FD?.memoryMaximumBytes);
-       else if (function(DD, JD, FD) {
-           JD !== DD.build ? console.warn(`Bloxd wasm: ${JD.name} was asked for after ${DD.build.name} started loading, which this thread keeps`) : FD.name !== DD.workers.name && console.warn(`Bloxd wasm: ${FD.name} was asked for workers after ${DD.workers.name}, which this thread … [truncated]
-         }(pD, DD, JD), pD.recycled && null !== pD.ej.compiled) return pD = LD(pD.build, pD.workers, pD.ej.compiled, FD?.memoryMaximumBytes ?? pD.memoryMaximumBytes), pD.loaded;
-       return FD?.reloadFailedDownload && !zD && (0, kD.T)() && (zD = !0, pD = nD(pD.build, pD.workers, pD.memoryMaximumBytes)), pD.loaded
-     }
- ... (79 more removed lines; see GitHub link above)
+       let {
+         selected: JI,
+         onSelect: iI,
+         imageUrl: pI
+       } = II;
+       const {
+         t: MI
+       } = (0, EI.D)();
+       return (0, wI.jsx)("div", {
+         className: "ShaderPackViewPicker",
+         children: mI.G.map((II => {
+           const mI = pI(II);
+           return (0, wI.jsxs)("button", {
+             type: "button",
+             "aria-pressed": II === JI,
+             className: rI()("ShaderPackViewOption", {
+ ... (15 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/185.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/185.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L4)

```diff
-   38162: (DD, JD, FD) => {
+   9932: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L6-L2689` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L6) · [Before (L6-L2689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L6-L2689)

```diff
-       b: () => xD,
-       d: () => UD
-     });
-     var kD = FD(905),
-       sD = FD(38170);
- 
-     function UD() {
-       var DD;
-       return null !== (DD = (0, kD.v)()) && void 0 !== DD ? DD : "unknown"
-     }
- 
-     function xD(DD, JD, FD, kD, UD) {
-       const xD = null === JD ? "untimed" : `${Math.round(JD)} ms`;
-       return `frames stalled, ${FD}, gpu ${(0,sD.d)(UD)}, blocking ${xD}, drawn ${Math.round(DD)} ms apart, timers ${kD.timers}, timer gap ${Math.round(kD.longestGapMs)} ms`
-     }
-   },
- ... (2668 more removed lines; see GitHub link above)
+       e: () => DI,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L2691-L2693` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L8-L9) · [Before (L2691-L2693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L2691-L2693)

```diff
-       k: () => dD,
-       o: () => pD,
-       p: () => uD
+       j: () => LI,
+       l: () => hI
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L2695-L2702` → after: `L11-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L11-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L11-L22) · [Before (L2695-L2702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L2695-L2702)

```diff
-     var kD = FD(3297),
-       sD = FD(5965);
-     const UD = 2147483648,
-       xD = 1073741824;
- 
-     function dD(DD) {
-       return DD.startsWith("data:")
-     }
+     var pI = iI(66),
+       rI = iI(9934),
+       mI = iI(6857),
+       EI = iI(1868),
+       gI = iI(5158),
+       wI = iI(1427),
+       MI = iI.n(wI),
+       uI = iI(1857),
+       xI = iI(2421),
+       kI = iI(9924),
+       eI = iI(9951),
+       PI = iI(1453);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L2706-L2723` → after: `L26-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L26-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L26-L42) · [Before (L2706-L2723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L2706-L2723)

```diff
-         onTableFailed: JD,
-         packUrl: FD
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const kD = pD();
-       kD.catch((DD => {
-         null === JD || void 0 === JD || JD(DD)
-       }));
-       const sD = async JD => (await kD).fileUrl((JD & ~UD) >>> 0, DD);
-       return {
-         startup: [],
-         url: async DD => {
-           if (FD && 0 === (DD & UD)) {
-             const JD = await kD,
-               sD = JD.filePackName(DD),
-               UD = null === sD || "lifeform" === JD.fileSource(DD) ? null : FD(sD);
-             if (null !== UD) return UD
- ... (2 more removed lines; see GitHub link above)
+         label: JI,
+         onClick: iI,
+         checked: pI,
+         circleInfoText: rI,
+         className: gI,
+         disabled: wI,
+         note: uI
+       } = II;
+       return (0, PI.jsxs)("div", {
+         "aria-disabled": wI || void 0,
+         "data-pad-focusable": !0,
+         className: MI()("SettingBox CheckboxContainer", {
+           [gI]: gI,
+           SettingBoxDisabled: wI
+         }),
+         onClick: () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L2725-L2735` → after: `L44-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L44-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L44-L67) · [Before (L2725-L2735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L2725-L2735)

```diff
-         shippedUrl: sD
-       }
-     }
- 
-     function pD() {
-       return FD.e(59).then((() => FD(46539)))
-     }
-     async function zD(DD) {
-       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-       return DD.startsWith("data:") ? (0, sD.b)(DD.slice(DD.indexOf(",") + 1), JD) : (0, kD.y)(DD, {
-         spare: JD
+         children: [(0, PI.jsxs)("div", {
+           className: "CheckboxInputAndText",
+           children: [(0, PI.jsx)("label", {
+             className: "CheckboxClickableLabel",
+             children: (0, PI.jsx)(mI.b, {
+               className: "SettingsCheckbox",
+               checked: pI,
+               disabled: wI,
+               onChange: () => {}
+             })
+           }), (0, PI.jsxs)("div", {
+             className: "CheckboxText",
+             children: [JI, rI && (0, PI.jsx)("span", {
+               onClick: II => II.stopPropagation(),
+               children: (0, PI.jsx)(EI.c, {
+                 className: "SettingsTextInputCircleInfo",
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L2779-L2799` → after: `L72-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L72-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L72-L143) · [Before (L2779-L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L2779-L2799)

```diff
-       const JD = uD;
-       if (DD.byteLength < JD + 12) return !1;
-       const FD = new DataView(DD.buffer, DD.byteOffset, DD.byteLength);
-       return FD.getUint32(JD, !0) === kD && FD.getUint32(JD + 4, !0) === sD && FD.getUint32(JD + 8, !0) === xD
-     }
-   },
-   41410: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => sD,
-       g: () => zD,
-       j: () => xD,
-       k: () => uD
-     });
-     var kD = FD(41158);
-     class sD extends Error {
-       constructor(DD, JD) {
- ... (5 more removed lines; see GitHub link above)
+       let {
+         name: JI,
+         onChange: iI,
+         min: rI,
+         max: mI,
+         step: gI,
+         initValue: wI,
+         circleInfoText: uI,
+         format: xI,
+         formatLabel: kI = xI,
+         className: eI,
+         padStep: DI,
+         disabled: LI = !1,
+         selectableMax: XI,
+         cappedNote: HI,
+         cappedNoteOnPush: hI = !1,
+ ... (56 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L2801` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L145) · [Before (L2801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L2801)

```diff
-     const UD = new WeakMap;
+     const XI = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L2804-L2812` → after: `L148-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L148-L149) · [Before (L2804-L2812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L2804-L2812)

```diff
-       return UD.has(DD)
-     }
- 
-     function dD(DD, JD) {
-       UD.has(DD) || UD.set(DD, JD)
-     }
- 
-     function uD(DD, JD) {
-       return !!(0, kD.e)(JD) && (dD(DD, JD), !0)
+       var JI;
+       return (null !== (JI = String(II).split(".")[1]) && void 0 !== JI ? JI : "").length
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L2819-L2821` → after: `L152-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L152-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L152-L191) · [Before (L2819-L2821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L2819-L2821)

```diff
-     function zD(DD, JD, FD) {
-       let xD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
-       return UD.has(DD) ? Promise.reject(new sD(JD, UD.get(DD), !0)) : new Promise(((UD, uD) => {
+     function qI(II) {
+       let {
+         value: JI,
+         min: iI,
+         max: mI,
+         step: EI,
+         onChange: gI,
+         orientation: wI,
+         reverse: MI,
+         setIsChanging: uI,
+         tooltip: xI,
+         labels: DI,
+         handleLabel: LI,
+         format: qI,
+         onChangeStart: hI,
+         onChangeComplete: ZI,
+ ... (24 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L2823` → after: `L193-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L193-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L193-L209) · [Before (L2823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L2823)

```diff
-             dD(DD, FD), eD(), uD(new sD(JD, FD))
+           var JI;
+           XI.has(II.key) && (null === (JI = NI.current) || void 0 === JI || JI.call(NI))
+         };
+         return II.addEventListener("keyup", JI), () => {
+           II.removeEventListener("keyup", JI)
+         }
+       }), []);
+       const AI = (0, pI.useRef)(null),
+         VI = (0, pI.useRef)((() => {}));
+       VI.current = () => {
+         null === uI || void 0 === uI || uI(!1), null === ZI || void 0 === ZI || ZI()
+       }, (0, pI.useLayoutEffect)((() => {
+         const II = AI.current,
+           JI = cI.current;
+         let iI = !1;
+         const pI = () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L2826` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L212) · [Before (L2826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L2826)

```diff
-             DD instanceof WebAssembly.RuntimeError ? zD(DD) : (eD(), uD(DD))
+             iI = Array.from(II.touches).some((II => II.target instanceof Node && JI.contains(II.target))), "touchcancel" !== II.type || iI || pI()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L2836-L3036` → after: `L215-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L215-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L215-L218) · [Before (L2836-L3036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L2836-L3036)

```diff
-             for (const [DD, JD] of tD) null === xD || void 0 === xD || xD.removeEventListener(DD, JD)
-           };
-         for (const [DD, JD] of tD) null === xD || void 0 === xD || xD.addEventListener(DD, JD);
-         let yD;
-         try {
-           yD = FD()
-         } catch (hD) {
-           return void jD(hD)
-         }
-         yD.then((DD => {
-           eD(), UD(DD)
-         }), jD)
-       }))
-     }
-   },
-   41492: (DD, JD, FD) => {
- ... (185 more removed lines; see GitHub link above)
+             iI || document.hasFocus() || pI()
+           },
+           EI = II => {
+             iI || II.buttons !== 1 << [0, 2, 1][II.button] || pI()
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L3038-L3293` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L220-L221) · [Before (L3038-L3293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L3038-L3293)

```diff
-         case kD.n.RenderChunkMeshNotDrawn: {
-           const FD = 0 === (128 & JD) ? "" : " shortage",
-             kD = JD >>> 8;
-           return {
-             words: ` ${oD(ID,127&JD)}${FD}${0===kD?"":` kind ${(0,UD.d)(kD)}`}`,
-             instance: String(JD),
-             group: String(DD)
-           }
-         }
-         case kD.n.RenderInternal: {
-           const FD = oD(LD, 255 & JD),
-             kD = JD >>> 8 & 255;
-           if (0 === kD) {
-             const kD = SD(DD, JD);
-             return null !== kD ? {
-               words: ` ${FD}`,
- ... (240 more removed lines; see GitHub link above)
+         return JI.addEventListener("touchstart", rI, !0), JI.addEventListener("touchend", rI, !0), JI.addEventListener("touchcancel", rI, !0), window.addEventListener("blur", mI), document.addEventListener("mousedown", EI, !0), () => {
+           JI.removeEventListener("touchstart", rI, !0), JI.removeEventListener("touchend", rI, !0), JI.removeEventListener("touchcancel", rI, !0), window.removeEventListener("blur", mI), document.removeEventListener("mousedown", EI, !0), document.removeEventListener("mousemove",  … [truncated]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L3295-L3368` → after: `L223-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L223-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L223-L230) · [Before (L3295-L3368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L3295-L3368)

```diff
-       }
-       failed() {
-         this.joined && !this.offInThisGame && (this.playing ? this.fail(nD) : this.failedWhileJoining = !0)
-       }
-       fail(DD) {
-         const JD = this.replayGame !== this.game;
-         this.leave(), this.deps.failInGame(DD, JD)
-       }
-       notifyFallback(DD) {
-         this.notified.has(DD) || (this.notified.add(DD), this.notify(xD.j[DD].notice))
-       }
-       notify(DD, JD) {
-         const FD = this.game;
-         this.deps.notify(DD, (() => FD === this.game && this.joined), JD)
-       }
-       handOver() {
- ... (58 more removed lines; see GitHub link above)
+       }), []);
+       const bI = (0, pI.useRef)(!1);
+       return (0, kI.d)(nI, {
+         adjust: II => {
+           if (yI) return;
+           const pI = null !== KI && void 0 !== KI ? KI : Math.max(EI, Math.round((mI - iI) / 20 / EI) * EI),
+             rI = FI(JI + II * pI * (MI ? -1 : 1));
+           rI !== JI && (null === hI || void 0 === hI || hI(), gI(rI), null === ZI || void 0 === ZI || ZI())
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L3370-L3378` → after: `L232-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L232-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L232-L235) · [Before (L3370-L3378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L3370-L3378)

```diff
-         failInGame: (DD, JD) => {
-           JD && FD.e(321).then((() => FD(43968))).then((DD => {
-             let {
-               reportShaderPackFailedInGame: JD
-             } = DD;
-             JD()
-           })).catch((DD => {
-             sD("the shader pack's failure could not be reported", DD)
-           })), UD.h.zj(xD.g, DD)
+         setFraction: II => {
+           if (yI) return;
+           const pI = FI(iI + (MI ? 1 - II : II) * (mI - iI));
+           pI !== JI && (bI.current || (bI.current = !0, null === hI || void 0 === hI || hI()), gI(pI))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L3380-L3400` → after: `L237-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L237-L238) · [Before (L3380-L3400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L3380-L3400)

```diff
-         warn: sD
-       })
-     }
-     async function TD() {
-       const {
-         shaderPackPage: DD,
-         harnessShaderPackMode: JD
-       } = await Promise.resolve().then((() => FD(5551))), sD = await DD.load();
-       if ("active" !== sD.status) return sD;
-       const {
-         pack: UD
-       } = sD;
-       if (void 0 !== UD.builtIn) {
-         const DD = (0, kD.o)(UD.builtIn) && jD();
-         return {
-           status: "active",
- ... (5 more removed lines; see GitHub link above)
+         endDrag: () => {
+           bI.current && (bI.current = !1, null === ZI || void 0 === ZI || ZI())
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L3402-L3411` → after: `L240-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L240-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L240-L243) · [Before (L3402-L3411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L3402-L3411)

```diff
-       }
-       const {
-         shaderPackTextures: xD
-       } = await Promise.resolve().then((() => FD(5606)));
-       return {
-         status: "active",
-         pack: {
-           variants: UD.variants,
-           layers: xD().layers,
-           keepCircleShadows: UD.keepCircleShadows
+       }), (0, PI.jsx)("div", {
+         ref: cI,
+         style: {
+           display: "contents"
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L3413-L3414` → after: `L245-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L245-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L245-L272) · [Before (L3413-L3414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L3413-L3414)

```diff
-         harnessPolicy: JD()
-       }
+         ...eI.c,
+         children: (0, PI.jsx)(rI.e, {
+           ref: AI,
+           value: JI,
+           min: iI,
+           max: mI,
+           step: EI,
+           onChange: (II, JI) => {
+             if ("keydown" !== JI.type) {
+               if ("mousemove" === JI.type && 0 === JI.buttons) return void AI.current.handleEnd();
+               if (AI.current.state.limit <= 0) return
+             }
+             gI(FI(II))
+           },
+           orientation: wI,
+           reverse: MI,
+ ... (12 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L3416-L3424` → after: `L274-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L274-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L274-L308) · [Before (L3416-L3424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L3416-L3424)

```diff
-     async function iD(DD) {
-       var JD;
-       const [{
-         shaderPackPage: kD,
-         harnessShaderPackMode: sD
-       }, {
-         getShaderPackPolicy: UD
-       }] = await Promise.all([Promise.resolve().then((() => FD(5551))), FD.e(322).then((() => FD(55343)))]);
-       return await kD.load(), null !== (JD = sD()) && void 0 !== JD ? JD : UD(DD)
+     async function hI() {
+       const II = uI.NotificationProvider.showPromptPopup({
+         title: "settingsMenu:reloadPagePopupTitle",
+         subtitle: "settingsMenu:reloadPagePopupSubtitle",
+         confirmText: "settingsMenu:reloadPagePopupConfirm",
+         confirmTooltip: "",
+         cancelText: "general:cancel",
+         cancelTooltip: ""
+       });
+       !0 === await II.getResult() && (0, xI.reloadBloxd)()
+     }
+ 
+     function ZI(II) {
+       let {
+         label: JI,
+         options: iI,
+ ... (19 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L3427-L3434` → after: `L311-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L311-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L311-L313) · [Before (L3427-L3434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L3427-L3434)

```diff
-   41602: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => dD,
-       f: () => rD,
-       i: () => uD,
-       l: () => pD,
-       n: () => zD,
-       p: () => tD
+   9911: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       default: () => IJ
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L3436-L3444` → after: `L315-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L315-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L315-L343) · [Before (L3436-L3444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L3436-L3444)

```diff
-     var kD = FD(41240),
-       sD = FD(41610);
-     const UD = "atlas:",
-       xD = 3e4;
-     class dD extends Error {
-       constructor(DD, JD) {
-         super(`fetching ${DD} answered HTTP ${JD}`), this.url = DD, this.status = JD, this.name = "TerrainTextureFetchError"
-       }
-     }
+     var pI = iI(66),
+       rI = iI(2089),
+       mI = iI(7943),
+       EI = iI(441),
+       gI = iI(468),
+       wI = iI(2114),
+       MI = iI(2021),
+       uI = iI(2083),
+       xI = iI(2008),
+       kI = iI(6638),
+       eI = iI(1868),
+       PI = iI(2207),
+       DI = iI(5030),
+       LI = iI(5649),
+       XI = iI(7113),
+       HI = iI(1481),
+ ... (13 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L3447-L3457` → after: `L346-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L346-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L346-L369) · [Before (L3447-L3457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L3447-L3457)

```diff
-       if (!DD.startsWith(UD)) return null;
-       const JD = Number(DD.slice(UD.length));
-       return Number.isInteger(JD) && JD >= 0 ? JD : null
-     }
-     async function pD() {
-       const DD = await FD.e(10).then((() => FD(39111)));
-       return {
-         atlasSheets: DD.blockAtlasUrls,
-         texture: JD => {
-           var FD, kD, UD;
-           return null !== (FD = null !== (kD = null !== (UD = DD.animatedBlockTextures[JD]) && void 0 !== UD ? UD : DD.rotatedBlockTextures[JD]) && void 0 !== kD ? kD : sD.d[JD]) && void 0 !== FD ? FD : null
+       let {
+         details: JI,
+         owner: iI,
+         onChanged: rI
+       } = II;
+       const {
+         t: EI
+       } = (0, ZI.D)(), gI = (0, uI.useNavigatePreserveSearch)(), {
+         userContext: wI
+       } = (0, HI.b)(), [kI, eI] = (0, pI.useState)(!1), [PI, DI] = (0, pI.useState)(null), [LI, XI] = (0, pI.useState)(!1), {
+         packId: hI,
+         name: KI,
+         description: yI,
+         live: VI
+       } = JI;
+       async function bI(II) {
+ ... (8 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L3461-L3486` → after: `L508-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L508-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L508-L516) · [Before (L3461-L3486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L3461-L3486)

```diff
-     async function zD(DD) {
-       const JD = new AbortController,
-         FD = setTimeout((() => {
-           JD.abort(new DOMException(`${DD} took over ${xD} ms`, "TimeoutError"))
-         }), xD);
-       let kD;
-       try {
-         const FD = await fetch(DD, {
-           signal: JD.signal
-         });
-         if (!FD.ok) throw new dD(DD, FD.status);
-         kD = await FD.blob()
-       } finally {
-         clearTimeout(FD)
-       }
-       const sD = await createImageBitmap(kD, {
- ... (10 more removed lines; see GitHub link above)
+     var bI = iI(88),
+       WI = iI(2632),
+       GI = iI(1653),
+       jI = iI(9924),
+       oI = iI(1574),
+       fI = iI(9824),
+       sI = iI(9819),
+       tI = iI(9830),
+       SI = iI(1639);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L3492-L3540` → after: `L529-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L529-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L529-L592) · [Before (L3492-L3540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L3492-L3540)

```diff
-       } = DD, sD = Math.max(1, Math.min(FD, jD)), UD = (0, kD.f)(JD, sD, {
-         willReadFrequently: !0
-       });
-       if (!UD) throw new Error("no 2D context to read the texture back");
-       UD.globalCompositeOperation = "copy";
-       const xD = new Uint8Array(JD * FD * 4);
-       for (let kD = 0; kD < FD; kD += sD) {
-         const dD = Math.min(sD, FD - kD);
-         UD.drawImage(DD, 0, kD, JD, dD, 0, 0, JD, dD), xD.set(UD.getImageData(0, 0, JD, dD).data, kD * JD * 4)
-       }
-       return {
-         width: JD,
-         height: FD,
-         pixels: xD
-       }
-     }
- ... (33 more removed lines; see GitHub link above)
+       } = mI.u.large, DI = (0, mI.y)(kI, JI, EI, "large"), {
+         renderVersion: LI
+       } = JI;
+       return (0, NI.jsxs)("div", {
+         className: "ShaderPackPreviews",
+         children: [(0, NI.jsx)(tI.e, {
+           selected: EI,
+           onSelect: II => {
+             gI(II), MI(!1)
+           },
+           imageUrl: II => (0, mI.y)(kI, JI, II, "thumb")
+         }), (0, NI.jsxs)("div", {
+           className: "ShaderPackPreviewStage",
+           children: [!wI && (0, NI.jsxs)(SI.d, {
+             as: "button",
+             level: 3,
+ ... (48 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L3542-L3568` → after: `L594-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L594-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L594-L595) · [Before (L3542-L3568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L3542-L3568)

```diff
-         }))),
-         xD = sD.filter((DD => null !== DD)),
-         dD = new Uint32Array(2 * xD.length);
-       xD.forEach(((DD, JD) => {
-         let {
-           texture: FD
-         } = DD;
-         dD[2 * JD] = FD.width, dD[2 * JD + 1] = FD.height
-       }));
-       return {
-         handOver: {
-           names: xD.map((DD => {
-             let {
-               name: JD
-             } = DD;
-             return JD
- ... (11 more removed lines; see GitHub link above)
+         })]
+       })
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L3572-L3651` → after: `L598-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L598-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L598-L608) · [Before (L3572-L3651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L3572-L3651)

```diff
-     function hD() {}
-     class rD {
-       constructor(DD) {
-         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yD,
-           FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
-         this.core = DD, this.retryMs = JD, this.keepBelow = FD, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
-       }
-       async swap(DD) {
-         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pD,
-           FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const kD = ++this.started,
-           sD = {
-             decode: FD.decode,
-             wholeAtlas: FD.wholeAtlas
-           };
-         return this.loadAndHandOver(JD, sD, DD, (() => {
- ... (64 more removed lines; see GitHub link above)
+     function dI(II) {
+       let {
+         fullUrl: JI,
+         largeUrl: iI,
+         alt: rI,
+         onClose: mI
+       } = II;
+       const EI = (0, pI.useRef)(null);
+       return (0, GI.m)("popup", EI, mI), (0, pI.useEffect)((() => {
+         function II(II) {
+           "Escape" === II.key && (II.stopPropagation(), mI())
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L3653-L3692` → after: `L610-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L610-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L610-L611) · [Before (L3653-L3692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L3653-L3692)

```diff
-         if (kD() || this.stopped()) return null;
-         for (const uD of pD.failures) FD(uD);
-         const zD = sD.allOrNothingExcept;
-         if (void 0 !== zD && pD.failures.some((DD => {
-             let {
-               name: JD
-             } = DD;
-             return null === JD || !zD.has(JD)
-           })) || !0 === JD.wholeAtlas && pD.failures.some((DD => {
-             let {
-               name: JD
-             } = DD;
-             return null === JD || null !== uD(JD)
-           }))) return !1;
-         const {
-           handOver: jD
- ... (24 more removed lines; see GitHub link above)
+         return window.addEventListener("keydown", II, !0), () => {
+           window.removeEventListener("keydown", II, !0)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L3694-L3700` → after: `L613-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L613-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L613-L629) · [Before (L3694-L3700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L3694-L3700)

```diff
-         return yD
-       }
-     }
-   },
-   41618: (DD, JD, FD) => {
-     function kD(DD) {
-       return "fetch" === DD || "timeout" === DD || "integrity" === DD ? "download" : "browser"
+       }), [mI]), (0, bI.createPortal)((0, NI.jsxs)("div", {
+         ref: EI,
+         className: "ShaderPackFullSize",
+         onClick: mI,
+         children: [(0, NI.jsx)("img", {
+           className: "ShaderPackFullSizeImage",
+           src: JI,
+           alt: rI,
+           draggable: !1,
+           style: {
+             backgroundImage: `url(${iI})`
+           }
+         }), (0, NI.jsx)(xI.l, {
+           className: "ShaderPackFullSizeClose",
+           onClick: mI
+         })]
+ ... (1 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L3702-L3712` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L631) · [Before (L3702-L3712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L3702-L3712)

```diff
-     FD.d(JD, {
-       e: () => sD,
-       g: () => uD,
-       i: () => zD,
-       m: () => dD,
-       n: () => xD,
-       q: () => pD,
-       r: () => kD,
-       t: () => UD
-     });
-     const sD = "https://discord.gg/playbloxd";
+     const aI = 5;
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L3714-L3740` → after: `L633-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L633-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L633-L644) · [Before (L3714-L3740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L3714-L3740)

```diff
-     function UD(DD, JD) {
-       return "download" === DD ? {
-         icon: "wifi",
-         title: "wasmScreens:downloadFailedTitle",
-         help: "wasmScreens:downloadFailedHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       } : "memory" === DD || "noContext" === DD || "graphicsLost" === DD ? {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${DD}Title`,
-         help: `wasmUnsupported:${DD}Help${JD?"App":""}`,
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
- ... (11 more removed lines; see GitHub link above)
+     function OI(II) {
+       let {
+         item: JI,
+         packUrl: iI,
+         baselineUrl: rI
+       } = II;
+       const {
+         t: EI
+       } = (0, ZI.D)(), [gI, wI] = (0, pI.useState)(50), MI = (0, pI.useRef)(!1), uI = (0, pI.useRef)(null), {
+         width: xI,
+         height: kI
+       } = mI.u.large;
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L3742-L3745` → after: `L646-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L646-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L646-L647) · [Before (L3742-L3745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L3742-L3745)

```diff
-     function xD(DD, JD) {
-       return {
-         ...UD(DD, JD),
-         help: JD ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${DD}StillHelp`
+       function eI(II) {
+         wI((JI => (0, WI.f)(JI + II, 0, 100)))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L3749-L3757` → after: `L650-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L650-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L650-L652) · [Before (L3749-L3757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L3749-L3757)

```diff
-     function dD(DD) {
-       return {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${DD}Title`,
-         help: "wasmScreens:noContextHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
+       function PI(II) {
+         const JI = II.currentTarget.getBoundingClientRect();
+         wI((0, WI.f)((II.clientX - JI.left) / JI.width * 100, 0, 100))
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L3759-L3767` → after: `L654-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L654-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L654-L656) · [Before (L3759-L3767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L3759-L3767)

```diff
-     }
- 
-     function uD(DD, JD) {
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:crashTitle",
-         help: JD ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
-         helpValues: {
-           code: DD.code
+       return (0, jI.d)(uI, {
+         adjust: II => {
+           eI(II * aI)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L3769-L3772` → after: `L658-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L658-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L658-L717) · [Before (L3769-L3772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L3769-L3772)

```diff
-         discordLink: JD,
-         confirm: "general:reload",
-         cancel: "general:back"
-       }
+         setFraction: II => {
+           wI(100 * II)
+         },
+         endDrag: () => {}
+       }), (0, NI.jsxs)(SI.d, {
+         level: 3,
+         surface: "raised",
+         ref: uI,
+         className: "ShaderPackCompare",
+         "data-pad-slider": "",
+         "data-pad-focusable": "",
+         role: "slider",
+         tabIndex: 0,
+         "aria-label": EI("shaderPackListing:compare"),
+         "aria-valuemin": 0,
+         "aria-valuemax": 100,
+ ... (44 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L3775-L3784` → after: `L720-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L720-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L720-L734) · [Before (L3775-L3784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L3775-L3784)

```diff
-     function pD() {
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:turnstilePageTitle",
-         help: "wasmScreens:turnstilePageHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:ok",
-         cancel: null
-       }
+     function YI(II) {
+       let {
+         side: JI,
+         onClick: iI,
+         children: pI
+       } = II;
+       return (0, NI.jsx)("button", {
+         type: "button",
+         className: `ShaderPackStageButton ${JI}`,
+         onClick: iI,
+         children: (0, NI.jsx)("span", {
+           className: "ShaderPackStageButtonFace SmallTextBold",
+           children: pI
+         })
+       })
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L3787-L3797` → after: `L749-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L749-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L749-L793) · [Before (L3787-L3797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L3787-L3797)

```diff
-     function zD(DD, JD, FD) {
-       return {
-         icon: "wifi",
-         title: "wasmScreens:disconnectedTitle",
-         help: FD ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
-         helpValues: {
-           reason: DD.reason
-         },
-         discordLink: null === DD.name,
-         confirm: JD ? "general:reconnect" : DD.requiresRefresh ? "general:reload" : "general:ok",
-         cancel: null
+     function zI(II) {
+       const {
+         userContext: JI
+       } = (0, HI.b)(), [rI, mI] = (0, pI.useState)(null), [EI, gI] = (0, pI.useState)(!1), [wI, MI] = (0, pI.useState)(!1), [uI, xI] = (0, pI.useState)(null), kI = null === II || void 0 === II ? void 0 : II.packId, eI = null === II || void 0 === II ? void 0 : II.sourceHash;
+       return (0, pI.useEffect)((() => {
+         if (gI(!1), xI(null), void 0 === kI) return;
+         let II = !1;
+         return Promise.all([(0, hI.hasUsableWebGpuAdapter)(), (0, lI.i)()]).then((JI => {
+           let [iI, pI] = JI;
+           var rI;
+           II || (mI(iI), gI((null === pI || void 0 === pI || null === (rI = pI.listing) || void 0 === rI ? void 0 : rI.packId) === kI && pI.listing.sourceHash === eI))
+         })).catch((JI => {
+           console.error("Failed to check whether this shader pack can be used", JI), II || mI(!1)
+         })), () => {
+           II = !0
+         }
+ ... (29 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L3811-L3822` → after: `L798-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L798-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L798-L829) · [Before (L3811-L3822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L3811-L3822)

```diff
-       return DD.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
-     }
-     let dD = null;
- 
-     function uD() {
-       if (null === dD) try {
-         DD = (0, kD.getBrowserName)(), JD = (0, kD.getBrowserVersion)(), FD = (0, kD.getOperatingSystem)(), sD = (0, kD.getOperatingSystemVersion)(), dD = `${DD.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===JD?"unknown":xD(JD)}-${FD}${void 0===sD?"":`_${xD(sD)}`}`
-       } catch (UD) {
-         console.warn("The user agent couldn't be read for its browser code", UD), dD = "unknown"
-       }
-       var DD, JD, FD, sD;
-       return dD
+       let {
+         packUse: JI
+       } = II;
+       const {
+         t: iI
+       } = (0, ZI.D)(), {
+         webGpuUsable: pI,
+         inUse: rI,
+         busy: mI,
+         errorKey: EI,
+         use: gI
+       } = JI, wI = (0, UI.d)(), MI = rI && !wI;
+       return (0, NI.jsxs)("div", {
+         className: "ShaderPackUse",
+         children: [(0, NI.jsxs)(xI.p, {
+           disabled: !0 !== pI || rI || wI,
+ ... (16 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L3826-L3853` → after: `L833-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L833-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L833-L853) · [Before (L3826-L3853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L3826-L3853)

```diff
-       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
-       const JD = `WGPU-${uD()}`,
-         kD = (DD, kD) => {
-           const {
-             reason: xD,
-             message: dD
-           } = kD, uD = String(dD);
-           if ((0, sD.z)(xD, uD)) return;
-           const pD = {
-             pipeline: null !== DD && void 0 !== DD ? DD : "",
-             reason: String(xD),
-             browserMessage: uD
-           };
-           Promise.resolve().then((() => FD(41482))).then((DD => {
-             let {
-               reportCrash: FD
- ... (12 more removed lines; see GitHub link above)
+       var II;
+       const {
+         t: JI
+       } = (0, ZI.D)(), iI = (0, uI.useNavigatePreserveSearch)(), {
+         packId: mI
+       } = (0, rI.A)(), {
+         userContext: EI,
+         isUserContextUpdating: gI
+       } = (0, HI.b)(), [eI, DI] = (0, pI.useState)(null), [LI, hI] = (0, pI.useState)(null), [KI, yI] = (0, pI.useState)(0), cI = (0, pI.useRef)(0);
+ 
+       function nI() {
+         var II;
+         null !== (II = (0, uI.getPreviousLocation)()) && void 0 !== II && II.startsWith(FI.Y) ? iI(-1) : iI(FI.Y)
+       }(0, XI.b)(nI), (0, fI.e)(), (0, pI.useEffect)((() => {
+         if (gI || void 0 === mI) return;
+         const II = ++cI.current;
+ ... (5 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L3867` → after: `L856-L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L856-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L856-L905) · [Before (L3867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L3867)

```diff
-       }
+       }), [mI, EI, gI, KI]);
+       const CI = () => {
+           yI((II => II + 1))
+         },
+         AI = (null === eI || void 0 === eI ? void 0 : eI.packId) === mI ? eI : null,
+         bI = (0, fI.n)(),
+         WI = zI(null !== (II = null === AI || void 0 === AI ? void 0 : AI.live) && void 0 !== II ? II : null),
+         GI = null !== AI && void 0 !== AI && AI.live ? (0, NI.jsx)(JJ, {
+           item: AI.live,
+           favourites: bI,
+           packUse: WI
+         }) : null;
+       return (0, NI.jsxs)("article", {
+         className: "ShaderPackInformation AnimFadeIn",
+         children: [null !== AI && (0, NI.jsx)(PI.d, {
+           meta: (0, wI.M)(AI.name)
+ ... (34 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L3897-L3900` → after: `L909-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L909-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L909-L927) · [Before (L3897-L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L3897-L3900)

```diff
-       if (!DD) return 0;
-       const JD = SD.indexOf(DD);
-       if (JD <= 0) throw new Error(`"${DD}" is not a shader pack hook function`);
-       return JD
+       let {
+         item: JI,
+         favourites: iI,
+         packUse: pI
+       } = II;
+       const rI = iI.isFavourite(JI.packId);
+       return (0, NI.jsxs)("div", {
+         className: "ShaderPackInformationActions",
+         children: [hI.featureFlags.settings.canUseShaderPacks && (0, NI.jsx)(BI, {
+           packUse: pI
+         }), (0, NI.jsx)(xI.B, {
+           className: "ShaderPackInformationLike",
+           onClick: () => {
+             iI.toggle(JI.packId)
+           },
+           isLiked: !0 === rI,
+ ... (3 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L3904-L3907` → after: `L931-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L931-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L931-L1019) · [Before (L3904-L3907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L3904-L3907)

```diff
-       if (0 === DD) return null;
-       const JD = SD[DD];
-       if (void 0 === JD) throw new Error(`${DD} is not a shader pack hook function id`);
-       return JD
+       let {
+         item: JI,
+         ownerPreview: iI,
+         bloxdhubSlug: pI,
+         actions: rI
+       } = II;
+       const {
+         t: gI
+       } = (0, ZI.D)(), wI = (0, LI.n)(), MI = null === pI ? null : (0, mI.e)(pI);
+       return (0, NI.jsxs)("div", {
+         className: "ShaderPackFacts",
+         children: [JI.description && (0, NI.jsx)("p", {
+           className: "ShaderPackDescription",
+           children: JI.description
+         }), (0, NI.jsxs)("div", {
+           className: "ShaderPackFeatureList",
+ ... (73 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L3911-L3914` → after: `L1023-L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1023-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L1023-L1037) · [Before (L3911-L3914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L3911-L3914)

```diff
-       const JD = kD.d.length;
-       return {
-         strict: DD >= JD,
-         program: kD.d[DD % JD]
+       let {
+         label: JI,
+         time: iI,
+         now: pI
+       } = II;
+       const {
+         t: rI,
+         selectedLanguage: mI
+       } = (0, ZI.D)(), EI = new Date(iI);
+       let wI = EI.toLocaleDateString();
+       if (pI - iI <= 30 * gI.i) {
+         const II = (0, ZI.m)(mI.code, "shaderPackListing:timeAgo");
+         wI = rI("shaderPackListing:timeAgo", {
+           time: (0, gI.hb)(II, iI, pI)
+         })
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L3919-L3950` → after: `L1061-L1073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1061-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L1061-L1073) · [Before (L3919-L3950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L3919-L3950)

```diff
-       return Number(DD.strict) * kD.d.length + kD.d.indexOf(DD.program)
-     }
- 
-     function cD(DD) {
-       return "" === DD ? [] : DD.split(" ")
-     }
- 
-     function CD(DD) {
-       if (null === DD) return 0;
-       if (DD === kD.n) return yD;
-       if (DD === kD.j) return hD;
-       throw new Error(`"${DD}" is not what bloxdSky calls`)
-     }
- 
-     function ZD(DD) {
-       const JD = {
- ... (16 more removed lines; see GitHub link above)
+       let {
+         item: JI,
+         className: iI
+       } = II;
+       const {
+         t: pI
+       } = (0, mI.D)();
+       return null === JI.renderId || JI.previewsOutdated ? (0, EI.jsx)("div", {
+         className: rI()("ShaderPackPreviewsNotice", iI),
+         children: (0, EI.jsx)("span", {
+           children: pI(null === JI.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
+         })
+       }) : null
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L3954-L3957` → after: `L1088-L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1088-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L1088-L1091) · [Before (L3954-L3957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L3954-L3957)

```diff
-       const {
-         hooks: JD,
-         moduleCodes: FD,
-         reads: jD
+       let {
+         selected: JI,
+         onSelect: iI,
+         imageUrl: pI
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L3959-L3989` → after: `L1093-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1093-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L1093-L1120) · [Before (L3959-L3989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L3959-L3989)

```diff
-       return Array.from(DD.variantFlags, ((DD, tD) => {
-         const eD = tD * UD,
-           SD = FD[sD + tD];
-         return {
-           key: qD(tD),
-           hooks: {
-             vertex: nD(JD[eD]),
-             surface: nD(JD[eD + 1]),
-             light: nD(JD[eD + 2])
-           },
-           moduleCode: FD[tD],
-           sceneDepth: 0 !== (DD & xD),
-           sunShadow: 0 !== (DD & uD),
-           airShadow: 0 !== (DD & pD),
-           movesVertices: 0 !== (DD & dD),
-           discards: 0 !== (DD & zD),
- ... (15 more removed lines; see GitHub link above)
+       const {
+         t: MI
+       } = (0, EI.D)();
+       return (0, wI.jsx)("div", {
+         className: "ShaderPackViewPicker",
+         children: mI.G.map((II => {
+           const mI = pI(II);
+           return (0, wI.jsxs)("button", {
+             type: "button",
+             "aria-pressed": II === JI,
+             className: rI()("ShaderPackViewOption", {
+               Selected: II === JI
+             }),
+             onClick: () => {
+               iI(II)
+             },
+ ... (12 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L3992` → after: `L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L1123) · [Before (L3992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L3992)

```diff
-   41572: (DD, JD, FD) => {
+   9951: (II, JI, iI) => {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L3994-L4009` → after: `L1125-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1125-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L1125-L1126) · [Before (L3994-L4009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L3994-L4009)

```diff
-       A: () => xD,
-       D: () => LD,
-       E: () => rD,
-       F: () => GD,
-       G: () => BD,
-       d: () => sD,
-       h: () => kD,
-       i: () => hD,
-       l: () => eD,
-       m: () => SD,
-       p: () => zD,
-       s: () => jD,
-       t: () => UD,
-       u: () => pD,
-       x: () => dD,
-       y: () => uD
+       c: () => mI,
+       e: () => xI
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L4011-L4031` → after: `L1128-L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1128-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L1128-L1129) · [Before (L4011-L4031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L4011-L4031)

```diff
-     const kD = 3,
-       sD = 0,
-       UD = 1,
-       xD = 2,
-       dD = {
-         uniform: 3,
-         Vt: 4,
-         special: 5,
-         volume: 6,
-         sampler: 7,
-         entities: 8,
-         entityGrids: 9
-       },
-       uD = 10,
-       pD = {
-         uniform: 11,
- ... (5 more removed lines; see GitHub link above)
+     var pI = iI(66);
+     const rI = "data-tab-swipe-ignore",
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L4033-L4034` → after: `L1131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L1131) · [Before (L4033-L4034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L4033-L4034)

```diff
-         texture: 14,
-         sampler: 15
+         [rI]: ""
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L4036-L4093` → after: `L1133-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1133-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L1133-L1137) · [Before (L4036-L4093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L4036-L4093)

```diff
-       jD = 256,
-       tD = "BloxdPackInputs",
-       eD = "bloxdPackInputs",
-       yD = [{
-         name: "seconds",
-         type: "f32",
-         offset: 0
-       }, {
-         name: "lit",
-         type: "u32",
-         offset: 4
-       }, {
-         name: "renderOffset",
-         type: "vec3i",
-         offset: 16
-       }, {
- ... (42 more removed lines; see GitHub link above)
+       EI = 60,
+       gI = 2.5,
+       wI = 700,
+       MI = 24,
+       uI = `input, textarea, select, [contenteditable], [${rI}]`;
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L4095-L4108` → after: `L1139-L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1139-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L1139-L1181) · [Before (L4095-L4108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L4095-L4108)

```diff
-     function LD(DD) {
-       const JD = new Uint32Array(Math.max(1, DD.length));
-       return DD.forEach(((DD, FD) => {
-         let {
-           id: kD,
-           rotation: sD
-         } = DD;
-         JD[FD] = 65535 & kD | (3 & sD) << 16
-       })), JD
-     }
-     const SD = {
-       off: 0,
-       strict: 1,
-       allow: 2
+     function xI(II, JI, iI) {
+       const rI = (0, pI.useRef)(iI);
+       rI.current = iI, (0, pI.useEffect)((() => {
+         const iI = II.current;
+         if (!JI || null === iI) return;
+         let pI = null;
+         const mI = II => {
+             pI = null;
+             const JI = II.touches[0];
+             1 !== II.touches.length || !(II.target instanceof Element) || JI.clientX < MI || JI.clientX > window.innerWidth - MI || null !== II.target.closest(uI) || (pI = {
+               x: JI.clientX,
+               y: JI.clientY,
+               time: II.timeStamp,
+               target: II.target
+             })
+           },
+ ... (27 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L4111` → after: `L1184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L1184) · [Before (L4111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L4111)

```diff
-   41625: (DD, JD, FD) => {
+   9924: (II, JI, iI) => {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L4114-L4117` → after: `L1187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L1187) · [Before (L4114-L4117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L4114-L4117)

```diff
-       e: () => UD,
-       h: () => uD,
-       k: () => xD,
-       o: () => sD
+       d: () => EI
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/185.js` (Changed code · before: `L4119-L4143` → after: `L1189-L1212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181fR1189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6c85b2b3b32f83c979303d71d8eda3dbf1c11186055a654c0723c3a8cbd3181f) · [After (L1189-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/185.js#L1189-L1212) · [Before (L4119-L4143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/185.js#L4119-L4143)

```diff
-     const kD = /^alloc_failed (\d+) bytes$/;
- 
-     function sD(DD, JD) {
-       return UD(DD, JD) ? `trap=alloc_failed ${JD} bytes` : `trap=${DD}`
-     }
- 
-     function UD(DD, JD) {
-       return "unreachable" === DD && JD > 0
-     }
- 
-     function xD(DD, JD, FD) {
-       const kD = function(DD) {
-         return DD instanceof WebAssembly.RuntimeError ? /unreachable/i.test(DD.message) ? "unreachable" : /out of bounds/i.test(DD.message) ? "out_of_bounds" : "runtime_error" : (DD instanceof RangeError || DD instanceof Error && "InternalError" === DD.name) && /call stack|recurs … [truncated]
-       }(DD);
-       if ("unreachable" !== kD) return {
-         kind: kD,
- ... (9 more removed lines; see GitHub link above)
+     var pI = iI(66);
+     const rI = new WeakMap,
+       mI = II => {
+         var JI;
+         const iI = II.closest("[data-pad-slider]");
+         return iI && null !== (JI = rI.get(iI)) && void 0 !== JI ? JI : null
+       },
+       EI = (II, JI) => {
+         const iI = (0, pI.useRef)(JI);
+         iI.current = JI, (0, pI.useEffect)((() => {
+           if (II.current) return ((II, JI) => (rI.set(II, JI), () => {
+             rI.get(II) === JI && rI.delete(II)
+           }))(II.current, {
+             adjust: II => {
+               iI.current.adjust(II)
+             },
+ ... (8 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/186.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/186.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa)

#### 1. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/186.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/186.js#L2)

```diff
- export const ids = [186];
+ export const ids = [186, 194];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L4` → after: `L4-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L4-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/186.js#L4-L80) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/186.js#L4)

```diff
-   9494: (DD, JD, FD) => {
+   9891: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       SHADER_PACK_PRESETS: () => wI,
+       isShaderPackPreset: () => MI,
+       loadShaderPackPreset: () => xI,
+       shippedPresetOf: () => uI,
+       toStoredPreset: () => kI,
+       turnOffFailedPreset: () => PI,
+       withCurrentPreset: () => eI
+     });
+     var pI = iI(9857),
+       rI = iI(9895),
+       mI = iI(5850),
+       EI = iI(1270),
+       gI = iI(5809);
+     const wI = ["low", "high", "ultra"];
+ ... (61 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L7-L9` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/186.js#L83) · [Before (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/186.js#L7-L9)

```diff
-       d: () => VD,
-       f: () => ID,
-       j: () => qD
+       e: () => uI
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L11-L23` → after: `L85-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L85-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/186.js#L85-L88) · [Before (L11-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/186.js#L11-L23)

```diff
-     var kD = FD(5573);
-     const sD = 8,
-       UD = 3,
-       xD = 1,
-       dD = 2,
-       uD = 4,
-       pD = 8,
-       zD = 16,
-       jD = 32,
-       tD = 64,
-       eD = 128,
-       yD = 256,
-       hD = 512,
+     var pI = iI(5841),
+       rI = iI(5837),
+       mI = iI(6187);
+     const EI = 33554432,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L25-L45` → after: `L90-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L90-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/186.js#L90-L197) · [Before (L25-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/186.js#L25-L45)

```diff
-       GD = 2048,
-       BD = 16384,
-       LD = 32768,
-       SD = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", kD.n, kD.j];
- 
-     function fD(DD) {
-       if (!DD) return 0;
-       const JD = SD.indexOf(DD);
-       if (JD <= 0) throw new Error(`"${DD}" is not a shader pack hook function`);
-       return JD
-     }
- 
-     function nD(DD) {
-       if (0 === DD) return null;
-       const JD = SD[DD];
-       if (void 0 === JD) throw new Error(`${DD} is not a shader pack hook function id`);
- ... (5 more removed lines; see GitHub link above)
+       wI = 65536;
+     async function MI(II) {
+       const JI = (0, mI.n)(II);
+       if (JI) {
+         if (JI.size > EI) throw new mI.e("shaderPack:loadZipTooBig", {
+           megabytes: String(EI / 1048576)
+         });
+         return async function(II) {
+           return xI((0, mI.g)(II, gI).map((JI => ({
+             path: JI.path,
+             read: iI => (0, mI.l)(II, JI, iI)
+           }))))
+         }(new Uint8Array(await JI.arrayBuffer()))
+       }
+       return xI(II.map((II => ({
+         path: (0, mI.k)(II),
+ ... (92 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L47-L72` → after: `L199-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L199-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/186.js#L199-L340) · [Before (L47-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/186.js#L47-L72)

```diff
-         strict: DD >= JD,
-         program: kD.d[DD % JD]
-       }
-     }
- 
-     function ID(DD) {
-       return Number(DD.strict) * kD.d.length + kD.d.indexOf(DD.program)
-     }
- 
-     function cD(DD) {
-       return "" === DD ? [] : DD.split(" ")
-     }
- 
-     function CD(DD) {
-       if (null === DD) return 0;
-       if (DD === kD.n) return yD;
- ... (10 more removed lines; see GitHub link above)
+         manifest: MI,
+         files: eI
+       }
+     }
+ 
+     function kI(II, JI) {
+       try {
+         return new TextDecoder("utf-8", {
+           fatal: !0
+         }).decode(II)
+       } catch (iI) {
+         throw new mI.e("shaderPack:loadNotUtf8", {
+           path: JI
+         }, {
+           cause: iI
+         })
+ ... (126 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L74-L198` → after: `L342-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L342-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/186.js#L342-L387) · [Before (L74-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/186.js#L74-L198)

```diff
-       for (const FD of DD) {
-         const DD = ID(FD.key),
-           kD = (DD, JD) => null === FD.hooks.surface || FD.reads.fragment.includes(DD) ? 0 : JD;
-         JD.variantFlags[DD] = (FD.sceneDepth ? xD : 0) | (FD.movesVertices ? dD : 0) | (FD.sunShadow ? uD : 0) | (FD.airShadow ? pD : 0) | (FD.discards ? zD : 0) | kD("localPosition", jD) | kD("enchantSpeed", tD) | kD("enchantTier", eD) | CD(FD.sky) | (FD.noise ? rD : 0) | (FD.st … [truncated]
-       }
-       if (DD.some((DD => void 0 !== DD.retryModuleCode))) {
-         const FD = Array(sD).fill("");
-         for (const JD of DD) FD[ID(JD.key)] = JD.retryModuleCode ?? "";
-         JD.moduleCodes.push(...FD)
-       }
-       return JD
-     }
- 
-     function VD(DD) {
-       const {
-         hooks: JD,
- ... (109 more removed lines; see GitHub link above)
+       if ((0, EI.e)(II)) return {
+         kind: "active"
+       };
+       if (VI(II)) return {
+         kind: "none",
+         reason: "otherApiVersion"
+       };
+       if (!1 === (null === (iI = II.validation) || void 0 === iI ? void 0 : iI.ok) && (II.validation.failedInGame || !II.validation.fromRecheck)) return {
+         kind: "none",
+         reason: "failedWhenLoaded"
+       };
+       if (null === JI) return {
+         kind: "none",
+         reason: "noCompiler"
+       };
+       const pI = WI(II, JI);
+ ... (30 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/186.js` (Changed code · before: `L201-L283` → after: `L390-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aaR390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ea068ac1cba1fc2683554db3ca3504819ef1b3c4a8022184a5554327828646aa) · [After (L390-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/186.js#L390-L397) · [Before (L201-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/186.js#L201-L283)

```diff
-       const DD = yD.map((DD => {
-           let {
-             name: JD,
-             type: FD
-           } = DD;
-           return `    ${JD}: ${FD},\n`
-         })).join(""),
-         JD = `@group(${kD})`,
-         FD = zD;
-       return `struct ${tD} {\n${DD}}\n${JD} @binding(${sD}) var<uniform> ${eD}: ${tD};\n${JD} @binding(${FD.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${JD} @binding(${FD.sampler}) var bloxdNoiseSampler: sampler;\n`
-     }
- 
-     function GD() {
-       const DD = new Uint8Array(jD * jD * 4);
-       for (let JD = 0; JD < DD.length; JD++) {
-         let FD = JD ^ JD >>> 16;
- ... (67 more removed lines; see GitHub link above)
+       return LI((async () => {
+         (0, gI.f)(null)
+       }))
+     }
+ 
+     function oI(II, JI) {
+       null !== II && NI(II, JI) && !(0, wI.shaderPackPresetTestStopsForcing)(II) ? (0, gI.f)(null !== (0, EI.f)(II) ? "builtIn" : "active") : (0, gI.f)(null)
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/187.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/187.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623)

#### 1. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/187.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/187.js#L4)

```diff
-   38105: (DD, JD, FD) => {
+   9864: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/187.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/187.js#L6-L8)

```diff
-       compilePagePack: () => zD,
-       prefetchCompiler: () => uD,
-       reconcileHint: () => pD
+       loadPageShaderPackCompiler: () => PJ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L10-L21` → after: `L8-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L8-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/187.js#L8-L405) · [Before (L10-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/187.js#L10-L21)

```diff
-     var kD = FD(9478),
-       sD = FD(9517),
-       UD = FD(5606),
-       xD = FD(9502),
-       dD = FD(9509);
- 
-     function uD() {
-       (0, kD.loadPageShaderPackCompiler)()
-     }
-     async function pD() {
-       const DD = await (0, kD.loadPageShaderPackCompiler)();
-       await (DD ? (0, sD.reconcileStoredShaderPackHint)(DD) : (0, sD.forgetShaderPackActiveHint)())
+     var pI = {};
+     iI.r(pI), iI.d(pI, {
+       N_: () => rI,
+       mG: () => mI,
+       default: () => YI,
+       b_: () => EI,
+       j_: () => gI,
+       initSync: () => OI,
+       Or: () => wI,
+       wG: () => MI,
+       f_: () => uI,
+       S_: () => xI,
+       JN: () => kI,
+       T_: () => eI,
+       uG: () => PI,
+       Y_: () => DI
+ ... (382 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L24-L27` → after: `L408-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L408-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/187.js#L408-L486) · [Before (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/187.js#L24-L27)

```diff
-       var JD;
-       const FD = await (0, kD.loadPageShaderPackCompiler)();
-       if (!FD) return {
-         status: "none"
+       if (void 0 !== TI) return TI;
+       void 0 !== II && (Object.getPrototypeOf(II) === Object.prototype ? ({
+         module_or_path: II
+       } = II) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
+       const JI = LI();
+       ("string" === typeof II || "function" === typeof Request && II instanceof Request || "function" === typeof URL && II instanceof URL) && (II = fetch(II));
+       const {
+         instance: iI,
+         module: pI
+       } = await async function(II, JI) {
+         if ("function" === typeof Response && II instanceof Response) {
+           if (!II.ok) throw new Error(`failed to fetch Wasm: ${II.status} ${II.statusText} fetching '${II.url}'`);
+           if ("function" === typeof WebAssembly.instantiateStreaming) try {
+             return await WebAssembly.instantiateStreaming(II, JI)
+           } catch (iI) {
+             if (! function(II) {
+ ... (63 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L29-L35` → after: `L488-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L488-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/187.js#L488-L642) · [Before (L29-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/187.js#L29-L35)

```diff
-       const uD = await (0, dD.withCurrentPreset)(DD, FD);
-       let pD = null;
-       const zD = () => pD ??= FD.rY((0, sD.storedShaderPackFiles)(uD), (0, UD.shaderPackTextures)()),
-         jD = await (0, xD.h)(uD, FD, zD),
-         tD = (0, sD.storedPackOutcome)(jD, FD);
-       if ("none" === tD.kind || void 0 !== (null === (JD = DD.validation) || void 0 === JD ? void 0 : JD.failedInGame)) return {
-         status: "none"
+       return rI && (mI.variants = rI.map(BI.k)), mI
+     }
+ 
+     function JJ(II) {
+       return JSON.parse(II).map(IJ)
+     }
+ 
+     function iJ(II, JI) {
+       if (!Number.isInteger(II) || II < 0 || II > 4294967295) throw new Error(`${JI} ${II} is not a whole number from 0 to 4294967295`);
+       return II
+     }
+ 
+     function pJ(II) {
+       return [II.named.map((II => II.name)), Uint32Array.from(II.named, (II => iJ(II.id, "Texture ID")))]
+     }
+     const rJ = new WeakMap;
+ ... (139 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L37-L41` → after: `L644-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L644-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/187.js#L644-L715) · [Before (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/187.js#L37-L41)

```diff
-       const eD = zD();
-       if ("blocked" === tD.kind) return {
-         status: "blocked",
-         messageKey: tD.messageKey,
-         variants: 0 === eD.errors.length ? eD.variants : null
+       throw new pI.i(`${II} has no release digest, so this build refuses it`)
+     }
+   },
+   9882: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => FI,
+       f: () => NI,
+       h: () => cI,
+       k: () => yI
+     });
+     var pI = iI(5819);
+     const rI = 8,
+       mI = 3,
+       EI = 1,
+       gI = 2,
+       wI = 4,
+ ... (56 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L43-L45` → after: `L717-L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L717-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/187.js#L717-L730) · [Before (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/187.js#L43-L45)

```diff
-       if (eD.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", eD.errors), {
-         status: "none"
-       };
+       for (const iI of II) {
+         const II = cI(iI.key),
+           pI = (II, JI) => null === iI.hooks.surface || iI.reads.fragment.includes(II) ? 0 : JI;
+         JI.variantFlags[II] = (iI.sceneDepth ? EI : 0) | (iI.movesVertices ? gI : 0) | (iI.sunShadow ? wI : 0) | (iI.airShadow ? MI : 0) | (iI.discards ? uI : 0) | pI("localPosition", xI) | pI("enchantSpeed", kI) | pI("enchantTier", eI) | CI(iI.sky) | (iI.noise ? LI : 0) | (iI.st … [truncated]
+       }
+       if (II.some((II => void 0 !== II.retryModuleCode))) {
+         const iI = Array(rI).fill("");
+         for (const JI of II) iI[cI(JI.key)] = JI.retryModuleCode ?? "";
+         JI.moduleCodes.push(...iI)
+       }
+       return JI
+     }
+ 
+     function NI(II) {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/187.js` (Changed code · before: `L47-L169` → after: `L732-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be7b719a81f3493aacec8f9f345d8c690fb09ca4aebf0864bc75f3fb3739b623) · [After (L732-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/187.js#L732-L766) · [Before (L47-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/187.js#L47-L169)

```diff
-         name: yD,
-         keepCircleShadows: hD
-       } = jD.manifest, rD = (0, dD.shippedPresetOf)(jD);
-       return {
-         status: "active",
-         pack: {
-           name: yD,
-           variants: eD.variants,
-           keepCircleShadows: !0 === hD,
-           ...rD && {
-             preset: rD,
-             presetCopy: jD
-           }
-         }
-       }
-     }
- ... (107 more removed lines; see GitHub link above)
+         hooks: JI,
+         moduleCodes: iI,
+         reads: xI
+       } = II;
+       return Array.from(II.variantFlags, ((II, kI) => {
+         const eI = kI * mI,
+           hI = iI[rI + kI];
+         return {
+           key: yI(kI),
+           hooks: {
+             vertex: KI(JI[eI]),
+             surface: KI(JI[eI + 1]),
+             light: KI(JI[eI + 2])
+           },
+           moduleCode: iI[kI],
+           sceneDepth: 0 !== (II & EI),
+ ... (19 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/188.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/188.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/188.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/188.js#L2)

```diff
- export const ids = [188];
+ export const ids = [188, 284];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L4` → after: `L4-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L4-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/188.js#L4-L343) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/188.js#L4)

```diff
-   43768: (DD, JD, FD) => {
+   38524: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       CAPPED_COUNTS_VISIT_CAP: () => mI,
+       reportCappedWasmFailure: () => wI,
+       reportUncappedWasmFailure: () => gI,
+       reportWasmCrash: () => rI,
+       reportWasmFailure: () => EI
+     });
+     var pI = iI(2462);
+ 
+     function rI(II) {
+       (0, pI.reportClientError)("wasm_load", II.message, II.code)
+     }
+     const mI = pI.MAX_ERRORS_PER_VISIT - 4;
+ 
+     function EI(II, JI, iI, rI) {
+ ... (324 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L7` → after: `L346-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/188.js#L346-L347) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/188.js#L7)

```diff
-       installListedShaderPack: () => jD
+       f: () => rI,
+       j: () => mI
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L9-L86` → after: `L349-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L349-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/188.js#L349-L356) · [Before (L9-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/188.js#L9-L86)

```diff
-     var kD = FD(7637),
-       sD = FD(5586),
-       UD = FD(1455),
-       xD = FD(9478),
-       dD = FD(5579),
-       uD = FD(5576),
-       pD = FD(9517),
-       zD = FD(9502);
-     async function jD(DD) {
-       const JD = await (0, xD.loadPageShaderPackCompiler)();
-       if (null === JD) return {
-         kind: "failed",
-         reason: "compiler"
-       };
-       const FD = await tD(DD, JD);
-       return "failed" === FD.kind ? FD : await (0, pD.saveShaderPack)(FD.stored, JD) ? ((0, uD.c)(), FD) : {
- ... (62 more removed lines; see GitHub link above)
+     const pI = 1024,
+       rI = 1024 * pI;
+ 
+     function mI(II) {
+       return (II / rI).toFixed(1)
+     }
+   },
+   41570: (II, JI, iI) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L92-L172` → after: `L433-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L433-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/188.js#L433-L440) · [Before (L92-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/188.js#L92-L172)

```diff
-     var kD = FD(5564),
-       sD = FD(9509),
-       UD = FD(9517),
-       xD = FD(5606),
-       dD = FD(773);
-     const uD = 100,
-       pD = ["Not implemented as constant expression", "invalid `switch` case selector value"];
- 
-     function zD(DD) {
-       var JD;
-       const FD = null !== (JD = DD.warnings) && void 0 !== JD ? JD : [],
-         kD = DD.errors.length > 0 && 0 === DD.moreErrors && DD.errors.every((DD => null !== DD.file && pD.some((JD => DD.message.includes(JD))) && FD.some((JD => JD.file === DD.file && JD.line === DD.line))));
-       return kD ? {
-         forWarnings: kD,
-         errors: FD,
-         warnings: []
- ... (65 more removed lines; see GitHub link above)
+     var pI = iI(3472);
+     let rI = null;
+ 
+     function mI() {
+       if (null === rI) {
+         const II = (0, pI.j)((II => {
+           II()
+         }));
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L174-L178` → after: `L442-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L442-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/188.js#L442-L451) · [Before (L174-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/188.js#L174-L178)

```diff
-           ...DD,
-           validation: zD ? pD : {
-             ...pD,
-             fromRecheck: !0
-           }
+           core: II,
+           optional: II
+         }
+       }
+     }
+ 
+     function EI(II) {
+       return (0, pI.j)((JI => {
+         const iI = () => {
+           JI()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/188.js` (Changed code · before: `L180-L191` → after: `L453-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912dR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-681691cc10dc5ef6c5d13e3dd5a3334a1216bbc36f10c25246424eaba01b912d) · [After (L453-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/188.js#L453-L538) · [Before (L180-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/188.js#L180-L191)

```diff
-       return await (0, UD.replaceShaderPack)(DD, jD, JD) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), jD
-     }
- 
-     function yD(DD, JD, FD) {
-       return {
-         headerVersion: (0, UD.pageShaderPackValidationVersion)(DD),
-         ok: 0 === JD.length,
-         errors: JD.slice(0, uD),
-         moreErrors: Math.max(0, JD.length - uD),
-         offInStrict: FD.offInStrict,
-         warnings: FD.warnings
-       }
+         (0, pI.r)(II, iI, iI)
+       }))
+     }
+ 
+     function gI(II, JI) {
+       return (0, pI.j)(((iI, rI) => {
+         const mI = () => {
+           let II;
+           try {
+             II = JI()
+           } catch (mI) {
+             return void rI(mI)
+           }(0, pI.r)(II, iI, rI)
+         };
+         (0, pI.r)(II, mI, mI)
+       }))
+ ... (70 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/189.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/189.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L4-L23` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/189.js#L4-L7) · [Before (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/189.js#L4-L23)

```diff
-   9517: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       forgetOwnShaderPack: () => fD,
-       forgetShaderPackActiveHint: () => ED,
-       isOtherApiVersion: () => TD,
-       isShaderPackActive: () => VD,
-       loadOwnShaderPack: () => SD,
-       pageShaderPackValidationVersion: () => iD,
-       reconcileStoredShaderPackHint: () => KD,
-       removeShaderPack: () => CD,
-       removeShaderPackIf: () => ZD,
-       replaceShaderPack: () => qD,
-       restoreOwnShaderPack: () => LD,
-       saveShaderPack: () => GD,
-       saveShaderPackIfNone: () => nD,
-       shaderPackNeedsCheck: () => mD,
- ... (4 more removed lines; see GitHub link above)
+   44291: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => gI,
+       c: () => wI
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L25-L33` → after: `L9-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L9-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/189.js#L9-L69) · [Before (L25-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/189.js#L25-L33)

```diff
-     var kD = FD(5586),
-       sD = FD(5579),
-       UD = FD(27),
-       xD = FD(5564),
-       dD = FD(1062),
-       uD = FD(5601),
-       pD = FD(5597),
-       zD = FD(5606);
-     const jD = "shaderPackOwn";
+     var pI = iI(41579),
+       rI = iI(44300),
+       mI = iI(6021),
+       EI = iI(3182);
+ 
+     function gI() {
+       (0, EI.f)() && (0, pI.l)()
+     }
+ 
+     function wI() {
+       (0, mI.l)() && (0, rI.l)()
+     }
+   },
+   44320: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => MI,
+ ... (45 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L38-L57` → after: `L113-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L113-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/189.js#L113-L136) · [Before (L38-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/189.js#L38-L57)

```diff
-         manifest: DD.manifest,
-         files: (0, kD.B)(DD.files),
-         validation: JD,
-         ...FD && {
-           listing: FD
-         }
-       }
-     }
- 
-     function yD(DD) {
-       return Object.keys(DD.files).map((JD => ({
-         path: JD,
-         source: DD.files[JD]
-       })))
-     }
-     let hD = Promise.resolve();
- ... (4 more removed lines; see GitHub link above)
+         build: II,
+         workers: JI,
+         memoryMaximumBytes: rI,
+         loaded: mI,
+         Px: {
+           compiled: iI
+         },
+         recycled: !1
+       }
+     }
+ 
+     function hI(II) {
+       if (null === MI) return (0, rI.j)((II => {
+         II(!1)
+       }));
+       if (!MI.recycled && (0, pI.Z)()) {
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L61-L63` → after: `L140-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L140-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/189.js#L140-L233) · [Before (L61-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/189.js#L61-L63)

```diff
-       return rD((async () => {
-         const FD = await ID(DD, JD);
-         return FD && void 0 === DD.preset && await UD.d.removeItem(jD), FD
+       if (null !== MI) return (0, rI.g)([]);
+       const iI = II.filter((II => !xI.has(II.name))).map((II => {
+         const iI = new AbortController,
+           pI = () => {
+             gI.downloaded = !1, null !== MI && iI.abort()
+           },
+           gI = {
+             compiled: (0, mI.d)((() => (0, wI.d)(II, (0, EI.c)(II.name, "ahead"), {
+               priority: JI,
+               lJ: iI.signal,
+               onDownloaded: () => {
+                 gI.downloaded = !0
+               },
+               onRefetch: pI,
+               retries: {
+                 onRetry: pI
+ ... (78 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L68-L70` → after: `L301-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L301-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/189.js#L301-L310) · [Before (L68-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/189.js#L68-L70)

```diff
-       return rD((async () => {
-         const FD = await (0, pD.i)(!0);
-         return !(null !== FD && void 0 === FD.preset && !await UD.d.setItem(jD, FD)) && (null === DD ? (await cD(), !0) : ID(DD, JD))
+       return (0, pI.j)(((iI, rI) => {
+         const mI = () => {
+           let II;
+           try {
+             II = JI()
+           } catch (mI) {
+             return void rI(mI)
+           }(0, pI.r)(II, iI, rI)
+         };
+         (0, pI.r)(II, mI, mI)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L75-L90` → after: `L315-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L315-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/189.js#L315-L368) · [Before (L75-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/189.js#L75-L90)

```diff
-       return rD((async () => {
-         var JD;
-         const FD = null !== (JD = await UD.d.getItem(jD)) && void 0 !== JD ? JD : null;
-         return null !== FD && await ID(FD, DD) ? (await UD.d.removeItem(jD), FD) : null
-       }))
-     }
-     async function SD() {
-       var DD;
-       return null !== (DD = await UD.d.getItem(jD)) && void 0 !== DD ? DD : null
-     }
- 
-     function fD() {
-       return rD((async () => {
-         await UD.d.removeItem(jD)
-       }))
-     }
+       if (null === rI) return II();
+       const JI = gI(rI.core, II);
+       return rI.core = EI(JI), JI
+     }
+ 
+     function MI(II) {
+       if (null === rI) return II();
+       const JI = rI.optional,
+         iI = gI((0, pI.j)((II => {
+           const iI = () => {
+               II()
+             },
+             mI = () => {
+               (0, pI.r)((0, pI.j)((II => {
+                 const JI = () => {
+                   const iI = rI?.core;
+ ... (38 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L93` → after: `L371-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L371-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/189.js#L371-L478) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/189.js#L93)

```diff
-       return rD((async () => null === await (0, pD.i)(!0) && ID(DD, JD)))
+       const iI = Object.prototype.hasOwnProperty.call(rI, II) ? rI[II]() : void 0;
+       if (void 0 !== iI) return {
+         sha256: iI,
+         onMismatch: () => {
+           (0, mI.o)(II, JI)
+         },
+         onReloaded: () => {
+           (0, mI.o)(II, "reload")
+         }
+       };
+       throw new pI.i(`${II} has no release digest, so this build refuses it`)
+     }
+   },
+   44304: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => uI,
+ ... (92 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L97` → after: `L482-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L482-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/189.js#L482-L821) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/189.js#L97)

```diff
-       return rD((async () => JSON.stringify(await (0, pD.i)()) === JSON.stringify(DD) && (null === JD ? (await cD(), !0) : ID(JD, FD))))
+       try {
+         localStorage.setItem(II, JSON.stringify(JI.slice(-mI)))
+       } catch (pI) {
+         console.warn(`Bloxd wasm: ${iI}`, pI)
+       }
+     }
+ 
+     function MI(II, JI) {
+       return II.filter((II => II !== JI))
+     }
+ 
+     function uI(II, JI, iI) {
+       const pI = gI(II);
+       null !== pI && wI(II, [...MI(pI, JI), JI], iI)
+     }
+ 
+ ... (324 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L100-L115` → after: `L824-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L824-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/189.js#L824-L894) · [Before (L100-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/189.js#L100-L115)

```diff
-       const FD = await UD.d.setItem(pD.e, DD);
-       return FD && YD(DD, JD), FD
-     }
-     async function cD() {
-       await UD.d.removeItem(pD.e), (0, dD.h)(null)
-     }
- 
-     function CD() {
-       return rD(cD)
-     }
- 
-     function ZD(DD) {
-       return rD((async () => {
-         const JD = await (0, pD.i)(!0);
-         return !(null === JD || !DD(JD)) && (await cD(), !0)
-       }))
+       let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const wI = oI(II.name);
+       if (void 0 === wI) return SI(await TI(II, JI, iI), "cold-wasm");
+       const MI = FI && !WI ? new qI : null;
+       let uI;
+       try {
+         if ((0, gI.b)(II.url()) && await async function(II) {
+             const JI = new AbortController;
+             let iI;
+             const pI = (0, mI.j)((II => {
+               iI = setTimeout((() => {
+                 JI.abort(), II(null)
+               }), bI)
+             }));
+             try {
+               const iI = fetch(II.href, {
+ ... (55 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/189.js` (Changed code · before: `L119-L182` → after: `L898-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3R898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-54a34d7462822d22b81481a3a8237b6e83f8e9d60c19a2d8a260b9557825fcf3) · [After (L898-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/189.js#L898-L921) · [Before (L119-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/189.js#L119-L182)

```diff
-       return "active" === bD(DD, JD).kind
-     }
- 
-     function bD(DD, JD) {
-       var FD;
-       if (null === DD) return {
-         kind: "none",
-         reason: "nothingStored"
-       };
-       if ((0, xD.h)(DD)) return {
-         kind: "active"
-       };
-       if (TD(DD)) return {
-         kind: "none",
-         reason: "otherApiVersion"
-       };
- ... (48 more removed lines; see GitHub link above)
+       return {
+         __proto__: null,
+         module: II,
+         path: JI
+       }
+     }
+ 
+     function TI(II, JI, iI) {
+       return void 0 === oI(II.name) ? (0, rI.y)(II.url(), JI, iI) : (0, rI.y)(II.url(), JI, {
+         ...iI,
+         hideThen: !0,
+         onDownloaded: () => {
+           (0, gI.m)(II.url()), iI.onDownloaded?.()
+         }
+       })
+     }
+ ... (8 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/190.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/190.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L4` → after: `L4-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L4-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/190.js#L4-L350) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/190.js#L4)

```diff
-   44731: (DD, JD, FD) => {
+   38528: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => EI,
+       e: () => mI
+     });
+     var pI = iI(991),
+       rI = iI(38534);
+ 
+     function mI() {
+       var II;
+       return null !== (II = (0, pI.r)()) && void 0 !== II ? II : "unknown"
+     }
+ 
+     function EI(II, JI, iI, pI, mI) {
+       const EI = null === JI ? "untimed" : `${Math.round(JI)} ms`;
+       return `frames stalled, ${iI}, gpu ${(0,rI.c)(mI)}, blocking ${EI}, drawn ${Math.round(II)} ms apart, timers ${pI.timers}, timer gap ${Math.round(pI.longestGapMs)} ms`
+ ... (331 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L6` → after: `L352-L2875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L352-L2875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/190.js#L352-L2875) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/190.js#L6)

```diff
-       ShaderPackCategory: () => TD
+       BUILT_IN_ANIMATIONS_SITE: () => iJ,
+       CAMERA_DIRECTOR_SITE: () => wJ,
+       CORE_ERRORS_SITE: () => YI,
+       EVENT_OVERFLOW_SITE: () => JJ,
+       FIRST_VIEW_SITE: () => mJ,
+       GraphicsLostError: () => ui,
+       HIDDEN_KILL_RETRY_WORDS: () => gp,
+       JOIN_SITE: () => QI,
+       LEAVE_SITE: () => UI,
+       MAIN_THREAD_SITE: () => EJ,
+       MODEL_FEED_SITE: () => lI,
+       MODEL_POOL_SITE: () => vI,
+       NON_FATAL_LOKI_REPORTS_PER_PAGE: () => kJ,
+       NON_FATAL_REPORTS_PER_SESSION: () => GJ,
+       PIXEL_N_CHANGE_MEASUREMENT: () => vi,
+       PREVIEW_ANIMATIONS_SITE: () => IJ,
+ ... (2508 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L8-L32` → after: `L2877-L3019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR2877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L2877-L3019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/190.js#L2877-L3019) · [Before (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/190.js#L8-L32)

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
-       rD = FD(9526),
-       GD = FD(9546),
-       BD = FD(44740),
- ... (9 more removed lines; see GitHub link above)
+     var pI = iI(7864),
+       rI = iI(41883),
+       mI = iI(38534);
+     const EI = 1,
+       gI = 18,
+       wI = 19,
+       MI = 20,
+       uI = 21,
+       xI = 22,
+       kI = 25,
+       eI = 23,
+       PI = 24,
+       DI = {
+         [EI]: "link",
+         2: "draw",
+         3: "draw base vertex",
+ ... (127 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L34-L38` → after: `L3021-L3026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR3021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L3021-L3026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/190.js#L3021-L3026) · [Before (L34-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/190.js#L34-L38)

```diff
-       none: "settings.shader_pack_preset.none",
-       low: "settings.shader_pack_preset.low",
-       high: "settings.shader_pack_preset.high",
-       ultra: "settings.shader_pack_preset.ultra",
-       custom: "settings.shader_pack_preset.custom"
+       1280: "invalid enum",
+       1281: "invalid value",
+       1282: "invalid operation",
+       1285: "out of memory",
+       1286: "invalid framebuffer operation",
+       37442: "context lost"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L42` → after: `L3135-L3201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR3135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L3135-L3201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/190.js#L3135-L3201) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/190.js#L42)

```diff
-       return null !== DD && void 0 === DD.preset ? DD : null
+       let {
+         group: JI,
+         instance: iI
+       } = II, pI = RI.get(JI);
+       return void 0 === pI && (pI = [], RI.set(JI, pI)), !pI.includes(iI) && (pI.length >= YI || (pI.push(iI), !1))
+     }
+ 
+     function UI() {
+       return RI.size > 0
+     }
+ 
+     function lI() {
+       RI.clear()
+     }
+   },
+   41967: (II, JI, iI) => {
+ ... (51 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L47-L49` → after: `L3208-L3547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR3208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L3208-L3547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/190.js#L3208-L3547) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/190.js#L47-L49)

```diff
-       let {
-         setApplySettingsCallback: FD
-       } = DD;
+       return null !== (JI = II.harnessPolicy) && void 0 !== JI ? JI : NI
+     }
+     class VI {
+       constructor(II) {
+         this.deps = II, this.pagePack = void 0, this.loaded = null, this.policy = NI, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this. … [truncated]
+           status: "none"
+         }))).then((async II => (this.loaded = II, "active" === II.status && (this.handOverToPreviews(II.pack, AI(II)), this.policy = await this.homePolicy(II), this.handOver()), II)))
+       }
+       async join(II) {
+         this.leave();
+         const JI = this.game,
+           [iI, mI] = await Promise.all([this.pagePack, this.policyOf(II)]);
+         if (JI !== this.game || "none" === iI.status || FI) return null;
+         const EI = "active" === iI.status ? (0, pI.t)(iI.pack, mI) : (0, rI.s)(iI.variants, mI);
+         if (EI && "active" === iI.status && null === this.deps.core) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
+         if (EI) {
+ ... (324 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L51-L62` → after: `L3549-L3608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR3549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L3549-L3608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/190.js#L3549-L3608) · [Before (L51-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/190.js#L51-L62)

```diff
-         t: TD
-       } = (0, UD.I)(), iD = (0, SD.e)(), [mD, KD] = (0, kD.useState)(null), [ED, YD] = (0, kD.useState)(null), [MD, ND] = (0, kD.useState)(null), [aD, RD] = (0, kD.useState)(null), [HD] = (0, kD.useState)(uD.l), [oD, gD] = (0, kD.useState)(!1), [vD, PD] = (0, kD.useState)(!0), [l … [truncated]
-         loading: WD,
-         error: AD,
-         setError: DJ,
-         onFiles: JJ
-       } = (0, LD.e)((async DD => {
-         const JD = await (0, dD.loadPageShaderPackCompiler)();
-         if (!JD) return void DJ(TD("shaderPack:compilerUnavailable"));
-         ND(JD);
-         const FD = (0, zD.toStoredShaderPack)(DD, await (0, jD.l)(JD, DD.files));
-         (0, yD.noteShaderPackChosen)(), await (0, zD.saveShaderPack)(FD, JD) ? (YD(null), KD(FD), FJ(mD, FD, JD)) : DJ(TD("shaderPack:saveFailed"))
+         width: JI,
+         height: iI
+       } = II, rI = Math.max(1, Math.min(iI, xI)), mI = (0, pI.g)(JI, rI, {
+         willReadFrequently: !0
+       });
+       if (!mI) throw new Error("no 2D context to read the texture back");
+       mI.globalCompositeOperation = "copy";
+       const EI = new Uint8Array(JI * iI * 4);
+       for (let pI = 0; pI < iI; pI += rI) {
+         const gI = Math.min(rI, iI - pI);
+         mI.drawImage(II, 0, pI, JI, gI, 0, 0, JI, gI), EI.set(mI.getImageData(0, 0, JI, gI).data, pI * JI * 4)
+       }
+       return {
+         width: JI,
+         height: iI,
+         pixels: EI
+ ... (44 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L65-L66` → after: `L3631-L3694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR3631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L3631-L3694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/190.js#L3631-L3694) · [Before (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/190.js#L65-L66)

```diff
-       function FJ(DD, JD, kD) {
-         (0, fD.e)(DD, JD, (0, pD.b)(), kD) && ((0, pD.c)(), FD(GD.g))
+     function DI() {}
+     class LI {
+       constructor(II) {
+         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PI,
+           iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
+         this.core = II, this.retryMs = JI, this.keepBelow = iI, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
+       }
+       async swap(II) {
+         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MI,
+           iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         const pI = ++this.started,
+           rI = {
+             decode: iI.decode,
+             wholeAtlas: iI.wholeAtlas
+           };
+         return this.loadAndHandOver(JI, rI, II, (() => {
+ ... (48 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L68-L69` → after: `L3696-L3702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR3696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L3696-L3702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/190.js#L3696-L3702) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/190.js#L68-L69)

```diff
-       async function kJ(DD, JD) {
-         PD(!0), wD(DD), DJ(null), (0, yD.noteShaderPackChosen)();
+       async loadAndHandOver(II, JI, iI, pI) {
+         let rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
+         if (this.stopped()) return null;
+         const mI = this.core.terrainTextureNames();
+         var EI;
+         if (0 === mI.length) return null === (EI = rI.onTaken) || void 0 === EI || EI.call(rI, null, new Set), !0;
+         let gI, MI;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L71` → after: `L3704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR3704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L3704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/190.js#L3704) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/190.js#L71)

```diff
-           await JD()
+           gI = await II(), MI = await eI(mI, gI, JI.decode)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L73-L156` → after: `L3706-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR3706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L3706-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/190.js#L3706-L4026) · [Before (L73-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/190.js#L73-L156)

```diff
-           console.error("Failed to change the shader pack", FD), DJ(TD("shaderPack:unexpectedError"))
-         } finally {
-           PD(!1), wD(null)
-         }
-       }(0, kD.useEffect)((() => {
-         let DD = !1;
-         return async function() {
-           const JD = (0, xD.hasUsableWebGpuAdapter)(),
-             [FD, kD] = await Promise.all([(0, tD.i)(), (0, zD.loadOwnShaderPack)()]);
-           if (DD) return;
-           KD(FD), YD(kD), OD(!0), PD(!1);
-           const sD = null !== FD ? (0, dD.loadPageShaderPackCompiler)() : null,
-             UD = await JD;
-           if (DD) return;
-           RD(UD), UD || (0, CD.i)().then((JD => {
-             DD || gD(JD)
- ... (68 more removed lines; see GitHub link above)
+           return pI() ? null : (iI({
+             name: null,
+             url: null,
+             error: LI
+           }), !1)
+         }
+         if (pI() || this.stopped()) return null;
+         for (const wI of MI.failures) iI(wI);
+         const uI = rI.allOrNothingExcept;
+         if (void 0 !== uI && MI.failures.some((II => {
+             let {
+               name: JI
+             } = II;
+             return null === JI || !uI.has(JI)
+           })) || !0 === JI.wholeAtlas && MI.failures.some((II => {
+             let {
+ ... (305 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L158-L196` → after: `L4028-L4042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR4028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L4028-L4042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/190.js#L4028-L4042) · [Before (L158-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/190.js#L158-L196)

```diff
-           busy: vD || WD,
-           presetsDisabled: lD || !0 !== aD,
-           onlyNone: QD,
-           ownPackName: null !== (JD = null === xJ || void 0 === xJ ? void 0 : xJ.manifest.name) && void 0 !== JD ? JD : null,
-           t: TD
-         }), QD ? (0, ZD.jsx)("div", {
-           className: "SettingsBoxWarning",
-           children: TD(null !== mD ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
-         }) : !1 === aD && (0, ZD.jsx)("div", {
-           className: "SettingsBoxWarning",
-           children: TD(HD ? "shaderPack:needsWebGpuDisabledUntilRestart" : oD ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
-         }), null !== AD && (0, ZD.jsxs)("div", {
-           className: "ShaderPackCategoryError",
-           children: [TD("general:error"), ": ", AD]
-         }), (0, eD.isShaderPackPreset)(sJ) && !QD && (0, ZD.jsx)("div", {
-           className: "SettingBox ShaderPackSummary",
- ... (23 more removed lines; see GitHub link above)
+           moduleCode: iI[kI],
+           sceneDepth: 0 !== (II & EI),
+           sunShadow: 0 !== (II & wI),
+           airShadow: 0 !== (II & MI),
+           movesVertices: 0 !== (II & gI),
+           discards: 0 !== (II & uI),
+           sky: 0 !== (II & PI) ? pI.m : 0 !== (II & DI) ? pI.k : null,
+           noise: 0 !== (II & LI),
+           stars: 0 !== (II & XI),
+           texel: 0 !== (II & HI),
+           skyCells: 0 !== (II & qI),
+           skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(iI[kI]),
+           reads: {
+             vertex: nI(xI[2 * kI]),
+             fragment: nI(xI[2 * kI + 1])
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L198-L208` → after: `L4044-L4048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR4044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L4044-L4048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/190.js#L4044-L4048) · [Before (L198-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/190.js#L198-L208)

```diff
-           paused: QD,
-           ...dJ
-         }), (0, ZD.jsx)(LD.c, {
-           busy: vD || WD || lD,
-           disabled: vD || WD || lD || !0 !== aD || QD,
-           onFiles: JJ,
-           footer: xD.featureFlags.isOwnTopLevelSite && (0, ZD.jsx)(rD.b, {
-             className: "ShaderPackCategoryHelp"
-           })
-         })]
-       })
+           ...hI ? {
+             retryModuleCode: hI
+           } : {}
+         }
+       }))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L211` → after: `L4051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR4051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L4051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/190.js#L4051) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/190.js#L211)

```diff
-   9526: (DD, JD, FD) => {
+   41975: (II, JI, iI) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L213` → after: `L4053-L4068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR4053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L4053-L4068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/190.js#L4053-L4068) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/190.js#L213)

```diff
-       b: () => tD
+       B: () => wI,
+       F: () => EI,
+       I: () => qI,
+       L: () => LI,
+       M: () => XI,
+       P: () => HI,
+       e: () => rI,
+       f: () => pI,
+       h: () => DI,
+       k: () => eI,
+       m: () => hI,
+       n: () => uI,
+       p: () => xI,
+       t: () => mI,
+       w: () => MI,
+       y: () => gI
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L215-L222` → after: `L4070-L4152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR4070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L4070-L4152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/190.js#L4070-L4152) · [Before (L215-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/190.js#L215-L222)

```diff
-     var kD = FD(66),
-       sD = FD(7637),
-       UD = FD(1447),
-       xD = FD(7630),
-       dD = FD(1349);
-     const uD = "\ue000",
-       pD = "\ue001",
-       zD = new RegExp(`([${uD}${pD}])`);
+     const pI = 3,
+       rI = 0,
+       mI = 1,
+       EI = 2,
+       gI = {
+         uniform: 3,
+         sk: 4,
+         special: 5,
+         volume: 6,
+         sampler: 7,
+         entities: 8,
+         entityGrids: 9
+       },
+       wI = 10,
+       MI = {
+         uniform: 11,
+ ... (67 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L225-L235` → after: `L4155-L4162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR4155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L4155-L4162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/190.js#L4155-L4162) · [Before (L225-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/190.js#L225-L235)

```diff
-       let {
-         href: JD,
-         text: FD
-       } = DD;
-       return (0, dD.jsx)("a", {
-         className: "ShaderPackHelpLink",
-         href: JD,
-         target: "_blank",
-         rel: "noopener noreferrer",
-         children: FD
-       })
+       const JI = new Uint32Array(Math.max(1, II.length));
+       return II.forEach(((II, iI) => {
+         let {
+           id: pI,
+           rotation: rI
+         } = II;
+         JI[iI] = 65535 & pI | (3 & rI) << 16
+       })), JI
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/190.js` (Changed code · before: `L239-L259` → after: `L4208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377bR4208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-88c9ac2e6b822ca418710923791ad8a1c67078c106d12cf89d78d8536e78377b) · [After (L4208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/190.js#L4208) · [Before (L239-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/190.js#L239-L259)

```diff
-       let {
-         className: JD
-       } = DD;
-       const {
-         t: FD
-       } = (0, UD.I)(), tD = FD("shaderPackListing:bloxdhubHelp", {
-         site: uD,
-         docs: pD
-       }).split(zD);
-       return (0, dD.jsx)("p", {
-         className: JD,
-         children: tD.map(((DD, JD) => DD === uD ? (0, dD.jsx)(jD, {
-           href: sD.j,
-           text: sD.c
-         }, JD) : DD === pD ? (0, dD.jsx)(jD, {
-           href: xD.e,
- ... (5 more removed lines; see GitHub link above)
+       return II.replace(/\s*\n\s*/g, " / ").slice(0, gI)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/191.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/191.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/191.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/191.js#L4)

```diff
-   12132: (DD, JD, FD) => {
+   9882: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/191.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/191.js#L6)

```diff
-       b: () => dD
+       e: () => FI,
+       f: () => NI,
+       h: () => cI,
+       k: () => yI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L8-L11` → after: `L11-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L11-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/191.js#L11-L28) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/191.js#L8-L11)

```diff
-     var kD = FD(18),
-       sD = FD(1447),
-       UD = FD(9546),
-       xD = FD(1349);
+     var pI = iI(5819);
+     const rI = 8,
+       mI = 3,
+       EI = 1,
+       gI = 2,
+       wI = 4,
+       MI = 8,
+       uI = 16,
+       xI = 32,
+       kI = 64,
+       eI = 128,
+       PI = 256,
+       DI = 512,
+       LI = 1024,
+       XI = 2048,
+       HI = 16384,
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L14-L194` → after: `L31-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L31-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/191.js#L31-L34) · [Before (L14-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/191.js#L14-L194)

```diff
-       let {
-         note: JD
-       } = DD;
-       const {
-         t: FD
-       } = (0, sD.I)(), {
-         clientEscMenuOptions: dD
-       } = (0, kD.p)(["clientEscMenuOptions"]);
-       return (0, xD.jsx)(UD.d, {
-         label: FD("touchSettings:actionButtons"),
-         checked: dD.touchActionButtons,
-         onClick: DD => {
-           kD.e.setClientEscMenuOptions({
-             touchActionButtons: DD
-           })
-         },
- ... (165 more removed lines; see GitHub link above)
+       if (!II) return 0;
+       const JI = hI.indexOf(II);
+       if (JI <= 0) throw new Error(`"${II}" is not a shader pack hook function`);
+       return JI
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L198-L225` → after: `L38-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L38-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/191.js#L38-L41) · [Before (L198-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/191.js#L198-L225)

```diff
-       let {
-         title: JD,
-         defaultOpen: FD,
-         children: kD
-       } = DD;
-       const [UD, xD] = (0, sD.useState)(FD);
-       return (0, ID.jsxs)("div", {
-         className: uD()("ControlsSection", {
-           Collapsed: !UD
-         }),
-         children: [(0, ID.jsxs)("div", {
-           className: "ControlsSectionHeader",
-           "data-pad-focusable": !0,
-           onClick: () => {
-             xD(!UD)
-           },
- ... (12 more removed lines; see GitHub link above)
+       if (0 === II) return null;
+       const JI = hI[II];
+       if (void 0 === JI) throw new Error(`${II} is not a shader pack hook function id`);
+       return JI
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L229-L251` → after: `L45-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L45-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/191.js#L45-L48) · [Before (L229-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/191.js#L229-L251)

```diff
-       let {
-         noaAction: JD,
-         forceUpdate: FD,
-         clashesWith: dD,
-         showPadGlyph: jD
-       } = DD;
-       const {
-         t: tD
-       } = (0, kD.I)(), eD = (0, GD.c)(JD), [yD, hD] = (0, sD.useState)(!1), [BD, LD] = (0, sD.useState)("controls:clickToEnterNewBinding"), [SD, fD] = (0, sD.useState)(null), [nD, qD] = (0, sD.useState)(null), cD = (0, sD.useRef)(null);
-       (0, sD.useEffect)((() => {
-         yD && cD.current && cD.current.focus()
-       }), [yD]);
-       const CD = UD.t[JD].filter((DD => xD.i[DD]));
-       let ZD = null;
-       const VD = [],
-         bD = dD.flatMap((DD => {
- ... (7 more removed lines; see GitHub link above)
+       const JI = pI.d.length;
+       return {
+         strict: II >= JI,
+         program: pI.d[II % JI]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L514-L563` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/191.js#L53) · [Before (L514-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/191.js#L514-L563)

```diff
-       let {
-         phraseKey: JD,
-         number: FD,
-         custom: xD
-       } = DD;
-       const {
-         t: tD
-       } = (0, dD.I)(), yD = tD(JD), hD = null !== xD && void 0 !== xD ? xD : yD, rD = (0, sD.useRef)(null);
-       return (0, sD.useEffect)((() => {
-         const DD = rD.current;
-         return () => {
-           var FD;
-           DD && (null !== (FD = (0, UD.c)()[JD]) && void 0 !== FD ? FD : yD) === hD && (0, UD.m)(JD, DD.value, yD)
-         }
-       }), [JD, yD, hD]), (0, eD.jsxs)(pD.e, {
-         level: 3,
- ... (34 more removed lines; see GitHub link above)
+       return Number(II.strict) * pI.d.length + pI.d.indexOf(II.program)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L575-L693` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/191.js#L57) · [Before (L575-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/191.js#L575-L693)

```diff
-       let {
-         label: JD,
-         value: FD,
-         swatches: kD,
-         customLabel: xD,
-         onChange: dD
-       } = DD;
-       const uD = !kD.some((DD => DD.colour === FD));
-       return (0, UD.jsxs)("div", {
-         className: "SettingBox SettingsColourRow",
-         children: [(0, UD.jsx)("div", {
-           className: "SliderText",
-           children: JD
-         }), (0, UD.jsxs)("div", {
-           className: "SettingsSwatches",
-           role: "radiogroup",
- ... (103 more removed lines; see GitHub link above)
+       return "" === II ? [] : II.split(" ")
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L697-L768` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/191.js#L61-L64) · [Before (L697-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/191.js#L697-L768)

```diff
-       let {
-         name: JD,
-         onChange: FD,
-         min: sD,
-         max: UD,
-         step: dD,
-         initValue: uD,
-         circleInfoText: zD,
-         format: jD,
-         formatLabel: tD = jD,
-         className: eD,
-         padStep: hD,
-         disabled: rD = !1,
-         selectableMax: GD,
-         cappedNote: BD,
-         cappedNoteOnPush: SD = !1,
- ... (56 more removed lines; see GitHub link above)
+       if (null === II) return 0;
+       if (II === pI.m) return PI;
+       if (II === pI.k) return DI;
+       throw new Error(`"${II}" is not what bloxdSky calls`)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L773-L774` → after: `L68-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L68-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/191.js#L68-L84) · [Before (L773-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/191.js#L773-L774)

```diff
-       var JD;
-       return (null !== (JD = String(DD).split(".")[1]) && void 0 !== JD ? JD : "").length
+       const JI = {
+         variantFlags: new Uint16Array(rI),
+         hooks: new Uint8Array(rI * mI),
+         moduleCodes: Array(rI).fill(""),
+         reads: Array(2 * rI).fill("")
+       };
+       for (const iI of II) {
+         const II = cI(iI.key),
+           pI = (II, JI) => null === iI.hooks.surface || iI.reads.fragment.includes(II) ? 0 : JI;
+         JI.variantFlags[II] = (iI.sceneDepth ? EI : 0) | (iI.movesVertices ? gI : 0) | (iI.sunShadow ? wI : 0) | (iI.airShadow ? MI : 0) | (iI.discards ? uI : 0) | pI("localPosition", xI) | pI("enchantSpeed", kI) | pI("enchantTier", eI) | CI(iI.sky) | (iI.noise ? LI : 0) | (iI.st … [truncated]
+       }
+       if (II.some((II => void 0 !== II.retryModuleCode))) {
+         const iI = Array(rI).fill("");
+         for (const JI of II) iI[cI(JI.key)] = JI.retryModuleCode ?? "";
+         JI.moduleCodes.push(...iI)
+       }
+ ... (1 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L778-L794` → after: `L88-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L88-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/191.js#L88-L91) · [Before (L778-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/191.js#L778-L794)

```diff
-       let {
-         value: JD,
-         min: FD,
-         max: UD,
-         step: xD,
-         onChange: dD,
-         orientation: uD,
-         reverse: pD,
-         setIsChanging: zD,
-         tooltip: jD,
-         labels: hD,
-         handleLabel: rD,
-         format: LD,
-         onChangeStart: SD,
-         onChangeComplete: fD,
-         padStep: nD,
- ... (1 more removed lines; see GitHub link above)
+       const {
+         hooks: JI,
+         moduleCodes: iI,
+         reads: xI
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L796-L837` → after: `L93-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L93-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/191.js#L93-L101) · [Before (L796-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/191.js#L796-L837)

```diff
-       const ID = (0, kD.useRef)(null),
-         cD = (0, kD.useRef)(null);
-       (0, kD.useLayoutEffect)((() => {
-         var DD, JD, FD;
-         const kD = null !== (DD = null === (JD = ID.current) || void 0 === JD ? void 0 : JD.querySelector(".rangeslider")) && void 0 !== DD ? DD : null;
-         null === kD || void 0 === kD || kD.setAttribute("data-pad-slider", ""), null === kD || void 0 === kD || kD.setAttribute("data-pad-focusable", ""), null === kD || void 0 === kD || null === (FD = kD.querySelector(".rangeslider__handle")) || void 0 === FD || FD.setAttribute( … [truncated]
-       }), []), (0, kD.useLayoutEffect)((() => {
-         var DD, JD;
-         qD ? null === (DD = cD.current) || void 0 === DD || DD.setAttribute("aria-disabled", "true") : null === (JD = cD.current) || void 0 === JD || JD.removeAttribute("aria-disabled")
-       }), [qD]);
-       const CD = Math.max(BD(xD), BD(FD)),
-         ZD = DD => {
-           if (DD >= UD) return UD;
-           if (DD <= FD) return FD;
-           const JD = Number((Math.round((DD - FD) / xD) * xD + FD).toFixed(CD));
-           return Math.min(UD, Math.max(FD, JD))
- ... (26 more removed lines; see GitHub link above)
+       return Array.from(II.variantFlags, ((II, kI) => {
+         const eI = kI * mI,
+           hI = iI[rI + kI];
+         return {
+           key: yI(kI),
+           hooks: {
+             vertex: KI(JI[eI]),
+             surface: KI(JI[eI + 1]),
+             light: KI(JI[eI + 2])
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L839-L840` → after: `L103-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L103-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/191.js#L103-L117) · [Before (L839-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/191.js#L839-L840)

```diff
-           UD = () => {
-             FD || document.hasFocus() || kD()
+           moduleCode: iI[kI],
+           sceneDepth: 0 !== (II & EI),
+           sunShadow: 0 !== (II & wI),
+           airShadow: 0 !== (II & MI),
+           movesVertices: 0 !== (II & gI),
+           discards: 0 !== (II & uI),
+           sky: 0 !== (II & PI) ? pI.m : 0 !== (II & DI) ? pI.k : null,
+           noise: 0 !== (II & LI),
+           stars: 0 !== (II & XI),
+           texel: 0 !== (II & HI),
+           skyCells: 0 !== (II & qI),
+           skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(iI[kI]),
+           reads: {
+             vertex: nI(xI[2 * kI]),
+             fragment: nI(xI[2 * kI + 1])
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L842-L846` → after: `L119-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L119-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/191.js#L119-L121) · [Before (L842-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/191.js#L842-L846)

```diff
-           xD = DD => {
-             FD || DD.buttons !== 1 << [0, 2, 1][DD.button] || kD()
-           };
-         return JD.addEventListener("touchstart", sD, !0), JD.addEventListener("touchend", sD, !0), JD.addEventListener("touchcancel", sD, !0), window.addEventListener("blur", UD), document.addEventListener("mousedown", xD, !0), () => {
-           JD.removeEventListener("touchstart", sD, !0), JD.removeEventListener("touchend", sD, !0), JD.removeEventListener("touchcancel", sD, !0), window.removeEventListener("blur", UD), document.removeEventListener("mousedown", xD, !0), document.removeEventListener("mousemove",  … [truncated]
+           ...hI ? {
+             retryModuleCode: hI
+           } : {}
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L848-L994` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/191.js#L123) · [Before (L848-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/191.js#L848-L994)

```diff
-       }), []);
-       const iD = (0, kD.useRef)(!1);
-       return (0, tD.h)(cD, {
-         adjust: DD => {
-           if (qD) return;
-           const kD = null !== nD && void 0 !== nD ? nD : Math.max(xD, Math.round((UD - FD) / 20 / xD) * xD),
-             sD = ZD(JD + DD * kD * (pD ? -1 : 1));
-           sD !== JD && (null === SD || void 0 === SD || SD(), dD(sD), null === fD || void 0 === fD || fD())
-         },
-         setFraction: DD => {
-           if (qD) return;
-           const kD = ZD(FD + (pD ? 1 - DD : DD) * (UD - FD));
-           kD !== JD && (iD.current || (iD.current = !0, null === SD || void 0 === SD || SD()), dD(kD))
-         },
-         endDrag: () => {
-           iD.current && (iD.current = !1, null === fD || void 0 === fD || fD())
- ... (131 more removed lines; see GitHub link above)
+       }))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L997` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/191.js#L126) · [Before (L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/191.js#L997)

```diff
-   12172: (DD, JD, FD) => {
+   41975: (II, JI, iI) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L999-L1223` → after: `L128-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L128-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/191.js#L128-L143) · [Before (L999-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/191.js#L999-L1223)

```diff
-       d: () => oF,
-       b: () => vF
-     });
-     var kD = FD(66),
-       sD = FD(1902),
-       UD = FD(18),
-       xD = FD(1447),
-       dD = FD(1748),
-       uD = FD(9546),
-       pD = FD(12179),
-       zD = FD(1862),
-       jD = FD(1319),
-       tD = FD.n(jD),
-       eD = FD(1825),
-       yD = FD(1788),
-       hD = FD(12188),
- ... (209 more removed lines; see GitHub link above)
+       B: () => wI,
+       F: () => EI,
+       I: () => qI,
+       L: () => LI,
+       M: () => XI,
+       P: () => HI,
+       e: () => rI,
+       f: () => pI,
+       h: () => DI,
+       k: () => eI,
+       m: () => hI,
+       n: () => uI,
+       p: () => xI,
+       t: () => mI,
+       w: () => MI,
+       y: () => gI
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1225-L1537` → after: `L145-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L145-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/191.js#L145-L148) · [Before (L1225-L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/191.js#L1225-L1537)

```diff
- 
-     function vD(DD) {
-       let {
-         id: JD,
-         slot: FD,
-         icon: sD,
-         label: UD,
-         hidden: xD,
-         className: dD,
-         face: uD
-       } = DD;
-       const pD = (0, kD.useRef)(null);
-       return (0, kD.useLayoutEffect)((() => {
-         uD && pD.current && (0, oD.k)(pD.current, uD)
-       }), [uD]), (0, GD.jsxs)("div", {
-         className: tD()("TouchKeyHit", `TouchSlot${FD}`, dD, {
- ... (297 more removed lines; see GitHub link above)
+     const pI = 3,
+       rI = 0,
+       mI = 1,
+       EI = 2,
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1539-L1546` → after: `L150-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L150-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/191.js#L150-L156) · [Before (L1539-L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/191.js#L1539-L1546)

```diff
-         P: {
-           icon: "crosshairs",
-           labelKey: "touchKeys:scope"
-         },
-         X: {
-           icon: "feather-pointed",
-           labelKey: "touchKeys:fly"
-         }
+         uniform: 3,
+         sk: 4,
+         special: 5,
+         volume: 6,
+         sampler: 7,
+         entities: 8,
+         entityGrids: 9
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1548` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/191.js#L158) · [Before (L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/191.js#L1548)

```diff
-       sJ = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
+       wI = 10,
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L1550-L2011` → after: `L160-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L160-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/191.js#L160-L165) · [Before (L1550-L2011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/191.js#L1550-L2011)

```diff
-         0: "swords",
-         1: "hammer",
-         2: "cube",
-         3: "cubes",
-         5: "cookie"
-       };
- 
-     function xJ(DD) {
-       let {
-         presence: JD,
-         portraitPhone: FD,
-         hidden: kD,
-         actionButtons: sD,
-         joystickFixed: UD,
-         keysAbove: dD,
-         auraBar: uD,
- ... (446 more removed lines; see GitHub link above)
+         uniform: 11,
+         cube: 12,
+         sampler: 13,
+         lookup: 22,
+         lookupSampler: 23
+       },
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2013-L2016` → after: `L167-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/191.js#L167-L168) · [Before (L2013-L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/191.js#L2013-L2016)

```diff
-         hotbar: "TouchHotbar",
-         keysAbove: "TouchHotbarKeysAbove",
-         hasShop: "TouchHotbarHasShop",
-         hasBag: "TouchHotbarHasBag"
+         texture: 14,
+         sampler: 15
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2018-L2102` → after: `L170-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L170-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/191.js#L170-L176) · [Before (L2018-L2102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/191.js#L2018-L2102)

```diff
-       rJ = new Set([yJ, ...Object.values(hJ), ...Object.values(eJ.c)]),
-       GJ = new Set(rD.u.map(ND.C)),
-       BJ = new Set(ND.i),
-       LJ = 'style, link[rel="stylesheet"]';
- 
-     function SJ(DD, JD, FD, kD) {
-       const sD = new Map,
-         UD = new Set,
-         xD = new URL(DD.baseURI).origin,
-         dD = JD => {
-           var FD;
-           if ("LINK" !== JD.nodeName) return !0;
-           const kD = null === (FD = JD.getAttribute("href")) || void 0 === FD ? void 0 : FD.trim();
-           if (!kD) return !1;
-           try {
-             return new URL(kD, DD.baseURI).origin === xD
- ... (69 more removed lines; see GitHub link above)
+       xI = 256,
+       kI = "BloxdPackInputs",
+       eI = "bloxdPackInputs",
+       PI = [{
+         name: "seconds",
+         type: "f32",
+         offset: 0
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2104-L2110` → after: `L178-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L178-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/191.js#L178-L198) · [Before (L2104-L2110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/191.js#L2104-L2110)

```diff
-         vars: uD,
-         safe: uD,
-         classes: uD
-       }), uD.style.setProperty("--preview-joystick-shift-left", `${zD[3]}px`), uD.style.setProperty("--preview-joystick-shift-bottom", `${zD[2]}px`), uD.style.setProperty("--preview-joystick-scale", String(UD[2])), (0, tJ.d)(uD, JD, FD, kD);
-       for (const jD of nJ) uD.style.setProperty(jD, DD.documentElement.style.getPropertyValue(jD) || "0px");
-       for (const jD of qJ) uD.style.setProperty(jD, DD.documentElement.style.getPropertyValue(jD))
-     }
+         name: "lit",
+         type: "u32",
+         offset: 4
+       }, {
+         name: "renderOffset",
+         type: "vec3i",
+         offset: 16
+       }, {
+         name: "sunDirection",
+         type: "vec3f",
+         offset: 32
+       }, {
+         name: "eyePosition",
+         type: "vec3f",
+         offset: 48
+       }, {
+ ... (5 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2113-L2220` → after: `L201-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L201-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/191.js#L201-L210) · [Before (L2113-L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/191.js#L2113-L2220)

```diff
-       return (0, ND.U)(UD.e.get("notchSize"), window.innerWidth, window.innerHeight)
-     }
- 
-     function CJ(DD) {
-       return (0, ND.v)(cJ(), (0, ND.Z)(DD))
-     }
- 
-     function ZJ(DD, JD, FD) {
-       const kD = DD.documentElement.style,
-         sD = (0, ND.Q)(JD),
-         UD = kD.getPropertyValue(sD);
-       try {
-         return FD((DD => {
-           kD.setProperty(sD, String(DD))
-         }))
-       } finally {
- ... (92 more removed lines; see GitHub link above)
+       const II = PI.map((II => {
+           let {
+             name: JI,
+             type: iI
+           } = II;
+           return `    ${JI}: ${iI},\n`
+         })).join(""),
+         JI = `@group(${pI})`,
+         iI = uI;
+       return `struct ${kI} {\n${II}}\n${JI} @binding(${rI}) var<uniform> ${eI}: ${kI};\n${JI} @binding(${iI.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${JI} @binding(${iI.sampler}) var bloxdNoiseSampler: sampler;\n`
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2230-L2440` → after: `L214-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L214-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/191.js#L214-L217) · [Before (L2230-L2440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/191.js#L2230-L2440)

```diff
-       return HJ > 0
-     }
-     const gJ = DD => 0 === DD.dx && 0 === DD.dy,
-       vJ = .001,
-       PJ = DD => Math.abs(DD.dx) >= 5e-4 || Math.abs(DD.dy) >= 5e-4 ? DD : {
-         dx: DD.dx,
-         dy: DD.dy < 0 ? -.001 : vJ
-       };
- 
-     function lJ(DD) {
-       let {
-         preview: JD,
-         stageRef: FD,
-         ringRef: sD,
-         centreLineRef: UD,
-         snapCentre: xD,
- ... (195 more removed lines; see GitHub link above)
+       const II = new Uint8Array(xI * xI * 4);
+       for (let JI = 0; JI < II.length; JI++) {
+         let iI = JI ^ JI >>> 16;
+         iI = Math.imul(iI, 2146121005), iI ^= iI >>> 15, iI = Math.imul(iI, 2221713035), II[JI] = (iI ^ iI >>> 16) >>> 24
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2450` → after: `L223-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L223-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/191.js#L223-L226) · [Before (L2450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/191.js#L2450)

```diff
-       return Object.keys(DD).filter((DD => DD !== JD)).map((JD => DD[JD]))
+       const iI = new DataView(II, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, DI),
+         [pI, rI, mI, EI, gI, wI] = PI;
+       iI.setFloat32(pI.offset, JI.seconds, !0), iI.setUint32(rI.offset, JI.lit ? 1 : 0, !0);
+       for (let MI = 0; MI < 3; MI++) iI.setInt32(mI.offset + 4 * MI, JI.renderOffset[MI], !0), iI.setFloat32(EI.offset + 4 * MI, JI.sunDirection[MI], !0), iI.setFloat32(gI.offset + 4 * MI, JI.eyePosition[MI], !0), iI.setFloat32(wI.offset + 4 * MI, JI.shadowDirection[MI], !0)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2454` → after: `L230-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/191.js#L230-L231) · [Before (L2454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/191.js#L2454)

```diff
-       return DD.map((DD => {
+       const JI = new Uint32Array(Math.max(1, II.length));
+       return II.forEach(((II, iI) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2457` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/191.js#L234) · [Before (L2457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/191.js#L2457)

```diff
-           box: FD
+           rotation: rI
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L2459-L3483` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/191.js#L236-L237) · [Before (L2459-L3483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/191.js#L2459-L3483)

```diff
-         return `${JD}:${FD.left},${FD.top},${FD.right},${FD.bottom}`
-       })).join(";")
-     }
- 
-     function JF(DD) {
-       const JD = [],
-         FD = JD => (0, rD.H)(JD) && !DD.documentElement.classList.contains((0, ND.I)(JD));
-       for (const dD of DD.querySelectorAll(`[${hD.f}]`)) {
-         if (dD.matches(".TouchInventoryKey.Hidden")) continue;
-         const DD = FD(dD.getAttribute(hD.f)) ? dD.querySelector(".ScaleOnHover") : null,
-           kD = (null !== DD && void 0 !== DD ? DD : dD).getBoundingClientRect();
-         (kD.width > 0 || kD.height > 0) && JD.push({
-           id: dD.getAttribute(hD.f),
-           box: (0, ED.f)(kD)
-         })
-       }
- ... (1009 more removed lines; see GitHub link above)
+         JI[iI] = 65535 & pI | (3 & rI) << 16
+       })), JI
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L3486-L3803` → after: `L240-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L240-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/191.js#L240-L242) · [Before (L3486-L3803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/191.js#L3486-L3803)

```diff
-       cluster: "hudLayout:clusterNote",
-       inventory: "hudLayout:inventoryNote",
-       menu: "hudLayout:menuNote",
-       sprint: "hudLayout:sprintNote",
-       effects: "hudLayout:effectsNote",
-       zoom: "hudLayout:zoomNote",
-       drop: "hudLayout:dropNote"
-     };
- 
-     function oF() {
-       let {
-         legacyRow: DD = null
-       } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-       const {
-         t: JD
-       } = (0, xD.I)(), FD = (0, rD.fb)(), {
- ... (302 more removed lines; see GitHub link above)
+       off: 0,
+       strict: 1,
+       allow: 2
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L3806-L3911` → after: `L245-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L245-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/191.js#L245-L278) · [Before (L3806-L3911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/191.js#L3806-L3911)

```diff
-   11863: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => GD,
-       f: () => rD,
-       h: () => zD,
-       j: () => BD,
-       m: () => LD,
-       n: () => tD
-     });
-     var kD = FD(2192),
-       sD = FD(2484);
-     const UD = DD => DD >= 56320 && DD <= 57343,
-       xD = DD => DD >= 55296 && DD <= 56319,
-       dD = (DD, JD) => JD >= 2 && UD(DD.charCodeAt(JD - 1)) && xD(DD.charCodeAt(JD - 2)) ? JD - 2 : Math.max(0, JD - 1),
-       uD = (DD, JD) => {
-         let FD;
- ... (90 more removed lines; see GitHub link above)
+   56089: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       SHADER_PACK_BUILT_IN_PRESETS: () => rI.e,
+       SHADER_PACK_INPUTS_BINDING: () => EI.e,
+       SHADER_PACK_INPUTS_GROUP: () => EI.f,
+       SHADER_PACK_INPUTS_SIZE: () => EI.h,
+       SHADER_PACK_INPUTS_VAR: () => EI.k,
+       SHADER_PACK_MODES: () => EI.m,
+       SHADER_PACK_NOISE_BINDINGS: () => EI.n,
+       SHADER_PACK_NOISE_SIZE: () => EI.p,
+       SHADER_PACK_PROGRAMS: () => pI.d,
+       SHADER_PACK_SCENE_DEPTH_BINDING: () => EI.t,
+       SHADER_PACK_SKY_BINDINGS: () => EI.w,
+       SHADER_PACK_SUN_SHADOW_BINDINGS: () => EI.y,
+       SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => EI.B,
+       SHADER_PACK_TEXTURES_BINDING: () => EI.F,
+ ... (18 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/191.js` (Changed code · before: `L3913-L4113` → after: `L280-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ffR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-57c4e26f6f07e4891060bb0ea9431696bc7ec66354ddde3f0e111344489138ff) · [After (L280-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/191.js#L280-L284) · [Before (L3913-L4113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/191.js#L3913-L4113)

```diff
-     var kD = FD(66),
-       sD = FD(1855),
-       UD = FD(2705),
-       xD = FD(1825),
-       dD = FD(1845),
-       uD = FD(1349);
-     const pD = () => {
-         const DD = (0, xD.w)();
-         if ((0, kD.useEffect)((() => {
-             (0, xD.m)()
-           }), []), !DD) return null;
-         const {
-           ControllerCategory: JD
-         } = DD;
-         return (0, uD.jsx)(dD.e, {
-           children: (0, uD.jsx)(JD, {})
- ... (185 more removed lines; see GitHub link above)
+     var pI = iI(5819),
+       rI = iI(5817),
+       mI = iI(9882),
+       EI = iI(41975)
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/192.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/192.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07)

#### 1. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L4-L304` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/192.js#L4-L14) · [Before (L4-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/192.js#L4-L304)

```diff
-   12231: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => pD,
-       g: () => uD,
-       h: () => eD,
-       l: () => zD
-     });
-     var kD = FD(12192),
-       sD = FD(4261);
-     const UD = [{
-         id: "shop",
-         key: ".TouchInventoryKey.ShopKey",
-         x: "--touch-shop-onscreen-x",
-         y: "--touch-shop-onscreen-y",
-         on: "--touch-shop-onscreen-on"
-       }, {
- ... (285 more removed lines; see GitHub link above)
+   38480: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       compilePagePack: () => uI,
+       prefetchCompiler: () => wI,
+       reconcileHint: () => MI
+     });
+     var pI = iI(9864),
+       rI = iI(9895),
+       mI = iI(5858),
+       EI = iI(9885),
+       gI = iI(9891);
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L306-L499` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/192.js#L16-L17) · [Before (L306-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/192.js#L306-L499)

```diff
-     function cD(DD, JD, FD, kD) {
-       DD.classList.toggle(JD, null !== kD), null === kD ? DD.style.removeProperty(FD) : DD.style.setProperty(FD, `${kD}px`)
-     }
-   },
-   12212: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => zD,
-       d: () => jD
-     });
-     var kD = FD(12217),
-       sD = FD(4261),
-       UD = FD(12231);
-     const xD = new WeakMap,
-       dD = new WeakMap,
-       uD = new WeakMap,
-       pD = 1.9,
- ... (178 more removed lines; see GitHub link above)
+     function wI() {
+       (0, pI.loadPageShaderPackCompiler)()
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L501-L503` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/192.js#L19-L21) · [Before (L501-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/192.js#L501-L503)

```diff
- 
-     function LD(DD, JD) {
-       return null === JD ? null : Math.min(JD, Math.max(0, Math.floor(DD.rowTop - DD.height)))
+     async function MI() {
+       const II = await (0, pI.loadPageShaderPackCompiler)();
+       await (II ? (0, rI.reconcileStoredShaderPackHint)(II) : (0, rI.forgetShaderPackActiveHint)())
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L505-L506` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/192.js#L23) · [Before (L505-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/192.js#L505-L506)

```diff
- 
-     function SD(DD, JD, FD, kD) {
+     async function uI(II) {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L508-L688` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/192.js#L25) · [Before (L508-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/192.js#L508-L688)

```diff
-       const UD = JD.right - Math.max(DD.width, nD);
-       return fD(DD, JD, FD, kD, null !== (sD = DD.keyFaces) && void 0 !== sD ? sD : [], zD.f, (FD => ({
-         left: UD,
-         top: FD - Math.max(DD.height, nD),
-         right: JD.right,
-         bottom: FD
-       })))
-     }
- 
-     function fD(DD, JD, FD, kD, sD, UD, xD) {
-       return (0, zD.M)(FD, sD, (FD => xD(null === FD ? JD.besideBottom : DD.rowTop - FD)), (FD => {
-         var sD;
-         const xD = FD - UD;
-         return null !== (sD = kD({
-           ...JD,
-           besideBottom: xD,
- ... (165 more removed lines; see GitHub link above)
+       const iI = await (0, pI.loadPageShaderPackCompiler)();
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L690-L691` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/192.js#L27) · [Before (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/192.js#L690-L691)

```diff
-         x: 0,
-         y: 0
+         status: "none"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L693-L697` → after: `L29-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L29-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/192.js#L29-L35) · [Before (L693-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/192.js#L693-L697)

```diff
-       const pD = {
-         left: JD.left - uD,
-         top: JD.top - uD,
-         right: JD.right + uD,
-         bottom: JD.bottom + uD
+       const wI = await (0, gI.withCurrentPreset)(II, iI);
+       let MI = null;
+       const uI = () => MI ??= iI.mG((0, rI.storedShaderPackFiles)(wI), (0, mI.shaderPackTextures)()),
+         xI = await (0, EI.f)(wI, iI, uI),
+         kI = (0, rI.storedPackOutcome)(xI, iI);
+       if ("none" === kI.kind || void 0 !== (null === (JI = II.validation) || void 0 === JI ? void 0 : JI.failedInGame)) return {
+         status: "none"
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L699-L701` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/192.js#L37-L41) · [Before (L699-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/192.js#L699-L701)

```diff
-       if (!(0, kD.l)(DD, pD, 0)) return {
-         x: 0,
-         y: 0
+       const eI = uI();
+       if ("blocked" === kI.kind) return {
+         status: "blocked",
+         messageKey: kI.messageKey,
+         variants: 0 === eI.errors.length ? eI.variants : null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L703-L742` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/192.js#L43-L44) · [Before (L703-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/192.js#L703-L742)

```diff
-       const zD = [{
-           x: 0,
-           y: pD.top - DD.bottom
-         }, {
-           x: 0,
-           y: pD.bottom - DD.top
-         }, {
-           x: pD.left - DD.right,
-           y: 0
-         }, {
-           x: pD.right - DD.left,
-           y: 0
-         }].sort(((DD, JD) => Math.abs(DD.x) + Math.abs(DD.y) - (Math.abs(JD.x) + Math.abs(JD.y)))),
-         jD = JD => ({
-           left: DD.left + JD.x,
-           top: DD.top + JD.y,
- ... (24 more removed lines; see GitHub link above)
+       if (eI.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", eI.errors), {
+         status: "none"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L777-L828` → after: `L47-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L47-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/192.js#L47-L58) · [Before (L777-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/192.js#L777-L828)

```diff
-         classList: JD,
-         style: FD
-       } = DD, kD = JD.contains("Resting") || JD.contains("AutorunHome");
-       return [JD.contains("Resting"), kD, FD.display, FD.width, kD ? FD.transform : "" !== FD.transform].join("|")
-     }
- 
-     function rD(DD) {
-       var JD;
-       const FD = DD.documentElement.classList,
-         kD = DD.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
-         jD = null === kD || void 0 === kD ? void 0 : kD.closest(".BottomMiddleElements"),
-         tD = null !== jD && void 0 !== jD ? jD : DD.querySelector(".BottomMiddleElements"),
-         hD = DD.defaultView,
-         rD = (0, UD.l)(DD.documentElement, "shop"),
-         GD = (0, sD.B)(FD) && !rD;
-       if (!kD || !jD || !hD || !FD.contains("TouchHotbar") || rD || !GD && (!FD.contains("TouchHotbarKeysAbove") || !0 !== (null === (JD = hD.matchMedia) || void 0 === JD ? void 0 : JD.call(hD, xD.c).matches)) || "hidden" === getComputedStyle(kD).visibility) return void(tD && eD( … [truncated]
- ... (36 more removed lines; see GitHub link above)
+         name: PI,
+         keepCircleShadows: DI
+       } = xI.manifest, LI = (0, gI.shippedPresetOf)(xI);
+       return {
+         status: "active",
+         pack: {
+           name: PI,
+           variants: eI.variants,
+           keepCircleShadows: !0 === DI,
+           ...LI && {
+             preset: LI,
+             presetCopy: xI
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L842-L889` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/192.js#L61) · [Before (L842-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/192.js#L842-L889)

```diff
-         const jD = parseFloat(FD.style.width);
-         if (!(jD > 0)) return null;
-         const tD = uD.left + .15 * JD.innerWidth,
-           eD = uD.top + .5 * JD.innerHeight;
-         return {
-           left: tD,
-           top: eD,
-           right: tD + jD,
-           bottom: eD + jD
-         }
-       }(DD, hD);
-       if ("hold" === BD) return;
-       eD(jD, {
-         x: 0,
-         y: 0
-       });
- ... (32 more removed lines; see GitHub link above)
+       }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L892` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/192.js#L64) · [Before (L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/192.js#L892)

```diff
-   12225: (DD, JD, FD) => {
+   9885: (II, JI, iI) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L898-L904` → after: `L70-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L70-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/192.js#L70-L76) · [Before (L898-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/192.js#L898-L904)

```diff
-     var kD = FD(66),
-       sD = FD(22),
-       UD = FD(12192),
-       xD = FD(4261),
-       dD = FD(12208),
-       uD = FD(12201),
-       pD = FD(6152);
+     var pI = iI(5809),
+       rI = iI(9891),
+       mI = iI(9895),
+       EI = iI(5858),
+       gI = iI(828);
+     const wI = 100,
+       MI = ["Not implemented as constant expression", "invalid `switch` case selector value"];
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L907-L930` → after: `L79-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L79-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/192.js#L79-L89) · [Before (L907-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/192.js#L907-L930)

```diff
-       const JD = DD.getBoundingClientRect();
-       return JD.width > 0 && JD.height > 0 ? (0, UD.f)(JD) : null
-     }
- 
-     function jD(DD) {
-       if (DD.classList.contains("TouchInventoryKey") && DD.classList.contains("Hidden")) return null;
-       const JD = DD.ownerDocument.documentElement.classList,
-         FD = DD.classList.contains("ShopKey") ? "HudHide-shop" : DD.classList.contains("BagKey") ? "HudHide-bag" : null;
-       return null !== FD && (JD.contains(FD) || JD.contains("HudHide-inventory")) ? null : zD(DD)
-     }
- 
-     function tD(DD) {
-       const JD = zD(DD),
-         FD = DD.firstElementChild;
-       if (null === JD) return null;
-       const {
- ... (8 more removed lines; see GitHub link above)
+       var JI;
+       const iI = null !== (JI = II.warnings) && void 0 !== JI ? JI : [],
+         pI = II.errors.length > 0 && 0 === II.moreErrors && II.errors.every((II => null !== II.file && MI.some((JI => II.message.includes(JI))) && iI.some((JI => JI.file === II.file && JI.line === II.line))));
+       return pI ? {
+         forWarnings: pI,
+         errors: iI,
+         warnings: []
+       } : {
+         forWarnings: pI,
+         errors: II.errors,
+         warnings: iI
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L935-L940` → after: `L93-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L93-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/192.js#L93-L109) · [Before (L935-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/192.js#L935-L940)

```diff
-     function yD(DD, JD) {
-       const FD = JD.map((JD => {
-         const FD = DD.ownerDocument.createElement("div");
-         return FD.className = `TouchSlotProbe TouchSlot${JD}`, {
-           slot: JD,
-           probe: FD
+     function xI(II, JI, iI) {
+       let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, gI.y)();
+       return kI(II, II.mG(JI, (0, EI.shaderPackTextures)()), iI, pI)
+     }
+     async function kI(II, JI, iI, rI) {
+       if (JI.errors.length > 0) return PI(II, JI.errors, JI);
+       const mI = await
+       function(II) {
+         return (0, gI.b)(II, "validate the shader pack")
+       }(rI);
+       if (!mI) return null;
+       if (void 0 !== iI && (0, pI.n)(iI)) return PI(II, [], JI);
+       const EI = await async function(II) {
+         try {
+           return await II.requestDevice()
+         } catch (JI) {
+ ... (1 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L950-L985` → after: `L118-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L118-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/192.js#L118-L139) · [Before (L950-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/192.js#L950-L985)

```diff
-         const kD = FD.map((DD => {
-           let {
-             slot: JD,
-             probe: FD
-           } = DD;
-           return {
-             slot: JD,
-             face: zD(FD)
-           }
-         }));
-         if (kD.every((DD => {
-             let {
-               face: JD
-             } = DD;
-             return null === JD
-           }))) return null;
- ... (20 more removed lines; see GitHub link above)
+         const iI = await Promise.all(JI.validationModules.map((JI => async function(II, JI, iI) {
+           JI.pushErrorScope("validation");
+           const pI = JI.createShaderModule({
+               code: iI.code
+             }),
+             rI = JI.popErrorScope(),
+             {
+               messages: mI
+             } = await pI.getCompilationInfo(),
+             EI = mI.filter((II => "error" === II.type)).map((JI => II.mapValidationMessage(iI, JI))),
+             gI = await rI;
+           gI && 0 === EI.length && EI.push({
+             file: null,
+             line: 0,
+             message: gI.message,
+             variants: [iI.key]
+ ... (6 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L987-L1139` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/192.js#L141) · [Before (L987-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/192.js#L987-L1139)

```diff
-         for (const {
-             probe: DD
-           }
-           of FD) DD.remove()
-       }
-     }
- 
-     function hD(DD, JD) {
-       const [FD, UD] = (0, kD.useState)((() => (0, dD.j)(DD)));
-       return (0, kD.useLayoutEffect)((() => {
-         var FD;
-         const kD = JD.current;
-         if (!kD) return;
-         const uD = (0, dD.j)(DD),
-           zD = () => {
-             const DD = yD(kD, uD);
- ... (137 more removed lines; see GitHub link above)
+         EI.destroy()
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L1142-L1223` → after: `L144-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L144-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/192.js#L144-L155) · [Before (L1142-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/192.js#L1142-L1223)

```diff
- 
-     function hD(DD, JD, FD) {
-       return eD(DD, {
-         left: 0,
-         top: 0,
-         right: JD,
-         bottom: FD
-       }, 0)
-     }
- 
-     function rD(DD, JD) {
-       let {
-         avoid: FD = null,
-         bounds: kD = null
-       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, sD = 0, UD = 1 / 0;
-       return DD.forEach(((DD, xD) => {
- ... (66 more removed lines; see GitHub link above)
+     async function eI(II, JI) {
+       var iI, pI;
+       let wI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => JI.mG((0, mI.storedShaderPackFiles)(II), (0, EI.shaderPackTextures)());
+       if (!(0, mI.shaderPackNeedsCheck)(II, JI) || (0, mI.isOtherApiVersion)(II) || null !== (iI = II.validation) && void 0 !== iI && iI.failedInGame) return II;
+       const MI = await kI(JI, wI(), (0, rI.shippedPresetOf)(II), (0, gI.y)());
+       if (!MI) return II;
+       const uI = !1 === (null === (pI = II.validation) || void 0 === pI ? void 0 : pI.ok) && !II.validation.fromRecheck,
+         xI = {
+           ...II,
+           validation: uI ? MI : {
+             ...MI,
+             fromRecheck: !0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L1226-L1292` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/192.js#L158) · [Before (L1226-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/192.js#L1226-L1292)

```diff
-         return DD.flatMap((DD => {
-           const xD = JD[DD];
-           if ("inventory" !== DD || !xD || xD.right - xD.left <= FD.right - FD.left && xD.bottom - xD.top <= FD.bottom - FD.top) return [DD];
-           const [dD, uD] = [UD("shop"), UD("bag")];
-           return dD && uD && !(0, kD.l)(dD, uD, 0) ? ["shop", "bag"].filter(sD) : [DD]
-         }))
-       },
-       yD = new Map([
-         ["cluster", dD],
-         ["inventory", uD]
-       ]),
-       hD = ["cluster"],
-       rD = [...hD, ...sD.u.filter((DD => !hD.includes(DD) && !UD[DD]))],
-       GD = DD => [DD, ...xD(DD).flatMap(GD)],
-       BD = rD.flatMap(GD).map((DD => ({
-         id: DD,
- ... (51 more removed lines; see GitHub link above)
+       return await (0, mI.replaceShaderPack)(II, xI, JI) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), xI
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L1434-L1737` → after: `L162-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L162-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/192.js#L162-L168) · [Before (L1434-L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/192.js#L1434-L1737)

```diff
-       const sD = (0, kD.useRef)(FD);
-       sD.current = FD, (0, kD.useEffect)((() => {
-         const FD = DD.current;
-         if (!JD || null === FD) return;
-         let kD = null;
-         const UD = DD => {
-             kD = null;
-             const JD = DD.touches[0];
-             1 !== DD.touches.length || !(DD.target instanceof Element) || JD.clientX < pD || JD.clientX > window.innerWidth - pD || null !== DD.target.closest(zD) || (kD = {
-               x: JD.clientX,
-               y: JD.clientY,
-               time: DD.timeStamp,
-               target: DD.target
-             })
-           },
-           jD = DD => {
- ... (288 more removed lines; see GitHub link above)
+       return {
+         headerVersion: (0, mI.pageShaderPackValidationVersion)(II),
+         ok: 0 === JI.length,
+         errors: JI.slice(0, wI),
+         moreErrors: Math.max(0, JI.length - wI),
+         offInStrict: iI.offInStrict,
+         warnings: iI.warnings
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/193.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/193.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081)

#### 1. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/193.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/193.js#L2)

```diff
- export const ids = [193, 293];
+ export const ids = [193];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L4` → after: `L4-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L4-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/193.js#L4-L86) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/193.js#L4)

```diff
-   41665: (DD, JD, FD) => {
+   44116: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => kI,
+       installListedShaderPack: () => xI
+     });
+     var pI = iI(7943),
+       rI = iI(5841),
+       mI = iI(1574),
+       EI = iI(9864),
+       gI = iI(5837),
+       wI = iI(5828),
+       MI = iI(9895),
+       uI = iI(9885);
+     async function xI(II) {
+       const JI = await (0, EI.loadPageShaderPackCompiler)();
+       if (null === JI) return {
+ ... (67 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L7-L8` → after: `L89-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/193.js#L89-L90) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/193.js#L7-L8)

```diff
-       i: () => eD,
-       l: () => hD
+       f: () => eI,
+       i: () => xI
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L10-L40` → after: `L92-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L92-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/193.js#L92-L98) · [Before (L10-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/193.js#L10-L40)

```diff
-     var kD = FD(1319),
-       sD = FD.n(kD),
-       UD = FD(4316),
-       xD = FD(12639),
-       dD = FD(41676),
-       uD = FD(1447),
-       pD = FD(12636),
-       zD = FD(41669),
-       jD = FD(1349);
- 
-     function tD(DD) {
-       let {
-         achievementKey: JD,
-         unlockedAt: FD
-       } = DD;
-       const {
- ... (15 more removed lines; see GitHub link above)
+     var pI = iI(5809),
+       rI = iI(9891),
+       mI = iI(9895),
+       EI = iI(5858),
+       gI = iI(828);
+     const wI = 100,
+       MI = ["Not implemented as constant expression", "invalid `switch` case selector value"];
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L44-L443` → after: `L102-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L102-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/193.js#L102-L111) · [Before (L44-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/193.js#L44-L443)

```diff
-       let {
-         unlock: FD,
-         onPick: kD
-       } = DD;
-       const {
-         t: sD
-       } = (0, uD.I)(), UD = null === FD.achKey ? null : xD.f.getDefinition(FD.achKey);
-       if (null !== FD.achKey && !UD) return null;
-       const dD = null !== FD.achKey ? (0, jD.jsx)(tD, {
-         achievementKey: FD.achKey,
-         unlockedAt: FD.achUnlockedAt
-       }) : (0, jD.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: sD("achievements:secretTitle"),
-         children: (0, jD.jsx)(yD, {
-           scope: FD.achScope
- ... (384 more removed lines; see GitHub link above)
+       const iI = null !== (JI = II.warnings) && void 0 !== JI ? JI : [],
+         pI = II.errors.length > 0 && 0 === II.moreErrors && II.errors.every((II => null !== II.file && MI.some((JI => II.message.includes(JI))) && iI.some((JI => JI.file === II.file && JI.line === II.line))));
+       return pI ? {
+         forWarnings: pI,
+         errors: iI,
+         warnings: []
+       } : {
+         forWarnings: pI,
+         errors: II.errors,
+         warnings: iI
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L447-L448` → after: `L115-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L115-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/193.js#L115-L117) · [Before (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/193.js#L447-L448)

```diff
-     function pD(DD) {
-       return DD.achSets.filter((DD => DD.achScope !== sD.W && DD.achUnlocked > 0)).sort(((DD, JD) => JD.achUnlocked - DD.achUnlocked || JD.achUnlocked / JD.achTotal - DD.achUnlocked / DD.achTotal))
+     function xI(II, JI, iI) {
+       let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, gI.y)();
+       return kI(II, II.mG(JI, (0, EI.shaderPackTextures)()), iI, pI)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L450-L453` → after: `L119-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L119-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/193.js#L119-L180) · [Before (L450-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/193.js#L450-L453)

```diff
-     const zD = 4;
- 
-     function jD(DD) {
-       return DD > zD + 1 ? zD : DD
+     async function kI(II, JI, iI, rI) {
+       if (JI.errors.length > 0) return PI(II, JI.errors, JI);
+       const mI = await
+       function(II) {
+         return (0, gI.b)(II, "validate the shader pack")
+       }(rI);
+       if (!mI) return null;
+       if (void 0 !== iI && (0, pI.n)(iI)) return PI(II, [], JI);
+       const EI = await async function(II) {
+         try {
+           return await II.requestDevice()
+         } catch (JI) {
+           return console.error("Couldn't get a WebGPU device to validate the shader pack.", JI), null
+         }
+       }(mI);
+       if (!EI) return null;
+ ... (46 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L456-L457` → after: `L183-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L183-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/193.js#L183-L191) · [Before (L456-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/193.js#L456-L457)

```diff
-     function tD(DD) {
-       return DD.achRecent.filter((JD => null === JD.achKey || !DD.achShowcase.includes(JD.achKey)))
+     function PI(II, JI, iI) {
+       return {
+         headerVersion: (0, mI.pageShaderPackValidationVersion)(II),
+         ok: 0 === JI.length,
+         errors: JI.slice(0, wI),
+         moreErrors: Math.max(0, JI.length - wI),
+         offInStrict: iI.offInStrict,
+         warnings: iI.warnings
+       }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L459-L785` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/193.js#L193) · [Before (L459-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/193.js#L459-L785)

```diff
-   },
-   38277: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => GD
-     });
-     var kD = FD(1319),
-       sD = FD.n(kD),
-       UD = FD(66),
-       xD = FD(84),
-       dD = FD(38283),
-       uD = FD(38268),
-       pD = FD(9577),
-       zD = FD(5051),
-       jD = FD(4850),
-       tD = FD(1377),
-       eD = FD(38292),
- ... (311 more removed lines; see GitHub link above)
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/194.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/194.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67)

#### 1. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L4-L6` → after: `L4-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/194.js#L4-L23) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/194.js#L4-L6)

```diff
-   9586: (DD, JD, FD) => {
-     FD.d(JD, {
-       encodeBinaryMessageWithMetricsCookies: () => sD
+   9895: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       forgetOwnShaderPack: () => ZI,
+       forgetShaderPackActiveHint: () => jI,
+       isOtherApiVersion: () => VI,
+       isShaderPackActive: () => NI,
+       loadOwnShaderPack: () => hI,
+       pageShaderPackValidationVersion: () => bI,
+       reconcileStoredShaderPackHint: () => GI,
+       removeShaderPack: () => CI,
+       removeShaderPackIf: () => FI,
+       replaceShaderPack: () => yI,
+       restoreOwnShaderPack: () => qI,
+       saveShaderPack: () => XI,
+       saveShaderPackIfNone: () => KI,
+       shaderPackNeedsCheck: () => WI,
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L8` → after: `L25-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L25-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/194.js#L25-L45) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/194.js#L8)

```diff
-     var kD = FD(3368);
+     var pI = iI(5841),
+       rI = iI(5837),
+       mI = iI(32),
+       EI = iI(5809),
+       gI = iI(1118),
+       wI = iI(5853),
+       MI = iI(5850),
+       uI = iI(5858);
+     const xI = "shaderPackOwn";
+     let kI = null;
+ 
+     function eI(II, JI, iI) {
+       return {
+         manifest: II.manifest,
+         files: (0, pI.t)(II.files),
+         validation: JI,
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L11` → after: `L48-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L48-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/194.js#L48-L182) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/194.js#L11)

```diff
-       return kD.h.toBuffer(DD)
+       return Object.keys(II.files).map((JI => ({
+         path: JI,
+         source: II.files[JI]
+       })))
+     }
+     let DI = Promise.resolve();
+ 
+     function LI(II) {
+       const JI = DI.then(II);
+       return DI = JI.catch((() => {})), JI
+     }
+ 
+     function XI(II, JI) {
+       return LI((async () => {
+         const iI = await cI(II, JI);
+         return iI && void 0 === II.preset && await mI.d.removeItem(xI), iI
+ ... (119 more added lines; see GitHub link above)
```
