# Changed — Bundle Modifications Report (Part 010 / 100)

- **Updated at**: `2027-01-01T01:01 JST`
- **Part**: `10 / 100` (**223** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 009](part-009.md) · [Part 011 →](part-011.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/120.js` (1snwdh.321deb68 → emduab.0f45d2ca · continued)

- **File**: `bundles/bloxd.io/chunks/js/120.js` (1902 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72)

#### 1293. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20271-L20287` → after: `L22367-L22421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22367-L22421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22367-L22421) · [Before (L20271-L20287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L20271-L20287)

```diff
-                           step: aD,
-                           difference: mD
-                         } = kr(ED, nD), TD = [aD, mD].some((DD => null !== DD && rQ(nD.figure, DD)));
-                         if (!cD(nD.start, nD.end) || TD || null === aD && null === mD) continue;
-                         const vD = null !== aD && void 0 !== aD ? aD : mD;
-                         if (vD > 0) {
-                           kD.push(JQ(DD, nD.start, nD.end, vD));
-                           continue
-                         }
-                         if (0 === vD || nD.isTrail) continue;
-                         const sD = /^[\s-]*(?:minutes?|mins?|min)\b/i.exec(DD.slice(nD.end))[0],
-                           ID = " " === DD[nD.start - 1] ? 1 : 0;
-                         kD.push({
-                           start: nD.start - ID,
-                           end: nD.end + sD.length,
-                           text: ""
- ... (1 more removed lines; see GitHub link above)
+                           playsPerPlayer: aU,
+                           playsPerPlayerShares: EU
+                         } = pU.facts.periods;
+                         if (0 === aU.size) return [];
+                         const cU = cS(UU);
+                         return (0, od.e)(UU, /(\d+(?:\.\d+)?)(%?)/g, od.r).flatMap((pU => {
+                           var XU, dU, HU;
+                           const sU = Number(pU[1]),
+                             hU = pU.index + pU[0].length;
+                           if (!XS(pU.index, hU, cU)) return [];
+                           const DU = UU.slice(hU);
+                           if ("%" === pU[2]) {
+                             const UU = EU.has(sU) ? RS.exec(DU) : null;
+                             return null === UU ? [] : [{
+                               start: hU,
+                               end: hU + UU[0].length,
+ ... (39 more added lines; see GitHub link above)
```

#### 1294. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20289-L20306` → after: `L22423-L22534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22423-L22534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22423-L22534) · [Before (L20289-L20306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L20289-L20306)

```diff
-                       const vD = new Set(TD.map((DD => DD.start)));
-                       for (const nD of function(DD, ED) {
-                           return ED.flatMap((ED => {
-                             var aD, cD, mD, kD;
-                             const TD = DD.slice(ED.end),
-                               vD = new RegExp(`^${oQ}`, "i").exec(TD)[0],
-                               nD = hQ.exec(TD.slice(vD.length));
-                             if (null !== nD) {
-                               const DD = ED.end + vD.length,
-                                 aD = DD + nD[1].length;
-                               return [{
-                                 events: ED.events,
-                                 figure: nD[2],
-                                 start: aD,
-                                 end: aD + nD[2].length,
-                                 dropStart: DD,
- ... (2 more removed lines; see GitHub link above)
+ 
+                       function IS(UU, pU) {
+                         const aU = UU.split("\n");
+                         let EU = !1;
+                         return aU.map(((UU, cU) => ED.test(UU) ? (EU = !EU && cD(aU, cU, aU.length), UU) : EU ? UU : pU(UU))).join("\n")
+                       }
+ 
+                       function ZS(UU, pU, aU) {
+                         const EU = [],
+                           cU = {
+                             facts: pU,
+                             goodStages: aU,
+                             markdown: UU,
+                             sessionsWord: arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? "play sessions" : "sessions",
+                             checked: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
+                           };
+ ... (96 more added lines; see GitHub link above)
```

#### 1295. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20308-L20318` → after: `L22536-L22538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22536-L22538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22536-L22538) · [Before (L20308-L20318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L20308-L20318)

```diff
-                             const sD = (0, lk.g)(DD.slice(0, ED.start), YQ, (0, lk.j)("\\w."))[0];
-                             if (void 0 !== sD && !UQ.test(DD.slice(0, sD.index))) {
-                               const DD = sD.index;
-                               return [{
-                                 events: ED.events,
-                                 figure: sD[1],
-                                 start: DD,
-                                 end: DD + sD[1].length,
-                                 dropStart: -1,
-                                 dropEnd: -1
-                               }]
+                             return {
+                               ...UU,
+                               markdown: cU.join("\n").trim()
```

#### 1296. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20320-L20351` → after: `L22540-L22571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22540-L22571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22540-L22571) · [Before (L20320-L20351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L20320-L20351)

```diff
-                             const ID = null === (aD = /^(?::(?=[\s*]))?[^.,;:!?()\d]{0,60}?(?=\d|minute\s)/i.exec(TD)) || void 0 === aD ? void 0 : aD[0];
-                             if (void 0 === ID) return [];
-                             const uD = xQ.test(ID.replace(/^:/, "")),
-                               yD = !uD && iQ.test(ID) && (zQ.test(DD.slice(0, ED.start)) || LQ.test(vD)),
-                               SD = uD || yD ? new RegExp(`^${XQ}*`).exec(TD.slice(ID.length))[0] : null,
-                               CD = null === SD ? null : fQ.exec(TD.slice(ID.length + SD.length));
-                             if (null === SD || null === CD) return [];
-                             const FD = null !== (cD = CD[1]) && void 0 !== cD ? cD : CD[2],
-                               jD = ED.end + ID.length + SD.length,
-                               VD = jD + CD[0].indexOf(FD),
-                               eD = null !== (mD = null === (kD = lQ.exec(DD.slice(jD + CD[0].length))) || void 0 === kD ? void 0 : kD[0]) && void 0 !== mD ? mD : "";
-                             return [{
-                               events: ED.events,
-                               figure: FD,
-                               start: VD,
-                               end: VD + FD.length,
- ... (16 more removed lines; see GitHub link above)
+                           }));
+                         if (0 === aU.length) return {
+                           layout: 0 === pU ? UU : {
+                             ...UU,
+                             sections: EU
+                           },
+                           moved: 0,
+                           unlabelled: pU
+                         };
+                         const cU = EU.findIndex((UU => "tryNext" === UU.key));
+                         if (-1 !== cU) {
+                           const UU = EU[cU],
+                             pU = /^\s*[-*+]\s/.test(UU.markdown) || "" === UU.markdown ? "\n" : "\n\n";
+                           EU[cU] = {
+                             ...UU,
+                             markdown: `${aU.join("\n")}${pU}${UU.markdown}`.trim()
+ ... (16 more added lines; see GitHub link above)
```

#### 1297. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20358-L20387` → after: `L22574-L22583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22574-L22583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22574-L22583) · [Before (L20358-L20387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L20358-L20387)

```diff
-                       return [...kD, ...Ir(DD, mD, ED)]
-                     }
-                     const yr = /(\d{1,3}(?:,\d{3})+|\d+)(?![\w%]|[.,:/-]\d)/g,
-                       Sr = /\bsince logging began\b|\ball[- ]time\b/i,
-                       Cr = /\b(?:past week|last 7 days|this week)\b/i,
-                       Fr = /\((?:last 7 days|past week|this week)\b[^)]*\)/gi,
-                       jr = /(\d{1,3}(?:,\d{3})+|\d+)(?=\s+players\b)/g,
-                       Vr = /\b[a-z_]+:\s+[\w ]{1,40}?\s$/;
- 
-                     function er(DD) {
-                       const ED = DD.input.slice(0, DD.index);
-                       return Vr.test(ED) && !/\bof\s$/.test(ED)
-                     }
- 
-                     function br(DD) {
-                       return (0, lk.g)(DD, jr, er)
- ... (14 more removed lines; see GitHub link above)
+                       const jS = /^(?:add|create|log|track|record|register|send|fire)\s+(?:a\s+|an\s+|the\s+)?(?:new\s+|custom\s+|separate\s+|simple\s+|analytics\s+)*(?:(?:log|event|analytics event|custom event)s?\s+(?:called\s+|named\s+|for\s+|of\s+)?)?/i,
+                         eS = /^(?:`([^`\n]{1,80})`|"([^"\n]{1,80})"|\u201c([^\u201d\n]{1,80})\u201d)/,
+                         QS = /^\s*(?:custom\s+|analytics\s+)?(?:log|logs|event|events|analytics)\b/i,
+                         tS = /^(?:\*\*[^*\n]{1,40}\*\*\s*:?\s*|__[^_\n]{1,40}__\s*:?\s*)/,
+                         JS = /\bvalues?\b/i,
+                         yS = /(on[A-Z][\w$]*|tick)(?![\w$])/g,
+                         kS = /\bonPlayerJoin\b|\b(?:joins?|joined|joining)\b(?!\s+(?:a|an|the|their|your|another|any)\s+(?:team|party|clan|squad|group|faction|guild|side)s?\b)|\bstart(?:s|ing)?\s+with\b|\bstarter\b|\bon spawn\b|\bas they spawn\b|\bright away\b/i,
+                         oS = /^(?:[Gg]ive|[Hh]and)\s+(?:(?:new\s+|each\s+|every\s+|all\s+)?(?:players?|them|everyone|the\s+player)\s+)?(?:a|an|one|some|the|\d{1,3})\s+(?:"([^"\n]{2,60})"|`([^`\n]{2,60})`|\*\*([^*\n]{2,60})\*\*|([A-Z][\w'-]*(?:\s+(?:of\s+)?[A-Z][\w'-]*){0,3}))/,
+                         gS = /^\s*(?:[*_`"]+\s*)?(?:,(?!\s*(?:so|because|since|as|which|to|then)\b)|&|\+|\b(?:and|plus|with|along|together|as well)\b)/i,
+                         mS = 1e3;
```

#### 1298. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20389-L20391` → after: `L22585-L22587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22585-L22587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22585-L22587) · [Before (L20389-L20391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L20389-L20391)

```diff
-                     function tr(DD) {
-                       return (0, lk.g)(DD, yr, (0, lk.j)("\\w.,:/-")).map((DD => Number(DD[1].replace(/,/g, ""))))
-                     }
+                       function wS(UU) {
+                         return UU.toLowerCase().replace(/\s*:\s*/g, ": ").replace(/\s+/g, " ").trim()
+                       }
```

#### 1299. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20393-L20395` → after: `L22589-L22608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22589-L22608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22589-L22608) · [Before (L20393-L20395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L20393-L20395)

```diff
-                     function Kr(DD, ED) {
-                       for (const aD of ED) DD.add(aD)
-                     }
+                       function OS(UU, pU) {
+                         const aU = wS(UU);
+                         for (const EU of pU.events) {
+                           if (!EU.isLiteralType) continue;
+                           const pU = wS(EU.eventType);
+                           if (aU === pU) return {
+                             kind: "event",
+                             name: UU,
+                             where: EU.where
+                           };
+                           if (!aU.startsWith(`${pU}: `)) continue;
+                           const cU = aU.slice(pU.length + 2);
+                           if (EU.values.some((UU => wS(UU) === cU))) return {
+                             kind: "event",
+                             name: UU,
+                             where: EU.where
+ ... (4 more added lines; see GitHub link above)
```

#### 1300. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20397-L20401` → after: `L22610-L22618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22610-L22618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22610-L22618) · [Before (L20397-L20401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L20397-L20401)

```diff
-                     function Hr(DD, ED, aD, cD) {
-                       for (const mD of (0, lk.g)(DD, Mr, lk.p)) {
-                         const kD = Number(mD[1]),
-                           TD = DD.slice(mD.index + mD[0].length);
-                         "%" === mD[2] ? Pr.test(TD) && aD.add(kD) : wr.test(TD) ? cD.add(kD) : !mD[1].includes(".") && !/^\s*times\b/i.test(TD) || Ar.test(TD) || ED.add(kD)
+                       function Ui(UU, pU, aU) {
+                         const EU = wS(UU),
+                           cU = aU.events.filter((UU => {
+                             const pU = wS(UU.eventType);
+                             return UU.isLiteralType && (EU === pU || EU.startsWith(`${pU}: `))
+                           }));
+                         if (cU.some((UU => wS(UU.eventType) === EU)) && JS.test(pU)) return !0;
+                         const XU = (0, od.e)(pU, yS, (0, od.l)("\\w$")).map((UU => UU[1]));
+                         return XU.length > 0 && !XU.some((UU => cU.some((pU => new RegExp(`(?:^|[^\\w$])${(0,kd.g)(UU)}(?![\\w$])`).test(pU.where)))))
```

#### 1301. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20405-L20452` → after: `L22621-L22622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22621-L22622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22621-L22622) · [Before (L20405-L20452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L20405-L20452)

```diff
-                     function Qr(DD) {
-                       const ED = new Set,
-                         aD = new Set,
-                         cD = new Set,
-                         mD = new Set,
-                         kD = new Set,
-                         TD = new Set;
-                       let vD = !1,
-                         nD = !1,
-                         sD = new Set,
-                         ID = "";
-                       const uD = new Map;
-                       for (const FD of (0, lk.g)(DD, Nr, lk.p)) {
-                         var yD;
-                         const ED = Number(`${FD[1].replace(/,/g,"")}${null!==(yD=FD[2])&&void 0!==yD?yD:""}`);
-                         if ("%" === FD[3] || void 0 === FD[2] && ED >= 1e3) {
- ... (32 more removed lines; see GitHub link above)
+                       function ai(UU) {
+                         return UU.replace(/^\s*(?:[-*+]|\d+[.)])\s+/, "").replace(/^\[[ xX]?\]\s*/, "").replace(tS, "").replace(/\[\[[^\]\n]*\]\]/g, " ").trim()
```

#### 1302. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20476-L20499` → after: `L22625-L22634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22625-L22634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22625-L22634) · [Before (L20476-L20499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L20476-L20499)

```diff
-                     function gr(DD, ED, aD, cD, mD) {
-                       var kD;
-                       const TD = DD.slice(0, ED),
-                         vD = DD.slice(ED + aD),
-                         nD = () => ({
-                           noun: "sessions",
-                           side: pr(TD, vD, mD)
-                         });
-                       if (qr.test(vD) || /[+-]$/.test(TD)) return {
-                         noun: "other"
-                       };
-                       const sD = vD.split(/\breached /)[0],
-                         ID = 1 === (null !== (kD = DD.match(/\u2192/g)) && void 0 !== kD ? kD : []).length ? zr.exec(DD) : null,
-                         uD = () => {
-                           var DD, ED, aD, cD, mD;
-                           return null !== (DD = null !== (ED = null === (aD = ir.exec(sD)) || void 0 === aD || null === (cD = aD[1]) || void 0 === cD ? void 0 : cD.trim()) && void 0 !== ED ? ED : null === ID || void 0 === ID || null === (mD = ID[1]) || void 0 === mD ? void 0 : mD … [truncated]
- ... (8 more removed lines; see GitHub link above)
+                       function Ei(UU, pU) {
+                         if (null === pU || void 0 === pU || UU.length > mS) return null;
+                         const aU = ai(UU),
+                           EU = jS.exec(aU);
+                         if (null !== EU) {
+                           var cU, XU;
+                           const UU = aU.slice(EU[0].length),
+                             dU = eS.exec(UU),
+                             HU = null !== dU && (/\b(?:log|event|analytics)/i.test(EU[0]) || QS.test(UU.slice(dU[0].length))) ? OS(null !== (cU = null !== (XU = dU[1]) && void 0 !== XU ? XU : dU[2]) && void 0 !== cU ? cU : dU[3], pU) : null;
+                           if (null !== HU && !Ui(HU.name, UU.slice(dU[0].length), pU)) return HU
```

#### 1303. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20501-L20510` → after: `L22636-L22647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22636-L22647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22636-L22647) · [Before (L20501-L20510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L20501-L20510)

```diff
-                       };
-                       if (Rr.test(TD)) {
-                         var SD, CD, FD;
-                         const DD = null !== (SD = null === (CD = [...TD.matchAll(Jr)].at(-1)) || void 0 === CD || null === (FD = CD[1]) || void 0 === FD ? void 0 : FD.trim()) && void 0 !== SD ? SD : null;
-                         return {
-                           noun: "players",
-                           step: {
-                             from: uD(),
-                             to: DD,
-                             isLost: !0
+                         const dU = oS.exec(aU);
+                         if (null !== dU && kS.test(aU) && !gS.test(aU.slice(dU[0].length))) {
+                           var HU, sU, hU, DU;
+                           const UU = (null !== (HU = null !== (sU = null !== (hU = dU[1]) && void 0 !== hU ? hU : dU[2]) && void 0 !== sU ? sU : dU[3]) && void 0 !== HU ? HU : dU[4]).trim(),
+                             aU = (null !== (DU = pU.calls) && void 0 !== DU ? DU : []).find((pU => {
+                               var aU;
+                               return "giveItem" === pU.name && "onPlayerJoin" === pU.where.split(" > ")[0] && wS(null !== (aU = pU.strings[0]) && void 0 !== aU ? aU : "") === wS(UU)
+                             }));
+                           if (void 0 !== aU) return {
+                             kind: "item",
+                             name: aU.strings[0],
+                             where: aU.where
```

#### 1304. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20514-L20530` → after: `L22652-L22677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22652-L22677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22652-L22677) · [Before (L20514-L20530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L20514-L20530)

```diff
-                       const jD = or.test(TD) ? Xr.exec(vD) : null;
-                       var VD, eD;
-                       if (null !== jD) return {
-                         noun: "players",
-                         step: {
-                           from: null !== (VD = null === ID || void 0 === ID || null === (eD = ID[1]) || void 0 === eD ? void 0 : eD.trim()) && void 0 !== VD ? VD : null,
-                           to: jD[1].trim(),
-                           isLost: !1
-                         }
-                       };
-                       const bD = Lr.exec(vD);
-                       if (null !== bD) return {
-                         noun: "players",
-                         step: {
-                           from: bD[1].trim(),
-                           to: bD[2].trim(),
- ... (1 more removed lines; see GitHub link above)
+ 
+                       function ci(UU, pU) {
+                         if (null === pU || void 0 === pU) return {
+                           markdown: UU,
+                           hidden: []
+                         };
+                         const aU = UU.split("\n"),
+                           EU = [];
+                         let cU = !1;
+                         for (let DU = 0; DU < aU.length;) {
+                           const UU = aU[DU];
+                           if (ED.test(UU) && (cU = !cU), cU || !kC.test(UU)) {
+                             DU++;
+                             continue
+                           }
+                           const {
+ ... (10 more added lines; see GitHub link above)
```

#### 1305. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20532-L20536` → after: `L22679-L22686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22679-L22686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22679-L22686) · [Before (L20532-L20536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L20532-L20536)

```diff
-                       };
-                       const WD = xr.exec(vD);
-                       if (null !== WD) {
-                         var wD, MD, AD, PD, ND;
-                         const DD = null !== (wD = null !== (MD = null === (AD = WD[2]) || void 0 === AD ? void 0 : AD.trim()) && void 0 !== MD ? MD : null === (PD = [...TD.matchAll(Jr)].at(-1)) || void 0 === PD || null === (ND = PD[1]) || void 0 === ND ? void 0 : ND.trim()) && vo … [truncated]
+                         const XU = EU.filter((UU => UU.isOrdered)),
+                           dU = XU.length > 0 && XU.every((UU => null !== UU.has)),
+                           HU = EU.filter((UU => null !== UU.has && !(UU.isOrdered && dU))),
+                           sU = HU.map((UU => ({
+                             markdown: aU.slice(UU.start, UU.textEnd).join("\n"),
+                             has: UU.has
+                           }))),
+                           hU = aU.filter(((UU, pU) => !HU.some((UU => pU >= UU.start && pU < UU.end))));
```

#### 1306. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20538-L20543` → after: `L22688-L22689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22688-L22689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22688-L22689) · [Before (L20538-L20543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L20538-L20543)

```diff
-                           noun: "players",
-                           step: {
-                             from: WD[1].trim(),
-                             to: DD,
-                             isLost: !1
-                           }
+                           markdown: HU.length > 0 && HU.length === EU.length && hU.every(wC) ? "" : hU.join("\n"),
+                           hidden: sU
```

#### 1307. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20546-L20562` → after: `L22692-L22693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22692-L22693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22692-L22693) · [Before (L20546-L20562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L20546-L20562)

```diff
-                       if (fr.test(vD)) return nD();
-                       if (lr.test(vD)) return {
-                         noun: "players",
-                         step: null
-                       };
-                       const GD = function(DD, ED) {
-                         const aD = DD.lastIndexOf(". ", ED),
-                           cD = DD.indexOf(". ", ED);
-                         return DD.slice(-1 === aD ? 0 : aD + 2, -1 === cD ? DD.length : cD)
-                       }(DD, ED);
-                       return /session length/i.test(cD) || /\bsessions?\b/i.test(GD) && !/\bplayers?\b/i.test(GD) ? nD() : /event flow|custom events/i.test(cD) ? {
-                         noun: "players",
-                         step: null
-                       } : {
-                         noun: "other"
-                       }
- ... (1 more removed lines; see GitHub link above)
+                       const Xi = 1e3,
+                         di = /[.!?](?=\s|\*|_|$)/;
```

#### 1308. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20564-L20589` → after: `L22695-L22696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22695-L22696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22695-L22696) · [Before (L20564-L20589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L20564-L20589)

```diff
-                     function Zr(DD) {
-                       const ED = new Map,
-                         aD = new Set;
-                       let cD = "",
-                         mD = [],
-                         kD = "";
-                       for (const nD of MF(DD).split(/\r?\n/))
-                         if (nD.startsWith("#")) cD = nD, kD = nD;
-                         else {
-                           nD.startsWith("|") && !kD.startsWith("|") && (mD = nD.split("|")), kD = nD;
-                           for (const DD of (0, lk.g)(nD, rr, lk.p)) {
-                             var TD, vD;
-                             const kD = nD.startsWith("|") && null !== (TD = mD[nD.slice(0, DD.index).split("|").length - 1]) && void 0 !== TD ? TD : "",
-                               sD = gr(nD, DD.index, DD[0].length, cD, kD),
-                               ID = Number(DD[1]);
-                             if (ED.set(ID, [...null !== (vD = ED.get(ID)) && void 0 !== vD ? vD : [], sD]), "players" === sD.noun && null !== sD.step)
- ... (10 more removed lines; see GitHub link above)
+                       function Hi(UU) {
+                         return UU.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((UU => "" !== UU))
```

#### 1309. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20591-L20626` → after: `L22698-L22699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22698-L22699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22698-L22699) · [Before (L20591-L20626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L20591-L20626)

```diff
-                     }
-                     const Or = /(\d+(?:\.\d+)?)\s?%/g,
-                       dr = /(\d{1,3})\s+(?:in|out of)\s+(100|10)(?!\d|[.,]\d)/g,
-                       Dq = "(?:(?:all|your|the|new|those|these|my)\\s+)*",
-                       Eq = new RegExp(`^(\\s+of\\s+)(${Dq})(players|people)\\b(?!['\u2019])`, "i"),
-                       aq = new RegExp(`^(\\s+of\\s+)(${Dq})(sessions|plays)\\b(?!['\u2019])`, "i"),
-                       cq = new RegExp(`^(\\s+)(${Dq})(players|people|kids)\\b(?!['\u2019])`, "i"),
-                       mq = "(?=\\s+(?:(?:for|past|longer|over|beyond|more\\s+than|at least|until)\\b|\\d))",
-                       kq = [
-                         [/^(\s+)(?:who\s+)?(?:(?:leave|quit)(?:\s+(?:the|your|this)\s+game)?|stop playing|drop off|drop out|give up)\b/i, "end", "left"],
-                         [/^(\s+)(?:who\s+)?(?:left(?:\s+(?:the|your|this)\s+game)?|stopped playing|dropped off|gave up)\b/i, "ended", "left"],
-                         [/^(\s+)(?:(?:leaving|quitting)(?:\s+(?:the|your|this)\s+game)?|stopping|dropping off|dropping out|giving up)\b/i, "ending", "left"],
-                         [new RegExp(`^(\\s+)(?:who\\s+)?(?:stay|play)${mq}`, "i"), "last", "stayed"],
-                         [new RegExp(`^(\\s+)(?:who\\s+)?(?:stayed|played)${mq}`, "i"), "lasted", "stayed"],
-                         [new RegExp(`^(\\s+)(?:staying|playing|continuing to play)${mq}`, "i"), "lasting", "stayed"],
-                         [/^(\s+)(?:who\s+)?(?:keep playing|stay on)\b/i, "keep going", "stayed"],
- ... (20 more removed lines; see GitHub link above)
+                       const si = new Set(["ver", "dver", "version", "revision"]),
+                         Di = /^(["'`])v?\d+(?:\.\d+){1,3}\1$/i;
```

#### 1310. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20628-L20662` → after: `L22701-L22712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22701-L22712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22701-L22712) · [Before (L20628-L20662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L20628-L20662)

```diff
-                     function jq(DD, ED) {
-                       var aD, cD;
-                       const mD = 10 ** (null !== (aD = null === (cD = ED.split(".")[1]) || void 0 === cD ? void 0 : cD.length) && void 0 !== aD ? aD : 0),
-                         kD = Math.round(Number(ED) * mD);
-                       return [...DD.shares].flatMap((DD => {
-                         let [ED, aD] = DD;
-                         return Math.round(ED * mD) === kD ? aD : []
-                       }))
-                     }
- 
-                     function Vq(DD) {
-                       const ED = new Set(DD.map((DD => DD.noun)));
-                       return 1 === ED.size ? [...ED][0] : null
-                     }
- 
-                     function eq(DD) {
- ... (19 more removed lines; see GitHub link above)
+                       function vi(UU) {
+                         return UU.constants.flatMap((UU => {
+                           let {
+                             name: pU,
+                             value: aU
+                           } = UU;
+                           const EU = Hi(pU).some((UU => si.has(UU))) || Di.test(aU.trim()),
+                             cU = pU.split(".").pop();
+                           return EU ? cU !== pU ? [pU, cU] : [pU] : []
+                         }))
+                       }
+                       const Ai = /\b(?:raise|raising|bump|bumping|increase|increasing|increment|change|changing|update|updating|set|setting|switch|lower|decrease|reduce|tweak|adjust)\b/i;
```

#### 1311. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20664-L20675` → after: `L22714-L22727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22714-L22727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22714-L22727) · [Before (L20664-L20675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L20664-L20675)

```diff
-                     function Wq(DD, ED) {
-                       const aD = DD.filter((DD => "players" === DD.noun && null !== DD.step && [DD.step.from, DD.step.to].some((DD => null !== DD && Cq(ED, DD)))));
-                       if (aD.length > 0) return DD.filter((DD => "players" === DD.noun && null !== DD.step && aD.some((ED => {
-                         var aD, cD;
-                         return "players" === ED.noun && eq(null !== (aD = ED.step.to) && void 0 !== aD ? aD : "") === eq(null !== (cD = DD.step.to) && void 0 !== cD ? cD : "")
-                       }))));
-                       if (/\b(?:minutes?|min|seconds?)\b/i.test(ED)) {
-                         const ED = DD.filter((DD => "sessions" === DD.noun));
-                         return ED.length > 0 ? ED : DD
-                       }
-                       return DD
-                     }
+                       function ni(UU, pU) {
+                         const aU = vi(pU);
+                         if (0 === aU.length) return !1;
+                         const EU = Mi(UU),
+                           cU = aU.flatMap((UU => {
+                             if (/^[a-z]+$/.test(UU)) {
+                               const pU = EU.indexOf(`\`${UU}\``);
+                               return -1 === pU ? [] : [pU + 1]
+                             }
+                             const pU = (0, od.e)(EU, new RegExp(`${(0,kd.j)(UU)}(?![\\w$])`), od.n)[0];
+                             return void 0 === pU ? [] : [pU.index]
+                           }));
+                         return cU.length > 0 && Ai.test(EU.slice(0, Math.min(...cU)))
+                       }
```

#### 1312. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20677-L20679` → after: `L22729-L22734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22729-L22734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22729-L22734) · [Before (L20677-L20679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L20677-L20679)

```diff
-                     function wq(DD) {
-                       return [...DD.matchAll(/`[^`\n]+`|\[\[[^\]\n]*\]\]/g)].map((DD => [DD.index, DD.index + DD[0].length]))
-                     }
+                       function Mi(UU) {
+                         const pU = di.exec(UU);
+                         if (null === pU) return UU;
+                         const aU = pU.index + 1;
+                         return UU.slice(0, aU + /^(?:\s*\[\[[^\]\n]*\]\])*/.exec(UU.slice(aU))[0].length)
+                       }
```

#### 1313. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20681-L20686` → after: `L22736-L22738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22736-L22738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22736-L22738) · [Before (L20681-L20686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L20681-L20686)

```diff
-                     function Mq(DD, ED, aD) {
-                       return aD.every((aD => {
-                         let [cD, mD] = aD;
-                         return mD <= DD || cD >= ED || DD <= cD && mD <= ED
-                       }))
-                     }
+                       function Ki(UU) {
+                         return UU.replace(/^\s*(?:[-*+]|\d+[.)])\s+/, "").replace(/^(?:\*\*[^*\n]{1,40}\*\*|__[^_\n]{1,40}__)\s*:?\s*/, "").trim()
+                       }
```

#### 1314. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20688-L20690` → after: `L22740-L22745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22740-L22745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22740-L22745) · [Before (L20688-L20690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L20688-L20690)

```diff
-                     function Aq(DD, ED) {
-                       return /^[A-Z]/.test(ED) ? DD.charAt(0).toUpperCase() + DD.slice(1) : DD
-                     }
+                       function Vi(UU) {
+                         return UU.replace(/\[\[[^\]\n]*\]\]/g, " ").trim()
+                       }
+                       const bi = /\b(?:earlier|sooner|later|again|instead|every|when|before|after)\b/i,
+                         Ci = /\b(?:add|adding|create|show|send|display|put|write|make|give)\b\s+(?:a|an)\s+(?:(?:new|short|simple|quick|clear|friendly|small|big|fun|brief|one-line|on-screen|chat|pop-?up|custom|personal|personalised|personalized)\s+)*(?:welcome|welcoming|greeting| … [truncated]
+                         ri = /\b(?:change|changing|replace|replacing|rewrite|rewriting|edit|editing|update|updating|reword|existing|current|instead of)\b/i;
```

#### 1315. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20692-L20716` → after: `L22747-L22749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22747-L22749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22747-L22749) · [Before (L20692-L20716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L20692-L20716)

```diff
-                     function Pq(DD, ED) {
-                       let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-                       const cD = wq(DD);
-                       return (0, lk.g)(DD, aD ? dr : Or, lk.p).flatMap((mD => {
-                         const kD = mD.index + mD[0].length;
-                         if (!cD.every((DD => {
-                             let [ED, aD] = DD;
-                             return aD <= mD.index || ED >= kD
-                           }))) return [];
-                         const [TD, vD] = (0, fk.H)(DD, mD.index), nD = DD.slice(TD, vD), sD = /[,;:](?=\s)|[.!?](?!\d)/.exec(DD.slice(kD, vD)), ID = DD.slice(Math.max(TD, mD.index - 60), null === sD ? vD : kD + sD.index), uD = aD ? function(DD, ED, aD) {
-                           return "100" === aD ? jq(DD, ED) : [...DD.shares].flatMap((DD => {
-                             let [aD, cD] = DD;
-                             return Math.round(aD / 10) === Number(ED) ? cD : []
-                           }))
-                         }(ED.facts, mD[1], mD[2]) : jq(ED.facts, mD[1]);
-                         return [{
- ... (9 more removed lines; see GitHub link above)
+                       function Ti(UU) {
+                         return UU.split(" > ")[0]
+                       }
```

#### 1316. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20718-L20766` → after: `L22751-L22760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22751-L22760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22751-L22760) · [Before (L20718-L20766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L20718-L20766)

```diff
-                     function Nq(DD, ED, aD, cD) {
-                       var mD, kD, TD;
-                       let {
-                         start: vD,
-                         end: nD,
-                         facts: sD,
-                         before: ID,
-                         clause: uD
-                       } = ED;
-                       const yD = Vq(sD),
-                         SD = DD.slice(nD),
-                         CD = "sessions" === yD ? (cD ? cq : Eq).exec(SD) : "players" !== yD || cD ? null : aq.exec(SD),
-                         FD = null === CD && "sessions" === yD && /^(?:players|people|kids)$/i.test(null !== (mD = null === (kD = Tq.exec(ID)) || void 0 === kD ? void 0 : kD[1]) && void 0 !== mD ? mD : "");
-                       if (null === CD && !FD || null === yD) return [];
-                       const jD = null !== CD && void 0 !== CD ? CD : ["", cD ? " " : " of ", ""],
-                         VD = /\ball\b/i.test(jD[2]) ? "all " : "",
- ... (33 more removed lines; see GitHub link above)
+                       function fi(UU) {
+                         var pU;
+                         return (null !== (pU = UU.messages) && void 0 !== pU ? pU : []).some((UU => {
+                           let {
+                             where: pU,
+                             text: aU
+                           } = UU;
+                           return "onPlayerJoin" === Ti(pU) || /\bwelcome?\b/i.test(aU)
+                         }))
+                       }
```

#### 1317. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20768-L20788` → after: `L22762-L22780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22762-L22780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22762-L22780) · [Before (L20768-L20788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L20768-L20788)

```diff
-                     function Gq(DD) {
-                       var ED;
-                       const aD = /^(\d[\d,]*)(\.\d+)?([kK])?$/.exec(DD);
-                       return null === aD || void 0 !== aD[2] && void 0 === aD[3] ? null : Math.round(Number(`${aD[1].replace(/,/g,"")}${null!==(ED=aD[2])&&void 0!==ED?ED:""}`) * (void 0 === aD[3] ? 1 : 1e3))
-                     }
-                     const tq = /\b(?:all[- ]time|ever|total|in total|since logging|altogether|so far)\b/i,
-                       Kq = /\b(?:(?:this|a|per|past|last|that|each|every)\s+(?:week|7 days)|weekly)\b/i,
-                       Hq = /\b(?:(?:this|per|past|last|each|every)\s+(?:day|month|\d+\s+days?)|today|yesterday|daily|monthly)\b/i,
-                       Qq = /^\s*(?:seconds?|secs?|s\b|minutes?|mins?|hours?|days?|blocks?|coins?|gold|hp|damage|times|x\b|y\b|z\b)/i,
-                       rq = /\b[xyz]\s*[:=]?\s*-?$/i,
-                       qq = /^\s+(?:of\s+(?:your|the|all|these|those|my)\s+)?(?:[A-Za-z_]+\s+)?(?:players?|people|kids|deaths?|kills?)\b/i;
- 
-                     function Bq(DD, ED, aD) {
-                       var cD;
-                       const mD = qq.exec(DD.slice(ED)),
-                         kD = ED + (null !== (cD = null === mD || void 0 === mD ? void 0 : mD[0].length) && void 0 !== cD ? cD : 0);
- ... (5 more removed lines; see GitHub link above)
+                       function Wi(UU, pU) {
+                         const {
+                           digest: aU,
+                           roles: EU,
+                           grounds: cU
+                         } = pU;
+                         if (UU.length > Xi) return null;
+                         const XU = Ki(UU),
+                           dU = Vi(XU),
+                           HU = null !== aU && void 0 !== aU;
+                         if (XA(Mi(XU), null, EU, !1).some((UU => {
+                             let {
+                               kind: pU
+                             } = UU;
+                             return "unrelated" === pU
+                           })) || HU && void 0 !== pU.infra && YA(Mi(XU), aU, pU.infra)) return "unrelatedConstant";
+ ... (3 more added lines; see GitHub link above)
```

#### 1318. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L20794-L20999` → after: `L22783-L22793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22783-L22793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22783-L22793) · [Before (L20794-L20999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L20794-L20999)

```diff
-                     function Xq(DD, ED) {
-                       return ED ? String(DD) : DD.toLocaleString("en-US")
-                     }
-                     const oq = {
-                         return: "play",
-                         returns: "plays",
-                         returned: "played",
-                         returning: "playing",
-                         "come back": "play",
-                         "comes back": "plays",
-                         "came back": "played",
-                         "coming back": "playing"
-                       },
-                       Lq = /\b(return|returns|returned|returning|come back|comes back|came back|coming back)(?:\s+to\s+play)?\s+((?:about|around|nearly)\s+)?$/i,
-                       xq = /^(\s+)(?:returns|return visits|comebacks)(?=\s+(?:per|a|each|for each)\s+(?:player|person)\b)/i,
-                       iq = /^(\s+more\s+)(?:players|people)\s+(?:come back|return)\b/i;
- ... (190 more removed lines; see GitHub link above)
+                       function qi(UU, pU) {
+                         const aU = UU.split("\n"),
+                           EU = [],
+                           cU = [];
+                         let XU = 0,
+                           dU = !1;
+                         for (let sU = 0; sU < aU.length;) {
+                           const UU = aU[sU];
+                           if (ED.test(UU) && (dU = !dU), dU || !kC.test(UU)) {
+                             cU.push(UU), sU++;
+                             continue
```

#### 1319. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21002-L21024` → after: `L22804-L22810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22804-L22810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22804-L22810) · [Before (L21002-L21024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L21002-L21024)

```diff
-                       }
-                       return TD
-                     }, function(DD, ED) {
-                       const {
-                         playsPerPlayer: aD,
-                         playsPerPlayerShares: cD
-                       } = ED.facts.periods;
-                       if (0 === aD.size) return [];
-                       const mD = wq(DD);
-                       return (0, lk.g)(DD, /(\d+(?:\.\d+)?)(%?)/g, lk.p).flatMap((ED => {
-                         var kD, TD, vD;
-                         const nD = Number(ED[1]),
-                           sD = ED.index + ED[0].length;
-                         if (!Mq(ED.index, sD, mD)) return [];
-                         const ID = DD.slice(sD);
-                         if ("%" === ED[2]) {
- ... (7 more removed lines; see GitHub link above)
+                         const HU = cU.every(wC);
+                         return EU.length > 0 && 0 === XU && HU ? {
+                           markdown: "",
+                           dropped: EU
+                         } : {
+                           markdown: 0 === EU.length ? UU : cU.join("\n"),
+                           dropped: EU
```

#### 1320. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21026-L21045` → after: `L22812-L22835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22812-L22835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22812-L22835) · [Before (L21026-L21045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L21026-L21045)

```diff
-                         const uD = 10 ** (null !== (kD = null === (TD = ED[1].split(".")[1]) || void 0 === TD ? void 0 : TD.length) && void 0 !== kD ? kD : 0);
-                         if (![...aD].some((DD => Math.round(DD * uD) === Math.round(nD * uD)))) return [];
-                         const yD = xq.exec(ID);
-                         if (null !== yD) return [{
-                           start: sD,
-                           end: sD + yD[0].length,
-                           text: `${yD[1]}plays`,
-                           kind: "plays"
-                         }];
-                         const SD = /^\s+times\b(?!\s+(?:the|as|more|less|a)\b)/i.test(ID) ? Lq.exec(DD.slice(0, ED.index)) : null;
-                         if (null === SD) return [];
-                         const CD = oq[SD[1].toLowerCase().replace(/\s+/g, " ")];
-                         return [{
-                           start: ED.index - SD[0].length,
-                           end: ED.index,
-                           text: `${Aq(CD,SD[1])} ${null!==(vD=SD[2])&&void 0!==vD?vD:""}`,
- ... (4 more removed lines; see GitHub link above)
+                       }
+                       const li = 1e4,
+                         Ri = {
+                           speed: "Speed",
+                           strength: "Damage",
+                           defense: "Damage Reduction",
+                           invisibility: "Invisible",
+                           jump: "Jump Boost",
+                           regeneration: "Health Regen",
+                           haste: "Haste",
+                           "double jump": "Double Jump",
+                           "heat resistance": "Heat Resistance",
+                           "mining yield": "Mining Yield"
+                         },
+                         Fi = new Set(["speed", "strength", "defense", "jump", "regeneration", "haste", "mining yield"]),
+                         Pi = /\bapi\s*\.\s*giveItem\s*\(\s*([A-Za-z_$][\w$.[\]]*)\s*,\s*(["'])([A-Za-z][A-Za-z ]*?) Potion( II)?\2\s*(?:,\s*[^,()]*)?\)/g,
+ ... (8 more added lines; see GitHub link above)
```

#### 1321. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21047-L21051` → after: `L22837-L22839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22837-L22839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22837-L22839) · [Before (L21047-L21051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L21047-L21051)

```diff
-                     function fq(DD, ED) {
-                       const aD = DD.split("\n");
-                       let cD = !1;
-                       return aD.map(((DD, mD) => un.test(DD) ? (cD = !cD && yn(aD, mD, aD.length), DD) : cD ? DD : ED(DD))).join("\n")
-                     }
+                       function Li(UU) {
+                         return UU.split(": ").at(-1).trim()
+                       }
```

#### 1322. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21053-L21079` → after: `L22841-L22842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22841-L22842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22841-L22842) · [Before (L21053-L21079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L21053-L21079)

```diff
-                     function lq(DD, ED, aD) {
-                       const cD = [],
-                         mD = {
-                           facts: ED,
-                           goodStages: aD,
-                           markdown: DD,
-                           sessionsWord: arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? "play sessions" : "sessions",
-                           checked: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
-                         },
-                         kD = fq(DD, (DD => zq.reduce(((DD, ED) => function(DD, ED, aD) {
-                           const cD = wq(DD);
-                           let mD = "",
-                             kD = 0;
-                           for (const TD of [...ED].sort(((DD, ED) => DD.start - ED.start))) {
-                             if (TD.start < kD || !Mq(TD.start, TD.end, cD)) continue;
-                             const ED = DD.slice(TD.start, TD.end);
- ... (11 more removed lines; see GitHub link above)
+                       function Gi(UU) {
+                         return UU.toLowerCase().replace(/\s+/g, " ")
```

#### 1323. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21110-L21166` → after: `L22845-L22847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22845-L22847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22845-L22847) · [Before (L21110-L21166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L21110-L21166)

```diff
-                     function Oq(DD) {
-                       let ED = 0;
-                       const aD = [],
-                         cD = DD.sections.map((DD => {
-                           if ("fixFirst" !== DD.key && "tryNext" !== DD.key) return DD;
-                           const cD = function(DD) {
-                               const ED = DD.split("\n");
-                               let aD = !1;
-                               return ED.map(((DD, cD) => {
-                                 const mD = un.test(DD),
-                                   kD = aD || mD;
-                                 return mD && (aD = !aD && yn(ED, cD, ED.length)), {
-                                   text: DD,
-                                   isCode: kD
-                                 }
-                               }))
- ... (41 more removed lines; see GitHub link above)
+                       function Si(UU, pU) {
+                         const aU = (0, kd.j)(pU.toLowerCase());
+                         return new RegExp(`(?:^|[^\\p{L}\\p{N}])${aU}(?![\\p{L}\\p{N}])`, "u").test(Gi(UU))
```

#### 1324. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21168-L21174` → after: `L22849-L22854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22849-L22854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22849-L22854) · [Before (L21168-L21174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L21168-L21174)

```diff
-                       return {
-                         layout: {
-                           ...DD,
-                           sections: cD.filter((DD => "" !== DD.markdown))
-                         },
-                         moved: aD.length,
-                         unlabelled: ED
+ 
+                       function ii(UU, pU) {
+                         const aU = [];
+                         let EU = !1;
+                         for (let cU = pU.start + 1; cU < pU.end; cU++) ED.test(UU[cU]) ? EU = !EU : EU && aU.push(cU);
+                         return aU
```

#### 1325. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21192-L21231` → after: `L22857-L22876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22857-L22876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22857-L22876) · [Before (L21192-L21231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L21192-L21231)

```diff
-                     function IB(DD, ED) {
-                       if (null === ED || void 0 === ED || DD.length > nB) return null;
-                       const aD = function(DD) {
-                           return DD.replace(/^\s*(?:[-*+]|\d+[.)])\s+/, "").replace(/^\[[ xX]?\]\s*/, "").replace(aB, "").replace(/\[\[[^\]\n]*\]\]/g, " ").trim()
-                         }(DD),
-                         cD = dq.exec(aD);
-                       if (null !== cD) {
-                         var mD, kD;
-                         const DD = aD.slice(cD[0].length),
-                           TD = DB.exec(DD),
-                           vD = null !== TD && (/\b(?:log|event|analytics)/i.test(cD[0]) || EB.test(DD.slice(TD[0].length))) ? function(DD, ED) {
-                             const aD = sB(DD);
-                             for (const cD of ED.events) {
-                               if (!cD.isLiteralType) continue;
-                               const ED = sB(cD.eventType);
-                               if (aD === ED) return {
- ... (24 more removed lines; see GitHub link above)
+                       function ji(UU, pU, aU) {
+                         const EU = [];
+                         for (const cU of ii(UU, pU)) {
+                           const pU = UU[cU],
+                             XU = pU.replace(Pi, ((UU, pU, EU, cU, XU) => {
+                               const dU = cU.toLowerCase().trim(),
+                                 HU = Ri[dU];
+                               return void 0 === HU || Si(aU, `${cU} Potion`) ? UU : `api.applyEffect(${pU}, ${EU}${HU}${EU}, ${li}, { inbuiltLevel: ${XU&&Fi.has(dU)?2:1} })`
+                             }));
+                           XU !== pU && (UU[cU] = XU, EU.push({
+                             kind: "potionEffect",
+                             from: pU.trim(),
+                             to: XU.trim()
+                           }))
+                         }
+                         if (EU.length > 0) {
+ ... (4 more added lines; see GitHub link above)
```

#### 1326. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21233-L21239` → after: `L22878-L22903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22878-L22903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22878-L22903) · [Before (L21233-L21239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L21233-L21239)

```diff
-                       const TD = TB.exec(aD);
-                       if (null !== TD && kB.test(aD) && !vB.test(aD.slice(TD[0].length))) {
-                         var vD, nD, sD, ID;
-                         const DD = (null !== (vD = null !== (nD = null !== (sD = TD[1]) && void 0 !== sD ? sD : TD[2]) && void 0 !== nD ? nD : TD[3]) && void 0 !== vD ? vD : TD[4]).trim(),
-                           aD = (null !== (ID = ED.calls) && void 0 !== ID ? ID : []).find((ED => {
-                             var aD;
-                             return "giveItem" === ED.name && "onPlayerJoin" === ED.where.split(" > ")[0] && sB(null !== (aD = ED.strings[0]) && void 0 !== aD ? aD : "") === sB(DD)
+ 
+                       function ei(UU, pU, aU, EU) {
+                         const cU = Li(aU.to),
+                           XU = Li(aU.from),
+                           dU = UU.slice(pU.start, pU.end).join("\n");
+                         if (!Yi.test(cU) || cU.length > 40 || !Si(dU, XU) && !Si(dU, cU)) return [];
+                         const HU = ii(UU, pU).map((pU => UU[pU])).join("\n");
+                         if (Si(HU, cU)) return [];
+                         const sU = cU.replace(/\s*\d+$/, "");
+                         if (sU !== cU && "" !== sU && Si(HU, sU) && !Si(HU, XU)) return [];
+                         const hU = [],
+                           DU = new Map;
+                         for (const AU of ii(UU, pU)) {
+                           const pU = UU[AU];
+                           if (!Zi.test(pU)) continue;
+                           const XU = pU.replace(xi, ((UU, pU, XU) => {
+ ... (10 more added lines; see GitHub link above)
```

#### 1327. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21241-L21244` → after: `L22905-L22924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22905-L22924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22905-L22924) · [Before (L21241-L21244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L21241-L21244)

```diff
-                         if (void 0 !== aD) return {
-                           kind: "item",
-                           name: aD.strings[0],
-                           where: aD.where
+                           XU !== pU && (UU[AU] = XU, hU.push({
+                             kind: "stepPlace",
+                             from: pU.trim(),
+                             to: XU.trim()
+                           }))
+                         }
+                         const vU = new Set(ii(UU, pU));
+                         for (let AU = pU.start; AU < pU.end; AU++)
+                           if (!vU.has(AU) && !ED.test(UU[AU]))
+                             for (const [pU, aU] of DU) UU[AU] = UU[AU].split(`"${pU}"`).join(`"${aU}"`);
+                         return hU
+                       }
+ 
+                       function Qi(UU, pU, aU) {
+                         const {
+                           nextChange: EU
+ ... (4 more added lines; see GitHub link above)
```

#### 1328. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21282-L21372` → after: `L22928-L22950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22928-L22950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22928-L22950) · [Before (L21282-L21372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L21282-L21372)

```diff
-                     function VB(DD) {
-                       const ED = yB.exec(DD);
-                       if (null === ED) return DD;
-                       const aD = ED.index + 1;
-                       return DD.slice(0, aD + /^(?:\s*\[\[[^\]\n]*\]\])*/.exec(DD.slice(aD))[0].length)
-                     }
-                     const eB = /\b(?:earlier|sooner|later|again|instead|every|when|before|after)\b/i,
-                       bB = /\b(?:add|adding|create|show|send|display|put|write|make|give)\b\s+(?:a|an)\s+(?:(?:new|short|simple|quick|clear|friendly|small|big|fun|brief|one-line|on-screen|chat|pop-?up|custom|personal|personalised|personalized)\s+)*(?:welcome|welcoming|greeting|jo … [truncated]
-                       WB = /\b(?:change|changing|replace|replacing|rewrite|rewriting|edit|editing|update|updating|reword|existing|current|instead of)\b/i;
- 
-                     function wB(DD, ED) {
-                       const {
-                         digest: aD,
-                         roles: cD,
-                         grounds: mD
-                       } = ED;
- ... (75 more removed lines; see GitHub link above)
+                       function ti(UU, pU, aU, EU) {
+                         if (null === pU || void 0 === pU || UU.length > kd.v) return {
+                           markdown: UU,
+                           swaps: []
+                         };
+                         const cU = UU.split("\n"),
+                           XU = cr(cU);
+                         if (null === XU) return {
+                           markdown: UU,
+                           swaps: []
+                         };
+                         const dU = JSON.stringify(pU),
+                           HU = `${null!==aU&&void 0!==aU?aU:""}\n${dU}\n${dU.replace(/([a-z])([A-Z])/g,"$1 $2")}`,
+                           sU = [...ji(cU, XU, HU), ...null === EU ? [] : ei(cU, XU, EU, HU)];
+                         return 0 === sU.length ? {
+                           markdown: UU,
+ ... (7 more added lines; see GitHub link above)
```

#### 1329. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21374-L21379` → after: `L22952-L22957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22952-L22957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22952-L22957) · [Before (L21374-L21379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L21374-L21379)

```diff
-                     function RB(DD, ED) {
-                       const aD = (0, fk.g)(ED.toLowerCase());
-                       return new RegExp(`(?:^|[^\\p{L}\\p{N}])${aD}(?![\\p{L}\\p{N}])`, "u").test(function(DD) {
-                         return DD.toLowerCase().replace(/\s+/g, " ")
-                       }(DD))
-                     }
+                       function yi(UU, pU) {
+                         const aU = `${(0,kd.j)(UU)}(?![\\w$])`,
+                           EU = "(?:[^;]*[^;\\w$.])?";
+                         return [new RegExp(`\\bsetTimeout\\s*\\(${EU}${aU}`), new RegExp(`\\b(?:Date\\.now\\(\\)|now|currentTime)\\s*\\+${EU}${aU}`), new RegExp(`(?:^|[^\\w$.])${aU}[^;]*\\+\\s*(?:Date\\.now\\(\\)|now|currentTime)\\b`), new RegExp(`\\b(?:Date\\.now\\(\\)|now)\\s*- … [truncated]
+                       }
+                       const ki = /\[\s*(?:pid|playerId|player|p)\s*\]/;
```

#### 1330. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21381-L21386` → after: `L22959-L22965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22959-L22965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22959-L22965) · [Before (L21381-L21386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L21381-L21386)

```diff
-                     function XB(DD, ED) {
-                       const aD = [];
-                       let cD = !1;
-                       for (let mD = ED.start + 1; mD < ED.end; mD++) un.test(DD[mD]) ? cD = !cD : cD && aD.push(mD);
-                       return aD
-                     }
+                       function oi(UU) {
+                         return !("longer" !== UU.kind && "wait" !== UU.kind || null !== UU.hazard || null === UU.value || !yi(UU.name, UU.usedIn)) && ((0, kd.z)(UU.name).some((UU => Ji.has(UU))) || ki.test(UU.usedIn))
+                       }
+                       const gi = /\bless (?:waiting|wait|down ?time|idle time)\b|\bwait(?:ing)? less\b|\bshorter (?:waits?|waiting)\b|\b(?:less|reduc(?:e|es|ed|ing)|lower(?:s|ing)?|cut(?:s|ting)?) (?:\w+ )?frustrat\w*|\bless frustrating\b|\bless punishing\b|\b(?:faster|sooner|qui … [truncated]
+                         mi = /\bmore (?:\w+ )?time\b|\btime to (?:regroup|recover|rest|breathe|think|plan|prepare|heal|reset)\b|\bregroup|\bbreath(?:e|ing)\b|\bbreak\b|\bslow(?:er|s)? (?:down|the pace|pacing)\b|\bstrategic|\bharder\b|\bmore punishing\b|\b(?:die|dies|dying|lose|lo … [truncated]
+                         wi = /\b(?:not|no|never|nobody|without|cannot)\b|\b\w+n['\u2019]t\b/i,
+                         Oi = /\b(?:because|since)\b[^,;]*/gi;
```

#### 1331. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21388-L21401` → after: `L22967-L22968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22967-L22968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22967-L22968) · [Before (L21388-L21401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L21388-L21401)

```diff
-                     function oB(DD, ED, aD) {
-                       const cD = [];
-                       for (const mD of XB(DD, ED)) {
-                         const ED = DD[mD],
-                           kD = ED.replace(NB, ((DD, ED, cD, mD, kD) => {
-                             const TD = mD.toLowerCase().trim(),
-                               vD = AB[TD];
-                             return void 0 === vD || RB(aD, `${mD} Potion`) ? DD : `api.applyEffect(${ED}, ${cD}${vD}${cD}, ${MB}, { inbuiltLevel: ${kD&&PB.has(TD)?2:1} })`
-                           }));
-                         kD !== ED && (DD[mD] = kD, cD.push({
-                           kind: "potionEffect",
-                           from: ED.trim(),
-                           to: kD.trim()
-                         }))
+                       function Uj(UU) {
+                         return (0, kd.z)(UU.name).filter((UU => Ji.has(UU) || "cooldown" === UU || "delay" === UU))
```

#### 1332. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21403-L21405` → after: `L22970-L22983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22970-L22983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22970-L22983) · [Before (L21403-L21405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L21403-L21405)

```diff
-                       if (cD.length > 0) {
-                         const aD = new Set(XB(DD, ED));
-                         for (let cD = ED.start + 1; cD < ED.end; cD++) aD.has(cD) || un.test(DD[cD]) || (DD[cD] = DD[cD].replace(GB, ((DD, ED, aD, cD) => void 0 === ED ? cD : `${ED[0]}${aD}${cD}`)))
+ 
+                       function pj(UU, pU, aU, EU) {
+                         const cU = Math.min((0, kd.N)(UU, pU), aU);
+                         let XU = UU.slice(pU, cU),
+                           dU = cU;
+                         const HU = UU.slice(cU, aU),
+                           sU = (0, kd.N)(HU, 0),
+                           hU = HU.slice(0, sU),
+                           DU = Uj(EU),
+                           vU = /^\s*[*_]*(?:this|that|it|doing this)\b/i.test(hU) || /\b(?:longer|shorter|more|extra|bigger|slower)\b/i.test(hU) && DU.some((UU => new RegExp(`\\b${UU}`, "i").test(hU)));
+                         return "" !== HU.trim() && vU && (XU = `${XU} ${hU}`, dU = cU + sU), {
+                           text: XU.replace(Oi, " "),
+                           end: dU
+                         }
```

#### 1333. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21410-L21439` → after: `L22986-L23001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R22986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L22986-L23001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L22986-L23001) · [Before (L21410-L21439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L21410-L21439)

```diff
-                     function LB(DD, ED, aD, cD) {
-                       const mD = JB(aD.to),
-                         kD = JB(aD.from),
-                         TD = DD.slice(ED.start, ED.end).join("\n");
-                       if (!qB.test(mD) || mD.length > 40 || !RB(TD, kD) && !RB(TD, mD)) return [];
-                       const vD = XB(DD, ED).map((ED => DD[ED])).join("\n");
-                       if (RB(vD, mD)) return [];
-                       const nD = mD.replace(/\s*\d+$/, "");
-                       if (nD !== mD && "" !== nD && RB(vD, nD) && !RB(vD, kD)) return [];
-                       const sD = [],
-                         ID = new Map;
-                       for (const yD of XB(DD, ED)) {
-                         const ED = DD[yD];
-                         if (!tB.test(ED)) continue;
-                         const kD = ED.replace(KB, ((DD, ED, kD) => {
-                           if (RB(kD, mD)) return DD;
- ... (14 more removed lines; see GitHub link above)
+                       function aj(UU, pU) {
+                         const aU = UU.exec(pU);
+                         return null !== aU && !wi.test(pU.slice(0, aU.index))
+                       }
+ 
+                       function Ej(UU, pU) {
+                         const aU = Gv(UU, pU);
+                         return aU.flatMap(((pU, EU) => {
+                           var cU, XU;
+                           if (pU.to <= pU.from) return [];
+                           const dU = null !== (cU = null === (XU = aU[EU + 1]) || void 0 === XU ? void 0 : XU.start) && void 0 !== cU ? cU : UU.length,
+                             HU = pj(UU, pU.end, dU, pU.constant);
+                           return !aj(gi, HU.text) || mi.test(HU.text) ? [] : [{
+                             change: pU,
+                             goalEnd: HU.end
+                           }]
```

#### 1334. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21442-L21449` → after: `L23004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23004) · [Before (L21442-L21449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L21442-L21449)

```diff
-                       const uD = new Set(XB(DD, ED));
-                       for (let yD = ED.start; yD < ED.end; yD++)
-                         if (!uD.has(yD) && !un.test(DD[yD]))
-                           for (const [ED, aD] of ID) DD[yD] = DD[yD].split(`"${ED}"`).join(`"${aD}"`);
-                       return sD
-                     }
-                     const xB = new Set(["respawn", "countdown", "lobby", "wait", "waiting"]);
-                     const iB = /\[\s*(?:pid|playerId|player|p)\s*\]/;
+                       const cj = /\b([Ll])onger(?= (?:respawns?|waits?|countdowns?|cooldowns?|delays?)\b)/g;
```

#### 1335. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21451-L21476` → after: `L23006-L23048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23006-L23048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23006-L23048) · [Before (L21451-L21476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L21451-L21476)

```diff
-                     function zB(DD) {
-                       return !("longer" !== DD.kind && "wait" !== DD.kind || null !== DD.hazard || null === DD.value || ! function(DD, ED) {
-                         const aD = `${(0,fk.g)(DD)}(?![\\w$])`,
-                           cD = "(?:[^;]*[^;\\w$.])?";
-                         return [new RegExp(`\\bsetTimeout\\s*\\(${cD}${aD}`), new RegExp(`\\b(?:Date\\.now\\(\\)|now|currentTime)\\s*\\+${cD}${aD}`), new RegExp(`(?:^|[^\\w$.])${aD}[^;]*\\+\\s*(?:Date\\.now\\(\\)|now|currentTime)\\b`), new RegExp(`\\b(?:Date\\.now\\(\\)|now)\\s*- … [truncated]
-                       }(DD.name, DD.usedIn)) && ((0, fk.t)(DD.name).some((DD => xB.has(DD))) || iB.test(DD.usedIn))
-                     }
-                     const fB = /\bless (?:waiting|wait|down ?time|idle time)\b|\bwait(?:ing)? less\b|\bshorter (?:waits?|waiting)\b|\b(?:less|reduc(?:e|es|ed|ing)|lower(?:s|ing)?|cut(?:s|ting)?) (?:\w+ )?frustrat\w*|\bless frustrating\b|\bless punishing\b|\b(?:faster|sooner|quick … [truncated]
-                       lB = /\bmore (?:\w+ )?time\b|\btime to (?:regroup|recover|rest|breathe|think|plan|prepare|heal|reset)\b|\bregroup|\bbreath(?:e|ing)\b|\bbreak\b|\bslow(?:er|s)? (?:down|the pace|pacing)\b|\bstrategic|\bharder\b|\bmore punishing\b|\b(?:die|dies|dying|lose|lose … [truncated]
-                       hB = /\b(?:not|no|never|nobody|without|cannot)\b|\b\w+n['\u2019]t\b/i,
-                       YB = /\b(?:because|since)\b[^,;]*/gi;
- 
-                     function UB(DD, ED, aD, cD) {
-                       const mD = Math.min((0, fk.J)(DD, ED), aD);
-                       let kD = DD.slice(ED, mD),
-                         TD = mD;
- ... (10 more removed lines; see GitHub link above)
+                       function Xj(UU, pU) {
+                         if (null === pU) return {
+                           markdown: UU,
+                           turned: 0
+                         };
+                         const aU = new Map([...pU].filter((UU => {
+                           let [, pU] = UU;
+                           return oi(pU)
+                         })));
+                         if (0 === aU.size) return {
+                           markdown: UU,
+                           turned: 0
+                         };
+                         const EU = UU.split("\n").map((UU => Ej(UU, aU)));
+                         if (EU.every((UU => 0 === UU.length)) || EU.some((UU => UU.length > 1))) return {
+                           markdown: UU,
+ ... (27 more added lines; see GitHub link above)
```

#### 1336. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21478` → after: `L23050-L23055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23050-L23055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23050-L23055) · [Before (L21478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L21478)

```diff
-                     }
+                       const dj = 20,
+                         Hj = /(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)(?![\w.])/,
+                         sj = /\bapi\s*\.\s*(?:setPosition|setBlock)\s*\(/,
+                         hj = /\d\s*%|\bpercent\b|\bof every\b/i,
+                         Dj = /^\s*,?\s*(?:\(|\b(?:where|as|since|with|which)\b)/i,
+                         vj = new Set(["death", "player", "event", "the", "type", "value", "none", "other", "unknown"]);
```

#### 1337. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21480-L21506` → after: `L23057-L23059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23057-L23059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23057-L23059) · [Before (L21480-L21506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L21480-L21506)

```diff
-                     function pB(DD, ED) {
-                       const aD = Us(DD, ED);
-                       return aD.flatMap(((ED, cD) => {
-                         var mD, kD;
-                         if (ED.to <= ED.from) return [];
-                         const TD = null !== (mD = null === (kD = aD[cD + 1]) || void 0 === kD ? void 0 : kD.start) && void 0 !== mD ? mD : DD.length,
-                           vD = UB(DD, ED.end, TD, ED.constant);
-                         return ! function(DD, ED) {
-                           const aD = DD.exec(ED);
-                           return null !== aD && !hB.test(ED.slice(0, aD.index))
-                         }(fB, vD.text) || lB.test(vD.text) ? [] : [{
-                           change: ED,
-                           goalEnd: vD.end
-                         }]
-                       }))
-                     }
- ... (11 more removed lines; see GitHub link above)
+                       function Aj(UU) {
+                         return Dj.test(UU) || UT.test(UU)
+                       }
```

#### 1338. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21508-L21511` → after: `L23061-L23064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23061-L23064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23061-L23064) · [Before (L21508-L21511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L21508-L21511)

```diff
-                     function mJ(DD) {
-                       const ED = `\`${DD.event}\``;
-                       return DD.clusterShare >= 90 ? `where your ${ED} events happen` : DD.clusterShare >= 50 ? `where most of your ${ED} events happen` : `where the most ${ED} events happen`
-                     }
+                       function nj(UU) {
+                         const pU = `\`${UU.event}\``;
+                         return UU.clusterShare >= 90 ? `where your ${pU} events happen` : UU.clusterShare >= 50 ? `where most of your ${pU} events happen` : `where the most ${pU} events happen`
+                       }
```

#### 1339. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21513-L21515` → after: `L23066-L23068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23066-L23068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23066-L23068) · [Before (L21513-L21515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L21513-L21515)

```diff
-                     function kJ(DD) {
-                       return DD.map((DD => String(Number(DD.trim())))).join(",")
-                     }
+                       function Mj(UU) {
+                         return UU.map((UU => String(Number(UU.trim())))).join(",")
+                       }
```

#### 1340. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21517-L21531` → after: `L23070-L23076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23070-L23076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23070-L23076) · [Before (L21517-L21531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L21517-L21531)

```diff
-                     function TJ(DD, ED, aD) {
-                       var cD, mD, kD;
-                       const TD = (null !== (cD = null === (mD = DD.match(/`/g)) || void 0 === mD ? void 0 : mD.length) && void 0 !== cD ? cD : 0) % 2 === 1,
-                         vD = !dB.test(DD) || /\/\/|\/\*/.test(DD) || TD ? null : null !== (kD = (0, lk.g)(DD, OB, (0, lk.j)("\\w."))[0]) && void 0 !== kD ? kD : null;
-                       if (null === vD) return DD;
-                       const nD = kJ([vD[1], vD[2], vD[3]]),
-                         sD = aD.has(nD) ? null : function(DD, ED) {
-                           const aD = ED.swaps.find((ED => "finishBlock" !== ED.source && kJ(ED.to.split(",")) === DD));
-                           if ("hotspot" === (null === aD || void 0 === aD ? void 0 : aD.source)) return "the spot with the most deaths";
-                           if ("event" === (null === aD || void 0 === aD ? void 0 : aD.source) && void 0 !== aD.event) return mJ(aD.event).replace(/`/g, "");
-                           const cD = ED.codePlaces.filter((ED => kJ(ED.position) === DD));
-                           return 1 !== cD.length ? null : `your ${"spawn"===cD[0].place?"spawn point":"lobby"} from ${cD[0].from}`
-                         }(nD, ED);
-                       return null === sD ? DD : (aD.add(nD), `${DD.trimEnd()} // ${sD}`)
-                     }
+                       function Kj(UU, pU) {
+                         const aU = pU.swaps.find((pU => "finishBlock" !== pU.source && Mj(pU.to.split(",")) === UU));
+                         if ("hotspot" === (null === aU || void 0 === aU ? void 0 : aU.source)) return "the spot with the most deaths";
+                         if ("event" === (null === aU || void 0 === aU ? void 0 : aU.source) && void 0 !== aU.event) return nj(aU.event).replace(/`/g, "");
+                         const EU = pU.codePlaces.filter((pU => Mj(pU.position) === UU));
+                         return 1 !== EU.length ? null : `your ${"spawn"===EU[0].place?"spawn point":"lobby"} from ${EU[0].from}`
+                       }
```

#### 1341. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21533-L21536` → after: `L23078-L23086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23078-L23086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23078-L23086) · [Before (L21533-L21536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L21533-L21536)

```diff
-                     function vJ(DD, ED) {
-                       const [aD, cD] = DD.event.split(": "), mD = (0, fk.y)(aD).every((DD => "death" === Zj(DD))) ? void 0 === cD || "" === cD ? "deaths" : "fall" === Zj(cD) ? "falls" : `${cD} deaths` : `\`${DD.event}\` events`;
-                       return ED || "" === DD.category ? mD : `${mD} in ${DD.category}`
-                     }
+                       function Vj(UU, pU, aU) {
+                         var EU, cU, XU;
+                         const dU = (null !== (EU = null === (cU = UU.match(/`/g)) || void 0 === cU ? void 0 : cU.length) && void 0 !== EU ? EU : 0) % 2 === 1,
+                           HU = !sj.test(UU) || /\/\/|\/\*/.test(UU) || dU ? null : null !== (XU = (0, od.e)(UU, Hj, (0, od.l)("\\w."))[0]) && void 0 !== XU ? XU : null;
+                         if (null === HU) return UU;
+                         const sU = Mj([HU[1], HU[2], HU[3]]),
+                           hU = aU.has(sU) ? null : Kj(sU, pU);
+                         return null === hU ? UU : (aU.add(sU), `${UU.trimEnd()} // ${hU}`)
+                       }
```

#### 1342. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21538-L21547` → after: `L23088-L23091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23088-L23091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23088-L23091) · [Before (L21538-L21547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L21538-L21547)

```diff
-                     function nJ(DD, ED, aD, cD) {
-                       const mD = cD.filter((aD => {
-                           const cD = aD.spots[0];
-                           return aD.isDeath && null !== aD.event && void 0 !== cD && cD.share >= ZB && vV(DD, ED, cD)
-                         })),
-                         kD = mD.filter((DD => DD.words.some((DD => DD.length >= 3 && !aJ.has(DD) && aD.has(DD)))));
-                       if (kD.length > 0) return 1 === kD.length ? kD[0] : null;
-                       const TD = mD.filter((DD => DD.words.every((DD => aJ.has(DD)))));
-                       return 1 === mD.length && 1 === TD.length && aD.has("death") ? TD[0] : null
-                     }
+                       function bj(UU, pU) {
+                         const [aU, EU] = UU.event.split(": "), cU = (0, kd.D)(aU).every((UU => "death" === Jr(UU))) ? void 0 === EU || "" === EU ? "deaths" : "fall" === Jr(EU) ? "falls" : `${EU} deaths` : `\`${UU.event}\` events`;
+                         return pU || "" === UU.category ? cU : `${cU} in ${UU.category}`
+                       }
```

#### 1343. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21549-L21590` → after: `L23093-L23136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23093-L23136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23093-L23136) · [Before (L21549-L21590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L21549-L21590)

```diff
-                     function sJ(DD, ED) {
-                       const aD = ED.layers.some((DD => DD.isDeath));
-                       if (0 === ED.eventNotes.length && 0 === ED.swaps.length && 0 === ED.codePlaces.length && !aD) return DD;
-                       const cD = new Set,
-                         mD = {
-                           notedEvents: new Set,
-                           notedHotspots: new Set,
-                           isOneCategory: new Set(ED.layers.map((DD => DD.category))).size <= 1
-                         };
-                       let kD = !1;
-                       const TD = DD.sections.map((DD => {
-                         if ("trackNext" === DD.key) return DD;
-                         let aD = !1;
-                         const TD = DD.markdown.split("\n").map((DD => un.test(DD) ? (aD = !aD, DD) : aD ? TJ(DD, ED, cD) : /^\s*#/.test(DD) ? DD : function(DD, ED, aD) {
-                           const cD = [...DD.matchAll(/`[^`\n]*`/g)].map((DD => [DD.index, DD.index + DD[0].length])),
-                             mD = DD => cD.some((ED => {
- ... (26 more removed lines; see GitHub link above)
+                       function Cj(UU, pU, aU, EU) {
+                         const cU = EU.filter((aU => {
+                             const EU = aU.spots[0];
+                             return aU.isDeath && null !== aU.event && void 0 !== EU && EU.share >= dj && aT(UU, pU, EU)
+                           })),
+                           XU = cU.filter((UU => UU.words.some((UU => UU.length >= 3 && !vj.has(UU) && aU.has(UU)))));
+                         if (XU.length > 0) return 1 === XU.length ? XU[0] : null;
+                         const dU = cU.filter((UU => UU.words.every((UU => vj.has(UU)))));
+                         return 1 === cU.length && 1 === dU.length && aU.has("death") ? dU[0] : null
+                       }
+ 
+                       function rj(UU, pU, aU) {
+                         const EU = [...UU.matchAll(/`[^`\n]*`/g)].map((UU => [UU.index, UU.index + UU[0].length])),
+                           cU = UU => EU.some((pU => {
+                             let [aU, EU] = pU;
+                             return UU > aU && UU < EU
+ ... (28 more added lines; see GitHub link above)
```

#### 1344. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21593-L21610` → after: `L23142-L23144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23142-L23144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23142-L23144) · [Before (L21593-L21610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L21593-L21610)

```diff
-                               sentence: nD,
-                               start: sD
-                             }
-                             of TD) {
-                             if (DJ.test(nD)) continue;
-                             const DD = new Set(nD.toLowerCase().split(/[^a-z\d]+/).map(Zj));
-                             for (const {
-                                 x: cD,
-                                 z: TD,
-                                 end: vD
-                               }
-                               of TV(nD)) {
-                               const ID = sD + vD,
-                                 uD = mD(ID) || cJ(nD.slice(vD)) || kD.some((DD => DD.at === ID)) ? null : nJ(cD, TD, DD, ED.layers);
-                               null === uD || aD.notedHotspots.has(uD) || (aD.notedHotspots.add(uD), kD.push({
-                                 at: ID,
- ... (2 more removed lines; see GitHub link above)
+                               x: EU,
+                               z: dU,
+                               end: HU
```

#### 1345. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21625-L21652` → after: `L23155-L23156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23155-L23156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23155-L23156) · [Before (L21625-L21652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L21625-L21652)

```diff
-                       }));
-                       return kD ? {
-                         ...DD,
-                         sections: TD
-                       } : DD
-                     }
-                     const IJ = 30,
-                       uJ = 50,
-                       yJ = new Set(["event", "events", "player", "players", "the", "type", "value", "area", "zone", "spot", "place", "game", "map"]),
-                       SJ = String.raw`(?:near|by|next\s+to|beside|around|at|in\s+front\s+of|close\s+to|outside)`,
-                       CJ = new RegExp(String.raw`^\s*,?\s*${SJ}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "i"),
-                       FJ = new RegExp(String.raw`\b${SJ}\s+(?:the\s+|your\s+|their\s+)([a-z]+)(?:\s+(?:area|zone))?\s*(?:,\s*|\(\s*|\bat\s+|\baround\s+)$`, "i"),
-                       jJ = /\b(?:place|put|build|set\s+up|add)\s+(?:more\s+|their\s+|your\s+|some\s+)?([a-z]+)(?:\s+towers?)?\s+(?:there|here)\b/i,
-                       VJ = String.raw`\b(?:direct|point|lead|guid|send|show|bring|take)\w*\s+(?:(?:new\s+|lost\s+)?players\s+|them\s+|people\s+)?(?:the\s+way\s+)?(?:back\s+)?(?:to|towards)\s+`,
-                       eJ = new RegExp(String.raw`${VJ}(?:the\s+(?:area|spot|place)\s+(?:at|near|around)\s+)?\(?$`, "i"),
-                       bJ = new RegExp(String.raw`${VJ}(?:the\s+|your\s+)?(?!(?:nearest|closest)\b)([A-Za-z]+)(?:\s+(?:area|zone|spot|field|pen|patch))?\b`, "gi"),
- ... (12 more removed lines; see GitHub link above)
+                         return XU.sort(((UU, pU) => UU.at - pU.at))
+                       }
```

#### 1346. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21654-L21656` → after: `L23158-L23209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23158-L23209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23158-L23209) · [Before (L21654-L21656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L21654-L21656)

```diff
-                     function PJ(DD) {
-                       return DD.split(": ")[0]
-                     }
+                       function Tj(UU, pU) {
+                         const aU = pU.layers.some((UU => UU.isDeath));
+                         if (0 === pU.eventNotes.length && 0 === pU.swaps.length && 0 === pU.codePlaces.length && !aU) return UU;
+                         const EU = new Set,
+                           cU = {
+                             notedEvents: new Set,
+                             notedHotspots: new Set,
+                             isOneCategory: new Set(pU.layers.map((UU => UU.category))).size <= 1
+                           };
+                         let XU = !1;
+                         const dU = UU.sections.map((UU => {
+                           if ("trackNext" === UU.key) return UU;
+                           let aU = !1;
+                           const dU = UU.markdown.split("\n").map((UU => ED.test(UU) ? (aU = !aU, UU) : aU ? Vj(UU, pU, EU) : /^\s*#/.test(UU) ? UU : rj(UU, pU, cU).reduceRight(((UU, pU) => {
+                             let {
+                               at: aU,
+ ... (36 more added lines; see GitHub link above)
```

#### 1347. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21658-L21670` → after: `L23211-L23230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23211-L23230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23211-L23230) · [Before (L21658-L21670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L21658-L21670)

```diff
-                     function NJ(DD, ED) {
-                       var aD;
-                       const cD = AJ(DD);
-                       if (null === cD) return null;
-                       const mD = ED.filter((DD => null !== DD.event && DD.words.includes(cD)));
-                       if (1 !== new Set(mD.map((DD => `${DD.category}\n${PJ(DD.event)}`))).size) return null;
-                       const kD = PJ(mD[0].event),
-                         TD = (0, fk.y)(kD).map(Zj).includes(cD),
-                         vD = TD ? ED.filter((DD => null !== DD.event && DD.category === mD[0].category && PJ(DD.event) === kD)) : mD,
-                         nD = vD.every((DD => !DD.isDeath && !DD.isLoggingOnly && DD.spots.length > 0)),
-                         sD = null === (aD = vD[0]) || void 0 === aD ? void 0 : aD.spots[0],
-                         ID = vD.every((DD => DD.spots[0].x === (null === sD || void 0 === sD ? void 0 : sD.x) && DD.spots[0].z === sD.z));
-                       return 0 !== vD.length && (TD || 1 === vD.length) && nD && ID ? function(DD, ED) {
+                       function Nj(UU) {
+                         return UU.split(": ")[0]
+                       }
+ 
+                       function Lj(UU, pU) {
+                         var aU;
+                         const EU = Yj(UU);
+                         if (null === EU) return null;
+                         const cU = pU.filter((UU => null !== UU.event && UU.words.includes(EU)));
+                         if (1 !== new Set(cU.map((UU => `${UU.category}\n${Nj(UU.event)}`))).size) return null;
+                         const XU = Nj(cU[0].event),
+                           dU = (0, kd.D)(XU).map(Jr).includes(EU),
+                           HU = dU ? pU.filter((UU => null !== UU.event && UU.category === cU[0].category && Nj(UU.event) === XU)) : cU,
+                           sU = HU.every((UU => !UU.isDeath && !UU.isLoggingOnly && UU.spots.length > 0)),
+                           hU = null === (aU = HU[0]) || void 0 === aU ? void 0 : aU.spots[0],
+                           DU = HU.every((UU => UU.spots[0].x === (null === hU || void 0 === hU ? void 0 : hU.x) && UU.spots[0].z === hU.z));
+ ... (4 more added lines; see GitHub link above)
```

#### 1348. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21678-L21679` → after: `L23238-L23239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23238-L23239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23238-L23239) · [Before (L21678-L21679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L21678-L21679)

```diff
-                               aD = `${DD.x},${DD.z}`,
-                               ID = null !== (kD = cD.get(aD)) && void 0 !== kD ? kD : {
+                               aU = `${UU.x},${UU.z}`,
+                               DU = null !== (XU = EU.get(aU)) && void 0 !== XU ? XU : {
```

#### 1349. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21685` → after: `L23245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23245) · [Before (L21685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L21685)

```diff
-                                 y: null !== (TD = DD.y) && void 0 !== TD ? TD : 0,
+                                 y: null !== (dU = UU.y) && void 0 !== dU ? dU : 0,
```

#### 1350. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21689` → after: `L23249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23249) · [Before (L21689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L21689)

```diff
-                             if (ID.count += ED, ID.sumX += (null !== (vD = DD.centreX) && void 0 !== vD ? vD : DD.x + mD) * ED, ID.sumZ += (null !== (nD = DD.centreZ) && void 0 !== nD ? nD : DD.z + mD) * ED, ED > ID.yCount) ID.y = null !== (sD = DD.y) && void 0 !== sD ? sD : 0, I … [truncated]
+                             if (DU.count += pU, DU.sumX += (null !== (HU = UU.centreX) && void 0 !== HU ? HU : UU.x + cU) * pU, DU.sumZ += (null !== (sU = UU.centreZ) && void 0 !== sU ? sU : UU.z + cU) * pU, pU > DU.yCount) DU.y = null !== (hU = UU.y) && void 0 !== hU ? hU : 0, D … [truncated]
```

#### 1351. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21708` → after: `L23268-L23443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23268-L23443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23268-L23443) · [Before (L21708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L21708)

```diff
-                         const SD = DD => Math.round(10 * DD.reduce(((DD, ED) => DD + ED.share), 0)) / 10;
+                         const nU = UU => Math.round(10 * UU.reduce(((UU, pU) => UU + pU.share), 0)) / 10;
+                         return {
+                           event: UU,
+                           squares: DU,
+                           share: nU(DU),
+                           cluster: vU,
+                           clusterShare: nU(vU)
+                         }
+                       }
+ 
+                       function Sj(UU, pU, aU) {
+                         return aU.squares.some((aU => aT(UU, pU, aU)))
+                       }
+ 
+                       function ij(UU, pU) {
+                         const {
+ ... (160 more added lines; see GitHub link above)
```

#### 1352. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21710-L21714` → after: `L23445-L23447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23445-L23447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23445-L23447) · [Before (L21710-L21714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L21710-L21714)

```diff
-                           event: DD,
-                           squares: ID,
-                           share: SD(ID),
-                           cluster: uD,
-                           clusterShare: SD(uD)
+                           markdown: HU ? sU.join("\n") : UU,
+                           repairs: EU,
+                           notes: cU
```

#### 1353. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21752-L21757` → after: `L23451-L23498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23451-L23498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23451-L23498) · [Before (L21752-L21757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L21752-L21757)

```diff
-                     function HJ(DD, ED) {
-                       const aD = new Map;
-                       for (const cD of DD.replace(/`[^`\n]*`|\[\[[^\]\n]*\]\]/g, " ").split(/[^A-Za-z\d]+/)) {
-                         const DD = AJ(cD);
-                         if (null !== DD)
-                           for (const cD of ED) null !== cD.event && cD.words.includes(DD) && aD.set(`${cD.category}\n${PJ(cD.event)}`, DD)
+                       function oj(UU, pU, aU, EU) {
+                         const cU = [...UU.matchAll(/`[^`\n]*`/g)].map((UU => [UU.index, UU.index + UU[0].length])),
+                           XU = UU => cU.some((pU => {
+                             let [aU, EU] = pU;
+                             return UU >= aU && UU < EU
+                           })),
+                           dU = UU.replace(/`[^`\n]*`/g, (UU => " ".repeat(UU.length))),
+                           HU = [...dU.matchAll(/"[^"\n]*"|\u201c[^\u201d\n]*\u201d/g)].map((UU => [UU.index, UU.index + UU[0].length])),
+                           sU = DT(UU).flatMap((UU => {
+                             let {
+                               sentence: cU,
+                               start: dU
+                             } = UU;
+                             const sU = pT(cU).filter((UU => !XU(dU + UU.start))),
+                               hU = {
+                                 isYoung: aU,
+ ... (32 more added lines; see GitHub link above)
```

#### 1354. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21782-L21934` → after: `L23501-L23514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23501-L23514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23501-L23514) · [Before (L21782-L21934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L21782-L21934)

```diff
-                     function BJ(DD, ED) {
-                       let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-                       const cD = [],
-                         mD = [],
-                         kD = new Set;
-                       let TD = !1,
-                         vD = !1;
-                       const nD = DD.split("\n").map((DD => {
-                         if (un.test(DD)) return TD = !TD, DD;
-                         if (TD || /^\s*#/.test(DD)) return DD;
-                         const nD = (sD = DD, MJ.reduce(((DD, ED) => {
-                           let [aD, cD] = ED;
-                           return DD.replace(aD, cD)
-                         }), sD));
-                         var sD;
-                         const ID = 0 === ED.length ? nD : function(DD, ED, aD, cD) {
- ... (137 more removed lines; see GitHub link above)
+                       function gj(UU, pU) {
+                         const aU = [...UU.matchAll(new RegExp(String.raw`\b${lj}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "gi"))].flatMap((UU => {
+                             const aU = Lj(UU[1], pU);
+                             return null === aU ? [] : [aU]
+                           })),
+                           EU = new Set(aU.map((UU => UU.event))),
+                           cU = aU[0];
+                         if (void 0 === cU || 1 !== EU.size || cU.share < Wj || cU.clusterShare < fj) return null;
+                         const XU = cU.cluster[0];
+                         return {
+                           position: [String(Math.round(XU.centreX)), String(XU.y), String(Math.round(XU.centreZ))],
+                           place: cU,
+                           isAtEvent: (UU, pU) => Sj(UU, pU, cU)
+                         }
```

#### 1355. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21938-L21939` → after: `L23517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23517) · [Before (L21938-L21939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L21938-L21939)

```diff
-                     function JJ(DD) {
-                       const ED = function(DD) {
+                       function mj(UU) {
```

#### 1356. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L21956-L22003` → after: `L23534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23534) · [Before (L21956-L22003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L21956-L22003)

```diff
-                       }(DD);
-                       if (null === ED || 0 === ED.length) return null;
-                       let aD = 0;
-                       const cD = DD => {
-                           const cD = ED[aD];
-                           return void 0 !== cD && "operator" === cD.kind && cD.text === DD
-                         },
-                         mD = () => {
-                           const DD = ED[aD];
-                           if (void 0 === DD) return null;
-                           if ("number" === DD.kind) return aD++, DD.value;
-                           if ("-" === DD.text || "+" === DD.text) {
-                             aD++;
-                             const ED = mD();
-                             return null === ED ? null : "-" === DD.text ? -ED : ED
-                           }
- ... (32 more removed lines; see GitHub link above)
+                       }
```

#### 1357. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22005-L22019` → after: `L23536-L23584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23536-L23584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23536-L23584) · [Before (L22005-L22019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22005-L22019)

```diff
-                     function RJ(DD) {
-                       return /\d\s*[-+*/]|[()]/.test(DD)
-                     }
-                     const XJ = `\\b(${ys})\\b`,
-                       oJ = "`([^`\\n]+)`",
-                       LJ = new RegExp(`${XJ}${`((?:(?!\\b(?:${ys})\\b|\\.\\s|[!?;\\n]).){0,80}?)`}(?:\\bfrom\\s+${oJ}\\s+to\\s+|${oJ}\\s*(?:\u2192|->)\\s*)${oJ}`, "gi"),
-                       xJ = new RegExp(`${XJ}[*_]*\\s+${oJ}\\s+to\\s+${oJ}`, "gi"),
-                       iJ = /^`?\s*(%|[a-z]+)/i,
-                       zJ = /^[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*$/;
- 
-                     function fJ(DD) {
-                       var ED;
-                       const aD = null === (ED = iJ.exec(DD)) || void 0 === ED ? void 0 : ED[1];
-                       return void 0 !== aD && Ps(aD)
-                     }
+                       function wj(UU) {
+                         const pU = mj(UU);
+                         if (null === pU || 0 === pU.length) return null;
+                         let aU = 0;
+                         const EU = UU => {
+                             const EU = pU[aU];
+                             return void 0 !== EU && "operator" === EU.kind && EU.text === UU
+                           },
+                           cU = () => {
+                             const UU = pU[aU];
+                             if (void 0 === UU) return null;
+                             if ("number" === UU.kind) return aU++, UU.value;
+                             if ("-" === UU.text || "+" === UU.text) {
+                               aU++;
+                               const pU = cU();
+                               return null === pU ? null : "-" === UU.text ? -pU : pU
+ ... (33 more added lines; see GitHub link above)
```

#### 1358. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22021-L22034` → after: `L23586-L23587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23586-L23587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23586-L23587) · [Before (L22021-L22034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22021-L22034)

```diff
-                     function lJ(DD, ED, aD) {
-                       let cD = 0;
-                       const mD = DD.replace(ED, (function() {
-                         for (var ED, mD = arguments.length, kD = new Array(mD), TD = 0; TD < mD; TD++) kD[TD] = arguments[TD];
-                         const vD = kD[0],
-                           nD = kD[kD.length - 2],
-                           sD = kD.slice(0, -2);
-                         if ((null !== (ED = DD.slice(0, nD).match(/`/g)) && void 0 !== ED ? ED : []).length % 2 === 1) return vD;
-                         const ID = aD(sD, DD.slice(nD + vD.length));
-                         return null === ID || ID === vD ? vD : (cD++, ID)
-                       }));
-                       return {
-                         line: mD,
-                         turned: cD
+                       function Oj(UU) {
+                         return /\d\s*[-+*/]|[()]/.test(UU)
```

#### 1359. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22036` → after: `L23589-L23594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23589-L23594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23589-L23594) · [Before (L22036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22036)

```diff
-                     }
+                       const Ue = `\\b(${Xv})\\b`,
+                         pe = "`([^`\\n]+)`",
+                         ae = new RegExp(`${Ue}${`((?:(?!\\b(?:${Xv})\\b|\\.\\s|[!?;\\n]).){0,80}?)`}(?:\\bfrom\\s+${pe}\\s+to\\s+|${pe}\\s*(?:\u2192|->)\\s*)${pe}`, "gi"),
+                         Ee = new RegExp(`${Ue}[*_]*\\s+${pe}\\s+to\\s+${pe}`, "gi"),
+                         ce = /^`?\s*(%|[a-z]+)/i,
+                         Xe = /^[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*$/;
```

#### 1360. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22038-L22042` → after: `L23596-L23600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23596-L23600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23596-L23600) · [Before (L22038-L22042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22038-L22042)

```diff
-                     function hJ(DD, ED, aD, cD) {
-                       if (Math.abs(cD - aD) <= 1e-9 * Math.abs(aD)) return null;
-                       const mD = Gs(ED, cD > aD);
-                       return null === mD || mD === ED ? null : mD + DD.slice(ED.length)
-                     }
+                       function de(UU) {
+                         var pU;
+                         const aU = null === (pU = ce.exec(UU)) || void 0 === pU ? void 0 : pU[1];
+                         return void 0 !== aU && bv(aU)
+                       }
```

#### 1361. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22044-L22049` → after: `L23602-L23625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23602-L23625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23602-L23625) · [Before (L22044-L22049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22044-L22049)

```diff
-                     function YJ(DD, ED) {
-                       if (!DD.includes("`")) return {
-                         markdown: DD,
-                         turned: 0
-                       };
-                       const aD = function(DD) {
+                       function He(UU, pU, aU) {
+                         let EU = 0;
+                         const cU = UU.replace(pU, (function() {
+                           for (var pU, cU = arguments.length, XU = new Array(cU), dU = 0; dU < cU; dU++) XU[dU] = arguments[dU];
+                           const HU = XU[0],
+                             sU = XU[XU.length - 2],
+                             hU = XU.slice(0, -2);
+                           if ((null !== (pU = UU.slice(0, sU).match(/`/g)) && void 0 !== pU ? pU : []).length % 2 === 1) return HU;
+                           const DU = aU(hU, UU.slice(sU + HU.length));
+                           return null === DU || DU === HU ? HU : (EU++, DU)
+                         }));
+                         return {
+                           line: cU,
+                           turned: EU
+                         }
+                       }
+ ... (8 more added lines; see GitHub link above)
```

#### 1362. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22051` → after: `L23627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23627) · [Before (L22051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22051)

```diff
-                         for (const cD of null !== (aD = null === DD || void 0 === DD ? void 0 : DD.constants) && void 0 !== aD ? aD : []) {
+                         for (const EU of null !== (aU = null === UU || void 0 === UU ? void 0 : UU.constants) && void 0 !== aU ? aU : []) {
```

#### 1363. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22092-L22094` → after: `L23635-L23672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23635-L23672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23635-L23672) · [Before (L22092-L22094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22092-L22094)

```diff
-                     function OJ(DD) {
-                       return !pJ.test(DD) && !/["\u201c\u201d\u2026]/.test(DD) && !ZJ.test(DD)
-                     }
+                       function De(UU, pU) {
+                         if (!UU.includes("`")) return {
+                           markdown: UU,
+                           turned: 0
+                         };
+                         const aU = he(pU);
+                         let EU = !1,
+                           cU = 0;
+                         const XU = UU.split("\n").map((UU => {
+                           if (/^\s*(```|~~~)/.test(UU)) return EU = !EU, UU;
+                           if (EU || !UU.includes("`")) return UU;
+                           const pU = He(UU, ae, ((UU, pU) => {
+                               const [aU, EU, cU, XU, dU, HU] = UU, sU = null !== XU && void 0 !== XU ? XU : dU;
+                               if (Dv.test(cU) || void 0 !== dU && vv.test(cU.replace(/`$/, ""))) return null;
+                               if (!Oj(sU) && !Oj(HU) || de(pU)) return null;
+                               const hU = wj(sU),
+ ... (22 more added lines; see GitHub link above)
```

#### 1364. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22096-L22100` → after: `L23674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23674) · [Before (L22096-L22100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22096-L22100)

```diff
-                     function dJ(DD) {
-                       const ED = function(DD) {
-                         var ED;
-                         return OJ(DD) && (null !== (ED = DD.match(/\p{L}/gu)) && void 0 !== ED ? ED : []).length >= 4
-                       }(DD) ? function(DD) {
+                       function Me(UU) {
```

#### 1365. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22105` → after: `L23679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23679) · [Before (L22105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22105)

```diff
-                           return DD.length < gJ ? null : `${DD.replace(/\.+$/,"")}\u2026`
+                           return UU.length < ne ? null : `${UU.replace(/\.+$/,"")}\u2026`
```

#### 1366. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22110-L22114` → after: `L23684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23684) · [Before (L22110-L22114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22110-L22114)

```diff
-                         return `${(mD>UJ/2?cD.slice(0,mD):cD).replace(/[\s,.;:!?-]+$/,"")}\u2026`
-                       }(DD) : null;
-                       return null === ED ? null : {
-                         words: `"${ED}"`,
-                         known: [DD.slice(0, gJ).toLowerCase()]
+                         return `${(cU>ve/2?EU.slice(0,cU):EU).replace(/[\s,.;:!?-]+$/,"")}\u2026`
```

#### 1367. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22116` → after: `L23686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23686) · [Before (L22116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22116)

```diff
-                     }
+                       const Ke = /:\/\/|\bwww\.|discord|\.gg\b|\w\.(?:com|net|org|io|gg|xyz|me|co|tv|ly|link|site|app|dev|uk)\b/i;
```

#### 1368. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22118-L22125` → after: `L23688-L23690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23688-L23690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23688-L23690) · [Before (L22118-L22125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22118-L22125)

```diff
-                     function DR(DD, ED) {
-                       return [...new Set(DD.filter(ED).map((DD => {
-                         let {
-                           text: ED
-                         } = DD;
-                         return ED.trim()
-                       })))]
-                     }
+                       function Ve(UU) {
+                         return Ke.test(UU)
+                       }
```

#### 1369. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22127-L22136` → after: `L23692-L23739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23692-L23739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23692-L23739) · [Before (L22127-L22136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22127-L22136)

```diff
-                     function ER(DD) {
-                       var ED;
-                       const aD = function(DD) {
-                           var ED;
-                           return null !== (ED = DD.messages) && void 0 !== ED ? ED : DD.playerText.map((DD => ({
-                             text: DD,
-                             where: ""
-                           })))
-                         }(DD),
-                         cD = DR(aD, (DD => {
+                       function be(UU) {
+                         return !Ae.test(UU) && !/["\u201c\u201d\u2026]/.test(UU) && !Ke.test(UU)
+                       }
+ 
+                       function Ce(UU) {
+                         var pU;
+                         return be(UU) && (null !== (pU = UU.match(/\p{L}/gu)) && void 0 !== pU ? pU : []).length >= 4
+                       }
+ 
+                       function re(UU) {
+                         const pU = Ce(UU) ? Me(UU) : null;
+                         return null === pU ? null : {
+                           words: `"${pU}"`,
+                           known: [UU.slice(0, ne).toLowerCase()]
+                         }
+                       }
+ ... (32 more added lines; see GitHub link above)
```

#### 1370. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22142-L22153` → after: `L23745-L23755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23745-L23755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23745-L23755) · [Before (L22142-L22153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22142-L22153)

```diff
-                       if (cD.length > 0) {
-                         const DD = 1 === cD.length ? cD[0] : function(DD) {
-                           const [ED, ...aD] = DD;
-                           let cD = ED.length;
-                           for (const mD of aD) {
-                             let DD = 0;
-                             for (; DD < cD && DD < mD.length && mD[DD].toLowerCase() === ED[DD].toLowerCase();) DD++;
-                             cD = DD
-                           }
-                           return (DD.every((DD => DD.length === cD || !/\w/.test(DD[cD]))) ? ED.slice(0, cD) : ED.slice(0, Math.max(0, ED.slice(0, cD).lastIndexOf(" ")))).trim()
-                         }(cD);
-                         return DD.length >= gJ ? dJ(DD) : null
+                         if (aU.length > 0) {
+                           const UU = 1 === aU.length ? aU[0] : Te(aU);
+                           return UU.length >= ne ? re(UU) : null
+                         }
+                         const EU = We(null !== (pU = UU.messages) && void 0 !== pU ? pU : [], (UU => {
+                           let {
+                             where: pU
+                           } = UU;
+                           return "onPlayerJoin" === (0, Qn.i)(pU)
+                         }));
+                         return 1 === EU.length ? re(EU[0]) : null
```

#### 1371. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22164-L22175` → after: `L23758-L23769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23758-L23769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23758-L23769) · [Before (L22164-L22175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22164-L22175)

```diff
-                     function aR(DD) {
-                       var ED;
-                       const aD = DR(null !== (ED = DD.messages) && void 0 !== ED ? ED : [], (DD => {
-                         let {
-                           text: ED,
-                           where: aD
-                         } = DD;
-                         return "onPlayerJoin" !== (0, xu.h)(aD) && /\b(?:you win|won(?!['\u2019]t)|wins|winner|victory|you finished|beat|escaped|survived)\b/i.test(ED)
-                       }));
-                       return 1 === aD.length ? dJ(aD[0]) : null
-                     }
-                     const cR = /^(?:onMobKilledPlayer|onPlayerKilled|onPlayerDied|onRespawnRequest|onAttemptKillPlayer)$/;
+                       function le(UU) {
+                         var pU;
+                         const aU = We(null !== (pU = UU.messages) && void 0 !== pU ? pU : [], (UU => {
+                           let {
+                             text: pU,
+                             where: aU
+                           } = UU;
+                           return "onPlayerJoin" !== (0, Qn.i)(aU) && /\b(?:you win|won(?!['\u2019]t)|wins|winner|victory|you finished|beat|escaped|survived)\b/i.test(pU)
+                         }));
+                         return 1 === aU.length ? re(aU[0]) : null
+                       }
+                       const Re = /^(?:onMobKilledPlayer|onPlayerKilled|onPlayerDied|onRespawnRequest|onAttemptKillPlayer)$/;
```

#### 1372. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22177-L22187` → after: `L23771-L23781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23771-L23781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23771-L23781) · [Before (L22177-L22187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22177-L22187)

```diff
-                     function mR(DD) {
-                       var ED;
-                       const aD = DR(null !== (ED = DD.messages) && void 0 !== ED ? ED : [], (DD => {
-                         let {
-                           text: ED,
-                           where: aD
-                         } = DD;
-                         return cR.test((0, xu.h)(aD)) || /\b(?:got you|you died|eliminated)\b/i.test(ED)
-                       }));
-                       return 1 === aD.length ? dJ(aD[0]) : null
-                     }
+                       function Fe(UU) {
+                         var pU;
+                         const aU = We(null !== (pU = UU.messages) && void 0 !== pU ? pU : [], (UU => {
+                           let {
+                             text: pU,
+                             where: aU
+                           } = UU;
+                           return Re.test((0, Qn.i)(aU)) || /\b(?:got you|you died|eliminated)\b/i.test(pU)
+                         }));
+                         return 1 === aU.length ? re(aU[0]) : null
+                       }
```

#### 1373. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22189-L22190` → after: `L23783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23783) · [Before (L22189-L22190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22189-L22190)

```diff
-                     function kR(DD, ED) {
-                       const aD = function(DD) {
+                       function Pe(UU) {
```

#### 1374. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22192` → after: `L23785-L23786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23785-L23786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23785-L23786) · [Before (L22192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22192)

```diff
-                         return void 0 === ED ? [] : [...ED.slice(28).replace(/\.$/, "").matchAll(/\s*([^,()]+?)\s*(?:\(([^()]*)\))?\s*(?:,|$)/g)].flatMap((DD => {
+                         if (void 0 === pU) return [];
+                         return [...pU.slice(28).replace(/\.$/, "").matchAll(/\s*([^,()]+?)\s*(?:\(([^()]*)\))?\s*(?:,|$)/g)].flatMap((UU => {
```

#### 1375. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22196` → after: `L23790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23790) · [Before (L22196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22196)

```diff
-                             values: (null !== (ED = DD[2]) && void 0 !== ED ? ED : "").split(/,\s*/).filter((DD => "" !== DD.trim()))
+                             values: (null !== (pU = UU[2]) && void 0 !== pU ? pU : "").split(/,\s*/).filter((UU => "" !== UU.trim()))
```

#### 1376. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22199-L22202` → after: `L23793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23793) · [Before (L22199-L22202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22199-L22202)

```diff
-                       }(ED);
-                       return aD.length > 0 ? aD : DD.events
-                     }
-                     const TR = /(?:^|[\s_:-])(?:shop|buy|bought|purchases?)(?=$|[\s_:-])|purchase/i;
+                       }
```

#### 1377. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22204-L22206` → after: `L23795-L23830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23795-L23830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23795-L23830) · [Before (L22204-L22206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22204-L22206)

```diff
-                     function vR(DD, ED) {
-                       const aD = kR(DD, ED).filter((DD => {
-                           let {
+                       function Ie(UU, pU) {
+                         const aU = Pe(pU);
+                         return aU.length > 0 ? aU : UU.events
+                       }
+ 
+                       function Ze(UU) {
+                         const pU = UU.filter((UU => !/^[\d\s.,]+$/.test(UU) && be(UU)));
+                         let aU = [];
+                         for (const EU of pU) {
+                           if ([...aU, EU].join(", ").length > ve) break;
+                           aU = [...aU, EU]
+                         }
+                         return 0 === aU.length ? null : aU.length < UU.length ? `${aU.join(", ")}, \u2026` : aU.join(", ")
+                       }
+                       const xe = /(?:^|[\s_:-])(?:shop|buy|bought|purchases?)(?=$|[\s_:-])|purchase/i;
+ 
+ ... (20 more added lines; see GitHub link above)
```

#### 1378. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22219-L22223` → after: `L23834-L23850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23834-L23850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23834-L23850) · [Before (L22219-L22223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22219-L22223)

```diff
-                           return 0 === aD.length ? null : aD.length < DD.length ? `${aD.join(", ")}, \u2026` : aD.join(", ")
-                         }(aD[0].values) : null;
-                       return null === cD ? null : {
-                         words: `(${cD})`,
-                         known: aD[0].values.filter((DD => "\u2026" !== DD))
+                           of Ie(UU, pU))
+                           if (/boss/i.test(cU) && XU.length > 0) {
+                             if (!Be.test(cU) || XU.length > 1 || "\u2026" === XU[0] || ue.test(XU[0].trim())) return null;
+                             aU.add(XU[0].toLowerCase())
+                           } for (const {
+                             name: cU,
+                             value: XU
+                           }
+                           of UU.constants) {
+                           const UU = /^"([^"]{2,20})"$/.exec(XU);
+                           null !== UU && /(?:^|\.)BOSS_?(?:NAME|TYPE|MOB)$/i.test(cU) && aU.add(UU[1].toLowerCase())
+                         }
+                         const [EU] = [...aU];
+                         return 1 === aU.size && /^[a-z][a-z' -]{1,19}$/.test(EU) && "boss" !== EU ? {
+                           words: `${EU.replace(/(^|\s)([a-z])/g,((UU,pU,aU)=>pU+aU.toUpperCase()))}${/\bboss$/.test(EU)?"":" boss"}`,
+                           known: [EU]
+ ... (1 more added lines; see GitHub link above)
```

#### 1379. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22229-L22239` → after: `L23853-L23883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23853-L23883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23853-L23883) · [Before (L22229-L22239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22229-L22239)

```diff
-                     function IR(DD, ED) {
-                       const aD = new Set;
-                       for (const {
-                           eventType: mD,
-                           values: kD
-                         }
-                         of kR(DD, ED))
-                         if (/boss/i.test(mD) && kD.length > 0) {
-                           if (!nR.test(mD) || kD.length > 1 || "\u2026" === kD[0] || sR.test(kD[0].trim())) return null;
-                           aD.add(kD[0].toLowerCase())
-                         } for (const {
+                       function Ne(UU) {
+                         return UU.replace(/([a-z\d])([A-Z])/g, "$1_$2").toUpperCase()
+                       }
+                       const Le = "(?:_?(?:MS|MILLIS|SECONDS|SECS|MINUTES|MINS))",
+                         Ge = new RegExp(`(?:^|[._])(?:(?:ROUND|MATCH|GAME)_?(?:TIME|LENGTH|DURATION)${Le}?|(?:ROUND|MATCH|GAME)${Le}|TIME_?LIMIT${Le}?)$`),
+                         Se = /START|DELAY|COUNTDOWN|RESET|BREAK|VOTE|RESPAWN|END|WAIT|LOBBY|INTERVAL|BUDGET|LEFT|WARN|TICK|(?:^|[._])(?:PRE|POST)(?:_|$)/;
+ 
+                       function ie(UU, pU) {
+                         if (!/^[\d\s*().]+$/.test(pU)) return null;
+                         const aU = pU.replace(/[()\s]/g, "").split("*").map(Number);
+                         if (aU.some((UU => !Number.isFinite(UU)))) return null;
+                         const EU = aU.reduce(((UU, pU) => UU * pU), 1),
+                           cU = Ne(UU),
+                           XU = /MS\b|MILLI/.test(cU) || /\*\s*1000\b/.test(pU) ? EU / 1e3 : /SEC/.test(cU) ? EU : /MIN/.test(cU) ? 60 * EU : null;
+                         if (null === XU || XU <= 0) return null;
+                         if (XU < 60) return `${XU} second${1===XU?"":"s"}`;
+ ... (15 more added lines; see GitHub link above)
```

#### 1380. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22274-L22291` → after: `L23894-L23906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23894-L23906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23894-L23906) · [Before (L22274-L22291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22274-L22291)

```diff
-                     function jR(DD) {
-                       const ED = RI(DD),
-                         aD = DD.constants.filter((DD => {
-                           let {
-                             name: aD
-                           } = DD;
-                           const cD = uR(aD);
-                           return SR.test(cD) && !CR.test(cD.replace(SR, "")) && !ED.has(aD)
-                         }));
-                       if (1 !== aD.length || /`/.test(aD[0].value)) return null;
-                       const {
-                         name: cD,
-                         value: mD
-                       } = aD[0];
-                       return {
-                         words: `\`${cD} = ${mD}\``,
- ... (2 more removed lines; see GitHub link above)
+                       function ee(UU, pU) {
+                         if (null === UU || void 0 === UU) return {};
+                         const aU = [
+                             ["welcome", qe(UU)],
+                             ["shop", ze(UU, pU)],
+                             ["boss", Ye(UU, pU)],
+                             ["roundTime", je(UU)],
+                             ["winMessage", le(UU)],
+                             ["deathMessage", Fe(UU)]
+                           ],
+                           EU = {};
+                         for (const [cU, XU] of aU) null !== XU && (EU[cU] = XU);
+                         return EU
```

#### 1381. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22293-L22310` → after: `L23908-L23924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23908-L23924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23908-L23924) · [Before (L22293-L22310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22293-L22310)

```diff
-                     }
-                     const VR = /^(?:$|[\s*_]*[.,;:!?)\]]|\s+(?:is|isn't|was|has|in|on|at|to|for|before|after|between|during|and|or|so|with|by|from|first|more|less|sooner|faster|earlier|now|too|quickly|easily|right|once|when|if|while|until|again|instead|then)\b|\s+\[\[)/i,
-                       eR = {
-                         welcome: /\b([Tt]he|[Yy]our)\s+((?:(?:current|existing|old|first)\s+)?(?:welcome|join|joining|intro|opening)\s+(?:message|text|line))\b(?![\s*_]*[("\u201c'`])/,
-                         shop: /\b([Tt]he|[Yy]our)\s+(shop(?:\s+items?)?)\b(?!['\u2019]s|-)(?![\s*_]*[("\u201c'`])/,
-                         boss: /\b([Tt]he|[Yy]our)\s+((?:final\s+|big\s+|last\s+)?)boss\b(?!['\u2019]s|es)(?![\s*_]*[("\u201c'`])/,
-                         roundTime: /\b([Tt]he|[Yy]our)\s+((?:round|match|game)\s+(?:time\s+limit|timer|length|duration|time)|time\s+limit|timer)\b(?!\s+(?:callback|code|function|hits|reaches|runs|constant)\b)(?![\s*_]*[("\u201c'`])/,
-                         winMessage: /\b([Tt]he|[Yy]our)\s+((?:round\s+)?(?:win|winning|winner|victory|finish|escape)\s+(?:message|text))\b(?![\s*_]*[("\u201c'`])/,
-                         deathMessage: /\b([Tt]he|[Yy]our)\s+(death\s+(?:message|text))\b(?![\s*_]*[("\u201c'`])/
-                       },
-                       bR = {
-                         welcome: /\b(?:a|an|new|second|another)\s+(?:[\w-]+\s+){0,2}?(?:welcome|join|joining|intro)\s+(?:message|text)\b/i,
-                         shop: /\b(?:add|build|make|create|open|place)\s+(?:a|an)\s+(?:new\s+)?shop\b(?!\s+items?)/i,
-                         boss: /\b(?:add|new|second|another)\s+(?:a\s+)?(?:[\w-]+\s+)?boss\b/i,
-                         roundTime: /\b(?:add|new)\s+(?:a\s+)?(?:[\w-]+\s+)?(?:timer|time limit)\b/i,
-                         winMessage: /\b(?:a|an|new|second|another)\s+(?:[\w-]+\s+){0,2}?(?:win|winning|victory|finish|escape)\s+(?:message|text)\b/i,
- ... (2 more removed lines; see GitHub link above)
+                       const Qe = /^(?:$|[\s*_]*[.,;:!?)\]]|\s+(?:is|isn't|was|has|in|on|at|to|for|before|after|between|during|and|or|so|with|by|from|first|more|less|sooner|faster|earlier|now|too|quickly|easily|right|once|when|if|while|until|again|instead|then)\b|\s+\[\[)/i,
+                         te = {
+                           welcome: /\b([Tt]he|[Yy]our)\s+((?:(?:current|existing|old|first)\s+)?(?:welcome|join|joining|intro|opening)\s+(?:message|text|line))\b(?![\s*_]*[("\u201c'`])/,
+                           shop: /\b([Tt]he|[Yy]our)\s+(shop(?:\s+items?)?)\b(?!['\u2019]s|-)(?![\s*_]*[("\u201c'`])/,
+                           boss: /\b([Tt]he|[Yy]our)\s+((?:final\s+|big\s+|last\s+)?)boss\b(?!['\u2019]s|es)(?![\s*_]*[("\u201c'`])/,
+                           roundTime: /\b([Tt]he|[Yy]our)\s+((?:round|match|game)\s+(?:time\s+limit|timer|length|duration|time)|time\s+limit|timer)\b(?!\s+(?:callback|code|function|hits|reaches|runs|constant)\b)(?![\s*_]*[("\u201c'`])/,
+                           winMessage: /\b([Tt]he|[Yy]our)\s+((?:round\s+)?(?:win|winning|winner|victory|finish|escape)\s+(?:message|text))\b(?![\s*_]*[("\u201c'`])/,
+                           deathMessage: /\b([Tt]he|[Yy]our)\s+(death\s+(?:message|text))\b(?![\s*_]*[("\u201c'`])/
+                         },
+                         Je = {
+                           welcome: /\b(?:a|an|new|second|another)\s+(?:[\w-]+\s+){0,2}?(?:welcome|join|joining|intro)\s+(?:message|text)\b/i,
+                           shop: /\b(?:add|build|make|create|open|place)\s+(?:a|an)\s+(?:new\s+)?shop\b(?!\s+items?)/i,
+                           boss: /\b(?:add|new|second|another)\s+(?:a\s+)?(?:[\w-]+\s+)?boss\b/i,
+                           roundTime: /\b(?:add|new)\s+(?:a\s+)?(?:[\w-]+\s+)?(?:timer|time limit)\b/i,
+                           winMessage: /\b(?:a|an|new|second|another)\s+(?:[\w-]+\s+){0,2}?(?:win|winning|victory|finish|escape)\s+(?:message|text)\b/i,
+                           deathMessage: /\b(?:a|an|new|second|another)\s+(?:[\w-]+\s+){0,2}?death\s+(?:message|text)\b/i
+ ... (1 more added lines; see GitHub link above)
```

#### 1382. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22312-L22314` → after: `L23926-L23928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23926-L23928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23926-L23928) · [Before (L22312-L22314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22312-L22314)

```diff
-                     function WR(DD) {
-                       return [...DD.matchAll(/`[^`]*`|"[^"\n]*"|\u201c[^\u201d\n]*\u201d|\[\[[^\]\n]*\]\]|\[[^\]\n]*\]\([^)\n]*\)/g)].map((DD => [DD.index, DD.index + DD[0].length]))
-                     }
+                       function ye(UU) {
+                         return [...UU.matchAll(/`[^`]*`|"[^"\n]*"|\u201c[^\u201d\n]*\u201d|\[\[[^\]\n]*\]\]|\[[^\]\n]*\]\([^)\n]*\)/g)].map((UU => [UU.index, UU.index + UU[0].length]))
+                       }
```

#### 1383. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22316-L22345` → after: `L23930-L23959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23930-L23959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23930-L23959) · [Before (L22316-L22345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22316-L22345)

```diff
-                     function wR(DD, ED, aD) {
-                       const cD = WR(DD);
-                       for (const kD of DD.matchAll(new RegExp(eR[ED].source, "g"))) {
-                         const TD = kD.index,
-                           vD = TD + kD[0].length;
-                         if (cD.some((DD => {
-                             let [ED, aD] = DD;
-                             return TD < aD && vD > ED
-                           }))) continue;
-                         const nD = kD[1],
-                           sD = kD[2],
-                           ID = DD.slice(vD);
-                         if (/^[^.!?\n]{0,40}?\bfrom\s+[`"\u201c]/.test(ID)) return "named";
-                         const uD = /^[A-Z]/.test(nD);
-                         let yD;
-                         if ("shop" === ED) {
- ... (14 more removed lines; see GitHub link above)
+                       function ke(UU, pU, aU) {
+                         const EU = ye(UU);
+                         for (const XU of UU.matchAll(new RegExp(te[pU].source, "g"))) {
+                           const dU = XU.index,
+                             HU = dU + XU[0].length;
+                           if (EU.some((UU => {
+                               let [pU, aU] = UU;
+                               return dU < aU && HU > pU
+                             }))) continue;
+                           const sU = XU[1],
+                             hU = XU[2],
+                             DU = UU.slice(HU);
+                           if (/^[^.!?\n]{0,40}?\bfrom\s+[`"\u201c]/.test(DU)) return "named";
+                           const vU = /^[A-Z]/.test(sU);
+                           let AU;
+                           if ("shop" === pU) {
+ ... (14 more added lines; see GitHub link above)
```

#### 1384. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22347-L22349` → after: `L23961-L23989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23961-L23989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23961-L23989) · [Before (L22347-L22349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22347-L22349)

```diff
-                     function MR(DD, ED) {
-                       return vn(DD, (DD => {
-                         const {
+                       function oe(UU, pU) {
+                         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+                         const EU = UU.join("\n").toLowerCase(),
+                           cU = Object.keys(pU).filter((aU => !UU.some((UU => Je[aU].test(UU))) && !pU[aU].known.some((UU => EU.includes(UU.toLowerCase())))));
+                         if (0 === cU.length) return {
+                           texts: [...UU],
+                           quotes: []
+                         };
+                         const XU = new Set,
+                           dU = [],
+                           HU = UU.map(((UU, EU) => {
+                             if (EU < aU) return UU;
+                             let HU = !1;
+                             return UU.split("\n").map((UU => {
+                               if (/^\s*(?:```|~~~)/.test(UU)) return HU = !HU, UU;
+                               if (HU || /^\s*#/.test(UU) || /^\s*(?:[-*+]\s+)?(?:\*\*)?Where\b/i.test(UU)) return UU;
+ ... (13 more added lines; see GitHub link above)
```

#### 1385. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22352-L22380` → after: `L23992-L23997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23992-L23997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L23992-L23997) · [Before (L22352-L22380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22352-L22380)

```diff
-                         } = function(DD, ED) {
-                           let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-                           const cD = DD.join("\n").toLowerCase(),
-                             mD = Object.keys(ED).filter((aD => !DD.some((DD => bR[aD].test(DD))) && !ED[aD].known.some((DD => cD.includes(DD.toLowerCase())))));
-                           if (0 === mD.length) return {
-                             texts: [...DD],
-                             quotes: []
-                           };
-                           const kD = new Set,
-                             TD = [],
-                             vD = DD.map(((DD, cD) => {
-                               if (cD < aD) return DD;
-                               let vD = !1;
-                               return DD.split("\n").map((DD => {
-                                 if (/^\s*(?:```|~~~)/.test(DD)) return vD = !vD, DD;
-                                 if (vD || /^\s*#/.test(DD) || /^\s*(?:[-*+]\s+)?(?:\*\*)?Where\b/i.test(DD)) return DD;
- ... (13 more removed lines; see GitHub link above)
+                         }
+                       }
+ 
+                       function ge(UU, pU) {
+                         return Oh(UU, (UU => {
+                           const {
```

#### 1386. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22384-L22397` → after: `L24005-L24013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24005-L24013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24005-L24013) · [Before (L22384-L22397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22384-L22397)

```diff
-                         }(DD, ED, 1);
-                         return {
-                           texts: aD,
-                           isChanged: cD.length > 0
-                         }
-                       }))
-                     }
-                     const AR = {
-                         sendMessage: 1,
-                         sendFlyingMiddleMessage: 1
-                       },
-                       PR = 50,
-                       NR = /^((?:\*\*[^*\n]{1,40}\*\*|__[^_\n]{1,40}__)\s*:?\s*)/,
-                       GR = /^(In the code that runs when a player joins \(onPlayerJoin\):\s*)/i;
+                         }))
+                       }
+                       const me = {
+                           sendMessage: 1,
+                           sendFlyingMiddleMessage: 1
+                         },
+                         we = 50,
+                         Oe = /^((?:\*\*[^*\n]{1,40}\*\*|__[^_\n]{1,40}__)\s*:?\s*)/,
+                         UQ = /^(In the code that runs when a player joins \(onPlayerJoin\):\s*)/i;
```

#### 1387. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22399-L22401` → after: `L24015-L24018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24015-L24018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24015-L24018) · [Before (L22399-L22401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22399-L22401)

```diff
-                     function tR(DD) {
-                       return DD.toLowerCase().replace(/\s+/g, " ").trim()
-                     }
+                       function pQ(UU) {
+                         var pU, aU;
+                         return void 0 === UU ? null : null !== (pU = null === (aU = /\bapi\.(\w+)/.exec(UU)) || void 0 === aU ? void 0 : aU[1]) && void 0 !== pU ? pU : null
+                       }
```

#### 1388. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22403-L22411` → after: `L24020-L24022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24020-L24022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24020-L24022) · [Before (L22403-L22411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22403-L22411)

```diff
-                     function KR(DD, ED) {
-                       for (const aD of DD.matchAll(/(["'])((?:(?!\1)[^\\]|\\.)*)\1/g))
-                         if (aD[2].replace(/\\(.)/g, "$1") === ED) return {
-                           start: aD.index,
-                           end: aD.index + aD[0].length,
-                           quote: aD[1]
-                         };
-                       return null
-                     }
+                       function aQ(UU) {
+                         return UU.toLowerCase().replace(/\s+/g, " ").trim()
+                       }
```

#### 1389. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22413-L22415` → after: `L24024-L24032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24024-L24032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24024-L24032) · [Before (L22413-L22415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22413-L22415)

```diff
-                     function HR(DD) {
-                       return DD.length > PR ? `${(0,fk.n)(DD,PR-1).trimEnd()}\u2026` : DD
-                     }
+                       function EQ(UU, pU) {
+                         for (const aU of UU.matchAll(/(["'])((?:(?!\1)[^\\]|\\.)*)\1/g))
+                           if (aU[2].replace(/\\(.)/g, "$1") === pU) return {
+                             start: aU.index,
+                             end: aU.index + aU[0].length,
+                             quote: aU[1]
+                           };
+                         return null
+                       }
```

#### 1390. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22417-L22436` → after: `L24034-L24036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24034-L24036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24034-L24036) · [Before (L22417-L22436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22417-L22436)

```diff
-                     function QR(DD, ED) {
-                       var aD, cD, mD;
-                       const kD = null !== (aD = DD.messages) && void 0 !== aD ? aD : [],
-                         TD = kD.find((DD => "onPlayerJoin" === (0, xu.h)(DD.where))),
-                         vD = kD.filter((DD => void 0 !== DD.line && OJ(DD.text) && !DD.line.includes("`") && (/\bwelcome\b/i.test(DD.text) || DD === TD) && (null === ED || function(DD) {
-                           var ED, aD;
-                           return void 0 === DD ? null : null !== (ED = null === (aD = /\bapi\.(\w+)/.exec(DD)) || void 0 === aD ? void 0 : aD[1]) && void 0 !== ED ? ED : null
-                         }(DD.line) === ED) && null !== KR(DD.line, DD.text)));
-                       return null !== (cD = null !== (mD = vD.find((DD => /\bwelcome\b/i.test(DD.text)))) && void 0 !== mD ? mD : vD[0]) && void 0 !== cD ? cD : null
-                     }
-                     const rR = /\b(?:add|adds|adding|send|sends|sending|show|shows|showing|put|display|use|uses|using)\b[^.!?]*\b(?:message|text|welcome|line)\b/i,
-                       qR = /\b(?:change|replace|rewrite|update|edit|reword)\s+(?:the|your)\s+(?:\w+\s+)?(?:message|text)\b|\bto\s+(?:the|your)\s+(?:welcome|join)\s+(?:message|text)\b/i,
-                       BR = /\b(?:change|replace|update|rewrite|edit|reword)\s+(?:the|your)\s+(?:welcome|join(?:ing)?)\s+(?:message|text)\b/i;
- 
-                     function JR(DD, ED) {
-                       return ![...DD.matchAll(/\bon[A-Z]\w*/g)].some((DD => {
- ... (4 more removed lines; see GitHub link above)
+                       function cQ(UU) {
+                         return UU.length > we ? `${(0,kd.o)(UU,we-1).trimEnd()}\u2026` : UU
+                       }
```

#### 1391. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22438-L22441` → after: `L24038-L24047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24038-L24047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24038-L24047) · [Before (L22438-L22441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22438-L22441)

```diff
-                     function RR(DD) {
-                       return DD.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((DD => "" !== DD)).slice(0, 2).join(" ")
-                     }
-                     const XR = /^(?:check it worked|target)\b/i;
+                       function XQ(UU, pU) {
+                         var aU, EU, cU;
+                         const XU = null !== (aU = UU.messages) && void 0 !== aU ? aU : [],
+                           dU = XU.find((UU => "onPlayerJoin" === (0, Qn.i)(UU.where))),
+                           HU = XU.filter((UU => void 0 !== UU.line && be(UU.text) && !UU.line.includes("`") && (/\bwelcome\b/i.test(UU.text) || UU === dU) && (null === pU || pQ(UU.line) === pU) && null !== EQ(UU.line, UU.text)));
+                         return null !== (EU = null !== (cU = HU.find((UU => /\bwelcome\b/i.test(UU.text)))) && void 0 !== cU ? cU : HU[0]) && void 0 !== EU ? EU : null
+                       }
+                       const dQ = /\b(?:add|adds|adding|send|sends|sending|show|shows|showing|put|display|use|uses|using)\b[^.!?]*\b(?:message|text|welcome|line)\b/i,
+                         HQ = /\b(?:change|replace|rewrite|update|edit|reword)\s+(?:the|your)\s+(?:\w+\s+)?(?:message|text)\b|\bto\s+(?:the|your)\s+(?:welcome|join)\s+(?:message|text)\b/i,
+                         sQ = /\b(?:change|replace|update|rewrite|edit|reword)\s+(?:the|your)\s+(?:welcome|join(?:ing)?)\s+(?:message|text)\b/i;
```

#### 1392. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22443-L22450` → after: `L24049-L24077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24049-L24077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24049-L24077) · [Before (L22443-L22450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22443-L22450)

```diff
-                     function oR(DD, ED, aD, cD) {
-                       let mD = !1;
-                       const kD = [];
-                       for (let yD = ED.start + 1; yD < ED.end; yD++) {
-                         const ED = DD[yD];
-                         if (!(yD < aD && "" !== ED.trim() && !/^\s*#/.test(ED))) {
-                           kD.push(ED);
-                           continue
+                       function hQ(UU, pU) {
+                         return ![...UU.matchAll(/\bon[A-Z]\w*/g)].some((UU => {
+                           let [pU] = UU;
+                           return "onPlayerJoin" !== pU
+                         })) && (dQ.test(UU) || !pU && /\bonPlayerJoin\b/.test(UU))
+                       }
+ 
+                       function DQ(UU) {
+                         return UU.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((UU => "" !== UU)).slice(0, 2).join(" ")
+                       }
+                       const vQ = /^(?:check it worked|target)\b/i;
+ 
+                       function AQ(UU, pU, aU, EU) {
+                         let cU = !1;
+                         const XU = [];
+                         for (let AU = pU.start + 1; AU < pU.end; AU++) {
+ ... (13 more added lines; see GitHub link above)
```

#### 1393. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22452-L22507` → after: `L24079-L24102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24079-L24102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24079-L24102) · [Before (L22452-L22507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22452-L22507)

```diff
-                         const TD = kj.exec(ED),
-                           vD = null === TD ? ED : ED.slice(TD[0].length);
-                         if (null !== TD) {
-                           XR.test(vD) || !cD.isAddStep(vD) ? kD.push(ED) : mD || (kD.push(`${TD[1]}${cD.change}`), mD = !0);
-                           continue
-                         }
-                         const nD = (0, lk.z)(vD, /\s+(?=[A-Z`"])/g, (0, lk.t)(".!?")).flatMap((DD => !cD.isAddSentence(DD) || XR.test(DD) ? [DD] : mD ? [] : (mD = !0, [cD.change])));
-                         nD.length > 0 && kD.push(nD.join(" "))
-                       }
-                       if (!mD && !cD.saysChange) {
-                         const DD = kD.findIndex(((DD, cD) => "" !== DD.trim() && ED.start + 1 + cD < aD));
-                         kD.splice(-1 === DD ? 0 : DD, 0, cD.change)
-                       }
-                       const TD = kD.findIndex((DD => DD === cD.codeLines[0])),
-                         vD = kD.findIndex(((DD, ED) => ED > TD && un.test(DD))) - 1,
-                         nD = kD.slice(TD + 1, vD + 1).filter((DD => !cD.codeLines.includes(DD)));
- ... (40 more removed lines; see GitHub link above)
+                         if (!cU && !EU.saysChange) {
+                           const UU = XU.findIndex(((UU, EU) => "" !== UU.trim() && pU.start + 1 + EU < aU));
+                           XU.splice(-1 === UU ? 0 : UU, 0, EU.change)
+                         }
+                         const dU = XU.findIndex((UU => UU === EU.codeLines[0])),
+                           HU = XU.findIndex(((UU, pU) => pU > dU && ED.test(UU))) - 1,
+                           sU = XU.slice(dU + 1, HU + 1).filter((UU => !EU.codeLines.includes(UU)));
+                         XU.splice(dU, HU - dU + 1, ...EU.newCode, ...sU);
+                         const hU = XU.findIndex(((UU, pU) => pU > dU && gC.test(UU)));
+                         XU[hU] = `${gC.exec(XU[hU])[1]}replace the line \`${EU.replacedLine}\``;
+                         const DU = new Map,
+                           vU = XU.map(((UU, pU) => {
+                             var aU;
+                             const EU = /^(\s*)(\d+)([.)]\s+)/.exec(UU);
+                             if (null === EU) return UU;
+                             const cU = EU[1].length;
+ ... (8 more added lines; see GitHub link above)
```

#### 1394. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22509-L22514` → after: `L24104-L24152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24104-L24152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24104-L24152) · [Before (L22509-L22514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22509-L22514)

```diff
-                     function pR(DD) {
-                       for (const mD of [hR, UR]) {
-                         const ED = mD.exec(DD);
-                         if (null !== ED) return {
-                           verb: fR[ED[1].toLowerCase()],
-                           after: DD.slice(ED[0].length)
+                       function nQ(UU, pU) {
+                         const aU = cr(UU);
+                         if (null === aU) return null;
+                         const EU = UU.findIndex(((UU, pU) => pU > aU.start && pU < aU.end && ED.test(UU))),
+                           cU = -1 === EU ? -1 : UU.findIndex(((UU, pU) => pU > EU && pU < aU.end && /^\s*```\s*$/.test(UU))),
+                           XU = UU.findIndex(((UU, pU) => pU > cU && pU < aU.end && gC.test(UU)));
+                         if (-1 === cU || -1 === XU) return null;
+                         const dU = gC.exec(UU[XU])[2];
+                         if (!/\bonPlayerJoin\b/.test(dU) || /\breplace\b/i.test(dU)) return null;
+                         const HU = UU.slice(EU + 1, cU).filter((UU => "" !== UU.trim() && !/^\s*\/\//.test(UU))),
+                           sU = 1 === HU.length ? /^\s*api\.(\w+)\s*\(/.exec(HU[0]) : null,
+                           hU = null !== sU && Object.hasOwn(me, sU[1]) ? me[sU[1]] : void 0;
+                         if (null === sU || void 0 === hU) return null;
+                         const DU = (0, CR.z)(HU[0], sU[0].length),
+                           vU = null === DU ? null : (0, CR.t)(HU[0], sU[0].length),
+                           AU = null === vU ? "" : HU[0].slice(vU + 1),
+ ... (33 more added lines; see GitHub link above)
```

#### 1395. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22517-L22523` → after: `L24155-L24199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24155-L24199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24155-L24199) · [Before (L22517-L22523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22517-L22523)

```diff
-                       const ED = YR.exec(DD);
-                       if (null !== ED) {
-                         var aD;
-                         const cD = ED[1].toLowerCase(),
-                           mD = null !== (aD = fR[cD]) && void 0 !== aD ? aD : fR[`${cD}e`];
-                         return void 0 === mD ? null : {
-                           verb: mD,
+                       const MQ = /^(?:(?:in|at|inside|to|on|into)\s+(?:the\s+)?(?:(?:start|top|beginning)\s+of\s+)?`?onPlayerJoin`?(?:\s*\([^)]*\))?(?:\s+callback)?|when\s+(?:a\s+|new\s+)?players?\s+(?:first\s+)?joins?|on\s+join|as\s+(?:a\s+|new\s+)?players?\s+joins?)(?!\w)\s*/i,
+                         KQ = /^(?:add|send|show|put|display|create)\s+(?:players\s+)?(?:a|an|one)\s+((?:"[^"\n]{1,60}"\s+|[\w-]+\s+){0,3}?)(?:message|text|tip)\s+/i,
+                         VQ = /\b(?:big|flying|screen|middle|title|countdown|second|timed|delayed|sound|global|server|private)\b/i,
+                         bQ = /\b(?:after\s+\d|seconds?\s+after|minutes?\s+after|later|if\s+(?:they|the player|players)\s+(?:hasn't|haven't|has not|have not|didn't|don't)|every|each time|again|at\s+\d+\s+minutes?)\b/i,
+                         CQ = {
+                           say: "says",
+                           tell: "tells",
+                           explain: "explains",
+                           remind: "reminds",
+                           ask: "asks",
+                           show: "shows",
+                           list: "lists",
+                           warn: "warns",
+                           point: "points",
+                           guide: "guides",
+                           mention: "mentions",
+ ... (29 more added lines; see GitHub link above)
```

#### 1396. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22534-L22536` → after: `L24219-L24232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24219-L24232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24219-L24232) · [Before (L22534-L22536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22534-L22536)

```diff
-                     function gR(DD) {
-                       return /^\s*/.exec(DD)[0].replace(/\t/g, "    ").length
-                     }
+                       function FQ(UU) {
+                         var pU, aU, EU, cU;
+                         const XU = oC.exec(UU);
+                         if (null === XU) return null;
+                         const dU = UU.slice(XU[0].length),
+                           HU = null !== (pU = null === (aU = Oe.exec(dU)) || void 0 === aU ? void 0 : aU[0]) && void 0 !== pU ? pU : "",
+                           sU = dU.slice(HU.length),
+                           hU = null !== (EU = null === (cU = UQ.exec(sU)) || void 0 === cU ? void 0 : cU[0]) && void 0 !== EU ? EU : "";
+                         return {
+                           head: `${XU[0]}${HU}`,
+                           joinStep: hU,
+                           text: sU.slice(hU.length)
+                         }
+                       }
```

#### 1397. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22538-L22545` → after: `L24234-L24249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24234-L24249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24234-L24249) · [Before (L22538-L22545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22538-L22545)

```diff
-                     function ZR(DD, ED) {
-                       const aD = gR(DD[ED]);
-                       let cD = Sj(DD, ED).end;
-                       for (;;) {
-                         let ED = cD;
-                         for (; ED < DD.length && "" === DD[ED].trim();) ED++;
-                         if (ED === DD.length || !kj.test(DD[ED]) || gR(DD[ED]) <= aD) return cD;
-                         cD = Sj(DD, ED).end
+                       function PQ(UU, pU) {
+                         var aU, EU;
+                         const cU = FQ(UU);
+                         if (null === cU || bQ.test(cU.text) || /\b(?:change|replace|rewrite|edit|update|existing|current)\b/i.test(cU.text)) return null;
+                         const XU = KQ.exec(cU.text);
+                         if (null === XU || VQ.test(null !== (aU = XU[1]) && void 0 !== aU ? aU : "")) return null;
+                         let dU = cU.text.slice(XU[0].length);
+                         const HU = MQ.exec(dU);
+                         if (null === HU && "" === cU.joinStep) return null;
+                         dU = dU.slice(null !== (EU = null === HU || void 0 === HU ? void 0 : HU[0].length) && void 0 !== EU ? EU : 0);
+                         const sU = qQ(dU);
+                         var hU;
+                         if (null === sU) return /\bwelcome\b/i.test(null !== (hU = XU[1]) && void 0 !== hU ? hU : "") ? "drop" : null;
+                         const DU = "onPlayerJoin" === (0, Qn.i)(pU.where) ? cU.joinStep : "",
+                           vU = `change your welcome message ("${cQ(pU.text)}") so it also ${sU.verb} ${sU.after}`;
+                         return `${cU.head}${DU}${""===DU&&/^[A-Z]/.test(cU.text)?`C${vU.slice(1)}`:vU}`
```

#### 1398. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22547` → after: `L24251-L24259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24251-L24259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24251-L24259) · [Before (L22547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22547)

```diff
-                     }
+                       const IQ = /^(?:add|put|sell|offer)\s+(?:a|an|the)\s+(?:new\s+|cheap\s+|cheaper\s+)?(?:"([^"\n]{2,40})"|`([^`\n]{2,40})`|\*\*([^*\n]{2,40})\*\*|\u201c([^\u201d\n]{2,40})\u201d)\s+(?:item\s+|upgrade\s+|power-?up\s+)?(?:in|to|into)\s+(?:the|your)\s+shop\b/i,
+                         ZQ = /^\s*(?:,\s*)?(?:that|which)\s+(costs|cost|is|gives|lasts)\b/i,
+                         xQ = {
+                           costs: "cost",
+                           cost: "cost",
+                           is: "be",
+                           gives: "give",
+                           lasts: "last"
+                         };
```

#### 1399. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22549-L22560` → after: `L24261-L24277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24261-L24277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24261-L24277) · [Before (L22549-L22560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22549-L22560)

```diff
-                     function OR(DD) {
-                       var ED, aD, cD, mD;
-                       const kD = kj.exec(DD);
-                       if (null === kD) return null;
-                       const TD = DD.slice(kD[0].length),
-                         vD = null !== (ED = null === (aD = NR.exec(TD)) || void 0 === aD ? void 0 : aD[0]) && void 0 !== ED ? ED : "",
-                         nD = TD.slice(vD.length),
-                         sD = null !== (cD = null === (mD = GR.exec(nD)) || void 0 === mD ? void 0 : mD[0]) && void 0 !== cD ? cD : "";
-                       return {
-                         head: `${kD[0]}${vD}`,
-                         joinStep: sD,
-                         text: nD.slice(sD.length)
+                       function zQ(UU, pU, aU) {
+                         var EU, cU, XU;
+                         const dU = FQ(UU),
+                           HU = null === dU ? null : IQ.exec(dU.text);
+                         if (null === dU || null === HU) return null;
+                         const sU = (null !== (EU = null !== (cU = null !== (XU = HU[1]) && void 0 !== XU ? XU : HU[2]) && void 0 !== cU ? cU : HU[3]) && void 0 !== EU ? EU : HU[4]).trim(),
+                           hU = aQ(sU);
+                         if (![...pU.events, ...Ie(pU, aU)].some((UU => {
+                             let {
+                               eventType: pU,
+                               values: aU
+                             } = UU;
+                             return /shop|buy|bought|purchase/i.test(pU) && aU.some((UU => aQ(UU) === hU))
+                           }))) return null;
+                         const DU = dU.text.slice(HU[0].length),
+                           vU = ZQ.exec(DU);
+ ... (1 more added lines; see GitHub link above)
```

#### 1400. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22562` → after: `L24279-L24281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24279-L24281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24279-L24281) · [Before (L22562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22562)

```diff
-                     }
+                       const BQ = /^(?:[Gg]ive|[Hh]and)\s+(?:(?:new\s+|each\s+|every\s+|all\s+)?(?:players?|them|everyone|the\s+player)\s+)?(?:a|an|one|the|\d{1,3})\s+(?:free\s+)?(?:"([^"\n]{2,40})"|`([^`\n]{2,40})`|\*\*([^*\n]{2,40})\*\*|([A-Z][\w'-]*(?:\s+[A-Z][\w'-]*){0,3}))(?: … [truncated]
+                         uQ = /^\s*(?:[*_`"]+\s*)?(?:,(?!\s*(?:so|because|since|as|which|to|then)\b)|&|\+|\b(?:and|plus|with|along|together|as well|after|when|if|once|every|each|at|only|instead)\b)/i,
+                         YQ = /\b(?:on[A-Z]\w*|tick|playerCommand)\b/g;
```

#### 1401. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22564-L22589` → after: `L24283-L24300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24283-L24300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24283-L24300) · [Before (L22564-L22589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22564-L22589)

```diff
-                     function dR(DD, ED) {
-                       var aD, cD;
-                       const mD = OR(DD);
-                       if (null === mD || zR.test(mD.text) || /\b(?:change|replace|rewrite|edit|update|existing|current)\b/i.test(mD.text)) return null;
-                       const kD = xR.exec(mD.text);
-                       if (null === kD || iR.test(null !== (aD = kD[1]) && void 0 !== aD ? aD : "")) return null;
-                       let TD = mD.text.slice(kD[0].length);
-                       const vD = LR.exec(TD);
-                       if (null === vD && "" === mD.joinStep) return null;
-                       TD = TD.slice(null !== (cD = null === vD || void 0 === vD ? void 0 : vD[0].length) && void 0 !== cD ? cD : 0);
-                       const nD = pR(TD);
-                       var sD;
-                       if (null === nD) return /\bwelcome\b/i.test(null !== (sD = kD[1]) && void 0 !== sD ? sD : "") ? "drop" : null;
-                       const ID = "onPlayerJoin" === (0, xu.h)(ED.where) ? mD.joinStep : "",
-                         uD = `change your welcome message ("${HR(ED.text)}") so it also ${nD.verb} ${nD.after}`;
-                       return `${mD.head}${ID}${""===ID&&/^[A-Z]/.test(mD.text)?`C${uD.slice(1)}`:uD}`
- ... (10 more removed lines; see GitHub link above)
+                       function NQ(UU, pU) {
+                         var aU, EU, cU, XU;
+                         const dU = FQ(UU),
+                           HU = null === dU ? null : BQ.exec(dU.text);
+                         if (null === dU || null === HU || uQ.test(dU.text.slice(HU[0].length))) return !1;
+                         const sU = aQ(null !== (aU = null !== (EU = null !== (cU = HU[1]) && void 0 !== cU ? cU : HU[2]) && void 0 !== EU ? EU : HU[3]) && void 0 !== aU ? aU : HU[4]),
+                           hU = (null !== (XU = pU.calls) && void 0 !== XU ? XU : []).flatMap((UU => {
+                             var pU;
+                             return "giveItem" === UU.name && aQ(null !== (pU = UU.strings[0]) && void 0 !== pU ? pU : "") === sU ? [(0, Qn.i)(UU.where)] : []
+                           })),
+                           DU = new Set([...dU.text.matchAll(YQ)].map((UU => {
+                             let [pU] = UU;
+                             return pU
+                           }))),
+                           vU = /\bjoins?\b|\bjoined\b|\bjoining\b|\bstart(?:s|ing)?\s+with\b|\bstarter\b|\bspawn\b|\brespawn/i.test(dU.text);
+                         return hU.length > 0 && (0 === DU.size ? !vU : [...DU].every((UU => hU.includes(UU))))
+ ... (2 more added lines; see GitHub link above)
```

#### 1402. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22591-L22598` → after: `L24302-L24312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24302-L24312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24302-L24312) · [Before (L22591-L22598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22591-L22598)

```diff
-                     function cX(DD, ED, aD) {
-                       var cD, mD, kD;
-                       const TD = OR(DD),
-                         vD = null === TD ? null : DX.exec(TD.text);
-                       if (null === TD || null === vD) return null;
-                       const nD = (null !== (cD = null !== (mD = null !== (kD = vD[1]) && void 0 !== kD ? kD : vD[2]) && void 0 !== mD ? mD : vD[3]) && void 0 !== cD ? cD : vD[4]).trim(),
-                         sD = tR(nD);
-                       if (![...ED.events, ...kR(ED, aD)].some((DD => {
+                       function GQ(UU, pU) {
+                         var aU, EU, cU;
+                         const XU = FQ(UU),
+                           dU = null === XU ? null : LQ.exec(XU.text);
+                         if (null === dU) return !1;
+                         const HU = (null !== (aU = pU.calls) && void 0 !== aU ? aU : []).filter((UU => UU.strings.some((UU => /leaderboard/i.test(UU)))));
+                         var sU;
+                         if (/kill/i.test(dU[1])) return HU.some((UU => {
+                           var pU;
+                           return /\bkills?\s*:/i.test(null !== (pU = UU.line) && void 0 !== pU ? pU : "")
+                         })) || (null !== (sU = pU.messages) && void 0 !== sU ? sU : []).some((UU => {
```

#### 1403. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22600-L22601` → after: `L24314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24314) · [Before (L22600-L22601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22600-L22601)

```diff
-                             eventType: ED,
-                             values: aD
+                             text: pU
```

#### 1404. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22603-L22655` → after: `L24316-L24325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24316-L24325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24316-L24325) · [Before (L22603-L22655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22603-L22655)

```diff
-                           return /shop|buy|bought|purchase/i.test(ED) && aD.some((DD => tR(DD) === sD))
-                         }))) return null;
-                       const ID = TD.text.slice(vD[0].length),
-                         uD = EX.exec(ID);
-                       return null === uD ? "drop" : `${TD.head}Your shop already has "${nD}": make it ${aX[uD[1].toLowerCase()]}${ID.slice(uD[0].length)}`
-                     }
-                     const mX = /^(?:[Gg]ive|[Hh]and)\s+(?:(?:new\s+|each\s+|every\s+|all\s+)?(?:players?|them|everyone|the\s+player)\s+)?(?:a|an|one|the|\d{1,3})\s+(?:free\s+)?(?:"([^"\n]{2,40})"|`([^`\n]{2,40})`|\*\*([^*\n]{2,40})\*\*|([A-Z][\w'-]*(?:\s+[A-Z][\w'-]*){0,3}))(?:\s … [truncated]
-                       kX = /^\s*(?:[*_`"]+\s*)?(?:,(?!\s*(?:so|because|since|as|which|to|then)\b)|&|\+|\b(?:and|plus|with|along|together|as well|after|when|if|once|every|each|at|only|instead)\b)/i,
-                       TX = /\b(?:on[A-Z]\w*|tick|playerCommand)\b/g;
- 
-                     function vX(DD, ED) {
-                       var aD, cD, mD, kD;
-                       const TD = OR(DD),
-                         vD = null === TD ? null : mX.exec(TD.text);
-                       if (null === TD || null === vD || kX.test(TD.text.slice(vD[0].length))) return !1;
-                       const nD = tR(null !== (aD = null !== (cD = null !== (mD = vD[1]) && void 0 !== mD ? mD : vD[2]) && void 0 !== cD ? cD : vD[3]) && void 0 !== aD ? aD : vD[4]),
- ... (37 more removed lines; see GitHub link above)
+                           return /\bkills?\b/i.test(pU) && /\byou\s+have\b|\byour\s+kills\b/i.test(pU)
+                         }));
+                         const hU = null === (EU = SQ.exec(XU.text.slice(dU[0].length))) || void 0 === EU || null === (cU = EU[1]) || void 0 === cU ? void 0 : cU.toLowerCase().replace(/s$/, "");
+                         return void 0 === hU || iQ.has(hU) ? HU.length > 0 : HU.some((UU => {
+                           var pU;
+                           return (null !== (pU = UU.line) && void 0 !== pU ? pU : "").toLowerCase().includes(hU)
+                         }))
+                       }
+                       const SQ = /^\s*(?:for|of|showing|that\s+shows|ranking|tracking|by)\s+(?:the\s+|their\s+|each\s+player's\s+)?(?:top\s+\w+\s+)?(?:(?:most|fastest|best|highest|lowest|total|quickest)\s+)?([a-z]+)/i,
+                         iQ = new Set(["player", "everyone", "them", "all", "each", "every", "competition", "more", "extra", "fun"]);
```

#### 1405. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22657-L22712` → after: `L24327-L24350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24327-L24350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24327-L24350) · [Before (L22657-L22712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22657-L22712)

```diff
-                     function yX(DD, ED, aD) {
-                       if (null === ED || void 0 === ED || DD.length > fk.q) return {
-                         markdown: DD,
-                         upgrades: []
-                       };
-                       const cD = DD.split("\n"),
-                         mD = [],
-                         kD = function(DD, ED) {
-                           const aD = Cj(DD);
-                           if (null === aD) return null;
-                           const cD = DD.findIndex(((DD, ED) => ED > aD.start && ED < aD.end && un.test(DD))),
-                             mD = -1 === cD ? -1 : DD.findIndex(((DD, ED) => ED > cD && ED < aD.end && /^\s*```\s*$/.test(DD))),
-                             kD = DD.findIndex(((DD, ED) => ED > mD && ED < aD.end && Tj.test(DD)));
-                           if (-1 === mD || -1 === kD) return null;
-                           const TD = Tj.exec(DD[kD])[2];
-                           if (!/\bonPlayerJoin\b/.test(TD) || /\breplace\b/i.test(TD)) return null;
- ... (40 more removed lines; see GitHub link above)
+                       function jQ(UU, pU, aU) {
+                         if (null === pU || void 0 === pU || UU.length > kd.v) return {
+                           markdown: UU,
+                           upgrades: []
+                         };
+                         const EU = UU.split("\n"),
+                           cU = [],
+                           XU = nQ(EU, pU);
+                         null !== XU && cU.push(XU);
+                         const dU = XQ(pU, null),
+                           HU = cr(EU),
+                           sU = [],
+                           hU = new Map;
+                         let DU = -1,
+                           vU = !1,
+                           AU = !1;
+ ... (8 more added lines; see GitHub link above)
```

#### 1406. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22714-L22730` → after: `L24352-L24368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24352-L24368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24352-L24368) · [Before (L22714-L22730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22714-L22730)

```diff
-                         }(cD, ED);
-                       null !== kD && mD.push(kD);
-                       const TD = QR(ED, null),
-                         vD = Cj(cD),
-                         nD = [],
-                         sD = new Map;
-                       let ID = -1,
-                         uD = !1,
-                         yD = !1;
-                       for (let eD = 0; eD < cD.length;) {
-                         var SD, CD;
-                         const DD = cD[eD];
-                         var FD;
-                         if (un.test(DD) && (yD = !yD), !yD && /^##\s/.test(DD) && (ID = eD, uD = /track|measure/i.test(DD)), null !== vD && eD === vD.start) sD.set(ID, (null !== (FD = sD.get(ID)) && void 0 !== FD ? FD : 0) + 1);
-                         if (yD || uD || !kj.test(DD)) {
-                           eD++;
- ... (1 more removed lines; see GitHub link above)
+                           const cU = RQ(EU, CU);
+                           if (hU.set(DU, (null !== (nU = hU.get(DU)) && void 0 !== nU ? nU : 0) + 1), null !== HU && CU > HU.start && CU < HU.end && /^\s*\d+[.)]/.test(UU)) {
+                             CU = cU;
+                             continue
+                           }
+                           const XU = null === dU ? null : PQ(UU, dU),
+                             VU = null === XU ? zQ(UU, pU, aU) : null,
+                             bU = null !== XU || null !== VU ? null : NQ(UU, pU) ? "givenDropped" : GQ(UU, pU) ? "boardDropped" : null,
+                             rU = null !== (MU = null !== XU && void 0 !== XU ? XU : VU) && void 0 !== MU ? MU : null === bU ? null : "drop",
+                             TU = null !== XU ? "drop" === XU ? "welcomeDropped" : "welcomeIdea" : null !== VU ? "drop" === VU ? "shopDropped" : "shopItem" : null !== bU && void 0 !== bU ? bU : "givenDropped";
+                           null !== rU && sU.push({
+                             start: CU,
+                             end: cU,
+                             section: DU,
+                             to: rU,
+                             kind: TU
+ ... (1 more added lines; see GitHub link above)
```

#### 1407. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22732-L22735` → after: `L24370-L24389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24370-L24389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24370-L24389) · [Before (L22732-L22735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22732-L22735)

```diff
-                         const mD = ZR(cD, eD);
-                         if (sD.set(ID, (null !== (SD = sD.get(ID)) && void 0 !== SD ? SD : 0) + 1), null !== vD && eD > vD.start && eD < vD.end && /^\s*\d+[.)]/.test(DD)) {
-                           eD = mD;
-                           continue
+                         const VU = new Map;
+                         for (const CU of sU) {
+                           var bU;
+                           if ("drop" === CU.to) VU.set(CU.section, (null !== (bU = VU.get(CU.section)) && void 0 !== bU ? bU : 0) + 1)
+                         }
+                         for (const CU of [...sU].reverse()) {
+                           if ("drop" === CU.to && VU.get(CU.section) === hU.get(CU.section)) continue;
+                           const UU = EU.slice(CU.start, CU.end).join("\n");
+                           "drop" === CU.to ? EU.splice(CU.start, CU.end - CU.start) : EU[CU.start] = CU.to, cU.push({
+                             kind: CU.kind,
+                             from: UU,
+                             to: "drop" === CU.to ? null : CU.to
+                           })
+                         }
+                         return 0 === cU.length ? {
+                           markdown: UU,
+ ... (4 more added lines; see GitHub link above)
```

#### 1408. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22771-L22788` → after: `L24392-L24408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24392-L24408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24392-L24408) · [Before (L22771-L22788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22771-L22788)

```diff
-                     }
-                     const SX = {
-                         sendMessage: 1,
-                         sendFlyingMiddleMessage: 1
-                       },
-                       CX = 100,
-                       FX = 4,
-                       jX = /\b(?:remove|removing|delete|deleting|cut|cutting|drop|dropping|shorten\w*|shorter|simplif\w*|simpler|trim\w*|take\s+out|get\s+rid\s+of|instead\s+of|to\s+just|only\s+says?)\b/i,
-                       VX = /^(?:In the code [^:]*:\s*)?(?:remove|delete|cut|drop|take\s+out|get\s+rid\s+of)\b/i,
-                       eX = /^\s*((?:welcome|hi|hello|hey)\b(?:\b(?:Mr|Mrs|Ms|Dr|St)\.|[^.!?\n]|[.!?](?=[^\s.!?]))*[.!?]+)(?=\s|$)\s*/i,
-                       bX = /^(In the code that runs when [^:\n]*:\s*)/,
-                       WX = [{
-                         pattern: /\b(shorten|shortening|simplify|simplifying|trim|trimming|clean\s+up|cleaning\s+up)\s+(?:the|your)\s+((?:welcome|join(?:ing)?|start(?:ing)?|intro)\s+)?(message|text)\b/i,
-                         verb: DD => /ing\b/i.test(DD) ? "adding" : "add"
-                       }, {
-                         pattern: /\b(make|making)\s+(?:the|your)\s+((?:welcome|join(?:ing)?|start(?:ing)?|intro)\s+)?(message|text)\s+(?:shorter|simpler)\b/i,
- ... (2 more removed lines; see GitHub link above)
+                       const eQ = {
+                           sendMessage: 1,
+                           sendFlyingMiddleMessage: 1
+                         },
+                         QQ = 100,
+                         tQ = 4,
+                         JQ = /\b(?:remove|removing|delete|deleting|cut|cutting|drop|dropping|shorten\w*|shorter|simplif\w*|simpler|trim\w*|take\s+out|get\s+rid\s+of|instead\s+of|to\s+just|only\s+says?)\b/i,
+                         yQ = /^(?:In the code [^:]*:\s*)?(?:remove|delete|cut|drop|take\s+out|get\s+rid\s+of)\b/i,
+                         kQ = /^\s*((?:welcome|hi|hello|hey)\b(?:\b(?:Mr|Mrs|Ms|Dr|St)\.|[^.!?\n]|[.!?](?=[^\s.!?]))*[.!?]+)(?=\s|$)\s*/i,
+                         oQ = /^(In the code that runs when [^:\n]*:\s*)/,
+                         gQ = [{
+                           pattern: /\b(shorten|shortening|simplify|simplifying|trim|trimming|clean\s+up|cleaning\s+up)\s+(?:the|your)\s+((?:welcome|join(?:ing)?|start(?:ing)?|intro)\s+)?(message|text)\b/i,
+                           verb: UU => /ing\b/i.test(UU) ? "adding" : "add"
+                         }, {
+                           pattern: /\b(make|making)\s+(?:the|your)\s+((?:welcome|join(?:ing)?|start(?:ing)?|intro)\s+)?(message|text)\s+(?:shorter|simpler)\b/i,
+                           verb: UU => /ing\b/i.test(UU) ? "adding" : "add"
+ ... (1 more added lines; see GitHub link above)
```

#### 1409. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22790-L22792` → after: `L24410-L24412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24410-L24412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24410-L24412) · [Before (L22790-L22792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22790-L22792)

```diff
-                     function wX(DD) {
-                       return DD.toLowerCase().replace(/\s+/g, " ").trim()
-                     }
+                       function mQ(UU) {
+                         return UU.toLowerCase().replace(/\s+/g, " ").trim()
+                       }
```

#### 1410. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22794-L22802` → after: `L24414-L24422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24414-L24422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24414-L24422) · [Before (L22794-L22802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22794-L22802)

```diff
-                     function MX(DD, ED) {
-                       for (const aD of DD.matchAll(/(["'])((?:(?!\1)[^\\]|\\.)*)\1/g))
-                         if (aD[2].replace(/\\(.)/g, "$1") === ED) return {
-                           start: aD.index,
-                           end: aD.index + aD[0].length,
-                           quote: aD[1]
-                         };
-                       return null
-                     }
+                       function wQ(UU, pU) {
+                         for (const aU of UU.matchAll(/(["'])((?:(?!\1)[^\\]|\\.)*)\1/g))
+                           if (aU[2].replace(/\\(.)/g, "$1") === pU) return {
+                             start: aU.index,
+                             end: aU.index + aU[0].length,
+                             quote: aU[1]
+                           };
+                         return null
+                       }
```

#### 1411. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22804-L22807` → after: `L24424-L24427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24424-L24427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24424-L24427) · [Before (L22804-L22807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22804-L22807)

```diff
-                     function AX(DD, ED) {
-                       const aD = (0, fk.g)(ED);
-                       return new RegExp(`(?:^|[^\\p{L}\\p{N}])${aD}(?![\\p{L}\\p{N}])`, "iu").test(DD)
-                     }
+                       function OQ(UU, pU) {
+                         const aU = (0, kd.j)(pU);
+                         return new RegExp(`(?:^|[^\\p{L}\\p{N}])${aU}(?![\\p{L}\\p{N}])`, "iu").test(UU)
+                       }
```

#### 1412. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22809-L22810` → after: `L24429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24429) · [Before (L22809-L22810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22809-L22810)

```diff
-                     function PX(DD, ED, aD) {
-                       return function(DD, ED) {
+                       function Ut(UU, pU) {
```

#### 1413. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22819-L22820` → after: `L24438-L24439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24438-L24439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24438-L24439) · [Before (L22819-L22820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22819-L22820)

```diff
-                           for (const [TD] of(0, lk.g)(DD, /\/[a-z][\w-]*/gi, (0, lk.j)("\\w/"))) cD.push(TD);
-                         const mD = (null !== (aD = ED.calls) && void 0 !== aD ? aD : []).flatMap((DD => /^createShopItem/.test(DD.name) && void 0 !== DD.strings[0] ? [DD.strings[0]] : [])),
+                           for (const [dU] of(0, od.e)(UU, /\/[a-z][\w-]*/gi, (0, od.l)("\\w/"))) EU.push(dU);
+                         const cU = (null !== (aU = pU.calls) && void 0 !== aU ? aU : []).flatMap((UU => /^createShopItem/.test(UU.name) && void 0 !== UU.strings[0] ? [UU.strings[0]] : [])),
```

#### 1414. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22830-L22831` → after: `L24449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24449) · [Before (L22830-L22831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22830-L22831)

```diff
-                       }(DD, aD).filter((DD => !AX(ED, DD)))
-                     }
+                       }
```

#### 1415. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22833-L22835` → after: `L24451-L24453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24451-L24453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24451-L24453) · [Before (L22833-L22835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22833-L22835)

```diff
-                     function NX(DD) {
-                       return DD.length > CX ? `${DD.slice(0,CX-1).trimEnd()}\u2026` : DD
-                     }
+                       function pt(UU, pU, aU) {
+                         return Ut(UU, aU).filter((UU => !OQ(pU, UU)))
+                       }
```

#### 1416. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22837-L22839` → after: `L24455-L24457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24455-L24457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24455-L24457) · [Before (L22837-L22839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22837-L22839)

```diff
-                     function GX(DD) {
-                       return /[.!?]$/.test(DD.trim()) ? DD.trim() : `${DD.trim()}.`
-                     }
+                       function Et(UU) {
+                         return UU.length > QQ ? `${UU.slice(0,QQ-1).trimEnd()}\u2026` : UU
+                       }
```

#### 1417. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22841-L22846` → after: `L24459-L24463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24459-L24463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24459-L24463) · [Before (L22841-L22846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22841-L22846)

```diff
-                     function tX(DD, ED) {
-                       for (const {
-                           pattern: cD,
-                           verb: mD
-                         }
-                         of WX) {
+                       function ct(UU) {
+                         return /[.!?]$/.test(UU.trim()) ? UU.trim() : `${UU.trim()}.`
+                       }
+ 
+                       function Xt(UU, pU) {
```

#### 1418. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22848-L22854` → after: `L24465-L24467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24465-L24467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24465-L24467) · [Before (L22848-L22854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22848-L22854)

```diff
-                         if (null !== kD) {
-                           var aD;
-                           const cD = mD(kD[1]),
-                             TD = kD[1][0] === kD[1][0].toUpperCase() ? `${cD[0].toUpperCase()}${cD.slice(1)}` : cD,
-                             vD = `${null!==(aD=kD[2])&&void 0!==aD?aD:""}${kD[3]}`;
-                           return `${DD.slice(0,kD.index)}${TD} "${ED}" to your ${vD}${DD.slice(kD.index+kD[0].length)}`
-                         }
+                         if (null === aU) return `${ct(UU)} ${ct(pU)}`;
+                         const EU = UU.slice(aU[0].length).trim();
+                         return "" === EU ? `${aU[1]} ${ct(pU)}` : `${aU[1]} ${ct(pU)} ${EU}`
```

#### 1419. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22859-L22878` → after: `L24470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24470) · [Before (L22859-L22878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22859-L22878)

```diff
-                     function KX(DD, ED) {
-                       const aD = Cj(DD);
-                       if (null === aD) return null;
-                       const cD = DD.findIndex(((DD, ED) => ED > aD.start && ED < aD.end && un.test(DD))),
-                         mD = -1 === cD ? -1 : DD.findIndex(((DD, ED) => ED > cD && ED < aD.end && /^\s*```\s*$/.test(DD))),
-                         kD = DD.findIndex(((DD, ED) => ED > mD && ED < aD.end && Tj.test(DD)));
-                       if (-1 === mD || -1 === kD) return null;
-                       const TD = Tj.exec(DD[kD])[2];
-                       if (!/\breplace\b/i.test(TD)) return null;
-                       const vD = DD.slice(cD + 1, mD).filter((DD => "" !== DD.trim() && !/^\s*\/\//.test(DD))),
-                         nD = 1 === vD.length ? /^\s*api\.(\w+)\s*\(/.exec(vD[0]) : null,
-                         sD = null !== nD && Object.hasOwn(SX, nD[1]) ? SX[nD[1]] : void 0;
-                       if (null === nD || void 0 === sD) return null;
-                       const ID = (0, bw.z)(vD[0], nD[0].length),
-                         uD = null === ID ? null : (0, bw.t)(vD[0], nD[0].length),
-                         yD = null === uD ? "" : vD[0].slice(uD + 1),
- ... (4 more removed lines; see GitHub link above)
+                       function dt(UU, pU, aU) {
```

#### 1420. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22880` → after: `L24472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24472) · [Before (L22880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22880)

```diff
-                         const vD = (null !== (cD = ED.messages) && void 0 !== cD ? cD : []).filter((DD => void 0 !== DD.line && null !== MX(DD.line, DD.text) && !DD.text.includes("\u2026"))),
+                         const HU = (null !== (EU = pU.messages) && void 0 !== EU ? EU : []).filter((UU => void 0 !== UU.line && null !== wQ(UU.line, UU.text) && !UU.text.includes("\u2026"))),
```

#### 1421. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22885` → after: `L24477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24477) · [Before (L22885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22885)

```diff
-                           return null !== (sD = vD.find((ED => ED.line.trim().replace(/;\s*$/, "").replace(/\s+/g, "") === DD))) && void 0 !== sD ? sD : null
+                           return null !== (hU = HU.find((pU => pU.line.trim().replace(/;\s*$/, "").replace(/\s+/g, "") === UU))) && void 0 !== hU ? hU : null
```

#### 1422. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22889` → after: `L24481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24481) · [Before (L22889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22889)

```diff
-                         const uD = vD.filter((DD => (0, xu.h)(DD.where) === ID && new RegExp(`\\bapi\\.${aD}\\s*\\(`).test(DD.line))),
+                         const vU = HU.filter((UU => (0, Qn.i)(UU.where) === DU && new RegExp(`\\bapi\\.${aU}\\s*\\(`).test(UU.line))),
```

#### 1423. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22937-L22950` → after: `L24485-L24501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24485-L24501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24485-L24501) · [Before (L22937-L22950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22937-L22950)

```diff
-                     }
-                     const HX = /^(\s*(?:[-*+]|\d+[.)])\s+(?:\*\*[^*\n]{1,40}\*\*:?\s*)?)([Cc])hange\s+(?:the|your)\s+[^"\n]{0,60}?\bmessage\b[^"\n]{0,20}?\s+to\s+(?:say\s+)?"([^"\n]+)"\s+instead\s+of\s+"([^"\n]+)"(.*)$/;
- 
-                     function QX(DD, ED) {
-                       var aD;
-                       const cD = HX.exec(DD);
-                       if (null === cD) return null;
-                       const [, mD, kD, TD, vD, nD] = cD, sD = (null !== (aD = ED.messages) && void 0 !== aD ? aD : []).find((DD => wX(DD.text) === wX(vD)));
-                       if (void 0 === sD) return null;
-                       const ID = PX(sD.text, TD, ED);
-                       if (0 === ID.length || (0, bw.d)(TD, sD.text)) return null;
-                       return {
-                         to: `${mD}${kD}hange your "${vD}" message in ${(0,xu.h)(sD.where)} so it also says "${TD}"${nD}`,
-                         feature: ID[0]
+ 
+                       function Ht(UU, pU) {
+                         for (const {
+                             pattern: EU,
+                             verb: cU
+                           }
+                           of gQ) {
+                           const XU = EU.exec(UU);
+                           if (null !== XU) {
+                             var aU;
+                             const EU = cU(XU[1]),
+                               dU = XU[1][0] === XU[1][0].toUpperCase() ? `${EU[0].toUpperCase()}${EU.slice(1)}` : EU,
+                               HU = `${null!==(aU=XU[2])&&void 0!==aU?aU:""}${XU[3]}`;
+                             return `${UU.slice(0,XU.index)}${dU} "${pU}" to your ${HU}${UU.slice(XU.index+XU[0].length)}`
+                           }
+                         }
+ ... (1 more added lines; see GitHub link above)
```

#### 1424. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22971-L22974` → after: `L24504-L24564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24504-L24564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24504-L24564) · [Before (L22971-L22974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22971-L22974)

```diff
-                     function LX(DD, ED, aD) {
-                       const cD = "word" === ED ? rX[DD - 1] : "number" === ED ? qX[DD - 1] : String(DD);
-                       return /^[A-Z]/.test(aD) ? cD[0].toUpperCase() + cD.slice(1) : cD
-                     }
+                       function st(UU, pU) {
+                         const aU = cr(UU);
+                         if (null === aU) return null;
+                         const EU = UU.findIndex(((UU, pU) => pU > aU.start && pU < aU.end && ED.test(UU))),
+                           cU = -1 === EU ? -1 : UU.findIndex(((UU, pU) => pU > EU && pU < aU.end && /^\s*```\s*$/.test(UU))),
+                           XU = UU.findIndex(((UU, pU) => pU > cU && pU < aU.end && gC.test(UU)));
+                         if (-1 === cU || -1 === XU) return null;
+                         const dU = gC.exec(UU[XU])[2];
+                         if (!/\breplace\b/i.test(dU)) return null;
+                         const HU = UU.slice(EU + 1, cU).filter((UU => "" !== UU.trim() && !/^\s*\/\//.test(UU))),
+                           sU = 1 === HU.length ? /^\s*api\.(\w+)\s*\(/.exec(HU[0]) : null,
+                           hU = null !== sU && Object.hasOwn(eQ, sU[1]) ? eQ[sU[1]] : void 0;
+                         if (null === sU || void 0 === hU) return null;
+                         const DU = (0, CR.z)(HU[0], sU[0].length),
+                           vU = null === DU ? null : (0, CR.t)(HU[0], sU[0].length),
+                           AU = null === vU ? "" : HU[0].slice(vU + 1),
+ ... (45 more added lines; see GitHub link above)
```

#### 1425. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22976-L22980` → after: `L24566-L24578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24566-L24578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24566-L24578) · [Before (L22976-L22980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22976-L22980)

```diff
-                     function xX(DD) {
-                       const ED = new Set;
-                       for (const aD of DD.matchAll(/\b(on[A-Z]\w*|tick)\b/g)) ED.add(aD[1]);
-                       return ED
-                     }
+                       function Dt(UU, pU) {
+                         var aU;
+                         const EU = ht.exec(UU);
+                         if (null === EU) return null;
+                         const [, cU, XU, dU, HU, sU] = EU, hU = (null !== (aU = pU.messages) && void 0 !== aU ? aU : []).find((UU => mQ(UU.text) === mQ(HU)));
+                         if (void 0 === hU) return null;
+                         const DU = pt(hU.text, dU, pU);
+                         if (0 === DU.length || (0, CR.e)(dU, hU.text)) return null;
+                         return {
+                           to: `${cU}${XU}hange your "${HU}" message in ${(0,Qn.i)(hU.where)} so it also says "${dU}"${sU}`,
+                           feature: DU[0]
+                         }
+                       }
```

#### 1426. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L22982-L23004` → after: `L24580-L24595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24580-L24595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24580-L24595) · [Before (L22982-L23004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L22982-L23004)

```diff
-                     function iX(DD, ED) {
-                       var aD;
-                       const cD = null !== (aD = null === ED || void 0 === ED ? void 0 : ED.messageOrders) && void 0 !== aD ? aD : [];
-                       if (0 === cD.length) return {
-                         markdown: DD,
-                         fixed: 0
-                       };
-                       let mD = 0;
-                       const kD = yj(DD, (DD => {
-                         let ED = DD;
-                         const aD = function(DD) {
-                           const ED = [];
-                           for (const aD of DD.matchAll(BX)) {
-                             const DD = aD[1].toLowerCase(),
-                               cD = rX.includes(DD),
-                               mD = (cD ? rX.indexOf(DD) : qX.indexOf(DD)) + 1;
- ... (7 more removed lines; see GitHub link above)
+                       function vt(UU, pU) {
+                         if (null === pU || void 0 === pU || UU.length > kd.v) return {
+                           markdown: UU,
+                           pA: []
+                         };
+                         const aU = UU.split("\n"),
+                           EU = [],
+                           cU = st(aU, pU);
+                         null !== cU && EU.push(cU);
+                         const XU = cr(aU),
+                           dU = null === XU ? -1 : aU.findIndex(((UU, pU) => pU > XU.start && pU < XU.end && gC.test(UU)));
+                         let HU = !1;
+                         for (let sU = 0; sU < aU.length; sU++) {
+                           if (ED.test(aU[sU])) {
+                             HU = !HU;
+                             continue
```

#### 1427. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23006-L23014` → after: `L24597-L24701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24597-L24701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24597-L24701) · [Before (L23006-L23014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23006-L23014)

```diff
-                           for (const aD of DD.matchAll(JX)) {
-                             const DD = Number(aD[1]);
-                             DD >= 1 && DD <= rX.length && ED.push({
-                               index: aD.index + aD[0].length - aD[1].length,
-                               length: aD[1].length,
-                               n: DD,
-                               form: "digit",
-                               end: aD.index + aD[0].length
-                             })
+                           const UU = null !== XU && sU > XU.start && sU < XU.end && (/^\s*\d+[.)]/.test(aU[sU]) || /^\s*[-*+]\s/.test(aU[sU]) && (-1 === dU || sU < dU));
+                           if (HU || UU) continue;
+                           const cU = Dt(aU[sU], pU);
+                           null !== cU && (EU.push({
+                             kind: "idea",
+                             feature: cU.feature,
+                             from: aU[sU],
+                             to: cU.to
+                           }), aU[sU] = cU.to)
+                         }
+                         return 0 === EU.length ? {
+                           markdown: UU,
+                           pA: []
+                         } : {
+                           markdown: aU.join("\n"),
+                           pA: EU
+ ... (89 more added lines; see GitHub link above)
```

#### 1428. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23017-L23037` → after: `L24704-L24707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24704-L24707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24704-L24707) · [Before (L23017-L23037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23017-L23037)

```diff
-                         }(DD).sort(((DD, ED) => ED.index - DD.index));
-                         for (const kD of aD) {
-                           const TD = DD.slice(kD.end),
-                             vD = TD.search(/["\u201c]/),
-                             nD = aD.some((DD => DD.index >= kD.end && DD.index < kD.end + vD));
-                           if (-1 === vD || vD > XX || nD) continue;
-                           const sD = TD.slice(vD).replace(/^\u201c/, '"'),
-                             ID = xX(DD),
-                             uD = [];
-                           for (const DD of cD) ID.size > 0 && !ID.has(DD.callback) || DD.sends.forEach(((ED, aD) => {
-                             oX(sD, ED.text) && uD.push({
-                               callback: DD.callback,
-                               sends: DD.sends,
-                               at: aD
-                             })
-                           }));
- ... (5 more removed lines; see GitHub link above)
+                         }), !0);
+                         return {
+                           markdown: XU,
+                           fixed: cU
```

#### 1429. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23045-L23049` → after: `L24710-L24713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24710-L24713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24710-L24713) · [Before (L23045-L23049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23045-L23049)

```diff
-                     }
-                     const zX = "(?:(?:final|big|last|giant|huge|scary|tough|main)\\s+)?",
-                       fX = "(?:for|against|about|before|beat|beating|defeat|defeating|fight|fighting|face|facing|reach|reaching|survive|surviving|kill|killing|warn|until|by|to|vs|versus|past)",
-                       lX = /^(?:\s*(?:[.,;:!?)]|\u2014|\u2013|\s-\s|$)|\s+(?:and|or|but|so|to|with|before|by|is|are|was|has|comes|arrives|appears|spawns|gets|can|will|would|who|that|which|when|because|if|without|alone|first|faster)\b)/i,
-                       hX = 3;
+                       const qt = "(?:(?:final|big|last|giant|huge|scary|tough|main)\\s+)?",
+                         lt = "(?:for|against|about|before|beat|beating|defeat|defeating|fight|fighting|face|facing|reach|reaching|survive|surviving|kill|killing|warn|until|by|to|vs|versus|past)",
+                         Rt = /^(?:\s*(?:[.,;:!?)]|\u2014|\u2013|\s-\s|$)|\s+(?:and|or|but|so|to|with|before|by|is|are|was|has|comes|arrives|appears|spawns|gets|can|will|would|who|that|which|when|because|if|without|alone|first|faster)\b)/i,
+                         Ft = 3;
```

#### 1430. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23051-L23053` → after: `L24715-L24717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24715-L24717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24715-L24717) · [Before (L23051-L23053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23051-L23053)

```diff
-                     function YX(DD) {
-                       return `(?:\\b${DD}s?(?:_start)?[\\s:#]*\\d+\\b|\\b\\d+\\s+${DD}s?\\b)`
-                     }
+                       function Pt(UU) {
+                         return `(?:\\b${UU}s?(?:_start)?[\\s:#]*\\d+\\b|\\b\\d+\\s+${UU}s?\\b)`
+                       }
```

#### 1431. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23055-L23059` → after: `L24719-L24723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24719-L24723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24719-L24723) · [Before (L23055-L23059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23055-L23059)

```diff
-                     function UX(DD) {
-                       const ED = [];
-                       for (const aD of DD.matchAll(/`[^`]*`|\[\[[^\]]*\]\]|\[[^\]]*\]\([^)]*\)|"[^"\n]*"|\u201c[^\u201d\n]*\u201d/g)) ED.push([aD.index, aD.index + aD[0].length]);
-                       return ED
-                     }
+                       function It(UU) {
+                         const pU = [];
+                         for (const aU of UU.matchAll(/`[^`]*`|\[\[[^\]]*\]\]|\[[^\]]*\]\([^)]*\)|"[^"\n]*"|\u201c[^\u201d\n]*\u201d/g)) pU.push([aU.index, aU.index + aU[0].length]);
+                         return pU
+                       }
```

#### 1432. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23061-L23065` → after: `L24725-L24731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24725-L24731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24725-L24731) · [Before (L23061-L23065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23061-L23065)

```diff
-                     function pX(DD, ED) {
-                       let aD = 0;
-                       for (const cD of DD.matchAll(/[.!?](?=\s+[A-Z*"\u201c(\d])/g)) {
-                         if (!(cD.index < ED)) return [aD, cD.index + 1];
-                         aD = cD.index + 1
+                       function Zt(UU, pU) {
+                         let aU = 0;
+                         for (const EU of UU.matchAll(/[.!?](?=\s+[A-Z*"\u201c(\d])/g)) {
+                           if (!(EU.index < pU)) return [aU, EU.index + 1];
+                           aU = EU.index + 1
+                         }
+                         return [aU, UU.length]
```

#### 1433. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23070-L23082` → after: `L24734-L24752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24734-L24752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24734-L24752) · [Before (L23070-L23082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23070-L23082)

```diff
-                     function gX(DD, ED, aD, cD) {
-                       for (let mD = 0; mD < DD.length; mD++) {
-                         if (!ED[mD]) continue;
-                         const kD = UX(DD[mD]);
-                         for (const ED of (0, lk.g)(DD[mD], aD, cD)) {
-                           const DD = ED.index + ED[0].length;
-                           if (!kD.some((aD => {
-                               let [cD, mD] = aD;
-                               return ED.index < mD && DD > cD
-                             }))) return {
-                             line: mD,
-                             index: ED.index,
-                             length: ED[0].length
+                       function xt(UU) {
+                         let pU = !1;
+                         return UU.map(((aU, EU) => ED.test(aU) ? (pU = pr(UU, EU, pU), !1) : !pU && null === pD(aU)))
+                       }
+ 
+                       function zt(UU, pU, aU, EU) {
+                         for (let cU = 0; cU < UU.length; cU++) {
+                           if (!pU[cU]) continue;
+                           const XU = It(UU[cU]);
+                           for (const pU of (0, od.e)(UU[cU], aU, EU)) {
+                             const UU = pU.index + pU[0].length;
+                             if (!XU.some((aU => {
+                                 let [EU, cU] = aU;
+                                 return pU.index < cU && UU > EU
+                               }))) return {
+                               line: cU,
+ ... (3 more added lines; see GitHub link above)
```

#### 1434. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23089-L23091` → after: `L24758-L24760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24758-L24760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24758-L24760) · [Before (L23089-L23091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23089-L23091)

```diff
-                     function ZX(DD) {
-                       return "final" === DD ? "final\\s+wave" : (0, fk.g)(DD)
-                     }
+                       function Bt(UU) {
+                         return "final" === UU ? "final\\s+wave" : (0, kd.j)(UU)
+                       }
```

#### 1435. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23093-L23101` → after: `L24762-L24770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24762-L24770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24762-L24770) · [Before (L23093-L23101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23093-L23101)

```diff
-                     function OX(DD, ED, aD) {
-                       const cD = ZX(ED),
-                         mD = YX(aD),
-                         kD = "[^\\w'\u2019-]+",
-                         TD = `[\\w'\u2019-]+${kD}`,
-                         vD = `(?:['\u2019]s)?${kD}(?:${TD}){0,${hX}}?`,
-                         nD = new RegExp(`(?:^|[^\\w-])${cD}(?![\\w-])${vD}${mD}|${mD}${vD}(?:${TD})?${cD}(?![\\w-])`, "i");
-                       return (0, fk.p)(DD).some((DD => nD.test(DD)))
-                     }
+                       function ut(UU, pU, aU) {
+                         const EU = Bt(pU),
+                           cU = Pt(aU),
+                           XU = "[^\\w'\u2019-]+",
+                           dU = `[\\w'\u2019-]+${XU}`,
+                           HU = `(?:['\u2019]s)?${XU}(?:${dU}){0,${Ft}}?`,
+                           sU = new RegExp(`(?:^|[^\\w-])${EU}(?![\\w-])${HU}${cU}|${cU}${HU}(?:${dU})?${EU}(?![\\w-])`, "i");
+                         return (0, kd.r)(UU).some((UU => sU.test(UU)))
+                       }
```

#### 1436. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23103-L23106` → after: `L24772-L24775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24772-L24775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24772-L24775) · [Before (L23103-L23106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23103-L23106)

```diff
-                     function dX(DD, ED) {
-                       const aD = new RegExp(`\\b(${ED})\\s+\\d+`, "i").exec(DD);
-                       return null === aD ? ED : aD[1]
-                     }
+                       function Yt(UU, pU) {
+                         const aU = new RegExp(`\\b(${pU})\\s+\\d+`, "i").exec(UU);
+                         return null === aU ? pU : aU[1]
+                       }
```

#### 1437. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23108-L23111` → after: `L24777-L24780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24777-L24780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24777-L24780) · [Before (L23108-L23111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23108-L23111)

```diff
-                     function Do(DD) {
-                       var ED;
-                       return (null !== (ED = null === DD || void 0 === DD ? void 0 : DD.ordinals) && void 0 !== ED ? ED : []).filter((DD => /^[a-z]{3,20}$/.test(DD.thing)))
-                     }
+                       function Nt(UU) {
+                         var pU;
+                         return (null !== (pU = null === UU || void 0 === UU ? void 0 : UU.ordinals) && void 0 !== pU ? pU : []).filter((UU => /^[a-z]{3,20}$/.test(UU.thing)))
+                       }
```

#### 1438. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23113-L23146` → after: `L24782-L24817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24782-L24817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24782-L24817) · [Before (L23113-L23146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23113-L23146)

```diff
-                     function Eo(DD, ED) {
-                       let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Set;
-                       const cD = Do(ED);
-                       if (0 === cD.length) return {
-                         markdown: DD,
-                         anchors: []
-                       };
-                       const mD = DD.split("\n"),
-                         kD = function(DD) {
-                           let ED = !1;
-                           return DD.map(((aD, cD) => un.test(aD) ? (ED = uj(DD, cD, ED), !1) : !ED && null === sn(aD)))
-                         }(mD),
-                         TD = [],
-                         vD = new Set;
-                       for (const nD of cD) {
-                         const ED = `${nD.unit}\n${nD.n}`;
- ... (18 more removed lines; see GitHub link above)
+                       function Lt(UU, pU) {
+                         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Set;
+                         const EU = Nt(pU);
+                         if (0 === EU.length) return {
+                           markdown: UU,
+                           anchors: []
+                         };
+                         const cU = UU.split("\n"),
+                           XU = xt(cU),
+                           dU = [],
+                           HU = new Set;
+                         for (const sU of EU) {
+                           const pU = `${sU.unit}\n${sU.n}`;
+                           if (HU.has(pU) || ut(UU, sU.thing, sU.unit)) continue;
+                           const EU = Bt(sU.thing),
+                             hU = new RegExp(`(?:^|[^\\w-])${lt}\\s+(?:the|your)\\s+${qt}$`, "i"),
+ ... (20 more added lines; see GitHub link above)
```

#### 1439. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23148-L23150` → after: `L24819-L24828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24819-L24828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24819-L24828) · [Before (L23148-L23150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23148-L23150)

```diff
-                       return {
-                         markdown: 0 === TD.length ? DD : mD.join("\n"),
-                         anchors: TD
+                       const Gt = /^\s*([-*+]\s+)?[*_]*(target|aim for)\b/i;
+ 
+                       function St(UU) {
+                         const pU = UU.split("\n"),
+                           aU = pU.findIndex((UU => {
+                             const pU = pD(UU);
+                             return null !== pU && mh(pU.text)
+                           })),
+                           EU = -1 === aU ? -1 : pU.findIndex(((UU, pU) => pU > aU && Gt.test(UU)));
+                         return -1 === EU ? pU.length : EU + 1
```

#### 1440. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23152-L23191` → after: `L24830-L24860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24830-L24860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24830-L24860) · [Before (L23152-L23191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23152-L23191)

```diff
-                     }
-                     const ao = /^\s*([-*+]\s+)?[*_]*(target|aim for)\b/i;
- 
-                     function co(DD, ED) {
-                       if (0 === Do(ED).length) return DD;
-                       const aD = [DD.summary, ...DD.sections.map((DD => DD.markdown))],
-                         cD = aD.map((DD => DD.split("\n").length)),
-                         mD = new Set;
-                       let kD = 0;
-                       aD.forEach(((ED, TD) => {
-                         const vD = 0 === TD ? null : DD.sections[TD - 1].key,
-                           nD = "trackNext" === vD ? cD[TD] : "fixFirst" === vD ? function(DD) {
-                             const ED = DD.split("\n"),
-                               aD = ED.findIndex((DD => {
-                                 const ED = sn(DD);
-                                 return null !== ED && kn(ED.text)
- ... (24 more removed lines; see GitHub link above)
+ 
+                       function it(UU, pU) {
+                         if (0 === Nt(pU).length) return UU;
+                         const aU = [UU.summary, ...UU.sections.map((UU => UU.markdown))],
+                           EU = aU.map((UU => UU.split("\n").length)),
+                           cU = new Set;
+                         let XU = 0;
+                         aU.forEach(((pU, dU) => {
+                           const HU = 0 === dU ? null : UU.sections[dU - 1].key,
+                             sU = "trackNext" === HU ? EU[dU] : "fixFirst" === HU ? St(aU[dU]) : 0;
+                           for (let UU = 0; UU < sU; UU++) cU.add(XU + UU);
+                           XU += EU[dU]
+                         }));
+                         const {
+                           markdown: dU,
+                           anchors: HU
+ ... (15 more added lines; see GitHub link above)
```

#### 1441. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23195-L23206` → after: `L24863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24863) · [Before (L23195-L23206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23195-L23206)

```diff
-                     function mo(DD, ED) {
-                       var aD;
-                       const cD = new Map,
-                         mD = null !== (aD = null === DD || void 0 === DD ? void 0 : DD.ordinals) && void 0 !== aD ? aD : [],
-                         kD = new Set(mD.map((DD => {
-                           let {
-                             unit: ED,
-                             n: aD
-                           } = DD;
-                           return `${ED}\n${aD}`
-                         })));
-                       for (const vD of kD) {
+                       function jt(UU, pU) {
```

#### 1442. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23208-L23230` → after: `L24865-L24902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24865-L24902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24865-L24902) · [Before (L23208-L23230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23208-L23230)

```diff
-                         const [DD, aD] = vD.split("\n"), kD = mD.filter((ED => ED.unit === DD && String(ED.n) === aD)), nD = kD.some((DD => {
-                           let {
-                             thing: ED
-                           } = DD;
-                           return "final" === ED
-                         })), sD = kD.map((DD => {
-                           let {
-                             thing: ED
-                           } = DD;
-                           return ED
-                         })).filter((DD => "final" !== DD)), ID = sD.includes("boss") ? "boss" : null !== (TD = sD[0]) && void 0 !== TD ? TD : null;
-                         if ("wave" === DD && "boss" === ID) cD.set(vD, nD ? {
-                           paren: ED("your last wave, with the boss"),
-                           inline: ED("your last wave with the boss")
-                         } : {
-                           paren: ED("your boss wave"),
- ... (7 more removed lines; see GitHub link above)
+                         const EU = new Map,
+                           cU = null !== (aU = null === UU || void 0 === UU ? void 0 : UU.ordinals) && void 0 !== aU ? aU : [],
+                           XU = new Set(cU.map((UU => {
+                             let {
+                               unit: pU,
+                               n: aU
+                             } = UU;
+                             return `${pU}\n${aU}`
+                           })));
+                         for (const HU of XU) {
+                           var dU;
+                           const [UU, aU] = HU.split("\n"), XU = cU.filter((pU => pU.unit === UU && String(pU.n) === aU)), sU = XU.some((UU => {
+                             let {
+                               thing: pU
+                             } = UU;
+                             return "final" === pU
+ ... (22 more added lines; see GitHub link above)
```

#### 1443. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23232-L23235` → after: `L24904-L24905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24904-L24905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24904-L24905) · [Before (L23232-L23235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23232-L23235)

```diff
-                         } else nD && cD.set(vD, {
-                           paren: `${ED("your last")} ${DD}`,
-                           inline: `${ED("your last")} ${DD}`
-                         })
+                         }
+                         return EU
```

#### 1444. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23240-L23343` → after: `L24908-L25005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24908-L25005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L24908-L25005) · [Before (L23240-L23343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23240-L23343)

```diff
-                     function ko(DD, ED) {
-                       let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Set;
-                       return 0 === ED.size ? [...DD] : DD.map((DD => "string" !== typeof DD ? DD : DD.replace(/\b(wave|level|round|stage)\s+(\d+)\b(?![\d.,]\d)(\s*\(|\s*\u2192)?/gi, ((DD, cD, mD, kD) => {
-                         const TD = `${cD.toLowerCase()}\n${mD}`,
-                           vD = ED.get(TD);
-                         return void 0 === vD || aD.has(TD) || null !== kD && void 0 !== kD && kD.includes("\u2192") ? DD : (aD.add(TD), void 0 === kD ? `${cD} ${mD} (${vD.paren})` : `${cD} ${mD}, ${vD.inline}${kD}`)
-                       }))))
-                     }
-                     const To = [{
-                         topic: "startMoney",
-                         phrase: /\b(?:start(?:ing)?\s+(?:coins|gold|money|cash)|(?:coins|gold|money|cash)\s+(?:at|from)\s+the\s+start)\b/i,
-                         constant: /(?:^|\.)start(?:ing)?_?(?:coins|gold|money|cash|currency)$/i
-                       }, {
-                         topic: "break",
-                         phrase: /\b(?:(?:the|each|longer|shorter|wave|shop)\s+breaks?|breaks?\s+time)(?:\s+time)?(?:\s+between\s+waves)?\b(?!\s+(?:the|a|an|blocks?|it|them)\b)/i,
-                         constant: /(?:^|[._])BREAK(?:_[A-Z\d]+)*_(?:TIME|SECS?|SECONDS|MS|MILLIS|DURATION|LENGTH)$/,
- ... (88 more removed lines; see GitHub link above)
+                       function et(UU, pU) {
+                         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Set;
+                         return 0 === pU.size ? [...UU] : UU.map((UU => "string" !== typeof UU ? UU : UU.replace(/\b(wave|level|round|stage)\s+(\d+)\b(?![\d.,]\d)(\s*\(|\s*\u2192)?/gi, ((UU, EU, cU, XU) => {
+                           const dU = `${EU.toLowerCase()}\n${cU}`,
+                             HU = pU.get(dU);
+                           return void 0 === HU || aU.has(dU) || null !== XU && void 0 !== XU && XU.includes("\u2192") ? UU : (aU.add(dU), void 0 === XU ? `${EU} ${cU} (${HU.paren})` : `${EU} ${cU}, ${HU.inline}${XU}`)
+                         }))))
+                       }
+                       const Qt = [{
+                           topic: "startMoney",
+                           phrase: /\b(?:start(?:ing)?\s+(?:coins|gold|money|cash)|(?:coins|gold|money|cash)\s+(?:at|from)\s+the\s+start)\b/i,
+                           constant: /(?:^|\.)start(?:ing)?_?(?:coins|gold|money|cash|currency)$/i
+                         }, {
+                           topic: "break",
+                           phrase: /\b(?:(?:the|each|longer|shorter|wave|shop)\s+breaks?|breaks?\s+time)(?:\s+time)?(?:\s+between\s+waves)?\b(?!\s+(?:the|a|an|blocks?|it|them)\b)/i,
+                           constant: /(?:^|[._])BREAK(?:_[A-Z\d]+)*_(?:TIME|SECS?|SECONDS|MS|MILLIS|DURATION|LENGTH)$/,
+ ... (82 more added lines; see GitHub link above)
```

#### 1445. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23345-L23347` → after: `L25007-L25011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25007-L25011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25007-L25011) · [Before (L23345-L23347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23345-L23347)

```diff
-                     function uo(DD, ED) {
-                       return new RegExp(`(?:^|\\W)${(0,fk.g)(ED)}(?![\\w])`).test(DD)
-                     }
+                       function yt(UU, pU) {
+                         const aU = (0, kd.j)(pU);
+                         return new RegExp(`\\b(?:from|is|currently|now)\\s+${aU}(?![\\d.,]*\\d)|(?:^|[^\\d.,])${aU}(?:\\s*(?:seconds?|secs?|ms|milliseconds?|coins|gold))?\\s*(?:to|->|\u2192)\\s*\\d`, "i").test(UU.replace(/(\d),(?=\d{3}\b)/g, "$1"))
+                       }
+                       const kt = /\b(?:add|adding|introduce|introducing|create|creating|new|extra|another|second|mid-[\w-]+)\s+(?:(?:an?|the)\s+)?(?:[\w-]+\s+){0,2}$/i;
```

#### 1446. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23349-L23352` → after: `L25013-L25015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25013-L25015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25013-L25015) · [Before (L23349-L23352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23349-L23352)

```diff
-                     function yo(DD) {
-                       const ED = DD.split(".").pop();
-                       return [DD.toLowerCase(), ...ED !== DD && /_|[a-z][A-Z]/.test(ED) ? [ED.toLowerCase()] : []]
-                     }
+                       function ot(UU, pU) {
+                         return new RegExp(`(?:^|\\W)${(0,kd.j)(pU)}(?![\\w])`).test(UU)
+                       }
```

#### 1447. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23354-L23371` → after: `L25017-L25030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25017-L25030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25017-L25030) · [Before (L23354-L23371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23354-L23371)

```diff
-                     function So(DD) {
-                       const ED = DD.constants.flatMap((DD => {
-                           let {
-                             name: ED
-                           } = DD;
-                           return yo(ED)
-                         })),
-                         aD = RI(DD);
-                       return To.flatMap((cD => {
-                         let {
-                           topic: mD,
-                           phrase: kD,
-                           keep: TD,
-                           constant: vD,
-                           notConstant: nD
-                         } = cD;
- ... (2 more removed lines; see GitHub link above)
+                       function gt(UU) {
+                         const pU = UU.split(".").pop();
+                         return [UU.toLowerCase(), ...pU !== UU && /_|[a-z][A-Z]/.test(pU) ? [pU.toLowerCase()] : []]
+                       }
+ 
+                       function mt(UU) {
+                         const pU = UU.constants.flatMap((UU => {
+                             let {
+                               name: pU
+                             } = UU;
+                             return gt(pU)
+                           })),
+                           aU = zA(UU);
+                         return Qt.flatMap((EU => {
```

#### 1448. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23373` → after: `L25032-L25036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25032-L25036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25032-L25036) · [Before (L23373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23373)

```diff
-                             name: cD
+                             topic: cU,
+                             phrase: XU,
+                             keep: dU,
+                             constant: HU,
+                             notConstant: sU
```

#### 1449. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23375-L23399` → after: `L25038-L25067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25038-L25067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25038-L25067) · [Before (L23375-L23399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23375-L23399)

```diff
-                           const mD = uR(cD);
-                           return vD.test(mD) && !(null !== (ED = null === nD || void 0 === nD ? void 0 : nD.test(mD)) && void 0 !== ED && ED) && !aD.has(cD)
-                         }));
-                         if (1 !== sD.length || !vo.test(sD[0].value.trim())) return [];
-                         const {
-                           name: ID,
-                           value: uD
-                         } = sD[0], yD = ID.split(".").pop(), SD = /(?:ms|millis?)$/i.test(yD) || /\*\s*1000$/.test(uD) ? FR(/ms$/i.test(yD) ? yD : `${yD}_MS`, uD.trim()) : null, CD = null === SD ? null : /^[\d.]+/.exec(SD)[0];
-                         return [{
-                           kind: "tuning",
-                           topic: mD,
-                           phrase: kD,
-                           keep: TD,
-                           known: yo(ID),
-                           rewrite: (DD, aD, cD) => {
-                             const mD = cD.toLowerCase();
- ... (9 more removed lines; see GitHub link above)
+                           const hU = UU.constants.filter((UU => {
+                             var pU;
+                             let {
+                               name: EU
+                             } = UU;
+                             const cU = Ne(EU);
+                             return HU.test(cU) && !(null !== (pU = null === sU || void 0 === sU ? void 0 : sU.test(cU)) && void 0 !== pU && pU) && !aU.has(EU)
+                           }));
+                           if (1 !== hU.length || !tt.test(hU[0].value.trim())) return [];
+                           const {
+                             name: DU,
+                             value: vU
+                           } = hU[0], AU = DU.split(".").pop(), nU = /(?:ms|millis?)$/i.test(AU) || /\*\s*1000$/.test(vU) ? ie(/ms$/i.test(AU) ? AU : `${AU}_MS`, vU.trim()) : null, MU = null === nU ? null : /^[\d.]+/.exec(nU)[0];
+                           return [{
+                             kind: "tuning",
+                             topic: cU,
+ ... (14 more added lines; see GitHub link above)
```

#### 1450. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23401-L23402` → after: `L25069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25069) · [Before (L23401-L23402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23401-L23402)

```diff
-                     function jo(DD, ED) {
-                       const aD = function(DD, ED) {
+                       function UJ(UU, pU) {
```

#### 1451. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23404` → after: `L25071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25071) · [Before (L23404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23404)

```diff
-                         const cD = null !== (aD = DD.calls) && void 0 !== aD ? aD : null;
+                         const EU = null !== (aU = UU.calls) && void 0 !== aU ? aU : null;
```

#### 1452. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23446-L23456` → after: `L25113-L25137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25113-L25137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25113-L25137) · [Before (L23446-L23456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23446-L23456)

```diff
-                       }(DD, ED);
-                       if (null === aD) return [];
-                       const cD = DD => DD.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[_-]+/g, " ").trim().toLowerCase();
-                       return Co.split("|").flatMap((DD => {
-                         const ED = aD.filter((ED => {
-                             let {
-                               name: aD
-                             } = ED;
-                             return cD(aD).split(/\s+/).pop() === DD
-                           })),
-                           mD = [...new Set(ED.map((DD => {
+                       }
+ 
+                       function pJ(UU, pU) {
+                         const aU = UJ(UU, pU);
+                         if (null === aU) return [];
+                         const EU = UU => UU.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[_-]+/g, " ").trim().toLowerCase();
+                         return wt.split("|").flatMap((UU => {
+                           const pU = aU.filter((pU => {
+                               let {
+                                 name: aU
+                               } = pU;
+                               return EU(aU).split(/\s+/).pop() === UU
+                             })),
+                             cU = [...new Set(pU.map((UU => {
+                               let {
+                                 name: pU
+ ... (9 more added lines; see GitHub link above)
```

#### 1453. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23458` → after: `L25139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25139) · [Before (L23458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23458)

```diff
-                               name: ED
+                               onBuying: pU
```

#### 1454. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23460-L23467` → after: `L25141-L25196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25141-L25196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25141-L25196) · [Before (L23460-L23467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23460-L23467)

```diff
-                             return cD(ED)
-                           })))];
-                         if (1 !== mD.length) return [];
-                         const {
-                           name: kD
-                         } = ED[0];
-                         if (!/^[A-Za-z][A-Za-z' -]{2,30}$/.test(kD) || kD.trim().split(/\s+/).length < 2) return [];
-                         const TD = ED.some((DD => {
+                             return pU
+                           }));
+                           return [{
+                             kind: "item",
+                             topic: UU,
+                             phrase: new RegExp(`\\b(?:the|your|their|a|an)\\s+(?:(?:free|starter|starting)\\s+)?${UU}\\b(?!\\s*-)`, "i"),
+                             known: [XU.toLowerCase()],
+                             rewrite: (UU, pU) => {
+                               if (Ot.test(pU) && !dU) return null;
+                               const aU = UU.split(/\s+/),
+                                 EU = aU[0],
+                                 cU = aU.slice(1, -1),
+                                 HU = /^an?$/i.test(EU),
+                                 sU = cU.length > 0 ? cU[0] : XU,
+                                 hU = HU ? /^[aeiou]/i.test(sU) ? "an" : "a" : EU;
+                               return [/^[A-Z]/.test(EU) ? `${hU[0].toUpperCase()}${hU.slice(1)}` : hU, ...cU, XU].join(" ")
+ ... (40 more added lines; see GitHub link above)
```

#### 1455. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23469` → after: `L25198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25198) · [Before (L23469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23469)

```diff
-                             onBuying: ED
+                             eventType: pU
```

#### 1456. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23471` → after: `L25200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25200) · [Before (L23471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23471)

```diff
-                           return ED
+                           return /wave/i.test(pU)
```

#### 1457. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23473-L23492` → after: `L25202-L25219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25202-L25219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25202-L25219) · [Before (L23473-L23492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23473-L23492)

```diff
-                         return [{
-                           kind: "item",
-                           topic: DD,
-                           phrase: new RegExp(`\\b(?:the|your|their|a|an)\\s+(?:(?:free|starter|starting)\\s+)?${DD}\\b(?!\\s*-)`, "i"),
-                           known: [kD.toLowerCase()],
-                           rewrite: (DD, ED) => {
-                             if (Fo.test(ED) && !TD) return null;
-                             const aD = DD.split(/\s+/),
-                               cD = aD[0],
-                               mD = aD.slice(1, -1),
-                               vD = /^an?$/i.test(cD),
-                               nD = mD.length > 0 ? mD[0] : kD,
-                               sD = vD ? /^[aeiou]/i.test(nD) ? "an" : "a" : cD;
-                             return [/^[A-Z]/.test(cD) ? `${sD[0].toUpperCase()}${sD.slice(1)}` : sD, ...mD, kD].join(" ")
-                           }
-                         }]
- ... (4 more removed lines; see GitHub link above)
+                         if (1 === sU.length && "wave" !== sU[0].eventType.toLowerCase() && /^[\w-]+$/.test(sU[0].eventType)) {
+                           const {
+                             eventType: UU,
+                             values: pU
+                           } = sU[0];
+                           EU.push({
+                             kind: "step",
+                             topic: "wave",
+                             phrase: /\b(?:reach(?:es|ed|ing)?|get(?:s|ting)?\s+to|mak(?:e|es|ing)\s+it\s+to|surviv(?:e|es|ed|ing))\s+wave\s+(\d+)\b/i,
+                             known: [UU.toLowerCase()],
+                             rewrite: aU => {
+                               const EU = /(\d+)$/.exec(aU)[1];
+                               return pU.includes(EU) ? `${aU} (logged as \`${UU}: ${EU}\`)` : null
+                             }
+                           })
+                         }
+ ... (2 more added lines; see GitHub link above)
```

#### 1458. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23494-L23502` → after: `L25221-L25264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25221-L25264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25221-L25264) · [Before (L23494-L23502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23494-L23502)

```diff
-                     function bo(DD, ED) {
-                       const aD = kR(DD, ED),
-                         cD = [],
-                         mD = DD => {
-                           const ED = aD.filter((ED => {
-                             let {
-                               eventType: aD
-                             } = ED;
-                             return DD.test(aD)
+                       function XJ(UU, pU) {
+                         const aU = ye(UU);
+                         for (const EU of (0, od.e)(UU, new RegExp(pU.phrase.source, "gi"), pU.keep)) {
+                           const cU = EU.index,
+                             XU = cU + EU[0].length,
+                             dU = UU.slice(XU);
+                           if (aU.some((UU => {
+                               let [pU, aU] = UU;
+                               return cU < aU && XU > pU
+                             })) || /^[\s*_]*[("\u201c'`[]/.test(dU) || Jt.test(dU)) continue;
+                           const HU = pU.rewrite(EU[0], UU.slice(0, cU), UU);
+                           if (null !== HU && HU !== EU[0]) return `${UU.slice(0,cU)}${HU}${UU.slice(XU)}`
+                         }
+                         return null
+                       }
+ 
+ ... (28 more added lines; see GitHub link above)
```

#### 1459. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23504-L23508` → after: `L25266-L25292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25266-L25292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25266-L25292) · [Before (L23504-L23508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23504-L23508)

```diff
-                           return 1 === ED.length && 0 === ED[0].values.length ? ED[0].eventType : null
-                         },
-                         kD = DD => {
-                           const ED = DD.toLowerCase();
-                           return [`\`${ED}\``, `${ED}:`, `"${ED}"`, `${ED} event`]
+                         return {
+                           texts: HU,
+                           quotes: dU
+                         }
+                       }
+ 
+                       function HJ(UU, pU) {
+                         return Oh(UU, (UU => {
+                           const {
+                             texts: aU,
+                             quotes: EU
+                           } = dJ(UU, pU, 1);
+                           return {
+                             texts: aU,
+                             isChanged: EU.length > 0
+                           }
+ ... (11 more added lines; see GitHub link above)
```

#### 1460. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23510-L23544` → after: `L25294-L25340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25294-L25340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25294-L25340) · [Before (L23510-L23544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23510-L23544)

```diff
-                         TD = mD(Vo);
-                       null !== TD && cD.push({
-                         kind: "step",
-                         topic: "finish",
-                         phrase: /\b(?:(?:finish(?:es|ed|ing)?|complet(?:e|es|ed|ing)|beat(?:s|ing)?)\s+(?:the|your)\s+(?:parkour|course|obby|map|level|run)|(?:reach(?:es|ed|ing)?|get(?:s|ting)?\s+to|cross(?:es|ed|ing)?|mak(?:e|es|ing)\s+it\s+to)\s+the\s+(?:end|finish(?:\s+(?:line … [truncated]
-                         known: kD(TD),
-                         rewrite: DD => `${DD} (logged as \`${TD}\`)`
-                       });
-                       const vD = mD(eo);
-                       null !== vD && cD.push({
-                         kind: "step",
-                         topic: "escape",
-                         phrase: /\bescap(?:e|es|ed|ing)\s+(?:from\s+)?the\s+(?:school|manor|house|building|prison|jail|room|map|maze|castle|mansion|dungeon|lab|facility|hotel|teacher|monster)\b/i,
-                         known: kD(vD),
-                         rewrite: DD => `${DD} (logged as \`${vD}\`)`
-                       });
- ... (19 more removed lines; see GitHub link above)
+                         KJ = /\b(?:move[sd]?|moving|change[sd]?|changing|set|setting|shift\w*|relocat\w*|pick\w*|choose)\b[^.\n]{0,30}?\b(?:spawn|start|position|spot)\b|\b(?:new|different|another|better)\s+(?:spawn|start|position|spot)\b|\b(?:spawn|start)(?:\s+(?:point|area|spot| … [truncated]
+                         VJ = /\binstead\s+of\s+(?:at\s+)?(?:the\s+)?(?:spawn|start|lobby)\b|\b(?:at|to|from|on)\s+(?:the\s+|their\s+|its\s+|a\s+)?(?:last\s+|latest\s+|nearest\s+|next\s+|saved\s+)?(?:checkpoints?|stages?|levels?|zones?)\b/i,
+                         bJ = /\bhot\s?spots?\b|\bwhere\s+(?:most\s+)?(?:players\s+)?(?:die|died|fall|fell)\b|\bdeath\s+(?:spot|area|zone)\b/i,
+                         CJ = /\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi,
+                         rJ = /escape|finish|win|won|complete|exit|goal/i,
+                         TJ = /^\s*[A-Za-z_$][\w$]*\s*===?\s*["']([^"']+)["']\s*$/,
+                         fJ = /"[^"\n]*"|\u201c[^\u201d\n]*\u201d/g,
+                         WJ = /"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`[^`\n]*`/g;
+ 
+                       function qJ(UU) {
+                         return UU.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z]+/).filter((UU => "" !== UU))
+                       }
+ 
+                       function lJ(UU, pU) {
+                         const aU = qJ(UU),
+                           EU = aU.some((UU => "spawn" === UU || "respawn" === UU || pU && "start" === UU));
+ ... (31 more added lines; see GitHub link above)
```

#### 1461. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23546` → after: `L25342-L25359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25342-L25359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25342-L25359) · [Before (L23546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23546)

```diff
-                         })
+                           of [...null !== (EU = UU.messages) && void 0 !== EU ? EU : [], ...null !== (cU = UU.calls) && void 0 !== cU ? cU : []]) {
+                           var EU, cU;
+                           void 0 !== XU && pU.push({
+                             text: XU,
+                             owner: dU.split(">").pop().trim(),
+                             condition: null
+                           })
+                         }
+                         for (const XU of UU.constants) pU.push({
+                           text: `${XU.name} = ${XU.value}`,
+                           owner: null,
+                           condition: null
+                         }), void 0 !== XU.usedIn && pU.push({
+                           text: XU.usedIn,
+                           owner: null,
+                           condition: null
+ ... (2 more added lines; see GitHub link above)
```

#### 1462. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23551-L23562` → after: `L25362-L25387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25362-L25387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25362-L25387) · [Before (L23551-L23562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23551-L23562)

```diff
-                     function Wo(DD, ED) {
-                       const aD = WR(DD);
-                       for (const cD of (0, lk.g)(DD, new RegExp(ED.phrase.source, "gi"), ED.keep)) {
-                         const mD = cD.index,
-                           kD = mD + cD[0].length,
-                           TD = DD.slice(kD);
-                         if (aD.some((DD => {
-                             let [ED, aD] = DD;
-                             return mD < aD && kD > ED
-                           })) || /^[\s*_]*[("\u201c'`[]/.test(TD) || no.test(TD)) continue;
-                         const vD = ED.rewrite(cD[0], DD.slice(0, mD), DD);
-                         if (null !== vD && vD !== cD[0]) return `${DD.slice(0,mD)}${vD}${DD.slice(kD)}`
+                       function PJ(UU) {
+                         const pU = new Map,
+                           aU = new Map;
+                         for (const {
+                             name: XU,
+                             value: dU
+                           }
+                           of UU.constants) {
+                           var EU, cU;
+                           const UU = /^(.*?)[_.]?([XYZxyz])$/.exec(XU);
+                           if (null === UU || "" === UU[1] || !new RegExp(`^${sJ}$`).test(dU)) continue;
+                           const HU = null !== (EU = pU.get(UU[1])) && void 0 !== EU ? EU : {};
+                           HU[UU[2].toLowerCase()] = dU, pU.set(UU[1], HU), aU.set(UU[1], [...null !== (cU = aU.get(UU[1])) && void 0 !== cU ? cU : [], XU])
+                         }
+                         return [...pU.entries()].flatMap((UU => {
+                           let [pU, {
+ ... (10 more added lines; see GitHub link above)
```

#### 1463. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23567-L23578` → after: `L25390-L25401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25390-L25401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25390-L25401) · [Before (L23567-L23578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23567-L23578)

```diff
-                     function wo(DD, ED) {
-                       return vn(DD, (DD => {
-                         const {
-                           texts: aD,
-                           quotes: cD
-                         } = function(DD, ED) {
-                           let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-                           const cD = DD.join("\n").toLowerCase(),
-                             mD = ED.filter((DD => !DD.known.some((DD => uo(cD, DD)))));
-                           if (0 === mD.length) return {
-                             texts: [...DD],
-                             quotes: []
+                       function IJ(UU) {
+                         const pU = new Set,
+                           aU = new Map,
+                           EU = (UU, pU, EU) => {
+                             if (null !== UU) {
+                               var cU;
+                               const XU = null !== (cU = aU.get(UU)) && void 0 !== cU ? cU : new Map;
+                               XU.has(RJ(pU)) || XU.set(RJ(pU), {
+                                 position: pU,
+                                 from: EU
+                               }), aU.set(UU, XU)
+                             }
```

#### 1464. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23580-L23603` → after: `L25403-L25430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25403-L25430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25403-L25430) · [Before (L23580-L23603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23580-L23603)

```diff
-                           const kD = new Set,
-                             TD = [],
-                             vD = DD.map(((DD, ED) => {
-                               const cD = ED < aD;
-                               let vD = !1;
-                               return DD.split("\n").map((DD => {
-                                 if (/^\s*(?:```|~~~)/.test(DD)) return vD = !vD, DD;
-                                 if (vD || /^\s*#/.test(DD) || /^\s*(?:[-*+]\s+)?(?:\*\*)?(?:Where|Target)\b/i.test(DD)) return DD;
-                                 let ED = DD;
-                                 for (const aD of mD) {
-                                   const DD = kD.has(aD) ? null : Wo(ED, aD);
-                                   null !== DD && (kD.add(aD), cD || (TD.push({
-                                     kind: aD.kind,
-                                     topic: aD.topic,
-                                     from: ED,
-                                     to: DD
- ... (8 more removed lines; see GitHub link above)
+                         for (const {
+                             text: cU,
+                             owner: XU,
+                             condition: dU
+                           }
+                           of FJ(UU)) {
+                           for (const EU of (0, od.e)(cU, hJ, DJ)) pU.add(RJ([EU[1], EU[2], EU[3]]));
+                           const UU = new RegExp(vJ.source).exec(cU),
+                             aU = nJ.exec(cU),
+                             HU = null !== UU && [UU[3], UU[5], UU[7]].every((UU => !/^[xyz]$/.test(UU))),
+                             sU = null !== UU && HU ? {
+                               position: [UU[3], UU[5], UU[7]],
+                               test: `${null!==dU&&void 0!==dU?dU:""} ${cU.slice(0,UU.index)}`,
+                               kind: "teleport"
+                             } : null !== aU ? {
+                               position: [aU[2], aU[3], aU[4]],
+ ... (12 more added lines; see GitHub link above)
```

#### 1465. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23605` → after: `L25432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25432) · [Before (L23605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23605)

```diff
-                         }(DD, ED, 1);
+                           of PJ(UU)) pU.add(RJ(cU)), EU(XU, cU, dU);
```

#### 1466. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23607-L23608` → after: `L25434-L25435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25434-L25435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25434-L25435) · [Before (L23607-L23608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23607-L23608)

```diff
-                           texts: aD,
-                           isChanged: cD.length > 0
+                           known: pU,
+                           places: aU
```

#### 1467. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23610-L23637` → after: `L25437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25437) · [Before (L23610-L23637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23610-L23637)

```diff
-                       }))
-                     }
-                     const Mo = String.raw`-?\d+(?:\.\d+)?`,
-                       Ao = new RegExp(String.raw`(${Mo})\s*,\s*(${Mo})\s*,\s*(${Mo})(?![\w.])`, "g"),
-                       Po = (0, lk.j)("\\w."),
-                       No = new RegExp(String.raw`(\bapi\s*\.\s*setPosition\s*\(\s*[A-Za-z_$][\w$.[\]]*\s*,\s*)(\[\s*)?(${Mo}|x)(\s*,\s*)(${Mo}|y)(\s*,\s*)(${Mo}|z)(\s*\]?\s*\))`, "g"),
-                       Go = new RegExp(String.raw`(\bapi\s*\.\s*setBlock\s*\(\s*)(\[\s*)?(${Mo}|x)(\s*,\s*)(${Mo}|y)(\s*,\s*)(${Mo}|z)(\s*\]?\s*,)`, "g"),
-                       to = new RegExp(String.raw`^(.*?)\breturn\s*\[\s*(${Mo})\s*,\s*(${Mo})\s*,\s*(${Mo})\s*\]`),
-                       Ko = {
-                         spawn: /\b(?:re)?spawn(?:s|ed|ing)?\b|\bstart(?:ing)?\s+(?:point|spot|area|position)\b|\bthe start\b(?!\s+of\s+(?:(?:each|every|a|the|their|your)\s+)?(?:new\s+)?(?:rounds?|games?|matche?s?|waves?|turns?|sessions?|plays?)\b)/i,
-                         lobby: /\blobby\b/i
-                       },
-                       Ho = /\b(?:move[sd]?|moving|change[sd]?|changing|set|setting|shift\w*|relocat\w*|pick\w*|choose)\b[^.\n]{0,30}?\b(?:spawn|start|position|spot)\b|\b(?:new|different|another|better)\s+(?:spawn|start|position|spot)\b|\b(?:spawn|start)(?:\s+(?:point|area|spot|po … [truncated]
-                       Qo = /\binstead\s+of\s+(?:at\s+)?(?:the\s+)?(?:spawn|start|lobby)\b|\b(?:at|to|from|on)\s+(?:the\s+|their\s+|its\s+|a\s+)?(?:last\s+|latest\s+|nearest\s+|next\s+|saved\s+)?(?:checkpoints?|stages?|levels?|zones?)\b/i,
-                       ro = /\bhot\s?spots?\b|\bwhere\s+(?:most\s+)?(?:players\s+)?(?:die|died|fall|fell)\b|\bdeath\s+(?:spot|area|zone)\b/i,
-                       qo = /\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi,
- ... (12 more removed lines; see GitHub link above)
+                       }
```

#### 1468. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23639-L23641` → after: `L25439-L25447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25439-L25447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25439-L25447) · [Before (L23639-L23641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23639-L23641)

```diff
-                     function Lo(DD) {
-                       return DD.map((DD => String(Number(DD)))).join(",")
-                     }
+                       function ZJ(UU) {
+                         return [...IJ(UU).places.entries()].flatMap((UU => {
+                           let [pU, aU] = UU;
+                           return 1 === aU.size ? [{
+                             place: pU,
+                             ...[...aU.values()][0]
+                           }] : []
+                         }))
+                       }
```

#### 1469. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23643-L23683` → after: `L25449-L25454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25449-L25454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25449-L25454) · [Before (L23643-L23683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23643-L23683)

```diff
-                     function xo(DD) {
-                       const ED = new Set,
-                         aD = new Map,
-                         cD = (DD, ED, cD) => {
-                           if (null !== DD) {
-                             var mD;
-                             const kD = null !== (mD = aD.get(DD)) && void 0 !== mD ? mD : new Map;
-                             kD.has(Lo(ED)) || kD.set(Lo(ED), {
-                               position: ED,
-                               from: cD
-                             }), aD.set(DD, kD)
-                           }
-                         };
-                       for (const {
-                           text: mD,
-                           owner: kD,
- ... (25 more removed lines; see GitHub link above)
+                       function xJ(UU, pU, aU, EU) {
+                         var cU, XU, dU, HU;
+                         if (new RegExp(String.raw`\b(?:const|let|var)\s+(?:\[[^\]]*\b${UU}\b|\{[^}]*\b${UU}\b|${UU}\b)|\(([^()]*\b)?${UU}\b[^()]*\)\s*=>`).test(pU)) return !0;
+                         const sU = new Set(null !== (cU = aU.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== cU ? cU : []),
+                           hU = [...null !== (XU = EU.messages) && void 0 !== XU ? XU : [], ...null !== (dU = EU.calls) && void 0 !== dU ? dU : []].flatMap((UU => {
+                             let {
```

#### 1470. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23686-L23759` → after: `L25457-L25463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25457-L25463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25457-L25463) · [Before (L23686-L23759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23686-L23759)

```diff
-                             }
-                             of [...null !== (cD = DD.messages) && void 0 !== cD ? cD : [], ...null !== (mD = DD.calls) && void 0 !== mD ? mD : []]) {
-                             var cD, mD;
-                             void 0 !== kD && ED.push({
-                               text: kD,
-                               owner: TD.split(">").pop().trim(),
-                               condition: null
-                             })
-                           }
-                           for (const kD of DD.constants) ED.push({
-                             text: `${kD.name} = ${kD.value}`,
-                             owner: null,
-                             condition: null
-                           }), void 0 !== kD.usedIn && ED.push({
-                             text: kD.usedIn,
-                             owner: null,
- ... (58 more removed lines; see GitHub link above)
+                             } = UU;
+                             return void 0 !== pU && aU.includes(pU) ? EU.split(">").map((UU => UU.trim())) : []
+                           }));
+                         return [...EU.callbacks, ...null !== (HU = EU.functions) && void 0 !== HU ? HU : []].some((pU => {
+                           var aU, EU, cU;
+                           return (sU.has(pU.name) || hU.includes(pU.name)) && ((null !== (aU = pU.params) && void 0 !== aU ? aU : []).includes(UU) || (null !== (EU = null === (cU = pU.body) || void 0 === cU ? void 0 : cU.locals) && void 0 !== EU ? EU : []).includes(UU))
+                         }))
```

#### 1471. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23763-L23793` → after: `L25466-L25469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25466-L25469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25466-L25469) · [Before (L23763-L23793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23763-L23793)

```diff
-                     function io(DD) {
-                       return [...xo(DD).places.entries()].flatMap((DD => {
-                         let [ED, aD] = DD;
-                         return 1 === aD.size ? [{
-                           place: ED,
-                           ...[...aD.values()][0]
-                         }] : []
-                       }))
-                     }
- 
-                     function zo(DD, ED, aD, cD) {
-                       var mD, kD, TD, vD;
-                       if (new RegExp(String.raw`\b(?:const|let|var)\s+(?:\[[^\]]*\b${DD}\b|\{[^}]*\b${DD}\b|${DD}\b)|\(([^()]*\b)?${DD}\b[^()]*\)\s*=>`).test(ED)) return !0;
-                       const nD = new Set(null !== (mD = aD.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== mD ? mD : []),
-                         sD = [...null !== (kD = cD.messages) && void 0 !== kD ? kD : [], ...null !== (TD = cD.calls) && void 0 !== TD ? TD : []].flatMap((DD => {
-                           let {
- ... (15 more removed lines; see GitHub link above)
+                       function zJ(UU) {
+                         const pU = Math.floor(wK / 2);
+                         return [String(UU.x + pU), String(UU.y), String(UU.z + pU)]
+                       }
```

#### 1472. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23795-L23799` → after: `L25471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25471) · [Before (L23795-L23799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23795-L23799)

```diff
-                     function ho(DD, ED, aD, cD, mD, kD, TD) {
-                       const {
-                         known: vD,
-                         places: nD
-                       } = xo(cD), sD = function(DD, ED) {
+                       function BJ(UU, pU) {
```

#### 1473. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23862-L23917` → after: `L25487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25487) · [Before (L23862-L23917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L23862-L23917)

```diff
-                     function Yo(DD, ED, aD, cD) {
-                       const mD = new RegExp(String.raw`\bthe\s+(?:${cD.join("|")})\b`, "gi");
-                       return DD.replace(ED ? Xo : Ro, (DD => DD.replace(mD, (DD => {
-                         const ED = `the ${aD}`;
-                         return DD === DD.toUpperCase() ? ED.toUpperCase() : /^The/.test(DD) ? `T${ED.slice(1)}` : ED
-                       }))))
-                     }
- 
-                     function Uo(DD, ED, aD, cD) {
-                       var mD;
-                       let kD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : [];
-                       const TD = {
-                         markdown: DD,
-                         swaps: []
-                       };
-                       if (null === ED || void 0 === ED) return TD;
- ... (40 more removed lines; see GitHub link above)
+                       function uJ(UU) {
```

#### 1474. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24139-L24176` → after: `L25496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25496) · [Before (L24139-L24176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L24139-L24176)

```diff
-                     function rL(DD, ED, aD, cD, mD) {
-                       const kD = [...DD.matchAll(/`[^`\n]*`/g)].map((DD => ({
-                         start: DD.index,
-                         end: DD.index + DD[0].length
-                       })));
-                       let TD = "",
-                         vD = 0;
-                       for (const yD of DD.matchAll(VL)) {
-                         var nD, sD, ID, uD;
-                         const [SD, CD, FD, jD, VD] = yD, eD = yD.index, bD = eD + SD.length;
-                         if (kD.some((DD => eD < DD.end && bD > DD.start))) continue;
-                         const WD = UA(DD, eD),
-                           wD = /^drop/i.test(jD) && void 0 === CD && void 0 === FD && PL.test(DD.slice(0, eD)),
-                           MD = void 0 === CD && void 0 === FD ? bL.exec(DD.slice(0, eD)) : null;
-                         if (wD || null === MD && AL.test(WD)) continue;
-                         const AD = DD.slice(bD),
- ... (22 more removed lines; see GitHub link above)
+                       function YJ(UU, pU, aU, EU, cU, XU, dU) {
```

#### 1475. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24178-L24200` → after: `L25498-L25517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25498-L25517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25498-L25517) · [Before (L24178-L24200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L24178-L24200)

```diff
-                           matched: qD,
-                           betweenEnd: BD
-                         } = KD.find((DD => {
-                           let {
-                             step: ED
-                           } = DD;
-                           return ED === rD
-                         })), JD = GL(NL(null === CD || void 0 === CD ? void 0 : CD.toLowerCase(), FD, jD), cD), RD = eD + SD.indexOf(jD) - (null !== (ID = null === MD || void 0 === MD || null === (uD = MD[1]) || void 0 === uD ? void 0 : uD.length) && void 0 !== ID ? ID : 0);
-                         let XD = `${JD} `,
-                           oD = bD + PD.length,
-                           LD = bD + PD.length + qD.length;
-                         if (null !== BD) XD = `${JD} ${BD.text} after ${ND.slice(0,qD.length)}`, oD = bD + PD.length + qD.length + BD.length, LD = oD;
-                         else if (!GD) {
-                           const DD = AD.slice(0, PD.length + qD.length),
-                             ED = ND.slice(qD.length),
-                             aD = /^\s*,?\s*(?:but\s+)?before\s+(?:(?:reaching|seeing|getting\s+to|hitting)\s+)?/i.exec(ED),
- ... (7 more removed lines; see GitHub link above)
+                           known: HU,
+                           places: sU
+                         } = IJ(EU), hU = BJ(aU, XU), DU = Object.keys(MJ).filter((UU => MJ[UU].test(aU))), vU = sU.get(DU[0]), AU = null === hU ? gj(aU, dU) : null, nU = null !== hU ? {
+                           pattern: AJ,
+                           position: zJ(hU),
+                           source: "hotspot"
+                         } : 1 !== DU.length || void 0 === vU || 1 !== vU.size || KJ.test(aU) || VJ.test(aU) ? null !== AU ? {
+                           pattern: AJ,
+                           position: AU.position,
+                           source: "event",
+                           event: AU.place
+                         } : null : {
+                           pattern: vJ,
+                           position: [...vU.values()][0].position,
+                           source: "code"
+                         };
+ ... (4 more added lines; see GitHub link above)
```

#### 1476. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24202-L24234` → after: `L25519-L25527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25519-L25527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25519-L25527) · [Before (L24202-L24234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L24202-L24234)

```diff
-                         const xD = DD.slice(LD);
-                         wL.test(xD) || (mD.push({
-                           from: DD.slice(RD, oD),
-                           to: XD
-                         }), TD += DD.slice(vD, RD) + XD, vD = oD)
-                       }
-                       return function(DD, ED, aD, cD, mD) {
-                         const kD = [...DD.matchAll(/`[^`\n]*`/g)].map((DD => ({
-                           start: DD.index,
-                           end: DD.index + DD[0].length
-                         })));
-                         let TD = "",
-                           vD = 0;
-                         for (const uD of DD.matchAll(WL)) {
-                           var nD, sD, ID;
-                           const [yD, SD] = uD, CD = uD.index, FD = CD + yD.length, jD = nP(DD, CD);
- ... (17 more removed lines; see GitHub link above)
+                         const KU = null === cU ? null : {
+                             ...cU,
+                             codeLines: []
+                           },
+                           VU = new Set;
+                         for (const bU of UU.matchAll(new RegExp(nU.pattern.source, "g"))) {
+                           const aU = [bU[3], bU[5], bU[7]],
+                             cU = aU.filter((UU => /^[xyz]$/.test(UU)));
+                           (cU.length > 0 ? cU.every((aU => !xJ(aU, UU, pU, EU))) : "event" === nU.source ? !HU.has(RJ(aU)) && !AU.isAtEvent(Number(aU[0]), Number(aU[2])) : !HU.has(RJ(aU)) && (null === KU || !ir(Number(aU[0]), Number(aU[2]), KU))) && VU.add(aU.join(", "))
```

#### 1477. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24236-L24238` → after: `L25529-L25533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25529-L25533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25529-L25533) · [Before (L24236-L24238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L24236-L24238)

```diff
-                         return TD + DD.slice(vD)
-                       }(TD + DD.slice(vD), ED, aD, cD, mD)
-                     }
+                         return 1 === VU.size ? {
+                           ...nU,
+                           madeUp: [...VU][0]
+                         } : null
+                       }
```

#### 1478. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24240-L24278` → after: `L25535-L25564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25535-L25564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25535-L25564) · [Before (L24240-L24278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L24240-L24278)

```diff
-                     function qL(DD, ED) {
-                       return ED.filter((ED => {
-                         const aD = (0, lk.g)(DD, ED.from.anywhere, po).at(-1);
-                         return void 0 !== aD && null !== cL(aD, ED.from) && /^\s+$/.test(DD.slice(aD.index + aD[0].length)) && /\bat\s+(?:the\s+)?$/i.test(DD.slice(0, aD.index))
-                       }))
-                     }
-                     const BL = 15,
-                       JL = /\b(?:only|just|stop|stops|stopped|drop|drops|dropped|dropping|drop-off|dropoff|leave|leaves|left|leaving|quit|quits|lose|loses|lost|losing|loss|give up|gives up|gave up|don't reach|doesn't reach|didn't reach|not reaching|never reach|fail|fails|stall|st … [truncated]
-                       RL = 4e3;
- 
-                     function XL(DD, ED) {
-                       if (null === ED || DD.length > RL) return [];
-                       const aD = TL(ED.flowSteps.filter((DD => DD.isBranch)));
-                       if (0 === aD.length || !JL.test(DD)) return [];
-                       const cD = [];
-                       let mD = 0;
- ... (23 more removed lines; see GitHub link above)
+                       function NJ(UU, pU, aU, EU) {
+                         const cU = new RegExp(String.raw`\bthe\s+(?:${EU.join("|")})\b`, "gi");
+                         return UU.replace(pU ? WJ : fJ, (UU => UU.replace(cU, (UU => {
+                           const pU = `the ${aU}`;
+                           return UU === UU.toUpperCase() ? pU.toUpperCase() : /^The/.test(UU) ? `T${pU.slice(1)}` : pU
+                         }))))
+                       }
+ 
+                       function LJ(UU, pU, aU, EU) {
+                         var cU;
+                         let XU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : [];
+                         const dU = {
+                           markdown: UU,
+                           swaps: []
+                         };
+                         if (null === pU || void 0 === pU) return dU;
+ ... (14 more added lines; see GitHub link above)
```

#### 1479. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24282-L24295` → after: `L25614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25614) · [Before (L24282-L24295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L24282-L24295)

```diff
-                       return cD
-                     }
-                     const oL = 60,
-                       LL = 50,
-                       xL = /\b(?:clear(?:ed)?|complete[ds]?|over|survived|ended|beat|won)\b/i,
-                       iL = String.raw`(?:a\s+player\s+|players\s+|they\s+|someone\s+)`,
-                       zL = String.raw`(?!\s*(?:\+|[-–]\s*\d|to\s+\d))`;
- 
-                     function fL(DD) {
-                       if (DD.length <= LL) return DD;
-                       const ED = (0, fk.n)(DD, LL - 1),
-                         aD = ED.lastIndexOf(" ");
-                       return `${(aD>LL/2?ED.slice(0,aD):ED).replace(/[\s,.;:!?-]+$/,"")}\u2026`
-                     }
+                       const GJ = (0, od.l)("\\w");
```

#### 1480. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24297-L24381` → after: `L25616-L25621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25616-L25621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25616-L25621) · [Before (L24297-L24381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L24297-L24381)

```diff
-                     function lL(DD) {
-                       return DD.split(">").map((DD => DD.trim()))
-                     }
-                     const hL = [{
-                       kind: "join",
-                       noun: "welcome",
-                       numberWord: null,
-                       isMessage: DD => "onPlayerJoin" === lL(DD.where)[0],
-                       ideaPlace: null,
-                       mention: null
-                     }, {
-                       kind: "wave",
-                       noun: "wave",
-                       numberWord: "wave",
-                       isMessage: DD => {
-                         let {
- ... (69 more removed lines; see GitHub link above)
+                       function SJ() {
+                         return " "
+                       }
+                       const iJ = /^(?:minutes?|mins?|seconds?|secs?|hours?|days?|weeks?|times?|sessions?|plays?|players?|x|y|z)$/i,
+                         jJ = /^(?:leave|leaves|left|quit|quits|disconnect|disconnected|logout|exit|exits)$/,
+                         eJ = new Map;
```

#### 1481. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24383-L24385` → after: `L25623-L25644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25623-L25644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25623-L25644) · [Before (L24383-L24385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L24383-L24385)

```diff
-                     function YL(DD) {
-                       return DD.map((DD => "literal" in DD ? DD.literal : "\u2026")).join("")
-                     }
+                       function QJ(UU) {
+                         var pU, aU;
+                         const EU = eJ.get(UU);
+                         if (void 0 !== EU) return EU;
+                         const cU = nI(UU),
+                           XU = UU.lastIndexOf(": "),
+                           dU = -1 === XU ? null : UU.slice(XU + 2),
+                           HU = null !== dU && dU.length >= 3 && !/^-?\d+$/.test(dU) ? dU : null,
+                           sU = [...new Set([UU, cU, ...null === HU ? [] : [HU, HU.replace(/_/g, " ")]])].sort(((UU, pU) => pU.length - UU.length)).map(kd.j),
+                           hU = null !== (pU = null === (aU = /(?:^|\s|:)(-?\d+)$/.exec(UU)) || void 0 === aU ? void 0 : aU[1]) && void 0 !== pU ? pU : null,
+                           DU = null === hU ? "" : `|([A-Za-z][\\w-]*)\\s+${(0,kd.j)(hU)}(?![\\w]|\\.\\d)`,
+                           vU = `(${sU.join("|")})(?![\\w])${DU}`,
+                           AU = {
+                             plain: cU,
+                             value: HU,
+                             number: hU,
+ ... (6 more added lines; see GitHub link above)
```

#### 1482. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24387-L24390` → after: `L25646-L25649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25646-L25649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25646-L25649) · [Before (L24387-L24390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L24387-L24390)

```diff
-                     function UL(DD) {
-                       const ED = (0, xu.l)(DD);
-                       return /[|&?=<>!,]/.test(ED) ? `(${ED})` : ED
-                     }
+                       function tJ(UU, pU) {
+                         const aU = UU.toLowerCase();
+                         return !iJ.test(UU) && pU.parts.some((UU => UU.length >= 3 && !/^\d/.test(UU) && (aU.length >= 3 && UU.startsWith(aU) || aU.startsWith(UU))))
+                       }
```

#### 1483. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24392-L24396` → after: `L25651-L25666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25651-L25666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25651-L25666) · [Before (L24392-L24396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L24392-L24396)

```diff
-                     function pL(DD) {
-                       var ED, aD, cD, mD;
-                       const kD = (0, xu.l)(DD);
-                       return null !== (ED = null !== (aD = null === (cD = /^(.+)\.toString\(\)$/.exec(kD)) || void 0 === cD ? void 0 : cD[1]) && void 0 !== aD ? aD : null === (mD = /^String\((.+)\)$/.exec(kD)) || void 0 === mD ? void 0 : mD[1]) && void 0 !== ED ? ED : DD
-                     }
+                       function JJ(UU, pU) {
+                         if (void 0 !== UU[1]) {
+                           const aU = UU[1].toLowerCase(),
+                             EU = null !== pU.value && pU.value !== pU.plain && (aU === pU.value.toLowerCase() || aU === pU.value.replace(/_/g, " ").toLowerCase());
+                           return {
+                             length: UU[0].length,
+                             word: null,
+                             isValue: EU
+                           }
+                         }
+                         return tJ(UU[2], pU) ? {
+                           length: UU[0].length,
+                           word: UU[2],
+                           isValue: !1
+                         } : null
+                       }
```

#### 1484. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24398-L24400` → after: `L25668-L25671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25668-L25671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25668-L25671) · [Before (L24398-L24400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L24398-L24400)

```diff
-                     function gL(DD) {
-                       return (0, xu.l)(DD).replace(/\s+/g, "")
-                     }
+                       function yJ(UU, pU) {
+                         const aU = pU.atStart.exec(UU);
+                         return null === aU ? null : JJ(aU, pU)
+                       }
```

#### 1485. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24402-L24408` → after: `L25673-L25679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25673-L25679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25673-L25679) · [Before (L24402-L24408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L24402-L24408)

```diff
-                     function ZL(DD, ED) {
-                       const aD = DD.findIndex(((aD, cD) => {
-                         const mD = DD[cD + 1];
-                         return "literal" in aD && new RegExp(String.raw`\b${ED}\s*[:#]?\s*$`, "i").test(aD.literal) && void 0 !== mD && "code" in mD
-                       }));
-                       return -1 === aD ? -1 : aD + 1
-                     }
+                       function kJ(UU, pU) {
+                         for (const aU of (0, od.e)(UU, pU.anywhere, GJ)) {
+                           const UU = JJ(aU, pU);
+                           if (null !== UU) return UU
+                         }
+                         return null
+                       }
```

#### 1486. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24410-L24414` → after: `L25681-L25692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25681-L25692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25681-L25692) · [Before (L24410-L24414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L24410-L24414)

```diff
-                     function OL(DD, ED, aD) {
-                       return DD.map(((DD, cD) => cD === ED ? {
-                         literal: aD
-                       } : DD))
-                     }
+                       function oJ(UU) {
+                         return UU.flatMap((UU => {
+                           const pU = UU.fromPlayers - UU.toPlayers;
+                           return pU > 0 ? [{
+                             step: UU,
+                             from: QJ(UU.from),
+                             to: QJ(UU.to),
+                             lost: pU,
+                             lostShare: 100 - UU.share
+                           }] : []
+                         }))
+                       }
```

#### 1487. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24416-L24435` → after: `L25694-L25700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25694-L25700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25694-L25700) · [Before (L24416-L24435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L24416-L24435)

```diff
-                     function dL(DD, ED, aD, cD) {
-                       const mD = YL((null === aD || -1 === ED ? DD.parts : OL(DD.parts, ED, aD)).map((DD => {
-                         var ED;
-                         const aD = "code" in DD ? null === (ED = cD.constants.find((ED => {
-                           let {
-                             name: aD,
-                             declaredWith: cD
-                           } = ED;
-                           return aD === DD.code && ("const" === cD || /^[A-Z][A-Z0-9_]*$/.test(aD))
-                         }))) || void 0 === ED ? void 0 : ED.value : void 0;
-                         return void 0 !== aD && /^\d+(?:\.\d+)?$/.test(aD) ? {
-                           literal: aD
-                         } : DD
-                       })));
-                       if (OJ(mD) && /\p{L}{2}/u.test(mD)) return `"${fL(mD)}"`;
-                       const kD = DD.line.slice(DD.start, DD.end);
- ... (4 more removed lines; see GitHub link above)
+                       function gJ(UU, pU) {
+                         return [UU, ...pU.flowSteps].some((pU => pU.from === UU.from && (0, kd.D)(pU.to).some((UU => jJ.test(UU)))))
+                       }
+                       const mJ = /(\d[\d,]*(?:\.\d+)?)(%|\s+(?:in|of every)\s+100\b)?/g,
+                         wJ = /^\s*(?:of\s+(?:all\s+|your\s+|the\s+)?)?(?:sessions?|plays?|minutes?|mins?|min|seconds?|s|times|deaths?)\b/i,
+                         OJ = /^\s+(?:players|people|kids)\b/i,
+                         Uy = /\b(?:only|about|around|roughly|nearly|almost|over|under|just|of|and|than|to|lose|loses|lost|losing|all|every|those|these|with|but|so|while|whereas|another|other|the|by|has|have|had|are|were|is|was|shows|show|reach|reaches|reached|reaching)\s*$/i;
```

#### 1488. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24437-L24493` → after: `L25702-L25715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25702-L25715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25702-L25715) · [Before (L24437-L24493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L24437-L24493)

```diff
-                     function Dx(DD, ED, aD) {
-                       var cD;
-                       const mD = (null !== (cD = DD.messages) && void 0 !== cD ? cD : []).filter((DD => ED.isMessage(DD) && (null === aD || lL(DD.where).includes(aD)))),
-                         kD = 1 === mD.length ? function(DD) {
-                           var ED, aD;
-                           const cD = DD.line,
-                             mD = void 0 === cD || cD.includes("`") ? null : /^\s*((?:[\w$]+\.)*[\w$]+)\s*\(/.exec(cD),
-                             kD = null === mD ? null : (0, bw.z)(cD, mD[0].length);
-                           if (null === mD || null === kD) return null;
-                           const TD = kD.flatMap((ED => {
-                             var aD;
-                             const cD = /^\[\s*(.*?)\s*\]$/.exec(ED),
-                               mD = function(DD) {
-                                 var ED, aD;
-                                 return null !== (ED = null === (aD = function(DD) {
-                                   const ED = [];
- ... (41 more removed lines; see GitHub link above)
+                       function py(UU) {
+                         const pU = [];
+                         for (const aU of (0, od.e)(UU, mJ, (0, od.l)("\\w.,"))) {
+                           const EU = void 0 !== aU[2],
+                             cU = UU.slice(0, aU.index),
+                             XU = OJ.test(UU.slice(aU.index + aU[0].length));
+                           if (!EU && /[A-Za-z]\s*$/.test(cU) && !Uy.test(cU) && !XU) continue;
+                           if (wJ.test(UU.slice(aU.index + aU[0].length))) {
+                             pU.push({
+                               value: Number.NaN,
+                               isShare: EU,
+                               isOnly: !1
+                             });
+                             continue
```

#### 1489. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24495-L24498` → after: `L25717-L25724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25717-L25724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25717-L25724) · [Before (L24495-L24498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L24495-L24498)

```diff
-                         }(mD[0]) : null;
-                       return null === kD ? null : {
-                         message: mD[0],
-                         read: kD
+                           const dU = Number(aU[1].replace(/,/g, ""));
+                           (EU || dU >= 10) && pU.push({
+                             value: dU,
+                             isShare: EU,
+                             isOnly: /\b(?:only|just)\s+(?:\w+\s+)?$/i.test(cU)
+                           })
+                         }
+                         return pU
```

#### 1490. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24502-L24718` → after: `L25727-L25728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25727-L25728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25727-L25728) · [Before (L24502-L24718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L24502-L24718)

```diff
-                     function Ex(DD) {
-                       var ED;
-                       return new Set([...DD.callbacks, ...null !== (ED = DD.functions) && void 0 !== ED ? ED : []].map((DD => {
-                         let {
-                           name: ED
-                         } = DD;
-                         return ED
-                       })))
-                     }
-                     const ax = /^(?:add|send|show|display|put|broadcast|create)\s+(?:players\s+)?(?:a|an|one)\s+((?:[\w-]+\s+){0,3}?)(?:message|tip|hint|warning|reminder)\s+/i,
-                       cx = /^(?:right\s+)?(?:in|inside|from)\s+(?:the\s+|your\s+)?(?:existing\s+)?`?([A-Za-z_$][\w$]*(?:\s*>\s*[A-Za-z_$][\w$]*)?)`?(?:\s*\([^)]*\))?(?:\s+(?:callback|function|handler|loop|logic|code))?(?!\w)\s*/i,
-                       mx = /\b(?:after\s+\d+\s+(?:seconds?|minutes?)|(?:seconds?|minutes?)\s+(?:after|before|later)|later|if\s+(?:they|the\s+player|players)\s+(?:hasn't|haven't|has\s+not|have\s+not|didn't|don't)|every\s+\d)/i;
- 
-                     function kx(DD, ED) {
-                       var aD;
-                       const cD = OR(DD),
- ... (201 more removed lines; see GitHub link above)
+                       function ay(UU, pU) {
+                         return cy(UU, pU) || UU.isShare && Ey(UU.value, pU.step.share)
```

#### 1491. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24722-L24734` → after: `L25731-L25733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25731-L25733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25731-L25733) · [Before (L24722-L24734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L24722-L24734)

```diff
-                     function Sx(DD, ED) {
-                       var aD;
-                       const cD = null !== (aD = null === ED || void 0 === ED ? void 0 : ED.messages) && void 0 !== aD ? aD : [];
-                       if (0 === cD.length) return DD;
-                       const mD = cD.flatMap((DD => [...DD.text.split("\u2026"), fL(DD.text).replace(/\u2026$/, "")].map((DD => DD.trim())).filter((DD => DD.length >= 4))));
-                       return [...cD.flatMap((DD => {
-                         let {
-                           line: ED
-                         } = DD;
-                         return void 0 !== ED && ED.length >= 4 ? [ED] : []
-                       })), ...mD.filter((DD => /\S\s+\S/.test(DD)))].sort(((DD, ED) => ED.length - DD.length)).reduce(((DD, ED) => DD.split(ED).join(" ")), DD).replace(/"[^"\n]*"|\u201c[^\u201d\n]*\u201d/g, (DD => mD.some((ED => DD.includes(ED))) ? " " : DD))
-                     }
-                     const Cx = /\[\[[^\]\n]*\]\]|`[^`\n]*`|\[[^\]\n]*\]\([^)\n]*\)|\b(?:Session Dropoff|Sessions Per Player|Average Session Length)\b/g;
+                       function Ey(UU, pU) {
+                         return Math.abs(UU - pU) <= .6
+                       }
```

#### 1492. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24736-L24780` → after: `L25735-L25738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25735-L25738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25735-L25738) · [Before (L24736-L24780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L24736-L24780)

```diff
-                     function Fx(DD, ED) {
-                       return DD.length > 1 && DD === DD.toUpperCase() ? ED.toUpperCase() : /^[A-Z]/.test(DD) ? ED[0].toUpperCase() + ED.slice(1) : ED
-                     }
-                     const jx = /\b(?:come|comes|coming|came) back\b|\breturn\w*\b|\bplay(?:ed|s)? again\b|\bper player\b|\btimes\b/i;
- 
-                     function Vx(DD, ED, aD) {
-                       return DD.replace(/\b(?:play )?(sessions?)\b|\b(?:(your|the|player|players')\s+)?(retention)(\s+rates?)?\b/gi, ((DD, cD, mD, kD, TD, vD) => {
-                         if (void 0 !== cD) return Fx(DD, cD.toLowerCase().endsWith("s") ? "plays" : "play");
-                         const nD = jx.test(function(DD, ED) {
-                           const aD = Math.max(DD.lastIndexOf(". ", ED), DD.lastIndexOf("! ", ED), DD.lastIndexOf("? ", ED)),
-                             cD = DD.slice(ED).search(/[.!?](?:\s|$)/);
-                           return DD.slice(-1 === aD ? 0 : aD + 2, -1 === cD ? DD.length : ED + cD + 1)
-                         }(aD, ED + vD));
-                         return Fx(null !== mD && void 0 !== mD ? mD : kD, void 0 === TD ? nD ? "players coming back" : "keeping players" : nD ? "how many players come back" : "how many players stay")
-                       }))
-                     }
- ... (29 more removed lines; see GitHub link above)
+                       function cy(UU, pU) {
+                         return UU.isShare ? Ey(UU.value, pU.lostShare) || UU.isOnly && Ey(UU.value, pU.step.share) : Math.abs(UU.value - pU.lost) <= Math.max(1, .03 * pU.lost)
+                       }
+                       const Xy = /\b(?:many|most|lots|a lot|half|majority|plenty)\b/i;
```

#### 1493. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24782-L24794` → after: `L25740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25740) · [Before (L24782-L24794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L24782-L24794)

```diff
-                     function wx(DD, ED) {
-                       var aD, cD, mD;
-                       const {
-                         worldCode: kD,
-                         checkData: TD,
-                         ageBand: vD,
-                         numberFacts: nD,
-                         checkedNumbers: sD,
-                         nextChangeTarget: ID,
-                         journey: uD,
-                         dataFacts: yD,
-                         moreDataFacts: SD
-                       } = ED, CD = WI(kD), FD = RI(kD, CD), jD = XI(zs(kD), FD), VD = XI(function(DD) {
+                       function dy(UU, pU, aU) {
```

#### 1494. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24796-L24827` → after: `L25742-L25771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25742-L25771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25742-L25771) · [Before (L24796-L24827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L24796-L24827)

```diff
-                         if (null === DD || void 0 === DD || null === ED) return null;
-                         const aD = new Map,
-                           cD = (0, ts.d)(DD.constants),
-                           mD = new Map;
-                         for (const ID of DD.constants) {
-                           var kD;
-                           mD.set(ID.name, (null !== (kD = mD.get(ID.name)) && void 0 !== kD ? kD : 0) + 1)
-                         }
-                         for (const ID of DD.constants) {
-                           var TD, vD, nD, sD;
-                           if (mD.get(ID.name) > 1) continue;
-                           const DD = (0, ts.t)(ID.value),
-                             kD = ED.get(ID.name),
-                             uD = (0, fk.t)(ID.name),
-                             yD = null !== (TD = ID.usedIn) && void 0 !== TD ? TD : "",
-                             SD = void 0 === kD ? null : null !== (vD = TI(kD)) && void 0 !== vD ? vD : null;
- ... (16 more removed lines; see GitHub link above)
+                         var cU;
+                         return EU.length > 0 ? null !== (cU = aU.find((UU => EU.some((pU => ay(pU, UU)))))) && void 0 !== cU ? cU : null : 1 === aU.length && Xy.test(pU) ? aU[0] : null
+                       }
+                       const Hy = /\b(?:(are|is|were|was)\s+|(to)\s+)?(drop(?:s|ped|ping)?(?:\s+(?:off|out))?|stop(?:s|ped|ping)?(?:\s+playing)?|quit(?:s|ting)?|leav(?:e|es|ing)|left|giv(?:e|es|ing)\s+up|gave\s+up)\s+(after|at|before|between)\s+/gi,
+                         sy = /^(?:(?:reaching|eating|getting\s+to|getting|hitting|finishing|completing|passing|clearing|they\s+(?:reach|get\s+to|hit|reached|got\s+to)|the|a|an)\s+){0,2}/i,
+                         hy = /\b(?:players|people|kids|ones)\s+(?:who|that)\s+((?:currently|now)\s+)?$/i,
+                         Dy = /\b(quit|quits|leave|leaves|left|stop(?:s|ped)?(?:\s+playing)?|drop(?:s|ped)?\s+(?:off|out)|give\s+up|gives\s+up|gave\s+up)(?:\s+(?:early|here|there|at\s+(?:this|that)\s+(?:step|point)))?(?=\s*(?:[,.;:!?)]|$|(?:and|so|but|because)\b))/gi,
+                         vy = /^[*_]*\s+(?:to|for|until|till|while)\b/i,
+                         Ay = /\b(?:minutes?|mins?|seconds?|sessions?|plays)\b/i,
+                         ny = /\b(?:if|whether|when|fewer|less|prevent|preventing|avoid|reduce|reducing|don't|doesn't|not|never|without|might|may|could|would|will|should|likely|probably|maybe|help|helps|helping|keep|keeps|why)\b/i,
+                         My = /\b(?:the|a|an|this|that|big|bigger|biggest|sharp|steep|main|your|its|largest|huge|first|second|real)\s+(?:\d[\d,.]*%?\s+)?$/i;
+ 
+                       function Ky(UU, pU, aU) {
+                         const EU = aU.toLowerCase().split(/\s+/)[0];
+                         return void 0 !== pU ? "infinitive" : /ing$/.test(EU) ? "ing" : /^(?:dropped|stopped|left|gave)$/.test(EU) || "were" === UU || "was" === UU ? "past" : /^(?:drops|stops|quits|leaves|gives)$/.test(EU) ? "singular" : "plural"
+                       }
+ ... (14 more added lines; see GitHub link above)
```

#### 1495. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24829-L24913` → after: `L25773-L25792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25773-L25792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25773-L25792) · [Before (L24829-L24913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L24829-L24913)

```diff
-                         return aD
-                       }(kD), FD), eD = XI(wN(kD), FD), bD = null !== (aD = null === TD || void 0 === TD ? void 0 : TD.places) && void 0 !== aD ? aD : ex, WD = null !== (cD = null === nD || void 0 === nD ? void 0 : nD.grounds) && void 0 !== cD ? cD : null, wD = (() => {
-                         const ED = bV(DD, bD, WD, "young" === vD),
-                           aD = BJ(ED.markdown, bD, "young" === vD),
-                           cD = {
-                             markdown: aD.markdown,
-                             repairs: [...ED.repairs, ...aD.repairs],
-                             sourceNotes: aD.notes
-                           };
-                         if ("young" === vD) return cD;
-                         const mD = {
-                             digest: kD,
-                             loggedValues: null === TD || void 0 === TD ? void 0 : TD.loggedValues,
-                             heatmapEvents: null === TD || void 0 === TD ? void 0 : TD.heatmapEvents
-                           },
-                           nD = ZK(cD.markdown, bD, mD),
- ... (69 more removed lines; see GitHub link above)
+                       }
+ 
+                       function by(UU, pU) {
+                         return null !== pU.word && null !== UU.number && tJ(pU.word, UU) ? `${pU.word} ${UU.number}` : pU.isValue && null !== UU.value ? UU.value : UU.plain
+                       }
+                       const Cy = /^\s+and\s+/i;
+ 
+                       function ry(UU, pU, aU) {
+                         const EU = Cy.exec(UU);
+                         if (null === EU) return null;
+                         const cU = UU.slice(EU[0].length),
+                           XU = yJ(cU, pU.to);
+                         if (null !== XU) return {
+                           text: cU.slice(0, XU.length),
+                           length: EU[0].length + XU.length
+                         };
+ ... (4 more added lines; see GitHub link above)
```

#### 1496. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24915-L24954` → after: `L25794-L25801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25794-L25801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25794-L25801) · [Before (L24915-L24954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L24915-L24954)

```diff
-                       })(), MD = (() => {
-                         if (null === sD) return null;
-                         const DD = [...(null !== uD && void 0 !== uD ? uD : []).flatMap((DD => [DD.reason, DD.typical])), ...wD.repairs.map((DD => DD.to))];
-                         return PF(sD, null === ID ? DD : [ID.change, ...DD])
-                       })(), AD = new Set((null !== uD && void 0 !== uD ? uD : []).flatMap((DD => "good" === DD.verdict ? [DD.key] : []))), PD = mC(vD), ND = function(DD, ED) {
-                         var aD, cD, mD;
-                         if (null === DD || DD.gameText.length < Uw) return null;
-                         const kD = (null === ED || void 0 === ED ? [] : [...ED.constants.map((DD => {
-                             let {
-                               name: ED,
-                               value: aD
-                             } = DD;
-                             return `${ED} ${aD}`
-                           })), ...(null !== (aD = ED.calls) && void 0 !== aD ? aD : []).flatMap((DD => {
-                             let {
-                               strings: ED
- ... (24 more removed lines; see GitHub link above)
+                       }
+ 
+                       function Ty(UU, pU) {
+                         if (UU.length < 2) return [...UU];
+                         if (pU) {
+                           return 1 === new Set(UU.map((UU => UU.step.to))).size ? [
+                             [...UU].sort(((UU, pU) => pU.lost - UU.lost))[0]
+                           ] : [...UU]
```

#### 1497. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24956-L25005` → after: `L25803-L25848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25803-L25848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25803-L25848) · [Before (L24956-L25005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L24956-L25005)

```diff
-                       }(WD, kD), GD = wD.markdown, tD = null === nD ? GD : lq(GD, nD, AD, "young" === vD, MD).markdown, KD = PD ? sP(tD, (HD = TD, null === HD ? [] : [...HD.flowSteps, ...HD.progressSteps].flatMap((DD => {
-                         const ED = DD.fromPlayers - DD.toPlayers;
-                         return ED > 0 ? [{
-                           from: xA(DD.from),
-                           to: xA(DD.to),
-                           lost: ED,
-                           lostShare: 100 - DD.share
-                         }] : []
-                       }))), nD, kD).markdown : tD;
-                       var HD;
-                       const QD = function(DD, ED, aD) {
-                           const cD = null === ED ? [] : TL([...ED.flowSteps, ...ED.progressSteps]);
-                           if (null === ED || 0 === cD.length) return {
-                             markdown: DD,
-                             repairs: []
-                           };
- ... (34 more removed lines; see GitHub link above)
+                         const aU = UU.filter((UU => !UU.step.isBranch));
+                         return 0 === aU.length ? [...UU] : aU
+                       }
+ 
+                       function fy(UU, pU, aU, EU, cU) {
+                         const XU = [...UU.matchAll(/`[^`\n]*`/g)].map((UU => ({
+                           start: UU.index,
+                           end: UU.index + UU[0].length
+                         })));
+                         let dU = "",
+                           HU = 0;
+                         for (const AU of UU.matchAll(Hy)) {
+                           var sU, hU, DU, vU;
+                           const [nU, MU, KU, VU, bU] = AU, CU = AU.index, rU = CU + nU.length;
+                           if (XU.some((UU => CU < UU.end && rU > UU.start))) continue;
+                           const TU = TI(UU, CU),
+ ... (30 more added lines; see GitHub link above)
```

#### 1498. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25007` → after: `L25850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25850) · [Before (L25007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L25007)

```diff
-                               change: ED
+                               step: pU
```

#### 1499. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25009-L25068` → after: `L25852-L25867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25852-L25867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25852-L25867) · [Before (L25009-L25068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L25009-L25068)

```diff
-                             return {
-                               change: ED,
-                               max: null,
-                               isPositive: !0
-                             }
-                           }))));
-                           return 0 === mD.turns.size ? {
-                             markdown: DD,
-                             turned: 0
-                           } : {
-                             markdown: mD.markdown,
-                             turned: mD.turns.size
-                           }
-                         }(YJ(iX(QD, kD).markdown, kD).markdown, VD).markdown,
-                         qD = jt(rD, VD),
-                         BD = "young" === vD ? function(DD) {
- ... (44 more removed lines; see GitHub link above)
+                             return pU === zU
+                           })), YU = Vy(Ky(null === MU || void 0 === MU ? void 0 : MU.toLowerCase(), KU, VU), EU), NU = CU + nU.indexOf(VU) - (null !== (DU = null === WU || void 0 === WU || null === (vU = WU[1]) || void 0 === vU ? void 0 : vU.length) && void 0 !== DU ? DU : 0);
+                           let LU = `${YU} `,
+                             GU = rU + lU.length,
+                             SU = rU + lU.length + BU.length;
+                           if (null !== uU) LU = `${YU} ${uU.text} after ${RU.slice(0,BU.length)}`, GU = rU + lU.length + BU.length + uU.length, SU = GU;
+                           else if (!FU) {
+                             const UU = qU.slice(0, lU.length + BU.length),
+                               pU = RU.slice(BU.length),
+                               aU = /^\s*,?\s*(?:but\s+)?before\s+(?:(?:reaching|seeing|getting\s+to|hitting)\s+)?/i.exec(pU),
+                               EU = null === aU ? null : yJ(pU.slice(aU[0].length), zU.to);
+                             if (null !== aU && null !== EU) {
+                               LU = `${YU} ${pU.slice(aU[0].length,aU[0].length+EU.length)} after ${UU}`, GU = rU + UU.length + aU[0].length + EU.length, SU = GU
+                             } else {
+                               const UU = by(zU.to, BU);
+                               LU = `${YU} ${/^[a-z][a-z_]*$/.test(UU)&&new RegExp(`\\bthe\\s+${(0,kd.j)(UU)}\\b`,"i").test(xU)?"the ":""}${UU} after `, GU = rU
```

#### 1500. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25078-L25089` → after: `L25870-L25901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25870-L25901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25870-L25901) · [Before (L25078-L25089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L25078-L25089)

```diff
-                         }(BD, ND).markdown : BD,
-                         RD = [...null !== yD && void 0 !== yD ? yD : [], ...null !== SD && void 0 !== SD ? SD : []].flatMap((DD => "deaths" === DD.kind ? [DD.square] : [])),
-                         XD = Uo(JD, kD, WD, RD, bD),
-                         oD = function(DD, ED) {
-                           if (null === ED || void 0 === ED || DD.length > fk.q) return {
-                             markdown: DD,
-                             Dy: []
-                           };
-                           const aD = DD.split("\n"),
-                             cD = [],
-                             mD = KX(aD, ED);
-                           null !== mD && cD.push(mD);
+                           const iU = UU.slice(SU);
+                           vy.test(iU) || (cU.push({
+                             from: UU.slice(NU, GU),
+                             to: LU
+                           }), dU += UU.slice(HU, NU) + LU, HU = GU)
+                         }
+                         return qy(dU + UU.slice(HU), pU, aU, EU, cU)
+                       }
+ 
+                       function Wy(UU, pU) {
+                         return pU.filter((pU => {
+                           const aU = (0, od.e)(UU, pU.from.anywhere, GJ).at(-1);
+                           return void 0 !== aU && null !== JJ(aU, pU.from) && /^\s+$/.test(UU.slice(aU.index + aU[0].length)) && /\bat\s+(?:the\s+)?$/i.test(UU.slice(0, aU.index))
+                         }))
+                       }
+ 
+ ... (16 more added lines; see GitHub link above)
```

#### 1501. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25091-L25144` → after: `L25903-L25963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25903-L25963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25903-L25963) · [Before (L25091-L25144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L25091-L25144)

```diff
-                             TD = null === kD ? -1 : aD.findIndex(((DD, ED) => ED > kD.start && ED < kD.end && Tj.test(DD)));
-                           let vD = !1;
-                           for (let nD = 0; nD < aD.length; nD++) {
-                             if (un.test(aD[nD])) {
-                               vD = !vD;
-                               continue
-                             }
-                             const DD = null !== kD && nD > kD.start && nD < kD.end && (/^\s*\d+[.)]/.test(aD[nD]) || /^\s*[-*+]\s/.test(aD[nD]) && (-1 === TD || nD < TD));
-                             if (vD || DD) continue;
-                             const mD = QX(aD[nD], ED);
-                             null !== mD && (cD.push({
-                               kind: "idea",
-                               feature: mD.feature,
-                               from: aD[nD],
-                               to: mD.to
-                             }), aD[nD] = mD.to)
- ... (38 more removed lines; see GitHub link above)
+                             WU = null === rU ? dy(VU, CU, TU) : null !== (sU = pU.find((UU => fU.some((pU => cy(pU, UU)))))) && void 0 !== sU ? sU : null;
+                           if (null === WU || gJ(WU.step, aU)) continue;
+                           const qU = kJ(UU, WU.from),
+                             lU = /[_:]/.test(WU.to.plain) ? `\`${WU.step.to}\`` : WU.to.plain,
+                             RU = `${Vy(Ky(void 0,void 0,nU),EU)} ${null===qU?lU:by(WU.to,qU)}`,
+                             FU = MU - (null !== (hU = null === rU || void 0 === rU || null === (DU = rU[1]) || void 0 === DU ? void 0 : DU.length) && void 0 !== hU ? hU : 0);
+                           cU.push({
+                             from: UU.slice(FU, KU),
+                             to: RU
+                           }), dU += UU.slice(HU, FU) + RU, HU = KU
+                         }
+                         return dU + UU.slice(HU)
+                       }
+ 
+                       function ly(UU, pU, aU) {
+                         const EU = null === pU ? [] : oJ([...pU.flowSteps, ...pU.progressSteps]);
+ ... (45 more added lines; see GitHub link above)
```

#### 1502. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25146-L25394` → after: `L25965-L26077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25965-L26077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L25965-L26077) · [Before (L25146-L25394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L25146-L25394)

```diff
-                         }(oD, kD, null !== (mD = null === ND || void 0 === ND ? void 0 : ND.text) && void 0 !== mD ? mD : null, LD).markdown,
-                         iD = (DD => {
-                           const ED = function(DD, ED) {
-                               var aD;
-                               if (null === ED || void 0 === ED || DD.length > fk.q || 0 === (null !== (aD = ED.messages) && void 0 !== aD ? aD : []).length) return {
-                                 markdown: DD,
-                                 upgrades: []
-                               };
-                               const cD = DD.split("\n"),
-                                 mD = [],
-                                 kD = yx(cD, ED);
-                               null !== kD && mD.push(kD);
-                               const TD = Cj(cD),
-                                 vD = null === TD ? -1 : cD.findIndex(((DD, ED) => ED > TD.start && ED < TD.end && un.test(DD))),
-                                 nD = null === TD ? -1 : -1 === vD ? TD.end : vD;
-                               let sD = !1,
- ... (233 more removed lines; see GitHub link above)
+                         }
+                         return EU
+                       }
+                       const Zy = 60,
+                         xy = 50,
+                         zy = /\b(?:clear(?:ed)?|complete[ds]?|over|survived|ended|beat|won)\b/i,
+                         By = String.raw`(?:a\s+player\s+|players\s+|they\s+|someone\s+)`,
+                         uy = String.raw`(?!\s*(?:\+|[-–]\s*\d|to\s+\d))`;
+ 
+                       function Yy(UU) {
+                         if (UU.length <= xy) return UU;
+                         const pU = (0, kd.o)(UU, xy - 1),
+                           aU = pU.lastIndexOf(" ");
+                         return `${(aU>xy/2?pU.slice(0,aU):pU).replace(/[\s,.;:!?-]+$/,"")}\u2026`
+                       }
+ 
+ ... (97 more added lines; see GitHub link above)
```

#### 1503. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25396-L25441` → after: `L26079-L26080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26079-L26080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26079-L26080) · [Before (L25396-L25441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L25396-L25441)

```diff
-                         })(),
-                         lD = null !== MD && function(DD, ED, aD) {
-                           const cD = DD.flatMap((DD => Uq(DD, ED)));
-                           return !DD.some((DD => DD.split("\n").some((DD => sw(DD, aD).length > 0)))) && cD.length > 0 && cD.every((DD => DD.isChecked))
-                         }(null === zD ? [xD] : [zD.summary, ...zD.sections.flatMap((DD => "trackNext" === DD.key ? [] : [DD.markdown]))], MD, AD),
-                         hD = null === zD ? null : wo(MR(zD, function(DD, ED) {
-                           if (null === DD || void 0 === DD) return {};
-                           const aD = [
-                               ["welcome", ER(DD)],
-                               ["shop", vR(DD, ED)],
-                               ["boss", IR(DD, ED)],
-                               ["roundTime", jR(DD)],
-                               ["winMessage", aR(DD)],
-                               ["deathMessage", mR(DD)]
-                             ],
-                             cD = {};
- ... (30 more removed lines; see GitHub link above)
+                         }
+                         return pU.push(UU.slice(cU).trim()), pU.every((UU => "" !== UU)) ? pU : null
```

#### 1504. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25468-L25470` → after: `L26083-L26093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26083-L26093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26083-L26093) · [Before (L25468-L25470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L25468-L25470)

```diff
-                     function Lx(DD, ED) {
-                       return new RegExp(`(?:^|[^\\w$])${(0,fk.g)(ED)}(?![\\w$])`, "i").test(DD)
-                     }
+                       function Sy(UU) {
+                         var pU, aU;
+                         return null !== (pU = null === (aU = Gy(UU)) || void 0 === aU ? void 0 : aU.map((UU => {
+                           const pU = /^(["'])((?:(?!\1)[^\\]|\\.)*)\1$/.exec(UU);
+                           return null === pU ? {
+                             code: UU
+                           } : {
+                             literal: pU[2].replace(/\\(.)/g, "$1")
+                           }
+                         }))) && void 0 !== pU ? pU : null
+                       }
```

#### 1505. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25472-L25474` → after: `L26095-L26097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26095-L26097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26095-L26097) · [Before (L25472-L25474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L25472-L25474)

```diff
-                     function xx(DD) {
-                       return DD.where.includes(";") || DD.where.includes("(+") || "" === DD.where.trim() ? null : DD.where.split(">").map((DD => DD.trim()))
-                     }
+                       function iy(UU) {
+                         return UU.map((UU => "literal" in UU ? UU.literal : "\u2026")).join("")
+                       }
```

#### 1506. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25476-L25481` → after: `L26099-L26108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26099-L26108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26099-L26108) · [Before (L25476-L25481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L25476-L25481)

```diff
-                     function ix(DD) {
-                       return (0, lk.g)(DD, /[A-Za-z_$][\w$]*(?![\w$])/g, lk.l).map((DD => {
-                         let [ED] = DD;
-                         return ED
-                       }))
-                     }
+                       function jy(UU, pU) {
+                         const aU = [];
+                         for (const EU of UU) {
+                           const UU = aU[aU.length - 1];
+                           "literal" in EU && void 0 !== UU && "literal" in UU ? aU[aU.length - 1] = {
+                             literal: UU.literal + EU.literal
+                           } : aU.push(EU)
+                         }
+                         return aU.map((UU => "literal" in UU ? (0, kd.P)(UU.literal, pU) : UU.code)).join(" + ")
+                       }
```

#### 1507. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25483-L25491` → after: `L26110-L26112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26110-L26112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26110-L26112) · [Before (L25483-L25491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L25483-L25491)

```diff
-                     function zx(DD) {
-                       var ED;
-                       const aD = String.raw`\(?\s*([A-Za-z_$][\w$]*)\s*(?:([+-])\s*(\d+))?\s*\)?`,
-                         cD = null !== (ED = new RegExp(String.raw`^\s*${aD}\s*===?\s*(-?\d+)\s*$`).exec(DD)) && void 0 !== ED ? ED : new RegExp(String.raw`^\s*(-?\d+)\s*===?\s*${aD}\s*$`).exec(DD);
-                       if (null === cD) return null;
-                       const [mD, kD, TD, vD] = /^-?\d/.test(cD[1]) ? [cD[2], cD[3], cD[4], cD[1]] : [cD[1], cD[2], cD[3], cD[4]], nD = void 0 === TD ? 0 : Number(TD) * ("-" === kD ? -1 : 1);
-                       return {
-                         name: mD,
-                         value: Number(vD) - nD
+                       function ey(UU) {
+                         const pU = (0, Qn.l)(UU);
+                         return /[|&?=<>!,]/.test(pU) ? `(${pU})` : pU
```

#### 1508. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25495-L25505` → after: `L26115-L26119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26115-L26119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26115-L26119) · [Before (L25495-L25505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L25495-L25505)

```diff
-                     function fx(DD, ED) {
-                       var aD;
-                       const cD = new Set([...ED.callbacks, ...null !== (aD = ED.functions) && void 0 !== aD ? aD : []].map((DD => {
-                           let {
-                             name: ED
-                           } = DD;
-                           return ED
-                         }))),
-                         mD = ix(DD.replace(/"[^"]*"|'[^']*'/g, " ").replace(/[`*]/g, " "));
-                       return new Set(mD.filter((DD => cD.has(DD))))
-                     }
+                       function Qy(UU) {
+                         var pU, aU, EU, cU;
+                         const XU = (0, Qn.l)(UU);
+                         return null !== (pU = null !== (aU = null === (EU = /^(.+)\.toString\(\)$/.exec(XU)) || void 0 === EU ? void 0 : EU[1]) && void 0 !== aU ? aU : null === (cU = /^String\((.+)\)$/.exec(XU)) || void 0 === cU ? void 0 : cU[1]) && void 0 !== pU ? pU : UU
+                       }
```

#### 1509. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25507-L25539` → after: `L26121-L26131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26121-L26131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26121-L26131) · [Before (L25507-L25539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L25507-L25539)

```diff
-                     function lx(DD, ED, aD) {
-                       return DD.flatMap((DD => {
-                         const cD = function(DD, ED) {
-                           let aD = null;
-                           for (const cD of ED.events) {
-                             const ED = cD.eventType,
-                               mD = xx(cD);
-                             if (!cD.isLiteralType || null !== aD && aD.event.eventType.length >= ED.length) continue;
-                             const kD = new RegExp(`^${(0,fk.g)(ED)} (\\d{1,4})$`).exec(DD);
-                             if (DD === ED) aD = {
-                               event: cD,
-                               value: null,
-                               phrase: ED,
-                               path: mD
-                             };
-                             else if (DD.startsWith(`${ED}: `) && DD.length > ED.length + 2) {
- ... (17 more removed lines; see GitHub link above)
+                       function ty(UU, pU) {
+                         let aU = 0,
+                           EU = null;
+                         for (let cU = pU; cU < UU.length; cU++) {
+                           const pU = UU[cU];
+                           if (null !== EU) "\\" === pU ? cU++ : pU === EU && (EU = null);
+                           else if ('"' === pU || "'" === pU || "`" === pU) EU = pU;
+                           else if ("([{".includes(pU)) aU++;
+                           else if (")]}".includes(pU)) {
+                             if (0 === aU) return cU;
+                             aU--
```

#### 1510. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25541-L25544` → after: `L26133-L26135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26133-L26135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26133-L26135) · [Before (L25541-L25544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L25541-L25544)

```diff
-                         }(DD, aD);
-                         return null !== cD && Lx(ED, cD.phrase) ? [cD] : []
-                       }))
-                     }
+                         }
+                         return -1
+                       }
```

#### 1511. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25546-L25548` → after: `L26137-L26139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26137-L26139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26137-L26139) · [Before (L25546-L25548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L25546-L25548)

```diff
-                     function hx(DD) {
-                       return Mx.has(DD) || xu.c.test(DD)
-                     }
+                       function Jy(UU) {
+                         return (0, Qn.l)(UU).replace(/\s+/g, "")
+                       }
```

#### 1512. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25550-L25560` → after: `L26141-L26147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26141-L26147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26141-L26147) · [Before (L25550-L25560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L25550-L25560)

```diff
-                     function Yx(DD, ED, aD, cD, mD) {
-                       var kD;
-                       if (null === DD || null === ED || null === cD || void 0 === cD || DD.length > fk.r || "" === DD.trim()) return null;
-                       if (Px.test(ED) || !XF(DD).isBalanced) return null;
-                       const TD = lx(mD, `${aD}\n${ED}`, cD)[0],
-                         vD = null === TD || void 0 === TD ? void 0 : TD.event.at;
-                       if (void 0 === TD || void 0 === vD || !Mx.has(TD.path[0])) return null;
-                       const nD = TD.path[TD.path.length - 1],
-                         sD = fx(ED, cD),
-                         ID = sD.has(nD) && [...sD].every((DD => TD.path.includes(DD))),
-                         uD = function(DD, ED) {
+                       function yy(UU) {
+                         var pU, aU;
+                         const EU = UU.line,
+                           cU = void 0 === EU || EU.includes("`") ? null : /^\s*((?:[\w$]+\.)*[\w$]+)\s*\(/.exec(EU),
+                           XU = null === cU ? null : (0, CR.z)(EU, cU[0].length);
+                         if (null === cU || null === XU) return null;
+                         const dU = XU.flatMap((pU => {
```

#### 1513. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25562-L25639` → after: `L26149-L26171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26149-L26171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26149-L26171) · [Before (L25562-L25639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L25562-L25639)

```diff
-                           const cD = [...ED.callbacks, ...null !== (aD = ED.functions) && void 0 !== aD ? aD : []].filter((ED => ED.name === DD));
-                           return 1 === cD.length ? cD[0] : null
-                         }(nD, cD);
-                       if (!ID || null === uD || void 0 === uD.body) return null;
-                       const yD = Cu(DD);
-                       if (NP(DD) || Nx.test(yD)) return null;
-                       const SD = oM(DD, rM(DD)),
-                         CD = null === SD ? null : null === SD.cond ? [] : function(DD) {
-                           const ED = rM(DD);
-                           if (/\|\||\?(?!\.)/.test(ED)) return null;
-                           const aD = [];
-                           let cD = 0,
-                             mD = 0;
-                           for (let kD = 0; kD < ED.length; kD++) {
-                             const TD = ED[kD];
-                             "([{".includes(TD) ? cD++ : ")]}".includes(TD) ? cD-- : 0 === cD && ED.startsWith("&&", kD) && (aD.push(DD.slice(mD, kD).trim()), mD = kD + 2, kD++)
- ... (62 more removed lines; see GitHub link above)
+                           const EU = /^\[\s*(.*?)\s*\]$/.exec(pU),
+                             cU = Sy(null !== (aU = null === EU || void 0 === EU ? void 0 : EU[1]) && void 0 !== aU ? aU : pU);
+                           return null !== cU && iy(cU) === UU.text ? [{
+                             arg: pU,
+                             parts: cU,
+                             isList: null !== EU
+                           }] : []
+                         }));
+                         if (1 !== dU.length) return null;
+                         const {
+                           arg: HU,
+                           parts: sU,
+                           isList: hU
+                         } = dU[0], DU = EU.indexOf(HU, cU[0].length), vU = null !== (pU = null === (aU = /["']/.exec(HU)) || void 0 === aU ? void 0 : aU[0]) && void 0 !== pU ? pU : '"';
+                         return {
+                           line: EU,
+ ... (7 more added lines; see GitHub link above)
```

#### 1514. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25641-L25661` → after: `L26173-L26193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26173-L26193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26173-L26193) · [Before (L25641-L25661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L25641-L25661)

```diff
-                     }
-                     const Ux = [];
- 
-                     function px(DD, ED, aD) {
-                       let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "prose";
-                       const {
-                         codeNames: mD,
-                         apiNames: kD,
-                         t: TD
-                       } = aD;
-                       if (null === mD) return [DD];
-                       const vD = TD(null === kD ? "Not in your code or the game API calls Studio checked" : "Not one of Bloxd's game API calls");
-                       return function(DD, ED) {
-                         let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "prose",
-                           cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-                         const mD = "prose" === aD ? null : cF.exec(DD.trim());
- ... (5 more removed lines; see GitHub link above)
+ 
+                       function ky(UU, pU) {
+                         const aU = UU.findIndex(((aU, EU) => {
+                           const cU = UU[EU + 1];
+                           return "literal" in aU && new RegExp(String.raw`\b${pU}\s*[:#]?\s*$`, "i").test(aU.literal) && void 0 !== cU && "code" in cU
+                         }));
+                         return -1 === aU ? -1 : aU + 1
+                       }
+ 
+                       function oy(UU, pU, aU) {
+                         return UU.map(((UU, EU) => EU === pU ? {
+                           literal: aU
+                         } : UU))
+                       }
+ 
+                       function gy(UU, pU) {
+ ... (5 more added lines; see GitHub link above)
```

#### 1515. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25664-L25679` → after: `L26196-L26199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26196-L26199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L26196-L26199) · [Before (L25664-L25679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L25664-L25679)

```diff
-                         const kD = [];
-                         let TD = 0;
-                         for (const vD of (0, lk.g)(DD, aF, lk.l)) nF(vD[0], ED, aD, cD) || (vD.index > TD && kD.push({
-                           text: DD.slice(TD, vD.index),
-                           isUnknown: !1
-                         }), kD.push(IF(vD[0], vD[0])), TD = vD.index + vD[0].length);
-                         return (TD < DD.length || 0 === kD.length) && kD.push({
-                           text: DD.slice(TD),
-                           isUnknown: !1
-                         }), kD
-                       }(DD, mD, cD, kD).map(((DD, aD) => DD.isUnknown ? (0, QD.jsx)("span", {
-                         className: "StudioAiUnknownCodeName",
-                         title: !0 === DD.isApiCall ? vD : TD("Not found in your code"),
-                         children: DD.text
-                       }, `${ED}-name-${aD}`) : DD.text))
-                     }
+                         return [...UU, {
+                           literal: `. ${pU}`
+                         }]
+                       }
```
