# Changed — Bundle Modifications Report (Part 035 / 145)

- **Updated at**: `2026-12-21T13:26 JST`
- **Part**: `35 / 145` (**410** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 034](part-034.md) · [Part 036 →](part-036.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/167.js` (wnn0nb.b9159c50 → dgk76.0ac415f8 · continued)

- **File**: `bundles/bloxd.io/chunks/js/167.js` (169 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9)

#### 92. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L747-L748` → after: `L747-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L747-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L747-L748) · [Before (L747-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L747-L748)

```diff
-               function Ge(ee) {
-                 return `fires when: ${ee.where}${null===ee.guard?"":` if ${ee.guard}`}`
+               function sk(kk) {
+                 return `fires when: ${kk.where}${null===kk.guard?"":` if ${kk.guard}`}`
```

#### 93. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L751-L763` → after: `L751-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L751-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L751-L763) · [Before (L751-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L751-L763)

```diff
-               function re(ee, Pe, Ne) {
-                 var qe;
-                 let Ye = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Pe.length;
-                 const te = ee => Math.floor(Ne * de[ee]),
-                   le = [],
-                   se = ee.sources.map((ee => `${ee.name} (${ze(ee.chars)} characters)`)),
-                   xe = `Code: ${ze(ee.totalChars)} characters, ${ee.codeBlockCount} code block${1===ee.codeBlockCount?"":"s"}, ${ee.style}. Largest: ${se.join(", ")}.`;
-                 le.push(We(xe, te("sources")));
-                 const Re = new Map;
-                 for (const Me of ee.events) {
-                   var Le;
-                   const ee = Me.isLiteralType ? Me.eventType : `(${Me.eventType})`;
-                   Re.set(ee, [...null !== (Le = Re.get(ee)) && void 0 !== Le ? Le : [], Me])
+               function uk(kk, Rk, jk) {
+                 var Yk;
+                 let wk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Rk.length;
+                 const Tk = kk => Math.floor(jk * Ik[kk]),
+                   ck = [],
+                   yk = kk.sources.map((kk => `${kk.name} (${ak(kk.chars)} characters)`)),
+                   Ak = `Code: ${ak(kk.totalChars)} characters, ${kk.codeBlockCount} code block${1===kk.codeBlockCount?"":"s"}, ${kk.style}. Largest: ${yk.join(", ")}.`;
+                 ck.push(pk(Ak, Tk("sources")));
+                 const Ck = new Map;
+                 for (const rk of kk.events) {
+                   var Ek;
+                   const kk = rk.isLiteralType ? rk.eventType : `(${rk.eventType})`;
+                   Ck.set(kk, [...null !== (Ek = Ck.get(kk)) && void 0 !== Ek ? Ek : [], rk])
```

#### 94. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L765-L769` → after: `L765-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L765-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L765-L769) · [Before (L765-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L765-L769)

```diff
-                 const me = new Map([...Re].map((ee => {
-                     let [Pe, Ne] = ee;
-                     return [Pe.toLowerCase(), {
-                       eventType: Pe,
-                       events: Ne
+                 const Gk = new Map([...Ck].map((kk => {
+                     let [Rk, jk] = kk;
+                     return [Rk.toLowerCase(), {
+                       eventType: Rk,
+                       events: jk
```

#### 95. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L772-L779` → after: `L772-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L772-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L772-L779) · [Before (L772-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L772-L779)

```diff
-                   he = new Set;
-                 let ue = !1;
-                 const He = ee => {
-                     const Pe = Re.has(ee) ? {
-                       eventType: ee,
-                       events: Re.get(ee)
-                     } : me.get(ee.toLowerCase());
-                     return void 0 === Pe ? ue = !0 : he.add(Pe.eventType), Pe
+                   Lk = new Set;
+                 let Dk = !1;
+                 const bk = kk => {
+                     const Rk = Ck.has(kk) ? {
+                       eventType: kk,
+                       events: Ck.get(kk)
+                     } : Gk.get(kk.toLowerCase());
+                     return void 0 === Rk ? Dk = !0 : Lk.add(Rk.eventType), Rk
```

#### 96. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L781` → after: `L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L781) · [Before (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L781)

```diff
-                   Xe = Pe.slice(0, Ye).map((ee => {
+                   Bk = Rk.slice(0, wk).map((kk => {
```

#### 97. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L783-L786` → after: `L783-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L783-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L783-L786) · [Before (L783-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L783-L786)

```diff
-                       eventType: Pe
-                     } = ee;
-                     const Ne = He(Pe);
-                     return void 0 === Ne ? `- ${Pe}: not in the current code` : `- ${Pe}: ${function(ee){const Pe=ee.map(Ge),Ne=[...new Set(ee.flatMap((ee=>null===ee.numberExpression?[]:[ee.numberExpression])))],Me=[...new Set(ee.flatMap((ee=>null===ee.valueExpression?[]:[ee.valu … [truncated]
+                       eventType: Rk
+                     } = kk;
+                     const jk = bk(Rk);
+                     return void 0 === jk ? `- ${Rk}: not in the current code` : `- ${Rk}: ${function(kk){const Rk=kk.map(sk),jk=[...new Set(kk.flatMap((kk=>null===kk.numberExpression?[]:[kk.numberExpression])))],rk=[...new Set(kk.flatMap((kk=>null===kk.valueExpression?[]:[kk.valu … [truncated]
```

#### 98. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L789` → after: `L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L789) · [Before (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L789)

```diff
-                     eventType: Me
+                     eventType: rk
```

#### 99. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L791-L796` → after: `L791-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L791-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L791-L796) · [Before (L791-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L791-L796)

```diff
-                   of Pe.slice(Ye)) He(Me);
-                 Xe.length > 0 && le.push("Events in my data, and where my code sends them:", ...ke(Xe, te("events"), (ee => `- and ${ee} more`)));
-                 const Je = [...Re.keys()].filter((ee => !he.has(ee) && (!ue || Re.get(ee).some((ee => ee.isLiteralType)))));
-                 if (Je.length > 0) {
-                   const ee = `Events my code already sends that my data doesn't show yet, so they are built already: ${Je.join(", ")}.`;
-                   le.push(We(ee, te("codeOnlyEvents")))
+                   of Rk.slice(wk)) bk(rk);
+                 Bk.length > 0 && ck.push("Events in my data, and where my code sends them:", ...zk(Bk, Tk("events"), (kk => `- and ${kk} more`)));
+                 const Hk = [...Ck.keys()].filter((kk => !Lk.has(kk) && (!Dk || Ck.get(kk).some((kk => kk.isLiteralType)))));
+                 if (Hk.length > 0) {
+                   const kk = `Events my code already sends that my data doesn't show yet, so they are built already: ${Hk.join(", ")}.`;
+                   ck.push(pk(kk, Tk("codeOnlyEvents")))
```

#### 100. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L798-L806` → after: `L798-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L798-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L798-L806) · [Before (L798-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L798-L806)

```diff
-                 if (ee.analyticsHelpers.length > 0 && le.push(`My code sends events through its own function${1===ee.analyticsHelpers.length?"":"s"} ${ee.analyticsHelpers.join(", ")}.`), le.push(ee.tracksPlayerPositions ? "My code records where players are, for the heatmaps." : " … [truncated]
-                   const Pe = `Game callbacks my code defines, with their parameters and what runs them, the largest first: ${ee.callbacks.map((ee=>{const Pe=[De.get(ee.name),ee.chars>0?`${ze(ee.chars)} characters`:void 0].filter((ee=>void 0!==ee)),Ne=Ae(ee.name,ee.params);return  … [truncated]
-                   le.push(We(Pe, te("callbacks")))
-                 } else le.push("My code defines no game callbacks.");
-                 const ve = null !== (qe = ee.messages) && void 0 !== qe ? qe : [];
-                 let pe = te("playerText");
-                 if (ve.length > 0) {
-                   const ee = [`${Se} players, with where and its current line if known:`, ...ke(Ze(ve), Math.floor(Ne * Ve), (ee => `- and ${ee} more`))];
-                   le.push(...ee), pe -= ee.join("\n").length + 1
+                 if (kk.analyticsHelpers.length > 0 && ck.push(`My code sends events through its own function${1===kk.analyticsHelpers.length?"":"s"} ${kk.analyticsHelpers.join(", ")}.`), ck.push(kk.tracksPlayerPositions ? "My code records where players are, for the heatmaps." : " … [truncated]
+                   const Rk = `Game callbacks my code defines, with their parameters and what runs them, the largest first: ${kk.callbacks.map((kk=>{const Rk=[Fk.get(kk.name),kk.chars>0?`${ak(kk.chars)} characters`:void 0].filter((kk=>void 0!==kk)),jk=Xk(kk.name,kk.params);return  … [truncated]
+                   ck.push(pk(Rk, Tk("callbacks")))
+                 } else ck.push("My code defines no game callbacks.");
+                 const Zk = null !== (Yk = kk.messages) && void 0 !== Yk ? Yk : [];
+                 let tk = Tk("playerText");
+                 if (Zk.length > 0) {
+                   const kk = [`${Sk} players, with where and its current line if known:`, ...zk(qk(Zk), Math.floor(jk * dk), (kk => `- and ${kk} more`))];
+                   ck.push(...kk), tk -= kk.join("\n").length + 1
```

#### 101. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L808` → after: `L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L808) · [Before (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L808)

```diff
-                 const ne = ve.map((ee => {
+                 const xk = Zk.map((kk => {
```

#### 102. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L810-L812` → after: `L810-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L810-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L810-L812) · [Before (L810-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L810-L812)

```diff
-                       text: Pe
-                     } = ee;
-                     return Pe.toLowerCase()
+                       text: Rk
+                     } = kk;
+                     return Rk.toLowerCase()
```

#### 103. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L814-L824` → after: `L814-L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L814-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L814-L824) · [Before (L814-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L814-L824)

```diff
-                   Ue = ee.playerText.filter((ee => {
-                     const Pe = ee.toLowerCase().trim();
-                     return !ne.some((ee => ee.includes(Pe)))
-                   })).map((ee => `- ${JSON.stringify(Qe(ee,Fe))}`)),
-                   we = ve.length > 0 ? "Other text my game shows players:" : "Text my game shows players, the most useful first:";
-                 Ue.length > 0 && pe > we.length && le.push(we, ...ke(Ue, pe, (ee => `- and ${ee} more`)));
-                 const Ee = 0 === ee.omitted.length ? null : We(`Left out of this summary of my code: ${ee.omitted.join("; ")}.`, te("notes")),
-                   Te = Ne - le.join("\n").length - 1 - (null === Ee ? 0 : Ee.length + 1);
-                 return le.push(... function(ee, Pe) {
-                   let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Pe;
-                   const qe = ee.map((ee => {
+                   Jk = kk.playerText.filter((kk => {
+                     const Rk = kk.toLowerCase().trim();
+                     return !xk.some((kk => kk.includes(Rk)))
+                   })).map((kk => `- ${JSON.stringify(Uk(kk,lk))}`)),
+                   Nk = Zk.length > 0 ? "Other text my game shows players:" : "Text my game shows players, the most useful first:";
+                 Jk.length > 0 && tk > Nk.length && ck.push(Nk, ...zk(Jk, tk, (kk => `- and ${kk} more`)));
+                 const vk = 0 === kk.omitted.length ? null : pk(`Left out of this summary of my code: ${kk.omitted.join("; ")}.`, Tk("notes")),
+                   fk = jk - ck.join("\n").length - 1 - (null === vk ? 0 : vk.length + 1);
+                 return ck.push(... function(kk, Rk) {
+                   let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Rk;
+                   const Yk = kk.map((kk => {
```

#### 104. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L826-L831` → after: `L826-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L826-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L826-L831) · [Before (L826-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L826-L831)

```diff
-                         name: Pe,
-                         value: Ne,
-                         declaredWith: Me
-                       } = ee;
-                       const qe = (0, ye.k)(Pe);
-                       return null !== qe ? `${qe.object} { ${qe.key}: ${Ne} }` : `${void 0===Me?"":`${Me} `}${Pe} = ${Ne}`
+                         name: Rk,
+                         value: jk,
+                         declaredWith: rk
+                       } = kk;
+                       const Yk = (0, Qk.j)(Rk);
+                       return null !== Yk ? `${Yk.object} { ${Yk.key}: ${jk} }` : `${void 0===rk?"":`${rk} `}${Rk} = ${jk}`
```

#### 105. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L833-L838` → after: `L833-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L833-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L833-L838) · [Before (L833-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L833-L838)

```diff
-                     Ye = ee.map((ee => void 0 === ee.usedIn ? null : (0, Me.e)(ee.name, ee.usedIn, ee.value))),
-                     te = Pe => null !== Ye[Pe] ? 2 : Number(je.test(ee[Pe].usedIn)),
-                     le = ee.map(((ee, Pe) => ({
-                       index: Pe,
-                       usedIn: ee.usedIn
-                     }))).filter((ee => {
+                     wk = kk.map((kk => void 0 === kk.usedIn ? null : (0, rk.e)(kk.name, kk.usedIn, kk.value))),
+                     Tk = Rk => null !== wk[Rk] ? 2 : Number(nk.test(kk[Rk].usedIn)),
+                     ck = kk.map(((kk, Rk) => ({
+                       index: Rk,
+                       usedIn: kk.usedIn
+                     }))).filter((kk => {
```

#### 106. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L840-L846` → after: `L840-L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L840-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L840-L846) · [Before (L840-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L840-L846)

```diff
-                         usedIn: Pe
-                       } = ee;
-                       return void 0 !== Pe
-                     })).sort(((ee, Pe) => te(ee.index) - te(Pe.index) || Pe.index - ee.index)),
-                     se = "Constants my code is tuned by, each with the first code that reads it, which shows what a bigger or smaller number does:";
-                   for (let Me = 0; Me < le.length; Me++) {
-                     const Ne = new Set(le.slice(0, Me).map((ee => {
+                         usedIn: Rk
+                       } = kk;
+                       return void 0 !== Rk
+                     })).sort(((kk, Rk) => Tk(kk.index) - Tk(Rk.index) || Rk.index - kk.index)),
+                     yk = "Constants my code is tuned by, each with the first code that reads it, which shows what a bigger or smaller number does:";
+                   for (let rk = 0; rk < ck.length; rk++) {
+                     const jk = new Set(ck.slice(0, rk).map((kk => {
```

#### 107. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L848-L850` → after: `L848-L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L848-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L848-L850) · [Before (L848-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L848-L850)

```diff
-                           index: Pe
-                         } = ee;
-                         return Pe
+                           index: Rk
+                         } = kk;
+                         return Rk
```

#### 108. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L852-L855` → after: `L852-L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L852-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L852-L855) · [Before (L852-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L852-L855)

```diff
-                       ye = ee.map(((ee, Pe) => {
-                         if (void 0 === ee.usedIn || Ne.has(Pe)) return `- ${qe[Pe]}`;
-                         const Me = Ye[Pe];
-                         return null === Me ? `- ${qe[Pe]}, used in: ${ee.usedIn}` : `- ${qe[Pe]}, used in: ${ee.usedIn.replace(/;$/,"")}. So ${Me}`
+                       Qk = kk.map(((kk, Rk) => {
+                         if (void 0 === kk.usedIn || jk.has(Rk)) return `- ${Yk[Rk]}`;
+                         const rk = wk[Rk];
+                         return null === rk ? `- ${Yk[Rk]}, used in: ${kk.usedIn}` : `- ${Yk[Rk]}, used in: ${kk.usedIn.replace(/;$/,"")}. So ${rk}`
```

#### 109. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L857` → after: `L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L857) · [Before (L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L857)

```diff
-                     if ([se, ...ye].join("\n").length <= Pe) return [se, ...ye]
+                     if ([yk, ...Qk].join("\n").length <= Rk) return [yk, ...Qk]
```

#### 110. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L859-L861` → after: `L859-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L859-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L859-L861) · [Before (L859-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L859-L861)

```diff
-                   const Qe = ke(qe, Math.min(Pe, Ne) - 40, (ee => `and ${ee} more`));
-                   return 0 === Qe.length ? [] : [`Constants my code is tuned by: ${Ce(Qe).join("; ")}.`]
-                 }(ee.constants, Math.max(te("constants"), Math.min(Te, Math.floor(Ne * Ke))), te("constants"))), null !== Ee && le.push(Ee), le
+                   const Uk = zk(Yk, Math.min(Rk, jk) - 40, (kk => `and ${kk} more`));
+                   return 0 === Uk.length ? [] : [`Constants my code is tuned by: ${mk(Uk).join("; ")}.`]
+                 }(kk.constants, Math.max(Tk("constants"), Math.min(fk, Math.floor(jk * Kk))), Tk("constants"))), null !== vk && ck.push(vk), ck
```

#### 111. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L863-L874` → after: `L863-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L863-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L863-L874) · [Before (L863-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L863-L874)

```diff
-               const Be = /^(.+?) \{ (.*) \}$/;
- 
-               function Ce(ee) {
-                 const Pe = [];
-                 let Ne = null;
-                 for (const qe of ee) {
-                   var Me;
-                   const ee = Be.exec(qe);
-                   null === ee || (null === (Me = Ne) || void 0 === Me ? void 0 : Me.object) !== ee[1] ? (Ne = null === ee ? null : {
-                     object: ee[1],
-                     properties: [ee[2]]
-                   }, Pe.push(qe)) : (Ne.properties.push(ee[2]), Pe[Pe.length - 1] = `${Ne.object} { ${Ne.properties.join(", ")} }`)
+               const Pk = /^(.+?) \{ (.*) \}$/;
+ 
+               function mk(kk) {
+                 const Rk = [];
+                 let jk = null;
+                 for (const Yk of kk) {
+                   var rk;
+                   const kk = Pk.exec(Yk);
+                   null === kk || (null === (rk = jk) || void 0 === rk ? void 0 : rk.object) !== kk[1] ? (jk = null === kk ? null : {
+                     object: kk[1],
+                     properties: [kk[2]]
+                   }, Rk.push(Yk)) : (jk.properties.push(kk[2]), Rk[Rk.length - 1] = `${jk.object} { ${jk.properties.join(", ")} }`)
```

#### 112. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L876` → after: `L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L876) · [Before (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L876)

```diff
-                 return Pe
+                 return Rk
```

#### 113. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L878` → after: `L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L878) · [Before (L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L878)

```diff
-               const fe = 8, Ie = 4, ie = 4, Oe = 60;
+               const hk = 8, gk = 4, ek = 4, Wk = 60;
```

#### 114. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L880-L883` → after: `L880-L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L880-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L880-L883) · [Before (L880-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L880-L883)

```diff
-               function ce(ee, Pe) {
-                 var Ne, Me, ye;
-                 const Ye = [],
-                   te = Pe.slice(0, fe).map((ee => {
+               function Ok(kk, Rk) {
+                 var jk, rk, Qk;
+                 const wk = [],
+                   Tk = Rk.slice(0, hk).map((kk => {
```

#### 115. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L885-L890` → after: `L885-L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L885-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L885-L890) · [Before (L885-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L885-L890)

```diff
-                       eventType: Pe,
-                       values: Ne
-                     } = ee;
-                     const Me = (null !== Ne && void 0 !== Ne ? Ne : []).filter((ee => "" !== ee)),
-                       qe = Me.slice(0, Ie).join(", ");
-                     return 0 === Me.length ? Pe : `${Pe} (${qe}${Me.length>Ie?", \u2026":""})`
+                       eventType: Rk,
+                       values: jk
+                     } = kk;
+                     const rk = (null !== jk && void 0 !== jk ? jk : []).filter((kk => "" !== kk)),
+                       Yk = rk.slice(0, gk).join(", ");
+                     return 0 === rk.length ? Rk : `${Rk} (${Yk}${rk.length>gk?", \u2026":""})`
```

#### 116. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L892` → after: `L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L892) · [Before (L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L892)

```diff
-                   le = new Set(Pe.map((ee => {
+                   ck = new Set(Rk.map((kk => {
```

#### 117. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L894-L896` → after: `L894-L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L894-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L894-L896) · [Before (L894-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L894-L896)

```diff
-                       eventType: Pe
-                     } = ee;
-                     return Pe.toLowerCase()
+                       eventType: Rk
+                     } = kk;
+                     return Rk.toLowerCase()
```

#### 118. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L898-L904` → after: `L898-L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L898-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L898-L904) · [Before (L898-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L898-L904)

```diff
-                   se = (null !== (Ne = null === ee || void 0 === ee ? void 0 : ee.events) && void 0 !== Ne ? Ne : []).filter((ee => ee.isLiteralType && !le.has(ee.eventType.toLowerCase()))).map((ee => ee.eventType)),
-                   xe = [...te, ...new Set(se)].slice(0, fe + 2);
-                 xe.length > 0 && Ye.push(`- Logs these custom events: ${xe.join(", ")}.`);
-                 const Re = (0, qe.y)(ee);
-                 if (null !== Re && Ye.push(`- When a player joins (onPlayerJoin), my code already ${Re}.`), null !== ee && 0 === (null !== (Me = null === (ye = ee.messages) || void 0 === ye ? void 0 : ye.length) && void 0 !== Me ? Me : 0)) {
-                   const Pe = ee.playerText.slice(0, ie).map((ee => JSON.stringify(Qe(ee, Oe))));
-                   Pe.length > 0 && Ye.push(`- Already shows players messages like ${Pe.join(", ")}: an idea can change one, rather than add it again.`)
+                   yk = (null !== (jk = null === kk || void 0 === kk ? void 0 : kk.events) && void 0 !== jk ? jk : []).filter((kk => kk.isLiteralType && !ck.has(kk.eventType.toLowerCase()))).map((kk => kk.eventType)),
+                   Ak = [...Tk, ...new Set(yk)].slice(0, hk + 2);
+                 Ak.length > 0 && wk.push(`- Logs these custom events: ${Ak.join(", ")}.`);
+                 const Ck = (0, Yk.v)(kk);
+                 if (null !== Ck && wk.push(`- When a player joins (onPlayerJoin), my code already ${Ck}.`), null !== kk && 0 === (null !== (rk = null === (Qk = kk.messages) || void 0 === Qk ? void 0 : Qk.length) && void 0 !== rk ? rk : 0)) {
+                   const Rk = kk.playerText.slice(0, ek).map((kk => JSON.stringify(Uk(kk, Wk))));
+                   Rk.length > 0 && wk.push(`- Already shows players messages like ${Rk.join(", ")}: an idea can change one, rather than add it again.`)
```

#### 119. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L906` → after: `L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L906) · [Before (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L906)

```diff
-                 return Ye
+                 return wk
```

#### 120. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L908-L919` → after: `L908-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L908-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L908-L919) · [Before (L908-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L908-L919)

```diff
-             }, 9576: (ee, Pe, Ne) => {
-               Ne.d(Pe, {
-                 d: () => le,
-                 h: () => Se,
-                 j: () => ue,
-                 k: () => te,
-                 l: () => qe,
-                 o: () => Ye,
-                 q: () => Le,
-                 u: () => Qe,
-                 x: () => Re,
-                 y: () => se
+             }, 9529: (kk, Rk, jk) => {
+               jk.d(Rk, {
+                 c: () => ck,
+                 g: () => Sk,
+                 i: () => Dk,
+                 j: () => Tk,
+                 m: () => Yk,
+                 o: () => wk,
+                 r: () => Ek,
+                 s: () => Uk,
+                 v: () => Ck,
+                 z: () => yk
```

#### 121. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L921` → after: `L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L921) · [Before (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L921)

```diff
-               const Me = [{
+               const rk = [{
```

#### 122. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L949` → after: `L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L949) · [Before (L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L949)

```diff
-                 qe = new Set(Me.map((ee => {
+                 Yk = new Set(rk.map((kk => {
```

#### 123. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L951-L953` → after: `L951-L953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L951-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L951-L953) · [Before (L951-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L951-L953)

```diff
-                     call: Pe
-                   } = ee;
-                   return /^api\.(\w+)/.exec(Pe)[1]
+                     call: Rk
+                   } = kk;
+                   return /^api\.(\w+)/.exec(Rk)[1]
```

#### 124. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L955` → after: `L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L955) · [Before (L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L955)

```diff
-                 ye = "Game API calls";
+                 Qk = "Game API calls";
```

#### 125. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L957-L958` → after: `L957-L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L957-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L957-L958) · [Before (L957-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L957-L958)

```diff
-               function Ye() {
-                 return [`${ye}, the only ones your code may use (playerId: the player, as my callback names it):`, ...Me.map((ee => {
+               function wk() {
+                 return [`${Qk}, the only ones your code may use (playerId: the player, as my callback names it):`, ...rk.map((kk => {
```

#### 126. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L960-L963` → after: `L960-L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L960-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L960-L963) · [Before (L960-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L960-L963)

```diff
-                     call: Pe,
-                     does: Ne
-                   } = ee;
-                   return `- \`${Pe}\`: ${Ne}`
+                     call: Rk,
+                     does: jk
+                   } = kk;
+                   return `- \`${Rk}\`: ${jk}`
```

#### 127. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L967-L971` → after: `L967-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L967-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L967-L971) · [Before (L967-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L967-L971)

```diff
-               function te(ee) {
-                 const Pe = ee.lastIndexOf(".");
-                 return -1 === Pe ? null : {
-                   object: ee.slice(0, Pe),
-                   key: ee.slice(Pe + 1)
+               function Tk(kk) {
+                 const Rk = kk.lastIndexOf(".");
+                 return -1 === Rk ? null : {
+                   object: kk.slice(0, Rk),
+                   key: kk.slice(Rk + 1)
```

#### 128. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L975-L976` → after: `L975-L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L975-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L975-L976) · [Before (L975-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L975-L976)

```diff
-               function le(ee) {
-                 const Pe = new Map;
+               function ck(kk) {
+                 const Rk = new Map;
```

#### 129. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L978` → after: `L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L978) · [Before (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L978)

```diff
-                     name: ye
+                     name: Qk
```

#### 130. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L980-L983` → after: `L980-L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L980-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L980-L983) · [Before (L980-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L980-L983)

```diff
-                   of ee) {
-                   var Ne, Me, qe;
-                   const ee = null !== (Ne = null === (Me = te(ye)) || void 0 === Me ? void 0 : Me.key) && void 0 !== Ne ? Ne : ye;
-                   Pe.set(ee, (null !== (qe = Pe.get(ee)) && void 0 !== qe ? qe : 0) + 1)
+                   of kk) {
+                   var jk, rk, Yk;
+                   const kk = null !== (jk = null === (rk = Tk(Qk)) || void 0 === rk ? void 0 : rk.key) && void 0 !== jk ? jk : Qk;
+                   Rk.set(kk, (null !== (Yk = Rk.get(kk)) && void 0 !== Yk ? Yk : 0) + 1)
```

#### 131. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L985` → after: `L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L985) · [Before (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L985)

```diff
-                 return Pe
+                 return Rk
```

#### 132. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L988-L991` → after: `L988-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L988-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L988-L991) · [Before (L988-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L988-L991)

```diff
-               function se(ee, Pe) {
-                 var Ne;
-                 const Me = null === (Ne = te(ee)) || void 0 === Ne ? void 0 : Ne.key;
-                 return void 0 !== Me && 1 === Pe.get(Me) ? Me : null
+               function yk(kk, Rk) {
+                 var jk;
+                 const rk = null === (jk = Tk(kk)) || void 0 === jk ? void 0 : jk.key;
+                 return void 0 !== rk && 1 === Rk.get(rk) ? rk : null
```

#### 133. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L994-L996` → after: `L994-L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L994-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L994-L996) · [Before (L994-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L994-L996)

```diff
-               function Qe(ee) {
-                 const Pe = ee.trim();
-                 return /^[-+]?\d[\d_]*(?:\.\d+)?$/.test(Pe) ? Number(Pe.replace(/_/g, "")) : null
+               function Uk(kk) {
+                 const Rk = kk.trim();
+                 return /^[-+]?\d[\d_]*(?:\.\d+)?$/.test(Rk) ? Number(Rk.replace(/_/g, "")) : null
```

#### 134. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L999` → after: `L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L999) · [Before (L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L999)

```diff
-               function xe(ee) {
+               function Ak(kk) {
```

#### 135. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1001-L1008` → after: `L1001-L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1001-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L1001-L1008) · [Before (L1001-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L1001-L1008)

```diff
-                   name: Pe,
-                   value: Ne,
-                   declaredWith: Me,
-                   isOwnLine: qe
-                 } = ee;
-                 if (void 0 === Me || !0 !== qe || Ne.includes("\u2026") || /^["'`]/.test(Ne)) return null;
-                 const ye = te(Pe);
-                 return null === ye ? `${Me} ${Pe} = ${Ne}` : `${ye.key}: ${Ne},`
+                   name: Rk,
+                   value: jk,
+                   declaredWith: rk,
+                   isOwnLine: Yk
+                 } = kk;
+                 if (void 0 === rk || !0 !== Yk || jk.includes("\u2026") || /^["'`]/.test(jk)) return null;
+                 const Qk = Tk(Rk);
+                 return null === Qk ? `${rk} ${Rk} = ${jk}` : `${Qk.key}: ${jk},`
```

#### 136. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1011-L1015` → after: `L1011-L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1011-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L1011-L1015) · [Before (L1011-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L1011-L1015)

```diff
-               function Re(ee) {
-                 return null === ee || void 0 === ee ? null : new Map(ee.constants.flatMap((ee => {
-                   const Pe = xe(ee);
-                   return null === Pe ? [] : [
-                     [ee.name, Pe]
+               function Ck(kk) {
+                 return null === kk || void 0 === kk ? null : new Map(kk.constants.flatMap((kk => {
+                   const Rk = Ak(kk);
+                   return null === Rk ? [] : [
+                     [kk.name, Rk]
```

#### 137. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1020-L1024` → after: `L1020-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1020-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L1020-L1024) · [Before (L1020-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L1020-L1024)

```diff
-               function Le(ee) {
-                 const Pe = xe(ee);
-                 if (null === Pe) return null;
-                 const Ne = te(ee.name);
-                 return `current line \`${Pe}\`${null===Ne?"":` inside \`${Ne.object}\``}`
+               function Ek(kk) {
+                 const Rk = Ak(kk);
+                 if (null === Rk) return null;
+                 const jk = Tk(kk.name);
+                 return `current line \`${Rk}\`${null===jk?"":` inside \`${jk.object}\``}`
```

#### 138. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1026-L1033` → after: `L1026-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1026-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L1026-L1033) · [Before (L1026-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L1026-L1033)

```diff
-               const me = /^(?:(const|let|var)\s+)?([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\s*[:=]\s*([-+\d.\s*/()_]*\d[-+\d.\s*/()_]*?)\s*[;,]?\s*(?:\/\/.*)?$/,
-                 he = 200;
- 
-               function ue(ee) {
-                 const Pe = ee.length > he ? null : me.exec(ee.trim());
-                 return null === Pe ? null : {
-                   path: Pe[2],
-                   value: Pe[3].trim()
+               const Gk = /^(?:(const|let|var)\s+)?([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\s*[:=]\s*([-+\d.\s*/()_]*\d[-+\d.\s*/()_]*?)\s*[;,]?\s*(?:\/\/.*)?$/,
+                 Lk = 200;
+ 
+               function Dk(kk) {
+                 const Rk = kk.length > Lk ? null : Gk.exec(kk.trim());
+                 return null === Rk ? null : {
+                   path: Rk[2],
+                   value: Rk[3].trim()
```

#### 139. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1036-L1050` → after: `L1036-L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1036-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L1036-L1050) · [Before (L1036-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L1036-L1050)

```diff
-               const He = /replace the line `([A-Za-z_$][\w$]*)\s*:[^`]*`/i,
-                 Xe = /replace the line `(const|let|var)\s+([A-Za-z_$][\w$]*)\s*=[^`]*`/i,
-                 de = /\binside `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)`/i,
-                 Ve = /replace the line `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+)\s*=\s*([^`;]+?)\s*;?\s*`/i,
-                 Fe = /[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/g;
- 
-               function Se(ee, Pe, Ne, Me) {
-                 var qe, ye, Ye;
-                 let le = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-                 const se = ee.split("\n").filter((ee => "" !== ee.trim())),
-                   Qe = 1 === se.length ? se[0].trim() : "",
-                   xe = Qe.length > he ? null : me.exec(Qe);
-                 if (null === xe) return {
-                   code: ee,
-                   where: Pe
+               const bk = /replace the line `([A-Za-z_$][\w$]*)\s*:[^`]*`/i,
+                 Bk = /replace the line `(const|let|var)\s+([A-Za-z_$][\w$]*)\s*=[^`]*`/i,
+                 Ik = /\binside `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)`/i,
+                 dk = /replace the line `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+)\s*=\s*([^`;]+?)\s*;?\s*`/i,
+                 lk = /[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/g;
+ 
+               function Sk(kk, Rk, jk, rk) {
+                 var Yk, Qk, wk;
+                 let ck = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+                 const yk = kk.split("\n").filter((kk => "" !== kk.trim())),
+                   Uk = 1 === yk.length ? yk[0].trim() : "",
+                   Ak = Uk.length > Lk ? null : Gk.exec(Uk);
+                 if (null === Ak) return {
+                   code: kk,
+                   where: Rk
```

#### 140. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1052-L1055` → after: `L1052-L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1052-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L1052-L1055) · [Before (L1052-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L1052-L1055)

```diff
-                 const [, Re, Le, ue] = xe, Se = te(Le), je = null !== (qe = null === Se || void 0 === Se ? void 0 : Se.key) && void 0 !== qe ? qe : Le, Ke = `${je}: ${ue.trim()},`, ze = null === Pe || null === (ye = de.exec(Pe)) || void 0 === ye ? void 0 : ye[1];
-                 if (null !== Se && void 0 !== ze && !Ze(ze, Se.object)) return {
-                   code: ee,
-                   where: Pe
+                 const [, Ck, Ek, Dk] = Ak, Sk = Tk(Ek), nk = null !== (Yk = null === Sk || void 0 === Sk ? void 0 : Sk.key) && void 0 !== Yk ? Yk : Ek, Kk = `${nk}: ${Dk.trim()},`, ak = null === Rk || null === (Qk = Ik.exec(Rk)) || void 0 === Qk ? void 0 : Qk[1];
+                 if (null !== Sk && void 0 !== ak && !qk(ak, Sk.object)) return {
+                   code: kk,
+                   where: Rk
```

#### 141. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1057-L1059` → after: `L1057-L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1057-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L1057-L1059) · [Before (L1057-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L1057-L1059)

```diff
-                 if (null !== Pe && (null === (Ye = He.exec(Pe)) || void 0 === Ye ? void 0 : Ye[1]) === je) return {
-                   code: Ke,
-                   where: Pe
+                 if (null !== Rk && (null === (wk = bk.exec(Rk)) || void 0 === wk ? void 0 : wk[1]) === nk) return {
+                   code: Kk,
+                   where: Rk
```

#### 142. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1061-L1064` → after: `L1061-L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1061-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L1061-L1064) · [Before (L1061-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L1061-L1064)

```diff
-                 const We = null === Pe ? null : Xe.exec(Pe);
-                 if (null === Se && void 0 === Re && (null === We || void 0 === We ? void 0 : We[2]) === Le) return {
-                   code: `${We[1]} ${Le} = ${ue.trim()}`,
-                   where: Pe
+                 const pk = null === Rk ? null : Bk.exec(Rk);
+                 if (null === Sk && void 0 === Ck && (null === pk || void 0 === pk ? void 0 : pk[2]) === Ek) return {
+                   code: `${pk[1]} ${Ek} = ${Dk.trim()}`,
+                   where: Rk
```

#### 143. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1066-L1068` → after: `L1066-L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1066-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L1066-L1068) · [Before (L1066-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L1066-L1068)

```diff
-                 if (null === Se || !0 !== (null === Ne || void 0 === Ne ? void 0 : Ne.has(Le))) return {
-                   code: ee,
-                   where: Pe
+                 if (null === Sk || !0 !== (null === jk || void 0 === jk ? void 0 : jk.has(Ek))) return {
+                   code: kk,
+                   where: Rk
```

#### 144. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1070-L1072` → after: `L1070-L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1070-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L1070-L1072) · [Before (L1070-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L1070-L1072)

```diff
-                 if (!(null === Pe || /\breplace the line\b/i.test(Pe) || [...Pe.matchAll(Fe)].some((ee => {
-                     let [Pe] = ee;
-                     return Ze(Pe, Se.object)
+                 if (!(null === Rk || /\breplace the line\b/i.test(Rk) || [...Rk.matchAll(lk)].some((kk => {
+                     let [Rk] = kk;
+                     return qk(Rk, Sk.object)
```

#### 145. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1074-L1075` → after: `L1074-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1074-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L1074-L1075) · [Before (L1074-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L1074-L1075)

```diff
-                   code: ee,
-                   where: Pe
+                   code: kk,
+                   where: Rk
```

#### 146. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1077-L1082` → after: `L1077-L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1077-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L1077-L1082) · [Before (L1077-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L1077-L1082)

```diff
-                 const ke = null === le || void 0 === le ? void 0 : le.get(Le),
-                   De = null === Pe ? null : Ve.exec(Pe),
-                   Je = void 0 !== ke && ke.startsWith(`${je}:`) ? ke : null !== De && De[1] === Le ? `${je}: ${De[2].trim()},` : null;
-                 return null !== Je ? {
-                   code: Ke,
-                   where: `${Me("Replace the line")} \`${Je}\` ${Me("inside")} \`${Se.object}\``
+                 const zk = null === ck || void 0 === ck ? void 0 : ck.get(Ek),
+                   Fk = null === Rk ? null : dk.exec(Rk),
+                   Hk = void 0 !== zk && zk.startsWith(`${nk}:`) ? zk : null !== Fk && Fk[1] === Ek ? `${nk}: ${Fk[2].trim()},` : null;
+                 return null !== Hk ? {
+                   code: Kk,
+                   where: `${rk("Replace the line")} \`${Hk}\` ${rk("inside")} \`${Sk.object}\``
```

#### 147. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1084-L1085` → after: `L1084-L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1084-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L1084-L1085) · [Before (L1084-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L1084-L1085)

```diff
-                   code: Ke,
-                   where: void 0 === ze ? `${Me("Replace the line starting")} \`${je}:\` ${Me("inside")} \`${Se.object}\`` : Pe
+                   code: Kk,
+                   where: void 0 === ak ? `${rk("Replace the line starting")} \`${nk}:\` ${rk("inside")} \`${Sk.object}\`` : Rk
```

#### 148. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1089-L1090` → after: `L1089-L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1089-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L1089-L1090) · [Before (L1089-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L1089-L1090)

```diff
-               function Ze(ee, Pe) {
-                 return ee === Pe || Pe.startsWith(`${ee}.`)
+               function qk(kk, Rk) {
+                 return kk === Rk || Rk.startsWith(`${kk}.`)
```

#### 149. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1092-L1110` → after: `L1092-L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1092-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L1092-L1110) · [Before (L1092-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L1092-L1110)

```diff
-             }, 9540: (ee, Pe, Ne) => {
-               Ne.d(Pe, {
-                 A: () => ue,
-                 E: () => de,
-                 G: () => Fe,
-                 H: () => Xe,
-                 J: () => xe,
-                 L: () => se,
-                 M: () => Le,
-                 b: () => me,
-                 e: () => te,
-                 f: () => Ye,
-                 h: () => he,
-                 i: () => Re,
-                 k: () => Qe,
-                 n: () => ye,
- ... (3 more removed lines; see GitHub link above)
+             }, 9469: (kk, Rk, jk) => {
+               jk.d(Rk, {
+                 B: () => Ik,
+                 F: () => lk,
+                 G: () => Bk,
+                 K: () => Ak,
+                 N: () => yk,
+                 R: () => Ek,
+                 c: () => Gk,
+                 d: () => Tk,
+                 e: () => wk,
+                 h: () => Lk,
+                 l: () => Ck,
+                 o: () => Uk,
+                 p: () => Qk,
+                 s: () => Yk,
+ ... (3 more added lines; see GitHub link above)
```

#### 150. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1112-L1114` → after: `L1112-L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1112-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L1112-L1114) · [Before (L1112-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L1112-L1114)

```diff
-               var Me = Ne(7932);
-               const qe = 2e3,
-                 ye = 2e4;
+               var rk = jk(7881);
+               const Yk = 2e3,
+                 Qk = 2e4;
```

#### 151. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1116-L1117` → after: `L1116-L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1116-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L1116-L1117) · [Before (L1116-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L1116-L1117)

```diff
-               function Ye(ee) {
-                 return ee.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
+               function wk(kk) {
+                 return kk.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
```

#### 152. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1120-L1121` → after: `L1120-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1120-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L1120-L1121) · [Before (L1120-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L1120-L1121)

```diff
-               function te(ee) {
-                 return ee.replace(/\$/g, "\\$")
+               function Tk(kk) {
+                 return kk.replace(/\$/g, "\\$")
```

#### 153. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1123` → after: `L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L1123) · [Before (L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L1123)

```diff
-               const le = /[.!?](?=\s|\*|_|$)|\n|$/g;
+               const ck = /[.!?](?=\s|\*|_|$)|\n|$/g;
```

#### 154. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1125-L1128` → after: `L1125-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1125-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L1125-L1128) · [Before (L1125-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L1125-L1128)

```diff
-               function se(ee, Pe) {
-                 le.lastIndex = Pe;
-                 const Ne = le.exec(ee);
-                 return Ne.index + Ne[0].length
+               function yk(kk, Rk) {
+                 ck.lastIndex = Rk;
+                 const jk = ck.exec(kk);
+                 return jk.index + jk[0].length
```

#### 155. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1131-L1132` → after: `L1131-L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1131-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L1131-L1132) · [Before (L1131-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L1131-L1132)

```diff
-               function Qe(ee) {
-                 return (0, Me.u)(ee, /\s+/g, (0, Me.p)(".!?")).flatMap((ee => ee.split("\n")))
+               function Uk(kk) {
+                 return (0, rk.v)(kk, /\s+/g, (0, rk.q)(".!?")).flatMap((kk => kk.split("\n")))
```

#### 156. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1135-L1140` → after: `L1135-L1140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1135-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L1135-L1140) · [Before (L1135-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L1135-L1140)

```diff
-               function xe(ee, Pe) {
-                 let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Pe;
-                 const Me = [...ee.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((ee => ee.index)),
-                   qe = Me.filter((ee => ee < Pe)),
-                   ye = Me.find((ee => ee >= Ne));
-                 return [0 === qe.length ? 0 : qe.at(-1) + 1, void 0 === ye ? ee.length : ye + 1]
+               function Ak(kk, Rk) {
+                 let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Rk;
+                 const rk = [...kk.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((kk => kk.index)),
+                   Yk = rk.filter((kk => kk < Rk)),
+                   Qk = rk.find((kk => kk >= jk));
+                 return [0 === Yk.length ? 0 : Yk.at(-1) + 1, void 0 === Qk ? kk.length : Qk + 1]
```

#### 157. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1143-L1145` → after: `L1143-L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1143-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L1143-L1145) · [Before (L1143-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L1143-L1145)

```diff
-               function Re(ee, Pe) {
-                 const Ne = ee.charCodeAt(Pe - 1);
-                 return ee.slice(0, Pe > 0 && Pe < ee.length && Ne >= 55296 && Ne <= 56319 ? Pe - 1 : Pe)
+               function Ck(kk, Rk) {
+                 const jk = kk.charCodeAt(Rk - 1);
+                 return kk.slice(0, Rk > 0 && Rk < kk.length && jk >= 55296 && jk <= 56319 ? Rk - 1 : Rk)
```

#### 158. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1148-L1149` → after: `L1148-L1149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1148-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L1148-L1149) · [Before (L1148-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L1148-L1149)

```diff
-               function Le(ee, Pe) {
-                 return `${Pe}${ee.replace(/\\/g,"\\\\").split(Pe).join(`\\${Pe}`)}${Pe}`
+               function Ek(kk, Rk) {
+                 return `${Rk}${kk.replace(/\\/g,"\\\\").split(Rk).join(`\\${Rk}`)}${Rk}`
```

#### 159. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1152-L1153` → after: `L1152-L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1152-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L1152-L1153) · [Before (L1152-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L1152-L1153)

```diff
-               function me(ee) {
-                 return ee.charAt(0).toUpperCase() + ee.slice(1)
+               function Gk(kk) {
+                 return kk.charAt(0).toUpperCase() + kk.slice(1)
```

#### 160. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1156-L1157` → after: `L1156-L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1156-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L1156-L1157) · [Before (L1156-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L1156-L1157)

```diff
-               function he(ee) {
-                 return Math.round(ee).toLocaleString("en-US")
+               function Lk(kk) {
+                 return Math.round(kk).toLocaleString("en-US")
```

#### 161. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1160-L1161` → after: `L1160-L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1160-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L1160-L1161) · [Before (L1160-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L1160-L1161)

```diff
-               function ue(ee) {
-                 return ee.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((ee => "" !== ee))
+               function Dk(kk) {
+                 return kk.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((kk => "" !== kk))
```

#### 162. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1163` → after: `L1163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L1163) · [Before (L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L1163)

```diff
-               const He = 3;
+               const bk = 3;
```

#### 163. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1165-L1166` → after: `L1165-L1166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1165-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L1165-L1166) · [Before (L1165-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L1165-L1166)

```diff
-               function Xe(ee, Pe) {
-                 return ue(ee).filter((ee => ee.length >= He && !/\d/.test(ee))).map((ee => `${ee} ${Pe}`))
+               function Bk(kk, Rk) {
+                 return Dk(kk).filter((kk => kk.length >= bk && !/\d/.test(kk))).map((kk => `${kk} ${Rk}`))
```

#### 164. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1169-L1170` → after: `L1169-L1170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1169-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L1169-L1170) · [Before (L1169-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L1169-L1170)

```diff
-               function de(ee) {
-                 return ee.split(/[\s:_]+/).filter((ee => "" !== ee)).map(Ye).join("[`:_\\s]+")
+               function Ik(kk) {
+                 return kk.split(/[\s:_]+/).filter((kk => "" !== kk)).map(wk).join("[`:_\\s]+")
```

#### 165. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1173-L1174` → after: `L1173-L1174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1173-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L1173-L1174) · [Before (L1173-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L1173-L1174)

```diff
-               function Ve(ee) {
-                 return ue(ee.split(".").pop())
+               function dk(kk) {
+                 return Dk(kk.split(".").pop())
```

#### 166. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1177-L1178` → after: `L1177-L1178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1177-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L1177-L1178) · [Before (L1177-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L1177-L1178)

```diff
-               function Fe(ee) {
-                 return ee.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
+               function lk(kk) {
+                 return kk.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
```

#### 167. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1181-L1182` → after: `L1181-L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1181-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L1181-L1182) · [Before (L1181-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L1181-L1182)

```diff
-               function Se(ee) {
-                 let Pe = null;
+               function Sk(kk) {
+                 let Rk = null;
```

#### 168. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1184-L1187` → after: `L1184-L1187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1184-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L1184-L1187) · [Before (L1184-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L1184-L1187)

```diff
-                   const Ne = Pe ??= ee();
-                   return Ne.catch((() => {
-                     Pe === Ne && (Pe = null)
-                   })), Ne
+                   const jk = Rk ??= kk();
+                   return jk.catch((() => {
+                     Rk === jk && (Rk = null)
+                   })), jk
```

#### 169. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L1193` → after: `L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/167.js#L1193) · [Before (L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/167.js#L1193)

```diff
-           for (const ee in modules) Object.freeze(modules[ee]);
+           for (const kk in modules) Object.freeze(modules[kk]);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/168.js` (wnn0nb.b9159c50 → dgk76.0ac415f8)

- **File**: `bundles/bloxd.io/chunks/js/168.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf)

#### 1. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/168.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/168.js#L4)

```diff
-   9564: (ee, Pe, Ne) => {
+   9502: (kk, Rk, jk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/168.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/168.js#L6)

```diff
-       d: () => Me
+       e: () => rk
```

#### 3. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L172` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/168.js#L172) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/168.js#L172)

```diff
-       _shopVersion: Ne(2681).d,
+       _shopVersion: jk(2640).d,
```

#### 4. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L182` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/168.js#L182) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/168.js#L182)

```diff
-   9560: (ee, Pe, Ne) => {
+   9500: (kk, Rk, jk) => {
```

#### 5. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L184-L185` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/168.js#L184-L185) · [Before (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/168.js#L184-L185)

```diff
-       c: () => Ye,
-       e: () => qe,
+       b: () => wk,
+       d: () => Yk,
```

#### 6. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L189-L190` → after: `L188-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L188-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/168.js#L188-L190) · [Before (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/168.js#L189-L190)

```diff
-       n: () => Me,
-       p: () => te
+       m: () => yk,
+       p: () => rk,
+       s: () => Tk
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/169.js` (wnn0nb.b9159c50 → dgk76.0ac415f8)

- **File**: `bundles/bloxd.io/chunks/js/169.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2)

#### 1. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L4)

```diff
-   42018: (ee, Pe, Ne) => {
+   42264: (kk, Rk, jk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L6-L7)

```diff
-       c: () => ue,
-       d: () => je
+       e: () => Dk,
+       f: () => nk
```

#### 3. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L9-L22` → after: `L9-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L9-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L9-L22) · [Before (L9-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L9-L22)

```diff
-     Ne(38858);
-     var Me = Ne(64),
-       qe = Ne(1966),
-       ye = Ne(2640),
-       Ye = Ne(2705),
-       te = Ne(23),
-       le = Ne(4262),
-       se = Ne(42023),
-       Qe = Ne(42028),
-       xe = Ne(38843),
-       Re = Ne(38853),
-       Le = Ne(38871),
-       me = Ne(38867);
-     var he = Ne(1411);
+     jk(39053);
+     var rk = jk(76),
+       Yk = jk(1963),
+       Qk = jk(2604),
+       wk = jk(2663),
+       Tk = jk(21),
+       ck = jk(4311),
+       yk = jk(42267),
+       Uk = jk(42272),
+       Ak = jk(39035),
+       Ck = jk(39044),
+       Ek = jk(39064),
+       Gk = jk(39059);
+     var Lk = jk(1413);
```

#### 4. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L31-L32` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L31-L32) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L31-L32)

```diff
-       } = (0, te.m)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), de = (0, le.j)("gunshotOrigin"), Ve = (0, Me.useRef)(null), Fe = (0, Me.useRef)(!1), [Se, Ze] = (0, Me.useState)(He);
-       (0, qe.i)("cameraZoomSet", Ze), (0, Me.useEffect)((() => {
+       } = (0, Tk.p)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), Ik = (0, ck.i)("gunshotOrigin"), dk = (0, rk.useRef)(null), lk = (0, rk.useRef)(!1), [Sk, qk] = (0, rk.useState)(bk);
+       (0, Yk.e)("cameraZoomSet", qk), (0, rk.useEffect)((() => {
```

#### 5. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L35-L38` → after: `L35-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L35-L38) · [Before (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L35-L38)

```diff
-       const Ke = (0, Ye.m)("heldItemAim"),
-         ze = (0, Le.l)(),
-         We = (0, le.j)("_spectatorHud"),
-         De = null !== (ee = null === We || void 0 === We ? void 0 : We.watchingId) && void 0 !== ee ? ee : null,
+       const Kk = (0, wk.i)("heldItemAim"),
+         ak = (0, Ek.k)(),
+         pk = (0, ck.i)("_spectatorHud"),
+         Fk = null !== (kk = null === pk || void 0 === pk ? void 0 : pk.watchingId) && void 0 !== kk ? kk : null,
```

#### 6. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L44)

```diff
-           const Ne = void 0 === ee.viewedCrosshair ? null : (0, me.e)(ee.viewedCrosshair);
+           const jk = void 0 === kk.viewedCrosshair ? null : (0, Gk.f)(kk.viewedCrosshair);
```

#### 7. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L46` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L46) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L46)

```diff
-             settings: null !== Ne && void 0 !== Ne ? Ne : Pe,
+             settings: null !== jk && void 0 !== jk ? jk : Rk,
```

#### 8. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L56)

```diff
-         Ue = null === Ae ? ze : Ae.settings,
+         Jk = null === Xk ? ak : Xk.settings,
```

#### 9. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L62)

```diff
-       (0, Me.useEffect)((() => (0, Qe.e)("crosshairAccuracy", je)), []), (0, qe.i)("mouseState", (ee => {
+       (0, rk.useEffect)((() => (0, Uk.d)("crosshairAccuracy", nk)), []), (0, Yk.e)("mouseState", (kk => {
```

#### 10. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L71)

```diff
-         Ge = (0, se.e)(Xe, ue);
+         sk = (0, yk.d)(Bk, Dk);
```

#### 11. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L75) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L75)

```diff
-         if (!(null !== Ge && void 0 !== Ge ? Ge : (0, se.j)(Ke, Se > 1, ge, de))) return null;
+         if (!(null !== sk && void 0 !== sk ? sk : (0, yk.j)(Kk, Sk > 1, Vk, Ik))) return null;
```

#### 12. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L80) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L80)

```diff
-           custom: Ue.forGuns && "shapes" === Ue.style ? Ue : null,
+           custom: Jk.forGuns && "shapes" === Jk.style ? Jk : null,
```

#### 13. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L87) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L87)

```diff
-           pressed: "shapes" === Ue.style ? Te : Fe.current
+           pressed: "shapes" === Jk.style ? fk : lk.current
```

#### 14. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L123` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L123) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L123)

```diff
-       return ((0, se.h)(ee) - (0, se.h)(0)) * window.innerHeight / 100
+       return ((0, yk.g)(kk) - (0, yk.g)(0)) * window.innerHeight / 100
```

#### 15. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L129-L130` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L129-L130) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L129-L130)

```diff
-         const Pe = `${(0,se.h)(ee)}vh`;
-         Xe[0].current.style.transform = `translateX(calc(0px - ${Pe}))`, Xe[1].current.style.transform = `translateX(calc(0px + ${Pe}))`, Xe[2].current.style.transform = `translateY(calc(0px - ${Pe}))`, Xe[3].current.style.transform = `translateY(calc(0px + ${Pe}))`
+         const Rk = `${(0,yk.g)(kk)}vh`;
+         Bk[0].current.style.transform = `translateX(calc(0px - ${Rk}))`, Bk[1].current.style.transform = `translateX(calc(0px + ${Rk}))`, Bk[2].current.style.transform = `translateY(calc(0px - ${Rk}))`, Bk[3].current.style.transform = `translateY(calc(0px + ${Rk}))`
```

#### 16. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L132` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L132) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L132)

```diff
-       de.current && (de.current.style.filter = `blur(${Math.round(ee/10)}px)`)
+       Ik.current && (Ik.current.style.filter = `blur(${Math.round(kk/10)}px)`)
```

#### 17. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L141) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L141)

```diff
-       const Ye = (0, qe.k)("aimingOverlay", "none"),
+       const wk = (0, Yk.h)("aimingOverlay", "none"),
```

#### 18. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L220` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L220) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L220)

```diff
-   42023: (ee, Pe, Ne) => {
+   42267: (kk, Rk, jk) => {
```

#### 19. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L233-L234` → after: `L233-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L233-L234) · [Before (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L233-L234)

```diff
-       e: () => ye,
-       h: () => qe,
+       d: () => Qk,
+       g: () => Yk,
```

#### 20. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L238` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L238) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L238)

```diff
-   42028: (ee, Pe, Ne) => {
+   42272: (kk, Rk, jk) => {
```

#### 21. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L240-L241` → after: `L240-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L240-L241) · [Before (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L240-L241)

```diff
-       d: () => te,
-       e: () => Ye
+       b: () => Tk,
+       d: () => wk
```

#### 22. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L282` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L282) · [Before (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L282)

```diff
-   12838: (ee, Pe, Ne) => {
+   12726: (kk, Rk, jk) => {
```

#### 23. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L291-L292` → after: `L291-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L291-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L291-L292) · [Before (L291-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L291-L292)

```diff
-       d: () => qe,
-       h: () => Me
+       c: () => Yk,
+       d: () => rk
```

#### 24. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L295` → after: `L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L295) · [Before (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L295)

```diff
-   38488: (ee, Pe, Ne) => {
+   38696: (kk, Rk, jk) => {
```

#### 25. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L297` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L297) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L297)

```diff
-       d: () => qe
+       e: () => Yk
```

#### 26. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L299` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L299) · [Before (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L299)

```diff
-     var Me = Ne(3377);
+     var rk = jk(3354);
```

#### 27. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L302) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L302)

```diff
-       return ee === (0, Me.g)().Cp ? (0, Me.g)().Ip : ee
+       return kk === (0, rk.g)().kN ? (0, rk.g)().yN : kk
```

#### 28. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L305` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L305) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L305)

```diff
-   38478: (ee, Pe, Ne) => {
+   38685: (kk, Rk, jk) => {
```

#### 29. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L310-L317` → after: `L310-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L310-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L310-L317) · [Before (L310-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L310-L317)

```diff
-     var Me = Ne(13351),
-       qe = Ne(923),
-       ye = Ne(7918),
-       Ye = Ne(13347),
-       te = Ne(38486),
-       le = Ne(38541),
-       se = Ne(38488),
-       Qe = Ne(468),
+     var rk = jk(13244),
+       Yk = jk(933),
+       Qk = jk(7872),
+       wk = jk(13239),
+       Tk = jk(38692),
+       ck = jk(38761),
+       yk = jk(38696),
+       Uk = jk(484),
```

#### 30. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L319-L320` → after: `L319-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L319-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L319-L320) · [Before (L319-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L319-L320)

```diff
-       Re = Ne(3377),
-       Le = Ne(38536),
+       Ck = jk(3354),
+       Ek = jk(38757),
```

#### 31. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L322-L330` → after: `L322-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L322-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L322-L330) · [Before (L322-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L322-L330)

```diff
-       he = Ne(23),
-       ue = Ne(38493),
-       He = Ne(38495),
-       Xe = Ne(38500),
-       de = Ne(38505),
-       Ve = Ne(38507),
-       Fe = Ne(38517),
-       Se = Ne(38526),
-       Ze = Ne(38529);
+       Lk = jk(21),
+       Dk = jk(38705),
+       bk = jk(38711),
+       Bk = jk(38715),
+       Ik = jk(38724),
+       dk = jk(38730),
+       lk = jk(38736),
+       Sk = jk(38745),
+       qk = jk(38751);
```

#### 32. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L356` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L356) · [Before (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L356)

```diff
-           src: [...(0, Me.q)(ee).src],
+           src: [...(0, rk.u)(kk).src],
```

#### 33. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L391` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L391) · [Before (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L391)

```diff
-             Ne = he.d.get("soundOnFromAd") ? ee : 0;
+             jk = Lk.c.get("soundOnFromAd") ? kk : 0;
```

#### 34. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L424` → after: `L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L424) · [Before (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L424)

```diff
-             return Ne && (0, Ze.c)(Ne, Pe, ee), Me
+             return jk && (0, qk.d)(jk, Rk, kk), rk
```

#### 35. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L452` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L452) · [Before (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L452)

```diff
-           refDistance: le = Le.f,
+           refDistance: ck = Ek.g,
```

#### 36. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L475` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L475) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L475)

```diff
-         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new ue.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, me.l.subscribe("appManagerUpdated|soundVolume", (ee => {
+         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Dk.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Gk.l.subscribe("appManagerUpdated|soundVolume", (kk => {
```

#### 37. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L482` → after: `L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L482) · [Before (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L482)

```diff
-         let ye, Ye = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (Ne = (0, Re.g)()) || void 0 === Ne ? void 0 : Ne.Ip,
+         let Qk, wk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (jk = (0, Ck.g)()) || void 0 === jk ? void 0 : jk.yN,
```

#### 38. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L484` → after: `L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L484) · [Before (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L484)

```diff
-           le = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Le.f,
+           ck = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Ek.g,
```

#### 39. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L487-L488` → after: `L487-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L487-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L487-L488) · [Before (L487-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L487-L488)

```diff
-         (0, Re.g)() ? ye = !!Array.isArray(Ye) || (0, se.d)(Ye) !== (null === (me = (0, Re.g)()) || void 0 === me ? void 0 : me.Ip): ye = !1;
-         const he = (0, Me.i)(ee),
+         (0, Ck.g)() ? Qk = !!Array.isArray(wk) || (0, yk.e)(wk) !== (null === (Gk = (0, Ck.g)()) || void 0 === Gk ? void 0 : Gk.yN): Qk = !1;
+         const Lk = (0, rk.l)(kk),
```

#### 40. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L495-L496` → after: `L495-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L495-L496) · [Before (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L495-L496)

```diff
-           de = Array.isArray(Ye) ? Ye : Xe.pW.oV(Ye),
-           Ve = Xe.pW.oV(Xe.Ip);
+           Ik = Array.isArray(wk) ? wk : Bk.jH.kS(wk),
+           dk = Bk.jH.kS(Bk.yN);
```

#### 41. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L501-L502` → after: `L501-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L501-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L501-L502) · [Before (L501-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L501-L502)

```diff
-               group: je.has(he) ? null : (0, ue.j)(ee),
-               loudness: (0, ue.h)(Pe, xe().sl(de, Ve), le),
+               group: nk.has(Lk) ? null : (0, Dk.d)(kk),
+               loudness: (0, Dk.c)(Rk, Ak().MT(Ik, dk), ck),
```

#### 42. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L506` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L506) · [Before (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L506)

```diff
-                 return null !== (ee = null === (Pe = Fe) || void 0 === Pe ? void 0 : Pe.getDurationMs()) && void 0 !== ee ? ee : 0
+                 return null !== (kk = null === (Rk = lk) || void 0 === Rk ? void 0 : Rk.getDurationMs()) && void 0 !== kk ? kk : 0
```

#### 43. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L524` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L524) · [Before (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L524)

```diff
-         }), Fe.setPosition([de[0], de[1] + qe.d.jL * qe.d.playerEyeToHeightRatio, de[2]]), !Qe && (0, Se.f)() && (0, Se.e)(he, ee, de[0] - Ve[0], de[2] - Ve[2]), Fe
+         }), lk.setPosition([Ik[0], Ik[1] + Yk.e.yE * Yk.e.playerEyeToHeightRatio, Ik[2]]), !Uk && (0, Sk.h)() && (0, Sk.d)(Lk, kk, Ik[0] - dk[0], Ik[2] - dk[2]), lk
```

#### 44. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L527-L528` → after: `L527-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L527-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L527-L528) · [Before (L527-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L527-L528)

```diff
-         const Pe = (0, Me.k)(ee) ? [ee] : (0, Me.s)(ee);
-         if (0 === Pe.length) throw new Error(`Invalid sound name ${ee} (no sound has it or starts with it)`);
+         const Rk = (0, rk.p)(kk) ? [kk] : (0, rk.x)(kk);
+         if (0 === Rk.length) throw new Error(`Invalid sound name ${kk} (no sound has it or starts with it)`);
```

#### 45. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L536` → after: `L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L536) · [Before (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L536)

```diff
-         (0, Xe.b)(Ne, {
+         (0, Bk.e)(jk, {
```

#### 46. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L538` → after: `L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L538) · [Before (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L538)

```diff
-           fN: () => Me !== this.idlePreloadGeneration,
+           ij: () => rk !== this.idlePreloadGeneration,
```

#### 47. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L553` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L553) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L553)

```diff
-         for (const Ye of null !== (ye = (0, Me.n)(Pe)) && void 0 !== ye ? ye : []) {
+         for (const wk of null !== (Qk = (0, rk.r)(Rk)) && void 0 !== Qk ? Qk : []) {
```

#### 48. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L561` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L561) · [Before (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L561)

```diff
-         const Ne = new We(Pe, he.d.get("soundVolume"));
+         const jk = new pk(Rk, Lk.c.get("soundVolume"));
```

#### 49. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L565` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L565) · [Before (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L565)

```diff
-         (0, Fe.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+         (0, lk.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
```

#### 50. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L569` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L569) · [Before (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L569)

```diff
-           for (const [Pe, Ne] of Object.entries(ee)) !He.b.has((0, Me.i)(Pe)) && Ne.loaded() && (Ne.unloadOnceIdle(), delete ee[Pe])
+           for (const [Rk, jk] of Object.entries(kk)) !bk.e.has((0, rk.l)(Rk)) && jk.loaded() && (jk.unloadOnceIdle(), delete kk[Rk])
```

#### 51. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L573` → after: `L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L573) · [Before (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L573)

```diff
-   42137: (ee, Pe, Ne) => {
+   42365: (kk, Rk, jk) => {
```

#### 52. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L582` → after: `L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L582) · [Before (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L582)

```diff
-   42311: (ee, Pe, Ne) => {
+   42545: (kk, Rk, jk) => {
```

#### 53. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L599-L602` → after: `L599-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L599-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L599-L602) · [Before (L599-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L599-L602)

```diff
-       c: () => Ye,
-       f: () => Me,
-       g: () => ye,
-       h: () => qe
+       e: () => wk,
+       i: () => rk,
+       k: () => Qk,
+       n: () => Yk
```

#### 54. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L605` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L605) · [Before (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L605)

```diff
-   42305: (ee, Pe, Ne) => {
+   42539: (kk, Rk, jk) => {
```

#### 55. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L607` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L607) · [Before (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L607)

```diff
-       c: () => te
+       b: () => Tk
```

#### 56. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L609-L610` → after: `L609-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L609-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L609-L610) · [Before (L609-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L609-L610)

```diff
-     var Me = Ne(42311),
-       qe = Ne(9736);
+     var rk = jk(42545),
+       Yk = jk(9674);
```

#### 57. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L619` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L619) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L619)

```diff
-       for (const ye of Object.keys(qe.j))(0, Me.f)(ye) ? ee.push(ye) : (0, Me.h)(ye) && Pe.push(ye), (0, Me.g)(ye) && Ne.push(ye), (ye.includes(" Bed Head") || ye.includes(" Strongbed Head")) && Ye.push(ye);
+       for (const Qk of Object.keys(Yk.l))(0, rk.i)(Qk) ? kk.push(Qk) : (0, rk.n)(Qk) && Rk.push(Qk), (0, rk.k)(Qk) && jk.push(Qk), (Qk.includes(" Bed Head") || Qk.includes(" Strongbed Head")) && wk.push(Qk);
```

#### 58. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L647` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L647) · [Before (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L647)

```diff
-   9560: (ee, Pe, Ne) => {
+   9500: (kk, Rk, jk) => {
```

#### 59. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L649-L650` → after: `L649-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L649-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L649-L650) · [Before (L649-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L649-L650)

```diff
-       c: () => Ye,
-       e: () => qe,
+       b: () => wk,
+       d: () => Yk,
```

#### 60. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L654-L655` → after: `L653-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L653-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/169.js#L653-L655) · [Before (L654-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/169.js#L654-L655)

```diff
-       n: () => Me,
-       p: () => te
+       m: () => yk,
+       p: () => rk,
+       s: () => Tk
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/170.js` (wnn0nb.b9159c50 → dgk76.0ac415f8)

- **File**: `bundles/bloxd.io/chunks/js/170.js` (156 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251)

#### 1. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L4)

```diff
-   42301: (ee, Pe, Ne) => {
+   42535: (kk, Rk, jk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L6-L7)

```diff
-       c: () => Fe,
-       g: () => Ve
+       b: () => lk,
+       e: () => dk
```

#### 3. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L9-L20` → after: `L9-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L9-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L9-L20) · [Before (L9-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L9-L20)

```diff
-     var Me = Ne(3993),
-       qe = Ne(1966),
-       ye = Ne(64),
-       Ye = Ne(9560),
-       te = Ne(3963),
-       le = Ne(1663),
-       se = Ne(2640),
-       Qe = Ne(2610),
-       xe = Ne(1974),
-       Re = Ne(1535),
-       Le = Ne(42305),
-       me = Ne(1373),
+     var rk = jk(4031),
+       Yk = jk(1963),
+       Qk = jk(76),
+       wk = jk(9500),
+       Tk = jk(4e3),
+       ck = jk(1650),
+       yk = jk(2604),
+       Uk = jk(2571),
+       Ak = jk(1970),
+       Ck = jk(1528),
+       Ek = jk(42539),
+       Gk = jk(1383),
```

#### 4. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L22-L25` → after: `L22-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L22-L25) · [Before (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L22-L25)

```diff
-       ue = Ne(1802),
-       He = Ne(1874),
-       Xe = Ne(1639),
-       de = Ne(1411);
+       Dk = jk(1787),
+       bk = jk(1867),
+       Bk = jk(1618),
+       Ik = jk(1413);
```

#### 5. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L34-L35` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L34-L35) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L34-L35)

```diff
-         const ee = null !== me && void 0 !== me ? me : "Rested Speed";
-         se.gameBridge.send("wakeUp", We ? ee : null), Ae.current = null, Ne(!1), Fe(null), je(1), ze(!1), ke(!1)
+         const kk = null !== Gk && void 0 !== Gk ? Gk : "Rested Speed";
+         yk.gameBridge.send("wakeUp", pk ? kk : null), Xk.current = null, jk(!1), lk(null), nk(1), ak(!1), zk(!1)
```

#### 6. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L41-L42` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L41-L42) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L41-L42)

```diff
-       return (0, qe.i)("PlayerPhysicsTypeUpdate", (ee => {
-         ee !== Ae.current && (Ae.current = ee, ee === Ye.n.SLEEPING ? (ve.current || (De.current = se.gameBridge.lookup("cameraZoom", null), ve.current = !0), Je.current = !0, se.gameBridge.send("setCameraZoom", 3), Ne(!0), je(function() {
+       return (0, Yk.e)("PlayerPhysicsTypeUpdate", (kk => {
+         kk !== Xk.current && (Xk.current = kk, kk === wk.p.SLEEPING ? (Zk.current || (Fk.current = yk.gameBridge.lookup("cameraZoom", null), Zk.current = !0), Hk.current = !0, yk.gameBridge.send("setCameraZoom", 3), jk(!0), nk(function() {
```

#### 7. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L44-L46` → after: `L44-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L44-L46) · [Before (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L44-L46)

```diff
-             if (Le.c.leafBeds.includes(ee)) return console.log(`Found leaf bed: ${ee}`), 1;
-             if (Le.c.woolBeds.includes(ee)) return console.log(`Found woold bed: ${ee}`), 2;
-             if (Le.c.strongBeds.includes(ee)) return console.log(`Found strong bed ${ee}`), 3
+             if (Ek.b.leafBeds.includes(kk)) return console.log(`Found leaf bed: ${kk}`), 1;
+             if (Ek.b.woolBeds.includes(kk)) return console.log(`Found woold bed: ${kk}`), 2;
+             if (Ek.b.strongBeds.includes(kk)) return console.log(`Found strong bed ${kk}`), 3
```

#### 8. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L51)

```diff
-         (0, le.w)(Ve)
+         (0, ck.t)(dk)
```

#### 9. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L53-L54` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L53-L54) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L53-L54)

```diff
-         Pe ? (0, le.A)(Ve) : ((0, le.w)(Ve), Je.current && (se.gameBridge.send("setCameraZoom", De.current), Je.current = !1))
-       }), [Pe]), (0, Xe.m)("overlay", pe, Ue, Pe), (0, de.jsx)(Me.c, {
+         Rk ? (0, ck.w)(dk) : ((0, ck.t)(dk), Hk.current && (yk.gameBridge.send("setCameraZoom", Fk.current), Hk.current = !1))
+       }), [Rk]), (0, Bk.y)("overlay", tk, Jk, Rk), (0, Ik.jsx)(rk.b, {
```

#### 10. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L70` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L70) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L70)

```diff
-               children: te.l.map((Pe => (0, de.jsxs)(Se, {
+               children: Tk.i.map((Rk => (0, Ik.jsxs)(Sk, {
```

#### 11. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L72` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L72) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L72)

```diff
-                 TQ: me,
+                 pU: Gk,
```

#### 12. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L76) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L76)

```diff
-                   children: [(0, de.jsx)(Qe.b, {
+                   children: [(0, Ik.jsx)(Uk.e, {
```

#### 13. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L80) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L80)

```diff
-                   }), te.i[Pe].shortName]
+                   }), Tk.f[Rk].shortName]
```

#### 14. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L83-L84` → after: `L83-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L83-L84) · [Before (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L83-L84)

```diff
-                   children: ee(te.i[Pe].description, {
-                     time: te.i[Pe].effectLevelDurations[Ze] / 6e4
+                   children: kk(Tk.f[Rk].description, {
+                     time: Tk.f[Rk].effectLevelDurations[qk] / 6e4
```

#### 15. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L92` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L92) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L92)

```diff
-               }), (0, de.jsxs)(xe.e, {
+               }), (0, Ik.jsxs)(Ak.d, {
```

#### 16. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L101) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L101)

```diff
-                   children: [(0, de.jsx)(He.b, {
+                   children: [(0, Ik.jsx)(bk.e, {
```

#### 17. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L111` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L111) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L111)

```diff
-                   children: (0, de.jsx)(Qe.b, {
+                   children: (0, Ik.jsx)(Uk.e, {
```

#### 18. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L120` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L120) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L120)

```diff
-                   children: (0, de.jsx)(Qe.b, {
+                   children: (0, Ik.jsx)(Uk.e, {
```

#### 19. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L129) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L129)

```diff
-                   children: (0, de.jsx)(Qe.b, {
+                   children: (0, Ik.jsx)(Uk.e, {
```

#### 20. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L145) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L145)

```diff
-         TQ: Me,
+         pU: rk,
```

#### 21. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L148) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L148)

```diff
-       return Ne === Me ? (0, de.jsx)(xe.m, {
+       return jk === rk ? (0, Ik.jsx)(Ak.j, {
```

#### 22. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L153) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L153)

```diff
-       }) : (0, de.jsx)(xe.i, {
+       }) : (0, Ik.jsx)(Ak.e, {
```

#### 23. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L161` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L161) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L161)

```diff
-   43661: (ee, Pe, Ne) => {
+   43850: (kk, Rk, jk) => {
```

#### 24. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L165` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L165) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L165)

```diff
-     var Me = Ne(12857);
+     var rk = jk(12767);
```

#### 25. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L167-L172` → after: `L167-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L167-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L167-L172) · [Before (L167-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L167-L172)

```diff
-       ye = Ne(12781),
-       Ye = Ne(12792),
-       te = Ne(12141),
-       le = Ne(12174),
-       se = Ne(12157),
-       Qe = Ne(12110);
+       Qk = jk(12669),
+       wk = jk(12678),
+       Tk = jk(11978),
+       ck = jk(12008),
+       yk = jk(11989),
+       Uk = jk(11950);
```

#### 26. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L178` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L178) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L178)

```diff
-         const Me = (0, Qe.h)(ee, Pe.lookDeadzone);
+         const rk = (0, Uk.f)(kk, Rk.lookDeadzone);
```

#### 27. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L197` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L197) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L197)

```diff
-             const qe = (0, Qe.g)((0, Qe.h)(ee, Pe.lookDeadzone), Pe.lookCurve),
+             const Yk = (0, Uk.e)((0, Uk.f)(kk, Rk.lookDeadzone), Rk.lookCurve),
```

#### 28. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L218-L225` → after: `L218-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L218-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L218-L225) · [Before (L218-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L218-L225)

```diff
-     var me = Ne(1663),
-       he = Ne(6654),
-       ue = Ne(42301),
-       He = Ne(2380),
-       Xe = Ne(1530),
-       de = Ne(12190),
-       Ve = Ne(12685),
-       Fe = Ne(12812);
+     var Gk = jk(1650),
+       Lk = jk(6630),
+       Dk = jk(42535),
+       bk = jk(2357),
+       Bk = jk(1525),
+       Ik = jk(12019),
+       dk = jk(12569),
+       lk = jk(12697);
```

#### 29. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L227-L229` → after: `L227-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L227-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L227-L229) · [Before (L227-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L227-L229)

```diff
-         emoteWheel: ye.d,
-         quickChatWheel: Ve.b,
-         actionWheel: Fe.n
+         emoteWheel: Qk.f,
+         quickChatWheel: dk.c,
+         actionWheel: lk.l
```

#### 30. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L233` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L233) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L233)

```diff
-       Ke = ee => (0, me.v)().includes(ee),
+       Kk = kk => (0, Gk.s)().includes(kk),
```

#### 31. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L235-L236` → after: `L235-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L235-L236) · [Before (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L235-L236)

```diff
-         isOpen: ye.g,
-         openButton: () => (0, te.i)("emoteWheel"),
+         isOpen: Qk.h,
+         openButton: () => (0, Tk.k)("emoteWheel"),
```

#### 32. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L238` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L238) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L238)

```diff
-           qe.l.Dx("emoteWheelPadAim", ee)
+           Yk.l.EA("emoteWheelPadAim", kk)
```

#### 33. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L241) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L241)

```diff
-           qe.l.Dx("requestEmoteWheelPadCommit", ee)
+           Yk.l.EA("requestEmoteWheelPadCommit", kk)
```

#### 34. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L244` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L244) · [Before (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L244)

```diff
-           qe.l.Dx("requestEmoteWheelClose")
+           Yk.l.EA("requestEmoteWheelClose")
```

#### 35. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L247-L248` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L247-L248) · [Before (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L247-L248)

```diff
-         isOpen: Ve.b,
-         openButton: () => (0, te.i)("chat"),
+         isOpen: dk.c,
+         openButton: () => (0, Tk.k)("chat"),
```

#### 36. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L250` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L250) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L250)

```diff
-           qe.l.Dx(Ve.e, ee)
+           Yk.l.EA(dk.f, kk)
```

#### 37. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L253` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L253) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L253)

```diff
-           qe.l.Dx(Ve.k, ee)
+           Yk.l.EA(dk.k, kk)
```

#### 38. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L256` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L256) · [Before (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L256)

```diff
-           qe.l.Dx(Ve.g)
+           Yk.l.EA(dk.i)
```

#### 39. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L260-L261` → after: `L260-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L260-L261) · [Before (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L260-L261)

```diff
-         isOpen: Fe.n,
-         openButton: () => (0, te.i)("actionButton"),
+         isOpen: lk.l,
+         openButton: () => (0, Tk.k)("actionButton"),
```

#### 40. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L263` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L263) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L263)

```diff
-           qe.l.Dx(Fe.d, ee)
+           Yk.l.EA(lk.c, kk)
```

#### 41. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L266` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L266) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L266)

```diff
-           qe.l.Dx(Fe.i, ee)
+           Yk.l.EA(lk.f, kk)
```

#### 42. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L269` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L269) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L269)

```diff
-           qe.l.Dx(Fe.e)
+           Yk.l.EA(lk.e)
```

#### 43. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L274` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L274) · [Before (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L274)

```diff
-         return null !== (ee = ze.find((ee => ee.isOpen()))) && void 0 !== ee ? ee : null
+         return null !== (kk = ak.find((kk => kk.isOpen()))) && void 0 !== kk ? kk : null
```

#### 44. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L276-L290` → after: `L276-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L276-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L276-L290) · [Before (L276-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L276-L290)

```diff
-       ke = ee => (0, te.I)(ee.openButton()),
-       De = (ee, Pe) => !(0, Qe.F)(ee.frame.values, Pe);
-     var Je = Ne(23),
-       ve = Ne(2197),
-       pe = Ne(6681),
-       Ae = Ne(12667),
-       ne = Ne(12182),
-       Ue = Ne(1889),
-       we = Ne(2336),
-       Ee = Ne(12619),
-       Te = Ne(12808),
-       oe = Ne(2640),
-       ge = Ne(12733),
-       Ge = Ne(12725),
-       re = Ne(12677);
+       zk = kk => (0, Tk.Q)(kk.openButton()),
+       Fk = (kk, Rk) => !(0, Uk.E)(kk.frame.values, Rk);
+     var Hk = jk(21),
+       Zk = jk(2194),
+       tk = jk(6651),
+       Xk = jk(12547),
+       xk = jk(12016),
+       Jk = jk(1888),
+       Nk = jk(2310),
+       vk = jk(12502),
+       fk = jk(12692),
+       ik = jk(2604),
+       Vk = jk(12608),
+       sk = jk(12604),
+       uk = jk(12561);
```

#### 45. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L330` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L330) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L330)

```diff
-         const Ne = new re.e,
+         const jk = new uk.c,
```

#### 46. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L373-L375` → after: `L373-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L373-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L373-L375) · [Before (L373-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L373-L375)

```diff
-             const me = (0, ge.k)(ee.contextActionInputs()),
-               he = null !== (Le = me[0]) && void 0 !== Le ? Le : fe;
-             (0, Ge.e)((0, ge.g)(he) ? he : null);
+             const Gk = (0, Vk.l)(kk.contextActionInputs()),
+               Lk = null !== (Ek = Gk[0]) && void 0 !== Ek ? Ek : hk;
+             (0, sk.c)((0, Vk.h)(Lk) ? Lk : null);
```

#### 47. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L377-L378` → after: `L377-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L377-L378) · [Before (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L377-L378)

```diff
-             (0, Ge.i)(ue);
-             const He = (0, te.i)("actionButton");
+             (0, sk.g)(Dk);
+             const bk = (0, Tk.k)("actionButton");
```

#### 48. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L381` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L381) · [Before (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L381)

```diff
-               "tap" === ee ? ye(Ye, he, [He], xe) : "hold" === ee && (le.e.consumeButton(He), qe.l.Dx(Fe.j, me))
+               "tap" === kk ? Qk(wk, Lk, [bk], Ak) : "hold" === kk && (ck.b.consumeButton(bk), Yk.l.EA(lk.g, Gk))
```

#### 49. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L383` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L383) · [Before (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L383)

```diff
-             Pe && xe - Pe.atMs >= 40 && !Pe.heldBy.some((ee => (0, Qe.F)(se.frame.values, ee))) && Me()
+             Rk && Ak - Rk.atMs >= 40 && !Rk.heldBy.some((kk => (0, Uk.E)(yk.frame.values, kk))) && rk()
```

#### 50. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L386` → after: `L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L386) · [Before (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L386)

```diff
-             ye(ee, Pe, [(0, te.i)("menuConfirm"), (0, te.i)("actionButton")], performance.now())
+             Qk(kk, Rk, [(0, Tk.k)("menuConfirm"), (0, Tk.k)("actionButton")], performance.now())
```

#### 51. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L389` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L389) · [Before (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L389)

```diff
-             Ne.release(), Me(), (0, Ge.e)(null), (0, Ge.i)(!1)
+             jk.release(), rk(), (0, sk.c)(null), (0, sk.g)(!1)
```

#### 52. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L393-L398` → after: `L393-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L393-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L393-L398) · [Before (L393-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L393-L398)

```diff
-     var ie = Ne(12108);
-     var Oe = Ne(12743),
-       ce = Ne(449),
-       ae = Ne(4286),
-       be = Ne(12171),
-       eP = Ne(12855);
+     var ek = jk(11946);
+     var Wk = jk(12621),
+       Ok = jk(460),
+       Mk = jk(4343),
+       kR = jk(12001),
+       RR = jk(12764);
```

#### 53. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L416-L419` → after: `L416-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L416-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L416-L419) · [Before (L416-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L416-L419)

```diff
-     var NP = Ne(12845),
-       MP = Ne(12747),
-       qP = Ne(12749),
-       yP = Ne(12758);
+     var rR = jk(12750),
+       YR = jk(12627),
+       QR = jk(12632),
+       wR = jk(12635);
```

#### 54. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L422` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L422) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L422)

```diff
-         this.bodies = ee, this.gesture = new re.e, this.zoomBodies = null
+         this.bodies = kk, this.gesture = new uk.c, this.zoomBodies = null
```

#### 55. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L438-L441` → after: `L438-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L438-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L438-L441) · [Before (L438-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L438-L441)

```diff
-     var tP = Ne(12627),
-       lP = Ne(12697);
-     const sP = () => tP.d[(0, se.g)().tapHoldTime].wheelMs,
-       QP = () => ((0, Ae.d)(), (0, lP.c)("controllerMenuKey")),
+     var cR = jk(12509),
+       yR = jk(12577);
+     const UR = () => cR.b[(0, yk.j)().tapHoldTime].wheelMs,
+       AR = () => ((0, Xk.e)(), (0, yR.e)("controllerMenuKey")),
```

#### 56. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L478` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L478) · [Before (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L478)

```diff
-           xe = null, (0, MP.e)(null)
+           Ak = null, (0, YR.f)(null)
```

#### 57. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L483-L484` → after: `L483-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L483-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L483-L484) · [Before (L483-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L483-L484)

```diff
-           De = new re.e,
-           Ae = new re.e,
+           Fk = new uk.c,
+           Xk = new uk.c,
```

#### 58. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L499-L501` → after: `L499-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L499-L501) · [Before (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L499-L501)

```diff
-         const hP = (0, Ee.e)(Qe._),
-           uP = (0, Ee.e)(Qe._),
-           HP = new re.e;
+         const DR = (0, vk.b)(Uk.W),
+           bR = (0, vk.b)(Uk.W),
+           BR = new uk.c;
```

#### 59. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L505` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L505) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L505)

```diff
-             hP.reset(), uP.reset(), HP.release(), dP.release(), (0, yP.g)(!1), ke.release(), Ge.cancel(), (0, qP.f)(!1), Ce.cancel(), oe.release(), De.release(), Ae.release(), me()
+             DR.reset(), bR.reset(), BR.release(), dR.release(), (0, wR.f)(!1), zk.release(), sk.cancel(), (0, QR.h)(!1), mk.cancel(), ik.release(), Fk.release(), Xk.release(), Gk()
```

#### 60. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L523` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L523) · [Before (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L523)

```diff
-             if (!(0, Ue.g)()) return void(SP || (SP = !0, fe = !1, ee.stopMoving()));
+             if (!(0, Jk.h)()) return void(qR || (qR = !0, hk = !1, kk.stopMoving()));
```

#### 61. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L525` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L525) · [Before (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L525)

```diff
-             const Re = (0, se.g)(),
+             const Ck = (0, yk.j)(),
```

#### 62. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L527` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L527) · [Before (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L527)

```diff
-                 const Ne = (0, Qe.h)(ee, Pe),
+                 const jk = (0, Uk.f)(kk, Rk),
```

#### 63. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L537` → after: `L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L537) · [Before (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L537)

```diff
-               me = (0, te.i)("sprint");
+               Gk = (0, Tk.k)("sprint");
```

#### 64. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L545` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L545) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L545)

```diff
-               const Ye = Ne ? ye : ee.latchedAtMs,
+               const wk = jk ? Qk : kk.latchedAtMs,
```

#### 65. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L569-L570` → after: `L569-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L569-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L569-L570) · [Before (L569-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L569-L570)

```diff
-             }), Pe.running = Ne.running, Pe.sprintHeld = Me.isHeld(me), Pe.x = Le.x, Pe.y = Le.y, Pe.magnitude = Le.speed, Pe.headingOffset = Le.headingOffset, Le.magnitude > 0 && (!fe || le - lP >= 1e3) && (lP = le, qe.l.Dx("stickMoved")), fe = Le.magnitude > 0;
-             const he = (0, te.i)("jump");
+             }), Rk.running = jk.running, Rk.sprintHeld = rk.isHeld(Gk), Rk.x = Ek.x, Rk.y = Ek.y, Rk.magnitude = Ek.speed, Rk.headingOffset = Ek.headingOffset, Ek.magnitude > 0 && (!hk || ck - yR >= 1e3) && (yR = ck, Yk.l.EA("stickMoved")), hk = Ek.magnitude > 0;
+             const Lk = (0, Tk.k)("jump");
```

#### 66. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L572` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L572) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L572)

```diff
-             const ue = (0, te.i)("sneak"),
+             const Dk = (0, Tk.k)("sneak"),
```

#### 67. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L576` → after: `L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L576) · [Before (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L576)

```diff
-                 sneakTogglePressed: dP.update(Me, (0, te.i)("sneakToggle"), le, sP(), ee.zoomAllowed())
+                 sneakTogglePressed: dR.update(rk, (0, Tk.k)("sneakToggle"), ck, UR(), kk.zoomAllowed())
```

#### 68. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L584-L585` → after: `L584-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L584-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L584-L585) · [Before (L584-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L584-L585)

```diff
-             const Ne = (0, te.i)("chat");
-             if ("off" === (0, se.g)().quickChat) return void(ee.wasPressed(Ne) && (le.e.consumeButton(Ne), qe.l.Dx(Oe.c)));
+             const jk = (0, Tk.k)("chat");
+             if ("off" === (0, yk.j)().quickChat) return void(kk.wasPressed(jk) && (ck.b.consumeButton(jk), Yk.l.EA(Wk.e)));
```

#### 69. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L587` → after: `L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L587) · [Before (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L587)

```diff
-             "tap" === Me || "hold" === Me && null === (0, we.d)() ? qe.l.Dx(Oe.c) : "hold" === Me && (le.e.consumeButton(Ne), qe.l.Dx(Ve.o))
+             "tap" === rk || "hold" === rk && null === (0, Nk.d)() ? Yk.l.EA(Wk.e) : "hold" === rk && (ck.b.consumeButton(jk), Yk.l.EA(dk.l))
```

#### 70. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L591-L593` → after: `L591-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L591-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L591-L593) · [Before (L591-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L591-L593)

```diff
-               const Ne = (0, Te.e)(),
-                 Me = (0, te.i)("emoteWheel");
-               if ("wheel" === (0, se.g)().emoteButton) return ee.wasPressed(Me) && (le.e.consumeButton(Me), qe.l.Dx("requestEmoteWheelPadOpen", !0)), (0, Te.e)() !== Ne;
+               const jk = (0, fk.c)(),
+                 rk = (0, Tk.k)("emoteWheel");
+               if ("wheel" === (0, yk.j)().emoteButton) return kk.wasPressed(rk) && (ck.b.consumeButton(rk), Yk.l.EA("requestEmoteWheelPadOpen", !0)), (0, fk.c)() !== jk;
```

#### 71. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L595-L598` → after: `L595-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L595-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L595-L598) · [Before (L595-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L595-L598)

```diff
-               return "tap" === ye ? qe.l.Dx("requestEmoteRepeatLast") : "hold" === ye && (le.e.consumeButton(Me), qe.l.Dx("requestEmoteWheelPadOpen", !1)), (0, Te.e)() !== Ne
-             })(Pe, Ne) || jP(Pe, Ne), Pe.wasPressed((0, te.i)("inventory")) && (le.e.consumeButton((0, te.i)("inventory")), (0, ve.M)(QP(), "inventory", ee.hasFullInventory())), Pe.wasPressed((0, te.i)("pause")) && (le.e.consumeButton((0, te.i)("pause")), (0, pe.i)(QP())), Pe.was … [truncated]
-               if ("shop" === (0, be.c)()) return qe.l.Dx(eP.i), void(0, ve.Q)(ee, ce.k.SHOP, !0);
-               (0, ve.U)(ee, Pe, (0, ae.u)())
+               return "tap" === Qk ? Yk.l.EA("requestEmoteRepeatLast") : "hold" === Qk && (ck.b.consumeButton(rk), Yk.l.EA("requestEmoteWheelPadOpen", !1)), (0, fk.c)() !== jk
+             })(Rk, jk) || KR(Rk, jk), Rk.wasPressed((0, Tk.k)("inventory")) && (ck.b.consumeButton((0, Tk.k)("inventory")), (0, Zk.V)(AR(), "inventory", kk.hasFullInventory())), Rk.wasPressed((0, Tk.k)("pause")) && (ck.b.consumeButton((0, Tk.k)("pause")), (0, tk.e)(AR())), Rk.was … [truncated]
+               if ("shop" === (0, kR.e)()) return Yk.l.EA(RR.i), void(0, Zk._)(kk, Ok.r.SHOP, !0);
+               (0, Zk.bb)(kk, Rk, (0, Mk.v)())
```

#### 72. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L604` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L604) · [Before (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L604)

```diff
-               const Me = (0, te.i)("attack"),
+               const rk = (0, Tk.k)("attack"),
```

#### 73. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L606-L609` → after: `L606-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L606-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L606-L609) · [Before (L606-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L606-L609)

```diff
-               qe && !Ge.isLatched() && (ze = ee.targetsBlock()), Ge.update(qe, Pe.isHeld(Me), Ne, "toggle" === (0, se.g)().attackMode), Ge.isLatched() && ze ? We.update(ee.targetsBlock(), Ne) && Ge.unlatch() : We.reset(), (0, qP.f)(Ge.isLatched())
-             })(Pe, Ne), Ce.update(Pe.wasPressed((0, te.i)("use")), Pe.isHeld((0, te.i)("use")), Ne, !1), hP.update(Pe.isHeld((0, te.i)("hotbarPrevious")), Ne) && ee.scrollHotbar(-1), uP.update(Pe.isHeld((0, te.i)("hotbarNext")), Ne) && ee.scrollHotbar(1), ((Pe, Ne, Me) => {
-               const qe = (0, te.i)("perspective"),
-                 ye = (0, te.i)("pickBlock"),
+               Yk && !sk.isLatched() && (ak = kk.targetsBlock()), sk.update(Yk, Rk.isHeld(rk), jk, "toggle" === (0, yk.j)().attackMode), sk.isLatched() && ak ? pk.update(kk.targetsBlock(), jk) && sk.unlatch() : pk.reset(), (0, QR.h)(sk.isLatched())
+             })(Rk, jk), mk.update(Rk.wasPressed((0, Tk.k)("use")), Rk.isHeld((0, Tk.k)("use")), jk, !1), DR.update(Rk.isHeld((0, Tk.k)("hotbarPrevious")), jk) && kk.scrollHotbar(-1), bR.update(Rk.isHeld((0, Tk.k)("hotbarNext")), jk) && kk.scrollHotbar(1), ((Rk, jk, rk) => {
+               const Yk = (0, Tk.k)("perspective"),
+                 Qk = (0, Tk.k)("pickBlock"),
```

#### 74. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L611) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L611)

```diff
-               (0, yP.g)(Ye && !XP && ee.targetsBlock());
+               (0, wR.f)(wk && !IR && kk.targetsBlock());
```

#### 75. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L613` → after: `L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L613) · [Before (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L613)

```diff
-                 Ne.pickBlock() && (XP = !0, (0, yP.g)(!1))
+                 jk.pickBlock() && (IR = !0, (0, wR.f)(!1))
```

#### 76. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L619` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L619) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L619)

```diff
-               const qe = (0, te.i)("drop");
+               const Yk = (0, Tk.k)("drop");
```

#### 77. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L622-L623` → after: `L622-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L622-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L622-L623) · [Before (L622-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L622-L623)

```diff
-                 const ee = (0, se.g)();
-                 "off" !== ee.buttonRepeat && (xe = Me, Re = tP.d[ee.tapHoldTime].dropStackMs, (0, MP.e)(Re))
+                 const kk = (0, yk.j)();
+                 "off" !== kk.buttonRepeat && (Ak = rk, Ck = cR.b[kk.tapHoldTime].dropStackMs, (0, YR.f)(Ck))
```

#### 78. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L628` → after: `L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L628) · [Before (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L628)

```diff
-           WP = le.e.register({
+           zR = ck.b.register({
```

#### 79. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L631-L633` → after: `L631-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L631-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L631-L633) · [Before (L631-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L631-L633)

```diff
-               const Pe = fe && "keyboardMouse" === Je.d.get("activeInputDevice") && !(0, ne.I)(),
-                 Ne = (0, ne.j)() ? [je] : [];
-               return ((0, ne.j)() || Pe) && (0, de.e)(Ne) && ee.hasPlayer()
+               const Rk = hk && "keyboardMouse" === Hk.c.get("activeInputDevice") && !(0, xk.K)(),
+                 jk = (0, xk.l)() ? [nk] : [];
+               return ((0, xk.l)() || Rk) && (0, Ik.f)(jk) && kk.hasPlayer()
```

#### 80. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L637` → after: `L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L637) · [Before (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L637)

```diff
-                 Ne = (0, se.g)(),
+                 jk = (0, yk.j)(),
```

#### 81. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L644` → after: `L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L644) · [Before (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L644)

```diff
-                 } : ee)(ee, ((ee, Pe, Ne) => Ne && ee.gyroAiming && "button" === ee.gyroActivation && ee.gyroButton !== Pe ? ee.gyroButton : null)(Ne, (0, te.i)("pause"), (0, Me.d)().isSupported())),
+                 } : kk)(kk, ((kk, Rk, jk) => jk && kk.gyroAiming && "button" === kk.gyroActivation && kk.gyroButton !== Rk ? kk.gyroButton : null)(jk, (0, Tk.k)("pause"), (0, rk.e)().isSupported())),
```

#### 82. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L646` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L646) · [Before (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L646)

```diff
-               return (0, ne.j)() ? (LP = !1, (0, de.e)() ? (mP = !1, ke.update(Ye.look, Ne, qe.isHeld((0, te.i)("use"))), ZP(qe, Ye.move, Pe), void zP(qe, Pe)) : (mP || (mP = !0, ye.lostToPadScreen(), FP()), void jP(qe, Pe))) : (LP || (VP(), LP = !0), void ZP(qe, Ye.move, Pe))
+               return (0, xk.l)() ? (GR = !1, (0, Ik.f)() ? (LR = !1, zk.update(wk.look, jk, Yk.isHeld((0, Tk.k)("use"))), nR(Yk, wk.move, Rk), void pR(Yk, Rk)) : (LR || (LR = !0, Qk.lostToPadScreen(), SR()), void KR(Yk, Rk))) : (GR || (lR(), GR = !0), void nR(Yk, wk.move, Rk))
```

#### 83. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L649` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L649) · [Before (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L649)

```diff
-               (0, ne.j)() && ye.lostToPadScreen(), FP(ee)
+               (0, xk.l)() && Qk.lostToPadScreen(), SR(kk)
```

#### 84. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L652` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L652) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L652)

```diff
-               (0, ne.j)() && (0, de.e)(Ze) && ee.hasPlayer() ? ZP(Pe, Le(Pe, (0, se.g)().swapSticks).move, performance.now(), !0) : FP()
+               (0, xk.l)() && (0, Ik.f)(qk) && kk.hasPlayer() ? nR(Rk, Ek(Rk, (0, yk.j)().swapSticks).move, performance.now(), !0) : SR()
```

#### 85. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L656` → after: `L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L656) · [Before (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L656)

```diff
-             const Pe = [(0, de.l)(je, (() => ee.hasPlayer() && ee.isPlayerDead())), (0, de.l)("sleeping", (() => Ke(ue.g))), (0, de.l)("turnstile", (() => Ke(Xe.i))), (0, de.l)("videoAd", He.h), (0, de.l)("replay", (() => (0, he.e)() || ee.isReplayMode())), (0, de.l)("freeCamera" … [truncated]
+             const Rk = [(0, Ik.n)(nk, (() => kk.hasPlayer() && kk.isPlayerDead())), (0, Ik.n)("sleeping", (() => Kk(Dk.e))), (0, Ik.n)("turnstile", (() => Kk(Bk.k))), (0, Ik.n)("videoAd", bk.i), (0, Ik.n)("replay", (() => (0, Lk.d)() || kk.isReplayMode())), (0, Ik.n)("freeCamera" … [truncated]
```

#### 86. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L658` → after: `L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L658) · [Before (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L658)

```diff
-               return (0, de.l)(Pe, Ne)
+               return (0, Ik.n)(Rk, jk)
```

#### 87. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L665-L666` → after: `L665-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L665-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L665-L666) · [Before (L665-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L665-L666)

```diff
-             const ee = qe.l.subscribe(ie.e, (ee => {
-               !ee && (0, ne.j)() && "inGame" === Je.d.get("gameState") && qe.l.Dx("showBottomMessage", {
+             const kk = Yk.l.subscribe(ek.d, (kk => {
+               !kk && (0, xk.l)() && "inGame" === Hk.c.get("gameState") && Yk.l.EA("showBottomMessage", {
```

#### 88. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L679` → after: `L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L679) · [Before (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L679)

```diff
-           FP(), ee.uninstall(), (0, NP.g)(!1), (0, yP.g)(!1), qe.l.unsubscribe(Ye), qe.l.unsubscribe(ge), WP(), kP(), DP(), ke.uninstall()
+           SR(), kk.uninstall(), (0, rR.f)(!1), (0, wR.f)(!1), Yk.l.unsubscribe(wk), Yk.l.unsubscribe(Vk), zR(), FR(), HR(), zk.uninstall()
```

#### 89. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L682-L691` → after: `L682-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L682-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L682-L691) · [Before (L682-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L682-L691)

```diff
-     var mP = Ne(2676),
-       hP = Ne(43666),
-       uP = Ne(7850),
-       HP = Ne(7832),
-       XP = Ne(43675),
-       dP = Ne(41496),
-       VP = Ne(7864),
-       FP = Ne(43752),
-       SP = Ne(4231),
-       ZP = Ne(12669);
+     var LR = jk(2633),
+       DR = jk(43858),
+       bR = jk(7802),
+       BR = jk(7786),
+       IR = jk(43861),
+       dR = jk(41718),
+       lR = jk(7813),
+       SR = jk(43941),
+       qR = jk(4290),
+       nR = jk(12554);
```

#### 90. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L693-L694` → after: `L693-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L693-L694) · [Before (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L693-L694)

```diff
-         const Pe = VP.d.indexOf(ee);
-         if (Pe < 0) throw new Error(`No core action "${ee}"`);
+         const Rk = lR.b.indexOf(kk);
+         if (Rk < 0) throw new Error(`No core action "${kk}"`);
```

#### 91. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L710` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L710) · [Before (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L710)

```diff
-         (0, SP.s)(uP.M.PadAction, ee, 0, 0, (0, SP.q)(Pe, performance.now()))
+         (0, qR.r)(bR.M.PadAction, kk, 0, 0, (0, qR.n)(Rk, performance.now()))
```

#### 92. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L713` → after: `L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L713) · [Before (L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L713)

```diff
-         nP(ee, hP.rd.Down)
+         xR(kk, DR.Md.Down)
```

#### 93. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L723` → after: `L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L723) · [Before (L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L723)

```diff
-         return null !== ee && void 0 !== ee && ee.isCoreRunning ? ee : null
+         return null !== kk && void 0 !== kk && kk.isCoreRunning ? kk : null
```

#### 94. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L725-L726` → after: `L725-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L725-L726) · [Before (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L725-L726)

```diff
-       oP = ee => hP.u.playerFlags(ee.api.apiView, 0),
-       gP = ee => null !== ee && hP.u.targetBlockId(ee.api.apiView, 0) !== hP.bd,
+       iR = kk => DR.s.playerFlags(kk.api.apiView, 0),
+       VR = kk => null !== kk && DR.s.targetBlockId(kk.api.apiView, 0) !== DR.md,
```

#### 95. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L728` → after: `L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L728) · [Before (L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L728)

```diff
-         const ee = (0, Me.d)(),
+         const kk = (0, rk.e)(),
```

#### 96. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L732` → after: `L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L732) · [Before (L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L732)

```diff
-             (0, SP.s)(uP.M.PadLook, hP.Ad.Rate, ee, Pe, 0)
+             (0, qR.r)(bR.M.PadLook, DR.Vd.Rate, kk, Rk, 0)
```

#### 97. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L743` → after: `L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L743) · [Before (L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L743)

```diff
-             0 === le.gJ && 0 === le.iJ || (0, SP.s)(uP.M.PadLook, hP.Ad.Gyro, le.gJ, le.iJ, 0)
+             0 === ck.KJ && 0 === ck.HJ || (0, qR.r)(bR.M.PadLook, DR.Vd.Gyro, ck.KJ, ck.HJ, 0)
```

#### 98. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L751` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L751) · [Before (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L751)

```diff
-         return null !== ee && 0 !== (oP(ee) & hP.Hd.PadSneakToggled)
+         return null !== kk && 0 !== (iR(kk) & DR.$d.PadSneakToggled)
```

#### 99. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L759` → after: `L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L759) · [Before (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L759)

```diff
-             primaryFireDown: Pe((ee => (nP(KP, hP.rd.Down | (ee ? hP.rd.Repeat : 0)), 0))),
+             primaryFireDown: Rk((kk => (xR(aR, DR.Md.Down | (kk ? DR.Md.Repeat : 0)), 0))),
```

#### 100. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L780` → after: `L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L780) · [Before (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L780)

```diff
-               nP(hP.vd.Drop, hP.rd.Down | (ee ? hP.rd.Stack : 0))
+               xR(DR.Pd.Drop, DR.Md.Down | (kk ? DR.Md.Stack : 0))
```

#### 101. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L808` → after: `L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L808) · [Before (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L808)

```diff
-                 bits: hP.zd.Peek,
+                 bits: DR.Sd.Peek,
```

#### 102. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L811` → after: `L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L811) · [Before (L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L811)

```diff
-               const Pe = ee.sneakHeld ? hP.zd.SneakHeld : 0;
+               const Rk = kk.sneakHeld ? DR.Sd.SneakHeld : 0;
```

#### 103. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L813` → after: `L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L813) · [Before (L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L813)

```diff
-                 bits: Pe | hP.zd.SneakHoldMode,
+                 bits: Rk | DR.Sd.SneakHoldMode,
```

#### 104. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L820` → after: `L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L820) · [Before (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L820)

```diff
-             null !== (qe = TP()) && void 0 !== qe && qe.padMove(ee.x, ee.y, ee.magnitude, ee.headingOffset, (ee => hP.zd.Active | (ee.jumpHeld ? hP.zd.JumpHeld : 0) | (ee.jumpPressed ? hP.zd.JumpPressed : 0) | (ee.running ? hP.zd.Running : 0) | (ee.sprintHeld ? hP.zd.SprintHeld : … [truncated]
+             null !== (Yk = fR()) && void 0 !== Yk && Yk.padMove(kk.x, kk.y, kk.magnitude, kk.headingOffset, (kk => DR.Sd.Active | (kk.jumpHeld ? DR.Sd.JumpHeld : 0) | (kk.jumpPressed ? DR.Sd.JumpPressed : 0) | (kk.running ? DR.Sd.Running : 0) | (kk.sprintHeld ? DR.Sd.SprintHeld : … [truncated]
```

#### 105. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L824-L825` → after: `L824-L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L824-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L824-L825) · [Before (L824-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L824-L825)

```diff
-             Pe && (Pe = !(null !== (ee = TP()) && void 0 !== ee && ee.padMove(0, 0, 0, 0, 0, 0)), Me(), Ne = (0, HP.w)((() => {
-               Me(), (0, NP.g)(rP())
+             Rk && (Rk = !(null !== (kk = fR()) && void 0 !== kk && kk.padMove(0, 0, 0, 0, 0, 0)), rk(), jk = (0, BR.v)((() => {
+               rk(), (0, rR.f)(uR())
```

#### 106. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L831` → after: `L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L831) · [Before (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L831)

```diff
-             "touch" === ee ? ((0, NP.g)(!1), null !== (Ne = TP()) && void 0 !== Ne && Ne.padMove(0, 0, 0, 0, hP.zd.EndToggle, 0) && (Pe = !1)) : "gamepad" === ee && (0, NP.g)(rP())
+             "touch" === kk ? ((0, rR.f)(!1), null !== (jk = fR()) && void 0 !== jk && jk.padMove(0, 0, 0, 0, DR.Sd.EndToggle, 0) && (Rk = !1)) : "gamepad" === kk && (0, rR.f)(uR())
```

#### 107. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L840` → after: `L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L840) · [Before (L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L840)

```diff
-             return null !== ee && 0 !== (oP(ee) & hP.Hd.Replay)
+             return null !== kk && 0 !== (iR(kk) & DR.$d.Replay)
```

#### 108. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L844` → after: `L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L844) · [Before (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L844)

```diff
-             return null !== ee && 0 !== (oP(ee) & hP.Hd.FreeCam)
+             return null !== kk && 0 !== (iR(kk) & DR.$d.FreeCam)
```

#### 109. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L851-L852` → after: `L851-L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L851-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L851-L852) · [Before (L851-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L851-L852)

```diff
-           pickBlockAllowed: () => !!mP.b.get("creative") && !!mP.b.get("canPickBlocks"),
-           zoomAllowed: () => !!mP.b.get("canUseZoomKey"),
+           pickBlockAllowed: () => !!LR.c.get("creative") && !!LR.c.get("canPickBlocks"),
+           zoomAllowed: () => !!LR.c.get("canUseZoomKey"),
```

#### 110. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L854` → after: `L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L854) · [Before (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L854)

```diff
-             nP(hP.vd.Hotbar, hP.rd.Down | (ee > 0 ? hP.rd.Next : 0))
+             xR(DR.Pd.Hotbar, DR.Md.Down | (kk > 0 ? DR.Md.Next : 0))
```

#### 111. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L856-L859` → after: `L856-L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L856-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L856-L859) · [Before (L856-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L856-L859)

```diff
-           hasFullInventory: XP.k,
-           hasLobbyTab: () => (0, ZP.e)({
-             lobbyLeaderboardInfo: mP.b.get("lobbyLeaderboardInfo"),
-             lobbyManage: mP.b.get("lobbyManage")
+           hasFullInventory: IR.n,
+           hasLobbyTab: () => (0, nR.b)({
+             lobbyLeaderboardInfo: LR.c.get("lobbyLeaderboardInfo"),
+             lobbyManage: LR.c.get("lobbyManage")
```

#### 112. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L866-L867` → after: `L866-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L866-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L866-L867) · [Before (L866-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L866-L867)

```diff
-               customButtons: null !== (Ne = mP.b.get("customButtons")) && void 0 !== Ne ? Ne : null,
-               touchscreenActionButton: null !== (Me = mP.b.get("touchscreenActionButton")) && void 0 !== Me ? Me : null
+               customButtons: null !== (jk = LR.c.get("customButtons")) && void 0 !== jk ? jk : null,
+               touchscreenActionButton: null !== (rk = LR.c.get("touchscreenActionButton")) && void 0 !== rk ? rk : null
```

#### 113. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L881` → after: `L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L881) · [Before (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L881)

```diff
-             return le.e.register({
+             return ck.b.register({
```

#### 114. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L888` → after: `L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L888) · [Before (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L888)

```diff
-                   stick: (0, se.g)().swapSticks ? "right" : "left"
+                   stick: (0, yk.j)().swapSticks ? "right" : "left"
```

#### 115. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L895` → after: `L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L895) · [Before (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L895)

```diff
-                 if (null !== (0, de.c)([...Ze, ...null !== (qe = ye.keptOpenBy) && void 0 !== qe ? qe : []])) return void ye.close();
+                 if (null !== (0, Ik.d)([...qk, ...null !== (Yk = Qk.keptOpenBy) && void 0 !== Yk ? Yk : []])) return void Qk.close();
```

#### 116. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L897` → after: `L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L897) · [Before (L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L897)

```diff
-                   xe = Le(Me.frame, (0, se.g)().swapSticks),
+                   Ak = Ek(rk.frame, (0, yk.j)().swapSticks),
```

#### 117. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L899-L902` → after: `L899-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L899-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L899-L902) · [Before (L899-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L899-L902)

```diff
-                 ee !== ye ? (ee = ye, Pe = !De(Me, Qe) || Math.hypot(Re.x, Re.y) >= Ye.A, Ne = !1) : Ne && (Ne = !1, De(Me, Qe) && (Pe = !1)), ye.aim(Re);
-                 const me = (0, te.i)("menuConfirm"),
-                   he = (0, te.i)("menuBack");
-                 return Me.wasPressed(he) ? (le.e.consumeButton(he), void ye.close()) : Me.wasPressed(me) || Me.wasPressed(Qe) ? (le.e.consumeButton(me), le.e.consumeButton(Qe), void ye.commit(!1)) : void(Pe && De(Me, Qe) && (Pe = !1, ye.commit(!0)))
+                 kk !== Qk ? (kk = Qk, Rk = !Fk(rk, Uk) || Math.hypot(Ck.x, Ck.y) >= wk.D, jk = !1) : jk && (jk = !1, Fk(rk, Uk) && (Rk = !1)), Qk.aim(Ck);
+                 const Gk = (0, Tk.k)("menuConfirm"),
+                   Lk = (0, Tk.k)("menuBack");
+                 return rk.wasPressed(Lk) ? (ck.b.consumeButton(Lk), void Qk.close()) : rk.wasPressed(Gk) || rk.wasPressed(Uk) ? (ck.b.consumeButton(Gk), ck.b.consumeButton(Uk), void Qk.commit(!1)) : void(Rk && Fk(rk, Uk) && (Rk = !1, Qk.commit(!0)))
```

#### 118. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L915` → after: `L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L915) · [Before (L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L915)

```diff
-   43752: (ee, Pe, Ne) => {
+   43941: (kk, Rk, jk) => {
```

#### 119. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L918-L919` → after: `L918-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L918-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L918-L919) · [Before (L918-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L918-L919)

```diff
-       f: () => ye,
-       g: () => qe
+       c: () => Qk,
+       e: () => Yk
```

#### 120. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L936` → after: `L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L936) · [Before (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L936)

```diff
-   43677: (ee, Pe, Ne) => {
+   43867: (kk, Rk, jk) => {
```

#### 121. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L938-L941` → after: `L938-L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L938-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L938-L939) · [Before (L938-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L938-L941)

```diff
-       $: () => He,
-       B: () => Ke,
-       D: () => Ze,
-       F: () => De,
+       C: () => dk,
+       E: () => lk,
```

#### 122. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L943-L945` → after: `L941-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L941-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L941-L943) · [Before (L943-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L943-L945)

```diff
-       I: () => Fe,
-       L: () => ue,
-       O: () => ze,
+       J: () => ak,
+       M: () => Zk,
+       Q: () => Gk,
```

#### 123. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L947` → after: `L945-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L945-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L945-L946) · [Before (L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L947)

```diff
-       U: () => me,
+       S: () => Bk,
+       T: () => bk,
```

#### 124. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L949-L951` → after: `L948-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L948-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L948-L949) · [Before (L949-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L949-L951)

```diff
-       Y: () => Xe,
-       ab: () => de,
-       db: () => Se,
+       Z: () => Sk,
+       c: () => Yk,
```

#### 125. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L954` → after: `L953-L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L953-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L953-L954) · [Before (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L954)

```diff
-       i: () => pe,
+       j: () => Ek,
+       k: () => Lk,
```

#### 126. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L956` → after: `L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L956) · [Before (L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L956)

```diff
-       o: () => Le,
+       p: () => Jk,
```

#### 127. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L962` → after: `L961-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L961-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L961-L962) · [Before (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L962)

```diff
-       x: () => We
+       y: () => qk,
+       z: () => Fk
```

#### 128. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L964` → after: `L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L964) · [Before (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L964)

```diff
-     var Me = Ne(3928);
+     var rk = jk(3959);
```

#### 129. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L998` → after: `L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L998) · [Before (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L998)

```diff
-       return !ArrayBuffer.isView(ee) || ee instanceof DataView ? Array.isArray(ee) ? ee.map((ee => Pe(ee))) : ee : Array.from(ee, (ee => Pe(ee)))
+       return !ArrayBuffer.isView(kk) || kk instanceof DataView ? Array.isArray(kk) ? kk.map((kk => Rk(kk))) : kk : Array.from(kk, (kk => Rk(kk)))
```

#### 130. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1018` → after: `L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L1018) · [Before (L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L1018)

```diff
-       return null === ee || "object" !== typeof ee ? ee : [Ye(ee.policy), Ye(ee.sY)]
+       return null === kk || "object" !== typeof kk ? kk : [wk(kk.policy), wk(kk.jw)]
```

#### 131. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1022` → after: `L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L1022) · [Before (L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L1022)

```diff
-       return null === ee || "object" !== typeof ee ? ee : [ye(ee.jP, se), ye(ee.XY, se)]
+       return null === kk || "object" !== typeof kk ? kk : [Qk(kk.BR, yk), Qk(kk.Cw, yk)]
```

#### 132. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1026` → after: `L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L1026) · [Before (L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L1026)

```diff
-       return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.Rt), Ye(Pe.Lt)];
+       return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.TT), wk(Rk.cT)];
```

#### 133. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1031` → after: `L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L1031) · [Before (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L1031)

```diff
-       return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Pe.id, Pe.accepted];
+       return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [Rk.id, Rk.accepted];
```

#### 134. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1036` → after: `L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L1036) · [Before (L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L1036)

```diff
-       return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Pe.Aq, Ye(Pe.nq), Pe.Uq, Ye(Pe.Tq), Pe.rq, Pe.Bq, Pe.jt, Ye(Pe.Kt), Ye(Pe.zt)];
+       return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [Rk.HY, wk(Rk.ZY), Rk.oY, wk(Rk.xY), Rk.fY, Rk.iY, Rk.dT, wk(Rk.lT), wk(Rk.ST)];
```

#### 135. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1041` → after: `L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L1041) · [Before (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L1041)

```diff
-       return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [ye(Pe.Qt, se), Pe.xt];
+       return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [Qk(Rk.QT, yk), Rk.wT];
```

#### 136. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1046` → after: `L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L1046) · [Before (L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L1046)

```diff
-       return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [ye(Pe.Xx, (ee => Ye(ee))), Ye(Pe.Vx), Pe.Fx];
+       return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [Qk(Rk.rA, (kk => wk(kk))), wk(Rk.YA), Rk.QA];
```

#### 137. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1051` → after: `L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L1051) · [Before (L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L1051)

```diff
-       return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [ye(Pe.Ct, se), Ye(Pe.ft), Ye(Pe.Ot), Pe.ct];
+       return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [Qk(Rk.vT, yk), wk(Rk.fT), wk(Rk.iT), Rk.VT];
```

#### 138. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1056` → after: `L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L1056) · [Before (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L1056)

```diff
-       return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.KN), Ye(Pe.zN)];
+       return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.lj), wk(Rk.Sj)];
```

#### 139. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1061` → after: `L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L1061) · [Before (L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L1061)

```diff
-       return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.zx)];
+       return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.UA)];
```

#### 140. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1070` → after: `L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L1070) · [Before (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L1070)

```diff
-       return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.xY), Ye(Pe.RY), Ye(Pe.policy), Ye(Pe.sY), ye(Pe.LY, (ee => Ye(ee)))];
+       return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.Yw), wk(Rk.Qw), wk(Rk.policy), wk(Rk.jw), Qk(Rk.ww, (kk => wk(kk)))];
```

#### 141. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1083` → after: `L1083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L1083) · [Before (L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L1083)

```diff
-       return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.vQ)];
+       return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.dU)];
```

#### 142. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1092` → after: `L1092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L1092) · [Before (L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L1092)

```diff
-       return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.Wx), Ye(Pe.kx)];
+       return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.AA), wk(Rk.CA)];
```

#### 143. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1109` → after: `L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L1109) · [Before (L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L1109)

```diff
-       return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.TQ)];
+       return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.pU)];
```

#### 144. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1114` → after: `L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L1114) · [Before (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L1114)

```diff
-       return (Qe ??= (0, Me.g)().map((ee => ee.name)), Qe).map((Pe => {
+       return (Uk ??= (0, rk.e)().map((kk => kk.name)), Uk).map((Rk => {
```

#### 145. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1125` → after: `L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L1125) · [Before (L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L1125)

```diff
-       return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.xl), Ye(Pe.Rl)];
+       return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.Rc), wk(Rk.jc)];
```

#### 146. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1130` → after: `L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L1130) · [Before (L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L1130)

```diff
-       return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Ye(Pe.pQ), Pe.accepted, Pe.AQ];
+       return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.lU), Rk.accepted, Rk.SU];
```

#### 147. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1135` → after: `L1135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L1135) · [Before (L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L1135)

```diff
-       return null === (Pe = ee) || "object" !== typeof Pe ? Pe : [Pe.Qx, Pe.Rx, Pe.Lx];
+       return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [Rk.eU, Rk.WU, Rk.OU];
```

#### 148. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1139` → after: `L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L1139) · [Before (L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L1139)

```diff
-   42311: (ee, Pe, Ne) => {
+   42545: (kk, Rk, jk) => {
```

#### 149. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1156-L1159` → after: `L1156-L1159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1156-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L1156-L1159) · [Before (L1156-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L1156-L1159)

```diff
-       c: () => Ye,
-       f: () => Me,
-       g: () => ye,
-       h: () => qe
+       e: () => wk,
+       i: () => rk,
+       k: () => Qk,
+       n: () => Yk
```

#### 150. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1162` → after: `L1162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L1162) · [Before (L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L1162)

```diff
-   42305: (ee, Pe, Ne) => {
+   42539: (kk, Rk, jk) => {
```

#### 151. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1164` → after: `L1164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L1164) · [Before (L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L1164)

```diff
-       c: () => te
+       b: () => Tk
```

#### 152. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1166-L1167` → after: `L1166-L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1166-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L1166-L1167) · [Before (L1166-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L1166-L1167)

```diff
-     var Me = Ne(42311),
-       qe = Ne(9736);
+     var rk = jk(42545),
+       Yk = jk(9674);
```

#### 153. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1176` → after: `L1176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L1176) · [Before (L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L1176)

```diff
-       for (const ye of Object.keys(qe.j))(0, Me.f)(ye) ? ee.push(ye) : (0, Me.h)(ye) && Pe.push(ye), (0, Me.g)(ye) && Ne.push(ye), (ye.includes(" Bed Head") || ye.includes(" Strongbed Head")) && Ye.push(ye);
+       for (const Qk of Object.keys(Yk.l))(0, rk.i)(Qk) ? kk.push(Qk) : (0, rk.n)(Qk) && Rk.push(Qk), (0, rk.k)(Qk) && jk.push(Qk), (Qk.includes(" Bed Head") || Qk.includes(" Strongbed Head")) && wk.push(Qk);
```

#### 154. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1204` → after: `L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L1204) · [Before (L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L1204)

```diff
-   9560: (ee, Pe, Ne) => {
+   9500: (kk, Rk, jk) => {
```

#### 155. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1206-L1207` → after: `L1206-L1207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1206-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L1206-L1207) · [Before (L1206-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L1206-L1207)

```diff
-       c: () => Ye,
-       e: () => qe,
+       b: () => wk,
+       d: () => Yk,
```

#### 156. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1211-L1212` → after: `L1210-L1212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R1210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L1210-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/170.js#L1210-L1212) · [Before (L1211-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/170.js#L1211-L1212)

```diff
-       n: () => Me,
-       p: () => te
+       m: () => yk,
+       p: () => rk,
+       s: () => Tk
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/171.js` (wnn0nb.b9159c50 → dgk76.0ac415f8)

- **File**: `bundles/bloxd.io/chunks/js/171.js` (149 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d)

#### 1. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L4)

```diff
-   10365: (ee, Pe, Ne) => {
+   10243: (kk, Rk, jk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L6-L7)

```diff
-       b: () => Ye,
-       e: () => te
+       c: () => wk,
+       f: () => Tk
```

#### 3. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L9)

```diff
-     var Me = Ne(99);
+     var rk = jk(117);
```

#### 4. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L19)

```diff
-         send_to: `${qe}/ipUBCJKWoJUZEJvcqa09`
+         send_to: `${Yk}/ipUBCJKWoJUZEJvcqa09`
```

#### 5. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L23) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L23)

```diff
-   41778: (ee, Pe, Ne) => {
+   42003: (kk, Rk, jk) => {
```

#### 6. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L25` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L25) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L25)

```diff
-       c: () => ye,
+       b: () => Qk,
```

#### 7. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L27)

```diff
-       h: () => te
+       g: () => Tk
```

#### 8. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L47)

```diff
-   41767: (ee, Pe, Ne) => {
+   41979: (kk, Rk, jk) => {
```

#### 9. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L49-L50` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L49-L50) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L49-L50)

```diff
-       c: () => te,
-       d: () => Ye,
+       b: () => Tk,
+       e: () => wk,
```

#### 10. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L53` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L53) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L53)

```diff
-     var Me = Ne(41770);
+     var rk = jk(41987);
```

#### 11. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L82)

```diff
-   38466: (ee, Pe, Ne) => {
+   38665: (kk, Rk, jk) => {
```

#### 12. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L85` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L85) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L85)

```diff
-       d: () => ye
+       g: () => Qk
```

#### 13. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L91) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L91)

```diff
-       return !0 !== (null === ee || void 0 === ee ? void 0 : ee.saveData) && !/2g$/.test(null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.effectiveType) && void 0 !== Pe ? Pe : "")
+       return !0 !== (null === kk || void 0 === kk ? void 0 : kk.saveData) && !/2g$/.test(null !== (Rk = null === kk || void 0 === kk ? void 0 : kk.effectiveType) && void 0 !== Rk ? Rk : "")
```

#### 14. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L104) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L104)

```diff
-   41750: (ee, Pe, Ne) => {
+   41966: (kk, Rk, jk) => {
```

#### 15. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L113-L127` → after: `L113-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L113-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L113-L127) · [Before (L113-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L113-L127)

```diff
-     var Me = Ne(1583),
-       qe = Ne(742),
-       ye = Ne(23),
-       Ye = Ne(7310),
-       te = Ne(38466),
-       le = Ne(1014),
-       se = Ne(2194),
-       Qe = Ne(5800),
-       xe = Ne(5818),
-       Re = Ne(5762),
-       Le = Ne(5829),
-       me = Ne(5839);
-     var he = Ne(99),
-       ue = Ne(37),
-       He = Ne(5822);
+     var rk = jk(1576),
+       Yk = jk(761),
+       Qk = jk(21),
+       wk = jk(7286),
+       Tk = jk(38665),
+       ck = jk(1026),
+       yk = jk(2186),
+       Uk = jk(5746),
+       Ak = jk(5769),
+       Ck = jk(5713),
+       Ek = jk(5784),
+       Gk = jk(5802);
+     var Lk = jk(117),
+       Dk = jk(39),
+       bk = jk(5775);
```

#### 16. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L130-L134` → after: `L130-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L130-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L130-L134) · [Before (L130-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L130-L134)

```diff
-     var Ve = Ne(755),
-       Fe = Ne(445),
-       Se = Ne(9608),
-       Ze = Ne(437),
-       je = Ne(41772),
+     var dk = jk(776),
+       lk = jk(454),
+       Sk = jk(9565),
+       qk = jk(446),
+       nk = jk(41995),
```

#### 17. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L136-L140` → after: `L136-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L136-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L136-L141) · [Before (L136-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L136-L140)

```diff
-       ze = Ne(1565),
-       We = Ne(2459),
-       ke = Ne(2293),
-       De = Ne(2513),
-       Je = Ne(6076),
+       ak = jk(1556),
+       pk = jk(2445),
+       zk = jk(2271),
+       Fk = jk(2493),
+       Hk = jk(6056),
+       Zk = jk(1787),
```

#### 18. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L142-L157` → after: `L143-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L143-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L143-L157) · [Before (L142-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L142-L157)

```diff
-       pe = Ne(1818),
-       Ae = Ne(2006),
-       ne = Ne(1541),
-       Ue = Ne(41756),
-       we = Ne(9597),
-       Ee = Ne(2380),
-       Te = Ne(10365),
-       oe = Ne(6521),
-       ge = Ne(13020),
-       Ge = Ne(41767),
-       re = Ne(13025),
-       Be = Ne(923),
-       Ce = Ne(1005),
-       fe = Ne(13012),
-       Ie = Ne(1775),
-       ie = Ne(2427);
+       Xk = jk(2015),
+       xk = jk(1543),
+       Jk = jk(41971),
+       Nk = jk(9554),
+       vk = jk(2357),
+       fk = jk(10243),
+       ik = jk(6515),
+       Vk = jk(12935),
+       sk = jk(41979),
+       uk = jk(12940),
+       Pk = jk(933),
+       mk = jk(1018),
+       hk = jk(12932),
+       gk = jk(1760),
+       ek = jk(2412);
```

#### 19. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L180` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L180) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L180)

```diff
-       ce = new Set([...we.c, "seat_timeout"]);
+       Ok = new Set([...Nk.d, "seat_timeout"]);
```

#### 20. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L188` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L188) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L188)

```diff
-         fN: ye,
+         ij: Qk,
```

#### 21. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L195` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L195) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L195)

```diff
-       return !0 === ye || !0 === Ye || !0 === te ? null : Ne === qe.m.REQUEST_TO_MATCHMAKING ? (0, ie.h)(Qe) && !Pe.updateRejoin && !0 !== Me.serverWaitEnded ? "matchmake" : null : Ne !== qe.m.CONNECT_TO_GAME_SERVER || void 0 === se ? null : "refused" === se.at ? se.code === Be.c … [truncated]
+       return !0 === Qk || !0 === wk || !0 === Tk ? null : jk === Yk.k.REQUEST_TO_MATCHMAKING ? (0, ek.f)(Uk) && !Rk.updateRejoin && !0 !== rk.serverWaitEnded ? "matchmake" : null : jk !== Yk.k.CONNECT_TO_GAME_SERVER || void 0 === yk ? null : "refused" === yk.at ? yk.code === Pk.c … [truncated]
```

#### 22. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L198` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L198) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L198)

```diff
-       readFlag: () => (0, Ie.m)(Ce.c, {
+       readFlag: () => (0, gk.m)(mk.d, {
```

#### 23. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L203-L205` → after: `L203-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L203-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L203-L205) · [Before (L203-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L203-L205)

```diff
-       route: we.e,
-       reportFailure: fe.i,
-       reportOutcome: We.q,
+       route: Nk.g,
+       reportFailure: hk.g,
+       reportOutcome: pk.u,
```

#### 24. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L230` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L230) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L230)

```diff
-       console.log(`Joining again after a ${Ye} failure`);
+       console.log(`Joining again after a ${wk} failure`);
```

#### 25. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L232) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L232)

```diff
-       return Ne.aborted ? le.isError() ? ye : le : le.isError() && !(0, fe.e)(le.asError().debugResult) ? le : (qe.reportOutcome(le.isError() ? Oe[Ye].failed : Oe[Ye].ok, qe.now() - te), le.isError() && function(ee, Pe) {
+       return jk.aborted ? ck.isError() ? Qk : ck : ck.isError() && !(0, hk.e)(ck.asError().debugResult) ? ck : (Yk.reportOutcome(ck.isError() ? Wk[wk].failed : Wk[wk].ok, Yk.now() - Tk), ck.isError() && function(kk, Rk) {
```

#### 26. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L237` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L237) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L237)

```diff
-       }(le, Pe) ? ye : le)
+       }(ck, Rk) ? Qk : ck)
```

#### 27. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L241) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L241)

```diff
-       null !== ee && we.e.afterAliasJoinLeft(performance.now() - ee)
+       null !== kk && Nk.g.afterAliasJoinLeft(performance.now() - kk)
```

#### 28. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L245` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L245) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L245)

```diff
-       return Me.e.errorWithCode("Left the game while it loaded", qe.m.REQUEST_TO_MATCHMAKING, {
+       return rk.b.errorWithCode("Left the game while it loaded", Yk.k.REQUEST_TO_MATCHMAKING, {
```

#### 29. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L247` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L247) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L247)

```diff
-         fN: !0
+         ij: !0
```

#### 30. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L253` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L253) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L253)

```diff
-       !(0, Ve.B)(ye) && (0, oe.j)() && Ae.c.getLobbyKnownPlayers(Ne, Pe, ye).then((ee => {
+       !(0, dk.B)(Qk) && (0, ik.h)() && Xk.d.getLobbyKnownPlayers(jk, Rk, Qk).then((kk => {
```

#### 31. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L261` → after: `L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L261) · [Before (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L261)

```diff
-       return ee instanceof Fe.h ? ee.getLobbyName() : ee
+       return kk instanceof lk.f ? kk.getLobbyName() : kk
```

#### 32. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L273` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L273) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L273)

```diff
-       (0, ke.m)();
+       (0, zk.e)();
```

#### 33. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L275` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L275) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L275)

```diff
-       return (0, Ge.d)(async function(ee, Pe, Ne, ye) {
+       return (0, sk.e)(async function(kk, Rk, jk, Qk) {
```

#### 34. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L280` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L280) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L280)

```diff
-         if (!(0, Ve.B)(ee) && !(ee instanceof Fe.h) && ee.length > Ze.G) return console.error("Invalid lobby ID:", ee), Me.e.errorWithCode("This lobby link's name is too long. Ask for a new link.", qe.m.REQUEST_TO_MATCHMAKING, {
+         if (!(0, dk.B)(kk) && !(kk instanceof lk.f) && kk.length > qk.K) return console.error("Invalid lobby ID:", kk), rk.b.errorWithCode("This lobby link's name is too long. Ask for a new link.", Yk.k.REQUEST_TO_MATCHMAKING, {
```

#### 35. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L288-L289` → after: `L288-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L288-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L288-L289) · [Before (L288-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L288-L289)

```diff
-         return await Ae.c.matchmakePlayer(Ne, ee, Pe, (0, Ue.c)(), se, (0, pe.i)()).then((qe => {
-           if (!1 === qe.succeeded) return xe(), (0, re.i)(qe.failReason, qe.retryAfterMs);
+         return await Xk.d.matchmakePlayer(jk, kk, Rk, (0, Jk.b)(), yk, (0, tk.n)()).then((Yk => {
+           if (!1 === Yk.succeeded) return Ak(), (0, uk.d)(Yk.failReason, Yk.retryAfterMs);
```

#### 36. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L297` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L297) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L297)

```diff
-             (0, oe.k)(null !== (Le = qe.knownPlayers) && void 0 !== Le ? Le : [], Qe)
+             (0, ik.k)(null !== (Ek = Yk.knownPlayers) && void 0 !== Ek ? Ek : [], Uk)
```

#### 37. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L299` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L299) · [Before (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L299)

```diff
-             ((0, Ze.fb)(Re) !== (0, Ze.fb)(te) || !(0, Ze.t)(te) && (0, je.c)(se) !== (0, je.c)(Pe)) && !0 !== (null === ye || void 0 === ye ? void 0 : ye.aborted) && (0, oe.f)(Qe) ? (Qe = (0, oe.c)(), MP(te, se, Ne, ye, Qe)) : !le && !0 !== (null === ye || void 0 === ye ? void 0 … [truncated]
+             ((0, qk.tb)(Ck) !== (0, qk.tb)(Tk) || !(0, qk.y)(Tk) && (0, nk.c)(yk) !== (0, nk.c)(Rk)) && !0 !== (null === Qk || void 0 === Qk ? void 0 : Qk.aborted) && (0, ik.f)(Uk) ? (Uk = (0, ik.c)(), YR(Tk, yk, jk, Qk, Uk)) : !ck && !0 !== (null === Qk || void 0 === Qk ? void 0 … [truncated]
```

#### 38. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L301-L302` → after: `L301-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L301-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L301-L302) · [Before (L301-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L301-L302)

```diff
-           const me = tP(we.e.hostFor(Ye));
-           return me.isError() ? (xe(), me.asError().forward()) : Me.e.value({
+           const Gk = cR(Nk.g.hostFor(wk));
+           return Gk.isError() ? (Ak(), Gk.asError().forward()) : rk.b.value({
```

#### 39. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L307` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L307) · [Before (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L307)

```diff
-         })).catch((ee => (console.error("Bad response from the matchmaking server:", ee), xe(), (0, re.m)(ee))))
+         })).catch((kk => (console.error("Bad response from the matchmaking server:", kk), Ak(), (0, uk.e)(kk))))
```

#### 40. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L317) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L317)

```diff
-       return Pe.isError() ? Me.e.errorWithCode(Pe.asError().message, qe.m.CONNECT_TO_GAME_SERVER, {
+       return Rk.isError() ? rk.b.errorWithCode(Rk.asError().message, Yk.k.CONNECT_TO_GAME_SERVER, {
```

#### 41. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L319` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L319) · [Before (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L319)

```diff
-       }) : Me.e.value(Pe.getValue())
+       }) : rk.b.value(Rk.getValue())
```

#### 42. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L322` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L322) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L322)

```diff
-       (0, pe.m)("/")
+       (0, tk.p)("/")
```

#### 43. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L324-L329` → after: `L324-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L324-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L324-L329) · [Before (L324-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L324-L329)

```diff
-     var lP = Ne(2676),
-       sP = Ne(449),
-       QP = Ne(41778),
-       xP = Ne(2405),
-       RP = Ne(2197),
-       LP = Ne(2617);
+     var yR = jk(2633),
+       UR = jk(460),
+       AR = jk(42003),
+       CR = jk(2378),
+       ER = jk(2194),
+       GR = jk(2584);
```

#### 44. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L332` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L332) · [Before (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L332)

```diff
-       return !1 !== lP.b.get("canCustomiseChar")
+       return !1 !== yR.c.get("canCustomiseChar")
```

#### 45. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L335-L340` → after: `L335-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L335-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L335-L340) · [Before (L335-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L335-L340)

```diff
-     var uP = Ne(7312),
-       HP = Ne(1590),
-       XP = Ne(948),
-       dP = Ne(41782),
-       VP = Ne(1719),
-       FP = Ne(13003);
+     var bR = jk(7294),
+       BR = jk(1583),
+       IR = jk(961),
+       dR = jk(42009),
+       lR = jk(1711),
+       SR = jk(12925);
```

#### 46. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L345-L346` → after: `L345-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L345-L346) · [Before (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L345-L346)

```diff
-         joinStarted: Ye.e,
-         language: HP.h.get().getCurrentLanguageCode()
+         joinStarted: wk.c,
+         language: BR.i.get().getCurrentLanguageCode()
```

#### 47. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L352` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L352) · [Before (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L352)

```diff
-         (0, uP.m)(ee)
+         (0, bR.u)(kk)
```

#### 48. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L357` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L357) · [Before (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L357)

```diff
-       (0, Ye.e)() || (0, FP.loadWasmPlayAhead)().catch((ee => {
+       (0, wk.c)() || (0, SR.loadWasmPlayAhead)().catch((kk => {
```

#### 49. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L370-L372` → after: `L370-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L370-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L370-L372) · [Before (L370-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L370-L372)

```diff
-       (0, Ye.e)() ? zP("join_first"): (0, FP.importClientLoad)().then((async ee => {
-         if ((0, Ye.e)()) return void zP("join_first");
-         SP = !0, (0, VP.p)("prefetch");
+       (0, wk.c)() ? pR("join_first"): (0, SR.importClientLoad)().then((async kk => {
+         if ((0, wk.c)()) return void pR("join_first");
+         qR = !0, (0, lR.o)("prefetch");
```

#### 50. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L375` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L375) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L375)

```diff
-           (0, Ye.e)() || ee.probeWebgl2AheadOfJoin()
+           (0, wk.c)() || kk.probeWebgl2AheadOfJoin()
```

#### 51. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L381-L383` → after: `L381-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L381-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L381-L383) · [Before (L381-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L381-L383)

```diff
-     var kP = Ne(2187),
-       DP = Ne(1258),
-       JP = Ne(1464);
+     var FR = jk(2177),
+       HR = jk(1269),
+       ZR = jk(1463);
```

#### 52. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L393` → after: `L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L393) · [Before (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L393)

```diff
-       (pP ??= (0, Ie.m)(Ce.o).then((ee => !0 === ee), (() => !1)), pP).then((async Ne => {
+       (tR ??= (0, gk.m)(mk.u).then((kk => !0 === kk), (() => !1)), tR).then((async jk => {
```

#### 53. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L401` → after: `L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L401) · [Before (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L401)

```diff
-       return Promise.all([Ne.e(270), Ne.e(298)]).then((() => Ne(55007)))
+       return Promise.all([jk.e(270), jk.e(298)]).then((() => jk(55234)))
```

#### 54. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L405` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L405) · [Before (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L405)

```diff
-       return Ne.e(270).then((() => Ne(55012)))
+       return jk.e(270).then((() => jk(55243)))
```

#### 55. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L410-L411` → after: `L410-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L410-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L410-L411) · [Before (L410-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L410-L411)

```diff
-           if ((0, te.d)()) try {
-             await (0, uP.l)("wasm loads ahead");
+           if ((0, Tk.g)()) try {
+             await (0, bR.q)("wasm loads ahead");
```

#### 56. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L413` → after: `L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L413) · [Before (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L413)

```diff
-             SP = !0, (0, VP.p)("prefetch"), await Promise.race([ee.startLoadAheadOfJoin(ZP()), jP()]), await (0, uP.l)("wasm previews");
+             qR = !0, (0, lR.o)("prefetch"), await Promise.race([kk.startLoadAheadOfJoin(nR()), KR()]), await (0, bR.q)("wasm previews");
```

#### 57. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L416-L417` → after: `L416-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L416-L417) · [Before (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L416-L417)

```diff
-             } = await Promise.all([Ne.e(219), Ne.e(110), Ne.e(125), Ne.e(296), Ne.e(315), Ne.e(200), Ne.e(295), Ne.e(132), Ne.e(294), Ne.e(116), Ne.e(61), Ne.e(199), Ne.e(354), Ne.e(353), Ne.e(87)]).then((() => Ne(55020)));
-             Pe().prefetch((0, uP.e)() ? uP.l : void 0)
+             } = await Promise.all([jk.e(219), jk.e(110), jk.e(125), jk.e(296), jk.e(315), jk.e(200), jk.e(295), jk.e(132), jk.e(294), jk.e(116), jk.e(61), jk.e(199), jk.e(354), jk.e(353), jk.e(87)]).then((() => jk(55253)));
+             Rk().prefetch((0, bR.e)() ? bR.q : void 0)
```

#### 58. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L428-L429` → after: `L428-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L428-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L428-L429) · [Before (L428-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L428-L429)

```diff
-         if (!ye.d.get("isKeydownEnabled") || ee.repeat || (0, xP.e)(ee)) return;
-         if ("Escape" !== ee.key && (0, xP.h)(ee.target)) return;
+         if (!Qk.c.get("isKeydownEnabled") || kk.repeat || (0, CR.b)(kk)) return;
+         if ("Escape" !== kk.key && (0, CR.f)(kk.target)) return;
```

#### 59. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L431-L432` → after: `L431-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L431-L432) · [Before (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L431-L432)

```diff
-         "Escape" === ee.key ? (0, RP.g)(ee) : null !== (Ne = LP.D.OpenSettings) && void 0 !== Ne && Ne.includes(Ye) ? (0, RP.O)(ee) : null !== (Me = LP.D.OpenCharacterCustomization) && void 0 !== Me && Me.includes(Ye) ? (0, QP.c)() || (0, RP.Q)(ee, sP.k.CUSTOMISATION, Pe()) : nul … [truncated]
-           showDebugOverlay: !ye.d.get("showDebugOverlay")
+         "Escape" === kk.key ? (0, ER.l)(kk) : null !== (jk = GR.x.OpenSettings) && void 0 !== jk && jk.includes(wk) ? (0, ER.W)(kk) : null !== (rk = GR.x.OpenCharacterCustomization) && void 0 !== rk && rk.includes(wk) ? (0, AR.b)() || (0, ER._)(kk, UR.r.CUSTOMISATION, Rk()) : nul … [truncated]
+           showDebugOverlay: !Qk.c.get("showDebugOverlay")
```

#### 60. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L435-L436` → after: `L435-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L435-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L435-L436) · [Before (L435-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L435-L436)

```diff
-     }))), (0, te.d)() ? (0, VP.g)((() => {
-       (0, se.e)(WP)
+     }))), (0, Tk.g)() ? (0, lR.g)((() => {
+       (0, yk.f)(zR)
```

#### 61. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L438` → after: `L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L438) · [Before (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L438)

```diff
-     const EP = ye.d.get("router");
+     const vR = Qk.c.get("router");
```

#### 62. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L440` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L440) · [Before (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L440)

```diff
-         if ((0, DP.h)(Pe.state.location.pathname)) return vP(), void(0, FP.loadWasmPlay)().catch((() => {}));
+         if ((0, HR.c)(Rk.state.location.pathname)) return oR(), void(0, SR.loadWasmPlay)().catch((() => {}));
```

#### 63. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L442` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L442) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L442)

```diff
-           (0, DP.h)(Me.location.pathname) && (Ne(), vP(), (0, kP.f)().then((() => {
+           (0, HR.c)(rk.location.pathname) && (jk(), oR(), (0, FR.i)().then((() => {
```

#### 64. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L452` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L452) · [Before (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L452)

```diff
-         (0, xe.j)(ee) && !(0, xe.i)(ee) && (Pe = ue.k.getItem(Xe), Me = Date.now(), "number" !== typeof Pe || Me < Pe || Me - Pe >= de) && (0, se.e)((() => {
+         (0, Ak.k)(kk) && !(0, Ak.h)(kk) && (Rk = Dk.k.getItem(Bk), rk = Date.now(), "number" !== typeof Rk || rk < Rk || rk - Rk >= Ik) && (0, yk.f)((() => {
```

#### 65. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L454-L455` → after: `L454-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L454-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L454-L455) · [Before (L454-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L454-L455)

```diff
-             if ("landingPage" !== ye.d.get("gameState")) return;
-             const ee = await (0, He.f)();
+             if ("landingPage" !== Qk.c.get("gameState")) return;
+             const kk = await (0, bk.h)();
```

#### 66. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L460` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L460) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L460)

```diff
-             } = await Promise.all([Ne.e(110), Ne.e(196), Ne.e(197), Ne.e(144)]).then((() => Ne(55014)));
+             } = await Promise.all([jk.e(110), jk.e(196), jk.e(197), jk.e(144)]).then((() => jk(55246)));
```

#### 67. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L466-L468` → after: `L466-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L466-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L466-L468) · [Before (L466-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L466-L468)

```diff
-       }(), Re.shaderPackPage.prefetchHint() && (0, te.d)() && (0, se.e)((() => {
-         (0, Ye.e)() || (0, Qe.e)() || (0, Le.shaderPackPresetTestUndecided)() || (0, me.shaderPackPresetV2Undecided)() || (0, Le.shaderPackPresetTestLeftHere)() || (0, le.b)() || ((0, xe.d)(!0), Re.shaderPackPage.loadAhead().finally((() => {
-           (0, xe.d)(!1)
+       }(), Ck.shaderPackPage.prefetchHint() && (0, Tk.g)() && (0, yk.f)((() => {
+         (0, wk.c)() || (0, Uk.c)() || (0, Ek.shaderPackPresetTestUndecided)() || (0, Gk.shaderPackPresetV2Undecided)() || (0, Ek.shaderPackPresetTestLeftHere)() || (0, ck.d)() || ((0, Ak.c)(!0), Ck.shaderPackPage.loadAhead().finally((() => {
+           (0, Ak.c)(!1)
```

#### 68. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L493-L495` → after: `L493-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L493-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L493-L495) · [Before (L493-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L493-L495)

```diff
-             const ee = Ne instanceof Fe.h || Qe ? null : (0, ge.i)((0, ge.e)(Ne, ye));
-             let Pe = await (null !== ee && void 0 !== ee ? ee : ue(!1, Qe)),
-               Me = null === ee ? Pe : null;
+             const kk = jk instanceof lk.f || Uk ? null : (0, Vk.s)((0, Vk.i)(jk, Qk));
+             let Rk = await (null !== kk && void 0 !== kk ? kk : Dk(!1, Uk)),
+               rk = null === kk ? Rk : null;
```

#### 69. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L500` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L500) · [Before (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L500)

```diff
-             const qe = await (0, re.q)(Pe, (ee => ue(!1, !1, !0, ee)), he);
+             const Yk = await (0, uk.l)(Rk, (kk => Dk(!1, !1, !0, kk)), Lk);
```

#### 70. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L504` → after: `L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L504) · [Before (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L504)

```diff
-             if (me = Pe.at, le.aborted || Je.d.matchmakingEnded(Ye.isError() ? null : Pe.at), Ye.isError()) {
+             if (Gk = Rk.at, ck.aborted || Hk.f.matchmakingEnded(wk.isError() ? null : Rk.at), wk.isError()) {
```

#### 71. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L508` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L508) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L508)

```diff
-             Le = Ye.getValue(), we.e.afterMatchmade(Le.endpoint)
+             Ek = wk.getValue(), Nk.g.afterMatchmade(Ek.endpoint)
```

#### 72. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L510` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L510) · [Before (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L510)

```diff
-             Je.d.skipPlayWait(), MP(Ne, ye, te, le, (0, oe.c)());
+             Hk.f.skipPlayWait(), YR(jk, Qk, Tk, ck, (0, ik.c)());
```

#### 73. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L516` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L516) · [Before (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L516)

```diff
-               lobbyName: Ne instanceof Fe.h ? Ne.getLobbyName() : Ne
+               lobbyName: jk instanceof lk.f ? jk.getLobbyName() : jk
```

#### 74. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L520-L521` → after: `L520-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L520-L521) · [Before (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L520-L521)

```diff
-           console.log(`Connecting to ${Le.gameNameWithVariation} in lobby ${Le.lobbyName} on game server ${Le.endpoint}`), Ke.l.Dx("matchmakeAndPlayStepCompleted", {
-             step: qe.m.REQUEST_TO_MATCHMAKING,
+           console.log(`Connecting to ${Ek.gameNameWithVariation} in lobby ${Ek.lobbyName} on game server ${Ek.endpoint}`), Kk.l.EA("matchmakeAndPlayStepCompleted", {
+             step: Yk.k.REQUEST_TO_MATCHMAKING,
```

#### 75. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L523` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L523) · [Before (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L523)

```diff
-           }), (0, We.j)((0, Ve.B)(Ye) ? Re : null), xe.loadStartMarked || (De.b.markGameLoadStart((0, Ee.h)()), xe.loadStartMarked = !0), (0, pe.r)({
+           }), (0, pk.i)((0, dk.B)(wk) ? Ck : null), Ak.loadStartMarked || (Fk.e.markGameLoadStart((0, vk.i)()), Ak.loadStartMarked = !0), (0, tk.s)({
```

#### 76. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L527` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L527) · [Before (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L527)

```diff
-           }), Ke.l.Dx("loadingScreenState", "loadingPage:loadingGame");
+           }), Kk.l.EA("loadingScreenState", "loadingPage:loadingGame");
```

#### 77. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L530` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L530) · [Before (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L530)

```diff
-               const Me = await (0, re.q)(await ee(!1, !1), (Pe => ee(!0, Pe)), Ne);
+               const rk = await (0, uk.l)(await kk(!1, !1), (Rk => kk(!0, Rk)), jk);
```

#### 78. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L539` → after: `L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L539) · [Before (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L539)

```diff
-                 (0, pe.r)({
+                 (0, tk.s)({
```

#### 79. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L554` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L554) · [Before (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L554)

```diff
-           }, Pe), Ze = () => (0, Se.i)(new URL(Le.endpoint).hostname), je = Ze() ? performance.now() : null, ke = Xe ? {
+           }, Rk), qk = () => (0, Sk.n)(new URL(Ek.endpoint).hostname), nk = qk() ? performance.now() : null, zk = Bk ? {
```

#### 80. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L559` → after: `L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L559) · [Before (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L559)

```diff
-             const Me = new ze.b(Ne),
+             const rk = new ak.e(jk),
```

#### 81. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L564` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L564) · [Before (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L564)

```diff
-             const le = we.e.checkStalledJoin(ee, qe.signal, (() => Ye)).then((ee => {
+             const ck = Nk.g.checkStalledJoin(kk, Yk.signal, (() => wk)).then((kk => {
```

#### 82. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L578` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L578) · [Before (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L578)

```diff
-           let Ae = null !== je && void 0 !== je ? je : ke.blockedAt,
+           let Xk = null !== nk && void 0 !== nk ? nk : zk.blockedAt,
```

#### 83. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L584-L585` → after: `L584-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L584-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L584-L585) · [Before (L584-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L584-L585)

```diff
-           if (!ne.isError() || Xe || le.aborted || Ge || null !== ke.blockedAt || ke.failureChecked || (Ce = await we.e.afterJoinFailed(Le.endpoint, ne.asError().debugResult, Ue())), ne.isError() && !Xe && ("reroute" === Ce || !le.aborted && (Be || null !== ke.blockedAt))) {
-             if (Ge || (Ae ??= performance.now(), Ke.l.Dx("gameServerRouteSwitched")), le.aborted) return PP(Ae), NP();
+           if (!xk.isError() || Bk || ck.aborted || sk || null !== zk.blockedAt || zk.failureChecked || (mk = await Nk.g.afterJoinFailed(Ek.endpoint, xk.asError().debugResult, Jk())), xk.isError() && !Bk && ("reroute" === mk || !ck.aborted && (Pk || null !== zk.blockedAt))) {
+             if (sk || (Xk ??= performance.now(), Kk.l.EA("gameServerRouteSwitched")), ck.aborted) return jR(Xk), rR();
```

#### 84. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L590` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L590) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L590)

```diff
-             ne = await de(le), Ce = null, !ne.isError() || le.aborted || Ge && !Ze() || (Ce = await we.e.afterJoinFailed(Le.endpoint, ne.asError().debugResult, Ue()))
+             xk = await Ik(ck), mk = null, !xk.isError() || ck.aborted || sk && !qk() || (mk = await Nk.g.afterJoinFailed(Ek.endpoint, xk.asError().debugResult, Jk()))
```

#### 85. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L592-L593` → after: `L592-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L592-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L592-L593) · [Before (L592-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L592-L593)

```diff
-           if (ne.isError() && "retry" === Ce && !le.aborted && we.e.takeAutoRetry()) {
-             if (!await we.e.waitToRetry(le)) return NP();
+           if (xk.isError() && "retry" === mk && !ck.aborted && Nk.g.takeAutoRetry()) {
+             if (!await Nk.g.waitToRetry(ck)) return rR();
```

#### 86. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L597` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L597) · [Before (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L597)

```diff
-             if (ee.isError()) return we.e.afterAutoRetryFailed(null), ne.asError().forward();
+             if (kk.isError()) return Nk.g.afterAutoRetryFailed(null), xk.asError().forward();
```

#### 87. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L600` → after: `L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L600) · [Before (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L600)

```diff
-               await we.e.afterJoinFailed(Le.endpoint, ee, null), we.e.afterAutoRetryFailed(ee)
+               await Nk.g.afterJoinFailed(Ek.endpoint, kk, null), Nk.g.afterAutoRetryFailed(kk)
```

#### 88. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L603` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L603) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L603)

```diff
-               we.e.afterAutoRetryJoined(null !== (fe = Ue()) && void 0 !== fe ? fe : 0)
+               Nk.g.afterAutoRetryJoined(null !== (hk = Jk()) && void 0 !== hk ? hk : 0)
```

#### 89. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L606` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L606) · [Before (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L606)

```diff
-           return ne.isError() ? (!0 === ne.asError().debugResult.fN && le.aborted && PP(Ae), ne.asError().forward()) : (we.e.afterJoined(Le.endpoint), Ke.l.Dx("joinedGame", {
+           return xk.isError() ? (!0 === xk.asError().debugResult.ij && ck.aborted && jR(Xk), xk.asError().forward()) : (Nk.g.afterJoined(Ek.endpoint), Kk.l.EA("joinedGame", {
```

#### 90. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L609` → after: `L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L609) · [Before (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L609)

```diff
-           }), (0, ve.fb)(), (0, Te.e)(), Me.e.value({
+           }), (0, Zk.db)(), (0, fk.f)(), rk.b.value({
```

#### 91. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L620-L621` → after: `L620-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L620-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L620-L621) · [Before (L620-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L620-L621)

```diff
-           serverWait: new re.e(Ye, (ee => {
-             Ke.l.Dx("waitingForServer", ee)
+           serverWait: new uk.c(wk, (kk => {
+             Kk.l.EA("waitingForServer", kk)
```

#### 92. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L631` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L631) · [Before (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L631)

```diff
-           review: (0, pe.i)(),
+           review: (0, tk.n)(),
```

#### 93. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L648` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L648) · [Before (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L648)

```diff
-         return console.error("The wasm client did not load:", xe), (0, pe.r)({
+         return console.error("The wasm client did not load:", Ak), (0, tk.s)({
```

#### 94. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L650` → after: `L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L650) · [Before (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L650)

```diff
-         }), Me.e.errorWithCode(String(xe), qe.m.CONNECT_TO_GAME_SERVER, {
+         }), rk.b.errorWithCode(String(Ak), Yk.k.CONNECT_TO_GAME_SERVER, {
```

#### 95. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L653` → after: `L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L653) · [Before (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L653)

```diff
-           fN: Pe.aborted
+           ij: Rk.aborted
```

#### 96. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L668` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L668) · [Before (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L668)

```diff
-   9597: (ee, Pe, Ne) => {
+   9554: (kk, Rk, jk) => {
```

#### 97. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L670-L671` → after: `L670-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L670-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L670-L671) · [Before (L670-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L670-L671)

```diff
-       c: () => Qe,
-       e: () => Le
+       d: () => Uk,
+       g: () => Ek
```

#### 98. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L673-L679` → after: `L673-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L673-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L673-L679) · [Before (L673-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L673-L679)

```diff
-     var Me = Ne(9608),
-       qe = Ne(37),
-       ye = Ne(846),
-       Ye = Ne(1565),
-       te = Ne(2527),
-       le = Ne(9605),
-       se = Ne(2459);
+     var rk = jk(9565),
+       Yk = jk(39),
+       Qk = jk(835),
+       wk = jk(1556),
+       Tk = jk(2503),
+       ck = jk(9562),
+       yk = jk(2445);
```

#### 99. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L695` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L695) · [Before (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L695)

```diff
-         return (0, Me.k)(ee) && this.holdsAlias() ? (0, Me.f)(ee) : ee
+         return (0, rk.r)(kk) && this.holdsAlias() ? (0, rk.g)(kk) : kk
```

#### 100. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L701` → after: `L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L701) · [Before (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L701)

```diff
-         return (0, Me.i)(qe) ? await this.afterAliasJoinFailed(qe, Pe, Ne) : void 0 !== Pe.gameServerUnreachable && this.checksJoinsTo(qe) && this.settle(await this.check(qe)) ? "reroute" : null
+         return (0, rk.n)(Yk) ? await this.afterAliasJoinFailed(Yk, Rk, jk) : void 0 !== Rk.gameServerUnreachable && this.checksJoinsTo(Yk) && this.settle(await this.check(Yk)) ? "reroute" : null
```

#### 101. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L720` → after: `L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L720) · [Before (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L720)

```diff
-         this.deps.enabled && this.deps.Tx("game_server_route", "cf_retry_joined", ee)
+         this.deps.enabled && this.deps.lA("game_server_route", "cf_retry_joined", kk)
```

#### 102. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L724` → after: `L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L724) · [Before (L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L724)

```diff
-         if (null === ee) return void this.deps.Tx("game_server_route", "cf_retry_failed:matchmake", 0);
+         if (null === kk) return void this.deps.lA("game_server_route", "cf_retry_failed:matchmake", 0);
```

#### 103. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L728` → after: `L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L728) · [Before (L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L728)

```diff
-         void 0 === Pe ? this.deps.Tx("game_server_route", "cf_retry_failed:other", 0) : "refused" === Pe.at ? this.deps.Tx("game_server_route", "cf_retry_failed:refused", Pe.code) : this.deps.Tx("game_server_route", `cf_retry_failed:${Pe.at}`, Pe.code)
+         void 0 === Rk ? this.deps.lA("game_server_route", "cf_retry_failed:other", 0) : "refused" === Rk.at ? this.deps.lA("game_server_route", "cf_retry_failed:refused", Rk.code) : this.deps.lA("game_server_route", `cf_retry_failed:${Rk.at}`, Rk.code)
```

#### 104. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L732-L733` → after: `L732-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L732-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L732-L733) · [Before (L732-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L732-L733)

```diff
-         const Pe = (0, Me.i)(new URL(ee).hostname);
-         this.deps.Tx("game_server_route", Pe ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
+         const Rk = (0, rk.n)(new URL(kk).hostname);
+         this.deps.lA("game_server_route", Rk ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
```

#### 105. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L743` → after: `L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L743) · [Before (L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L743)

```diff
-         this.deps.enabled && this.deps.Tx("game_server_route", "cf_join_left", ee)
+         this.deps.enabled && this.deps.lA("game_server_route", "cf_join_left", kk)
```

#### 106. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L749-L752` → after: `L749-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L749-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L749-L752) · [Before (L749-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L749-L752)

```diff
-           Ne = (0, Me.i)(Pe);
-         if (Ne) this.deps.Tx("game_server_route", "cf_join", 0);
-         else if (!(0, Me.k)(Pe) || this.deps.random() >= .01) return;
-         const qe = Ne ? (0, Me.g)(Pe) : Pe;
+           jk = (0, rk.n)(Rk);
+         if (jk) this.deps.lA("game_server_route", "cf_join", 0);
+         else if (!(0, rk.r)(Rk) || this.deps.random() >= .01) return;
+         const Yk = jk ? (0, rk.j)(Rk) : Rk;
```

#### 107. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L754` → after: `L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L754) · [Before (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L754)

```diff
-           await this.reportRtt(qe, "direct", "direct_failed"), await this.reportRtt((0, Me.f)(qe), "cf", "cf_failed")
+           await this.reportRtt(Yk, "direct", "direct_failed"), await this.reportRtt((0, rk.g)(Yk), "cf", "cf_failed")
```

#### 108. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L763` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L763) · [Before (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L763)

```diff
-         return void 0 === ye ? null : "refused" === ye.at ? (this.deps.Tx("game_server_route", "cf_join_refused", ye.code), null) : (this.deps.Tx("game_server_route", `cf_join_failed:${ye.at}`, ye.code), null !== Ne && this.deps.Tx("game_server_route", "cf_failed_since_route", Ne … [truncated]
+         return void 0 === Qk ? null : "refused" === Qk.at ? (this.deps.lA("game_server_route", "cf_join_refused", Qk.code), null) : (this.deps.lA("game_server_route", `cf_join_failed:${Qk.at}`, Qk.code), null !== jk && this.deps.lA("game_server_route", "cf_failed_since_route", jk … [truncated]
```

#### 109. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L769` → after: `L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L769) · [Before (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L769)

```diff
-         return (0, Me.k)(ee) && "direct" !== this.heldRoute()
+         return (0, rk.r)(kk) && "direct" !== this.heldRoute()
```

#### 110. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L776` → after: `L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/171.js#L776) · [Before (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/171.js#L776)

```diff
-         return this.deps.Tx("game_server_route", Pe, Ne), "blocked" === Pe && (this.store({
+         return this.deps.lA("game_server_route", Rk, jk), "blocked" === Rk && (this.store({
```
