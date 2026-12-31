# Changed — Bundle Modifications Report (Part 011 / 100)

- **Updated at**: `2027-01-01T01:01 JST`
- **Part**: `11 / 100` (**223** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 010](part-010.md) · [Part 012 →](part-012.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/120.js` (1snwdh.321deb68 → emduab.0f45d2ca · continued)

- **File**: `bundles/bloxd.io/chunks/js/120.js` (1902 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72)

#### 1516. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25681-L25706` → after: `L26201-L26218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26201-L26218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26201-L26218) · [Before (L25681-L25706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L25681-L25706)

```diff
-                     function gx(DD, ED, aD, cD) {
-                       const {
-                         checkedNumbers: mD,
-                         t: kD
-                       } = cD;
-                       return null === mD ? px(DD, aD, cD) : function(DD, ED) {
-                         let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
-                         const cD = [];
-                         let mD = 0;
-                         for (const kD of QF(DD, ED, aD)) kD.isChecked || (kD.index > mD && cD.push({
-                           text: DD.slice(mD, kD.index),
-                           isUnchecked: !1
-                         }), cD.push({
-                           text: kD.raw,
-                           isUnchecked: !0
-                         }), mD = kD.index + kD.raw.length);
- ... (10 more removed lines; see GitHub link above)
+                       function my(UU, pU, aU, EU) {
+                         const cU = iy((null === aU || -1 === pU ? UU.parts : oy(UU.parts, pU, aU)).map((UU => {
+                           var pU;
+                           const aU = "code" in UU ? null === (pU = EU.constants.find((pU => {
+                             let {
+                               name: aU,
+                               declaredWith: EU
+                             } = pU;
+                             return aU === UU.code && ("const" === EU || /^[A-Z][A-Z0-9_]*$/.test(aU))
+                           }))) || void 0 === pU ? void 0 : pU.value : void 0;
+                           return void 0 !== aU && /^\d+(?:\.\d+)?$/.test(aU) ? {
+                             literal: aU
+                           } : UU
+                         })));
+                         if (be(cU) && /\p{L}{2}/u.test(cU)) return `"${Yy(cU)}"`;
+                         const XU = UU.line.slice(UU.start, UU.end);
+ ... (2 more added lines; see GitHub link above)
```

#### 1517. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25708-L25710` → after: `L26220-L26228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26220-L26228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26220-L26228) · [Before (L25708-L25710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L25708-L25710)

```diff
-                     function Zx(DD, ED) {
-                       return null === DD.suggestion ? ED("Not a Bloxd item") : `${ED("Not a Bloxd item")}: ${ED("Bloxd writes it")} "${DD.suggestion}"`
-                     }
+                       function wy(UU, pU, aU) {
+                         var EU;
+                         const cU = (null !== (EU = UU.messages) && void 0 !== EU ? EU : []).filter((UU => pU.isMessage(UU) && (null === aU || Ny(UU.where).includes(aU)))),
+                           XU = 1 === cU.length ? yy(cU[0]) : null;
+                         return null === XU ? null : {
+                           message: cU[0],
+                           read: XU
+                         }
+                       }
```

#### 1518. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25712-L25726` → after: `L26230-L26241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26230-L26241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26230-L26241) · [Before (L25712-L25726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L25712-L25726)

```diff
-                     function Ox(DD, ED, aD, cD) {
-                       const {
-                         itemNames: mD,
-                         t: kD
-                       } = aD, TD = null === mD ? [] : ew(DD, mD.bloxd, mD.game, "code");
-                       if (0 === TD.length) return px(DD, ED, aD, cD);
-                       const vD = [];
-                       let nD = 0;
-                       for (const sD of TD) vD.push(...px(DD.slice(nD, sD.start), `${ED}-${nD}`, aD, cD)), vD.push((0, QD.jsx)("span", {
-                         className: "StudioAiUnknownItem",
-                         title: Zx(sD, kD),
-                         children: DD.slice(sD.start, sD.end)
-                       }, `${ED}-item-${sD.start}`)), nD = sD.end;
-                       return vD.push(...px(DD.slice(nD), `${ED}-${nD}`, aD, cD)), vD
-                     }
+                       function Oy(UU) {
+                         var pU;
+                         return new Set([...UU.callbacks, ...null !== (pU = UU.functions) && void 0 !== pU ? pU : []].map((UU => {
+                           let {
+                             name: pU
+                           } = UU;
+                           return pU
+                         })))
+                       }
+                       const Uk = /^(?:add|send|show|display|put|broadcast|create)\s+(?:players\s+)?(?:a|an|one)\s+((?:[\w-]+\s+){0,3}?)(?:message|tip|hint|warning|reminder)\s+/i,
+                         pk = /^(?:right\s+)?(?:in|inside|from)\s+(?:the\s+|your\s+)?(?:existing\s+)?`?([A-Za-z_$][\w$]*(?:\s*>\s*[A-Za-z_$][\w$]*)?)`?(?:\s*\([^)]*\))?(?:\s+(?:callback|function|handler|loop|logic|code))?(?!\w)\s*/i,
+                         ak = /\b(?:after\s+\d+\s+(?:seconds?|minutes?)|(?:seconds?|minutes?)\s+(?:after|before|later)|later|if\s+(?:they|the\s+player|players)\s+(?:hasn't|haven't|has\s+not|have\s+not|didn't|don't)|every\s+\d)/i;
```

#### 1519. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25728-L25735` → after: `L26243-L26273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26243-L26273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26243-L26273) · [Before (L25728-L25735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L25728-L25735)

```diff
-                     function dx(DD, ED, aD, cD, mD, kD) {
-                       const TD = [];
-                       let vD = 0;
-                       for (const {
-                           start: nD,
-                           end: sD,
-                           className: ID,
-                           title: uD
+                       function Ek(UU, pU) {
+                         var aU;
+                         const EU = FQ(UU),
+                           cU = null === EU || "" !== EU.joinStep ? null : Uk.exec(EU.text);
+                         if (null === EU || null === cU || VQ.test(null !== (aU = cU[1]) && void 0 !== aU ? aU : "") || ak.test(EU.text)) return null;
+                         const XU = Oy(pU);
+                         let dU = EU.text.slice(cU[0].length),
+                           HU = null,
+                           sU = null;
+                         for (let bU = 0; bU < 3; bU++) {
+                           const UU = pk.exec(dU),
+                             pU = null === UU ? [] : Ny(UU[1]),
+                             aU = pU.every((UU => XU.has(UU)));
+                           if (null !== UU && null === sU && aU) {
+                             sU = pU[pU.length - 1], dU = dU.slice(UU[0].length).replace(/^,\s*/, "");
+                             continue
+ ... (15 more added lines; see GitHub link above)
```

#### 1520. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25737-L25744` → after: `L26275-L26285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26275-L26285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26275-L26285) · [Before (L25737-L25744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L25737-L25744)

```diff
-                         of kD) {
-                         const kD = Math.max(nD - aD, vD),
-                           yD = Math.min(sD - aD, DD.length);
-                         yD <= kD || (kD > vD && TD.push(...gx(DD.slice(vD, kD), ED + DD.slice(0, vD), `${cD}-${vD}`, mD)), TD.push((0, QD.jsx)("span", {
-                           className: ID,
-                           title: uD,
-                           children: DD.slice(kD, yD)
-                         }, `${cD}-marked-${kD}`)), vD = yD)
+                         const hU = null === HU ? null : qQ(dU),
+                           DU = null === HU ? null : wy(pU, HU.moment, sU);
+                         if (null === HU || null === hU || null === DU || /\bapi\.\w|\b(?:sendMessage|broadcastMessage|sendFlyingMiddleMessage)\b/.test(hU.after)) return null;
+                         const {
+                           moment: vU,
+                           number: AU
+                         } = HU, nU = null === vU.numberWord ? -1 : ky(DU.read.parts, vU.numberWord), MU = my(DU.read, nU, AU, pU);
+                         if (null === MU) return null;
+                         const KU = null === AU ? "" : `at ${vU.numberWord} ${AU} `,
+                           VU = `hange your ${vU.noun} message (${MU}) so ${KU}it also ${hU.verb} ${hU.after}`;
+                         return `${EU.head}${/^[A-Z]/.test(EU.text)?"C":"c"}${VU}`
```

#### 1521. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25746-L25747` → after: `L26287-L26296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26287-L26296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26287-L26296) · [Before (L25746-L25747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L25746-L25747)

```diff
-                       return 0 === vD ? gx(DD, ED, cD, mD) : (vD < DD.length && TD.push(...gx(DD.slice(vD), ED + DD.slice(0, vD), `${cD}-${vD}`, mD)), TD)
-                     }
+                       const ck = {
+                           sendMessage: 1,
+                           broadcastMessage: 0,
+                           sendFlyingMiddleMessage: 1
+                         },
+                         Xk = /^(\s*)(?:if\s*\(([^()]*(?:\([^()]*\)[^()]*)*)\)\s*)?api\.(\w+)\s*\(/,
+                         dk = /^\s*api\.\w+\s*\([^{};]*\)\s*;?\s*$/,
+                         Hk = /\b(?:add|adds|adding|send|sends|sending|show|shows|showing|put|display|use|uses|using|tell|tells)\b[^.!?]*\b(?:message|text|tip|hint|warning|chat)\b/i,
+                         sk = /\b(?:place|put|paste|add)\s+(?:this|the)\s+(?:code|line)\b|\bchange\s+the\s+(?:message\s+)?text\s+to\b/i,
+                         hk = /\b(?:check it worked|how to check|target)\b/i;
```

#### 1522. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25749-L25762` → after: `L26298-L26322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26298-L26322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26298-L26322) · [Before (L25749-L25762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L25749-L25762)

```diff
-                     function Di(DD) {
-                       let {
-                         note: ED,
-                         t: aD
-                       } = DD;
-                       const cD = ED.note.split("`");
-                       return (0, QD.jsxs)("span", {
-                         className: "StudioAiConstantNote",
-                         title: `${aD("What your code says")}: ${ED.hint}`,
-                         children: ["(", 1 === cD.length ? aD(ED.note) : cD.map(((DD, ED) => ED % 2 === 1 ? (0, QD.jsx)("code", {
-                           children: DD
-                         }, ED) : DD)), ")"]
-                       })
-                     }
+                       function Dk(UU) {
+                         var pU, aU;
+                         const EU = UU.filter((UU => {
+                             const pU = Xk.exec(UU);
+                             return null !== pU && Object.hasOwn(ck, pU[3])
+                           })),
+                           cU = 1 === EU.length ? EU[0] : null,
+                           XU = null === cU ? null : Xk.exec(cU),
+                           dU = null === XU ? null : (0, CR.z)(cU, XU[0].length),
+                           HU = null === XU ? -1 : ty(cU, XU[0].length);
+                         if (null === XU || null === dU || -1 === HU || !/^\s*;?\s*(?:\/\/.*)?$/.test(cU.slice(HU + 1))) return null;
+                         const sU = UU.filter((UU => UU !== cU)),
+                           hU = (0, CR.g)(dU[ck[XU[3]]], new Map),
+                           DU = sU.every((UU => dk.test(UU)));
+                         return null === hU || "" === hU.trim() || hU.includes("\\") || !DU || void 0 !== XU[2] && sU.length > 0 ? null : {
+                           line: cU,
+ ... (9 more added lines; see GitHub link above)
```

#### 1523. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25764-L25774` → after: `L26324-L26328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26324-L26328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26324-L26328) · [Before (L25764-L25774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L25764-L25774)

```diff
-                     function Ei(DD) {
-                       let {
-                         note: ED,
-                         t: aD
-                       } = DD;
-                       return (0, QD.jsxs)("span", {
-                         className: "StudioAiBumpNote",
-                         title: `${aD("Worked out by Studio from your code")}:\n${ED.hint}`,
-                         children: ["(", ED.text, ")"]
-                       })
-                     }
+                       function vk(UU, pU, aU, EU) {
+                         var cU;
+                         const XU = null === (cU = /^\s*api\.(\w+)\s*\(/.exec(pU.line)) || void 0 === cU ? void 0 : cU[1];
+                         return void 0 === XU || "broadcastMessage" === XU === (null === UU.player) && (null === UU.player || (0, CR.w)(UU.player, pU.line, aU, EU))
+                       }
```

#### 1524. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25776-L25796` → after: `L26330-L26357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26330-L26357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26330-L26357) · [Before (L25776-L25796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L25776-L25796)

```diff
-                     function ai(DD, ED, aD) {
-                       const cD = [],
-                         mD = function(DD, ED) {
-                           const {
-                             t: aD,
-                             itemNames: cD
-                           } = ED, mD = sw(DD, ED.goodStages).map((DD => ({
-                             ...DD,
-                             className: "StudioAiOverstatement",
-                             title: aD("Studio's numbers say otherwise")
-                           }))), kD = null === cD ? [] : ew(DD, cD.bloxd, cD.game).map((DD => ({
-                             start: DD.start,
-                             end: DD.end,
-                             className: "StudioAiUnknownItem",
-                             title: Zx(DD, aD)
-                           }))), TD = [];
- ... (5 more removed lines; see GitHub link above)
+                       function Ak(UU, pU) {
+                         var aU, EU, cU, XU;
+                         const dU = cr(UU),
+                           HU = null === dU ? -1 : UU.findIndex(((UU, pU) => pU > dU.start && pU < dU.end && ED.test(UU))),
+                           sU = -1 === HU ? -1 : UU.findIndex(((UU, pU) => pU > HU && pU < dU.end && /^\s*```\s*$/.test(UU))),
+                           hU = -1 === sU ? -1 : UU.findIndex(((UU, pU) => pU > sU && pU < dU.end && gC.test(UU)));
+                         if (null === dU || -1 === hU) return null;
+                         const DU = gC.exec(UU[hU])[2].replace(/[`*]/g, ""),
+                           vU = Oy(pU),
+                           AU = [...DU.matchAll(/[A-Za-z_$][\w$]*/g)].flatMap((UU => {
+                             let [pU] = UU;
+                             return vU.has(pU) ? [pU] : []
+                           })),
+                           nU = UU.slice(HU + 1, sU).filter((UU => "" !== UU.trim() && !/^\s*\/\//.test(UU))),
+                           MU = Dk(nU);
+                         if (0 === AU.length || null === MU || /\b(?:replace|instead)\b/i.test(DU)) return null;
+ ... (12 more added lines; see GitHub link above)
```

#### 1525. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25798-L25801` → after: `L26359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26359) · [Before (L25798-L25801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L25798-L25801)

```diff
-                               constant: ED,
-                               from: aD,
-                               to: cD,
-                               end: mD
+                               moment: pU
```

#### 1526. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25803-L25819` → after: `L26361-L26423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26361-L26423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26361-L26423) · [Before (L25803-L25819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L25803-L25819)

```diff
-                             return fs(ED, aD, cD, mD)
-                           }))
-                         }(DD, aD.constantDirections);
-                       let TD = 0;
-                       const vD = DD => {
-                           for (; TD < kD.length && kD[TD].end <= DD; TD++) cD.push(" ", (0, QD.jsx)(Di, {
-                             note: kD[TD],
-                             t: aD.t
-                           }, `${ED}-note-${TD}`))
-                         },
-                         nD = (nD, sD) => {
-                           let ID = nD;
-                           for (; ID < sD;) {
-                             var uD, yD;
-                             const nD = Math.min(sD, Math.max(ID, null !== (uD = null === (yD = kD[TD]) || void 0 === yD ? void 0 : yD.end) && void 0 !== uD ? uD : sD));
-                             nD > ID && cD.push(...dx(DD.slice(ID, nD), DD.slice(0, ID), ID, `${ED}-${ID}`, aD, mD)), ID = nD, vD(ID)
- ... (1 more removed lines; see GitHub link above)
+                             return "join" !== pU.kind
+                           })) : bU;
+                         if (1 !== CU.length || 1 !== CU[0].count) return null;
+                         const rU = CU[0].moment,
+                           TU = wy(pU, rU, KU);
+                         if (null === TU || TU.read.isMiddle !== MU.isMiddle || !vk(MU, TU.read, Ny(TU.message.where)[0], pU) || (0, CR.e)(MU.words, TU.message.text)) return null;
+                         const fU = null === rU.numberWord ? -1 : ky(TU.read.parts, rU.numberWord),
+                           WU = -1 === fU ? null : TU.read.parts[fU],
+                           qU = null !== WU && "code" in WU ? WU.code : null,
+                           lU = null === MU.condition ? null : /^\s*(.+?)\s*===?\s*(\d{1,3})\s*$/.exec(MU.condition),
+                           RU = null !== rU.numberWord && new RegExp(String.raw`\b(?:each|every|all)\s+(?:new\s+)?${rU.numberWord}s?\b`, "i").test(VU),
+                           FU = null === rU.numberWord || RU ? new Set : new Set((0, kd.r)(VU).filter((UU => !/\d\s*%/.test(UU))).flatMap((UU => [...UU.matchAll(new RegExp(String.raw`\b${rU.numberWord}\s*:?\s*(\d{1,3})\b${uy}`, "gi"))].map((UU => UU[1])))));
+                         if (null !== MU.condition && (null === lU || null === qU || Jy(lU[1]) !== Jy(qU))) return null;
+                         const PU = null !== (aU = null === lU || void 0 === lU ? void 0 : lU[2]) && void 0 !== aU ? aU : 1 === FU.size ? [...FU][0] : null;
+                         if (FU.size > 1 || null !== PU && (null === qU || MU.others.length > 0)) return null;
+                         const IU = my(TU.read, fU, PU, pU);
+ ... (47 more added lines; see GitHub link above)
```

#### 1527. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25821-L25854` → after: `L26425-L26454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26425-L26454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26425-L26454) · [Before (L25821-L25854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L25821-L25854)

```diff
-                       let sD = 0;
-                       for (const SD of DD.matchAll(KH.h)) {
-                         SD.index > sD && nD(sD, SD.index);
-                         const [, kD, TD, CD, FD, jD, VD] = SD, eD = `${ED}-${SD.index}`, bD = DD.slice(0, SD.index);
-                         if (void 0 !== kD) cD.push((0, KH.i)(kD, TD));
-                         else if (void 0 !== CD || void 0 !== FD) {
-                           var ID;
-                           cD.push((0, QD.jsx)("strong", {
-                             children: dx(null !== (ID = null !== CD && void 0 !== CD ? CD : FD) && void 0 !== ID ? ID : "", bD, SD.index + 2, eD, aD, mD)
-                           }, eD))
-                         } else if (void 0 !== jD) cD.push((0, QD.jsx)("em", {
-                           children: dx(jD, bD, SD.index + 1, eD, aD, mD)
-                         }, eD));
-                         else {
-                           const DD = mD.find((DD => {
-                               let {
- ... (18 more removed lines; see GitHub link above)
+                         const EU = UU.split("\n"),
+                           cU = [],
+                           XU = Ak(EU, pU);
+                         null !== XU && cU.push(XU);
+                         const dU = cr(EU),
+                           HU = null === dU ? -1 : EU.findIndex(((UU, pU) => pU > dU.start && pU < dU.end && ED.test(UU))),
+                           sU = null === dU ? -1 : -1 === HU ? dU.end : HU;
+                         let hU = !1,
+                           DU = !1;
+                         for (let vU = 0; vU < EU.length; vU++) {
+                           const UU = EU[vU];
+                           if (ED.test(UU)) {
+                             DU = !DU;
+                             continue
+                           }!DU && /^##\s/.test(UU) && (hU = /track|measure/i.test(UU));
+                           const aU = null !== dU && vU > dU.start && vU < dU.end && (/^\s*\d+[.)]/.test(UU) || vU < sU);
+ ... (14 more added lines; see GitHub link above)
```

#### 1528. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25862-L25901` → after: `L26458-L26470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26458-L26470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26458-L26470) · [Before (L25862-L25901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L25862-L25901)

```diff
-                     function ci(DD) {
-                       let {
-                         link: ED,
-                         context: aD,
-                         selection: cD = null
-                       } = DD;
-                       const {
-                         onOpenStat: mD,
-                         days: kD,
-                         t: TD
-                       } = aD, vD = TD(ED.labelKey, {
-                         days: kD
-                       }), nD = aD.isKid ? gt[ED.key] : void 0, sD = (0, QD.jsxs)(QD.Fragment, {
-                         children: [(0, QD.jsx)(wD.e, {
-                           name: ED.icon,
-                           "aria-hidden": !0
- ... (24 more removed lines; see GitHub link above)
+                       function Mk(UU, pU) {
+                         var aU;
+                         const EU = null !== (aU = null === pU || void 0 === pU ? void 0 : pU.messages) && void 0 !== aU ? aU : [];
+                         if (0 === EU.length) return UU;
+                         const cU = EU.flatMap((UU => [...UU.text.split("\u2026"), Yy(UU.text).replace(/\u2026$/, "")].map((UU => UU.trim())).filter((UU => UU.length >= 4))));
+                         return [...EU.flatMap((UU => {
+                           let {
+                             line: pU
+                           } = UU;
+                           return void 0 !== pU && pU.length >= 4 ? [pU] : []
+                         })), ...cU.filter((UU => /\S\s+\S/.test(UU)))].sort(((UU, pU) => pU.length - UU.length)).reduce(((UU, pU) => UU.split(pU).join(" ")), UU).replace(/"[^"\n]*"|\u201c[^\u201d\n]*\u201d/g, (UU => cU.some((pU => UU.includes(pU))) ? " " : UU))
+                       }
+                       const Kk = /\[\[[^\]\n]*\]\]|`[^`\n]*`|\[[^\]\n]*\]\([^)\n]*\)|\b(?:Session Dropoff|Sessions Per Player|Average Session Length)\b/g;
```

#### 1529. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25903-L25968` → after: `L26472-L26473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26472-L26473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26472-L26473) · [Before (L25903-L25968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L25903-L25968)

```diff
-                     function si(DD, ED) {
-                       const aD = [],
-                         cD = DD.replace(mi, ((DD, ED) => ki.test(ED) ? DD : ED.startsWith("[[") && ED.endsWith("]]") && null !== Ka(ED.slice(2, -2)) ? ED : (aD.push(DD), Ti + String.fromCharCode(vi + aD.length - 1)))),
-                         mD = function(DD) {
-                           const ED = [],
-                             aD = [];
-                           let cD = 0;
-                           const mD = DD => {
-                             const aD = ED[ED.length - 1];
-                             "" !== DD && ("text" === (null === aD || void 0 === aD ? void 0 : aD.kind) ? aD.text += DD : ED.push({
-                               kind: "text",
-                               text: DD
-                             }))
-                           };
-                           for (const vD of DD.matchAll(Pa)) {
-                             var kD, TD;
- ... (50 more removed lines; see GitHub link above)
+                       function Vk(UU, pU) {
+                         return UU.length > 1 && UU === UU.toUpperCase() ? pU.toUpperCase() : /^[A-Z]/.test(UU) ? pU[0].toUpperCase() + pU.slice(1) : pU
```

#### 1530. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25970` → after: `L26475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26475) · [Before (L25970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L25970)

```diff
-                     }
+                       const bk = /\b(?:come|comes|coming|came) back\b|\breturn\w*\b|\bplay(?:ed|s)? again\b|\bper player\b|\btimes\b/i;
```

#### 1531. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25972-L25975` → after: `L26477-L26483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26477-L26483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26477-L26483) · [Before (L25972-L25975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L25972-L25975)

```diff
-                     function Ii(DD) {
-                       return si(DD, !1).parts.map((DD => "text" === DD.kind ? DD.text : "")).join("")
-                     }
-                     const ui = /(\*\*|__)(?=\S)((?:(?!\1)[^\n])*?\[\[[^\]\n]+\]\](?:(?!\1)[^\n])*?)\1|\*(?=[^\s*])([^*\n]*?\[\[[^\]\n]+\]\][^*\n]*?)\*(?![*\w])/g;
+                       function Ck(UU, pU, aU) {
+                         return UU.replace(/\b(?:play )?(sessions?)\b|\b(?:(your|the|player|players')\s+)?(retention)(\s+rates?)?\b/gi, ((UU, EU, cU, XU, dU, HU) => {
+                           if (void 0 !== EU) return Vk(UU, EU.toLowerCase().endsWith("s") ? "plays" : "play");
+                           const sU = bk.test(rk(aU, pU + HU));
+                           return Vk(null !== cU && void 0 !== cU ? cU : XU, void 0 === dU ? sU ? "players coming back" : "keeping players" : sU ? "how many players come back" : "how many players stay")
+                         }))
+                       }
```

#### 1532. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25977-L25979` → after: `L26485-L26489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26485-L26489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26485-L26489) · [Before (L25977-L25979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L25977-L25979)

```diff
-                     function yi(DD) {
-                       return void 0 === DD[3] || !(0, lk.c)(DD, "*\\w")
-                     }
+                       function rk(UU, pU) {
+                         const aU = Math.max(UU.lastIndexOf(". ", pU), UU.lastIndexOf("! ", pU), UU.lastIndexOf("? ", pU)),
+                           EU = UU.slice(pU).search(/[.!?](?:\s|$)/);
+                         return UU.slice(-1 === aU ? 0 : aU + 2, -1 === EU ? UU.length : pU + EU + 1)
+                       }
```

#### 1533. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25981-L26021` → after: `L26491-L26510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26491-L26510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26491-L26510) · [Before (L25981-L26021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L25981-L26021)

```diff
-                     function Si(DD, ED, aD) {
-                       let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
-                         mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
-                       const {
-                         parts: kD
-                       } = si(function(DD) {
-                         const ED = [...DD.matchAll(mi)].map((DD => [DD.index, DD.index + DD[0].length]));
-                         return (0, lk.v)(DD, ui, yi, (DD => {
-                           const [aD, cD, mD, kD] = DD;
-                           if (ED.some((ED => {
-                               let [cD, mD] = ED;
-                               return DD.index < mD && DD.index + aD.length > cD
-                             }))) return aD;
-                           const TD = null !== cD && void 0 !== cD ? cD : "*";
-                           return (null !== mD && void 0 !== mD ? mD : kD).split(/(\[\[[^\]\n]+\]\])/).map(((DD, ED) => {
-                             if (ED % 2 === 1 || "" === DD.trim()) return DD;
- ... (25 more removed lines; see GitHub link above)
+                       function Tk(UU) {
+                         const pU = [],
+                           aU = ar(UU, (UU => {
+                             if (!/\b(?:sessions?|retention)\b/i.test(UU)) return UU;
+                             let aU = "",
+                               EU = 0;
+                             const cU = cU => {
+                               const XU = UU.slice(EU, cU),
+                                 dU = Ck(XU, EU, UU);
+                               dU !== XU && pU.push({
+                                 from: XU,
+                                 to: dU
+                               }), aU += dU
+                             };
+                             for (const pU of UU.matchAll(Kk)) cU(pU.index), aU += pU[0], EU = pU.index + pU[0].length;
+                             return cU(UU.length), aU
+ ... (4 more added lines; see GitHub link above)
```

#### 1534. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26023-L26025` → after: `L26512-L26514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26512-L26514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26512-L26514) · [Before (L26023-L26025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26023-L26025)

```diff
-                         return ai(DD.text, `${ED}${cD}`, aD)
-                       }))
-                     }
+                       }
+                       const fk = [],
+                         Wk = /\d+(?:[.,]\d+)*|\p{L}+|\s+|./gu;
```

#### 1535. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26027-L26040` → after: `L26516-L26533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26516-L26533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26516-L26533) · [Before (L26027-L26040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26027-L26040)

```diff
-                     function Ci(DD) {
-                       let {
-                         fewPlayers: ED,
-                         t: aD
-                       } = DD;
-                       return (0, QD.jsxs)("span", {
-                         className: "StudioAiGuessMark",
-                         title: aD("Nothing in your Studio data says why players do this: test it before building on it"),
-                         children: [(0, QD.jsx)(wD.e, {
-                           name: "circle-question",
-                           "aria-hidden": !0
-                         }), null === ED ? aD("Studio has no data on this: a guess") : `${aD("Only")} ${ED} ${aD("players so far: a guess")}`]
-                       })
-                     }
+                       function qk(UU, pU) {
+                         var aU, EU;
+                         const cU = null !== (aU = UU.match(Wk)) && void 0 !== aU ? aU : [],
+                           XU = null !== (EU = pU.match(Wk)) && void 0 !== EU ? EU : [],
+                           dU = Array.from({
+                             length: cU.length + 1
+                           }, (() => new Array(XU.length + 1).fill(0)));
+                         for (let DU = cU.length - 1; DU >= 0; DU--)
+                           for (let UU = XU.length - 1; UU >= 0; UU--) dU[DU][UU] = cU[DU] === XU[UU] ? dU[DU + 1][UU + 1] + 1 : Math.max(dU[DU + 1][UU], dU[DU][UU + 1]);
+                         const HU = [];
+                         let sU = "",
+                           hU = 0;
+                         for (let DU = 0; DU < XU.length; DU++) {
+                           for (; hU < cU.length && cU[hU] !== XU[DU] && dU[hU + 1][DU] >= dU[hU][DU + 1];) hU++;
+                           hU < cU.length && cU[hU] === XU[DU] ? (hU++, "" !== sU && HU.push(sU), sU = "") : sU += XU[DU]
+                         }
+ ... (2 more added lines; see GitHub link above)
```

#### 1536. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26042-L26057` → after: `L26535-L26543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26535-L26543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26535-L26543) · [Before (L26042-L26057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26042-L26057)

```diff
-                     function Fi(DD) {
-                       let {
-                         check: ED,
-                         t: aD
-                       } = DD;
-                       return (0, QD.jsxs)("span", {
-                         className: TD()("StudioAiConstantCheck", {
-                           StudioAiConstantCheckDirection: "direction" === ED.kind
-                         }),
-                         title: `${aD("What your code says")}: ${ED.hint}`,
-                         children: [(0, QD.jsx)(wD.e, {
-                           name: "direction" === ED.kind ? "triangle-exclamation" : "circle-info",
-                           "aria-hidden": !0
-                         }), Vi(ED.text)]
-                       })
-                     }
+                       function lk(UU, pU) {
+                         const aU = UU => [UU.summary, ...UU.sections.map((UU => UU.markdown))].join("\n").split("\n"),
+                           EU = aU(UU),
+                           cU = aU(pU);
+                         return cU.length !== EU.length ? [] : cU.flatMap(((UU, pU) => {
+                           const aU = EU[pU];
+                           return UU === aU ? [] : qk(aU, UU)
+                         }))
+                       }
```

#### 1537. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26059-L26082` → after: `L26545-L26696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26545-L26696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26545-L26696) · [Before (L26059-L26082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26059-L26082)

```diff
-                     function ji(DD) {
-                       let {
-                         note: ED,
-                         t: aD
-                       } = DD;
-                       const {
-                         claim: cD
-                       } = ED;
-                       let mD;
-                       if ("noData" === cD.kind) mD = aD("Studio has no data for this spot");
-                       else if ("loggingOnly" === cD.kind) mD = (0, QD.jsxs)(QD.Fragment, {
-                         children: [aD("Studio only sees"), " ", (0, QD.jsx)("code", {
-                           children: cD.event
-                         }), " ", aD("logged at this spot, not what players do there")]
-                       });
-                       else {
- ... (8 more removed lines; see GitHub link above)
+                       function Rk(UU, pU) {
+                         var aU, EU, cU;
+                         const {
+                           worldCode: XU,
+                           checkData: dU,
+                           ageBand: HU,
+                           numberFacts: sU,
+                           checkedNumbers: hU,
+                           nextChangeTarget: DU,
+                           journey: vU,
+                           dataFacts: AU,
+                           moreDataFacts: nU
+                         } = pU, MU = VA(XU), KU = zA(XU, MU), VU = BA(Bv(XU), KU), bU = BA(gz(XU), KU), CU = BA(Ax(XU), KU), rU = null !== (aU = null === dU || void 0 === dU ? void 0 : dU.places) && void 0 !== aU ? aU : fk, TU = null !== (EU = null === sU || void 0 === sU ? void  … [truncated]
+                           const pU = KT(UU, rU, TU, "young" === HU),
+                             aU = kj(pU.markdown, rU, "young" === HU),
+                             EU = {
+ ... (136 more added lines; see GitHub link above)
```

#### 1538. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26094-L26098` → after: `L26699-L26728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26699-L26728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26699-L26728) · [Before (L26094-L26098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26094-L26098)

```diff
-                     function Vi(DD) {
-                       return DD.split("`").map(((DD, ED) => ED % 2 === 1 ? (0, QD.jsx)("code", {
-                         children: DD
-                       }, ED) : DD))
-                     }
+                       function Fk(UU, pU) {
+                         const aU = [],
+                           EU = null === UU || void 0 === UU ? void 0 : UU.measure;
+                         "flowStep" !== (null === EU || void 0 === EU ? void 0 : EU.kind) && "progressStep" !== (null === EU || void 0 === EU ? void 0 : EU.kind) || aU.push(EU.from);
+                         const cU = null === pU || void 0 === pU ? void 0 : pU.problem;
+                         return "flowStep" !== (null === cU || void 0 === cU ? void 0 : cU.kind) && "progressStep" !== (null === cU || void 0 === cU ? void 0 : cU.kind) || aU.includes(cU.from) || aU.push(cU.from), aU
+                       }
+                       const Pk = new Set(["tick", "onBlockStand"]),
+                         Ik = /\blog(?:s|ged|ging)?\b/i,
+                         Zk = /\breplac|\binstead\b/i,
+                         xk = /(?:^|[^\w$.])(?:return|break|continue|yield|await|function|setTimeout|setInterval)(?![\w$])|=>/,
+                         zk = /^!\s*[A-Za-z_$][\w$]*\s*(?:\[\s*[A-Za-z_$][\w$]*\s*\]|\.\s*(?:has|includes)\s*\(\s*[A-Za-z_$][\w$]*\s*\))$/,
+                         Bk = /\b(?:the\s+)?(?:callback|function|code|handler|part|place)\s+(?:that\s+|which\s+)?(?:handl(?:es|ing)|logs?|logging|sends?|sending|fires?|runs?\s+(?:on|at|for)|for)\s+(.+)$/i,
+                         uk = /^\s*(?:(?:inside|in)\s+)?(?:the\s+)?([A-Za-z_$][\w$]*)\s*(?:\([^()]*\))?\s*(?:callback|function)?\s*\.?\s*$/i,
+                         Yk = [/^String\((.+)\)$/, /^(["'])\1\s*\+\s*(.+)$/, /^(.+?)\s*\+\s*(["'])\2$/, /^`\$\{([^{}]+)\}`$/],
+                         Nk = /^[\w$.\s+\-*]+$/,
+ ... (14 more added lines; see GitHub link above)
```

#### 1539. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26100-L26114` → after: `L26730-L26732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26730-L26732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26730-L26732) · [Before (L26100-L26114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26100-L26114)

```diff
-                     function ei(DD) {
-                       let {
-                         note: ED,
-                         isKid: aD,
-                         t: cD
-                       } = DD;
-                       return (0, QD.jsxs)("span", {
-                         className: "StudioAiBranchNote",
-                         title: cD("Event Flow counts each way on from an event on its own, so it can't tell who took another way from who stopped"),
-                         children: [(0, QD.jsx)(wD.e, {
-                           name: "circle-info",
-                           "aria-hidden": !0
-                         }), aD ? `${ED.from} ${cD("also leads to")} ${ED.other}, ${cD("so players who didn't get to")} ${ED.to} ${cD("may have gone there instead")}.` : `${ED.from} ${cD("also leads on to")} ${ED.other} (${ED.otherShare}% ${cD("of its players")}), ${cD("so the")}  … [truncated]
-                       })
-                     }
+                       function tk(UU, pU) {
+                         return new RegExp(`(?:^|[^\\w$])${(0,kd.j)(pU)}(?![\\w$])`, "i").test(UU)
+                       }
```

#### 1540. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26116-L26125` → after: `L26734-L26757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26734-L26757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26734-L26757) · [Before (L26116-L26125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26116-L26125)

```diff
-                     function bi(DD, ED) {
-                       let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ED.bumpNotes;
-                       const mD = II(DD, ED.constantDirections, ED.constantRoles, ED.isKid),
-                         kD = function(DD, ED, aD, cD) {
-                           if (null === ED) return [];
-                           const mD = [];
-                           for (const {
-                               change: kD,
-                               verdict: TD,
-                               isChecked: vD
+                       function Jk(UU) {
+                         return UU.where.includes(";") || UU.where.includes("(+") || "" === UU.where.trim() ? null : UU.where.split(">").map((UU => UU.trim()))
+                       }
+ 
+                       function yk(UU, pU) {
+                         let aU = null;
+                         for (const EU of pU.events) {
+                           const pU = EU.eventType,
+                             cU = Jk(EU);
+                           if (!EU.isLiteralType || null !== aU && aU.event.eventType.length >= pU.length) continue;
+                           const XU = new RegExp(`^${(0,kd.j)(pU)} (\\d{1,4})$`).exec(UU);
+                           if (UU === pU) aU = {
+                             event: EU,
+                             value: null,
+                             phrase: pU,
+                             path: cU
+ ... (8 more added lines; see GitHub link above)
```

#### 1541. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26127-L26211` → after: `L26759-L26770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26759-L26770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26759-L26770) · [Before (L26127-L26211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26127-L26211)

```diff
-                             of ut(DD, ED)) {
-                             const {
-                               constant: ED
-                             } = kD, nD = aD.find((DD => DD.goal.name === ED.name)), sD = void 0 !== nD && "fits" === TD && kD.to > kD.from === nD.turned > nD.from && bt(nD, Vt(DD, kD)) && !cD ? "turned" : "backwards" !== TD || vD ? null : "direction";
-                             if (null === sD || mD.some((DD => DD.name === ED.name && DD.kind === sD))) continue;
-                             const ID = yt(ED, kD.key, kD.to > kD.from ? "bigger" : "smaller"),
-                               uD = (0, fk.J)(DD, kD.end);
-                             mD.push({
-                               at: uD + /^[*_]*/.exec(DD.slice(uD))[0].length,
-                               name: ED.name,
-                               kind: sD,
-                               text: "turned" === sD ? `Studio turned this round: in your code ${ID}.` : `${cD?"Careful":"Check the direction"}: in your code ${ID}.`,
-                               hint: "" === ED.usedIn ? `its name, ${ED.name}` : ED.usedIn
-                             })
-                           }
-                           return mD
- ... (69 more removed lines; see GitHub link above)
+                           } else null !== XU && (aU = {
+                             event: EU,
+                             value: XU[1],
+                             phrase: UU,
+                             path: cU
+                           })
+                         }
+                         return null === aU || null === aU.path ? null : {
+                           ...aU,
+                           path: aU.path
+                         }
+                       }
```

#### 1542. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26213-L26223` → after: `L26772-L26774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26772-L26774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26772-L26774) · [Before (L26213-L26223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26213-L26223)

```diff
-                     function Wi(DD) {
-                       let {
-                         text: ED,
-                         context: aD
-                       } = DD;
-                       const {
-                         t: mD,
-                         worldCode: kD
-                       } = aD, TD = (0, bw.m)(ED, kD), vD = Xu(function(DD) {
-                         const ED = [...DD.matchAll(/`([^`\n]+)`/g)].map((DD => {
-                           let [, ED] = DD;
+                       function kk(UU) {
+                         return (0, od.e)(UU, /[A-Za-z_$][\w$]*(?![\w$])/g, od.n).map((UU => {
+                           let [pU] = UU;
```

#### 1543. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26225-L26264` → after: `L26776-L26809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26776-L26809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26776-L26809) · [Before (L26225-L26264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26225-L26264)

```diff
-                         }));
-                         return 0 === ED.length ? null : ED.join("\n")
-                       }(ED), null, kD), nD = tw(ED, kD), sD = mM(ED, aD.knownGameText), ID = IM(ED, aD.placeGrounds, kD);
-                       return (0, QD.jsxs)(QD.Fragment, {
-                         children: [sD.length > 0 && (0, QD.jsxs)(QD.Fragment, {
-                           children: [" ", (0, QD.jsx)(Ni, {
-                             names: sD,
-                             isOlder: aD.isOlder,
-                             t: mD
-                           })]
-                         }), null !== ID && (0, QD.jsxs)(QD.Fragment, {
-                           children: [" ", (0, QD.jsx)(Gi, {
-                             awarded: ID,
-                             isOlder: aD.isOlder,
-                             t: mD
-                           })]
- ... (24 more removed lines; see GitHub link above)
+                         }))
+                       }
+ 
+                       function gk(UU, pU, aU) {
+                         var EU, cU, XU, dU, HU;
+                         if (null === pU) return null;
+                         let sU = null;
+                         const hU = null !== (EU = null === (cU = UU.valueExpression) || void 0 === cU ? void 0 : cU.trim()) && void 0 !== EU ? EU : null;
+                         if (/^\d+$/.test(pU) && null !== hU)
+                           for (const VU of Yk) {
+                             const UU = VU.exec(hU),
+                               aU = null === UU ? null : '"' === UU[1] || "'" === UU[1] ? UU[2] : UU[1],
+                               EU = null === aU ? null : (0, Qn.l)(aU),
+                               cU = VU === Yk[0] || VU === Yk[3] || EU !== aU || /^[A-Za-z_$][\w$.]*$/.test(null !== aU && void 0 !== aU ? aU : "");
+                             if (null !== EU && cU && Nk.test(EU) && /[A-Za-z_$]/.test(EU)) {
+                               sU = `${EU} === ${Number(pU)}`;
+ ... (18 more added lines; see GitHub link above)
```

#### 1544. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26266-L26276` → after: `L26811-L26821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26811-L26821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26811-L26821) · [Before (L26266-L26276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26266-L26276)

```diff
-                     function Mi(DD) {
-                       let {
-                         command: ED,
-                         t: aD
-                       } = DD;
-                       return (0, QD.jsxs)(QD.Fragment, {
-                         children: [aD("Your game has no"), " ", (0, QD.jsx)("code", {
-                           children: ED
-                         }), " ", aD("command yet"), "."]
-                       })
-                     }
+                       function mk(UU) {
+                         var pU;
+                         const aU = String.raw`\(?\s*([A-Za-z_$][\w$]*)\s*(?:([+-])\s*(\d+))?\s*\)?`,
+                           EU = null !== (pU = new RegExp(String.raw`^\s*${aU}\s*===?\s*(-?\d+)\s*$`).exec(UU)) && void 0 !== pU ? pU : new RegExp(String.raw`^\s*(-?\d+)\s*===?\s*${aU}\s*$`).exec(UU);
+                         if (null === EU) return null;
+                         const [cU, XU, dU, HU] = /^-?\d/.test(EU[1]) ? [EU[2], EU[3], EU[4], EU[1]] : [EU[1], EU[2], EU[3], EU[4]], sU = void 0 === dU ? 0 : Number(dU) * ("-" === XU ? -1 : 1);
+                         return {
+                           name: cU,
+                           value: Number(HU) - sU
+                         }
+                       }
```

#### 1545. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26278-L26294` → after: `L26823-L26834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26823-L26834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26823-L26834) · [Before (L26278-L26294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26278-L26294)

```diff
-                     function Ai(DD) {
-                       let {
-                         command: ED,
-                         t: aD
-                       } = DD;
-                       return (0, QD.jsxs)("span", {
-                         className: "StudioAiMissingCommand",
-                         title: aD(wi),
-                         children: [(0, QD.jsx)(wD.e, {
-                           name: "triangle-exclamation",
-                           "aria-hidden": !0
-                         }), " ", (0, QD.jsx)(Mi, {
-                           command: ED,
-                           t: aD
-                         })]
-                       })
- ... (1 more removed lines; see GitHub link above)
+                       function wk(UU) {
+                         const pU = SF(UU);
+                         if (/\|\||\?(?!\.)/.test(pU)) return null;
+                         const aU = [];
+                         let EU = 0,
+                           cU = 0;
+                         for (let XU = 0; XU < pU.length; XU++) {
+                           const dU = pU[XU];
+                           "([{".includes(dU) ? EU++ : ")]}".includes(dU) ? EU-- : 0 === EU && pU.startsWith("&&", XU) && (aU.push(UU.slice(cU, XU).trim()), cU = XU + 2, XU++)
+                         }
+                         return aU.push(UU.slice(cU).trim()), aU
+                       }
```

#### 1546. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26296-L26312` → after: `L26836-L26846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26836-L26846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26836-L26846) · [Before (L26296-L26312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26296-L26312)

```diff
-                     function Pi(DD) {
-                       var ED;
-                       let {
-                         given: aD,
-                         t: cD
-                       } = DD;
-                       return (0, QD.jsxs)("span", {
-                         className: "StudioAiAlreadyGiven",
-                         title: null !== (ED = aD.line) && void 0 !== ED ? ED : `"${aD.text}"`,
-                         children: [(0, QD.jsx)(wD.e, {
-                           name: "layer-group",
-                           "aria-hidden": !0
-                         }), " ", cD("Your code already gives this in"), " ", (0, QD.jsx)("code", {
-                           children: aD.where
-                         })]
-                       })
- ... (1 more removed lines; see GitHub link above)
+                       function Ok(UU, pU) {
+                         var aU;
+                         const EU = new Set([...pU.callbacks, ...null !== (aU = pU.functions) && void 0 !== aU ? aU : []].map((UU => {
+                             let {
+                               name: pU
+                             } = UU;
+                             return pU
+                           }))),
+                           cU = kk(UU.replace(/"[^"]*"|'[^']*'/g, " ").replace(/[`*]/g, " "));
+                         return new Set(cU.filter((UU => EU.has(UU))))
+                       }
```

#### 1547. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26314-L26320` → after: `L26848-L26903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26848-L26903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26848-L26903) · [Before (L26314-L26320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26314-L26320)

```diff
-                     function Ni(DD) {
-                       let {
-                         names: ED,
-                         isOlder: aD,
-                         t: cD
-                       } = DD;
-                       const mD = Oi(ED.map((DD => {
+                       function Uo(UU, pU) {
+                         var aU;
+                         const EU = [...pU.callbacks, ...null !== (aU = pU.functions) && void 0 !== aU ? aU : []].filter((pU => pU.name === UU));
+                         return 1 === EU.length ? EU[0] : null
+                       }
+ 
+                       function po(UU, pU, aU) {
+                         return UU.flatMap((UU => {
+                           const EU = yk(UU, aU);
+                           return null !== EU && tk(pU, EU.phrase) ? [EU] : []
+                         }))
+                       }
+ 
+                       function ao(UU, pU, aU, EU) {
+                         var cU, XU, dU, HU, sU;
+                         if (null === UU || null === aU || void 0 === aU || Zk.test(UU) || UU.length > 200) return null;
+ ... (40 more added lines; see GitHub link above)
```

#### 1548. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26331-L26340` → after: `L26908-L26909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26908-L26909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26908-L26909) · [Before (L26331-L26340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26331-L26340)

```diff
-                         }));
-                       return (0, QD.jsxs)("span", {
-                         className: "StudioAiInventedName",
-                         title: cD("Studio checks names against your code, events and description; it can't see your map"),
-                         children: [(0, QD.jsx)(wD.e, {
-                           name: "location-xmark",
-                           "aria-hidden": !0
-                         }), " ", aD ? `${cD("Studio can't find")} ${mD} ${cD("in your game")}: ${cD(kD?"use your own place's name":"use one your game has")}.` : `${cD("Is")} ${mD} ${cD("in your game? If not, use one that is.")}`]
-                       })
-                     }
+                         }))).size ? bU[0] : null
+                       }
```

#### 1549. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26342-L26356` → after: `L26911-L26913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26911-L26913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26911-L26913) · [Before (L26342-L26356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26342-L26356)

```diff
-                     function Gi(DD) {
-                       let {
-                         awarded: ED,
-                         isOlder: aD,
-                         t: cD
-                       } = DD;
-                       const mD = aD ? "badge" === ED.kind ? `${cD("Your game already has the")} "${ED.name}" ${cD("badge")}` : `${cD("Your game already sends")} "${ED.name}"` : "badge" === ED.kind ? cD("You already have this badge.") : cD("You already have this message.");
-                       return (0, QD.jsxs)("span", {
-                         className: "StudioAiAlreadyGiven",
-                         children: [(0, QD.jsx)(wD.e, {
-                           name: "layer-group",
-                           "aria-hidden": !0
-                         }), " ", mD]
-                       })
-                     }
+                       function Eo(UU) {
+                         return Pk.has(UU) || Qn.e.test(UU)
+                       }
```

#### 1550. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26358-L26372` → after: `L26915-L26961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26915-L26961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26915-L26961) · [Before (L26358-L26372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26358-L26372)

```diff
-                     function ti(DD, ED, aD) {
-                       let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
-                       const mD = DD.map(((DD, ED) => (0, QD.jsxs)("li", {
-                         children: [bi(DD.text, aD), (0, QD.jsx)(Wi, {
-                           text: DD.text,
-                           context: aD
-                         }), DD.children.length > 0 && ti(DD.children, !1, aD)]
-                       }, ED)));
-                       return ED ? (0, QD.jsx)("ol", {
-                         start: cD,
-                         children: mD
-                       }) : (0, QD.jsx)("ul", {
-                         children: mD
-                       })
-                     }
+                       function co(UU, pU, aU, EU, cU) {
+                         var XU;
+                         if (null === UU || null === pU || null === EU || void 0 === EU || UU.length > kd.x || "" === UU.trim()) return null;
+                         if (Zk.test(pU) || !qC(UU).isBalanced) return null;
+                         const dU = po(cU, `${aU}\n${pU}`, EU)[0],
+                           HU = null === dU || void 0 === dU ? void 0 : dU.event.at;
+                         if (void 0 === dU || void 0 === HU || !Pk.has(dU.path[0])) return null;
+                         const sU = dU.path[dU.path.length - 1],
+                           hU = Ok(pU, EU),
+                           DU = hU.has(sU) && [...hU].every((UU => dU.path.includes(UU))),
+                           vU = Uo(sU, EU);
+                         if (!DU || null === vU || void 0 === vU.body) return null;
+                         const AU = Kn(UU);
+                         if (EZ(UU) || xk.test(AU)) return null;
+                         const nU = JF(UU, SF(UU)),
+                           MU = null === nU ? null : null === nU.cond ? [] : wk(nU.cond);
+ ... (31 more added lines; see GitHub link above)
```

#### 1551. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26374-L26412` → after: `L26963-L26970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26963-L26970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26963-L26970) · [Before (L26374-L26412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26374-L26412)

```diff
-                     function Ki(DD, ED, aD) {
-                       switch (DD.kind) {
-                         case "heading":
-                           return DD.level <= 2 ? (0, QD.jsx)("h3", {
-                             children: bi(DD.text, aD)
-                           }, ED) : (0, QD.jsx)("h4", {
-                             children: bi(DD.text, aD)
-                           }, ED);
-                         case "paragraph":
-                           return (0, QD.jsx)("p", {
-                             children: bi(DD.text, aD)
-                           }, ED);
-                         case "list":
-                           return (0, QD.jsx)(cD.Fragment, {
-                             children: ti(DD.items, DD.ordered, aD)
-                           }, ED);
- ... (23 more removed lines; see GitHub link above)
+                       function Xo(UU, pU) {
+                         if (null === pU.test) return UU;
+                         const aU = SF(UU),
+                           EU = JF(UU, aU);
+                         if (null !== EU && null !== EU.cond) {
+                           const cU = aU.indexOf("(", aU.search(/\bif\b/)),
+                             XU = UU.indexOf(EU.cond, cU);
+                           return `${UU.slice(0,XU)}${pU.test} && ${EU.cond}${UU.slice(XU+EU.cond.length)}`
```

#### 1552. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26414-L26435` → after: `L26972-L26974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26972-L26974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26972-L26974) · [Before (L26414-L26435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26414-L26435)

```diff
-                         case "table":
-                           return (0, QD.jsxs)("table", {
-                             children: [(0, QD.jsx)("thead", {
-                               children: (0, QD.jsx)("tr", {
-                                 children: DD.header.map(((DD, ED) => (0, QD.jsx)("th", {
-                                   children: bi(DD, aD)
-                                 }, ED)))
-                               })
-                             }), (0, QD.jsx)("tbody", {
-                               children: DD.rows.map(((DD, ED) => (0, QD.jsx)("tr", {
-                                 children: DD.map(((DD, ED) => (0, QD.jsx)("td", {
-                                   children: bi(DD, aD)
-                                 }, ED)))
-                               }, ED)))
-                             })]
-                           }, ED);
- ... (6 more removed lines; see GitHub link above)
+                         const cU = UU.split("\n").filter((UU => "" !== UU.trim())),
+                           XU = 1 === cU.length ? cU[0].trim() : null;
+                         return null === XU || /^(?:const|let|var|class|function)\b/.test(XU) || /;\s*\S/.test(SF(XU)) ? [`if (${pU.test}) {`, ...cU.map((UU => `  ${UU}`)), "}"].join("\n") : `if (${pU.test}) ${XU}`
```

#### 1553. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26439-L26449` → after: `L26977-L26997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26977-L26997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26977-L26997) · [Before (L26439-L26449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26439-L26449)

```diff
-                     function Hi(DD, ED, aD) {
-                       let mD = 0;
-                       return DD.map(((DD, kD) => {
-                         if ("list" !== DD.kind || !DD.ordered) return mD = 0, Ki(DD, kD, ED);
-                         kD === (null === aD || void 0 === aD ? void 0 : aD.index) && (mD = aD.count);
-                         const TD = mD + 1;
-                         return mD += DD.items.length, (0, QD.jsx)(cD.Fragment, {
-                           children: ti(DD.items, !0, ED, TD)
-                         }, kD)
-                       }))
-                     }
+                       function Ho(UU, pU, aU, EU) {
+                         var cU, XU;
+                         const dU = null === aU ? null : Sk.exec(aU);
+                         if (null === dU || null === UU || null === pU || null === EU || void 0 === EU || void 0 === EU.declaredNames) return null;
+                         const HU = null !== (cU = ik[dU[1].toLowerCase()]) && void 0 !== cU ? cU : Number(dU[1]),
+                           sU = Kn(UU);
+                         if (HU < 1 || UU.length > kd.x || Zk.test(pU) || /\b(?:if|for|while|now|function|setTimeout|setInterval)\b|=>/.test(sU)) return null;
+                         const hU = UU.split(/\n|;(?=\s*api\b)/).map((UU => UU.trim())).filter((UU => "" !== UU)),
+                           DU = new Set(hU.map((UU => {
+                             var pU, aU;
+                             return null !== (pU = null === (aU = jk.exec(UU)) || void 0 === aU ? void 0 : aU[1]) && void 0 !== pU ? pU : null
+                           }))),
+                           vU = 1 === DU.size ? [...DU][0] : null,
+                           AU = Ok(pU, EU),
+                           nU = null !== (XU = pU.match(/\b(?:on[A-Z]\w*|tick)\b/g)) && void 0 !== XU ? XU : [],
+                           MU = [...AU, ...nU].every((UU => Qk.has(UU))) && new Set([...AU, ...nU]).size <= 1,
+ ... (5 more added lines; see GitHub link above)
```

#### 1554. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26451-L26453` → after: `L26999-L27013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26999-L27013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26999-L27013) · [Before (L26451-L26453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26451-L26453)

```diff
-                     function Qi(DD, ED) {
-                       return Hi((0, rF.E)(DD), ED)
-                     }
+                       function ho(UU, pU, aU) {
+                         let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "prose";
+                         const {
+                           codeNames: cU,
+                           apiNames: XU,
+                           t: dU
+                         } = aU;
+                         if (null === cU) return [UU];
+                         const HU = dU(null === XU ? "Not in your code or the game API calls Studio checked" : "Not one of Bloxd's game API calls");
+                         return kb(UU, cU, EU, XU).map(((UU, aU) => UU.isUnknown ? (0, xU.jsx)("span", {
+                           className: "StudioAiUnknownCodeName",
+                           title: !0 === UU.isApiCall ? HU : dU("Not found in your code"),
+                           children: UU.text
+                         }, `${pU}-name-${aU}`) : UU.text))
+                       }
```

#### 1555. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26455-L26465` → after: `L27015-L27025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27015-L27025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27015-L27025) · [Before (L26455-L26465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26455-L26465)

```diff
-                     function ri(DD) {
-                       let {
-                         target: ED,
-                         text: aD,
-                         t: cD
-                       } = DD;
-                       return (0, QD.jsxs)("span", {
-                         className: "StudioAiNextChangeBasis",
-                         children: [aD.includes(ED.counts) ? "" : `${ED.counts}. `, cD("Why this number"), ": ", ED.basis]
-                       })
-                     }
+                       function Do(UU, pU, aU, EU) {
+                         const {
+                           checkedNumbers: cU,
+                           t: XU
+                         } = EU;
+                         return null === cU ? ho(UU, aU, EU) : VC(UU, cU, pU).flatMap(((UU, pU) => UU.isUnchecked ? [(0, xU.jsx)("span", {
+                           className: "StudioAiUncheckedNumber",
+                           title: XU("Studio can't find this number in your stats"),
+                           children: UU.text
+                         }, `${aU}-number-${pU}`)] : ho(UU.text, `${aU}-${pU}`, EU)))
+                       }
```

#### 1556. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26467-L26469` → after: `L27027-L27043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27027-L27043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27027-L27043) · [Before (L26467-L26469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26467-L26469)

```diff
-                     function qi(DD, ED) {
-                       return `${ED("Target")}: ${DD.change} ${DD.counts}`
-                     }
+                       function vo(UU, pU) {
+                         const {
+                           t: aU,
+                           itemNames: EU
+                         } = pU, cU = cR(UU, pU.goodStages).map((UU => ({
+                           ...UU,
+                           className: "StudioAiOverstatement",
+                           title: aU("Studio's numbers say otherwise")
+                         }))), XU = null === EU ? [] : bR(UU, EU.bloxd, EU.game).map((UU => ({
+                           start: UU.start,
+                           end: UU.end,
+                           className: "StudioAiUnknownItem",
+                           title: Ao(UU, aU)
+                         }))), dU = [];
+                         for (const HU of [...XU, ...cU].sort(((UU, pU) => UU.start - pU.start)))(0 === dU.length || dU[dU.length - 1].end <= HU.start) && dU.push(HU);
+                         return dU
+ ... (1 more added lines; see GitHub link above)
```

#### 1557. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26471-L26490` → after: `L27045-L27047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27045-L27047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27045-L27047) · [Before (L26471-L26490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26471-L26490)

```diff
-                     function Bi(DD) {
-                       let {
-                         parts: ED,
-                         context: aD
-                       } = DD;
-                       return (0, QD.jsx)(QD.Fragment, {
-                         children: ED.map(((DD, ED) => {
-                           if ("string" === typeof DD) return DD;
-                           if ("code" in DD) return (0, QD.jsx)("code", {
-                             children: DD.code
-                           }, ED);
-                           const cD = ta(DD.stat);
-                           return null === cD ? null : (0, QD.jsx)(ci, {
-                             link: cD,
-                             context: aD,
-                             selection: DD.selection
- ... (4 more removed lines; see GitHub link above)
+                       function Ao(UU, pU) {
+                         return null === UU.suggestion ? pU("Not a Bloxd item") : `${pU("Not a Bloxd item")}: ${pU("Bloxd writes it")} "${UU.suggestion}"`
+                       }
```

#### 1558. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26492-L26503` → after: `L27049-L27095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27049-L27095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27049-L27095) · [Before (L26492-L26503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26492-L26503)

```diff
-                     function Ji(DD) {
-                       let {
-                         children: ED
-                       } = DD;
-                       return (0, QD.jsx)("div", {
-                         className: "StudioAiCheckPlan",
-                         children: (0, QD.jsxs)("p", {
-                           className: "StudioAiCheckPlanTitle StudioAiCheckPlanOneLine",
-                           children: [(0, QD.jsx)(wD.e, {
-                             name: "circle-check",
-                             "aria-hidden": !0
-                           }), (0, QD.jsx)("span", {
+                       function no(UU, pU, aU, EU) {
+                         const {
+                           itemNames: cU,
+                           t: XU
+                         } = aU, dU = null === cU ? [] : bR(UU, cU.bloxd, cU.game, "code");
+                         if (0 === dU.length) return ho(UU, pU, aU, EU);
+                         const HU = [];
+                         let sU = 0;
+                         for (const hU of dU) HU.push(...ho(UU.slice(sU, hU.start), `${pU}-${sU}`, aU, EU)), HU.push((0, xU.jsx)("span", {
+                           className: "StudioAiUnknownItem",
+                           title: Ao(hU, XU),
+                           children: UU.slice(hU.start, hU.end)
+                         }, `${pU}-item-${hU.start}`)), sU = hU.end;
+                         return HU.push(...ho(UU.slice(sU), `${pU}-${sU}`, aU, EU)), HU
+                       }
+ 
+ ... (31 more added lines; see GitHub link above)
```

#### 1559. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26505` → after: `L27097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27097) · [Before (L26505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26505)

```diff
-                           })]
+                           }, pU) : UU)), ")"]
```

#### 1560. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26507-L26508` → after: `L27099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27099) · [Before (L26507-L26508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26507-L26508)

```diff
-                       })
-                     }
+                       }
```

#### 1561. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26510-L26589` → after: `L27101-L27165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27101-L27165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27101-L27165) · [Before (L26510-L26589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26510-L26589)

```diff
-                     function Ri(DD) {
-                       let {
-                         plan: ED,
-                         context: aD
-                       } = DD;
-                       const {
-                         t: cD
-                       } = aD, mD = function(DD, ED, aD) {
-                         if ("young" === ED) return {
-                           isOneSentence: !0,
-                           check: He(DD, aD),
-                           undo: null
-                         };
-                         const cD = "medium" === ED,
-                           {
-                             measure: mD,
- ... (64 more removed lines; see GitHub link above)
+                       function Vo(UU) {
+                         let {
+                           note: pU,
+                           t: aU
+                         } = UU;
+                         return (0, xU.jsxs)("span", {
+                           className: "StudioAiBumpNote",
+                           title: `${aU("Worked out by Studio from your code")}:\n${pU.hint}`,
+                           children: ["(", pU.text, ")"]
+                         })
+                       }
+ 
+                       function bo(UU, pU, aU) {
+                         const EU = [],
+                           cU = vo(UU, aU),
+                           XU = null === aU.constantDirections ? [] : Sv(UU, aU.constantDirections);
+ ... (49 more added lines; see GitHub link above)
```

#### 1562. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26591` → after: `L27167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27167) · [Before (L26591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26591)

```diff
-                           bD = [`${"sessionsLasting"===mD.kind&&void 0!==mD.after?`${aD("Your change starts at")} ${mD.after} ${aD("minutes, so this checks the")} ${mD.minutes}${aD("-minute mark")}. `:""}${aD("Now")}: `, ...yD, ". ", ...ED, jD, eD]
+                           hU = nU.index + nU[0].length, HU(hU)
```

#### 1563. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26593-L26613` → after: `L27169-L27187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27169-L27187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27169-L27187) · [Before (L26593-L26613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26593-L26613)

```diff
-                         return {
-                           isOneSentence: !1,
-                           check: bD,
-                           undo: null === DD.undo ? null : [`${aD("If it got worse, put back")} `, {
-                             code: DD.undo.line
-                           }, ...null === DD.undo.inside ? [] : [` ${aD("inside")} `, {
-                             code: DD.undo.inside
-                           }], "."]
-                         }
-                       }(ED, aD.ageBand, cD);
-                       return mD.isOneSentence ? (0, QD.jsx)(Ji, {
-                         children: (0, QD.jsx)(Bi, {
-                           parts: mD.check,
-                           context: aD
-                         })
-                       }) : (0, QD.jsxs)("div", {
- ... (5 more removed lines; see GitHub link above)
+                         var vU, AU;
+                         return sU(hU, UU.length), EU
+                       }
+ 
+                       function Co(UU) {
+                         let {
+                           link: pU,
+                           context: aU,
+                           selection: EU = null
+                         } = UU;
+                         const {
+                           onOpenStat: cU,
+                           days: XU,
+                           t: dU
+                         } = aU, HU = dU(pU.labelKey, {
+                           days: XU
+ ... (3 more added lines; see GitHub link above)
```

#### 1564. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26615-L26631` → after: `L27189-L27212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27189-L27212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27189-L27212) · [Before (L26615-L26631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26615-L26631)

```diff
-                           }), cD("How to check it worked")]
-                         }), (0, QD.jsx)("p", {
-                           children: (0, QD.jsx)(Bi, {
-                             parts: mD.check,
-                             context: aD
-                           })
-                         }), null !== mD.undo && (0, QD.jsx)("p", {
-                           className: "StudioAiCheckPlanUndo",
-                           children: (0, QD.jsx)(Bi, {
-                             parts: mD.undo,
-                             context: aD
-                           })
-                         })]
-                       })
-                     }
-                     const Xi = new Map,
- ... (1 more removed lines; see GitHub link above)
+                           }), void 0 === sU ? HU : (0, xU.jsxs)(xU.Fragment, {
+                             children: [dU(sU), (0, xU.jsxs)("span", {
+                               className: "StudioAiStatChipName",
+                               children: [" \xb7 ", HU]
+                             })]
+                           })]
+                         });
+                         return void 0 === cU ? (0, xU.jsx)("span", {
+                           className: "StudioAiStatChip",
+                           children: hU
+                         }) : (0, xU.jsx)("button", {
+                           type: "button",
+                           className: "StudioAiStatChip",
+                           onClick: () => {
+                             cU(pU.key, EU)
+                           },
+ ... (8 more added lines; see GitHub link above)
```

#### 1565. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26633-L26647` → after: `L27214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27214) · [Before (L26633-L26647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26633-L26647)

```diff
-                     function Li(DD) {
-                       var ED;
-                       let {
-                         nextChange: aD,
-                         storageKey: mD,
-                         target: kD,
-                         checkData: vD,
-                         weeklyPlayers: nD,
-                         answerText: sD,
-                         then: ID = null,
-                         context: uD
-                       } = DD;
-                       const {
-                         t: yD
-                       } = (0, FD.H)(), SD = null === vD ? null : Ae(aD, vD, kD, uD.constantLines), CD = function(DD, ED) {
+                       function Ro(UU, pU) {
```

#### 1566. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26649-L26665` → after: `L27216-L27228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27216-L27228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27216-L27228) · [Before (L26649-L26665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26649-L26665)

```diff
-                           cD = null === DD || void 0 === DD ? void 0 : DD.measure;
-                         "flowStep" !== (null === cD || void 0 === cD ? void 0 : cD.kind) && "progressStep" !== (null === cD || void 0 === cD ? void 0 : cD.kind) || aD.push(cD.from);
-                         const mD = null === ED || void 0 === ED ? void 0 : ED.problem;
-                         return "flowStep" !== (null === mD || void 0 === mD ? void 0 : mD.kind) && "progressStep" !== (null === mD || void 0 === mD ? void 0 : mD.kind) || aD.includes(mD.from) || aD.push(mD.from), aD
-                       }(SD, vD).join("\n"), jD = (0, cD.useMemo)((() => "" === CD ? oi : CD.split("\n")), [CD]), VD = null !== SD && null !== vD && uD.isOlder ? wt(SD, vD, nD) : null, {
-                         isKid: eD
-                       } = uD, bD = WM(aD.title, lF(aD), aD.code, null === vD || void 0 === vD ? void 0 : vD.deaths), WD = null !== SD ? Je(aD) : eD ? Je(aD, !0) : aD, MD = eD && null === SD ? function(DD, ED) {
-                         const aD = DD.steps[DD.steps.length - 1];
-                         if (void 0 === aD || DD.steps.length < 2 || aD.children.length > 0 || !ED(aD.text)) return null;
-                         const cD = DD.blocks.flatMap((DD => {
-                           if ("list" !== DD.kind || !DD.items.includes(aD)) return [DD];
-                           const ED = DD.items.filter((DD => DD !== aD));
-                           return 0 === ED.length ? [] : [{
-                             ...DD,
-                             items: ED
-                           }]
- ... (1 more removed lines; see GitHub link above)
+                           EU = UU.replace(ro, ((UU, pU) => To.test(pU) ? UU : pU.startsWith("[[") && pU.endsWith("]]") && null !== ka(pU.slice(2, -2)) ? pU : (aU.push(UU), fo + String.fromCharCode(Wo + aU.length - 1)))),
+                           cU = wa(pU ? EU.replace(hv, ((UU, pU, aU, EU, cU, XU, dU, HU, sU, hU, DU, vU) => {
+                             var AU;
+                             if (/\b(?:the|a|an|its|their|your|my)\s+$/i.test(vU.slice(0, DU)) || Dv.test(aU) || void 0 !== dU && vv.test(aU) || Av.test(vU.slice(DU + UU.length).replace(/^`/, ""))) return UU;
+                             const nU = Kv(Number((null !== (AU = null !== cU && void 0 !== cU ? cU : dU) && void 0 !== AU ? AU : "").replace(/,/g, "")), null !== XU && void 0 !== XU ? XU : HU, Number(sU.replace(/,/g, "")), hU);
+                             if (null === nU) return UU;
+                             const [MU, KU] = nU, VU = pU.toLowerCase();
+                             if (!Number.isFinite(MU) || !Number.isFinite(KU) || MU === KU) return UU;
+                             const bU = VU in Ev ? KU > MU ? Ev[VU] : void 0 : KU < MU ? cv[VU] : void 0;
+                             return void 0 === bU ? UU : `${Cv(bU,pU)}${UU.slice(pU.length)}`
+                           })) : EU);
+                         if (0 === aU.length) return cU;
+                         const XU = UU => UU.replace(qo, ((UU, pU) => aU[pU.charCodeAt(0) - Wo]));
```

#### 1567. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26667-L26672` → after: `L27230-L27234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27230-L27234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27230-L27234) · [Before (L26667-L26672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26667-L26672)

```diff
-                           nextChange: {
-                             ...DD,
-                             blocks: cD,
-                             steps: DD.steps.slice(0, -1)
-                           },
-                           check: aD
+                           parts: cU.parts.map((UU => "text" === UU.kind ? {
+                             kind: "text",
+                             text: XU(UU.text)
+                           } : UU)),
+                           unknown: cU.unknown.map(XU)
```

#### 1568. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26674-L26682` → after: `L27236-L27273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27236-L27273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27236-L27273) · [Before (L26674-L26682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26674-L26682)

```diff
-                       }(WD, Be) : null, {
-                         nextChange: AD,
-                         origins: PD
-                       } = eD ? function(DD) {
-                         const ED = DD.code,
-                           aD = new Map;
-                         if (null === ED || "" === ED.trim()) return {
-                           nextChange: DD,
-                           origins: aD
+                       }
+ 
+                       function Fo(UU) {
+                         return Ro(UU, !1).parts.map((UU => "text" === UU.kind ? UU.text : "")).join("")
+                       }
+                       const Po = /(\*\*|__)(?=\S)((?:(?!\1)[^\n])*?\[\[[^\]\n]+\]\](?:(?!\1)[^\n])*?)\1|\*(?=[^\s*])([^*\n]*?\[\[[^\]\n]+\]\][^*\n]*?)\*(?![*\w])/g;
+ 
+                       function Io(UU) {
+                         return void 0 === UU[3] || !(0, od.c)(UU, "*\\w")
+                       }
+ 
+                       function Zo(UU) {
+                         const pU = [...UU.matchAll(ro)].map((UU => [UU.index, UU.index + UU[0].length]));
+                         return (0, od.x)(UU, Po, Io, (UU => {
+                           const [aU, EU, cU, XU] = UU;
+                           if (pU.some((pU => {
+ ... (22 more added lines; see GitHub link above)
```

#### 1569. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26684-L26702` → after: `L27275-L27289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27275-L27289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27275-L27289) · [Before (L26684-L26702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26684-L26702)

```diff
-                         let cD = !1;
-                         const mD = DD.blocks.map((DD => {
-                           if ("list" !== DD.kind) return DD;
-                           const mD = [];
-                           let kD = null;
-                           for (const TD of DD.items)
-                             if (null !== kD && NK(TD, ED)) {
-                               const DD = {
-                                 ...mD[kD.index],
-                                 text: tK(mD[kD.index].text, TD.text)
-                               };
-                               aD.delete(mD[kD.index]), aD.set(DD, kD.origin), mD[kD.index] = DD, cD = !0
-                             } else mD.push(TD), kD = 0 === TD.children.length && GK(TD, ED) ? {
-                               index: mD.length - 1,
-                               origin: TD
-                             } : null;
- ... (3 more removed lines; see GitHub link above)
+                         return XU.flatMap(((UU, EU) => {
+                           if ("stat" === UU.kind) {
+                             var sU, hU, DU;
+                             const vU = null === (sU = aU.checkData) || void 0 === sU ? void 0 : sU.loggedValues,
+                               AU = hH.has(UU.link.key) ? lH(HU(EU), dU(EU + 1, XU.length) + cU, aU.worldCode, vU) : null,
+                               nU = null === AU || "heatmap" !== UU.link.key ? AU : sH(MH(AU, null === (hU = aU.checkData) || void 0 === hU ? void 0 : hU.heatmapEvents), vU),
+                               MU = null !== nU || "heatmap" !== UU.link.key ? nU : nY(CH(HU(EU), dU(EU + 1, XU.length) + cU), {
+                                 heatmapEvents: null === (DU = aU.checkData) || void 0 === DU ? void 0 : DU.heatmapEvents,
+                                 loggedValues: vU
+                               });
+                             return [(0, xU.jsx)(Co, {
+                               link: UU.link,
+                               context: aU,
+                               selection: MU
+                             }, `${pU}stat-${EU}`)]
```

#### 1570. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26704-L26769` → after: `L27291-L27304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27291-L27304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27291-L27304) · [Before (L26704-L26769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26704-L26769)

```diff
-                         }));
-                         if (!cD) return {
-                           nextChange: DD,
-                           origins: aD
-                         };
-                         const kD = mD.flatMap((DD => "list" === DD.kind ? DD.items : []));
-                         return {
-                           nextChange: {
-                             ...DD,
-                             blocks: mD,
-                             steps: kD
-                           },
-                           origins: aD
-                         }
-                       }(null !== (ED = null === MD || void 0 === MD ? void 0 : MD.nextChange) && void 0 !== ED ? ED : WD) : {
-                         nextChange: WD,
- ... (50 more removed lines; see GitHub link above)
+                           return bo(UU.text, `${pU}${EU}`, aU)
+                         }))
+                       }
+ 
+                       function zo(UU) {
+                         let {
+                           fewPlayers: pU,
+                           t: aU
+                         } = UU;
+                         return (0, xU.jsxs)("span", {
+                           className: "StudioAiGuessMark",
+                           title: aU("Nothing in your Studio data says why players do this: test it before building on it"),
+                           children: [(0, xU.jsx)(fU.d, {
+                             name: "circle-question",
```

#### 1571. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26771-L26783` → after: `L27306-L27311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27306-L27311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27306-L27311) · [Before (L26771-L26783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26771-L26783)

```diff
-                           }), (0, QD.jsxs)("span", {
-                             className: "StudioAiNextChangeHeading",
-                             children: [null === AD.title ? yD(mn) : `${yD(mn)}:`, null !== AD.title && (0, QD.jsxs)("span", {
-                               className: "StudioAiNextChangeTitle",
-                               children: [" ", bi(AD.title, uD)]
-                             })]
-                           }), KD > 0 && (0, QD.jsx)("span", {
-                             className: TD()("StudioAiNextChangeProgress", {
-                               StudioAiNextChangeProgressDone: HD === KD
-                             }),
-                             children: `${HD}/${KD}`
-                           })]
-                         }), XD, null !== bD && (0, QD.jsx)(xi, {
+                           }), null === pU ? aU("Studio has no data on this: a guess") : `${aU("Only")} ${pU} ${aU("players so far: a guess")}`]
+                         })
+                       }
+ 
+                       function Bo(UU) {
+                         let {
```

#### 1572. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26787-L26797` → after: `L27314-L27321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27314-L27321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27314-L27321) · [Before (L26787-L26797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26787-L26797)

```diff
-                         }), (0, QD.jsx)(Yi, {
-                           code: AD.code,
-                           where: AD.where,
-                           title: AD.title,
-                           cardText: lF(AD),
-                           steps: jD,
-                           context: uD
-                         }), null !== JD && (0, QD.jsxs)("p", {
-                           className: "StudioAiNextChangeTarget",
-                           children: [(0, QD.jsx)(wD.e, {
-                             name: "crosshairs",
+                         } = UU;
+                         return (0, xU.jsxs)("span", {
+                           className: dU()("StudioAiConstantCheck", {
+                             StudioAiConstantCheckDirection: "direction" === pU.kind
+                           }),
+                           title: `${aU("What your code says")}: ${pU.hint}`,
+                           children: [(0, xU.jsx)(fU.d, {
+                             name: "direction" === pU.kind ? "triangle-exclamation" : "circle-info",
```

#### 1573. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26799-L26810` → after: `L27323-L27348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27323-L27348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27323-L27348) · [Before (L26799-L26810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26799-L26810)

```diff
-                           }), (0, QD.jsxs)("span", {
-                             children: [bi(Dj(JD), uD), null !== RD && (0, QD.jsxs)(QD.Fragment, {
-                               children: [" ", (0, QD.jsx)(ci, {
-                                 link: RD,
-                                 context: uD
-                               })]
-                             }), !eD && null !== kD && (rD || JD !== AD.target) && (0, QD.jsxs)(QD.Fragment, {
-                               children: [" ", (0, QD.jsx)(ri, {
-                                 target: kD,
-                                 text: JD,
-                                 t: yD
-                               })]
+                           }), Yo(pU.text)]
+                         })
+                       }
+ 
+                       function uo(UU) {
+                         let {
+                           note: pU,
+                           t: aU
+                         } = UU;
+                         const {
+                           claim: EU
+                         } = pU;
+                         let cU;
+                         if ("noData" === EU.kind) cU = aU("Studio has no data for this spot");
+                         else if ("loggingOnly" === EU.kind) cU = (0, xU.jsxs)(xU.Fragment, {
+                           children: [aU("Studio only sees"), " ", (0, xU.jsx)("code", {
+ ... (10 more added lines; see GitHub link above)
```

#### 1574. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26812-L26816` → after: `L27350-L27356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27350-L27356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27350-L27356) · [Before (L26812-L26816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26812-L26816)

```diff
-                           })]
-                         }), null !== VD && (0, QD.jsxs)("p", {
-                           className: "StudioAiEffectSize",
-                           children: [(0, QD.jsx)(wD.e, {
-                             name: "user-plus",
+                           })
+                         }
+                         return (0, xU.jsxs)("span", {
+                           className: "StudioAiGuessMark",
+                           title: aU("Checked against your Studio heatmaps"),
+                           children: [(0, xU.jsx)(fU.d, {
+                             name: "location-xmark",
```

#### 1575. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26818-L26832` → after: `L27358-L27378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27358-L27378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27358-L27378) · [Before (L26818-L26832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26818-L26832)

```diff
-                           }), (0, QD.jsx)("span", {
-                             children: (0, QD.jsx)(Bi, {
-                               parts: ko(Gt(VD, yD, sD), mo(uD.worldCode, yD)),
-                               context: uD
-                             })
-                           })]
-                         }), null !== SD && (0, QD.jsx)(Ri, {
-                           plan: SD,
-                           context: uD
-                         }), null !== MD && (0, QD.jsx)(Ji, {
-                           children: bi(Dj(MD.check.text), uD)
-                         }), null !== ID && (0, QD.jsxs)("p", {
-                           className: "StudioAiNextChangeThen",
-                           children: [(0, QD.jsx)(wD.e, {
-                             name: "lightbulb",
+                           }), cU]
+                         })
+                       }
+ 
+                       function Yo(UU) {
+                         return UU.split("`").map(((UU, pU) => pU % 2 === 1 ? (0, xU.jsx)("code", {
+                           children: UU
+                         }, pU) : UU))
+                       }
+ 
+                       function No(UU) {
+                         let {
+                           note: pU,
+                           isKid: aU,
+                           t: EU
+                         } = UU;
+ ... (5 more added lines; see GitHub link above)
```

#### 1576. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26834-L26841` → after: `L27380-L27382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27380-L27382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27380-L27382) · [Before (L26834-L26841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26834-L26841)

```diff
-                           }), (0, QD.jsxs)("span", {
-                             children: [(0, QD.jsxs)("strong", {
-                               children: [yD("Then"), ":"]
-                             }), " ", bi(ID, uD)]
-                           })]
-                         })]
-                       })
-                     }
+                           }), aU ? `${pU.from} ${EU("also leads to")} ${pU.other}, ${EU("so players who didn't get to")} ${pU.to} ${EU("may have gone there instead")}.` : `${pU.from} ${EU("also leads on to")} ${pU.other} (${pU.otherShare}% ${EU("of its players")}), ${EU("so the") … [truncated]
+                         })
+                       }
```

#### 1577. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26843-L26857` → after: `L27384-L27455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27384-L27455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27384-L27455) · [Before (L26843-L26857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26843-L26857)

```diff
-                     function xi(DD) {
-                       let {
-                         check: ED,
-                         isKid: aD,
-                         t: cD
-                       } = DD;
-                       const mD = Math.round(10 * ED.minutes) / 10,
-                         kD = 1 === mD ? cD("in the first minute") : mD < 1 ? cD("this early") : `${cD("in the first")} ${mD} ${cD("minutes")}`,
-                         TD = (Math.round(ED.earliest.timeMs / 6e4 * 10) / 10).toFixed(1);
-                       return (0, QD.jsx)(Ui, {
-                         icon: "skull",
-                         className: "StudioAiDeathFixCheck",
-                         children: aD ? `${cD("Nobody dies")} ${kD} ${cD("in your game, so this may not help")}.` : `${cD("Studio sees no deaths")} ${kD} (${cD("the earliest")}, ${ED.earliest.name}, ${cD("comes at")} ${TD} ${cD("min on average")}), ${cD("so this may not be why pla … [truncated]
-                       })
-                     }
+                       function Lo(UU, pU) {
+                         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pU.bumpNotes;
+                         const cU = XA(UU, pU.constantDirections, pU.constantRoles, pU.isKid),
+                           XU = lB(UU, pU.constantGoals, pU.turnedGoals, pU.isKid).filter((UU => "direction" !== UU.kind || !cU.some((pU => "direction" === pU.kind && pU.name === UU.name && pU.at === UU.at)))),
+                           dU = new Set,
+                           HU = [...Zx(UU, aU).map(((aU, cU) => {
+                             let {
+                               at: XU,
+                               note: HU
+                             } = aU;
+                             const sU = /^\s*\[\[[^\]\n]{1,80}\]\]([.!?;])/.exec(UU.slice(XU));
+                             return null !== sU && dU.add(XU + sU[0].length - 1), {
+                               at: XU,
+                               node: (0, xU.jsxs)(EU.Fragment, {
+                                 children: [(0, xU.jsx)(Vo, {
+                                   note: HU,
+ ... (56 more added lines; see GitHub link above)
```

#### 1578. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26859-L26885` → after: `L27457-L27510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27457-L27510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27457-L27510) · [Before (L26859-L26885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26859-L26885)

```diff
-                     function ii(DD) {
-                       var ED, aD, cD, mD;
-                       let {
-                         nextChange: kD,
-                         target: TD,
-                         context: vD
-                       } = DD;
-                       const {
-                         t: nD
-                       } = (0, FD.H)(), sD = kD.blocks.flatMap((DD => {
-                         var ED, aD;
-                         return "list" === DD.kind ? [null !== (ED = null === (aD = DD.items[0]) || void 0 === aD ? void 0 : aD.text) && void 0 !== ED ? ED : ""] : "paragraph" === DD.kind ? [DD.text] : []
-                       }))[0], ID = null !== (ED = null !== (aD = null !== (cD = null !== (mD = kD.title) && void 0 !== mD ? mD : null === TD ? null : qi(TD, nD)) && void 0 !== cD ? cD : kD.target) && void 0 !== aD ? aD : sD) && void 0 !== ED ? ED : null;
-                       return (0, QD.jsxs)("p", {
-                         className: "StudioAiNextChangePeek",
-                         children: [(0, QD.jsx)(wD.e, {
- ... (11 more removed lines; see GitHub link above)
+                       function Go(UU) {
+                         const pU = [...UU.matchAll(/`([^`\n]+)`/g)].map((UU => {
+                           let [, pU] = UU;
+                           return pU
+                         }));
+                         return 0 === pU.length ? null : pU.join("\n")
+                       }
+ 
+                       function So(UU) {
+                         let {
+                           text: pU,
+                           context: aU
+                         } = UU;
+                         const {
+                           t: cU,
+                           worldCode: XU
+ ... (38 more added lines; see GitHub link above)
```

#### 1579. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26887-L26916` → after: `L27512-L27522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27512-L27522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27512-L27522) · [Before (L26887-L26916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26887-L26916)

```diff
-                     function fi(DD) {
-                       let {
-                         code: ED,
-                         t: aD
-                       } = DD;
-                       const [mD, kD] = (0, cD.useState)(!1);
-                       return (0, cD.useEffect)((() => {
-                         if (!mD) return;
-                         const DD = setTimeout((() => {
-                           kD(!1)
-                         }), zi);
-                         return () => {
-                           clearTimeout(DD)
-                         }
-                       }), [mD]), (0, QD.jsxs)("button", {
-                         type: "button",
- ... (14 more removed lines; see GitHub link above)
+                       function jo(UU) {
+                         let {
+                           command: pU,
+                           t: aU
+                         } = UU;
+                         return (0, xU.jsxs)(xU.Fragment, {
+                           children: [aU("Your game has no"), " ", (0, xU.jsx)("code", {
+                             children: pU
+                           }), " ", aU("command yet"), "."]
+                         })
+                       }
```

#### 1580. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26918-L26938` → after: `L27524-L27536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27524-L27536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27524-L27536) · [Before (L26918-L26938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26918-L26938)

```diff
-                     function li(DD) {
-                       let {
-                         line: ED,
-                         isGentle: aD,
-                         t: cD
-                       } = DD;
-                       const mD = aD ? bn.l.get(ED.callback) : void 0;
-                       return (0, QD.jsxs)("div", {
-                         className: "StudioAiTrackLine",
-                         children: [(0, QD.jsxs)("div", {
-                           className: "StudioAiTrackLineHeader",
-                           children: [void 0 === mD ? (0, QD.jsxs)("span", {
-                             children: [cD("Paste as the first line inside"), " ", (0, QD.jsx)("code", {
-                               children: ED.callback
-                             })]
-                           }) : (0, QD.jsxs)("span", {
- ... (5 more removed lines; see GitHub link above)
+                       function eo(UU) {
+                         let {
+                           command: pU,
+                           t: aU
+                         } = UU;
+                         return (0, xU.jsxs)("span", {
+                           className: "StudioAiMissingCommand",
+                           title: aU(io),
+                           children: [(0, xU.jsx)(fU.d, {
+                             name: "triangle-exclamation",
+                             "aria-hidden": !0
+                           }), " ", (0, xU.jsx)(jo, {
+                             command: pU,
```

#### 1581. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26941-L26947` → after: `L27539-L27540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27539-L27540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27539-L27540) · [Before (L26941-L26947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26941-L26947)

```diff
-                         }), (0, QD.jsx)("pre", {
-                           children: (0, QD.jsx)("code", {
-                             children: ED.code
-                           })
-                         })]
-                       })
-                     }
+                         })
+                       }
```

#### 1582. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26949-L26967` → after: `L27542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27542) · [Before (L26949-L26967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26949-L26967)

```diff
-                     function Yi(DD) {
-                       var ED, aD, mD, kD, TD, vD, nD, sD, ID, uD, yD, SD, CD;
-                       let {
-                         code: FD,
-                         where: jD,
-                         title: VD,
-                         cardText: eD,
-                         steps: bD = oi,
-                         context: WD
-                       } = DD;
-                       const {
-                         t: MD,
-                         codeNames: AD,
-                         constantLines: PD,
-                         constantDirections: ND,
-                         worldCode: GD,
- ... (3 more removed lines; see GitHub link above)
+                       function Qo(UU) {
```

#### 1583. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26969-L27010` → after: `L27544-L27566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27544-L27566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27544-L27566) · [Before (L26969-L27010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L26969-L27010)

```diff
-                         return null !== (DD = eA(FD, jD, GD)) && void 0 !== DD ? DD : function(DD, ED, aD, cD) {
-                           var mD, kD;
-                           const TD = null === aD ? null : Bx.exec(aD);
-                           if (null === TD || null === DD || null === ED || null === cD || void 0 === cD || void 0 === cD.declaredNames) return null;
-                           const vD = null !== (mD = Jx[TD[1].toLowerCase()]) && void 0 !== mD ? mD : Number(TD[1]),
-                             nD = Cu(DD);
-                           if (vD < 1 || DD.length > fk.r || Px.test(ED) || /\b(?:if|for|while|now|function|setTimeout|setInterval)\b|=>/.test(nD)) return null;
-                           const sD = DD.split(/\n|;(?=\s*api\b)/).map((DD => DD.trim())).filter((DD => "" !== DD)),
-                             ID = new Set(sD.map((DD => {
-                               var ED, aD;
-                               return null !== (ED = null === (aD = Rx.exec(DD)) || void 0 === aD ? void 0 : aD[1]) && void 0 !== ED ? ED : null
-                             }))),
-                             uD = 1 === ID.size ? [...ID][0] : null,
-                             yD = fx(ED, cD),
-                             SD = null !== (kD = ED.match(/\b(?:on[A-Z]\w*|tick)\b/g)) && void 0 !== kD ? kD : [],
-                             CD = [...yD, ...SD].every((DD => ox.has(DD))) && new Set([...yD, ...SD]).size <= 1,
- ... (26 more removed lines; see GitHub link above)
+                         let {
+                           given: aU,
+                           t: EU
+                         } = UU;
+                         return (0, xU.jsxs)("span", {
+                           className: "StudioAiAlreadyGiven",
+                           title: null !== (pU = aU.line) && void 0 !== pU ? pU : `"${aU.text}"`,
+                           children: [(0, xU.jsx)(fU.d, {
+                             name: "layer-group",
+                             "aria-hidden": !0
+                           }), " ", EU("Your code already gives this in"), " ", (0, xU.jsx)("code", {
+                             children: aU.where
+                           })]
+                         })
+                       }
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 1584. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27014-L27112` → after: `L27570-L27572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27570-L27572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27570-L27572) · [Before (L27014-L27112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27014-L27112)

```diff
-                             return ED === SD
-                           }));
-                         if (void 0 === CD || null === ED || ED.length > fk.r) return null;
-                         const FD = Cu(ED),
-                           jD = new Set([...null !== (kD = CD.params) && void 0 !== kD ? kD : [], ...null !== (TD = CD.idNames) && void 0 !== TD ? TD : [], ...null !== (vD = null === (nD = CD.body) || void 0 === nD ? void 0 : nD.locals) && void 0 !== vD ? vD : []]),
-                           VD = aD.events.flatMap((DD => {
-                             var ED, cD, mD;
-                             const kD = xx(DD),
-                               TD = null !== (ED = null === (cD = DD.numberExpression) || void 0 === cD ? void 0 : cD.trim()) && void 0 !== ED ? ED : "",
-                               vD = null === kD ? void 0 : (null !== (mD = aD.functions) && void 0 !== mD ? mD : []).find((DD => DD.name === kD[kD.length - 1])),
-                               nD = /^[A-Za-z_$][\w$]*$/.test(TD) && !jD.has(TD) && Ku(FD, TD) && !tu(FD, TD) && !aD.constants.some((DD => DD.name === TD));
-                             return null !== kD && kD.length >= 2 && kD[0] === CD.name && void 0 !== vD && vD.params.includes(TD) && nD ? [{
-                               name: vD.name,
-                               event: DD.eventType
-                             }] : []
-                           }));
- ... (83 more removed lines; see GitHub link above)
+                             return `"${pU}"`
+                           })), EU),
+                           XU = pU.every((UU => {
```

#### 1585. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27114` → after: `L27574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27574) · [Before (L27114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27114)

```diff
-                               line: ED
+                               isPlace: pU
```

#### 1586. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27117-L27145` → after: `L27577-L27681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27577-L27681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27577-L27681) · [Before (L27117-L27145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27117-L27145)

```diff
-                           })),
-                           join: ED.flatMap((DD => {
-                             let {
-                               joinLine: ED
-                             } = DD;
-                             return void 0 === ED ? [] : [ED]
-                           }))
-                         }
-                       }), [XD, RD, oD, BD, GD, LD]), mE = null === EE ? dD : 0 === cE.top.length ? MD("Paste at the bottom of your World Code") : cE.join.length > 0 ? MD("Paste the lines above where they say, and this at the bottom of your World Code") : 1 === cE.top.length ? MD( … [truncated]
-                         const DD = null !== XD ? XD.unresolved : ou(oD, BD, GD, LD);
-                         return null === EE ? DD : DD.filter((DD => !EE.params.includes(DD)))
-                       }), [XD, oD, BD, GD, LD, EE]), TE = null === lD && null === hD && 0 === UD.length && 0 === YD.length && (null !== XD || 0 === kE.length) && !zD, vE = TE && (null === (null === RD || void 0 === RD ? void 0 : RD.once) || null !== (null === RD || void 0 === RD  … [truncated]
-                         if (null === ED.test) return DD;
-                         const aD = rM(DD),
-                           cD = oM(DD, aD);
-                         if (null !== cD && null !== cD.cond) {
- ... (13 more removed lines; see GitHub link above)
+                           }));
+                         return (0, xU.jsxs)("span", {
+                           className: "StudioAiInventedName",
+                           title: EU("Studio checks names against your code, events and description; it can't see your map"),
+                           children: [(0, xU.jsx)(fU.d, {
+                             name: "location-xmark",
+                             "aria-hidden": !0
+                           }), " ", aU ? `${EU("Studio can't find")} ${cU} ${EU("in your game")}: ${EU(XU?"use your own place's name":"use one your game has")}.` : `${EU("Is")} ${cU} ${EU("in your game? If not, use one that is.")}`]
+                         })
+                       }
+ 
+                       function Jo(UU) {
+                         let {
+                           awarded: pU,
+                           isOlder: aU,
+                           t: EU
+ ... (89 more added lines; see GitHub link above)
```

#### 1587. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27147-L27168` → after: `L27683-L27794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27683-L27794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27683-L27794) · [Before (L27147-L27168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27147-L27168)

```diff
-                       }(nE.after, sE) : IE ? null : vE && null === EE ? Yt(GP(OD, dD, GD, eD), eD, GD) : null), [nE, sE, IE, vE, EE, OD, dD, GD, eD]), yE = null !== (TD = null === XD || void 0 === XD ? void 0 : XD.added) && void 0 !== TD ? TD : null, SE = (0, cD.useMemo)((() => n … [truncated]
-                         ["unmadeNames", null !== XD && kE.length > 0],
-                         ["undefinedPlayerId", null !== hD],
-                         ["repeats", !0 === (null === RD || void 0 === RD ? void 0 : RD.repeats) && null === nE],
-                         ["missingGlobal", null !== lD],
-                         ["unknownApi", UD.length > 0],
-                         ["undefinedCalls", YD.length > 0],
-                         ["unbalanced", !DE],
-                         ["missingCommands", pD.length > 0],
-                         ["joinTiming", zD],
-                         ["alreadyDone", null !== xD],
-                         ["leftOut", (null !== (vD = null === JD || void 0 === JD ? void 0 : JD.leftOut.length) && void 0 !== vD ? vD : 0) > 0],
-                         ["alreadySaid", null !== iD],
-                         ["inventedNames", ZD.length > 0]
-                       ].find((DD => {
-                         let [, ED] = DD;
- ... (6 more removed lines; see GitHub link above)
+                       }
+ 
+                       function oo(UU, pU, aU) {
+                         let cU = 0;
+                         return UU.map(((UU, XU) => {
+                           if ("list" !== UU.kind || !UU.ordered) return cU = 0, ko(UU, XU, pU);
+                           XU === (null === aU || void 0 === aU ? void 0 : aU.index) && (cU = aU.count);
+                           const dU = cU + 1;
+                           return cU += UU.items.length, (0, xU.jsx)(EU.Fragment, {
+                             children: yo(UU.items, !0, pU, dU)
+                           }, XU)
+                         }))
+                       }
+ 
+                       function go(UU, pU) {
+                         return oo((0, bC.D)(UU), pU)
+ ... (96 more added lines; see GitHub link above)
```

#### 1588. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27170-L27199` → after: `L27796-L27935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27796-L27935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27796-L27935) · [Before (L27170-L27199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27170-L27199)

```diff
-                         if (null === DD || null === ED || null === aD || void 0 === aD || "" === DD.trim()) return null;
-                         if ((null !== (cD = ED.match(/\([^()]*\)/g)) && void 0 !== cD ? cD : []).some((DD => !kH.test(DD))) || mH.test(ED) || NP(DD)) return null;
-                         const mD = PP(ED, aD),
-                           kD = null === mD || void 0 === mD ? void 0 : mD.body.last;
-                         if (null === mD || void 0 === kD) return null;
-                         const TD = Cu(DD);
-                         return (0, lk.g)(TD, /return(?![\w$])/, lk.l).length > 0 || mD.body.locals.some((DD => Ku(TD, DD) && !tu(TD, DD))) ? null : {
-                           name: mD.name,
-                           after: kD,
-                           shown: TH(kD.text)
-                         }
-                       }(OD, dD, GD)), [nE, uE, IE, OD, dD, GD]), eE = DD => {
-                         const ED = DD === dD ? VE : null,
-                           aD = DD === dD && null !== rD && dD === rD.name ? rD : null;
-                         return null === DD ? null : (0, QD.jsxs)("p", {
-                           className: "StudioAiNextChangeWhere",
- ... (14 more removed lines; see GitHub link above)
+                         let {
+                           nextChange: aU,
+                           storageKey: cU,
+                           target: XU,
+                           checkData: HU,
+                           weeklyPlayers: sU,
+                           answerText: hU,
+                           then: DU = null,
+                           context: vU
+                         } = UU;
+                         const {
+                           t: AU
+                         } = (0, KU.J)(), nU = null === HU ? null : xf(aU, HU, XU, vU.constantLines), MU = Fk(nU, HU).join("\n"), VU = (0, EU.useMemo)((() => "" === MU ? Eg : MU.split("\n")), [MU]), bU = null !== nU && null !== HU && vU.isOlder ? FB(nU, HU, sU) : null, {
+                           isKid: CU
+                         } = vU, rU = PF(aU.title, BC(aU), aU.code, null === HU || void 0 === HU ? void 0 : HU.deaths), TU = null !== nU ? Jf(aU) : CU ? Jf(aU, !0) : aU, WU = CU && null === nU ? tu(TU, tf) : null, {
+                           nextChange: qU,
+ ... (124 more added lines; see GitHub link above)
```

#### 1589. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27203-L27207` → after: `L27939-L27944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27939-L27944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27939-L27944) · [Before (L27203-L27207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27203-L27207)

```diff
-                       }, bE = null === XD && kE.length > 0 || YD.length > 0 || null !== lD || null !== hD && null === hD.alias, WE = ZD.length > 0 && FE("inventedNames") ? (0, QD.jsx)("p", {
-                         className: "StudioAiNextChangeCodeCheck",
-                         children: (0, QD.jsx)(Ni, {
-                           names: ZD,
-                           isOlder: WD.isOlder,
+                       }
+ 
+                       function Xg(UU) {
+                         let {
+                           check: pU,
+                           isKid: aU,
```

#### 1590. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27210-L27217` → after: `L27955-L28019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27955-L28019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L27955-L28019) · [Before (L27210-L27217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27210-L27217)

```diff
-                       }) : null;
-                       return null === OD || tD && bE ? (0, QD.jsxs)(QD.Fragment, {
-                         children: [WE, eE(dD)]
-                       }) : (0, QD.jsxs)(QD.Fragment, {
-                         children: [cE.top.length > 0 && (0, QD.jsx)(vz, {
-                           top: cE.top,
-                           join: cE.join,
-                           isKid: tD,
+                       }
+ 
+                       function dg(UU) {
+                         var pU, aU, EU, cU;
+                         let {
+                           nextChange: XU,
+                           target: dU,
+                           context: HU
+                         } = UU;
+                         const {
+                           t: sU
+                         } = (0, KU.J)(), hU = XU.blocks.flatMap((UU => {
+                           var pU, aU;
+                           return "list" === UU.kind ? [null !== (pU = null === (aU = UU.items[0]) || void 0 === aU ? void 0 : aU.text) && void 0 !== pU ? pU : ""] : "paragraph" === UU.kind ? [UU.text] : []
+                         }))[0], DU = null !== (pU = null !== (aU = null !== (EU = null !== (cU = XU.title) && void 0 !== cU ? cU : null === dU ? null : wo(dU, sU)) && void 0 !== EU ? EU : XU.target) && void 0 !== aU ? aU : hU) && void 0 !== pU ? pU : null;
+                         return (0, xU.jsxs)("p", {
+ ... (49 more added lines; see GitHub link above)
```

#### 1591. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27219-L27220` → after: `L28021-L28024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28021-L28024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28021-L28024) · [Before (L27219-L27220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27219-L27220)

```diff
-                         }), (0, QD.jsxs)("div", {
-                           className: "StudioAiTrackLine StudioAiNextChangeCode",
+                         } = UU;
+                         const cU = aU ? AD.s.get(pU.callback) : void 0;
+                         return (0, xU.jsxs)("div", {
+                           className: "StudioAiTrackLine",
```

#### 1592. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27223-L27227` → after: `L28027-L28034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28027-L28034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28027-L28034) · [Before (L27223-L27227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27223-L27227)

```diff
-                             children: [(0, QD.jsxs)("span", {
-                               children: [(0, QD.jsx)(wD.e, {
-                                 name: "terminal",
-                                 "aria-hidden": !0
-                               }), " ", MD("Code")]
+                             children: [void 0 === cU ? (0, xU.jsxs)("span", {
+                               children: [EU("Paste as the first line inside"), " ", (0, xU.jsx)("code", {
+                                 children: pU.callback
+                               })]
+                             }) : (0, xU.jsxs)("span", {
+                               children: [EU("Paste as the first line inside"), " ", EU("the code that runs"), " ", cU, " (", (0, xU.jsx)("code", {
+                                 children: pU.callback
+                               }), ")"]
```

#### 1593. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27229` → after: `L28036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28036) · [Before (L27229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27229)

```diff
-                               code: null !== (uD = null !== (yD = null === EE || void 0 === EE ? void 0 : EE.code) && void 0 !== yD ? yD : sE) && void 0 !== uD ? uD : OD,
+                               code: pU.code,
```

#### 1594. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27234` → after: `L28041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28041) · [Before (L27234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27234)

```diff
-                               children: Ox(null !== (SD = null !== (CD = null === EE || void 0 === EE ? void 0 : EE.code) && void 0 !== CD ? CD : sE) && void 0 !== SD ? SD : OD, "next-change-code", WD, "pasteCode")
+                               children: pU.code
```

#### 1595. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27236-L27266` → after: `L28043-L28170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28043-L28170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28043-L28170) · [Before (L27236-L27266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27236-L27266)

```diff
-                           }), null !== RD && (0, QD.jsx)(az, {
-                             runnable: RD,
-                             young: XD,
-                             t: MD
-                           }), null === yE && null !== uE && (0, QD.jsx)(sz, {
-                             place: uE,
-                             isOpen: WD.isCodeInPlaceOpen,
-                             t: MD
-                           }), null !== SE && (0, QD.jsx)(mz, {
-                             places: SE,
-                             isOpen: WD.isCodeInPlaceOpen,
-                             t: MD
-                           }), aE.map(((DD, ED) => (0, QD.jsxs)("p", {
-                             className: "StudioAiNextChangeCodeNote",
-                             children: [(0, QD.jsx)("code", {
-                               children: DD.name
- ... (15 more removed lines; see GitHub link above)
+                           })]
+                         })
+                       }
+ 
+                       function Dg(UU) {
+                         var pU, aU, cU, XU, dU, HU, sU, hU, DU, vU, AU, nU, MU;
+                         let {
+                           code: KU,
+                           where: VU,
+                           title: bU,
+                           cardText: CU,
+                           steps: rU = Eg,
+                           context: TU
+                         } = UU;
+                         const {
+                           t: WU,
+ ... (112 more added lines; see GitHub link above)
```

#### 1596. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27276-L27310` → after: `L28173-L28176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28173-L28176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28173-L28176) · [Before (L27276-L27310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27276-L27310)

```diff
-                           }), null !== iD && FE("alreadySaid") && (0, QD.jsx)(di, {
-                             said: iD,
-                             isKid: tD,
-                             t: MD
-                           }), zD && FE("joinTiming") && fD && (0, QD.jsx)(Ui, {
-                             icon: "triangle-exclamation",
-                             title: MD("onPlayerJoin runs once, as a player joins, so it never runs this later: timed code goes in tick"),
-                             children: MD(tD ? "This runs only when a player joins, so it never happens. Put the check in tick instead." : "This runs when the player joins, so play time is still 0 here: it never fires. Check it in tick instead.")
-                           }), zD && FE("joinTiming") && !fD && (0, QD.jsx)(Ui, {
-                             icon: "hourglass-clock",
-                             title: MD("onPlayerJoin runs once, as a player joins, so it never runs this later: timed code goes in tick"),
-                             children: MD("This runs once, when a player joins")
-                           }), null !== lD && FE("missingGlobal") && (0, QD.jsxs)(Ui, {
-                             icon: "hourglass-clock",
-                             title: MD("Pasted, it stops your code: keep the time it starts and check it in tick"),
-                             children: [MD("World Code has no"), " ", (0, QD.jsx)("code", {
- ... (19 more removed lines; see GitHub link above)
+                           })
+                         }, rp = null === LU && Xp.length > 0 || yU.length > 0 || null !== tU || null !== JU && null === JU.alias, Tp = mU.length > 0 && Kp("inventedNames") ? (0, xU.jsx)("p", {
+                           className: "StudioAiNextChangeCodeCheck",
+                           children: (0, xU.jsx)(to, {
```

#### 1597. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27313-L27315` → after: `L28180-L28187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28180-L28187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28180-L28187) · [Before (L27313-L27315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27313-L27315)

```diff
-                           }), kE.length > 0 && null !== XD && FE("unmadeNames") && (0, QD.jsx)(kz, {
-                             names: kE,
-                             isOneLine: !OD.includes("\n"),
+                           })
+                         }) : null;
+                         return null === wU || PU && rp ? (0, xU.jsxs)(xU.Fragment, {
+                           children: [Tp, Cp(OU)]
+                         }) : (0, xU.jsxs)(xU.Fragment, {
+                           children: [Ep.top.length > 0 && (0, xU.jsx)(qg, {
+                             top: Ep.top,
+                             join: Ep.join,
```

#### 1598. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27318-L27335` → after: `L28190-L28209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28190-L28209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28190-L28209) · [Before (L27318-L27335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27318-L27335)

```diff
-                           }), !0 === (null === RD || void 0 === RD ? void 0 : RD.repeats) && null === nE && FE("repeats") && (0, QD.jsx)(Ui, {
-                             icon: "arrows-rotate",
-                             title: MD("Here it runs about 20 times a second: send it where something happens once, as a player joining"),
-                             children: MD("This runs many times a second")
-                           }), (FE("unknownApi") ? gi(UD, tD) : []).map((DD => (0, QD.jsx)(Dz, {
-                             name: DD,
-                             t: MD
-                           }, DD))), (FE("undefinedCalls") ? gi(YD, tD) : []).map((DD => (0, QD.jsxs)(Ui, {
-                             icon: "triangle-exclamation",
-                             title: MD("Pasted without it, this code stops your game"),
-                             children: [MD("Your game has no"), " ", (0, QD.jsx)("code", {
-                               children: DD
-                             }), ": ", MD("write it first or ask the AI Helper")]
-                           }, DD))), (FE("missingCommands") ? gi(pD, tD) : []).map((DD => (0, QD.jsx)(Ui, {
-                             icon: "triangle-exclamation",
-                             title: MD(wi),
- ... (2 more removed lines; see GitHub link above)
+                           }), (0, xU.jsxs)("div", {
+                             className: "StudioAiTrackLine StudioAiNextChangeCode",
+                             children: [(0, xU.jsxs)("div", {
+                               className: "StudioAiTrackLineHeader",
+                               children: [(0, xU.jsxs)("span", {
+                                 children: [(0, xU.jsx)(fU.d, {
+                                   name: "terminal",
+                                   "aria-hidden": !0
+                                 }), " ", WU("Code")]
+                               }), (0, xU.jsx)(sg, {
+                                 code: null !== (vU = null !== (AU = null === pp || void 0 === pp ? void 0 : pp.code) && void 0 !== AU ? AU : hp) && void 0 !== vU ? vU : wU,
+                                 t: WU
+                               })]
+                             }), (0, xU.jsx)("pre", {
+                               children: (0, xU.jsx)("code", {
+                                 children: no(null !== (nU = null !== (MU = null === pp || void 0 === pp ? void 0 : pp.code) && void 0 !== MU ? MU : hp) && void 0 !== nU ? nU : wU, "next-change-code", TU, "pasteCode")
+ ... (4 more added lines; see GitHub link above)
```

#### 1599. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27337-L27344` → after: `L28211-L28315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28211-L28315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28211-L28315) · [Before (L27337-L27344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27337-L27344)

```diff
-                             })
-                           }, DD))), WE, !DE && FE("unbalanced") && (0, QD.jsx)(Ui, {
-                             icon: "triangle-exclamation",
-                             children: MD("Check this code before pasting")
-                           }), eE("after" === (null === uE || void 0 === uE ? void 0 : uE.kind) && null === nE && null !== mE ? Ut(mE) : mE)]
-                         })]
-                       })
-                     }
+                             }), null === Ap && null !== vp && (0, xU.jsx)(Rg, {
+                               place: vp,
+                               isOpen: TU.isCodeInPlaceOpen,
+                               t: WU
+                             }), null !== np && (0, xU.jsx)(Tg, {
+                               places: np,
+                               isOpen: TU.isCodeInPlaceOpen,
+                               t: WU
+                             }), ap.map(((UU, pU) => (0, xU.jsxs)("p", {
+                               className: "StudioAiNextChangeCodeNote",
+                               children: [(0, xU.jsx)("code", {
+                                 children: UU.name
+                               }), " ", (0, xU.jsx)(Ko, {
+                                 note: UU,
+                                 t: WU
+                               })]
+ ... (89 more added lines; see GitHub link above)
```

#### 1600. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27346-L27361` → after: `L28317-L28332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28317-L28332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28317-L28332) · [Before (L27346-L27361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27346-L27361)

```diff
-                     function Ui(DD) {
-                       let {
-                         icon: ED,
-                         title: aD,
-                         className: cD,
-                         children: mD
-                       } = DD;
-                       return (0, QD.jsxs)("p", {
-                         className: TD()("StudioAiNextChangeCodeCheck", cD),
-                         title: aD,
-                         children: [(0, QD.jsx)(wD.e, {
-                           name: ED,
-                           "aria-hidden": !0
-                         }), " ", mD]
-                       })
-                     }
+                       function vg(UU) {
+                         let {
+                           icon: pU,
+                           title: aU,
+                           className: EU,
+                           children: cU
+                         } = UU;
+                         return (0, xU.jsxs)("p", {
+                           className: dU()("StudioAiNextChangeCodeCheck", EU),
+                           title: aU,
+                           children: [(0, xU.jsx)(fU.d, {
+                             name: pU,
+                             "aria-hidden": !0
+                           }), " ", cU]
+                         })
+                       }
```

#### 1601. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27363-L27365` → after: `L28334-L28336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28334-L28336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28334-L28336) · [Before (L27363-L27365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27363-L27365)

```diff
-                     function gi(DD, ED) {
-                       return ED ? DD.slice(0, 1) : DD
-                     }
+                       function Ag(UU, pU) {
+                         return pU ? UU.slice(0, 1) : UU
+                       }
```

#### 1602. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27367-L27379` → after: `L28338-L28350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28338-L28350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28338-L28350) · [Before (L27367-L27379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27367-L27379)

```diff
-                     function Zi(DD) {
-                       let {
-                         names: ED,
-                         t: aD
-                       } = DD;
-                       return (0, QD.jsx)(QD.Fragment, {
-                         children: ED.map(((DD, mD) => (0, QD.jsxs)(cD.Fragment, {
-                           children: [mD > 0 && (mD === ED.length - 1 ? ` ${aD("and")} ` : ", "), (0, QD.jsx)("code", {
-                             children: DD
-                           })]
-                         }, DD)))
-                       })
-                     }
+                       function ng(UU) {
+                         let {
+                           names: pU,
+                           t: aU
+                         } = UU;
+                         return (0, xU.jsx)(xU.Fragment, {
+                           children: pU.map(((UU, cU) => (0, xU.jsxs)(EU.Fragment, {
+                             children: [cU > 0 && (cU === pU.length - 1 ? ` ${aU("and")} ` : ", "), (0, xU.jsx)("code", {
+                               children: UU
+                             })]
+                           }, UU)))
+                         })
+                       }
```

#### 1603. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27381-L27384` → after: `L28352-L28355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28352-L28355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28352-L28355) · [Before (L27381-L27384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27381-L27384)

```diff
-                     function Oi(DD, ED) {
-                       var aD;
-                       return DD.length <= 1 ? null !== (aD = DD[0]) && void 0 !== aD ? aD : "" : `${DD.slice(0,-1).join(", ")} ${ED("and")} ${DD[DD.length-1]}`
-                     }
+                       function Mg(UU, pU) {
+                         var aU;
+                         return UU.length <= 1 ? null !== (aU = UU[0]) && void 0 !== aU ? aU : "" : `${UU.slice(0,-1).join(", ")} ${pU("and")} ${UU[UU.length-1]}`
+                       }
```

#### 1604. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27386-L27393` → after: `L28357-L28369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28357-L28369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28357-L28369) · [Before (L27386-L27393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27386-L27393)

```diff
-                     function di(DD) {
-                       let {
-                         said: ED,
-                         isKid: aD,
-                         t: cD
-                       } = DD;
-                       if (aD) {
-                         const DD = "secondMessage" === ED.kind || "sameWords" === ED.kind && ("onPlayerJoin" === ED.where || /\bwelcome\b/i.test(ED.text));
+                       function Kg(UU) {
+                         let {
+                           said: pU,
+                           isKid: aU,
+                           t: EU
+                         } = UU;
+                         if (aU) {
+                           const UU = "secondMessage" === pU.kind || "sameWords" === pU.kind && ("onPlayerJoin" === pU.where || /\bwelcome\b/i.test(pU.text));
+                           return (0, xU.jsx)(vg, {
+                             icon: "layer-group",
+                             children: "gives" === pU.kind ? `${EU("You already give")} ${Mg(pU.items,EU)}.` : EU(UU ? "You already have this welcome message." : "You already have this message.")
+                           })
+                         }
```

#### 1605. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27396` → after: `L28372-L28382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28372-L28382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28372-L28382) · [Before (L27396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27396)

```diff
-                           children: "gives" === ED.kind ? `${cD("You already give")} ${Oi(ED.items,cD)}.` : cD(DD ? "You already have this welcome message." : "You already have this message.")
+                           children: "gives" === pU.kind ? (0, xU.jsxs)(xU.Fragment, {
+                             children: [EU("Your game already does this"), ": ", (0, xU.jsx)("code", {
+                               children: pU.where
+                             }), " ", EU("gives"), " ", Mg(pU.items, EU)]
+                           }) : (0, xU.jsxs)(xU.Fragment, {
+                             children: ["sameWords" === pU.kind ? EU("Your game already does this: your message says it") : EU("Your game already has a welcome message: change its text rather than add a second"), " ", "(", (0, xU.jsx)("code", {
+                               children: pU.where
+                             }), "): ", null === pU.line ? `"${pU.text}"` : (0, xU.jsx)("code", {
+                               children: pU.line
+                             })]
+                           })
```

#### 1606. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27429-L27442` → after: `L28386-L28398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28386-L28398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28386-L28398) · [Before (L27429-L27442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27429-L27442)

```diff
-                     function Ez(DD) {
-                       let {
-                         name: ED,
-                         alias: aD,
-                         t: cD
-                       } = DD;
-                       return (0, QD.jsxs)(Ui, {
-                         icon: "plus",
-                         className: "StudioAiNextChangeCodeAdd",
-                         children: [cD("Add this line first"), ": ", (0, QD.jsx)("code", {
-                           children: `const ${ED} = ${aD}`
-                         })]
-                       })
-                     }
+                       function Vg(UU) {
+                         let {
+                           name: pU,
+                           t: aU
+                         } = UU;
+                         return (0, xU.jsxs)(vg, {
+                           icon: "triangle-exclamation",
+                           title: aU("Pasted, this code stops at that line: ask the AI Helper which call Bloxd has for it"),
+                           children: [aU("Bloxd has no"), " ", (0, xU.jsx)("code", {
+                             children: `api.${pU}`
+                           }), ": ", aU("ask the AI Helper what to use")]
+                         })
+                       }
```

#### 1607. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27444-L27470` → after: `L28400-L28410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28400-L28410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28400-L28410) · [Before (L27444-L27470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27444-L27470)

```diff
-                     function az(DD) {
-                       let {
-                         runnable: ED,
-                         young: aD,
-                         t: mD
-                       } = DD;
-                       const {
-                         renamed: kD,
-                         loopName: TD,
-                         isBroadcast: vD,
-                         once: nD,
-                         flagNames: sD
-                       } = ED, ID = [];
-                       null !== kD && ID.push((0, QD.jsxs)(cD.Fragment, {
-                         children: [mD("Uses your callback's"), " ", (0, QD.jsx)("code", {
-                           children: kD.to
- ... (11 more removed lines; see GitHub link above)
+                       function bg(UU) {
+                         let {
+                           name: pU,
+                           alias: aU,
+                           t: EU
+                         } = UU;
+                         return (0, xU.jsxs)(vg, {
+                           icon: "plus",
+                           className: "StudioAiNextChangeCodeAdd",
+                           children: [EU("Add this line first"), ": ", (0, xU.jsx)("code", {
+                             children: `const ${pU} = ${aU}`
```

#### 1608. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27472-L27482` → after: `L28412-L28430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28412-L28430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28412-L28430) · [Before (L27472-L27482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27472-L27482)

```diff
-                         }, `young-${yD}`))
-                       }
-                       if (!0 === (null === aD || void 0 === aD ? void 0 : aD.rewrites.includes("joinGuard")) && ID.push((0, QD.jsx)(cD.Fragment, {
-                           children: mD("No check needed: this runs once each time a player joins")
-                         }, "joinGuard")), vD && ID.push((0, QD.jsx)(cD.Fragment, {
-                           children: mD("Sent to every player")
-                         }, "broadcast")), null !== nD || sD.length > 0) {
-                         const DD = null === nD || nD.isMessage;
-                         ID.push((0, QD.jsxs)(cD.Fragment, {
-                           children: [mD(DD ? "Each player sees this once" : "Each player gets this once"), !0 === (null === nD || void 0 === nD ? void 0 : nD.isOnFirstBlock) && (0, QD.jsxs)(QD.Fragment, {
-                             children: [", ", mD("on the first block they stand on")]
+                         })
+                       }
+ 
+                       function Cg(UU) {
+                         let {
+                           runnable: pU,
+                           young: aU,
+                           t: cU
+                         } = UU;
+                         const {
+                           renamed: XU,
+                           loopName: dU,
+                           isBroadcast: HU,
+                           once: sU,
+                           flagNames: hU
+                         } = pU, DU = [];
+ ... (3 more added lines; see GitHub link above)
```

#### 1609. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27484-L27497` → after: `L28432-L28468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28432-L28468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28432-L28468) · [Before (L27484-L27497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27484-L27497)

```diff
-                         }, "once"))
-                       } else null !== TD && ID.push((0, QD.jsx)(cD.Fragment, {
-                         children: mD("Runs for each player")
-                       }, "loop"));
-                       return 0 === ID.length ? null : (0, QD.jsxs)("p", {
-                         className: "StudioAiNextChangeCodeNote",
-                         children: [(0, QD.jsx)(wD.e, {
-                           name: "user-check",
-                           "aria-hidden": !0
-                         }), " ", ID.map(((DD, ED) => (0, QD.jsxs)(cD.Fragment, {
-                           children: [ED > 0 && ". ", DD]
-                         }, ED)))]
-                       })
-                     }
+                         }, "renamed"));
+                         for (const {
+                             from: AU,
+                             to: nU
+                           }
+                           of null !== (vU = null === aU || void 0 === aU ? void 0 : aU.renames) && void 0 !== vU ? vU : []) {
+                           var vU;
+                           (null === XU || void 0 === XU ? void 0 : XU.from) !== AU && DU.push((0, xU.jsxs)(EU.Fragment, {
+                             children: [cU("Uses your game's"), " ", (0, xU.jsx)("code", {
+                               children: nU
+                             })]
+                           }, `young-${AU}`))
+                         }
+                         if (!0 === (null === aU || void 0 === aU ? void 0 : aU.rewrites.includes("joinGuard")) && DU.push((0, xU.jsx)(EU.Fragment, {
+                             children: cU("No check needed: this runs once each time a player joins")
+                           }, "joinGuard")), HU && DU.push((0, xU.jsx)(EU.Fragment, {
+ ... (21 more added lines; see GitHub link above)
```

#### 1610. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27499-L27502` → after: `L28470-L28473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28470-L28473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28470-L28473) · [Before (L27499-L27502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27499-L27502)

```diff
-                     function cz(DD, ED) {
-                       const aD = [...new Set(DD)];
-                       return 1 === aD.length ? `${ED("line")} ${aD[0]}` : `${ED("lines")} ${Oi(aD.map(String),ED)}`
-                     }
+                       function rg(UU, pU) {
+                         const aU = [...new Set(UU)];
+                         return 1 === aU.length ? `${pU("line")} ${aU[0]}` : `${pU("lines")} ${Mg(aU.map(String),pU)}`
+                       }
```

#### 1611. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27504-L27546` → after: `L28475-L28507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28475-L28507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28475-L28507) · [Before (L27504-L27546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27504-L27546)

```diff
-                     function mz(DD) {
-                       let {
-                         places: ED,
-                         isOpen: aD,
-                         t: mD
-                       } = DD;
-                       const kD = ED[0],
-                         TD = "top" === kD.kind ? kD.source : kD.at.source,
-                         vD = ED.map((DD => "top" === DD.kind ? 1 : DD.at.line));
-                       return (0, QD.jsxs)("details", {
-                         className: "StudioAiCodeInPlace",
-                         open: aD,
-                         children: [(0, QD.jsxs)("summary", {
-                           children: [(0, QD.jsx)(wD.e, {
-                             name: "file-lines",
-                             "aria-hidden": !0
- ... (27 more removed lines; see GitHub link above)
+                       function Tg(UU) {
+                         let {
+                           places: pU,
+                           isOpen: aU,
+                           t: cU
+                         } = UU;
+                         const XU = pU[0],
+                           dU = "top" === XU.kind ? XU.source : XU.at.source,
+                           HU = pU.map((UU => "top" === UU.kind ? 1 : UU.at.line));
+                         return (0, xU.jsxs)("details", {
+                           className: "StudioAiCodeInPlace",
+                           open: aU,
+                           children: [(0, xU.jsxs)("summary", {
+                             children: [(0, xU.jsx)(fU.d, {
+                               name: "file-lines",
+                               "aria-hidden": !0
+ ... (17 more added lines; see GitHub link above)
```

#### 1612. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27548-L27555` → after: `L28509-L28527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28509-L28527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28509-L28527) · [Before (L27548-L27555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27548-L27555)

```diff
-                               }, ED))), null !== DD.first && (0, QD.jsxs)("span", {
-                                 className: "StudioAiCodeInPlaceLine",
-                                 children: [(0, QD.jsx)("span", {
-                                   className: "StudioAiCodeInPlaceGutter",
-                                   children: "1"
-                                 }), (0, QD.jsx)("span", {
-                                   className: "StudioAiCodeInPlaceText",
-                                   children: DD.first
+                               }, pU) : (0, xU.jsxs)(EU.Fragment, {
+                                 children: [UU.added.map(((UU, pU) => (0, xU.jsxs)("span", {
+                                   className: "StudioAiCodeInPlaceLine StudioAiCodeInPlaceAdded",
+                                   children: [(0, xU.jsx)("span", {
+                                     className: "StudioAiCodeInPlaceGutter",
+                                     children: "+"
+                                   }), (0, xU.jsx)("span", {
+                                     className: "StudioAiCodeInPlaceText",
+                                     children: UU
+                                   })]
+                                 }, pU))), null !== UU.first && (0, xU.jsxs)("span", {
+                                   className: "StudioAiCodeInPlaceLine",
+                                   children: [(0, xU.jsx)("span", {
+                                     className: "StudioAiCodeInPlaceGutter",
+                                     children: "1"
+                                   }), (0, xU.jsx)("span", {
+ ... (3 more added lines; see GitHub link above)
```

#### 1613. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27557-L27562` → after: `L28529-L28533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28529-L28533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28529-L28533) · [Before (L27557-L27562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27557-L27562)

```diff
-                               })]
-                             }, ED)))
-                           })
-                         })]
-                       })
-                     }
+                               }, pU)))
+                             })
+                           })]
+                         })
+                       }
```

#### 1614. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27564-L27577` → after: `L28535-L28536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28535-L28536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28535-L28536) · [Before (L27564-L27577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27564-L27577)

```diff
-                     function kz(DD) {
-                       let {
-                         names: ED,
-                         isOneLine: aD,
-                         isKid: cD,
-                         t: mD
-                       } = DD;
-                       const kD = 1 === ED.length,
-                         TD = mD(kD ? aD ? "isn't in your code yet, so make it first or this line won't work." : "isn't in your code yet, so make it first or this code won't work." : aD ? "aren't in your code yet, so make them first or this line won't work." : "aren't in your code … [truncated]
-                         vD = mD(kD ? "isn't in your game's code yet: create it first, or this code stops with an error." : "aren't in your game's code yet: create them first, or this code stops with an error.");
-                       return (0, QD.jsxs)(Ui, {
-                         icon: "triangle-exclamation",
-                         className: "StudioAiNextChangeCodeAdd",
-                         children: [(0, QD.jsx)(Zi, {
+                       function fg(UU) {
+                         let {
```

#### 1615. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27580-L27582` → after: `L28541-L28553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28541-L28553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28541-L28553) · [Before (L27580-L27582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27580-L27582)

```diff
-                         }), " ", cD ? TD : vD]
-                       })
-                     }
+                         } = UU;
+                         const XU = 1 === pU.length,
+                           dU = cU(XU ? aU ? "isn't in your code yet, so make it first or this line won't work." : "isn't in your code yet, so make it first or this code won't work." : aU ? "aren't in your code yet, so make them first or this line won't work." : "aren't in your co … [truncated]
+                           HU = cU(XU ? "isn't in your game's code yet: create it first, or this code stops with an error." : "aren't in your game's code yet: create them first, or this code stops with an error.");
+                         return (0, xU.jsxs)(vg, {
+                           icon: "triangle-exclamation",
+                           className: "StudioAiNextChangeCodeAdd",
+                           children: [(0, xU.jsx)(ng, {
+                             names: pU,
+                             t: cU
+                           }), " ", EU ? dU : HU]
+                         })
+                       }
```

#### 1616. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27584-L27592` → after: `L28555-L28556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28555-L28556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28555-L28556) · [Before (L27584-L27592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27584-L27592)

```diff
-                     function Tz(DD) {
-                       let {
-                         names: ED,
-                         t: aD
-                       } = DD;
-                       return (0, QD.jsxs)(Ui, {
-                         icon: "plus",
-                         className: "StudioAiNextChangeCodeAdd",
-                         children: [aD("Your game has no"), " ", (0, QD.jsx)(Zi, {
+                       function Wg(UU) {
+                         let {
```

#### 1617. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27595-L27618` → after: `L28559-L28564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28559-L28564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28559-L28564) · [Before (L27595-L27618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27595-L27618)

```diff
-                         }), " ", aD("yet: add"), " ", 1 === ED.length ? aD("it") : aD("them"), " ", aD("before pasting this")]
-                       })
-                     }
- 
-                     function vz(DD) {
-                       let {
-                         top: ED,
-                         join: aD,
-                         isKid: cD,
-                         t: mD
-                       } = DD;
-                       const kD = ED.join("\n"),
-                         TD = aD.join("\n");
-                       return (0, QD.jsxs)("div", {
-                         className: "StudioAiTrackLine StudioAiSetupLines",
-                         children: [(0, QD.jsxs)("div", {
- ... (8 more removed lines; see GitHub link above)
+                         } = UU;
+                         return (0, xU.jsxs)(vg, {
+                           icon: "plus",
+                           className: "StudioAiNextChangeCodeAdd",
+                           children: [aU("Your game has no"), " ", (0, xU.jsx)(ng, {
+                             names: pU,
```

#### 1618. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27620-L27625` → after: `L28566-L28580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28566-L28580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28566-L28580) · [Before (L27620-L27625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27620-L27625)

```diff
-                           })]
-                         }), (0, QD.jsx)("pre", {
-                           children: (0, QD.jsx)("code", {
-                             children: kD
-                           })
-                         }), "" !== TD && (0, QD.jsxs)(QD.Fragment, {
+                           }), " ", aU("yet: add"), " ", 1 === pU.length ? aU("it") : aU("them"), " ", aU("before pasting this")]
+                         })
+                       }
+ 
+                       function qg(UU) {
+                         let {
+                           top: pU,
+                           join: aU,
+                           isKid: EU,
+                           t: cU
+                         } = UU;
+                         const XU = pU.join("\n"),
+                           dU = aU.join("\n");
+                         return (0, xU.jsxs)("div", {
+                           className: "StudioAiTrackLine StudioAiSetupLines",
```

#### 1619. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27629-L27631` → after: `L28584-L28587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28584-L28587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28584-L28587) · [Before (L27629-L27631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27629-L27631)

```diff
-                               children: [mD("And this as the first line inside"), " ", (0, QD.jsx)("code", {
-                                 children: "onPlayerJoin"
-                               })]
+                               children: [(0, xU.jsx)(fU.d, {
+                                 name: "plus",
+                                 "aria-hidden": !0
+                               }), " ", cU(EU ? "Paste this at the very top of your code first" : "Add this at the top of your World Code first")]
```

#### 1620. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27641-L27644` → after: `L28613-L28615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28613-L28615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28613-L28615) · [Before (L27641-L27644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27641-L27644)

```diff
-                         })]
-                       })
-                     }
-                     const nz = 2;
+                         })
+                       }
+                       const lg = 2;
```

#### 1621. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27646-L27669` → after: `L28617-L28641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28617-L28641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28617-L28641) · [Before (L27646-L27669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27646-L27669)

```diff
-                     function sz(DD) {
-                       let {
-                         place: ED,
-                         isOpen: aD,
-                         t: cD
-                       } = DD;
-                       const {
-                         at: mD
-                       } = ED;
-                       return (0, QD.jsxs)("details", {
-                         className: "StudioAiCodeInPlace",
-                         open: aD,
-                         children: [(0, QD.jsxs)("summary", {
-                           children: [(0, QD.jsx)(wD.e, {
-                             name: "file-lines",
-                             "aria-hidden": !0
- ... (8 more removed lines; see GitHub link above)
+                       function Rg(UU) {
+                         let {
+                           place: pU,
+                           isOpen: aU,
+                           t: EU
+                         } = UU;
+                         const {
+                           at: cU
+                         } = pU;
+                         return (0, xU.jsxs)("details", {
+                           className: "StudioAiCodeInPlace",
+                           open: aU,
+                           children: [(0, xU.jsxs)("summary", {
+                             children: [(0, xU.jsx)(fU.d, {
+                               name: "file-lines",
+                               "aria-hidden": !0
+ ... (9 more added lines; see GitHub link above)
```

#### 1622. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27705-L27711` → after: `L28644-L28691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28644-L28691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28644-L28691) · [Before (L27705-L27711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27705-L27711)

```diff
-                         }, `added-${aD}`))), "insert" === ED.kind && ED.next.map(((DD, ED) => (0, QD.jsxs)("span", {
-                           className: "StudioAiCodeInPlaceLine",
-                           children: [(0, QD.jsx)("span", {
-                             className: "StudioAiCodeInPlaceGutter"
-                           }), (0, QD.jsx)("span", {
-                             className: "StudioAiCodeInPlaceText",
-                             children: `  ${DD}`
+                         })
+                       }
+ 
+                       function Fg(UU) {
+                         let {
+                           place: pU,
+                           t: aU
+                         } = UU;
+                         const {
+                           at: EU
+                         } = pU;
+                         return (0, xU.jsxs)(xU.Fragment, {
+                           children: [(0, xU.jsxs)("span", {
+                             className: dU()("StudioAiCodeInPlaceLine", {
+                               StudioAiCodeInPlaceRemoved: "replace" === pU.kind
+                             }),
+ ... (32 more added lines; see GitHub link above)
```

#### 1623. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27713-L27719` → after: `L28693-L28770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28693-L28770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28693-L28770) · [Before (L27713-L27719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27713-L27719)

```diff
-                         }, `next-${ED}`))), "insert" === ED.kind && ED.next.length >= nz && (0, QD.jsxs)("span", {
-                           className: "StudioAiCodeInPlaceLine StudioAiCodeInPlaceMore",
-                           children: [(0, QD.jsx)("span", {
-                             className: "StudioAiCodeInPlaceGutter"
-                           }), (0, QD.jsxs)("span", {
-                             className: "StudioAiCodeInPlaceText",
-                             children: ["  \u2026 ", aD("the rest of"), " ", ED.name]
+                         })
+                       }
+                       const Pg = 2;
+ 
+                       function Ig(UU) {
+                         let {
+                           facts: pU,
+                           hardestSteps: aU = null,
+                           afterHardestStep: EU = null,
+                           feature: cU = null,
+                           askedAbout: XU = null,
+                           isAlso: HU = !1,
+                           context: sU
+                         } = UU;
+                         const {
+                           t: hU
+ ... (62 more added lines; see GitHub link above)
```

#### 1624. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27721-L27724` → after: `L28772-L28773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28772-L28773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28772-L28773) · [Before (L27721-L27724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27721-L27724)

```diff
-                         })]
-                       })
-                     }
-                     const uz = 2;
+                         })
+                       }
```

#### 1625. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27726-L27746` → after: `L28775-L28812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28775-L28812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28775-L28812) · [Before (L27726-L27746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27726-L27746)

```diff
-                     function yz(DD) {
-                       let {
-                         facts: ED,
-                         hardestSteps: aD = null,
-                         afterHardestStep: cD = null,
-                         feature: mD = null,
-                         askedAbout: kD = null,
-                         isAlso: vD = !1,
-                         context: nD
-                       } = DD;
-                       const {
-                         t: sD
-                       } = nD, ID = mo(nD.worldCode, sD), uD = new Set, yD = DD => ko(DD, ID, uD);
-                       return (0, QD.jsxs)("div", {
-                         className: TD()("StudioAiDataFacts", {
-                           StudioAiAlsoInData: vD
- ... (5 more removed lines; see GitHub link above)
+                       function Zg(UU, pU) {
+                         return [UU, ...pU.map((UU => "string" === typeof UU ? UU : "code" in UU ? UU.code : ""))].join(" ")
+                       }
+ 
+                       function xg(UU, pU, aU, EU, cU, XU) {
+                         const dU = aU.map((UU => {
+                           const {
+                             label: pU,
+                             parts: aU
+                           } = il(UU, cU, XU);
+                           return Zg(pU, aU)
+                         }));
+                         return [UU, ...pU, ...dU, ...null === EU ? [] : [Zg("", [...EU.label, ...EU.parts])]].join("\n")
+                       }
+ 
+                       function zg(UU, pU, aU, EU, cU, XU) {
+ ... (22 more added lines; see GitHub link above)
```

#### 1626. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27748-L27750` → after: `L28814-L28816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28814-L28816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28814-L28816) · [Before (L27748-L27750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27748-L27750)

```diff
-                           }), sD(vD ? "Also in your data" : "What your data shows")]
-                         }), (0, QD.jsxs)("ul", {
-                           children: [ED.map(((DD, ED) => {
+                           })]
+                         }), dU = jl(pU, cU), HU = (0, xU.jsx)("ul", {
+                           children: pU.map((UU => {
```

#### 1627. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27755` → after: `L28821-L28825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28821-L28825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28821-L28825) · [Before (L27755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27755)

```diff
-                               mD = "deaths" === DD.kind ? JP(aD.parts, BP(DD.death, nD.worldCode)) : aD.parts;
+                               {
+                                 fact: XU
+                               } = UU,
+                               dU = "spot" === XU.kind && (0, NA.k)(UU.eventType) && "" !== XU.value ? `${UU.eventType}: ${XU.value}` : null,
+                               HU = null === dU ? pU.parts : CZ(pU.parts, bZ(dU, EU.worldCode));
```

#### 1628. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27760` → after: `L28830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28830) · [Before (L27760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27760)

```diff
-                                 parts: yD(mD),
+                                 parts: HU,
```

#### 1629. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27763-L27863` → after: `L28833-L28848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28833-L28848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28833-L28848) · [Before (L27763-L27863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27763-L27863)

```diff
-                             }, ED)
-                           })), null !== aD && (0, QD.jsxs)("li", {
-                             className: "StudioAiHardestSteps",
-                             children: [(0, QD.jsxs)("strong", {
-                               children: [aD.title, ":"]
-                             }), (0, QD.jsx)("ol", {
-                               children: aD.rows.map(((DD, ED) => {
-                                 let {
-                                   label: aD,
-                                   parts: cD
-                                 } = DD;
-                                 return (0, QD.jsxs)("li", {
-                                   children: [(0, QD.jsxs)("strong", {
-                                     children: [aD, ":"]
-                                   }), " ", (0, QD.jsx)(Bi, {
-                                     parts: yD(cD),
- ... (85 more removed lines; see GitHub link above)
+                             }, UU.eventType)
+                           }))
+                         });
+                         return (0, xU.jsxs)("details", {
+                           className: "StudioAiDataFacts StudioAiYourEvents",
+                           open: !aU,
+                           children: [(0, xU.jsx)("summary", {
+                             className: "StudioAiDataFactsTitle",
+                             children: XU
+                           }), null !== dU && (0, xU.jsx)("p", {
+                             className: "StudioAiYourEventsHint",
+                             children: dU
+                           }), HU]
+                         })
+                       }
+                       const Yg = 2;
```

#### 1630. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27865-L27886` → after: `L28850-L28856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28850-L28856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28850-L28856) · [Before (L27865-L27886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27865-L27886)

```diff
-                     function Vz(DD) {
-                       let {
-                         card: ED,
-                         events: aD,
-                         trackHeading: cD,
-                         isGentle: mD,
-                         context: kD
-                       } = DD;
-                       const {
-                         t: vD
-                       } = kD, {
-                         missing: nD,
-                         next: sD,
-                         hint: ID
-                       } = function(DD, ED, aD, cD, mD) {
-                         if (kC(aD)) return {
- ... (6 more removed lines; see GitHub link above)
+                       function Ng(UU) {
+                         let {
+                           card: pU,
+                           events: aU,
+                           trackHeading: EU,
+                           isGentle: cU,
+                           context: XU
```

#### 1631. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27888-L27901` → after: `L28858-L28860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28858-L28860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28858-L28860) · [Before (L27888-L27901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27888-L27901)

```diff
-                         let TD, vD = [];
-                         if ("fewPlayers" === kD.kind) {
-                           const DD = kD.days < 7 ? ` (${kD.days} ${1===kD.days?mD("day"):mD("days")})` : "",
-                             ED = 1 === kD.players ? mD("player this week") : mD("players this week");
-                           TD = 0 === kD.players ? mD("No players this week, so treat the reasons below as guesses.") : `${mD("Only")} ${kD.players} ${ED}${DD}: ${mD("too few to tell why people leave, so treat the reasons below as guesses.")}`, vD = kD.eventTypes
-                         } else TD = kD.isInCode ? mD("None of your game's events has reached Studio yet, so it sees when players leave but not what they were doing.") : mD("Your game sends no events yet, so Studio sees when players leave but not what they were doing.");
-                         let nD = null;
-                         0 === ED.length && vD.length > 0 ? nD = [`${mD("You already log")} `, ...mW(vD.slice(0, kW), mD), `: ${mD("they will say more as players come.")}`] : 0 === ED.length && null !== cD && (nD = [`${mD("Start with the line under")} "${cD}" ${mD("below.")}`]);
-                         let sD = null;
-                         return ED.length > 0 ? sD = [`${mD("Studio shows each one after about")} ${Jb} ${mD("players send it")}: `, {
-                           stat: "playersPerEvent"
-                         }] : "fewPlayers" === kD.kind && (sD = [`${mD("Studio can say why players leave after about")} ${Bb} ${mD("players a week")}: `, {
-                           stat: "sessionDropoff"
-                         }]), {
+                         const {
+                           t: HU
+                         } = XU, {
```

#### 1632. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27905-L27929` → after: `L28864-L28865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28864-L28865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28864-L28865) · [Before (L27905-L27929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27905-L27929)

```diff
-                         }
-                       }(ED, aD, kD.ageBand, cD, vD), uD = kC(kD.ageBand), yD = null === ID ? null : (0, QD.jsx)("p", {
-                         className: "StudioAiMeasureFirstHint",
-                         children: (0, QD.jsx)(Bi, {
-                           parts: ID,
-                           context: kD
-                         })
-                       }), SD = `${aD.length} ${1===aD.length?vD("event to log"):vD("events to log")}`;
-                       return (0, QD.jsxs)("div", {
-                         className: TD()("StudioAiMeasureFirst", {
-                           StudioAiMeasureFirstInvite: uD
-                         }),
-                         children: [(0, QD.jsxs)("p", {
-                           className: "StudioAiMeasureFirstTitle",
-                           children: [(0, QD.jsx)(wD.e, {
-                             name: uD ? "lightbulb" : "hourglass",
- ... (9 more removed lines; see GitHub link above)
+                         } = iq(pU, aU, XU.ageBand, EU, HU), vU = FV(XU.ageBand), AU = null === DU ? null : (0, xU.jsx)("p", {
+                           className: "StudioAiMeasureFirstHint",
```

#### 1633. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27934-L27939` → after: `L28870-L28878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28870-L28878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28870-L28878) · [Before (L27934-L27939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27934-L27939)

```diff
-                         }), 0 === aD.length ? yD : (0, QD.jsxs)("details", {
-                           open: aD.length <= jz,
-                           children: [(0, QD.jsxs)("summary", {
-                             children: [(0, QD.jsx)(wD.e, {
-                               name: "caret-right",
-                               className: "StudioAiMeasureFirstCaret",
+                         }), nU = `${aU.length} ${1===aU.length?HU("event to log"):HU("events to log")}`;
+                         return (0, xU.jsxs)("div", {
+                           className: dU()("StudioAiMeasureFirst", {
+                             StudioAiMeasureFirstInvite: vU
+                           }),
+                           children: [(0, xU.jsxs)("p", {
+                             className: "StudioAiMeasureFirstTitle",
+                             children: [(0, xU.jsx)(fU.d, {
+                               name: vU ? "lightbulb" : "hourglass",
```

#### 1634. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27942-L27963` → after: `L28919-L28921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28919-L28921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28919-L28921) · [Before (L27942-L27963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27942-L27963)

```diff
-                           }), (0, QD.jsx)("ul", {
-                             children: aD.map((DD => (0, QD.jsxs)("li", {
-                               children: [(0, QD.jsxs)("p", {
-                                 children: [(0, QD.jsx)("code", {
-                                   children: DD.eventType
-                                 }), " ", vD("shows"), " ", vD(uD ? DD.youngSees : DD.sees), "."]
-                               }), (0, QD.jsx)(li, {
-                                 line: {
-                                   id: "",
-                                   callback: DD.callback,
-                                   eventType: DD.eventType,
-                                   code: DD.code,
-                                   sees: DD.sees
-                                 },
-                                 isGentle: mD,
-                                 t: vD
- ... (6 more removed lines; see GitHub link above)
+                           })]
+                         })
+                       }
```

#### 1635. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27965-L27989` → after: `L28923-L28951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28923-L28951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28923-L28951) · [Before (L27965-L27989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27965-L27989)

```diff
-                     function ez(DD) {
-                       let {
-                         stages: ED,
-                         isGentle: aD,
-                         context: cD
-                       } = DD;
-                       const {
-                         onOpenStat: mD,
-                         t: kD
-                       } = cD;
-                       return (0, QD.jsx)("ol", {
-                         className: "StudioAiJourneyStrip",
-                         "aria-label": kD("How players get on in your game"),
-                         children: ED.map((DD => {
-                           const ED = DD.statKeys.slice(0, uz).flatMap((DD => {
-                               const ED = ta(DD);
- ... (9 more removed lines; see GitHub link above)
+                       function Lg(UU) {
+                         let {
+                           stages: pU,
+                           isGentle: aU,
+                           context: EU
+                         } = UU;
+                         const {
+                           onOpenStat: cU,
+                           t: XU
+                         } = EU;
+                         return (0, xU.jsx)("ol", {
+                           className: "StudioAiJourneyStrip",
+                           "aria-label": XU("How players get on in your game"),
+                           children: pU.map((UU => {
+                             const pU = UU.statKeys.slice(0, Pg).flatMap((UU => {
+                                 const pU = ya(UU);
+ ... (13 more added lines; see GitHub link above)
```

#### 1636. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27991-L27992` → after: `L28953-L28957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28953-L28957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28953-L28957) · [Before (L27991-L27992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27991-L27992)

```diff
-                                   className: `StudioAiJourneyVerdict StudioAiJourneyVerdict-${DD.verdict}`,
-                                   children: kD(dn(DD.verdict, aD))
+                                   className: "StudioAiJourneyStepReason",
+                                   children: UU.reason
+                                 }), (0, xU.jsxs)("span", {
+                                   className: "StudioAiJourneyStepTypical",
+                                   children: [XU(wD), ": ", UU.typical]
```

#### 1637. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27994-L27999` → after: `L28959-L28977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28959-L28977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28959-L28977) · [Before (L27994-L27999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L27994-L27999)

```diff
-                               }), (0, QD.jsx)("span", {
-                                 className: "StudioAiJourneyStepReason",
-                                 children: DD.reason
-                               }), (0, QD.jsxs)("span", {
-                                 className: "StudioAiJourneyStepTypical",
-                                 children: [kD(Ts), ": ", DD.typical]
+                               });
+                             return (0, xU.jsxs)("li", {
+                               className: `StudioAiJourneyStep StudioAiJourneyStep-${UU.verdict}`,
+                               children: [void 0 === cU || void 0 === dU ? (0, xU.jsx)("div", {
+                                 className: "StudioAiJourneyStepOpen",
+                                 children: HU
+                               }) : (0, xU.jsx)("button", {
+                                 type: "button",
+                                 className: "StudioAiJourneyStepOpen",
+                                 onClick: () => {
+                                   cU(dU.key)
+                                 },
+                                 children: HU
+                               }), pU.length > 0 && (0, xU.jsx)("span", {
+                                 className: "StudioAiJourneyStepLinks",
+                                 children: pU.map((UU => (0, xU.jsx)(Co, {
+ ... (3 more added lines; see GitHub link above)
```

#### 1638. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28001-L28024` → after: `L28979-L28982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28979-L28982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28979-L28982) · [Before (L28001-L28024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L28001-L28024)

```diff
-                             });
-                           return (0, QD.jsxs)("li", {
-                             className: `StudioAiJourneyStep StudioAiJourneyStep-${DD.verdict}`,
-                             children: [void 0 === mD || void 0 === TD ? (0, QD.jsx)("div", {
-                               className: "StudioAiJourneyStepOpen",
-                               children: vD
-                             }) : (0, QD.jsx)("button", {
-                               type: "button",
-                               className: "StudioAiJourneyStepOpen",
-                               onClick: () => {
-                                 mD(TD.key)
-                               },
-                               children: vD
-                             }), ED.length > 0 && (0, QD.jsx)("span", {
-                               className: "StudioAiJourneyStepLinks",
-                               children: ED.map((DD => (0, QD.jsx)(ci, {
- ... (8 more removed lines; see GitHub link above)
+                             }, UU.key)
+                           }))
+                         })
+                       }
```

#### 1639. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28026-L28032` → after: `L28984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28984) · [Before (L28026-L28032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L28026-L28032)

```diff
-                     function bz(DD) {
-                       let {
-                         sectionKey: ED,
-                         heading: aD,
-                         t: cD
-                       } = DD;
-                       const mD = cn.find((DD => {
+                       function Gg(UU) {
```

#### 1640. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28034` → after: `L28986-L28988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28986-L28988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28986-L28988) · [Before (L28034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L28034)

```diff
-                           key: aD
+                           sectionKey: pU,
+                           heading: aU,
+                           t: EU
```

#### 1641. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28036-L28044` → after: `L28990-L29002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R28990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L28990-L29002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L28990-L29002) · [Before (L28036-L28044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L28036-L28044)

```diff
-                         return aD === ED
-                       }));
-                       return (0, QD.jsxs)("h3", {
-                         children: [(0, QD.jsx)(wD.e, {
-                           name: mD.icon,
-                           "aria-hidden": !0
-                         }), cD(aD)]
-                       })
-                     }
+                         const cU = oh.find((UU => {
+                           let {
+                             key: aU
+                           } = UU;
+                           return aU === pU
+                         }));
+                         return (0, xU.jsxs)("h3", {
+                           children: [(0, xU.jsx)(fU.d, {
+                             name: cU.icon,
+                             "aria-hidden": !0
+                           }), EU(aU)]
+                         })
+                       }
```

#### 1642. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28046-L28059` → after: `L29004-L29017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29004-L29017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29004-L29017) · [Before (L28046-L28059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L28046-L28059)

```diff
-                     function Wz(DD, ED, aD) {
-                       return (0, QD.jsx)("ul", {
-                         className: "StudioAiTrackItems",
-                         children: DD.map((DD => (0, QD.jsxs)("li", {
-                           children: [(0, QD.jsx)("p", {
-                             children: bi(DD.text, aD, Ux)
-                           }), (0, QD.jsx)(li, {
-                             line: DD.line,
-                             isGentle: ED,
-                             t: aD.t
-                           })]
-                         }, DD.line.id)))
-                       })
-                     }
+                       function Sg(UU, pU, aU) {
+                         return (0, xU.jsx)("ul", {
+                           className: "StudioAiTrackItems",
+                           children: UU.map((UU => (0, xU.jsxs)("li", {
+                             children: [(0, xU.jsx)("p", {
+                               children: Lo(UU.text, aU, so)
+                             }), (0, xU.jsx)(hg, {
+                               line: UU.line,
+                               isGentle: pU,
+                               t: aU.t
+                             })]
+                           }, UU.line.id)))
+                         })
+                       }
```

#### 1643. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28061-L28144` → after: `L29019-L29022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29019-L29022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29019-L29022) · [Before (L28061-L28144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L28061-L28144)

```diff
-                     function wz(DD) {
-                       var ED, aD, mD, kD, TD;
-                       let {
-                         markdown: vD,
-                         onOpenStat: nD,
-                         statDays: sD = 7,
-                         nextChangeKey: ID,
-                         nextChangeTarget: uD = null,
-                         journey: yD,
-                         trackLines: SD = null,
-                         isGentle: CD,
-                         knownCodeNames: jD = null,
-                         checkedNumbers: VD = null,
-                         knownConstantLines: eD = null,
-                         worldCode: bD = null,
-                         checkData: WD = null,
- ... (68 more removed lines; see GitHub link above)
+                       function ig(UU) {
+                         var pU, aU, cU, XU, dU;
+                         let {
+                           markdown: HU,
```

#### 1644. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28146-L28189` → after: `L29024-L29028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29024-L29028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29024-L29028) · [Before (L28146-L28189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L28146-L28189)

```diff
-                           days: sD,
-                           t: BD,
-                           codeNames: jD,
-                           checkedNumbers: zD.checkedNumbers,
-                           goodStages: zD.goodStages,
-                           constantLines: eD,
-                           constantDirections: zD.constantDirections,
-                           constantRoles: zD.constantRoles,
-                           constantGoals: zD.constantGoals,
-                           turnedGoals: zD.turnedGoals,
-                           itemNames: oD,
-                           apiNames: LD,
-                           worldCode: bD,
-                           isCodeInPlaceOpen: null === MD ? !0 === CD : kC(MD),
-                           fewPlayers: pD && "fewPlayers" === (null === KD || void 0 === KD ? void 0 : KD.thin.kind) ? KD.thin.players : null,
-                           checkData: WD,
- ... (28 more removed lines; see GitHub link above)
+                           statDays: hU = 7,
+                           nextChangeKey: DU,
+                           nextChangeTarget: vU = null,
+                           journey: AU,
+                           trackLines: nU = null,
```

#### 1645. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28191-L28264` → after: `L29030-L29057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29030-L29057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29030-L29057) · [Before (L28191-L28264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L28191-L28264)

```diff
-                           context: gD
-                         }),
-                         aE = DD => 0 === ay(DD).length ? DD : cy(DD),
-                         cE = null === fD || void 0 === fD ? void 0 : fD.sections.find((DD => "fixFirst" === DD.key)),
-                         mE = void 0 === cE ? null : dF(aE(cE.markdown)),
-                         kE = null !== (aD = null === mE || void 0 === mE ? void 0 : mE.nextChange) && void 0 !== aD ? aD : null,
-                         TE = null !== EE || null !== kE;
-                       if ((0, cD.useLayoutEffect)((() => {
-                           null === qD || void 0 === qD || qD(TE)
-                         }), [TE, qD]), null === fD) return (0, QD.jsxs)("div", {
-                         className: "StudioAiAnswerText",
-                         children: [EE, TE ? (0, QD.jsxs)("div", {
-                           className: "StudioAiAnswerBody",
-                           children: [Qi(aE(UD), gD), OD]
-                         }) : (0, QD.jsxs)(QD.Fragment, {
-                           children: [Qi(aE(UD), gD), OD]
- ... (58 more removed lines; see GitHub link above)
+                           knownCodeNames: VU = null,
+                           checkedNumbers: bU = null,
+                           knownConstantLines: CU = null,
+                           worldCode: rU = null,
+                           checkData: TU = null,
+                           ageBand: WU = null,
+                           numberFacts: qU = null,
+                           dataFacts: lU = null,
+                           moreDataFacts: RU = null,
+                           yourEvents: FU = null,
+                           weeklyPlayers: PU = null,
+                           measureFirst: IU = null,
+                           hardestSteps: ZU = null,
+                           askedAbout: zU = null,
+                           onHiddenBodyChange: BU
+                         } = UU;
+ ... (12 more added lines; see GitHub link above)
```

#### 1646. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28266-L28289` → after: `L29059-L29172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29059-L29172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29059-L29172) · [Before (L28266-L28289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L28266-L28289)

```diff
-                         }(wE, MD, BD),
-                         AE = 0 === VE.length ? null : (0, QD.jsx)(yz, {
-                           facts: VE,
-                           isAlso: !0,
-                           context: gD
-                         }),
-                         PE = [...eE, ...(null !== (TD = null === WE || void 0 === WE ? void 0 : WE.rows) && void 0 !== TD ? TD : []).map((DD => {
-                           let {
-                             label: ED,
-                             parts: aD
-                           } = DD;
-                           return Sz(ED, aD)
-                         })), ...null === ME ? [] : [Sz("", ME.parts)]],
-                         NE = Sx([jE, ...PE].join("\n"), bD),
-                         GE = null === GD ? [] : function(DD, ED, aD) {
-                           if (!kC(aD)) return [];
- ... (8 more removed lines; see GitHub link above)
+                         }), [LU]);
+                         const GU = (0, EU.useMemo)((() => null === YU || null === rU ? null : {
+                             bloxd: YU,
+                             game: MR(rU)
+                           }), [YU, rU]),
+                           [SU, iU] = (0, EU.useState)(null),
+                           jU = (0, EU.useMemo)((() => fF(HU, null !== VU && void 0 !== VU ? VU : new Set)), [HU, VU]);
+                         (0, EU.useEffect)((() => {
+                           if (!jU) return;
+                           let UU = !0;
+                           return AI().then((pU => {
+                             UU && iU(pU)
+                           }), (UU => {
+                             console.error("Studio AI couldn't load Bloxd's game API names", UU)
+                           })), () => {
+                             UU = !1
+ ... (98 more added lines; see GitHub link above)
```

#### 1647. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28295-L28317` → after: `L29178-L29191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29178-L29191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29178-L29191) · [Before (L28295-L28317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L28295-L28317)

```diff
-                           }));
-                           return [DD, ...ED, ...TD, ...null === cD ? [] : [Sz("", [...cD.label, ...cD.parts])]].join("\n")
-                         }(jE, PE, GE, KE, MD, BD), bD),
-                         QE = [...GE.map((DD => {
-                           let {
-                             eventType: ED
-                           } = DD;
-                           return ED
-                         })), ...null === tE ? [] : [tE.event.eventType]],
-                         rE = null === rD ? null : function(DD, ED) {
-                           var aD;
-                           let cD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-                           return null !== (aD = DD.find((DD => !cD.includes(DD.eventType) && !DF(DD, ED)))) && void 0 !== aD ? aD : null
-                         }(rD, HE, QE),
-                         qE = null === rE ? null : function(DD, ED, aD) {
-                           const cD = "young" === ED,
- ... (7 more removed lines; see GitHub link above)
+                           })),
+                           rp = null === ZU ? [] : Dl(ZU, [...Kp, ...bp], `${Vp}\n${zg(Xp,TU,vU,PU,HU,gU)}`, WU),
+                           Tp = null === ZU || 0 === rp.length ? null : vl(ZU, rp, WU, uU),
+                           fp = Hq(null === ZU || void 0 === ZU ? void 0 : ZU.after, [Vp, ...Cp].join("\n"), WU),
+                           Wp = null === fp ? null : sq(fp, WU, uU),
+                           qp = 0 === bp.length ? null : (0, xU.jsx)(Ig, {
+                             facts: bp,
+                             isAlso: !0,
+                             context: gU
+                           }),
+                           lp = [...Cp, ...(null !== (dU = null === Tp || void 0 === Tp ? void 0 : Tp.rows) && void 0 !== dU ? dU : []).map((UU => {
+                             let {
+                               label: pU,
+                               parts: aU
```

#### 1648. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28319-L28465` → after: `L29193-L29315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29193-L29315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29193-L29315) · [Before (L28319-L28465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L28319-L28465)

```diff
-                           switch (TD.kind) {
-                             case "step": {
-                               const ED = [`${(0,fk.d)(DD.said)} ${aD("in your description")}`],
-                                 vD = null === TD.category ? "" : ` ${aD("in")} ${TD.category}`;
-                               if (cD) return {
-                                 label: ED,
-                                 parts: [`${(0,fk.j)(TD.players)} ${aD("players got to")} ${TD.step} ${kD}, ${aD("of")} ${(0,fk.j)(TD.first.players)} ${aD("who got to")} ${TD.first.name}${vD} `, mD]
-                               };
-                               const nD = null === TD.before ? "" : `, ${(0,fk.j)(TD.before.players)} \u2192 ${(0,fk.j)(TD.players)} ${aD("from")} ${TD.before.name}`;
-                               return {
-                                 label: ED,
-                                 parts: [`${(0,fk.j)(TD.players)} ${aD("of the")} ${(0,fk.j)(TD.first.players)} ${aD("players who reached")} ${TD.first.name} ${aD("got to")} ${TD.step}${nD}${vD} (${kD}) `, mD]
-                               }
-                             }
-                             case "deaths": {
-                               const ED = "" === TD.category ? "" : ` ${aD("in")} ${TD.category}`,
- ... (131 more removed lines; see GitHub link above)
+                             return Zg(pU, aU)
+                           })), ...null === Wp ? [] : [Zg("", Wp.parts)]],
+                           Rp = Mk([Vp, ...lp].join("\n"), rU),
+                           Fp = null === FU ? [] : Ll(FU, Rp, WU),
+                           Pp = null === FU ? null : LZ(FU, rU, Rp, Fp, WU),
+                           Ip = null === Pp ? null : iZ(Pp, WU, uU),
+                           Zp = Mk(xg(Vp, lp, Fp, Ip, WU, uU), rU),
+                           xp = [...Fp.map((UU => {
+                             let {
+                               eventType: pU
+                             } = UU;
+                             return pU
+                           })), ...null === Pp ? [] : [Pp.event.eventType]],
+                           zp = null === zU ? null : ub(zU, Zp, xp),
+                           Bp = null === zp ? null : Yb(zp, WU, uU),
+                           Yp = 0 === Kp.length && null === Tp && null === Wp && null === Pp && null === Bp ? null : (0, xU.jsx)(Ig, {
+ ... (107 more added lines; see GitHub link above)
```

#### 1649. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28474-L28515` → after: `L29319-L29339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29319-L29339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29319-L29339) · [Before (L28474-L28515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L28474-L28515)

```diff
-                           }, null !== DE && void 0 !== DE ? DE : ""), null !== yE && void 0 !== yE ? yE : mE.rest)
-                         } else LE && "tryNext" === cD.key ? lE(cD, null, (0, rF.E)(aE(cD.markdown)), null === YE) : fE(xE(cD, Qi(aE(cD.markdown), gD)));
-                         "goingWell" === cD.key && (pE = iE.length)
-                       }
-                       if (RE && null !== oE && iE.splice(pE, 0, oE), !nE && vE.length > 0) {
-                         const DD = {
-                           key: "trackNext",
-                           heading: Tn("trackNext", dD)
-                         };
-                         fE(xE(DD, Wz(Ty("", vE, BD), dD, gD)))
-                       }
-                       0 === iE.length && zE.length > 0 && iE.push(zE.shift());
-                       const ZE = (0, QD.jsxs)(QD.Fragment, {
-                           children: [iE, zE.length > 0 && (0, QD.jsxs)("details", {
-                             className: "StudioAiKidMore",
-                             children: [(0, QD.jsxs)("summary", {
- ... (26 more removed lines; see GitHub link above)
+                           });
+                         return (0, xU.jsxs)("div", {
+                           className: "StudioAiAnswerText",
+                           children: ["" !== Mp && (0, xU.jsx)("div", {
+                             className: "StudioAiAnswerSummary",
+                             children: go(ap(Mp), gU)
+                           }), null !== op && (0, xU.jsxs)("p", {
+                             className: "StudioAiKidGoingWell",
+                             children: [(0, xU.jsx)(fU.d, {
+                               name: "star",
+                               "aria-hidden": !0
+                             }), (0, xU.jsxs)("span", {
+                               children: [(0, xU.jsxs)("strong", {
+                                 children: [uU("Going well"), ":"]
+                               }), " ", Lo(op, gU)]
+                             })]
+ ... (5 more added lines; see GitHub link above)
```

#### 1650. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28517-L28532` → after: `L29341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29341) · [Before (L28517-L28532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L28517-L28532)

```diff
-                         }), !RE && oE, BE, AE, JE, EE, OE, TE ? (0, QD.jsxs)("div", {
-                           className: "StudioAiAnswerBody",
-                           children: [ZE, ZD, OD]
-                         }) : (0, QD.jsxs)(QD.Fragment, {
-                           children: [ZE, ZD, OD]
-                         })]
-                       })
-                     }
-                     var Mz = aD(412),
-                       Az = aD(1530),
-                       Pz = aD(10334),
-                       Nz = aD(1456);
-                     const Gz = 102e4;class tz {
-                       constructor(DD, ED) {
-                         let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-                         this.userContext = DD, this.gameAnalyticsId = ED, this.overviewGameServerUrl = aD
+                         })
```

#### 1651. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28534-L28536` → after: `L29343-L29377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29343-L29377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29343-L29377) · [Before (L28534-L28536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L28534-L28536)

```diff
-                       async askOverview(DD, ED) {
-                         for (let cD = 0;; cD++) {
-                           const mD = (0, En.j)(Gz, ED);
+                       var jg = aU(434),
+                         eg = aU(1577),
+                         Qg = aU(10419),
+                         tg = aU(1484);
+                       const Jg = 102e4;class yg {
+                         constructor(UU, pU) {
+                           let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+                           this.userContext = UU, this.gameAnalyticsId = pU, this.overviewGameServerUrl = aU
+                         }
+                         async askOverview(UU, pU) {
+                           for (let EU = 0;; EU++) {
+                             const cU = (0, yh.g)(Jg, pU);
+                             try {
+                               const {
+                                 gameServerUrl: pU
+                               } = await bU.e.getStudioAiGameServer(this.userContext, cU.signal);
+ ... (19 more added lines; see GitHub link above)
```

#### 1652. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28538-L28543` → after: `L29379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29379) · [Before (L28538-L28543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L28538-L28543)

```diff
-                             const {
-                               gameServerUrl: ED
-                             } = await VD.b.getStudioAiGameServer(this.userContext, mD.signal);
-                             if (null === ED) throw new Error("Studio AI: the social server knows of no game server");
-                             const aD = await this.post(ED, "overview", DD, mD.signal);
-                             return this.overviewGameServerUrl = ED, aD
+                             return await this.post(this.overviewGameServerUrl, "repair", UU, aU.signal)
```

#### 1653. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28545-L28546` → after: `L29381-L29382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29381-L29382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29381-L29382) · [Before (L28545-L28546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L28545-L28546)

```diff
-                             if (ED.aborted) throw (0, En.g)(ED);
-                             if (cD >= 1 || mD.signal.aborted || aD instanceof Mz.e && 435 === aD.httpCode) return console.warn("Studio AI: the game server couldn't answer", aD), {
+                             if (pU.aborted) throw (0, yh.f)(pU);
+                             return console.warn("Studio AI: the game server couldn't repair its answer", EU), {
```

#### 1654. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28548-L28549` → after: `L29384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29384) · [Before (L28548-L28549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L28548-L28549)

```diff
-                             };
-                             console.warn("Studio AI: the game server couldn't be reached, so another is asked", aD)
+                             }
```

#### 1655. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28555-L28559` → after: `L29405-L29448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29405-L29448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29405-L29448) · [Before (L28555-L28559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L28555-L28559)

```diff
-                       async askRepair(DD, ED) {
-                         if (null === this.overviewGameServerUrl) return {
-                           outcome: "failed"
-                         };
-                         const aD = (0, En.j)(Gz, ED);
+                       class kg {
+                         constructor(UU) {
+                           this.userContext = UU
+                         }
+                         getGameStats(UU) {
+                           return eU.d.getGameStats(this.userContext, UU, "all")
+                         }
+                         getCustomGameBaseline() {
+                           return eU.d.getCustomGameBaseline(this.userContext, "all")
+                         }
+                         getGameCcu(UU, pU) {
+                           return eU.d.getGameCcu(this.userContext, UU, pU, "all")
+                         }
+                         getGameCustomEvents(UU) {
+                           return eU.d.getGameCustomEvents(this.userContext, UU)
+                         }
+ ... (28 more added lines; see GitHub link above)
```

#### 1656. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28561` → after: `L29450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29450) · [Before (L28561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L28561)

```diff
-                           return await this.post(this.overviewGameServerUrl, "repair", DD, aD.signal)
+                           return await aU()
```

#### 1657. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28563-L28568` → after: `L29452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29452) · [Before (L28563-L28568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L28563-L28568)

```diff
-                           if (ED.aborted) throw (0, En.g)(ED);
-                           return console.warn("Studio AI: the game server couldn't repair its answer", cD), {
-                             outcome: "failed"
-                           }
-                         } finally {
-                           aD.clear()
+                           return console.error(`The Studio AI export couldn't load ${pU}`, EU), UU.push(pU), null
```

#### 1658. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28571-L28625` → after: `L29455-L29506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29455-L29506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29455-L29506) · [Before (L28571-L28625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L28571-L28625)

```diff
-                       async post(DD, ED, aD, cD) {
-                         const mD = Az.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(Pz.g.hostFor(DD));
-                         if (mD.isError()) throw new Error(`Studio AI: ${mD.asError().message}`);
-                         const kD = `${Az.clientSideServerUrls.getHttpUrlFromWebSocketUrl(mD.getValue())}/studio-ai/ask`,
-                           TD = {
-                             gameAnalyticsId: this.gameAnalyticsId,
-                             ageBand: aD.ageBand,
-                             gameTier: aD.gameTier,
-                             step: ED
-                           };
-                         return await (0, Nz.postJsonWithMetricsCookiesAndJsonResponse)(kD, TD, {
-                           retries: 0,
-                           signal: cD
-                         }, this.userContext.getMetricsCookies())
-                       }
-                     }
- ... (39 more removed lines; see GitHub link above)
+                       async function Og(UU, pU, aU, EU) {
+                         const cU = Object.entries(EU.playerTotals).filter((UU => {
+                             let [pU] = UU;
+                             return pU !== GE.b
+                           })).map((UU => {
+                             let [pU, aU] = UU;
+                             const EU = Object.entries(aU).flatMap((UU => {
+                                 let [aU, EU] = UU;
+                                 return Object.entries(EU).map((UU => {
+                                   let [EU, cU] = UU;
+                                   return {
+                                     event: {
+                                       game_category_id: pU,
+                                       event_type: aU,
+                                       event_value: EU
+                                     },
+ ... (36 more added lines; see GitHub link above)
```

#### 1659. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28627-L28634` → after: `L29508-L29540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29508-L29540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29508-L29540) · [Before (L28627-L28634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L28627-L28634)

```diff
-                     }
-                     const Hz = 15,
-                       Qz = 3,
-                       rz = "how many players got each event in the flow and went from one to the next";async function qz(DD, ED, aD) {
-                       try {
-                         return await aD()
-                       } catch (cD) {
-                         return console.error(`The Studio AI export couldn't load ${ED}`, cD), DD.push(ED), null
+                       async function Um(UU, pU, aU, EU, cU) {
+                         let XU = "saved",
+                           dU = EU;
+                         if (null === dU && null !== cU && (XU = "automatic", dU = await Og(UU, pU, aU, cU)), null === dU) return null;
+                         const HU = TX(aU, dU, !1),
+                           sU = await wg(UU, "the event flow's counts", (() => pU.getGameEventFlow({
+                             ...HU.request,
+                             requestedNodeIndices: HU.nodeKeys.map(((UU, pU) => pU))
+                           })));
+                         if (null === sU) return null;
+                         if (sU.arrowsPaused) return UU.push(mg), null;
+                         const hU = lX(HU, WX(HU, sU), new Map),
+                           DU = RX(dU);
+                         return {
+                           source: XU,
+                           edges: FX(dU, hU).flatMap((UU => {
+ ... (17 more added lines; see GitHub link above)
```

#### 1660. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28636-L28681` → after: `L29542-L29551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29542-L29551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29542-L29551) · [Before (L28636-L28681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L28636-L28681)

```diff
-                     }
-                     async function Bz(DD, ED, aD, cD, mD) {
-                       let kD = "saved",
-                         TD = cD;
-                       if (null === TD && null !== mD && (kD = "automatic", TD = await async function(DD, ED, aD, cD) {
-                           const mD = Object.entries(cD.playerTotals).filter((DD => {
-                               let [ED] = DD;
-                               return ED !== Ic.b
-                             })).map((DD => {
-                               let [ED, aD] = DD;
-                               const cD = Object.entries(aD).flatMap((DD => {
-                                   let [aD, cD] = DD;
-                                   return Object.entries(cD).map((DD => {
-                                     let [cD, mD] = DD;
-                                     return {
-                                       event: {
- ... (30 more removed lines; see GitHub link above)
+                       async function pm(UU, pU, aU) {
+                         const EU = await wg(UU, "player heatmaps", (() => pU.getGamePlayerHeatmap(aU)));
+                         if (null === EU) return [];
+                         const cU = Object.entries(EU.heatmapsByCategory).sort(((UU, pU) => {
+                             let [, aU] = UU, [, EU] = pU;
+                             return EU.totalCount - aU.totalCount
+                           })).slice(0, gg),
+                           XU = [],
+                           dU = await Promise.all(cU.map((async UU => {
+                             var EU;
```

#### 1661. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28684-L28685` → after: `L29555-L29557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29555-L29557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29555-L29557) · [Before (L28684-L28685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L28684-L28685)

```diff
-                               from: TD[ED],
-                               to: TD[aD]
+                               gameCategoryId: cU,
+                               players: dU,
+                               events: null !== (EU = null === HU || void 0 === HU ? void 0 : HU.events) && void 0 !== EU ? EU : []
```

#### 1662. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28687-L28720` → after: `L29559-L29560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29559-L29560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29559-L29560) · [Before (L28687-L28720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L28687-L28720)

```diff
-                           }));
-                           return 0 === nD.length ? null : {
-                             nodes: TD,
-                             edges: nD
-                           }
-                         }(DD, ED, aD, mD)), null === TD) return null;
-                       const vD = Hm(aD, TD, !1),
-                         nD = await qz(DD, "the event flow's counts", (() => ED.getGameEventFlow({
-                           ...vD.request,
-                           requestedNodeIndices: vD.nodeKeys.map(((DD, ED) => ED))
-                         })));
-                       if (null === nD) return null;
-                       if (nD.arrowsPaused) return DD.push(rz), null;
-                       const sD = qm(vD, Qm(vD, nD), new Map),
-                         ID = Bm(TD);
-                       return {
- ... (18 more removed lines; see GitHub link above)
+                           })));
+                         return XU.length > 0 && UU.push(1 === XU.length ? XU[0] : `event heatmaps in ${XU.length} game categories`), dU
```

#### 1663. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28722-L28734` → after: `L29562-L29571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29562-L29571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29562-L29571) · [Before (L28722-L28734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L28722-L28734)

```diff
-                     }
-                     async function Jz(DD, ED, aD) {
-                       const cD = await qz(DD, "player heatmaps", (() => ED.getGamePlayerHeatmap(aD)));
-                       if (null === cD) return [];
-                       const mD = Object.entries(cD.heatmapsByCategory).sort(((DD, ED) => {
-                           let [, aD] = DD, [, cD] = ED;
-                           return cD.totalCount - aD.totalCount
-                         })).slice(0, Qz),
-                         kD = [],
-                         TD = await Promise.all(mD.map((async DD => {
-                           var cD;
-                           let [mD, TD] = DD;
-                           const vD = await qz(kD, "event heatmaps in " + ("" === mD ? "the default game category" : "a game category"), (() => ED.getGameEventHeatmaps(aD, mD)));
+ 
+                       function am(UU) {
+                         const {
+                           [RE]: pU, ...aU
+                         } = UU;
+                         return aU
+                       }
+                       async function Em(UU, pU, aU, EU) {
+                         const [cU, XU, dU, HU, sU] = await Promise.all([wg(UU, "custom events", (async () => {
+                           const UU = await pU.getGameCustomEvents(aU);
```

#### 1664. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28736-L28738` → after: `L29573-L29574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29573-L29574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29573-L29574) · [Before (L28736-L28738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L28736-L28738)

```diff
-                             gameCategoryId: mD,
-                             players: TD,
-                             events: null !== (cD = null === vD || void 0 === vD ? void 0 : vD.events) && void 0 !== cD ? cD : []
+                             byEvent: am(UU.byEvent),
+                             byGameCategory: UU.byGameCategory.filter((UU => UU.gameCategoryId !== RE))
```

#### 1665. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28740-L28752` → after: `L29576-L29578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29576-L29578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29576-L29578) · [Before (L28740-L28752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L28740-L28752)

```diff
-                         })));
-                       return kD.length > 0 && DD.push(1 === kD.length ? kD[0] : `event heatmaps in ${kD.length} game categories`), TD
-                     }
- 
-                     function Rz(DD) {
-                       const {
-                         [Dc]: ED, ...aD
-                       } = DD;
-                       return aD
-                     }
-                     async function Xz(DD, ED, aD, cD) {
-                       const [mD, kD, TD, vD, nD] = await Promise.all([qz(DD, "custom events", (async () => {
-                         const DD = await ED.getGameCustomEvents(aD);
+                         })), wg(UU, "how many players sent each custom event", (async () => ({
+                           playerTotals: am((await pU.getGameCustomEventsPlayerTotals(aU)).playerTotals)
+                         }))), wg(UU, "the numbers custom events carry", (() => pU.getGameEventValues(aU))), wg(UU, "each player's latest number in custom events", (() => pU.getGamePlayerEventValues(aU))), pm(UU, pU, aU)]);
```

#### 1666. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28754-L28766` → after: `L29580-L29586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29580-L29586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29580-L29586) · [Before (L28754-L28766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L28754-L28766)

```diff
-                           byEvent: Rz(DD.byEvent),
-                           byGameCategory: DD.byGameCategory.filter((DD => DD.gameCategoryId !== Dc))
-                         }
-                       })), qz(DD, "how many players sent each custom event", (async () => ({
-                         playerTotals: Rz((await ED.getGameCustomEventsPlayerTotals(aD)).playerTotals)
-                       }))), qz(DD, "the numbers custom events carry", (() => ED.getGameEventValues(aD))), qz(DD, "each player's latest number in custom events", (() => ED.getGamePlayerEventValues(aD))), Jz(DD, ED, aD)]);
-                       return {
-                         customEvents: mD,
-                         playerTotals: kD,
-                         eventValues: TD,
-                         playerEventValues: vD,
-                         heatmaps: nD,
-                         flow: await Bz(DD, ED, aD, cD, kD)
+                           customEvents: cU,
+                           playerTotals: XU,
+                           eventValues: dU,
+                           playerEventValues: HU,
+                           heatmaps: sU,
+                           flow: await Um(UU, pU, aU, EU, XU)
+                         }
```

#### 1667. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28768-L28776` → after: `L29588-L29615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29588-L29615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29588-L29615) · [Before (L28768-L28776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L28768-L28776)

```diff
-                     }
-                     async function oz(DD, ED, aD) {
-                       var cD;
-                       const mD = aD.gameAnalyticsId;
-                       if (null === (0, vD.h)(mD)) return null;
-                       const kD = await qz(DD, sy, (() => ED.getGameWorldCodeDigest(mD)));
-                       return null !== kD && null === kD.digest && "isMissing" in kD && !0 === kD.isMissing && DD.push(sy), null !== (cD = null === kD || void 0 === kD ? void 0 : kD.digest) && void 0 !== cD ? cD : null
-                     }
-                     var Lz = aD(10358);
+                       async function cm(UU, pU, aU) {
+                         var EU;
+                         const cU = aU.gameAnalyticsId;
+                         if (null === (0, HU.j)(cU)) return null;
+                         const XU = await wg(UU, MM, (() => pU.getGameWorldCodeDigest(cU)));
+                         return null !== XU && null === XU.digest && "isMissing" in XU && !0 === XU.isMissing && UU.push(MM), null !== (EU = null === XU || void 0 === XU ? void 0 : XU.digest) && void 0 !== EU ? EU : null
+                       }
+                       async function Xm(UU, pU, aU) {
+                         const EU = [],
+                           cU = pU.gameAnalyticsId,
+                           [XU, dU, HU, sU, hU] = await Promise.all([wg(EU, "the game's daily stats", (() => UU.getGameStats(cU))), wg(EU, "the median custom game's figures", (() => UU.getCustomGameBaseline())), wg(EU, "concurrent players", (() => UU.getGameCcu(cU, "30d"))), Em(EU … [truncated]
+                         return {
+                           game: pU,
+                           exportedAtMs: Date.now(),
+                           stats: XU,
+                           baseline: dU,
+ ... (12 more added lines; see GitHub link above)
```

#### 1668. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28778-L28850` → after: `L29617-L29690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29617-L29690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29617-L29690) · [Before (L28778-L28850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L28778-L28850)

```diff
-                     function xz(DD) {
-                       let {
-                         title: ED,
-                         text: aD,
-                         renderText: mD,
-                         loadingText: kD,
-                         isLoadingStopped: vD = !1,
-                         loadingAction: nD,
-                         note: sD,
-                         actions: ID,
-                         notice: uD,
-                         isExpanded: yD,
-                         onExpandedChange: SD
-                       } = DD;
-                       const {
-                         t: CD
- ... (57 more removed lines; see GitHub link above)
+                       function Hm(UU) {
+                         let {
+                           title: pU,
+                           text: aU,
+                           renderText: cU,
+                           loadingText: XU,
+                           isLoadingStopped: HU = !1,
+                           loadingAction: sU,
+                           note: hU,
+                           actions: DU,
+                           notice: vU,
+                           isExpanded: AU,
+                           onExpandedChange: nU
+                         } = UU;
+                         const {
+                           t: MU
+ ... (58 more added lines; see GitHub link above)
```

#### 1669. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28872-L28873` → after: `L29693-L29697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29693-L29697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29693-L29697) · [Before (L28872-L28873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L28872-L28873)

```diff
-                       }))
-                     }
+                       }
+                       const sm = 6e4,
+                         hm = 3,
+                         Dm = 2e4,
+                         Am = 1e3;
```

#### 1670. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28875-L28878` → after: `L29699-L29711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29699-L29711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29699-L29711) · [Before (L28875-L28878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L28875-L28878)

```diff
-                     function Yz(DD) {
-                       return {
-                         checkedNumbers: AF(DD),
-                         numberFacts: Zr(DD)
+                       function nm(UU, pU) {
+                         return new Promise(((aU, EU) => {
+                           if (pU.aborted) return void EU((0, yh.f)(pU));
+                           const cU = () => {
+                               clearTimeout(XU), EU((0, yh.f)(pU))
+                             },
+                             XU = setTimeout((() => {
+                               pU.removeEventListener("abort", cU), aU()
+                             }), UU);
+                           pU.addEventListener("abort", cU, {
+                             once: !0
+                           })
+                         }))
```

#### 1671. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28882-L28884` → after: `L29714-L29719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29714-L29719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29714-L29719) · [Before (L28882-L28884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L28882-L28884)

```diff
-                     function Uz(DD) {
-                       return `${DD.ageBand}|${DD.gameTier}`
-                     }
+                       function Mm(UU) {
+                         return {
+                           checkedNumbers: HC(UU),
+                           numberFacts: zG(UU)
+                         }
+                       }
```

#### 1672. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28886-L28890` → after: `L29721-L29722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29721-L29722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29721-L29722) · [Before (L28886-L28890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L28886-L28890)

```diff
-                     function pz(DD) {
-                       const [ED, aD] = DD.split("|");
-                       return {
-                         ageBand: ED,
-                         gameTier: aD
+                       function Km(UU) {
+                         return `${UU.ageBand}|${UU.gameTier}`
```

#### 1673. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28894-L28930` → after: `L29725-L29757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29725-L29757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29725-L29757) · [Before (L28894-L28930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L28894-L28930)

```diff
-                     function gz(DD) {
-                       var ED, aD;
-                       let {
-                         game: mD,
-                         canOverride: kD,
-                         onOpenStat: TD,
-                         onAnswerShown: vD
-                       } = DD;
-                       const {
-                         t: nD
-                       } = (0, FD.H)(), {
-                         userContext: sD,
-                         isUserContextUpdating: ID
-                       } = (0, jD.d)(), [uD, yD] = (0, cD.useState)(null), [SD, CD] = (0, cD.useState)(null), [VD, eD] = (0, cD.useState)(null), [bD, MD] = (0, cD.useState)(null), [AD, PD] = (0, cD.useState)("asking"), [ND, GD] = (0, cD.useState)(0), tD = (0, cD.useRef)(null), KD  … [truncated]
-                       (0, cD.useEffect)((() => {
-                         if (ID) return;
- ... (21 more removed lines; see GitHub link above)
+                       function Vm(UU) {
+                         const [pU, aU] = UU.split("|");
+                         return {
+                           ageBand: pU,
+                           gameTier: aU
+                         }
+                       }
+ 
+                       function bm(UU) {
+                         var pU, aU;
+                         let {
+                           game: cU,
+                           canOverride: XU,
+                           onOpenStat: dU,
+                           onAnswerShown: HU
+                         } = UU;
+ ... (17 more added lines; see GitHub link above)
```

#### 1674. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28932-L28967` → after: `L29759-L29765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29759-L29765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29759-L29765) · [Before (L28932-L28967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L28932-L28967)

```diff
-                         }(new Kz(sD), JD, ED.edges.length > 0 ? ED : null).then((ED => {
-                           DD && yD(ED)
-                         })).catch((DD => {
-                           console.error("Studio AI couldn't load the game's data", DD)
-                         })), () => {
-                           DD = !1
-                         }
-                       }), [ID, sD, JD]), (0, cD.useEffect)((() => {
-                         if (!qD) return;
-                         const DD = setTimeout((() => {
-                           BD(!1)
-                         }), 2e3);
-                         return () => {
-                           clearTimeout(DD)
-                         }
-                       }), [qD]);
- ... (20 more removed lines; see GitHub link above)
+                         }), [DU, hU, YU]), (0, EU.useEffect)((() => {
+                           if (!BU) return;
+                           const UU = setTimeout((() => {
+                             uU(!1)
+                           }), 2e3);
+                           return () => {
+                             clearTimeout(UU)
```

#### 1675. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28969-L28980` → after: `L29767-L29769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29767-L29769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29767-L29769) · [Before (L28969-L28980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L28969-L28980)

```diff
-                         }(uD)), [uD]),
-                         xD = (0, cD.useMemo)((() => null === uD || null === oD ? null : Yz(NC(uD, pz(oD)))), [uD, oD]),
-                         iD = null === xD ? null : NF(xD.checkedNumbers),
-                         zD = null !== SD,
-                         fD = IE(mD.name) || "game",
-                         lD = function(DD, ED) {
-                           var aD, cD;
-                           return JSON.stringify([pS, DD.gameAnalyticsId, DD.name, null !== (aD = DD.genre) && void 0 !== aD ? aD : null, null !== (cD = DD.description) && void 0 !== cD ? cD : null, DD.gameUpdatedAt, null === DD.ranks, null !== ED && void 0 !== ED ? ED : "estimate … [truncated]
-                         }(JD, null === SD ? null : Uz(SD));
-                       (0, cD.useEffect)((() => {
-                         var DD, ED;
-                         const aD = qC(lD),
+                         }), [BU]);
+                         const NU = null === vU ? null : eV(vU),
+                           LU = null !== nU && void 0 !== nU ? nU : NU,
```

#### 1676. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28982-L29011` → after: `L29771-L29779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29771-L29779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29771-L29779) · [Before (L28982-L29011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L28982-L29011)

```diff
-                           mD = null !== (DD = null === cD || void 0 === cD ? void 0 : cD.ageBand) && void 0 !== DD ? DD : null,
-                           kD = void 0 !== (null === aD || void 0 === aD ? void 0 : aD.ageBand) && null !== mD && aD.ageBand !== mD,
-                           TD = void 0 !== (null === aD || void 0 === aD ? void 0 : aD.numbersKey) && aD.numbersKey === iD ? xD : null;
-                         if (eD(null === aD || kD ? null : {
-                             text: aD.text,
-                             trackLines: null !== (ED = aD.trackLines) && void 0 !== ED ? ED : null,
-                             checks: TD
-                           }), MD(null), PD("asking"), null === uD || null === cD || null === mD || null === iD) return;
-                         const vD = null === uD.worldCode && uD.missing.includes(sy),
-                           nD = null !== aD && function(DD, ED) {
-                             return !(void 0 !== DD.ageBand && DD.ageBand !== ED.ageBand || !0 === DD.isCodeMissing && !ED.isCodeMissing) && (DD.isFinal || DD.numbersKey === ED.numbersKey)
-                           }(aD, {
-                             ageBand: mD,
-                             isCodeMissing: vD,
-                             numbersKey: iD
-                           }) ? aD : null;
- ... (14 more removed lines; see GitHub link above)
+                           SU = (0, EU.useMemo)((() => Ql(vU)), [vU]),
+                           iU = (0, EU.useMemo)((() => null === vU || null === GU ? null : Mm(mV(vU, Vm(GU)))), [vU, GU]),
+                           jU = null === iU ? null : hC(iU.checkedNumbers),
+                           eU = null !== nU,
+                           QU = vp(cU.name) || "game",
+                           tU = ab(YU, null === nU ? null : Km(nU));
+                         (0, EU.useEffect)((() => {
+                           var UU, pU;
+                           const aU = (EU = tU, cb(Hb(), EU, Date.now()));
```

#### 1677. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29013-L29064` → after: `L29781-L29791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29781-L29791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29781-L29791) · [Before (L29013-L29064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29013-L29064)

```diff
-                           const mD = await yD.askRepair(cD, ID.signal);
-                           "unchanged" !== mD.outcome ? "answered" === mD.outcome ? (CD({
-                             text: mD.text,
-                             trackLines: null !== (aD = DD.trackLines) && void 0 !== aD ? aD : null,
-                             checks: ED
-                           }), JC(lD, {
-                             ...DD,
-                             text: mD.text,
-                             isFinal: !0
-                           })) : console.warn(`Studio AI couldn't repair its answer (${mD.outcome}), so the first one stays`) : BC(lD)
-                         };
-                         return (async () => {
-                           if (zD && await hz(lz, ID.signal), null === nD)
-                             for (let DD = 1;; DD++) {
-                               const ED = await yD.askOverview(cD, ID.signal);
-                               if ("answered" === ED.outcome) {
- ... (36 more removed lines; see GitHub link above)
+                           const cU = null === GU ? null : Vm(GU),
+                             XU = null !== (UU = null === cU || void 0 === cU ? void 0 : cU.ageBand) && void 0 !== UU ? UU : null,
+                             dU = void 0 !== (null === aU || void 0 === aU ? void 0 : aU.ageBand) && null !== XU && aU.ageBand !== XU,
+                             HU = void 0 !== (null === aU || void 0 === aU ? void 0 : aU.numbersKey) && aU.numbersKey === jU ? iU : null;
+                           if (CU(null === aU || dU ? null : {
+                               text: aU.text,
+                               trackLines: null !== (pU = aU.trackLines) && void 0 !== pU ? pU : null,
+                               checks: HU
+                             }), WU(null), lU("asking"), null === vU || null === cU || null === XU || null === jU) return;
+                           const sU = null === vU.worldCode && vU.missing.includes(MM),
+                             DU = null !== aU && sb(aU, {
```

#### 1678. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29066` → after: `L29793-L29801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29793-L29801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29793-L29801) · [Before (L29066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29066)

```diff
-                               gameTier: ED
+                               isCodeMissing: sU,
+                               numbersKey: jU
+                             }) ? aU : null;
+                           if (null !== DU && (DU.isFinal || null === IU.current)) return;
+                           const AU = new AbortController,
+                             nU = new yg(hU, YU.gameAnalyticsId, IU.current);
+                           let MU = null !== aU && !dU;
+                           const KU = UU => {
+                               MU ? WU(UU) : (MU = !0, CU(UU))
```

#### 1679. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29068-L29071` → after: `L29803-L29851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29803-L29851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29803-L29851) · [Before (L29068-L29071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29068-L29071)

```diff
-                             cD = null !== RD && Uz(RD) === Uz(aD);
-                           return {
-                             value: Uz(aD),
-                             label: cD ? `${YD(aD)} (${nD("estimate")})` : YD(aD)
+                             VU = setTimeout((() => {
+                               lU((UU => "asking" === UU ? "slow" : UU))
+                             }), Dm);
+                           PU.current = () => {
+                             AU.abort(), lU("stopped")
+                           };
+                           const bU = async (UU, pU) => {
+                             var aU;
+                             const EU = await nU.askRepair(cU, AU.signal);
+                             "unchanged" !== EU.outcome ? "answered" === EU.outcome ? (KU({
+                               text: EU.text,
+                               trackLines: null !== (aU = UU.trackLines) && void 0 !== aU ? aU : null,
+                               checks: pU
+                             }), Db(tU, {
+                               ...UU,
+                               text: EU.text,
+ ... (33 more added lines; see GitHub link above)
```

#### 1680. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29073-L29111` → after: `L29853-L29919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29853-L29919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29853-L29919) · [Before (L29073-L29111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29073-L29111)

```diff
-                         })))),
-                         pD = {
-                           value: "",
-                           label: nD("Estimating...")
-                         },
-                         gD = {
-                           asking: nD("Bot.xd is thinking"),
-                           slow: nD("Bot.xd is still thinking. When the AI is busy, this can take a few minutes."),
-                           stopped: nD("Stopped."),
-                           failed: nD("Bot.xd couldn't answer right now.")
-                         } [AD];
-                       return (0, QD.jsx)(xz, {
-                         title: nD("AI overview"),
-                         text: null !== (aD = null === VD || void 0 === VD ? void 0 : VD.text) && void 0 !== aD ? aD : null,
-                         renderText: (DD, ED) => {
-                           var aD, cD, mD, kD, vD, nD;
- ... (23 more removed lines; see GitHub link above)
+                         }), [vU, GU, iU, jU, eU, tU, hU, YU, RU]), (0, EU.useLayoutEffect)((() => {
+                           ZU || null === rU || (CU(rU), WU(null))
+                         }), [ZU, rU]);
+                         const JU = null !== (pU = null === bU || void 0 === bU ? void 0 : bU.text) && void 0 !== pU ? pU : null;
+                         (0, EU.useEffect)((() => {
+                           null !== JU && (null === HU || void 0 === HU || HU())
+                         }), [JU, HU]);
+                         const yU = UU => `${sU(IV[UU.ageBand])}, ${sU(xV.get(UU.gameTier))}`,
+                           kU = PV.flatMap((UU => ZV.map((pU => {
+                             const aU = {
+                                 ageBand: UU,
+                                 gameTier: pU
+                               },
+                               EU = null !== NU && Km(NU) === Km(aU);
+                             return {
+                               value: Km(aU),
+ ... (51 more added lines; see GitHub link above)
```

#### 1681. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29113` → after: `L29921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29921) · [Before (L29113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29113)

```diff
-                               GD((DD => DD + 1))
+                               CU(rU), WU(null)
```

#### 1682. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29115-L29134` → after: `L29923-L29942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29923-L29942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29923-L29942) · [Before (L29115-L29134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29115-L29134)

```diff
-                             children: nD("Ask again")
-                           })]
-                         }),
-                         note: nD("Answered by AI. AI can get things wrong, so try its ideas and check your numbers afterwards."),
-                         isExpanded: HD,
-                         onExpandedChange: rD,
-                         notice: null === bD ? void 0 : (0, QD.jsxs)(WD.Y, {
-                           onClick: () => {
-                             eD(bD), MD(null)
-                           },
-                           children: [(0, QD.jsx)(wD.e, {
-                             name: "sparkle"
-                           }), nD("A better answer is available")]
-                         }),
-                         actions: (0, QD.jsxs)(QD.Fragment, {
-                           children: [kD && (0, QD.jsx)("div", {
- ... (4 more removed lines; see GitHub link above)
+                             children: [(0, xU.jsx)(fU.d, {
+                               name: "sparkle"
+                             }), sU("A better answer is available")]
+                           }),
+                           actions: (0, xU.jsxs)(xU.Fragment, {
+                             children: [XU && (0, xU.jsx)("div", {
+                               className: "StudioAiAskOverride",
+                               children: (0, xU.jsx)(Up.d, {
+                                 options: null === LU ? [oU] : kU,
+                                 value: null === LU ? oU : kU.find((UU => UU.value === Km(LU))),
+                                 disabled: null === LU,
+                                 onChange: UU => {
+                                   const pU = Vm(UU.value);
+                                   UU.value !== GU && zU(!1), MU(null !== NU && Km(pU) === Km(NU) ? null : pU)
+                                 }
+                               })
+ ... (4 more added lines; see GitHub link above)
```

#### 1683. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29136-L29138` → after: `L29944-L29963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29944-L29963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29944-L29963) · [Before (L29136-L29138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29136-L29138)

```diff
-                               onChange: DD => {
-                                 const ED = pz(DD.value);
-                                 DD.value !== oD && rD(!1), CD(null !== RD && Uz(ED) === Uz(RD) ? null : ED)
+                               onClick: () => {
+                                 null !== vU && (0, np.downloadBlob)(new Blob([(0, dm.c)(OV(vU))], {
+                                   type: "application/zip"
+                                 }), `${QU} - AI prompts.zip`)
+                               }
+                             }), (0, xU.jsx)(Mp, {
+                               small: !0,
+                               icon: BU ? "check" : "file-lines",
+                               label: sU("Download and copy this prompt to ask any AI about your game"),
+                               disabled: null === LU,
+                               onClick: () => {
+                                 if (null === vU || null === LU) return;
+                                 const UU = wV(vU, LU);
+                                 (0, np.downloadBlob)(new Blob([UU], {
+                                   type: "text/markdown;charset=utf-8"
+                                 }), `${QU} - AI prompt.md`), (0, kh.h)(UU).then((() => {
+ ... (4 more added lines; see GitHub link above)
```

#### 1684. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29141-L29166` → after: `L29984-L30024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29984-L30024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29984-L30024) · [Before (L29141-L29166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29141-L29166)

```diff
-                           }), kD && (0, QD.jsx)(yE, {
-                             small: !0,
-                             icon: "layer-group",
-                             label: nD("Download the AI prompt for every age and game stage"),
-                             disabled: null === uD,
-                             onClick: () => {
-                               null !== uD && (0, uE.downloadBlob)(new Blob([(0, Lz.b)(tC(uD))], {
-                                 type: "application/zip"
-                               }), `${fD} - AI prompts.zip`)
-                             }
-                           }), (0, QD.jsx)(yE, {
-                             small: !0,
-                             icon: qD ? "check" : "file-lines",
-                             label: nD("Download and copy this prompt to ask any AI about your game"),
-                             disabled: null === XD,
-                             onClick: () => {
- ... (10 more removed lines; see GitHub link above)
+                           }
+                         }
+                         const {
+                           preview: aU
+                         } = UU;
+                         return {
+                           gameAnalyticsId: (0, HU.d)(aU.schematicId),
+                           name: aU.name,
+                           thumbnail: (0, xU.jsx)(qU.c, {
+                             game: aU
+                           })
+                         }
+                       }
+ 
+                       function lm(UU) {
+                         let {
+ ... (25 more added lines; see GitHub link above)
```

#### 1685. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29169-L29206` → after: `L30027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30027) · [Before (L29169-L29206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29169-L29206)

```diff
-                       })
-                     }
-                     var Zz = aD(3074),
-                       Oz = aD(8691),
-                       dz = aD(2108);
-                     const Df = 8,
-                       Ef = 300;
- 
-                     function af(DD) {
-                       let {
-                         isSelected: ED,
-                         onSelect: aD,
-                         icon: cD,
-                         thumbnail: mD,
-                         name: kD
-                       } = DD;
- ... (22 more removed lines; see GitHub link above)
+                       }
```

#### 1686. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29208-L29260` → after: `L30029-L30048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30029-L30048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30029-L30048) · [Before (L29208-L29260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29208-L29260)

```diff
-                     function mf(DD) {
-                       let {
-                         selection: ED,
-                         onSelect: aD,
-                         excludeSchematicId: mD
-                       } = DD;
-                       const {
-                         t: kD
-                       } = (0, FD.H)(), {
-                         userContext: TD,
-                         isUserContextUpdating: nD
-                       } = (0, jD.d)(), [sD, ID] = (0, cD.useState)(!1), [uD, yD] = (0, cD.useState)(""), [SD, eD] = (0, cD.useState)(""), [bD, PD] = (0, cD.useState)(null), [ND, GD] = (0, cD.useState)(!1), tD = (0, cD.useRef)(null), HD = (0, cD.useRef)(null), rD = (0, cD.useRef)( … [truncated]
-                       (0, Zz.e)(tD, (() => {
-                         ID(!1)
-                       }), HD), (0, cD.useEffect)((() => {
-                         const DD = setTimeout((() => {
- ... (37 more removed lines; see GitHub link above)
+                       function Rm(UU) {
+                         let {
+                           selection: pU,
+                           onSelect: aU,
+                           excludeSchematicId: cU
+                         } = UU;
+                         const {
+                           t: XU
+                         } = (0, KU.J)(), {
+                           userContext: dU,
+                           isUserContextUpdating: HU
+                         } = (0, VU.d)(), [sU, hU] = (0, EU.useState)(!1), [DU, vU] = (0, EU.useState)(""), [AU, nU] = (0, EU.useState)(""), [CU, rU] = (0, EU.useState)(null), [qU, lU] = (0, EU.useState)(!1), RU = (0, EU.useRef)(null), FU = (0, EU.useRef)(null), PU = (0, EU.useRef … [truncated]
+                         (0, Cm.e)(RU, (() => {
+                           hU(!1)
+                         }), FU), (0, EU.useEffect)((() => {
+                           const UU = setTimeout((() => {
+ ... (4 more added lines; see GitHub link above)
```

#### 1687. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29262-L29269` → after: `L30050-L30095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30050-L30095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30050-L30095) · [Before (L29262-L29269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29262-L29269)

```diff
-                           const {
-                             preview: aD
-                           } = DD;
-                           return {
-                             gameAnalyticsId: (0, vD.d)(aD.schematicId),
-                             name: aD.name,
-                             thumbnail: (0, QD.jsx)(AD.d, {
-                               game: aD
+                         }), [DU]);
+                         const ZU = dU.playerHasRank("developer");
+                         (0, EU.useEffect)((() => {
+                           if (!sU || HU) return;
+                           const UU = PU.current + 1;
+                           PU.current = UU, lU(!1), bU.e.getPublishedGamePreviews(dU, {
+                             searchQuery: "" === AU ? null : AU,
+                             pageNumber: 1,
+                             pageSize: fm,
+                             onlyFavouriteGames: !1,
+                             onlyOwnedGames: !1,
+                             onlyApprovedGames: !1,
+                             schematicIdsToExclude: null === cU ? [] : [cU],
+                             gameCategories: [],
+                             upAndComing: !1,
+                             firstPartyGameNames: ZU ? MU.e : void 0
+ ... (30 more added lines; see GitHub link above)
```

#### 1688. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29271-L29317` → after: `L30097-L30104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30097-L30104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30097-L30104) · [Before (L29271-L29317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29271-L29317)

```diff
-                           }
-                         }(DD, kD))),
-                         JD = {
-                           type: "customGamePercentiles"
-                         },
-                         RD = "customGamePercentiles" === ED.type ? kD("studio:comparisonCustomGamePercentiles") : ED.name,
-                         XD = DD => {
-                           aD(DD), ID(!1)
-                         };
-                       return (0, QD.jsxs)("div", {
-                         className: "StudioComparisonPicker",
-                         children: [(0, QD.jsx)("div", {
-                           className: "StudioComparisonPickerAnchor",
-                           ref: HD,
-                           children: (0, QD.jsxs)(WD.Y, {
-                             active: sD,
- ... (31 more removed lines; see GitHub link above)
+                           }), sU && (0, xU.jsxs)(Tp.e, {
+                             level: 2,
+                             surface: "card",
+                             className: "StudioComparisonPickerPanel",
+                             ref: RU,
+                             children: [(0, xU.jsx)(lm, {
+                               isSelected: Ra(pU, BU),
+                               onSelect: () => {
```

#### 1689. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29319-L29342` → after: `L30106-L30117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30106-L30117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30106-L30117) · [Before (L29319-L29342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29319-L29342)

```diff
-                               }
-                             })]
-                           }), (0, QD.jsxs)("div", {
-                             className: "StudioComparisonPickerResults",
-                             children: [null === BD && !ND && (0, QD.jsx)("div", {
-                               className: "StudioComparisonPickerMessage",
-                               children: (0, QD.jsx)(MD.c, {
-                                 loaderType: "Secondary"
-                               })
-                             }), ND && (0, QD.jsx)("div", {
-                               className: "StudioComparisonPickerMessage SmallTextLight",
-                               children: kD("studio:comparisonSearchFailed")
-                             }), !ND && null !== BD && 0 === BD.length && (0, QD.jsx)("div", {
-                               className: "StudioComparisonPickerMessage SmallTextLight",
-                               children: kD("general:noResults")
-                             }), !ND && null !== BD && BD.map((DD => {
- ... (8 more removed lines; see GitHub link above)
+                               },
+                               icon: (0, xU.jsx)(fU.d, {
+                                 name: "globe"
+                               }),
+                               name: XU("studio:comparisonCustomGamePercentiles")
+                             }), (0, xU.jsxs)("div", {
+                               className: "StudioComparisonPickerSearch",
+                               children: [(0, xU.jsx)(fU.d, {
+                                 name: "magnifying-glass"
+                               }), (0, xU.jsx)(IU.e, {
+                                 placeholderText: XU("studio:comparisonSearchGames"),
+                                 onValueChange: UU => {
```

#### 1690. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29344-L29348` → after: `L30119-L30149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30119-L30149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30119-L30149) · [Before (L29344-L29348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29344-L29348)

```diff
-                                 },
-                                 thumbnail: DD.thumbnail,
-                                 name: DD.name
-                               }, DD.gameAnalyticsId)
-                             }))]
+                                 }
+                               })]
+                             }), (0, xU.jsxs)("div", {
+                               className: "StudioComparisonPickerResults",
+                               children: [null === zU && !qU && (0, xU.jsx)("div", {
+                                 className: "StudioComparisonPickerMessage",
+                                 children: (0, xU.jsx)(WU.c, {
+                                   loaderType: "Secondary"
+                                 })
+                               }), qU && (0, xU.jsx)("div", {
+                                 className: "StudioComparisonPickerMessage SmallTextLight",
+                                 children: XU("studio:comparisonSearchFailed")
+                               }), !qU && null !== zU && 0 === zU.length && (0, xU.jsx)("div", {
+                                 className: "StudioComparisonPickerMessage SmallTextLight",
+                                 children: XU("general:noResults")
+                               }), !qU && null !== zU && zU.map((UU => {
+ ... (15 more added lines; see GitHub link above)
```

#### 1691. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29350-L29352` → after: `L30151-L30152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30151-L30152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30151-L30152) · [Before (L29350-L29352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29350-L29352)

```diff
-                         })]
-                       })
-                     }
+                         })
+                       }
```

#### 1692. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29354-L29376` → after: `L30154-L30155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30154-L30155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30154-L30155) · [Before (L29354-L29376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29354-L29376)

```diff
-                     function kf(DD) {
-                       let {
-                         selection: ED,
-                         onSelect: aD,
-                         excludeSchematicId: cD,
-                         isUnavailable: mD,
-                         platformScope: kD,
-                         onPlatformScopeChange: TD
-                       } = DD;
-                       const {
-                         t: vD
-                       } = (0, FD.H)(), nD = function(DD) {
-                         return Ra.e.map((ED => ({
-                           value: ED,
-                           label: xa(ED, DD)
-                         })))
- ... (7 more removed lines; see GitHub link above)
+                       function Fm(UU) {
+                         let {
```

#### 1693. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29379-L29384` → after: `L30158-L30167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30158-L30167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30158-L30167) · [Before (L29379-L29384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29379-L29384)

```diff
-                           excludeSchematicId: cD
-                         }), (0, QD.jsx)(zD.c, {
-                           hoverInfo: vD("studio:comparisonInfo"),
-                           placement: "top"
-                         }), (0, QD.jsxs)("span", {
-                           className: "StudioComparisonBarDevice",
+                           excludeSchematicId: EU,
+                           isUnavailable: cU,
+                           platformScope: XU,
+                           onPlatformScopeChange: dU
+                         } = UU;
+                         const {
+                           t: HU
+                         } = (0, KU.J)(), sU = dE(HU);
+                         return (0, xU.jsxs)("div", {
+                           className: "StudioComparisonBar",
```

#### 1694. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29387` → after: `L30170-L30174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30170-L30174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30170-L30174) · [Before (L29387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29387)

```diff
-                             children: vD("studio:device")
+                             children: HU("studio:compareAgainst")
+                           }), (0, xU.jsx)(Rm, {
+                             selection: pU,
+                             onSelect: aU,
+                             excludeSchematicId: EU
```

#### 1695. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29389-L29394` → after: `L30176-L30193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30176-L30193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30176-L30193) · [Before (L29389-L29394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29389-L29394)

```diff
-                             options: nD,
-                             value: nD.find((DD => DD.value === kD)),
-                             onChange: DD => {
-                               TD(DD.value)
-                             },
-                             keyboard: !0
+                             hoverInfo: HU("studio:comparisonInfo"),
+                             placement: "top"
+                           }), (0, xU.jsxs)("span", {
+                             className: "StudioComparisonBarDevice",
+                             children: [(0, xU.jsx)("span", {
+                               className: "StudioComparisonBarLabel SmallTextLight",
+                               children: HU("studio:device")
+                             }), (0, xU.jsx)(Up.d, {
+                               options: sU,
+                               value: sU.find((UU => UU.value === XU)),
+                               onChange: UU => {
+                                 dU(UU.value)
+                               },
+                               keyboard: !0
+                             })]
+                           }), cU && (0, xU.jsx)("span", {
+ ... (2 more added lines; see GitHub link above)
```

#### 1696. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29396-L29415` → after: `L30195-L30210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30195-L30210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30195-L30210) · [Before (L29396-L29415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29396-L29415)

```diff
-                         }), mD && (0, QD.jsx)("span", {
-                           className: "StudioComparisonBarUnavailable SmallTextLight",
-                           children: vD("studio:comparisonUnavailable")
-                         })]
-                       })
-                     }
-                     var Tf = aD(5279),
-                       vf = aD(5288),
-                       nf = aD(5356),
-                       sf = aD(10365),
-                       If = aD(6377);
-                     const uf = 1e3;
- 
-                     function yf(DD, ED) {
-                       const aD = Math.max(0, Math.round(DD / 1e3));
-                       return ED("studio:boostDuration", {
- ... (4 more removed lines; see GitHub link above)
+                         })
+                       }
+                       var Pm = aU(5405),
+                         Im = aU(5414),
+                         Zm = aU(5475),
+                         xm = aU(10451),
+                         zm = aU(6503);
+                       const Bm = 1e3;
+ 
+                       function um(UU, pU) {
+                         const aU = Math.max(0, Math.round(UU / 1e3));
+                         return pU("studio:boostDuration", {
+                           minutes: Math.floor(aU / 60),
+                           seconds: String(aU % 60).padStart(2, "0")
+                         })
+                       }
```

#### 1697. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29417-L29421` → after: `L30212-L30216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30212-L30216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30212-L30216) · [Before (L29417-L29421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29417-L29421)

```diff
-                     function Sf(DD) {
-                       const ED = Math.ceil(Math.max(0, DD) / 36e5),
-                         aD = Math.floor(ED / 24);
-                       return aD >= 1 ? `${aD} day${1===aD?"":"s"}` : ED >= 1 ? `${ED} hour${1===ED?"":"s"}` : "less than an hour"
-                     }
+                       function Ym(UU) {
+                         const pU = Math.ceil(Math.max(0, UU) / 36e5),
+                           aU = Math.floor(pU / 24);
+                         return aU >= 1 ? `${aU} day${1===aU?"":"s"}` : pU >= 1 ? `${pU} hour${1===pU?"":"s"}` : "less than an hour"
+                       }
```

#### 1698. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29423-L29459` → after: `L30218-L30252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30218-L30252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30218-L30252) · [Before (L29423-L29459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29423-L29459)

```diff
-                     function Cf(DD) {
-                       var ED, aD, mD;
-                       let {
-                         schematicId: kD,
-                         published: vD,
-                         approvalInfo: nD,
-                         userContext: sD
-                       } = DD;
-                       const {
-                         t: ID
-                       } = (0, FD.H)(), {
-                         statusText: uD,
-                         rowText: yD
-                       } = (0, sf.i)(), [SD, CD] = (0, cD.useState)(null), [jD, eD] = (0, cD.useState)(!1);
-                       (0, nf.c)();
-                       const bD = (0, Tf.A)();
- ... (21 more removed lines; see GitHub link above)
+                       function Nm(UU) {
+                         var pU, aU, cU;
+                         let {
+                           schematicId: XU,
+                           published: HU,
+                           approvalInfo: sU,
+                           userContext: hU
+                         } = UU;
+                         const {
+                           t: DU
+                         } = (0, KU.J)(), {
+                           statusText: vU,
+                           rowText: AU
+                         } = (0, xm.d)(), [nU, MU] = (0, EU.useState)(null), [VU, CU] = (0, EU.useState)(!1);
+                         (0, Zm.e)();
+                         const rU = (0, Pm.A)();
+ ... (19 more added lines; see GitHub link above)
```

#### 1699. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29461-L29463` → after: `L30254-L30269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30254-L30269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30254-L30269) · [Before (L29461-L29463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29461-L29463)

```diff
-                             className: "StudioGameBoostTitle",
-                             children: [(0, QD.jsx)(wD.e, {
-                               name: "ranking-star"
+                             className: "StudioGameBoostInfo",
+                             children: [(0, xU.jsxs)("div", {
+                               className: "StudioGameBoostTitle",
+                               children: [(0, xU.jsx)(fU.d, {
+                                 name: "ranking-star"
+                               }), (0, xU.jsx)("span", {
+                                 children: DU("studio:boostTitle")
+                               })]
+                             }), (0, xU.jsx)("div", {
+                               className: "StudioGameBoostDetail",
+                               children: DU("studio:boostExplainer")
+                             })]
+                           }), (0, xU.jsxs)("div", {
+                             className: "StudioGameBoostStat",
+                             children: [(0, xU.jsx)("span", {
+                               className: "StudioGameBoostStatValue StudioGameBoostSkeletonBar"
```

#### 1700. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29465` → after: `L30271-L30272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30271-L30272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30271-L30272) · [Before (L29465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29465)

```diff
-                               children: ID("studio:boostTitle")
+                               className: "StudioGameBoostStatLabel",
+                               children: DU("studio:boostTokensLeftLabel")
```

#### 1701. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29467-L29477` → after: `L30274-L30278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30274-L30278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30274-L30278) · [Before (L29467-L29477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29467-L29477)

```diff
-                           }), (0, QD.jsx)("div", {
-                             className: "StudioGameBoostDetail",
-                             children: ID("studio:boostExplainer")
-                           })]
-                         }), (0, QD.jsxs)("div", {
-                           className: "StudioGameBoostStat",
-                           children: [(0, QD.jsx)("span", {
-                             className: "StudioGameBoostStatValue StudioGameBoostSkeletonBar"
-                           }), (0, QD.jsx)("span", {
-                             className: "StudioGameBoostStatLabel",
-                             children: ID("studio:boostTokensLeftLabel")
+                           }), (0, xU.jsxs)(TU.c, {
+                             disabled: !0,
+                             children: [(0, xU.jsx)(fU.d, {
+                               name: "ranking-star"
+                             }), " ", DU("studio:boostStart")]
```

#### 1702. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29479-L29510` → after: `L30280-L30303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30280-L30303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30280-L30303) · [Before (L29479-L29510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29479-L29510)

```diff
-                         }), (0, QD.jsxs)(WD.h, {
-                           disabled: !0,
-                           children: [(0, QD.jsx)(wD.e, {
-                             name: "ranking-star"
-                           }), " ", ID("studio:boostStart")]
-                         })]
-                       });
-                       const GD = DD => {
-                           eD(!0), DD.then((DD => {
-                             CD(DD)
-                           })).catch((DD => {
-                             var ED;
-                             console.error("Failed to change game boost", DD), uc.NotificationProvider.showAlertPopup({
-                               title: ID("studio:boostFailed"),
-                               subtitle: null !== (ED = null === DD || void 0 === DD ? void 0 : DD.errorMessageForUser) && void 0 !== ED ? ED : ""
-                             })
- ... (16 more removed lines; see GitHub link above)
+                         });
+                         const FU = UU => {
+                             CU(!0), UU.then((UU => {
+                               MU(UU)
+                             })).catch((UU => {
+                               var pU;
+                               console.error("Failed to change game boost", UU), SE.NotificationProvider.showAlertPopup({
+                                 title: DU("studio:boostFailed"),
+                                 subtitle: null !== (pU = null === UU || void 0 === UU ? void 0 : UU.errorMessageForUser) && void 0 !== pU ? pU : ""
+                               })
+                             })).finally((() => {
+                               CU(!1)
+                             }))
+                           },
+                           PU = null === qU ? 0 : Math.max(0, qU.endsAt - rU),
+                           IU = null !== WU && WU.endsAt > rU && WU.schematicId !== XU,
+ ... (8 more added lines; see GitHub link above)
```

#### 1703. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29512-L29514` → after: `L30305-L30332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30305-L30332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30305-L30332) · [Before (L29512-L29514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29512-L29514)

```diff
-                             className: "StudioGameBoostTitle",
-                             children: [(0, QD.jsx)(wD.e, {
-                               name: "ranking-star"
+                             className: "StudioGameBoostInfo",
+                             children: [(0, xU.jsxs)("div", {
+                               className: "StudioGameBoostTitle",
+                               children: [(0, xU.jsx)(fU.d, {
+                                 name: "ranking-star"
+                               }), (0, xU.jsx)("span", {
+                                 children: DU("studio:boostTitle")
+                               })]
+                             }), null !== qU && (0, xU.jsx)("div", {
+                               className: "StudioGameBoostDetail",
+                               children: DU("studio:boostRunning")
+                             }), null === qU && !IU && (0, xU.jsx)("div", {
+                               className: "StudioGameBoostDetail",
+                               children: DU("studio:boostExplainer")
+                             }), null === qU && !IU && !ZU && null !== nU.nextTokenAvailableAt && (0, xU.jsx)("div", {
+                               className: "StudioGameBoostDetail",
+ ... (12 more added lines; see GitHub link above)
```

#### 1704. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29516` → after: `L30334-L30335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30334-L30335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30334-L30335) · [Before (L29516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29516)

```diff
-                               children: ID("studio:boostTitle")
+                               className: "StudioGameBoostStatLabel",
+                               children: DU("studio:boostTimeLeftLabel")
```

#### 1705. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29518-L29548` → after: `L30337-L30390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30337-L30390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30337-L30390) · [Before (L29518-L29548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29518-L29548)

```diff
-                           }), null !== AD && (0, QD.jsx)("div", {
-                             className: "StudioGameBoostDetail",
-                             children: ID("studio:boostRunning")
-                           }), null === AD && !KD && (0, QD.jsx)("div", {
-                             className: "StudioGameBoostDetail",
-                             children: ID("studio:boostExplainer")
-                           }), null === AD && !KD && !HD && null !== SD.nextTokenAvailableAt && (0, QD.jsx)("div", {
-                             className: "StudioGameBoostDetail",
-                             children: ID("studio:boostNoTokensLeft", {
-                               time: Sf(SD.nextTokenAvailableAt - bD)
-                             })
-                           }), KD && (0, QD.jsx)("div", {
-                             className: "StudioGameBoostDetail",
-                             children: ID("studio:boostBusyOnOtherGame")
-                           })]
-                         }), !KD && null !== AD && (0, QD.jsxs)("div", {
- ... (15 more removed lines; see GitHub link above)
+                           }), !IU && null === qU && (0, xU.jsxs)("div", {
+                             className: "StudioGameBoostStat",
+                             children: [(0, xU.jsx)("span", {
+                               className: "StudioGameBoostStatValue",
+                               children: DU("studio:boostTokensValue", {
+                                 remaining: nU.tokensRemaining,
+                                 total: nU.tokensPerPeriod
+                               })
+                             }), (0, xU.jsx)("span", {
+                               className: "StudioGameBoostStatLabel",
+                               children: DU("studio:boostTokensLeftLabel")
+                             })]
+                           }), null === qU && (0, xU.jsx)(QU.g, {
+                             hideTooltip: RU,
+                             delayShow: 0,
+                             tooltipInner: (0, xU.jsxs)("div", {
+ ... (38 more added lines; see GitHub link above)
```

#### 1706. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29550-L29574` → after: `L30392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30392) · [Before (L29550-L29574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29550-L29574)

```diff
-                           }), (0, QD.jsx)("span", {
-                             className: "StudioGameBoostStatLabel",
-                             children: ID("studio:boostTokensLeftLabel")
-                           })]
-                         }), null === AD && (0, QD.jsx)(zD.d, {
-                           hideTooltip: ND,
-                           delayShow: 0,
-                           tooltipInner: (0, QD.jsxs)("div", {
-                             className: "StudioGameBoostApprovalTooltip",
-                             children: [(0, QD.jsx)("div", {
-                               children: ID("studio:boostNeedsApproval")
-                             }), null !== nD && 0 === rD.length && (0, QD.jsx)("div", {
-                               children: uD(nD.status)
-                             }), rD.map((DD => {
-                               const {
-                                 label: ED,
- ... (9 more removed lines; see GitHub link above)
+                           }), null !== qU && (0, xU.jsx)(TU.K, {
```

#### 1707. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29578-L29586` → after: `L30396-L30399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30396-L30399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30396-L30399) · [Before (L29578-L29586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29578-L29586)

```diff
-                                 icon: "ranking-star",
-                                 title: "studio:boostStartConfirmTitle",
-                                 subtitle: "studio:boostStartConfirmSubtitle",
-                                 textOpts: {
-                                   subtitle: {
-                                     remaining: SD.tokensRemaining
-                                   }
-                                 },
-                                 confirmText: "studio:boostStart",
+                                 title: "studio:boostStopConfirmTitle",
+                                 subtitle: "studio:boostStopConfirmSubtitle",
+                                 confirmText: "studio:boostStop",
+                                 tone: "destructive",
```

#### 1708. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29588` → after: `L30401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30401) · [Before (L29588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29588)

```diff
-                                 unlockPointerKey: "startGameBoostPrompt"
+                                 unlockPointerKey: "stopGameBoostPrompt"
```

#### 1709. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29590` → after: `L30403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30403) · [Before (L29590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29590)

```diff
-                                 !0 === DD && GD(VD.b.startGameBoost(sD, kD))
+                                 !0 === UU && FU(bU.e.stopGameBoost(hU, XU))
```

#### 1710. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29593-L29639` → after: `L30406-L30446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30406-L30446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30406-L30446) · [Before (L29593-L29639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29593-L29639)

```diff
-                             children: [(0, QD.jsx)(wD.e, {
-                               name: "ranking-star"
-                             }), " ", ID("studio:boostStart")]
-                           })
-                         }), null !== AD && (0, QD.jsx)(WD.R, {
-                           loading: jD,
-                           onClick: () => {
-                             uc.NotificationProvider.showPromptPopup({
-                               title: "studio:boostStopConfirmTitle",
-                               subtitle: "studio:boostStopConfirmSubtitle",
-                               confirmText: "studio:boostStop",
-                               tone: "destructive",
-                               cancelText: "general:cancel",
-                               unlockPointerKey: "stopGameBoostPrompt"
-                             }).getResult().then((DD => {
-                               !0 === DD && GD(VD.b.stopGameBoost(sD, kD))
- ... (31 more removed lines; see GitHub link above)
+                             children: DU("studio:boostStop")
+                           })]
+                         })
+                       }
+                       var Lm = aU(10457);
+ 
+                       function Gm(UU, pU, aU) {
+                         const [cU, XU] = (0, EU.useState)(null), [dU, HU] = (0, EU.useState)(0);
+                         (0, EU.useEffect)((() => {
+                           XU(null)
+                         }), [UU, aU]), (0, EU.useEffect)((() => {
+                           if (!aU) return;
+                           let EU = !1;
+                           return bU.e.getGameApprovalInfo(pU, UU).then((UU => {
+                             EU || XU(UU)
+                           })).catch((UU => {
+ ... (25 more added lines; see GitHub link above)
```

#### 1711. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29653-L29725` → after: `L30460-L30463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30460-L30463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30460-L30463) · [Before (L29653-L29725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29653-L29725)

```diff
-                             cD.disconnect()
-                           }
-                         }), [DD, ED])
-                       }(SD, yD);
-                       const jD = (0, ef.e)(aD, ID, uD),
-                         VD = jD && "on" === ID,
-                         eD = ED ? function(DD, ED, aD) {
-                           return "manage" === DD || "customEvents" === DD || "replays" === DD && ED || "monetise" === DD && aD ? DD : Mf
-                         }(nD.get(wf), jD, aD) : Mf;
- 
-                       function bD(DD) {
-                         sD((ED => {
-                           (0, BD.i)(ED, wf, DD === Mf ? null : DD)
-                         }))
-                       }
-                       const wD = VD ? DD => {
- ... (57 more removed lines; see GitHub link above)
+                             EU.disconnect()
+                           }
+                         }), [UU, pU])
+                       }
```

#### 1712. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29727-L29729` → after: `L30465-L30547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30465-L30547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30465-L30547) · [Before (L29727-L29729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29727-L29729)

```diff
-                     function tf() {
-                       return Promise.all([aD.e(103), aD.e(102), aD.e(105), aD.e(104), aD.e(106), aD.e(101), aD.e(129), aD.e(176)]).then((() => aD(44658)))
-                     }
+                       function om(UU) {
+                         let {
+                           canManage: pU,
+                           isOwnerOrDeveloper: aU,
+                           gameAnalyticsId: cU,
+                           userContext: XU,
+                           content: dU
+                         } = UU;
+                         const {
+                           t: HU
+                         } = (0, KU.J)(), [sU, hU] = (0, YU.l)(), DU = (0, jm.p)();
+                         (0, EU.useEffect)((() => {
+                           aU && im.c.startNow()
+                         }), [aU]);
+                         const [vU] = (0, EU.useState)((() => (0, jm.f)() || "replays" === sU.get(tm))), [AU] = (0, EU.useState)((() => null !== sU.get(tm))), [nU, MU] = (0, EU.useState)(null);
+                         km(nU, AU);
+ ... (67 more added lines; see GitHub link above)
```

#### 1713. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29731-L29739` → after: `L30549-L30551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30549-L30551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30549-L30551) · [Before (L29731-L29739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29731-L29739)

```diff
-                     function Kf(DD) {
-                       let {
-                         children: ED
-                       } = DD;
-                       return (0, QD.jsx)("div", {
-                         className: "StudioMonetise StudioGameMonetise",
-                         children: ED
-                       })
-                     }
+                       function Om() {
+                         return Promise.all([aU.e(103), aU.e(102), aU.e(105), aU.e(104), aU.e(106), aU.e(101), aU.e(129), aU.e(176)]).then((() => aU(44826)))
+                       }
```

#### 1714. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29741-L29748` → after: `L30553-L30559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30553-L30559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30553-L30559) · [Before (L29741-L29748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29741-L29748)

```diff
-                     function Hf() {
-                       const {
-                         t: DD
-                       } = (0, FD.H)();
-                       return (0, QD.jsx)(Kf, {
-                         children: (0, QD.jsx)("div", {
-                           className: "StudioPageMessage",
-                           children: DD("creatorMonetise:failedToLoad")
+                       function Uw(UU) {
+                         let {
+                           children: pU
+                         } = UU;
+                         return (0, xU.jsx)("div", {
+                           className: "StudioMonetise StudioGameMonetise",
+                           children: pU
```

#### 1715. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29750-L29752` → after: `L30561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30561) · [Before (L29750-L29752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29750-L29752)

```diff
-                       })
-                     }
-                     const Qf = (0, cD.lazy)((() => (0, Nf.c)(tf(), (DD => DD.default), Hf)));
+                       }
```

#### 1716. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29754-L29756` → after: `L30563-L30567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30563-L30567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30563-L30567) · [Before (L29754-L29756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29754-L29756)

```diff
-                     function rf(DD) {
-                       return (0, QD.jsx)(cD.Suspense, {
-                         fallback: (0, QD.jsx)(Kf, {
+                       function pw() {
+                         const {
+                           t: UU
+                         } = (0, KU.J)();
+                         return (0, xU.jsx)(Uw, {
```

#### 1717. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29758-L29759` → after: `L30569-L30570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30569-L30570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30569-L30570) · [Before (L29758-L29759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29758-L29759)

```diff
-                             className: "StudioPageLoader",
-                             children: (0, QD.jsx)(MD.c, {})
+                             className: "StudioPageMessage",
+                             children: UU("creatorMonetise:failedToLoad")
```

#### 1718. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29765-L29768` → after: `L30573-L30574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30573-L30574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30573-L30574) · [Before (L29765-L29768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29765-L29768)

```diff
-                       })
-                     }
-                     var qf = aD(10413);
-                     const Bf = "metrics";
+                       }
+                       const aw = (0, EU.lazy)((() => (0, mm.c)(Om(), (UU => UU.default), pw)));
```

#### 1719. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29770-L29815` → after: `L30576-L30582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30576-L30582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30576-L30582) · [Before (L29770-L29815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29770-L29815)

```diff
-                     function Jf(DD) {
-                       let {
-                         tab: ED,
-                         game: aD,
-                         ai: mD,
-                         manage: kD,
-                         statRequests: vD,
-                         replays: nD = null,
-                         monetise: sD = null
-                       } = DD;
-                       const [ID, uD] = (0, cD.useState)({
-                         type: "customGamePercentiles"
-                       }), [yD, SD] = (0, cD.useState)("all"), CD = function(DD, ED) {
-                         const {
-                           userContext: aD,
-                           isUserContextUpdating: mD
- ... (30 more removed lines; see GitHub link above)
+                       function Ew(UU) {
+                         return (0, xU.jsx)(EU.Suspense, {
+                           fallback: (0, xU.jsx)(Uw, {
+                             children: (0, xU.jsx)("div", {
+                               className: "StudioPageLoader",
+                               children: (0, xU.jsx)(WU.c, {})
+                             })
```

#### 1720. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29817-L29843` → after: `L30584-L30590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30584-L30590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30584-L30590) · [Before (L29817-L29843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29817-L29843)

```diff
-                           children: mD
-                         }), "metrics" === ED && (0, QD.jsx)(Za, {
-                           game: aD,
-                           comparisonSelection: ID,
-                           comparisonStats: CD,
-                           platformScope: yD
-                         }), "replays" === ED && nD, "customEvents" === ED && (0, QD.jsx)(Dn, {
-                           game: aD,
-                           statRequest: vD.request,
-                           onStatRequestApplied: vD.onApplied,
-                           answerId: vD.answerId
-                         }, aD.gameAnalyticsId), "manage" === ED && kD, "monetise" === ED && sD]
-                       })
-                     }
-                     const Rf = 15e3;
- 
- ... (11 more removed lines; see GitHub link above)
+                           children: (0, xU.jsx)(aw, {
+                             ...UU
+                           })
+                         })
+                       }
+                       var Xw = aU(10498);
+                       const dw = "metrics";
```

#### 1721. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29845-L29850` → after: `L30592-L30600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30592-L30600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30592-L30600) · [Before (L29845-L29850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29845-L29850)

```diff
-                     function Lf(DD, ED) {
-                       return null === ED ? {
-                         ranks: null,
-                         ranksByPlatform: {}
-                       } : da(["bloxd", (0, dz.i)(DD)], ED)
-                     }
+                       function Hw() {
+                         const [UU, pU] = (0, YU.l)();
+                         return [(aU = UU.get(Tm.B), "manage" === aU || "customEvents" === aU ? aU : dw), function(UU) {
+                           pU((pU => {
+                             (0, YU.h)(pU, Tm.B, UU === dw ? null : UU)
+                           }))
+                         }];
+                         var aU
+                       }
```

#### 1722. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29852-L29859` → after: `L30602-L30642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30602-L30642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30602-L30642) · [Before (L29852-L29859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29852-L29859)

```diff
-                     function xf(DD, ED, aD) {
-                       return {
-                         gameAnalyticsId: (0, vD.f)(DD, !0),
-                         name: (0, dz.n)(DD, aD),
-                         ...Lf(DD, ED),
-                         gameUpdatedAt: null,
-                         gameBoostHistory: [],
-                         schematicId: null
+                       function sw(UU) {
+                         let {
+                           tab: pU,
+                           game: aU,
+                           ai: cU,
+                           manage: XU,
+                           statRequests: HU,
+                           replays: sU = null,
+                           monetise: hU = null
+                         } = UU;
+                         const [DU, vU] = (0, EU.useState)({
+                           type: "customGamePercentiles"
+                         }), [AU, nU] = (0, EU.useState)("all"), MU = UE(DU, AU);
+                         return (0, xU.jsxs)(Tp.e, {
+                           level: 2,
+                           surface: "panel",
+ ... (25 more added lines; see GitHub link above)
```

#### 1723. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29861` → after: `L30644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30644) · [Before (L29861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29861)

```diff
-                     }
+                       const hw = 15e3;
```

#### 1724. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29863-L29892` → after: `L30646-L30652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30646-L30652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30646-L30652) · [Before (L29863-L29892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29863-L29892)

```diff
-                     function zf(DD, ED) {
-                       const [aD, mD] = (0, cD.useState)({
-                         ccu: DD.ccu,
-                         favourites: DD.favourites,
-                         publishedAt: DD.publishedAt,
-                         gameUpdatedAt: DD.gameUpdatedAt,
-                         gameBoostHistory: DD.gameBoostHistory
-                       }), {
-                         schematicId: kD
-                       } = DD;
-                       return (0, cD.useEffect)((() => {
-                         let DD = !1;
-                         const aD = setInterval((() => {
-                           VD.b.getGame(ED, kD, !0).then((ED => {
-                             DD || mD({
-                               ccu: ED.ccu,
- ... (14 more removed lines; see GitHub link above)
+                       function Dw(UU) {
+                         return new Date(UU).toLocaleDateString(void 0, {
+                           year: "numeric",
+                           month: "short",
+                           day: "numeric"
+                         })
+                       }
```

#### 1725. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29894-L29911` → after: `L30654-L30656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30654-L30656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30654-L30656) · [Before (L29894-L29911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29894-L29911)

```diff
-                     function ff(DD) {
-                       let {
-                         playUrl: ED
-                       } = DD;
-                       const {
-                         t: aD
-                       } = (0, FD.H)(), cD = (0, qD.useNavigatePreserveSearch)();
-                       return (0, QD.jsxs)(WD.h, {
-                         onClick: () => {
-                           bD.gameBridge.send("leaveGame", {
-                             reloadPath: "/"
-                           }), (0, eD.j)("studioLeaderboard"), cD(ED)
-                         },
-                         children: [(0, QD.jsx)(wD.e, {
-                           name: "joystick"
-                         }), " ", aD("general:playGame")]
- ... (2 more removed lines; see GitHub link above)
+                       function vw(UU, pU) {
+                         return pU.playerHasRank("developer") ? ["bloxd", "playerSchematic", UU.gameCategory] : ["playerSchematic", UU.gameCategory]
+                       }
```

#### 1726. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29913-L29992` → after: `L30658-L30663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30658-L30663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30658-L30663) · [Before (L29913-L29992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29913-L29992)

```diff
-                     function lf(DD) {
-                       let {
-                         title: ED,
-                         thumbnail: aD,
-                         playUrl: cD,
-                         category: mD,
-                         ccu: kD,
-                         favourites: vD,
-                         publishedAt: ID,
-                         gameUpdatedAt: uD,
-                         status: yD,
-                         approvalChip: SD,
-                         actions: CD
-                       } = DD;
-                       const {
-                         t: jD
- ... (64 more removed lines; see GitHub link above)
+                       function Aw(UU, pU) {
+                         return null === pU ? {
+                           ranks: null,
+                           ranksByPlatform: {}
+                         } : lE(["bloxd", (0, Tm.i)(UU)], pU)
+                       }
```

#### 1727. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29994-L30020` → after: `L30665-L30674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30665-L30674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30665-L30674) · [Before (L29994-L30020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L29994-L30020)

```diff
-                     function hf(DD) {
-                       let {
-                         schematicId: ED,
-                         approvalInfo: aD,
-                         canOverride: cD,
-                         onApprovalChanged: mD
-                       } = DD;
-                       const {
-                         t: kD
-                       } = (0, FD.H)(), vD = aD.overallPassed, nD = (0, sf.e)(aD);
-                       return (0, QD.jsxs)("button", {
-                         type: "button",
-                         className: TD()("StudioGamePageApprovalChip", {
-                           StudioGamePageApprovalChipPassed: vD
-                         }),
-                         onClick: () => {
- ... (11 more removed lines; see GitHub link above)
+                       function nw(UU, pU) {
+                         return {
+                           gameAnalyticsId: (0, HU.d)(UU.schematicId),
+                           name: UU.name,
+                           ...lE(vw(UU, pU), UU),
+                           gameUpdatedAt: UU.gameUpdatedAt,
+                           gameBoostHistory: UU.gameBoostHistory,
+                           schematicId: UU.schematicId
+                         }
+                       }
```

#### 1728. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30022-L30042` → after: `L30676-L30685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30676-L30685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30676-L30685) · [Before (L30022-L30042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L30022-L30042)

```diff
-                     function Yf(DD) {
-                       let {
-                         selectedTab: ED,
-                         setSelectedTab: aD,
-                         statRequests: mD,
-                         gameAnalyticsId: kD,
-                         aiGame: TD,
-                         isDeveloper: vD
-                       } = DD;
-                       const nD = WT(aD, mD.onRequest),
-                         sD = JSON.stringify([TD.name, TD.genre, TD.description]),
-                         [ID, uD] = (0, cD.useState)(sD);
-                       return (0, cD.useEffect)((() => {
-                         "manage" !== ED && uD(sD)
-                       }), [ED, sD]), (0, QD.jsx)(gz, {
-                         game: TD,
- ... (5 more removed lines; see GitHub link above)
+                       function Mw(UU, pU, aU) {
+                         return {
+                           gameAnalyticsId: (0, HU.f)(UU, !0),
+                           name: (0, Tm.q)(UU, aU),
+                           ...Aw(UU, pU),
+                           gameUpdatedAt: null,
+                           gameBoostHistory: [],
+                           schematicId: null
+                         }
+                       }
```

#### 1729. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30044-L30063` → after: `L30687-L30688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30687-L30688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30687-L30688) · [Before (L30044-L30063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L30044-L30063)

```diff
-                     function Uf(DD) {
-                       let {
-                         game: ED,
-                         userContext: aD
-                       } = DD;
-                       const mD = zf(ED, aD),
-                         [kD, TD] = (0, cD.useState)(null);
-                       return (0, QD.jsxs)(Pf.d.Provider, {
-                         value: !0,
-                         children: [(0, QD.jsx)(Pf.b, {
-                           name: ED.owner.name,
-                           exitTo: (0, qf.i)(ED.schematicId),
-                           tabTo: null === kD ? void 0 : (0, qf.e)(kD, !0)
-                         }), (0, QD.jsx)(lf, {
-                           title: ED.name,
-                           thumbnail: (0, QD.jsx)(AD.d, {
- ... (4 more removed lines; see GitHub link above)
+                       function Kw(UU, pU) {
+                         const [aU, cU] = (0, EU.useState)({
```

#### 1730. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30068-L30122` → after: `L30693-L30707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30693-L30707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30693-L30707) · [Before (L30068-L30122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L30068-L30122)

```diff
-                           status: (0, dz.h)(ED.gamePublished, null !== ED.takedown)
-                         }), (0, QD.jsx)(eE.c, {
-                           level: 2,
-                           surface: "panel",
-                           className: "StudioGamePageContent",
-                           children: (0, QD.jsx)(rf, {
-                             schematicId: ED.schematicId,
-                             gameName: ED.name,
-                             published: ED.gamePublished,
-                             earnings: (0, uD.d)(ED),
-                             isOwner: !1,
-                             isDeveloper: !0,
-                             onOwnerKnown: TD
-                           })
-                         })]
-                       })
- ... (39 more removed lines; see GitHub link above)
+                           gameBoostHistory: UU.gameBoostHistory
+                         }), {
+                           schematicId: XU
+                         } = UU;
+                         return (0, EU.useEffect)((() => {
+                           let UU = !1;
+                           const aU = setInterval((() => {
+                             bU.e.getGame(pU, XU, !0).then((pU => {
+                               UU || cU({
+                                 ccu: pU.ccu,
+                                 favourites: pU.favourites,
+                                 publishedAt: pU.publishedAt,
+                                 gameUpdatedAt: pU.gameUpdatedAt,
+                                 gameBoostHistory: pU.gameBoostHistory
+                               })
```

#### 1731. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30124-L30147` → after: `L30709-L30713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30709-L30713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30709-L30713) · [Before (L30124-L30147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L30124-L30147)

```diff
-                               console.error("Failed to load game approval info", DD)
-                             })), () => {
-                               cD = !0
-                             }
-                           }), [DD, ED, aD, TD]), {
-                             approvalInfo: mD,
-                             reloadApprovalInfo: (0, cD.useCallback)((() => {
-                               vD((DD => DD + 1))
-                             }), [])
-                           }
-                         }(WD.schematicId, kD, CD && WD.gamePublished),
-                         tD = {
-                           ...ED,
-                           ...WD,
-                           ...bD
-                         },
- ... (8 more removed lines; see GitHub link above)
+                               console.error("Failed to refresh studio game stats", UU)
+                             }))
+                           }), hw);
+                           return () => {
+                             UU = !0, clearInterval(aU)
```

#### 1732. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30149-L30159` → after: `L30715-L30719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30715-L30719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30715-L30719) · [Before (L30149-L30159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L30149-L30159)

```diff
-                         }(tD, kD),
-                         HD = {
-                           ...KD,
-                           genre: "Other" === tD.gameCategory ? null : (0, nD.sb)(tD.gameCategory),
-                           description: tD.description
-                         },
-                         qD = (0, SD.y)((0, ID.t)(WD.schematicId), WD),
-                         BD = aD ? (0, QD.jsx)(ND.b, {
-                           editor: sD,
-                           publishRefusal: null !== ED.takedown ? TD("creatorModeration:publishRefused") : null
-                         }) : (0, QD.jsx)(ff, {
+                         }), [XU, pU]), aU
+                       }
+ 
+                       function Vw(UU) {
+                         let {
```

#### 1733. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30161-L30167` → after: `L30721-L30740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30721-L30740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30721-L30740) · [Before (L30161-L30167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L30161-L30167)

```diff
-                         });
-                       return (0, QD.jsxs)(QD.Fragment, {
-                         children: [(0, QD.jsx)(lf, {
-                           title: WD.name,
-                           thumbnail: (0, QD.jsx)(AD.d, {
-                             game: WD
-                           }),
+                         } = UU;
+                         const {
+                           t: aU
+                         } = (0, KU.J)(), EU = (0, uU.useNavigatePreserveSearch)();
+                         return (0, xU.jsxs)(TU.c, {
+                           onClick: () => {
+                             rU.gameBridge.send("leaveGame", {
+                               reloadPath: "/"
+                             }), (0, CU.m)("studioLeaderboard"), EU(pU)
+                           },
+                           children: [(0, xU.jsx)(fU.d, {
+                             name: "joystick"
+                           }), " ", aU("general:playGame")]
+                         })
+                       }
+ 
+ ... (4 more added lines; see GitHub link above)
```

#### 1734. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30169-L30180` → after: `L30742-L30748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30742-L30748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30742-L30748) · [Before (L30169-L30180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L30169-L30180)

```diff
-                           category: WD.gameCategory,
-                           ccu: bD.ccu,
-                           favourites: bD.favourites,
-                           publishedAt: bD.publishedAt,
-                           gameUpdatedAt: bD.gameUpdatedAt,
-                           status: aD ? (0, dz.h)(WD.gamePublished, null !== ED.takedown) : null,
-                           approvalChip: null !== wD && (0, QD.jsx)(hf, {
-                             schematicId: WD.schematicId,
-                             approvalInfo: wD,
-                             canOverride: yD,
-                             onApprovalChanged: MD
-                           }),
+                           category: cU,
+                           ccu: XU,
+                           favourites: HU,
+                           publishedAt: DU,
+                           gameUpdatedAt: vU,
+                           status: AU,
+                           approvalChip: nU,
```

#### 1735. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30182-L30184` → after: `L30750-L30820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30750-L30820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30750-L30820) · [Before (L30182-L30184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L30182-L30184)

```diff
-                         }), mD && (0, QD.jsx)(Cf, {
-                           schematicId: WD.schematicId,
-                           published: WD.gamePublished,
+                         } = UU;
+                         const {
+                           t: VU
+                         } = (0, KU.J)();
+                         return (0, xU.jsxs)(Tp.e, {
+                           level: 2,
+                           surface: "panel",
+                           className: "StudioGamePageHeader",
+                           children: [(0, xU.jsx)("div", {
+                             className: "StudioGamePageThumbnail",
+                             children: aU
+                           }), (0, xU.jsxs)("div", {
+                             className: "StudioGamePageHeaderInfo",
+                             children: [(0, xU.jsxs)("div", {
+                               className: "StudioGamePageTitleRow",
+                               children: [(0, xU.jsxs)("div", {
+ ... (55 more added lines; see GitHub link above)
```

#### 1736. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30187-L30197` → after: `L30872-L30897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30872-L30897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30872-L30897) · [Before (L30187-L30197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L30187-L30197)

```diff
-                         }), (0, QD.jsx)(Af, {
-                           canManage: aD,
-                           isOwnerOrDeveloper: CD,
-                           gameAnalyticsId: (0, vD.d)(ED.schematicId),
-                           userContext: kD,
-                           content: (DD, aD, cD) => (0, QD.jsx)(Jf, {
-                             tab: DD,
-                             game: KD,
-                             statRequests: eD,
-                             replays: aD,
-                             monetise: (0, QD.jsx)(rf, {
+                         } = UU;
+                         const cU = Kw(pU, aU),
+                           [XU, dU] = (0, EU.useState)(null);
+                         return (0, xU.jsxs)(gm.g.Provider, {
+                           value: !0,
+                           children: [(0, xU.jsx)(gm.e, {
+                             name: pU.owner.name,
+                             exitTo: (0, Xw.f)(pU.schematicId),
+                             tabTo: null === XU ? void 0 : (0, Xw.d)(XU, !0)
+                           }), (0, xU.jsx)(bw, {
+                             title: pU.name,
+                             thumbnail: (0, xU.jsx)(qU.c, {
+                               game: pU
+                             }),
+                             playUrl: (0, nU.A)((0, DU.w)(pU.schematicId), pU),
+                             category: pU.gameCategory,
+ ... (10 more added lines; see GitHub link above)
```

#### 1737. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30201-L30203` → after: `L30901-L30974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30901-L30974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30901-L30974) · [Before (L30201-L30203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L30201-L30203)

```diff
-                               earnings: (0, uD.d)(ED),
-                               isOwner: mD,
-                               isDeveloper: yD
+                               earnings: (0, vU.g)(pU),
+                               isOwner: !1,
+                               isDeveloper: !0,
+                               onOwnerKnown: dU
+                             })
+                           })]
+                         })
+                       }
+ 
+                       function fw(UU) {
+                         let {
+                           game: pU,
+                           canManage: aU,
+                           isOwner: cU,
+                           userContext: XU
+                         } = UU;
+ ... (58 more added lines; see GitHub link above)
```

#### 1738. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30205-L30207` → after: `L30976-L30989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30976-L30989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30976-L30989) · [Before (L30205-L30207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L30205-L30207)

```diff
-                             ai: CD ? (0, QD.jsx)(Yf, {
-                               selectedTab: DD,
-                               setSelectedTab: cD,
+                             actions: zU
+                           }), cU && (0, xU.jsx)(Nm, {
+                             schematicId: rU.schematicId,
+                             published: rU.gamePublished,
+                             approvalInfo: TU,
+                             userContext: XU
+                           }), (0, xU.jsx)(om, {
+                             canManage: aU,
+                             isOwnerOrDeveloper: MU,
+                             gameAnalyticsId: (0, HU.d)(pU.schematicId),
+                             userContext: XU,
+                             content: (UU, aU, EU) => (0, xU.jsx)(sw, {
+                               tab: UU,
+                               game: PU,
```
