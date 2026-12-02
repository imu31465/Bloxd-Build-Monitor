# Changed — Bundle Modifications Report (Part 005 / 134)

- **Updated at**: `2026-12-02T20:23 JST`
- **Part**: `5 / 134` (**401** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 004](part-004.md) · [Part 006 →](part-006.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/105.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/105.js` (933 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff)

#### 435. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8771` → after: `L8865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8865) · [Before (L8771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8771)

```diff
-   for (const qF of (0, Jj.e)(jF, /([A-Za-z_$][\w$]*)\s*\(/g, Jj.i)) {
+   for (const cV of (0, eX.f)(XV, /([A-Za-z_$][\w$]*)\s*\(/g, eX.n)) {
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8780-L8781` → after: `L8874-L8875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8874-L8875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8874-L8875) · [Before (L8780-L8781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8780-L8781)

```diff
-       const pF = 1 / Math.log2(2 + (null !== (CF = this.wordCounts.get(jF)) && void 0 !== CF ? CF : 0));
-       qF.nameWords.has(jF) ? FF += 3 * pF : qF.textWords.has(jF) && (FF += pF)
+       const PV = 1 / Math.log2(2 + (null !== (ZV = this.wordCounts.get(XV)) && void 0 !== ZV ? ZV : 0));
+       cV.nameWords.has(XV) ? VV += 3 * PV : cV.textWords.has(XV) && (VV += PV)
```

#### 437. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8797` → after: `L8891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8891) · [Before (L8797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8797)

```diff
-   return null !== (jF = null !== (pF = this.byName.get(HF)) && void 0 !== pF ? pF : this.sections.find((FF => FF.name.toLowerCase() === oF))) && void 0 !== jF ? jF : null
+   return null !== (XV = null !== (PV = this.byName.get(tV)) && void 0 !== PV ? PV : this.sections.find((VV => VV.name.toLowerCase() === pV))) && void 0 !== XV ? XV : null
```

#### 438. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8834` → after: `L8928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8928) · [Before (L8834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8834)

```diff
-         HF = new RegExp(`(^|[^\\w$.])${pF}\\s*\\(`),
+         tV = new RegExp(`(^|[^\\w$.])${PV}\\s*\\(`),
```

#### 439. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8860` → after: `L8954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8954) · [Before (L8860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8860)

```diff
-         when: `in ${pF[1]}`,
+         when: `in ${PV[1]}`,
```

#### 440. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8867` → after: `L8961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8961) · [Before (L8867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8867)

```diff
-     tF = vF && jF ? ` ${vF}` : "",
+     SV = fV && XV ? ` ${fV}` : "",
```

#### 441. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8871-L8872` → after: `L8965-L8966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8965-L8966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8965-L8966) · [Before (L8871-L8872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8871-L8872)

```diff
-     const FF = /^Invalid argument #(\d+)(?:\s*\(([^)]*)\))?:?\s*(.*)$/.exec(null !== (zF = null === (CF = oF[0]) || void 0 === CF ? void 0 : CF.trim()) && void 0 !== zF ? zF : ""),
-       jF = null === (qF = /^Expected(?: type)?:?\s*(.*)$/.exec(null !== (gF = null === (iF = oF[1]) || void 0 === iF ? void 0 : iF.trim()) && void 0 !== gF ? gF : "")) || void 0 === qF ? void 0 : qF[1],
+     const VV = /^Invalid argument #(\d+)(?:\s*\(([^)]*)\))?:?\s*(.*)$/.exec(null !== (jV = null === (ZV = pV[0]) || void 0 === ZV ? void 0 : ZV.trim()) && void 0 !== jV ? jV : ""),
+       XV = null === (cV = /^Expected(?: type)?:?\s*(.*)$/.exec(null !== (bV = null === (kV = pV[1]) || void 0 === kV ? void 0 : kV.trim()) && void 0 !== bV ? bV : "")) || void 0 === cV ? void 0 : cV[1],
```

#### 442. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8875` → after: `L8969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8969) · [Before (L8875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8875)

```diff
-         return /^(a|an|the)\s/i.test(jF) || !/^[a-z]/i.test(jF) ? jF : `${/^[aeiou]/i.test(jF)?"an":"a"} ${jF}`
+         return /^(a|an|the)\s/i.test(XV) || !/^[a-z]/i.test(XV) ? XV : `${/^[aeiou]/i.test(XV)?"an":"a"} ${XV}`
```

#### 443. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8877` → after: `L8971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8971) · [Before (L8877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8877)

```diff
-     return pF && null !== FF && void 0 !== FF && FF[3] ? `api.${KF[1]} needs ${pF}, but it got ${FF[3]}${tF}.` : FF ? `api.${KF[1]} couldn't use its ${lF=Number(FF[1]),1===lF?"first":2===lF?"second":3===lF?"third":4===lF?"fourth":`#${lF}`} argument${tF}.${pF?` It needs ${pF}.`:"" … [truncated]
+     return PV && null !== VV && void 0 !== VV && VV[3] ? `api.${gV[1]} needs ${PV}, but it got ${VV[3]}${SV}.` : VV ? `api.${gV[1]} couldn't use its ${LV=Number(VV[1]),1===LV?"first":2===LV?"second":3===LV?"third":4===LV?"fourth":`#${LV}`} argument${SV}.${PV?` It needs ${PV}.`:"" … [truncated]
```

#### 444. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8881` → after: `L8975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8975) · [Before (L8881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8881)

```diff
-   if (sF) return sF[1] ? `${sF[1]} isn't a function${tF}. Check its name is spelt exactly right.` : `Your code called something that isn't a function${tF}. Check each name it calls is spelt exactly right.`;
+   if (TV) return TV[1] ? `${TV[1]} isn't a function${SV}. Check its name is spelt exactly right.` : `Your code called something that isn't a function${SV}. Check each name it calls is spelt exactly right.`;
```

#### 445. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8883` → after: `L8977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8977) · [Before (L8883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8883)

```diff
-   if (ZF) return `${ZF[1]} isn't defined${tF}. Check the spelling, or create it before using it.`;
+   if (wV) return `${wV[1]} isn't defined${SV}. Check the spelling, or create it before using it.`;
```

#### 446. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8887-L8888` → after: `L8981-L8982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8981-L8982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8981-L8982) · [Before (L8887-L8888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8887-L8888)

```diff
-     const FF = null !== (JF = yF[1]) && void 0 !== JF ? JF : yF[3];
-     return `Your code tried to read${FF?` .${FF}`:" something"} from ${yF[2]}${tF}: a value it expected wasn't there.`
+     const VV = null !== (eV = nV[1]) && void 0 !== eV ? eV : nV[3];
+     return `Your code tried to read${VV?` .${VV}`:" something"} from ${nV[2]}${SV}: a value it expected wasn't there.`
```

#### 447. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8890` → after: `L8984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8984) · [Before (L8890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8890)

```diff
-   return `Your code hit an error${tF}: ${WF.replace(/^\w*Error:\s*/,"")}`
+   return `Your code hit an error${SV}: ${IV.replace(/^\w*Error:\s*/,"")}`
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8976` → after: `L9070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9070) · [Before (L8976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8976)

```diff
-   return FF.replaceAll(`"${jF}"`, `"${pF}"`).replaceAll(`'${jF}'`, `'${pF}'`)
+   return VV.replaceAll(`"${XV}"`, `"${PV}"`).replaceAll(`'${XV}'`, `'${PV}'`)
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8980` → after: `L9074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9074) · [Before (L8980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8980)

```diff
-   const pF = FF => mF().isIdentifier(FF) ? FF.text === jF : FF.elements.some((FF => !mF().isOmittedExpression(FF) && pF(FF.name))),
+   const PV = VV => KV().isIdentifier(VV) ? VV.text === XV : VV.elements.some((VV => !KV().isOmittedExpression(VV) && PV(VV.name))),
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8993` → after: `L9087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9087) · [Before (L8993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8993)

```diff
-       return (null === FF || void 0 === FF || null === (pF = FF.name) || void 0 === pF ? void 0 : pF.text) === jF || void 0 !== HF && (mF().isNamespaceImport(HF) ? HF.name.text === jF : HF.elements.some((FF => FF.name.text === jF)))
+       return (null === VV || void 0 === VV || null === (PV = VV.name) || void 0 === PV ? void 0 : PV.text) === XV || void 0 !== tV && (KV().isNamespaceImport(tV) ? tV.name.text === XV : tV.elements.some((VV => VV.name.text === XV)))
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9007` → after: `L9101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9101) · [Before (L9007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9007)

```diff
-             text: `${pF}${jF}${pF}`
+             text: `${PV}${XV}${PV}`
```

#### 452. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9019` → after: `L9113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9113) · [Before (L9019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9019)

```diff
-                 edit: vF(oF, mF().isShorthandPropertyAssignment(FF) ? `${HF}: ${pF}` : HF),
+                 edit: fV(pV, KV().isShorthandPropertyAssignment(VV) ? `${tV}: ${PV}` : tV),
```

#### 453. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9021` → after: `L9115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9115) · [Before (L9021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9021)

```diff
-                 Wq: tF
+                 Pc: SV
```

#### 454. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9034` → after: `L9128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9128) · [Before (L9034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9034)

```diff
-         return np(FF, WF.flatMap((FF => FF.depth !== jF || FF.Wq ? [] : [FF.edit])))
+         return qP(VV, IV.flatMap((VV => VV.depth !== XV || VV.Pc ? [] : [VV.edit])))
```

#### 455. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9059` → after: `L9153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9153) · [Before (L9059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9059)

```diff
-           jF && mF().isIdentifier(jF) ? (mF().isVariableDeclaration(FF) && KH(FF.initializer, HF) ? oF : vF).add(jF.text) : mF().isIdentifier(FF) && zH(FF) && vF.add(FF.text), mF().forEachChild(FF, WF)
+           XV && KV().isIdentifier(XV) ? (KV().isVariableDeclaration(VV) && Zt(VV.initializer, tV) ? pV : fV).add(XV.text) : KV().isIdentifier(VV) && ct(VV) && fV.add(VV.text), KV().forEachChild(VV, IV)
```

#### 456. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9068` → after: `L9162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9162) · [Before (L9068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9068)

```diff
-           text: `{ customAttributes: ${jF.getText(HF)} }`
+           text: `{ customAttributes: ${XV.getText(tV)} }`
```

#### 457. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9091` → after: `L9185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9185) · [Before (L9091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9091)

```diff
-               text: mF().isShorthandPropertyAssignment(zF) ? `${jF}: ${pF}` : pF
+               text: KV().isShorthandPropertyAssignment(jV) ? `${XV}: ${PV}` : PV
```

#### 458. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9101-L9102` → after: `L9195-L9196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9195-L9196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9195-L9196) · [Before (L9101-L9102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9101-L9102)

```diff
-       const jF = `(["'])${function(FF){return FF.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}(pF)}\\1`;
-       return ("comparedBlock" === oF ? [`\\b\\w*[Bb]lock\\w*\\s*[!=]==?\\s*${jF}`, `${jF}\\s*[!=]==?\\s*\\w*[Bb]lock\\w*\\b`] : [`[!=]==?\\s*${jF}`, `${jF}\\s*[!=]==?`, `\\bcase\\s+${jF}\\s*:`, `\\.includes\\(\\s*${jF}\\s*\\)`]).reduce(((FF, jF) => FF.replace(new RegExp(jF, "g"), … [truncated]
+       const XV = `(["'])${function(VV){return VV.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}(PV)}\\1`;
+       return ("comparedBlock" === pV ? [`\\b\\w*[Bb]lock\\w*\\s*[!=]==?\\s*${XV}`, `${XV}\\s*[!=]==?\\s*\\w*[Bb]lock\\w*\\b`] : [`[!=]==?\\s*${XV}`, `${XV}\\s*[!=]==?`, `\\bcase\\s+${XV}\\s*:`, `\\.includes\\(\\s*${XV}\\s*\\)`]).reduce(((VV, XV) => VV.replace(new RegExp(XV, "g"), … [truncated]
```

#### 459. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9112` → after: `L9206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9206) · [Before (L9112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9112)

```diff
-   return "export" === FF.kind ? 'The "global." lines are gone: World Code finds your callbacks by their names.' : "customAttributes" === FF.kind ? `The enchantment given to ${FF.method} is now in { customAttributes: ... }.` : "null" === FF.kind ? `The null given to ${FF.method} i … [truncated]
+   return "export" === VV.kind ? 'The "global." lines are gone: World Code finds your callbacks by their names.' : "customAttributes" === VV.kind ? `The enchantment given to ${VV.method} is now in { customAttributes: ... }.` : "null" === VV.kind ? `The null given to ${VV.method} i … [truncated]
```

#### 460. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9114` → after: `L9208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9208) · [Before (L9114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9114)

```diff
- var sK = pF(54862);
+ var eg = PV(55255);
```

#### 461. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9174` → after: `L9268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9268) · [Before (L9174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9174)

```diff
-       return oF ? `${HF} didn't accept your key: it may be wrong or deleted.` : `${HF} didn't accept your key: it may be wrong or deleted. Check it on ${HF}'s website.`;
+       return pV ? `${tV} didn't accept your key: it may be wrong or deleted.` : `${tV} didn't accept your key: it may be wrong or deleted. Check it on ${tV}'s website.`;
```

#### 462. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9176` → after: `L9270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9270) · [Before (L9176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9176)

```diff
-       return oF ? `${HF} stopped your key for now: it has used all it can.` : `${HF} stopped your key for now: it has used all it can. Check it on ${HF}'s website.`;
+       return pV ? `${tV} stopped your key for now: it has used all it can.` : `${tV} stopped your key for now: it has used all it can. Check it on ${tV}'s website.`;
```

#### 463. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9178` → after: `L9272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9272) · [Before (L9178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9178)

```diff
-       return `Too many requests to ${pF} right now. Wait a minute and try again.`;
+       return `Too many requests to ${PV} right now. Wait a minute and try again.`;
```

#### 464. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9180` → after: `L9274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9274) · [Before (L9180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9180)

```diff
-       return `${HF} can't find ${pF}. Pick another model, or press Check for new models in AI settings.`;
+       return `${tV} can't find ${PV}. Pick another model, or press Check for new models in AI settings.`;
```

#### 465. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9182` → after: `L9276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9276) · [Before (L9182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9182)

```diff
-       return `${pF} took too long to answer.`;
+       return `${PV} took too long to answer.`;
```

#### 466. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9184` → after: `L9278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9278) · [Before (L9184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9184)

```diff
-       return oF ? `Couldn't reach ${HF}. Check the server is running. Your server must allow web pages to use it. In LM Studio turn on CORS; for Ollama see its help.` : `Couldn't reach ${HF}. Check your internet and your key.`;
+       return pV ? `Couldn't reach ${tV}. Check the server is running. Your server must allow web pages to use it. In LM Studio turn on CORS; for Ollama see its help.` : `Couldn't reach ${tV}. Check your internet and your key.`;
```

#### 467. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9186` → after: `L9280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9280) · [Before (L9186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9186)

```diff
-       return `${HF} doesn't work from where you are.`;
+       return `${tV} doesn't work from where you are.`;
```

#### 468. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9190` → after: `L9284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9284) · [Before (L9190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9190)

```diff
-       return `${pF} can't be used right now. Try again in a minute.`
+       return `${PV} can't be used right now. Try again in a minute.`
```

#### 469. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9241` → after: `L9335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9335) · [Before (L9241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9241)

```diff
- var OK = pF(39199);
+ var Fg = PV(39759);
```

#### 470. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9313` → after: `L9407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9407) · [Before (L9313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9313)

```diff
-       return "" === FF ? "no key needed" : FF.length <= 12 ? "\u2022\u2022\u2022\u2022" : "custom" === jF ? `key \u2026${FF.slice(-4)}` : `${(null!==(pF=null===(HF=/^[a-zA-Z]+-/.exec(FF))||void 0===HF?void 0:HF[0])&&void 0!==pF?pF:FF.slice(0,4)).slice(0,6)}\u2026${FF.slice(-4)}`
+       return "" === VV ? "no key needed" : VV.length <= 12 ? "\u2022\u2022\u2022\u2022" : "custom" === XV ? `key \u2026${VV.slice(-4)}` : `${(null!==(PV=null===(tV=/^[a-zA-Z]+-/.exec(VV))||void 0===tV?void 0:tV[0])&&void 0!==PV?PV:VV.slice(0,4)).slice(0,6)}\u2026${VV.slice(-4)}`
```

#### 471. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9335` → after: `L9429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9429) · [Before (L9335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9335)

```diff
-         "aria-label": `Edit ${vF} key`,
+         "aria-label": `Edit ${fV} key`,
```

#### 472. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9340` → after: `L9434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9434) · [Before (L9340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9340)

```diff
-         "aria-label": `Rename ${vF} key`,
+         "aria-label": `Rename ${fV} key`,
```

#### 473. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9361` → after: `L9455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9455) · [Before (L9361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9361)

```diff
-     yF = `${gF}-${null!==(jF=null===CF||void 0===CF?void 0:CF.keyId)&&void 0!==jF?jF:"botxd"}-${null!==(pF=null===CF||void 0===CF?void 0:CF.modelId)&&void 0!==pF?pF:"botxd"}`.replace(/[^\w-]/g, "_"),
+     nV = `${bV}-${null!==(XV=null===ZV||void 0===ZV?void 0:ZV.keyId)&&void 0!==XV?XV:"botxd"}-${null!==(PV=null===ZV||void 0===ZV?void 0:ZV.modelId)&&void 0!==PV?PV:"botxd"}`.replace(/[^\w-]/g, "_"),
```

#### 474. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9365-L9367` → after: `L9459-L9461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9459-L9461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9459-L9461) · [Before (L9365-L9367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9365-L9367)

```diff
-     "data-key-id": null !== (oF = null === CF || void 0 === CF ? void 0 : CF.keyId) && void 0 !== oF ? oF : "botxd",
-     "data-model-id": null !== (tF = null === CF || void 0 === CF ? void 0 : CF.modelId) && void 0 !== tF ? tF : "botxd",
-     title: null !== sF && void 0 !== sF ? sF : void 0,
+     "data-key-id": null !== (pV = null === ZV || void 0 === ZV ? void 0 : ZV.keyId) && void 0 !== pV ? pV : "botxd",
+     "data-model-id": null !== (SV = null === ZV || void 0 === ZV ? void 0 : ZV.modelId) && void 0 !== SV ? SV : "botxd",
+     title: null !== TV && void 0 !== TV ? TV : void 0,
```

#### 475. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9375` → after: `L9469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9469) · [Before (L9375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9375)

```diff
-       "aria-describedby": zF ? yF : void 0,
+       "aria-describedby": jV ? nV : void 0,
```

#### 476. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9402` → after: `L9496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9496) · [Before (L9402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9402)

```diff
-     tV: tF,
+     rG: SV,
```

#### 477. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9425` → after: `L9519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9519) · [Before (L9425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9425)

```diff
-           at: null !== (pF = FF.usedAt) && void 0 !== pF ? pF : 0,
+           at: null !== (PV = VV.usedAt) && void 0 !== PV ? PV : 0,
```

#### 478. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9448` → after: `L9542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9542) · [Before (L9448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9448)

```diff
-     MF = `${jF}-model`,
+     WV = `${XV}-model`,
```

#### 479. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9463` → after: `L9557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9557) · [Before (L9463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9463)

```diff
-       }, null !== (oF = null === HF || void 0 === HF ? void 0 : HF.modelId) && void 0 !== oF ? oF : "botxd")
+       }, null !== (pV = null === tV || void 0 === tV ? void 0 : tV.modelId) && void 0 !== pV ? pV : "botxd")
```

#### 480. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9477` → after: `L9571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9571) · [Before (L9477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9477)

```diff
-         EW(null !== (FF = null === (jF = sF.status) || void 0 === jF ? void 0 : jF.provider) && void 0 !== FF ? FF : "ovh") && nW.Di()
+         hI(null !== (VV = null === (XV = TV.status) || void 0 === XV ? void 0 : XV.provider) && void 0 !== VV ? VV : "ovh") && GI.sk()
```

#### 481. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9482` → after: `L9576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9576) · [Before (L9482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9482)

```diff
-           if (EW(null !== (jF = null === FF || void 0 === FF ? void 0 : FF.provider) && void 0 !== jF ? jF : "ovh") || await TK.ask()) return nW.Di(), !0;
+           if (hI(null !== (XV = null === VV || void 0 === VV ? void 0 : VV.provider) && void 0 !== XV ? XV : "ovh") || await zg.ask()) return GI.sk(), !0;
```

#### 482. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9493-L9494` → after: `L9587-L9588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9587-L9588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9587-L9588) · [Before (L9493-L9494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9493-L9494)

```diff
-         MF = yF ? null !== (jF = FF.models.find((jF => jF.id === FF.usedModelId))) && void 0 !== jF ? jF : DW(FF.models) : void 0,
-         LF = null !== (pF = null === (HF = bF[FF.id]) || void 0 === HF ? void 0 : HF.trim().toLowerCase()) && void 0 !== pF ? pF : "",
+         WV = nV ? null !== (XV = VV.models.find((XV => XV.id === VV.usedModelId))) && void 0 !== XV ? XV : EI(VV.models) : void 0,
+         aV = null !== (PV = null === (tV = CV[VV.id]) || void 0 === tV ? void 0 : tV.trim().toLowerCase()) && void 0 !== PV ? PV : "",
```

#### 483. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9507` → after: `L9601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9601) · [Before (L9507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9507)

```diff
-             keyName: null !== (iF = FF.name) && void 0 !== iF ? iF : "",
+             keyName: null !== (kV = VV.name) && void 0 !== kV ? kV : "",
```

#### 484. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9523` → after: `L9617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9617) · [Before (L9523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9523)

```diff
-             "aria-label": `Check ${ZF} for new models`,
+             "aria-label": `Check ${wV} for new models`,
```

#### 485. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9531` → after: `L9625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9625) · [Before (L9531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9531)

```diff
-             "aria-label": `Remove ${ZF} key`,
+             "aria-label": `Remove ${wV} key`,
```

#### 486. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9539` → after: `L9633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9633) · [Before (L9539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9539)

```diff
-             "aria-label": `Remove ${ZF} key?`,
+             "aria-label": `Remove ${wV} key?`,
```

#### 487. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9545` → after: `L9639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9639) · [Before (L9545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9545)

```diff
-               "aria-label": `Yes, remove ${ZF} key`,
+               "aria-label": `Yes, remove ${wV} key`,
```

#### 488. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9552` → after: `L9646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9646) · [Before (L9552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9552)

```diff
-               "aria-label": `No, keep ${ZF} key`,
+               "aria-label": `No, keep ${wV} key`,
```

#### 489. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9566-L9568` → after: `L9660-L9662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9660-L9662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9660-L9662) · [Before (L9566-L9568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9566-L9568)

```diff
-           "aria-label": `Find a model from ${ZF}`,
-           placeholder: `Find a model (${FF.models.length})`,
-           value: null !== (sF = bF[FF.id]) && void 0 !== sF ? sF : "",
+           "aria-label": `Find a model from ${wV}`,
+           placeholder: `Find a model (${VV.models.length})`,
+           value: null !== (TV = CV[VV.id]) && void 0 !== TV ? TV : "",
```

#### 490. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9584` → after: `L9678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9678) · [Before (L9584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9584)

```diff
-           "aria-label": `Show all ${ZF} models`,
+           "aria-label": `Show all ${wV} models`,
```

#### 491. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9598` → after: `L9692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9692) · [Before (L9598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9598)

```diff
- const TK = new OK.d((function() {
+ const zg = new Fg.b((function() {
```

#### 492. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9608` → after: `L9702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9702) · [Before (L9608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9608)

```diff
-     } = await pF.e(142).then((() => pF(7850)));
+     } = await PV.e(142).then((() => PV(8021)));
```

#### 493. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9612-L9614` → after: `L9706-L9708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9706-L9708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9706-L9708) · [Before (L9612-L9614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9612-L9614)

```diff
- var LK = pF(1314),
-   xK = pF(39211),
-   fK = pF(39182);
+ var ug = PV(1338),
+   vg = PV(39765),
+   Dg = PV(39745);
```

#### 494. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9637` → after: `L9731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9731) · [Before (L9637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9637)

```diff
-         children: jF ? oF : vF
+         children: XV ? pV : fV
```

#### 495. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9650` → after: `L9744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9744) · [Before (L9650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9650)

```diff
-   } = (0, LK.C)(), {
+   } = (0, ug.F)(), {
```

#### 496. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9656-L9657` → after: `L9750-L9751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9750-L9751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9750-L9751) · [Before (L9656-L9657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9656-L9657)

```diff
-   } = (0, Rv.f)(fK.f), [zF] = (0, sF.q)(sF.k);
-   return pF || vF || KF || sF.k.canChange ? (0, WF.jsxs)("div", {
+   } = (0, Cf.f)(Dg.e), [jV] = (0, TV.n)(TV.f);
+   return PV || fV || gV || TV.f.canChange ? (0, IV.jsxs)("div", {
```

#### 497. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9678` → after: `L9772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9772) · [Before (L9678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9678)

```diff
-       onChange: xK.g,
+       onChange: vg.f,
```

#### 498. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9682` → after: `L9776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9776) · [Before (L9682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9682)

```diff
-     }), sF.k.canChange && (0, WF.jsx)(aK, {
+     }), TV.f.canChange && (0, IV.jsx)(Bg, {
```

#### 499. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9684` → after: `L9778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9778) · [Before (L9684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9684)

```diff
-       onChange: xK.e,
+       onChange: vg.c,
```

#### 500. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9764` → after: `L9858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9858) · [Before (L9764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9764)

```diff
-           children: [1 === tF.length ? "Forget your key" : `Forget all ${tF.length} keys`, " in this browser?", (0, WF.jsx)("button", {
+           children: [1 === SV.length ? "Forget your key" : `Forget all ${SV.length} keys`, " in this browser?", (0, IV.jsx)("button", {
```

#### 501. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9828` → after: `L9922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9922) · [Before (L9828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9828)

```diff
-                 text: `${jF} listed no models, so your models stay as they were.`
+                 text: `${XV} listed no models, so your models stay as they were.`
```

#### 502. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9834` → after: `L9928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9928) · [Before (L9834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9834)

```diff
-                 text: `${jF}'s models are up to date.`
+                 text: `${XV}'s models are up to date.`
```

#### 503. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9848` → after: `L9942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR9942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L9942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L9942) · [Before (L9848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9848)

```diff
-         tV: FF => {
+         rG: VV => {
```

#### 504. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9908` → after: `L10002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10002) · [Before (L9908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9908)

```diff
-         null === (pF = null !== HF && void 0 !== HF ? HF : tF.current) || void 0 === pF || pF.scrollIntoView({
+         null === (PV = null !== tV && void 0 !== tV ? tV : SV.current) || void 0 === PV || PV.scrollIntoView({
```

#### 505. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9928` → after: `L10022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10022) · [Before (L9928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9928)

```diff
-         children: KF ? `An API key works like a password for ${KF.shortName}'s AI (it isn't your ${KF.shortName} login password). Keep it secret.` : "An API key works like a password for an AI company's AI (it isn't your login password). Keep it secret."
+         children: gV ? `An API key works like a password for ${gV.shortName}'s AI (it isn't your ${gV.shortName} login password). Keep it secret.` : "An API key works like a password for an AI company's AI (it isn't your login password). Keep it secret."
```

#### 506. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9930` → after: `L10024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10024) · [Before (L9930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9930)

```diff
-         children: ["You make it on ", KF ? `${KF.shortName}'s website` : (0, WF.jsx)(AK, {}), ", and see how much you've used or delete it there."]
+         children: ["You make it on ", gV ? `${gV.shortName}'s website` : (0, IV.jsx)(Jg, {}), ", and see how much you've used or delete it there."]
```

#### 507. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9932` → after: `L10026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10026) · [Before (L9932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9932)

```diff
-         children: ["Your key stays in this browser and only goes to ", null !== (jF = null === KF || void 0 === KF ? void 0 : KF.shortName) && void 0 !== jF ? jF : "that company", ", never to Bloxd."]
+         children: ["Your key stays in this browser and only goes to ", null !== (XV = null === gV || void 0 === gV ? void 0 : gV.shortName) && void 0 !== XV ? XV : "that company", ", never to Bloxd."]
```

#### 508. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9991` → after: `L10085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10085) · [Before (L9991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9991)

```diff
-   } = IW(), [gF, iF] = (0, HF.useState)(null !== (jF = null === KF || void 0 === KF ? void 0 : KF.provider) && void 0 !== jF ? jF : null), [lF, sF] = (0, HF.useState)(!!KF), [ZF, yF] = (0, HF.useState)(""), JF = null !== (pF = null === KF || void 0 === KF ? void 0 : KF.key) && vo … [truncated]
+   } = iI(), [bV, kV] = (0, tV.useState)(null !== (XV = null === gV || void 0 === gV ? void 0 : gV.provider) && void 0 !== XV ? XV : null), [LV, TV] = (0, tV.useState)(!!gV), [wV, nV] = (0, tV.useState)(""), eV = null !== (PV = null === gV || void 0 === gV ? void 0 : gV.key) && vo … [truncated]
```

#### 509. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9993` → after: `L10087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10087) · [Before (L9993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9993)

```diff
-     return FF === (null === KF || void 0 === KF ? void 0 : KF.provider) && ("custom" !== FF || (null !== (jF = cv(hF)) && void 0 !== jF ? jF : "") === (null !== (pF = KF.baseUrl) && void 0 !== pF ? pF : ""))
+     return VV === (null === gV || void 0 === gV ? void 0 : gV.provider) && ("custom" !== VV || (null !== (XV = Hf(UV)) && void 0 !== XV ? XV : "") === (null !== (PV = gV.baseUrl) && void 0 !== PV ? PV : ""))
```

#### 510. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L9996-L9997` → after: `L10090-L10091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10090-L10091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10090-L10091) · [Before (L9996-L9997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L9996-L9997)

```diff
-     return "" === jF && "" !== JF && OF(FF) ? JF : jF
-   }, [QF, mF] = (0, HF.useState)(""), [IF, MF] = (0, HF.useState)(null !== (vF = null === KF || void 0 === KF ? void 0 : KF.name) && void 0 !== vF ? vF : ""), [TF, LF] = (0, HF.useState)(!1), [xF, fF] = (0, HF.useState)(null), [aF, VF] = (0, HF.useState)(""), [EF, dF] = (0, HF.us … [truncated]
+     return "" === XV && "" !== eV && lV(VV) ? eV : XV
+   }, [FV, KV] = (0, tV.useState)(""), [rV, WV] = (0, tV.useState)(null !== (fV = null === gV || void 0 === gV ? void 0 : gV.name) && void 0 !== fV ? fV : ""), [dV, aV] = (0, tV.useState)(!1), [iV, zV] = (0, tV.useState)(null), [uV, vV] = (0, tV.useState)(""), [DV, BV] = (0, tV.us … [truncated]
```

#### 511. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10028` → after: `L10122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10122) · [Before (L10028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10028)

```diff
-           baseUrl: "custom" === gF && null !== (FF = cv(hF)) && void 0 !== FF ? FF : void 0,
+           baseUrl: "custom" === bV && null !== (VV = Hf(UV)) && void 0 !== VV ? VV : void 0,
```

#### 512. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10035` → after: `L10129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10129) · [Before (L10035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10035)

```diff
-         const pF = null !== gF && void 0 !== gF ? gF : wv(jF),
+         const PV = null !== bV && void 0 !== bV ? bV : xf(XV),
```

#### 513. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10050-L10051` → after: `L10144-L10145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10144-L10145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10144-L10145) · [Before (L10050-L10051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10050-L10051)

```diff
-             baseUrl: null !== oF && void 0 !== oF ? oF : void 0,
-             modelName: TF ? QF : void 0
+             baseUrl: null !== pV && void 0 !== pV ? pV : void 0,
+             modelName: dV ? FV : void 0
```

#### 514. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10057` → after: `L10151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10151) · [Before (L10057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10057)

```diff
-           VF(null !== (WF = null === (tF = null !== zF && void 0 !== zF ? zF : DW(FF)) || void 0 === tF ? void 0 : tF.id) && void 0 !== WF ? WF : "")
+           vV(null !== (IV = null === (SV = null !== jV && void 0 !== jV ? jV : EI(VV)) || void 0 === SV ? void 0 : SV.id) && void 0 !== IV ? IV : "")
```

#### 515. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10063-L10064` → after: `L10157-L10158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10157-L10158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10157-L10158) · [Before (L10063-L10064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10063-L10064)

```diff
-           const WF = "badKey" !== oF || lF ? "" : ` If it isn't from ${Uv[pF].shortName}, pick the company it's from.`;
-           BF(`${Pv(oF,pF)}${WF}`)
+           const IV = "badKey" !== pV || LV ? "" : ` If it isn't from ${Rf[PV].shortName}, pick the company it's from.`;
+           oV(`${PI(pV,PV)}${IV}`)
```

#### 516. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10074` → after: `L10168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10168) · [Before (L10074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10074)

```diff
-         value: null !== gF && void 0 !== gF ? gF : "",
+         value: null !== bV && void 0 !== bV ? bV : "",
```

#### 517. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10102` → after: `L10196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10196) · [Before (L10102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10102)

```diff
-       }), (!KF || hF !== (null !== (tF = KF.baseUrl) && void 0 !== tF ? tF : "")) && (0, WF.jsx)(eK, {})]
+       }), (!gV || UV !== (null !== (SV = gV.baseUrl) && void 0 !== SV ? SV : "")) && (0, IV.jsx)(Rg, {})]
```

#### 518. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10174` → after: `L10268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10268) · [Before (L10174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10174)

```diff
-           keyId: null !== gF && void 0 !== gF ? gF : "",
+           keyId: null !== bV && void 0 !== bV ? bV : "",
```

#### 519. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10198` → after: `L10292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10292) · [Before (L10198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10198)

```diff
-         placeholder: gF && "custom" !== gF ? `Like My ${Uv[gF].shortName}` : "Like Home server",
+         placeholder: bV && "custom" !== bV ? `Like My ${Rf[bV].shortName}` : "Like Home server",
```

#### 520. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10224` → after: `L10318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10318) · [Before (L10224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10224)

```diff
-         children: EF ? eF ? "Testing the connection\u2026" : "Testing your key\u2026" : uF ? `Save and use ${uF.name}` : eF ? "Test connection" : "Test key"
+         children: DV ? GV ? "Testing the connection\u2026" : "Testing your key\u2026" : AV ? `Save and use ${AV.name}` : GV ? "Test connection" : "Test key"
```

#### 521. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10229-L10230` → after: `L10323-L10324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10323-L10324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10323-L10324) · [Before (L10229-L10230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10229-L10230)

```diff
- var wK = pF(39233),
-   cK = pF(39224);
+ var yg = PV(39791),
+   xg = PV(39783);
```

#### 522. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10241-L10242` → after: `L10335-L10336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10335-L10336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10335-L10336) · [Before (L10241-L10242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10241-L10242)

```diff
-   } = (0, LK.C)();
-   return (0, WF.jsx)(cK.l, {
+   } = (0, ug.F)();
+   return (0, IV.jsx)(xg.h, {
```

#### 523. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10245` → after: `L10339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10339) · [Before (L10245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10245)

```diff
-     text: vF(`codeEditorAiTutorial:${jF}`),
+     text: fV(`codeEditorAiTutorial:${XV}`),
```

#### 524. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10293` → after: `L10387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10387) · [Before (L10293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10293)

```diff
-   return FF.model.name.toLowerCase().startsWith(jF.toLowerCase()) ? FF.model.name : `${jF} \xb7 ${FF.model.name}`
+   return VV.model.name.toLowerCase().startsWith(XV.toLowerCase()) ? VV.model.name : `${XV} \xb7 ${VV.model.name}`
```

#### 525. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10343` → after: `L10437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10437) · [Before (L10343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10343)

```diff
-     RF = JF ? "Bot.xd (free) \xb7 once" : zF ? PK(zF) : qF ? xW : "Bot.xd (free)";
+     sV = eV ? "Bot.xd (free) \xb7 once" : jV ? Xj(jV) : cV ? DI : "Bot.xd (free)";
```

#### 526. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10355` → after: `L10449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10449) · [Before (L10355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10355)

```diff
-       "aria-label": `AI model: ${RF}`,
+       "aria-label": `AI model: ${sV}`,
```

#### 527. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10373` → after: `L10467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10467) · [Before (L10373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10373)

```diff
-         title: `Allow AI to make edits to my code is ${pF?"on":"off"}, in AI settings`,
+         title: `Allow AI to make edits to my code is ${PV?"on":"off"}, in AI settings`,
```

#### 528. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10433` → after: `L10527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10527) · [Before (L10433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10433)

```diff
- var Fz = pF(29);
+ var tj = PV(42);
```

#### 529. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10442` → after: `L10536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10536) · [Before (L10442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10442)

```diff
-       pF(null !== (jF = FF.error) && void 0 !== jF ? jF : new Error("IndexedDB transaction failed"))
+       PV(null !== (XV = VV.error) && void 0 !== XV ? XV : new Error("IndexedDB transaction failed"))
```

#### 530. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10445` → after: `L10539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10539) · [Before (L10445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10445)

```diff
-       pF(null !== (jF = FF.error) && void 0 !== jF ? jF : new Error("IndexedDB transaction aborted"))
+       PV(null !== (XV = VV.error) && void 0 !== XV ? XV : new Error("IndexedDB transaction aborted"))
```

#### 531. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10449` → after: `L10543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10543) · [Before (L10449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10449)

```diff
- var Hz = pF(5113);
+ var Ij = PV(5318);
```

#### 532. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10480` → after: `L10574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10574) · [Before (L10480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10480)

```diff
-           if (jF) return FF.includes(`"${jF}"`) ? `"${jF}"` : FF.includes(jF) ? jF : void 0
+           if (XV) return VV.includes(`"${XV}"`) ? `"${XV}"` : VV.includes(XV) ? XV : void 0
```

#### 533. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10484` → after: `L10578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10578) · [Before (L10484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10484)

```diff
-         className: vF()("WorldCodeAiDiffLine", `WorldCodeAiDiff-${FF.kind}`, HF && "WorldCodeAiDiff-marked"),
+         className: fV()("WorldCodeAiDiffLine", `WorldCodeAiDiff-${VV.kind}`, tV && "WorldCodeAiDiff-marked"),
```

#### 534. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10547` → after: `L10641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10641) · [Before (L10547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10547)

```diff
-   return oF(FF) === oF(jF) ? HF : oF(FF) === oF(jF - 864e5) ? `yesterday ${HF}` : function(FF, jF) {
+   return pV(VV) === pV(XV) ? tV : pV(VV) === pV(XV - 864e5) ? `yesterday ${tV}` : function(VV, XV) {
```

#### 535. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10550` → after: `L10644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10644) · [Before (L10550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10550)

```diff
-     if (pF < 60) return `${pF} min ago`;
+     if (PV < 60) return `${PV} min ago`;
```

#### 536. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10552` → after: `L10646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10646) · [Before (L10552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10552)

```diff
-     if (HF < 24) return `${HF} h ago`;
+     if (tV < 24) return `${tV} h ago`;
```

#### 537. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10554` → after: `L10648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10648) · [Before (L10554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10554)

```diff
-     return 1 === oF ? "1 day ago" : `${oF} days ago`
+     return 1 === pV ? "1 day ago" : `${pV} days ago`
```

#### 538. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10561-L10562` → after: `L10655-L10656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10655-L10656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10655-L10656) · [Before (L10561-L10562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10561-L10562)

```diff
-     const vF = null !== (HF = FF.files[pF]) && void 0 !== HF ? HF : "";
-     return (null !== (oF = jF[pF]) && void 0 !== oF ? oF : "") === vF ? [] : [{
+     const fV = null !== (tV = VV.files[PV]) && void 0 !== tV ? tV : "";
+     return (null !== (pV = XV[PV]) && void 0 !== pV ? pV : "") === fV ? [] : [{
```

#### 539. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10574` → after: `L10668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10668) · [Before (L10574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10574)

```diff
-   return `${(HF>jF/2?pF.slice(0,HF):pF).replace(/[\s,;:.]+$/,"")}\u2026`
+   return `${(tV>XV/2?PV.slice(0,tV):PV).replace(/[\s,;:.]+$/,"")}\u2026`
```

#### 540. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10585` → after: `L10679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10679) · [Before (L10585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10585)

```diff
-   const [zF, CF] = (0, HF.useState)(!1), [qF, gF] = (0, HF.useState)(!1), iF = jF.did ? `Before: ${jF.did}` : jF.label, lF = Cz(iF), sF = jF.did && jF.label.startsWith('Before "') ? jF.label.slice(7) : null, ZF = null === sF ? null : Cz(sF, 50), yF = null !== ZF && null !== sF && … [truncated]
+   const [jV, ZV] = (0, tV.useState)(!1), [cV, bV] = (0, tV.useState)(!1), kV = XV.did ? `Before: ${XV.did}` : XV.label, LV = kj(kV), TV = XV.did && XV.label.startsWith('Before "') ? XV.label.slice(7) : null, wV = null === TV ? null : kj(TV, 50), nV = null !== wV && null !== TV && … [truncated]
```

#### 541. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10610-L10611` → after: `L10704-L10705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10704-L10705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10704-L10705) · [Before (L10610-L10611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10610-L10611)

```diff
-     const vF = null !== (HF = jF.files[FF]) && void 0 !== HF ? HF : "",
-       WF = null !== (oF = pF[FF]) && void 0 !== oF ? oF : "";
+     const fV = null !== (tV = XV.files[VV]) && void 0 !== tV ? tV : "",
+       IV = null !== (pV = PV[VV]) && void 0 !== pV ? pV : "";
```

#### 542. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10625` → after: `L10719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10719) · [Before (L10625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10625)

```diff
-         children: [qF || !lF ? iF : lF, (lF || yF) && (0, WF.jsx)("button", {
+         children: [cV || !LV ? kV : LV, (LV || nV) && (0, IV.jsx)("button", {
```

#### 543. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10637` → after: `L10731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10731) · [Before (L10637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10637)

```diff
-           children: ["You asked: ", qF || !yF ? sF : yF]
+           children: ["You asked: ", cV || !nV ? TV : nV]
```

#### 544. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10718` → after: `L10812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10812) · [Before (L10718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10718)

```diff
-     rD: oF,
+     uE: pV,
```

#### 545. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10742` → after: `L10836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10836) · [Before (L10742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10742)

```diff
-           "aria-label": `Delete note: ${FF}`,
+           "aria-label": `Delete note: ${VV}`,
```

#### 546. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10885` → after: `L10979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10979) · [Before (L10885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10885)

```diff
-       }, `${jF}:${FF}`)))
+       }, `${XV}:${VV}`)))
```

#### 547. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10888` → after: `L10982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10982) · [Before (L10888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10888)

```diff
-       children: ["Apply ", pF - HF > 1 ? `steps ${HF+1} to ${pF}` : `step ${pF}`, " to your code and try it, then build step ", pF + 1, "."]
+       children: ["Apply ", PV - tV > 1 ? `steps ${tV+1} to ${PV}` : `step ${PV}`, " to your code and try it, then build step ", PV + 1, "."]
```

#### 548. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10895` → after: `L10989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR10989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L10989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L10989) · [Before (L10895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10895)

```diff
-       children: HF < pF ? `Build step ${pF+1} anyway` : `Build step ${pF+1}`
+       children: tV < PV ? `Build step ${PV+1} anyway` : `Build step ${PV+1}`
```

#### 549. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10907` → after: `L11001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11001) · [Before (L10907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10907)

```diff
-   return `${FF}\n\nYou asked me: "${jF}" ${null===pF?"I don't mind: choose what works best.":`My answer: ${pF.replace(/\.$/,"")}.`} Build it now, without asking again.`
+   return `${VV}\n\nYou asked me: "${XV}" ${null===PV?"I don't mind: choose what works best.":`My answer: ${PV.replace(/\.$/,"")}.`} Build it now, without asking again.`
```

#### 550. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L10927` → after: `L11021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11021) · [Before (L10927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L10927)

```diff
-           key: `${jF}:${FF}`,
+           key: `${XV}:${VV}`,
```

#### 551. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11133` → after: `L11227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11227) · [Before (L11133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11133)

```diff
-       hF = null !== RF && void 0 !== RF ? RF : oF;
+       UV = null !== sV && void 0 !== sV ? sV : pV;
```

#### 552. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11137-L11139` → after: `L11231-L11233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11231-L11233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11231-L11233) · [Before (L11137-L11139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11137-L11139)

```diff
-       raw: null !== (KF = null === DF || void 0 === DF ? void 0 : DF.text) && void 0 !== KF ? KF : "",
-       start: null !== (zF = null === DF || void 0 === DF ? void 0 : DF.start) && void 0 !== zF ? zF : 0,
-       end: null !== (CF = null === DF || void 0 === DF ? void 0 : DF.end) && void 0 !== CF ? CF : 0,
+       raw: null !== (gV = null === YV || void 0 === YV ? void 0 : YV.text) && void 0 !== gV ? gV : "",
+       start: null !== (jV = null === YV || void 0 === YV ? void 0 : YV.start) && void 0 !== jV ? jV : 0,
+       end: null !== (ZV = null === YV || void 0 === YV ? void 0 : YV.end) && void 0 !== ZV ? ZV : 0,
```

#### 553. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11182` → after: `L11276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11276) · [Before (L11182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11182)

```diff
-     vF = pF, oF = `${WF=pF.includes(FF)&&!pF.includes(HF)?HF:FF}${vF.slice(0,200).replace(/\\/g,"\\\\").replace('"'===WF?/"/g:/'/g,`\\${WF}`).replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/\t/g,"\\t").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029").replace(/[\u0000- … [truncated]
+     fV = PV, pV = `${IV=PV.includes(VV)&&!PV.includes(tV)?tV:VV}${fV.slice(0,200).replace(/\\/g,"\\\\").replace('"'===IV?/"/g:/'/g,`\\${IV}`).replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/\t/g,"\\t").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029").replace(/[\u0000- … [truncated]
```

#### 554. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11191` → after: `L11285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11285) · [Before (L11191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11191)

```diff
-     const pF = Math.min(3, (null !== (jF = String(FF).split(".")[1]) && void 0 !== jF ? jF : "").length);
+     const PV = Math.min(3, (null !== (XV = String(VV).split(".")[1]) && void 0 !== XV ? XV : "").length);
```

#### 555. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11206` → after: `L11300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11300) · [Before (L11206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11206)

```diff
-   return "boolean" === typeof FF ? FF ? "on" : "off" : "number" === typeof FF ? String(FF) : FF.length > 20 ? `\u201c${FF.slice(0,19)}\u2026\u201d` : `\u201c${FF}\u201d`
+   return "boolean" === typeof VV ? VV ? "on" : "off" : "number" === typeof VV ? String(VV) : VV.length > 20 ? `\u201c${VV.slice(0,19)}\u2026\u201d` : `\u201c${VV}\u201d`
```

#### 556. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11211` → after: `L11305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11305) · [Before (L11211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11211)

```diff
-   if (0 === FF.length) return `Before ${jF} settings`;
+   if (0 === VV.length) return `Before ${XV} settings`;
```

#### 557. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11213-L11215` → after: `L11307-L11309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11307-L11309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11307-L11309) · [Before (L11213-L11215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11213-L11215)

```diff
-     HF = FF.slice(0, pF).map((FF => `${FF.name} ${FF.from} \u2192 ${FF.to}`)),
-     oF = FF.length > pF ? ` and ${FF.length-pF} more` : "";
-   return `Before ${jF} settings: ${HF.join(", ")}${oF}`
+     tV = VV.slice(0, PV).map((VV => `${VV.name} ${VV.from} \u2192 ${VV.to}`)),
+     pV = VV.length > PV ? ` and ${VV.length-PV} more` : "";
+   return `Before ${XV} settings: ${tV.join(", ")}${pV}`
```

#### 558. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11223` → after: `L11317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11317) · [Before (L11223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11223)

```diff
-     jF.add(null !== (pF = null !== (HF = oF[1]) && void 0 !== HF ? HF : oF[2]) && void 0 !== pF ? pF : oF[3])
+     XV.add(null !== (PV = null !== (tV = pV[1]) && void 0 !== tV ? tV : pV[2]) && void 0 !== PV ? PV : pV[3])
```

#### 559. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11266` → after: `L11360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11360) · [Before (L11266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11266)

```diff
-     const vF = null !== (oF = Tz.get(jF)) && void 0 !== oF ? oF : [];
+     const fV = null !== (pV = zj.get(XV)) && void 0 !== pV ? pV : [];
```

#### 560. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11318` → after: `L11412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11412) · [Before (L11318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11318)

```diff
-   return null !== (jF = Vz.get(FF)) && void 0 !== jF ? jF : "CONFIG" === FF ? "Settings" : void 0
+   return null !== (XV = Qj.get(VV)) && void 0 !== XV ? XV : "CONFIG" === VV ? "Settings" : void 0
```

#### 561. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11344` → after: `L11438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11438) · [Before (L11344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11344)

```diff
-         name: void 0 === vF ? null : null !== (oF = Gz(vF)) && void 0 !== oF ? oF : null,
+         name: void 0 === fV ? null : null !== (pV = Mj(fV)) && void 0 !== pV ? pV : null,
```

#### 562. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11396` → after: `L11490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11490) · [Before (L11396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11396)

```diff
-   return tF.every((FF => Bz(FF.removed) && Bz(FF.added))) ? tF : [FF]
+   return SV.every((VV => Gj(VV.removed) && Gj(VV.added))) ? SV : [VV]
```

#### 563. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11448` → after: `L11542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11542) · [Before (L11448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11448)

```diff
-   return HF ? null !== (jF = null !== (pF = HF[1]) && void 0 !== pF ? pF : HF[2]) && void 0 !== jF ? jF : HF[3] : void 0
+   return tV ? null !== (XV = null !== (PV = tV[1]) && void 0 !== PV ? PV : tV[2]) && void 0 !== XV ? XV : tV[3] : void 0
```

#### 564. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11476` → after: `L11570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11570) · [Before (L11476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11476)

```diff
-   return FF.length <= 1 ? null !== (jF = FF[0]) && void 0 !== jF ? jF : "" : `${FF.slice(0,-1).join(", ")} and ${FF[FF.length-1]}`
+   return VV.length <= 1 ? null !== (XV = VV[0]) && void 0 !== XV ? XV : "" : `${VV.slice(0,-1).join(", ")} and ${VV[VV.length-1]}`
```

#### 565. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11491` → after: `L11585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11585) · [Before (L11491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11491)

```diff
-     return (0, Jj.e)(jF, /[A-Za-z_$][\w$]{2,}(?!\s*:(?!:))/g, Jj.i).map((FF => FF[0])).filter((FF => !Pz.has(FF)))
+     return (0, eX.f)(XV, /[A-Za-z_$][\w$]{2,}(?!\s*:(?!:))/g, eX.n).map((VV => VV[0])).filter((VV => !XZ.has(VV)))
```

#### 566. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11497` → after: `L11591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11591) · [Before (L11497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11497)

```diff
-   const HF = (null !== (pF = FF.parts) && void 0 !== pF ? pF : []).map((FF => {
+   const tV = (null !== (PV = VV.parts) && void 0 !== PV ? PV : []).map((VV => {
```

#### 567. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11545` → after: `L11639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11639) · [Before (L11545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11545)

```diff
-               return pF ? [null !== (jF = pF[1]) && void 0 !== jF ? jF : pF[2]] : []
+               return PV ? [null !== (XV = PV[1]) && void 0 !== XV ? XV : PV[2]] : []
```

#### 568. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11549` → after: `L11643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11643) · [Before (L11549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11549)

```diff
-               return qF.has(FF) ? `"${jF}"` : jF
+               return cV.has(VV) ? `"${XV}"` : XV
```

#### 569. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11557` → after: `L11651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11651) · [Before (L11557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11557)

```diff
-                   return null !== (jF = KF.get(FF)) && void 0 !== jF ? jF : FF
+                   return null !== (XV = gV.get(VV)) && void 0 !== XV ? XV : VV
```

#### 570. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11560` → after: `L11654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11654) · [Before (L11560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11560)

```diff
-               jF = [vF.length > 0 ? `${FF(vF)} \u2014 changed` : "", WF.length > 0 ? `${FF(WF)} \u2014 added` : "", tF.length > 0 ? `${FF(tF)} \u2014 taken out` : ""].filter(Boolean),
+               XV = [fV.length > 0 ? `${VV(fV)} \u2014 changed` : "", IV.length > 0 ? `${VV(IV)} \u2014 added` : "", SV.length > 0 ? `${VV(SV)} \u2014 taken out` : ""].filter(Boolean),
```

#### 571. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11571` → after: `L11665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11665) · [Before (L11571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11571)

```diff
-           const lF = [vF.length > 0 ? `changes ${uz(vF.map(gF))}` : "", WF.length > 0 ? `adds ${uz(WF.map(gF))}` : "", tF.length > 0 ? `takes out ${uz(tF.map(gF))}` : ""].filter(Boolean);
+           const LV = [fV.length > 0 ? `changes ${Hj(fV.map(bV))}` : "", IV.length > 0 ? `adds ${Hj(IV.map(bV))}` : "", SV.length > 0 ? `takes out ${Hj(SV.map(bV))}` : ""].filter(Boolean);
```

#### 572. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11587` → after: `L11681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11681) · [Before (L11587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11587)

```diff
-                 named: `${pF} \u2014 changed`,
+                 named: `${PV} \u2014 changed`,
```

#### 573. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11593` → after: `L11687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11687) · [Before (L11593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11593)

```diff
-                 named: `Changes ${/\bfunction\b|=>/.test(FF)?`"${rz(jF)}"`:rz(jF)}`,
+                 named: `Changes ${/\bfunction\b|=>/.test(VV)?`"${mj(XV)}"`:mj(XV)}`,
```

#### 574. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11602` → after: `L11696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11696) · [Before (L11602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11602)

```diff
-             named: 0 === FF.added.length ? `Takes out lines from line ${pF}` : `Changes line ${pF}`,
+             named: 0 === VV.added.length ? `Takes out lines from line ${PV}` : `Changes line ${PV}`,
```

#### 575. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11627` → after: `L11721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11721) · [Before (L11627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11627)

```diff
-           return HF[jF] && null !== (pF = FF.uses) && void 0 !== pF ? pF : []
+           return tV[XV] && null !== (PV = VV.uses) && void 0 !== PV ? PV : []
```

#### 576. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11631` → after: `L11725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11725) · [Before (L11631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11631)

```diff
-           return HF[jF] || (null !== (pF = FF.uses) && void 0 !== pF ? pF : []).some((FF => oF.has(FF)))
+           return tV[XV] || (null !== (PV = VV.uses) && void 0 !== PV ? PV : []).some((VV => pV.has(VV)))
```

#### 577. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11638` → after: `L11732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11732) · [Before (L11638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11638)

```diff
-           const HF = (null !== (tF = FF.takesOut) && void 0 !== tF ? tF : []).filter((FF => ("CONFIG" === FF || Tz.has(FF)) && !WF.has(FF)));
+           const tV = (null !== (SV = VV.takesOut) && void 0 !== SV ? SV : []).filter((VV => ("CONFIG" === VV || zj.has(VV)) && !IV.has(VV)));
```

#### 578. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11642` → after: `L11736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11736) · [Before (L11642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11642)

```diff
-           }, jF, pF) || void 0 !== FF.why && fz(pF, xz(FF.why)) || (null !== (KF = FF.removedUses) && void 0 !== KF ? KF : []).some((FF => oF.has(FF))) ? void 0 : "takesOut"
+           }, XV, PV) || void 0 !== VV.why && Dj(PV, vj(VV.why)) || (null !== (gV = VV.removedUses) && void 0 !== gV ? gV : []).some((VV => pV.has(VV))) ? void 0 : "takesOut"
```

#### 579. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11661` → after: `L11755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11755) · [Before (L11661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11661)

```diff
-         CF = !oF && zF ? zF : pF,
+         ZV = !pV && jV ? jV : PV,
```

#### 580. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11678` → after: `L11772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11772) · [Before (L11678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11678)

```diff
-       return `${null!==(jF=FF.also)&&void 0!==jF?jF:""}|${FF.label}|${null!==(pF=FF.detail)&&void 0!==pF?pF:""}`
+       return `${null!==(XV=VV.also)&&void 0!==XV?XV:""}|${VV.label}|${null!==(PV=VV.detail)&&void 0!==PV?PV:""}`
```

#### 581. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11687` → after: `L11781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11781) · [Before (L11687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11687)

```diff
-       label: `${pF.label} (line ${jF})`
+       label: `${PV.label} (line ${XV})`
```

#### 582. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11709` → after: `L11803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11803) · [Before (L11709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11709)

```diff
-   return !/^['\u2018]/.test(FF[0]) || !(0, Jj.c)(FF, "\\w\u2019'")
+   return !/^['\u2018]/.test(VV[0]) || !(0, eX.b)(VV, "\\w\u2019'")
```

#### 583. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11715` → after: `L11809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11809) · [Before (L11715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11715)

```diff
-       return (0, Jj.e)(FF, vC, WC).map((FF => [FF.index, FF.index + FF[0].length]))
+       return (0, eX.f)(VV, gZ, jZ).map((VV => [VV.index, VV.index + VV[0].length]))
```

#### 584. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11722` → after: `L11816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11816) · [Before (L11722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11722)

```diff
-   for (const vF of FF.matchAll(new RegExp(`(^|[.!?]\\s+|\\n\\s*)I(?:'ve|\u2019ve| have)?( also)? (${pC})\\b`, "g"))) {
+   for (const fV of VV.matchAll(new RegExp(`(^|[.!?]\\s+|\\n\\s*)I(?:'ve|\u2019ve| have)?( also)? (${fZ})\\b`, "g"))) {
```

#### 585. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11732` → after: `L11826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11826) · [Before (L11732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11732)

```diff
-         words: `${vF[2]?"It also":"This"} ${jC[vF[3]]}`
+         words: `${fV[2]?"It also":"This"} ${pZ[fV[3]]}`
```

#### 586. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11734` → after: `L11828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11828) · [Before (L11734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11734)

```diff
-       for (const FF of KF.matchAll(new RegExp(`\\b(and|then|also) (${pC})\\b(?!\\s+(?:of|by|from|with|when|if|in|on|at|to|for|so|as|after|before|into)\\b)`, "g"))) pF(oF + FF.index) || HF.push({
+       for (const VV of gV.matchAll(new RegExp(`\\b(and|then|also) (${fZ})\\b(?!\\s+(?:of|by|from|with|when|if|in|on|at|to|for|so|as|after|before|into)\\b)`, "g"))) PV(pV + VV.index) || tV.push({
```

#### 587. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11737` → after: `L11831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11831) · [Before (L11737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11737)

```diff
-         words: `${FF[1]} ${jC[FF[2]]}`
+         words: `${VV[1]} ${pZ[VV[2]]}`
```

#### 588. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11750` → after: `L11844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11844) · [Before (L11750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11750)

```diff
-       words: `will ${oF=vF[1],"has"===oF?"have":oF.endsWith("ies")?`${oF.slice(0,-3)}y`:/(?:ch|sh|x|zz|o|ss)es$/.test(oF)?oF.slice(0,-2):oF.slice(0,-1)}`
+       words: `will ${pV=fV[1],"has"===pV?"have":pV.endsWith("ies")?`${pV.slice(0,-3)}y`:/(?:ch|sh|x|zz|o|ss)es$/.test(pV)?pV.slice(0,-2):pV.slice(0,-1)}`
```

#### 589. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11788` → after: `L11882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11882) · [Before (L11788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11788)

```diff
-   }, yF = `WorldCodeAiSetting-${jF}-${pF.key}`;
+   }, nV = `WorldCodeAiSetting-${XV}-${PV.key}`;
```

#### 590. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11816` → after: `L11910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11910) · [Before (L11816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11816)

```diff
-         "aria-label": `Less ${qF}`,
+         "aria-label": `Less ${cV}`,
```

#### 591. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11828` → after: `L11922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11922) · [Before (L11828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11828)

```diff
-         value: null !== tF && void 0 !== tF ? tF : String(pF.value),
+         value: null !== SV && void 0 !== SV ? SV : String(PV.value),
```

#### 592. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11839` → after: `L11933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR11933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L11933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L11933) · [Before (L11839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11839)

```diff
-         "aria-label": `More ${qF}`,
+         "aria-label": `More ${cV}`,
```

#### 593. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11954` → after: `L12048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12048) · [Before (L11954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11954)

```diff
-     return null !== (jF = (0, YF.b)(ZC, FF)) && void 0 !== jF ? jF : FF.replaceAll("_", " ")
+     return null !== (XV = (0, EV.b)(sZ, VV)) && void 0 !== XV ? XV : VV.replaceAll("_", " ")
```

#### 594. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11962` → after: `L12056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12056) · [Before (L11962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11962)

```diff
-       return `Something in your code was flagged for: ${pF}, so it wasn't sent.`;
+       return `Something in your code was flagged for: ${PV}, so it wasn't sent.`;
```

#### 595. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11964` → after: `L12058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12058) · [Before (L11964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11964)

```diff
-       return `I can't help with that because it was flagged for: ${pF}. Ask again without names, addresses or schools.`;
+       return `I can't help with that because it was flagged for: ${PV}. Ask again without names, addresses or schools.`;
```

#### 596. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L11966` → after: `L12060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12060) · [Before (L11966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L11966)

```diff
-       return `I can't help with that because it was flagged for: ${pF}.`
+       return `I can't help with that because it was flagged for: ${PV}.`
```

#### 597. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12035` → after: `L12129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12129) · [Before (L12035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12035)

```diff
-     pF.set(oF, (null !== (HF = pF.get(oF)) && void 0 !== HF ? HF : 0) + 1)
+     PV.set(pV, (null !== (tV = PV.get(pV)) && void 0 !== tV ? tV : 0) + 1)
```

#### 598. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12039` → after: `L12133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12133) · [Before (L12039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12039)

```diff
-     const HF = null !== (jF = pF.get(FF)) && void 0 !== jF ? jF : 0;
+     const tV = null !== (XV = PV.get(VV)) && void 0 !== XV ? XV : 0;
```

#### 599. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12055` → after: `L12149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12149) · [Before (L12055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12055)

```diff
-   if ((null !== (pF = null === (HF = FF.request) || void 0 === HF ? void 0 : HF.length) && void 0 !== pF ? pF : 0) > KF || (null !== (oF = null === (vF = FF.code) || void 0 === vF ? void 0 : vF.length) && void 0 !== oF ? oF : 0) > KF) throw new zv("tooLarge", "This file is too la … [truncated]
+   if ((null !== (PV = null === (tV = VV.request) || void 0 === tV ? void 0 : tV.length) && void 0 !== PV ? PV : 0) > gV || (null !== (pV = null === (fV = VV.code) || void 0 === fV ? void 0 : fV.length) && void 0 !== pV ? pV : 0) > gV) throw new bf("tooLarge", "This file is too la … [truncated]
```

#### 600. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12062` → after: `L12156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12156) · [Before (L12062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12062)

```diff
-       return [...null !== (jF = FF.why) && void 0 !== jF ? jF : [], ...(null !== (pF = FF.parts) && void 0 !== pF ? pF : []).map((FF => FF.why)), ...YC(FF.before, FF.after)]
+       return [...null !== (XV = VV.why) && void 0 !== XV ? XV : [], ...(null !== (PV = VV.parts) && void 0 !== PV ? PV : []).map((VV => VV.why)), ...KZ(VV.before, VV.after)]
```

#### 601. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12077-L12079` → after: `L12171-L12173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12171-L12173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12171-L12173) · [Before (L12077-L12079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12077-L12079)

```diff
-   const HF = jF && null !== (pF = FF[jF]) && void 0 !== pF ? pF : [],
-     oF = HF.length >= 2 ? HF : Object.values(FF).flat();
-   return oF.length < 2 ? "Usually under a minute." : `Usually ${function(FF){const jF=Math.max(5,5*Math.round(FF/5e3));if(jF<60)return`about ${jF} seconds`;const pF=10*Math.round(FF/1e4),HF=Math.floor(pF/60),oF=pF%60,vF=`${HF} ${1===HF?"minute":"minutes"}`;return 0===oF?`about ${ … [truncated]
+   const tV = XV && null !== (PV = VV[XV]) && void 0 !== PV ? PV : [],
+     pV = tV.length >= 2 ? tV : Object.values(VV).flat();
+   return pV.length < 2 ? "Usually under a minute." : `Usually ${function(VV){const XV=Math.max(5,5*Math.round(VV/5e3));if(XV<60)return`about ${XV} seconds`;const PV=10*Math.round(VV/1e4),tV=Math.floor(PV/60),pV=PV%60,fV=`${tV} ${1===tV?"minute":"minutes"}`;return 0===pV?`about ${ … [truncated]
```

#### 602. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12081-L12083` → after: `L12175-L12177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12175-L12177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12175-L12177) · [Before (L12081-L12083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12081-L12083)

```diff
- var TC = pF(1692),
-   LC = pF(6101);
- var xC = pF(7856);
+ var zZ = PV(1763),
+   uZ = PV(6271);
+ var vZ = PV(8025);
```

#### 603. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12085-L12086` → after: `L12179-L12180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12179-L12180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12179-L12180) · [Before (L12085-L12086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12085-L12086)

```diff
-   aC = new OK.d((() => {
-     Fz.j.setItem(fC, !0)
+   BZ = new Fg.b((() => {
+     tj.l.setItem(DZ, !0)
```

#### 604. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12093` → after: `L12187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12187) · [Before (L12093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12093)

```diff
-       } = await pF.e(142).then((() => pF(7850)));
+       } = await PV.e(142).then((() => PV(8021)));
```

#### 605. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12162-L12166` → after: `L12256-L12260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12256-L12260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12256-L12260) · [Before (L12162-L12166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12162-L12166)

```diff
-           CF = pF ? `It is a code block: a block in the world holding JavaScript that runs on the game server when a player clicks it. ${Xo}` : "It is World Code: JavaScript that runs on the game server for one world.",
-           qF = [...new Set(wF(null !== (jF = HF[WF]) && void 0 !== jF ? jF : "").map((FF => FF.name)))],
-           gF = tF ? `, except to add a new callback or function to ${WF} by its name with replace_function${qF.length>0?` (not ${qF.join(", ")}, which it has already)`:""}` : "",
-           iF = vF ? `\nYou can see only the open file's code: change only that file${gF}, and never write the other files listed.\n` : "";
-         return `Help me with the code of my game in Bloxd, a voxel game. ${CF}\n\n${LC.q} Before you answer, read it and, wherever you can, the pages it links to that your answer needs, and use only the api methods, callbacks and client options they give, with their exact names.\ … [truncated]
+           ZV = PV ? `It is a code block: a block in the world holding JavaScript that runs on the game server when a player clicks it. ${Kp}` : "It is World Code: JavaScript that runs on the game server for one world.",
+           cV = [...new Set(RV(null !== (XV = tV[IV]) && void 0 !== XV ? XV : "").map((VV => VV.name)))],
+           bV = SV ? `, except to add a new callback or function to ${IV} by its name with replace_function${cV.length>0?` (not ${cV.join(", ")}, which it has already)`:""}` : "",
+           kV = fV ? `\nYou can see only the open file's code: change only that file${bV}, and never write the other files listed.\n` : "";
+         return `Help me with the code of my game in Bloxd, a voxel game. ${ZV}\n\n${uZ.h} Before you answer, read it and, wherever you can, the pages it links to that your answer needs, and use only the api methods, callbacks and client options they give, with their exact names.\ … [truncated]
```

#### 606. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12171` → after: `L12265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12265) · [Before (L12171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12171)

```diff
-       } = (0, LC.m)(jF),
+       } = (0, uZ.f)(XV),
```

#### 607. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12197` → after: `L12291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12291) · [Before (L12197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12197)

```diff
-         !0 !== Fz.j.getItem(fC) ? aC.ask().then((FF => {
+         !0 !== tj.l.getItem(DZ) ? BZ.ask().then((VV => {
```

#### 608. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12205` → after: `L12299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12299) · [Before (L12205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12205)

```diff
-         children: [VC[tF.how].hint, " ", (0, WF.jsx)(xC.d, {
+         children: [QZ[SV.how].hint, " ", (0, IV.jsx)(vZ.e, {
```

#### 609. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12227` → after: `L12321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12321) · [Before (L12227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12227)

```diff
-         }), (0, WF.jsx)(qF.l, {
+         }), (0, IV.jsx)(cV.k, {
```

#### 610. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12245-L12246` → after: `L12339-L12340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12339-L12340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12339-L12340) · [Before (L12245-L12246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12245-L12246)

```diff
- var dC = pF(84),
-   nC = pF(39257);
+ var hZ = PV(112),
+   qZ = PV(39815);
```

#### 611. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12263` → after: `L12357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12357) · [Before (L12263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12263)

```diff
-   return `Moving to ${FF} code\u2026`
+   return `Moving to ${VV} code\u2026`
```

#### 612. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12267` → after: `L12361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12361) · [Before (L12267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12267)

```diff
-   return FF.fromLine === FF.toLine ? `line ${FF.fromLine}` : `lines ${FF.fromLine}-${FF.toLine}`
+   return VV.fromLine === VV.toLine ? `line ${VV.fromLine}` : `lines ${VV.fromLine}-${VV.toLine}`
```

#### 613. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12271-L12272` → after: `L12365-L12366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12365-L12366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12365-L12366) · [Before (L12271-L12272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12271-L12272)

```diff
-   const jF = FF.text.length > 4e3 ? `${FF.text.slice(0,4e3)}\n...` : FF.text;
-   return `The part I picked (${FF.path}, ${eC(FF)}):\n\`\`\`\n${jF}\n\`\`\``
+   const XV = VV.text.length > 4e3 ? `${VV.text.slice(0,4e3)}\n...` : VV.text;
+   return `The part I picked (${VV.path}, ${RZ(VV)}):\n\`\`\`\n${XV}\n\`\`\``
```

#### 614. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12279` → after: `L12373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12373) · [Before (L12279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12279)

```diff
-       return `Explain what this part of my code does, in 2 or 3 short sentences. Don't change any code.\n\n${GC(FF)}`;
+       return `Explain what this part of my code does, in 2 or 3 short sentences. Don't change any code.\n\n${MZ(VV)}`;
```

#### 615. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12281` → after: `L12375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12375) · [Before (L12281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12281)

```diff
-       return `Fix what is wrong in this part of my code. Change only what it needs.\n\n${GC(FF)}`;
+       return `Fix what is wrong in this part of my code. Change only what it needs.\n\n${MZ(VV)}`;
```

#### 616. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12283` → after: `L12377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12377) · [Before (L12283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12283)

```diff
-       return `${jF.trim()}\n\nChange only this part of my code, unless more is needed for it to work.\n\n${GC(FF)}`
+       return `${XV.trim()}\n\nChange only this part of my code, unless more is needed for it to work.\n\n${MZ(VV)}`
```

#### 617. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12292` → after: `L12386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12386) · [Before (L12292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12292)

```diff
-       return `Explain ${pF}`;
+       return `Explain ${PV}`;
```

#### 618. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12294` → after: `L12388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12388) · [Before (L12294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12294)

```diff
-       return `Fix ${pF}`;
+       return `Fix ${PV}`;
```

#### 619. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12296` → after: `L12390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12390) · [Before (L12296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12296)

```diff
-       return `${jF.trim()} (${pF})`
+       return `${XV.trim()} (${PV})`
```

#### 620. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12299-L12303` → after: `L12393-L12397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12393-L12397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12393-L12397) · [Before (L12299-L12303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12299-L12303)

```diff
- var cC = pF(54800),
-   uC = pF(6037),
-   rC = pF(54785),
-   kC = pF(54792),
-   PC = pF(54787);
+ var xZ = PV(55195),
+   HZ = PV(6187),
+   mZ = PV(55175),
+   Vc = PV(55186),
+   Xc = PV(55180);
```

#### 621. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12321` → after: `L12415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12415) · [Before (L12321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12321)

```diff
-         ["/globals.d.ts", rC.d],
+         ["/globals.d.ts", mZ.e],
```

#### 622. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12329` → after: `L12423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12423) · [Before (L12329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12329)

```diff
-     pF = cC.e(cC.b(oF), [...oF.keys()], mF(), {
+     PV = xZ.d(xZ.b(pV), [...pV.keys()], KV(), {
```

#### 623. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12351` → after: `L12445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12445) · [Before (L12351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12351)

```diff
-   return oF(FF), HF && jH(HF, FF) ? HF : void 0
+   return pV(VV), tV && tt(tV, VV) ? tV : void 0
```

#### 624. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12370` → after: `L12464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12464) · [Before (L12370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12370)

```diff
-   if (HF) return `"${HF}"`;
+   if (tV) return `"${tV}"`;
```

#### 625. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12375` → after: `L12469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12469) · [Before (L12375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12375)

```diff
-   if (oF.length > 0) return oF.slice(0, 2).map((FF => `"${FF}"`)).join(" or ");
+   if (pV.length > 0) return pV.slice(0, 2).map((VV => `"${VV}"`)).join(" or ");
```

#### 626. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12385` → after: `L12479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12479) · [Before (L12385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12385)

```diff
-   return WF ? `"${WF.option}"` : void 0
+   return IV ? `"${IV.option}"` : void 0
```

#### 627. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12411-L12412` → after: `L12505-L12506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12505-L12506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12505-L12506) · [Before (L12411-L12412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12411-L12412)

```diff
-       pF = null !== (CF = null === (qF = FF.split("\n")[jF]) || void 0 === qF ? void 0 : qF.trim()) && void 0 !== CF ? CF : "",
-       HF = pF.length > 40 ? `${pF.slice(0,37)}...` : pF,
+       PV = null !== (ZV = null === (cV = VV.split("\n")[XV]) || void 0 === cV ? void 0 : cV.trim()) && void 0 !== ZV ? ZV : "",
+       tV = PV.length > 40 ? `${PV.slice(0,37)}...` : PV,
```

#### 628. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12414` → after: `L12508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12508) · [Before (L12414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12414)

```diff
-     KF.add(`Line ${jF+1} stops all of this code from running: "${HF}" (${oF}).`)
+     gV.add(`Line ${XV+1} stops all of this code from running: "${tV}" (${pV}).`)
```

#### 629. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12422-L12424` → after: `L12516-L12518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12516-L12518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12516-L12518) · [Before (L12422-L12424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12422-L12424)

```diff
-         pF = null !== (bF = null === (OF = FF.split("\n")[jF]) || void 0 === OF ? void 0 : OF.trim()) && void 0 !== bF ? bF : "",
-         HF = pF.length > 40 ? `${pF.slice(0,37)}...` : pF;
-       KF.add(`Line ${jF+1} never runs: "${HF}" comes after a return, which ends the function first.`);
+         PV = null !== (CV = null === (lV = VV.split("\n")[XV]) || void 0 === lV ? void 0 : lV.trim()) && void 0 !== CV ? CV : "",
+         tV = PV.length > 40 ? `${PV.slice(0,37)}...` : PV;
+       gV.add(`Line ${XV+1} never runs: "${tV}" comes after a return, which ends the function first.`);
```

#### 630. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12429` → after: `L12523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12523) · [Before (L12429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12429)

```diff
-       const jF = dF.start + (null !== (XF = dF.length) && void 0 !== XF ? XF : 0),
+       const XV = BV.start + (null !== (OV = BV.length) && void 0 !== OV ? OV : 0),
```

#### 631. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12432` → after: `L12526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12526) · [Before (L12432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12432)

```diff
-         oF = new RegExp(`^${pF.replaceAll("$","\\$")}\\s*=[^=]`, "m").test(FF),
+         pV = new RegExp(`^${PV.replaceAll("$","\\$")}\\s*=[^=]`, "m").test(VV),
```

#### 632. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12435-L12436` → after: `L12529-L12530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12529-L12530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12529-L12530) · [Before (L12435-L12436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12435-L12436)

```diff
-         CF = new RegExp(`//\\s*(?:const|let|var)\\s+${pF.replaceAll("$","\\$")}\\b`).test(FF),
-         qF = new RegExp(`typeof\\s+${pF.replaceAll("$","\\$")}\\b`).test(FF);
+         ZV = new RegExp(`//\\s*(?:const|let|var)\\s+${PV.replaceAll("$","\\$")}\\b`).test(VV),
+         cV = new RegExp(`typeof\\s+${PV.replaceAll("$","\\$")}\\b`).test(VV);
```

#### 633. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12441` → after: `L12535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12535) · [Before (L12441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12441)

```diff
-       KF.add(lF ? `Line ${iF+1} uses "${pF}", which is never set, so it throws there. Did you mean "${lF}"?` : `Line ${iF+1} uses "${pF}", which isn't set there, so it throws when that line runs.`);
+       gV.add(LV ? `Line ${kV+1} uses "${PV}", which is never set, so it throws there. Did you mean "${LV}"?` : `Line ${kV+1} uses "${PV}", which isn't set there, so it throws when that line runs.`);
```

#### 634. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12447` → after: `L12541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12541) · [Before (L12447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12447)

```diff
-     const pF = dF.start + (null !== (iF = dF.length) && void 0 !== iF ? iF : 0),
+     const PV = BV.start + (null !== (kV = BV.length) && void 0 !== kV ? kV : 0),
```

#### 635. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12454` → after: `L12548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12548) · [Before (L12454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12454)

```diff
-       nF = qF.length > 40 ? `${qF.slice(0,37)}...` : qF;
+       QV = cV.length > 40 ? `${cV.slice(0,37)}...` : cV;
```

#### 636. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12458-L12460` → after: `L12552-L12554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12552-L12554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12552-L12554) · [Before (L12458-L12460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12458-L12460)

```diff
-         pF = null !== (IF = null === FF || void 0 === FF || null === (MF = FF[1]) || void 0 === MF ? void 0 : MF.replace("-", " to ")) && void 0 !== IF ? IF : "a different number of",
-         oF = Number(null !== (TF = null === FF || void 0 === FF ? void 0 : FF[2]) && void 0 !== TF ? TF : HF.arguments.length);
-       KF.add(`${vF} needs ${pF} ${"1"===pF?"value":"values"}, but this line gives it ${oF}.`);
+         PV = null !== (rV = null === VV || void 0 === VV || null === (WV = VV[1]) || void 0 === WV ? void 0 : WV.replace("-", " to ")) && void 0 !== rV ? rV : "a different number of",
+         pV = Number(null !== (dV = null === VV || void 0 === VV ? void 0 : VV[2]) && void 0 !== dV ? dV : tV.arguments.length);
+       gV.add(`${fV} needs ${PV} ${"1"===PV?"value":"values"}, but this line gives it ${pV}.`);
```

#### 637. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12469` → after: `L12563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12563) · [Before (L12469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12469)

```diff
-         zF = (null !== (LF = null === FF || void 0 === FF ? void 0 : FF.properties) && void 0 !== LF ? LF : []).flatMap((FF => FF.name && (mF().isIdentifier(FF.name) || mF().isStringLiteral(FF.name)) ? [{
+         jV = (null !== (aV = null === VV || void 0 === VV ? void 0 : VV.properties) && void 0 !== aV ? aV : []).flatMap((VV => VV.name && (KV().isIdentifier(VV.name) || KV().isStringLiteral(VV.name)) ? [{
```

#### 638. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12473` → after: `L12567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12567) · [Before (L12473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12473)

```diff
-         CF = null !== (xF = null === (fF = jF.match(/'([^']*)' does not exist/)) || void 0 === fF ? void 0 : fF[1]) && void 0 !== xF ? xF : nF,
+         ZV = null !== (iV = null === (zV = XV.match(/'([^']*)' does not exist/)) || void 0 === zV ? void 0 : zV[1]) && void 0 !== iV ? iV : QV,
```

#### 639. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12475` → after: `L12569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12569) · [Before (L12475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12475)

```diff
-         gF = qF.length > 0 ? qF : [{
+         bV = cV.length > 0 ? cV : [{
```

#### 640. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12479` → after: `L12573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12573) · [Before (L12479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12479)

```diff
-         iF = pF ? ` It takes ${oH(tF,pF)}.` : " Check Show Docs for its settings.";
+         kV = PV ? ` It takes ${It(SV,PV)}.` : " Check Show Docs for its settings.";
```

#### 641. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12488` → after: `L12582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12582) · [Before (L12488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12488)

```diff
-         void 0 !== oF && tF.getTypeAtLocation(oF).getCallSignatures().length > 0 || WF.includes(jF) || (HF = pF ? `"${FF}"` : Kq(jF, WF)), KF.add(`${vF} has no setting called "${jF}".${HF?` Did you mean ${HF}?`:iF}`)
+         void 0 !== pV && SV.getTypeAtLocation(pV).getCallSignatures().length > 0 || IV.includes(XV) || (tV = PV ? `"${VV}"` : cc(XV, IV)), gV.add(`${fV} has no setting called "${XV}".${tV?` Did you mean ${tV}?`:kV}`)
```

#### 642. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12492` → after: `L12586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12586) · [Before (L12492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12492)

```diff
-     const BF = null !== (lF = null === CF || void 0 === CF ? void 0 : CF.initializer) && void 0 !== lF ? lF : oF,
+     const oV = null !== (LV = null === ZV || void 0 === ZV ? void 0 : ZV.initializer) && void 0 !== LV ? LV : pV,
```

#### 643. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12497` → after: `L12591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12591) · [Before (L12497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12497)

```diff
-       GF = null !== (sF = null === BF || void 0 === BF ? void 0 : BF.getText(WF)) && void 0 !== sF ? sF : qF,
+       JV = null !== (TV = null === oV || void 0 === oV ? void 0 : oV.getText(IV)) && void 0 !== TV ? TV : cV,
```

#### 644. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12501` → after: `L12595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12595) · [Before (L12501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12501)

```diff
-       const jF = null === (aF = new RegExp(`(?:^|[{,])\\s*${SF.replaceAll("$","\\$")}\\s*:\\s*(["'])([^"'\\n]*)\\1`, "m").exec(FF)) || void 0 === aF ? void 0 : aF[2];
+       const XV = null === (uV = new RegExp(`(?:^|[{,])\\s*${NV.replaceAll("$","\\$")}\\s*:\\s*(["'])([^"'\\n]*)\\1`, "m").exec(VV)) || void 0 === uV ? void 0 : uV[2];
```

#### 645. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12504` → after: `L12598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12598) · [Before (L12504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12504)

```diff
-         KF.add(`${vF} has no ${eF} called "${jF}" (${GF}).${FF?` Did you mean ${FF}?`:""}`)
+         gV.add(`${fV} has no ${GV} called "${XV}" (${JV}).${VV?` Did you mean ${VV}?`:""}`)
```

#### 646. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12510` → after: `L12604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12604) · [Before (L12510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12510)

```diff
-       const FF = BF && mF().isStringLiteral(BF) ? BF : void 0,
+       const VV = oV && KV().isStringLiteral(oV) ? oV : void 0,
```

#### 647. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12512-L12513` → after: `L12606-L12607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12606-L12607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12606-L12607) · [Before (L12512-L12513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12512-L12513)

```diff
-         pF = FF && !CF ? `${vF} has no ${eF} called ${VF=nF,VF.startsWith('"')?VF:`"${VF}"`}.` : `${vF} can't take ${nF} there.`;
-       KF.add(`${pF}${jF?` Did you mean ${jF}?`:" Check Show Docs for what it takes."}`);
+         PV = VV && !ZV ? `${fV} has no ${GV} called ${vV=QV,vV.startsWith('"')?vV:`"${vV}"`}.` : `${fV} can't take ${QV} there.`;
+       gV.add(`${PV}${XV?` Did you mean ${XV}?`:" Check Show Docs for what it takes."}`);
```

#### 648. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12518` → after: `L12612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12612) · [Before (L12518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12518)

```diff
-       KF.add(`${vF} needs ${wF} in ${nF}: it takes ${oH(tF,AF)}.`);
+       gV.add(`${fV} needs ${RV} in ${QV}: it takes ${It(SV,hV)}.`);
```

#### 649. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12522` → after: `L12616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12616) · [Before (L12522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12522)

```diff
-       KF.add(`${vF} can't take ${nF} there: it takes ${oH(tF,AF)}.`);
+       gV.add(`${fV} can't take ${QV} there: it takes ${It(SV,hV)}.`);
```

#### 650. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12528` → after: `L12622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12622) · [Before (L12528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12528)

```diff
-       KF.add(`${vF} needs settings in { } there${FF?`, like ${FF}`:""}, not ${nF}.`);
+       gV.add(`${fV} needs settings in { } there${VV?`, like ${VV}`:""}, not ${QV}.`);
```

#### 651. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12533` → after: `L12627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12627) · [Before (L12533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12533)

```diff
-       kF = null !== (RF = null === (DF = tF.getResolvedSignature(HF)) || void 0 === DF || null === (hF = DF.parameters[rF]) || void 0 === hF ? void 0 : hF.name) && void 0 !== RF ? RF : "that part",
+       xV = null !== (sV = null === (YV = SV.getResolvedSignature(tV)) || void 0 === YV || null === (UV = YV.parameters[yV]) || void 0 === UV ? void 0 : UV.name) && void 0 !== sV ? sV : "that part",
```

#### 652. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12536` → after: `L12630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12630) · [Before (L12536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12536)

```diff
-     "string" === uF ? KF.add(`${vF} needs ${kF} as text, but ${nF} is ${NF} here.`) : "number" === uF ? KF.add(`${vF} needs ${kF} as a number, but ${nF} is ${NF} here.`) : KF.add(`${vF} can't take ${nF} there${AF?`: it takes ${oH(tF,AF)}`:". Check Show Docs for what it takes"}.`)
+     "string" === AV ? gV.add(`${fV} needs ${xV} as text, but ${QV} is ${mV} here.`) : "number" === AV ? gV.add(`${fV} needs ${xV} as a number, but ${QV} is ${mV} here.`) : gV.add(`${fV} can't take ${QV} there${hV?`: it takes ${It(SV,hV)}`:". Check Show Docs for what it takes"}.`)
```

#### 653. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12551` → after: `L12645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12645) · [Before (L12551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12551)

```diff
-       vF = null !== (pF = null === FF || void 0 === FF ? void 0 : FF[1]) && void 0 !== pF ? pF : null === FF || void 0 === FF ? void 0 : FF[2];
+       fV = null !== (PV = null === VV || void 0 === VV ? void 0 : VV[1]) && void 0 !== PV ? PV : null === VV || void 0 === VV ? void 0 : VV[2];
```

#### 654. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12553` → after: `L12647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12647) · [Before (L12553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12553)

```diff
-     if (vF) jF.set(vF, (null !== (HF = jF.get(vF)) && void 0 !== HF ? HF : 0) + 1)
+     if (fV) XV.set(fV, (null !== (tV = XV.get(fV)) && void 0 !== tV ? tV : 0) + 1)
```

#### 655. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12557` → after: `L12651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12651) · [Before (L12557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12557)

```diff
-     return pF > 1 ? [`${jF} is in the code ${pF} times, so only the last one runs. Put them together in one ${jF}.`] : []
+     return PV > 1 ? [`${XV} is in the code ${PV} times, so only the last one runs. Put them together in one ${XV}.`] : []
```

#### 656. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12566` → after: `L12660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12660) · [Before (L12566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12566)

```diff
-       const HF = null !== (jF = null === (pF = WF[FF]) || void 0 === pF ? void 0 : pF.trim()) && void 0 !== jF ? jF : "";
+       const tV = null !== (XV = null === (PV = IV[VV]) || void 0 === PV ? void 0 : PV.trim()) && void 0 !== XV ? XV : "";
```

#### 657. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12569` → after: `L12663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12663) · [Before (L12569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12569)

```diff
-         text: HF.length > 50 ? `${HF.slice(0,47)}...` : HF
+         text: tV.length > 50 ? `${tV.slice(0,47)}...` : tV
```

#### 658. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12577` → after: `L12671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12671) · [Before (L12577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12577)

```diff
-       jF = new RegExp(`^(?:async\\s+)?function\\s*\\*?\\s*${FF}\\s*\\(|^${FF}\\s*=`),
+       XV = new RegExp(`^(?:async\\s+)?function\\s*\\*?\\s*${VV}\\s*\\(|^${VV}\\s*=`),
```

#### 659. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12581` → after: `L12675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12675) · [Before (L12581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12581)

```diff
-   const CF = null !== (pF = null === (HF = /"([^"]+)"/.exec(FF)) || void 0 === HF ? void 0 : HF[1]) && void 0 !== pF ? pF : null === (oF = /^api\.[\w$]+/.exec(FF)) || void 0 === oF ? void 0 : oF[0];
+   const ZV = null !== (PV = null === (tV = /"([^"]+)"/.exec(VV)) || void 0 === tV ? void 0 : tV[1]) && void 0 !== PV ? PV : null === (pV = /^api\.[\w$]+/.exec(VV)) || void 0 === pV ? void 0 : pV[0];
```

#### 660. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12585` → after: `L12679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12679) · [Before (L12585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12585)

```diff
-     iF = null !== (vF = gF.find((FF => !qF.has(WF[FF])))) && void 0 !== vF ? vF : gF[0];
+     kV = null !== (fV = bV.find((VV => !cV.has(IV[VV])))) && void 0 !== fV ? fV : bV[0];
```

#### 661. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12630` → after: `L12724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12724) · [Before (L12630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12630)

```diff
-     return [`Line ${jF.getLineAndCharacterOfPosition(FF.at).line+1} uses "CONFIG.${FF.name}", but CONFIG has no ${FF.name}, so it is undefined there. Add ${FF.name} to CONFIG.`]
+     return [`Line ${XV.getLineAndCharacterOfPosition(VV.at).line+1} uses "CONFIG.${VV.name}", but CONFIG has no ${VV.name}, so it is undefined there. Add ${VV.name} to CONFIG.`]
```

#### 662. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12670` → after: `L12764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12764) · [Before (L12670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12670)

```diff
-           pF(null !== (FF = oF.error) && void 0 !== FF ? FF : new Error("IndexedDB didn't open"))
+           PV(null !== (VV = pV.error) && void 0 !== VV ? VV : new Error("IndexedDB didn't open"))
```

#### 663. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12719` → after: `L12813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12813) · [Before (L12719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12719)

```diff
-           KF = pF(void 0 === zF.result ? HF : zF.result), tF.put(KF, jF)
+           gV = PV(void 0 === jV.result ? tV : jV.result), SV.put(gV, XV)
```

#### 664. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12723` → after: `L12817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12817) · [Before (L12723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12723)

```diff
-   }(Fz.f),
+   }(tj.i),
```

#### 665. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12726` → after: `L12820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12820) · [Before (L12726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12726)

```diff
-       this.store = FF, this.signal = jF, this.Wq = new Map
+       this.store = VV, this.signal = XV, this.Pc = new Map
```

#### 666. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12733-L12734` → after: `L12827-L12828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12827-L12828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12827-L12828) · [Before (L12733-L12734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12733-L12734)

```diff
-         this.Wq.set(FF, HF), HF.then(jF)
-       }))) && void 0 !== pF ? pF : () => {}
+         this.Pc.set(VV, tV), tV.then(XV)
+       }))) && void 0 !== PV ? PV : () => {}
```

#### 667. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12763` → after: `L12857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12857) · [Before (L12763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12763)

```diff
-       this.Wq.set(FF, WF.then((FF => {
+       this.Pc.set(VV, IV.then((VV => {
```

#### 668. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12782` → after: `L12876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12876) · [Before (L12782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12782)

```diff
-       this.Wq.set(FF, HF.then((FF => {
+       this.Pc.set(VV, tV.then((VV => {
```

#### 669. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12799` → after: `L12893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12893) · [Before (L12799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12799)

```diff
-           snapshots: await this.store.update(this.storeKey(FF), (FF => jF(Wz(FF) ? FF : null))),
+           snapshots: await this.store.update(this.storeKey(VV), (VV => XV(jj(VV) ? VV : null))),
```

#### 670. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12810` → after: `L12904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12904) · [Before (L12810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12810)

```diff
-       return this.store.getItem(this.storeKey(FF)).then((FF => Wz(FF) ? FF : null)).catch((() => null))
+       return this.store.getItem(this.storeKey(VV)).then((VV => jj(VV) ? VV : null)).catch((() => null))
```

#### 671. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12813-L12814` → after: `L12907-L12908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12907-L12908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12907-L12908) · [Before (L12813-L12814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12813-L12814)

```diff
-       let jF = this.Wq.get(FF);
-       return jF || (jF = this.store.getItem(this.storeKey(FF)).then((FF => Wz(FF) ? FF : [])).catch((() => [])), this.Wq.set(FF, jF)), jF
+       let XV = this.Pc.get(VV);
+       return XV || (XV = this.store.getItem(this.storeKey(VV)).then((VV => jj(VV) ? VV : [])).catch((() => [])), this.Pc.set(VV, XV)), XV
```

#### 672. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12817` → after: `L12911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12911) · [Before (L12817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12817)

```diff
-       return `worldCodeAiHistory:${FF}`
+       return `worldCodeAiHistory:${VV}`
```

#### 673. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12822` → after: `L12916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12916) · [Before (L12822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12822)

```diff
-       this.store = FF, this.signal = jF, this.Wq = new Map
+       this.store = VV, this.signal = XV, this.Pc = new Map
```

#### 674. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12830` → after: `L12924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12924) · [Before (L12830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12830)

```diff
-           return null !== (pF = await this.read(FF)) && void 0 !== pF ? pF : jF
+           return null !== (PV = await this.read(VV)) && void 0 !== PV ? PV : XV
```

#### 675. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12832-L12833` → after: `L12926-L12927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12926-L12927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12926-L12927) · [Before (L12832-L12833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12832-L12833)

```diff
-         this.Wq.set(FF, HF), HF.then(jF)
-       }))) && void 0 !== pF ? pF : () => {}
+         this.Pc.set(VV, tV), tV.then(XV)
+       }))) && void 0 !== PV ? PV : () => {}
```

#### 676. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12839` → after: `L12933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12933) · [Before (L12839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12839)

```diff
-       return this.update(FF, (FF => FF.includes(jF) || FF.length >= 8 ? FF : [...FF, jF]))
+       return this.update(VV, (VV => VV.includes(XV) || VV.length >= 8 ? VV : [...VV, XV]))
```

#### 677. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12851` → after: `L12945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12945) · [Before (L12851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12851)

```diff
-         const oF = jF(null !== (HF = await this.read(FF)) && void 0 !== HF ? HF : pF);
+         const pV = XV(null !== (tV = await this.read(VV)) && void 0 !== tV ? tV : PV);
```

#### 678. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12854` → after: `L12948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12948) · [Before (L12854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12854)

```diff
-       this.Wq.set(FF, HF);
+       this.Pc.set(VV, tV);
```

#### 679. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12862-L12863` → after: `L12956-L12957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12956-L12957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12956-L12957) · [Before (L12862-L12863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12862-L12863)

```diff
-       let jF = this.Wq.get(FF);
-       return jF || (jF = this.read(FF).then((FF => null !== FF && void 0 !== FF ? FF : [])), this.Wq.set(FF, jF)), jF
+       let XV = this.Pc.get(VV);
+       return XV || (XV = this.read(VV).then((VV => null !== VV && void 0 !== VV ? VV : [])), this.Pc.set(VV, XV)), XV
```

#### 680. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12866` → after: `L12960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12960) · [Before (L12866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12866)

```diff
-       return `worldCodeAiNotes:${FF}`
+       return `worldCodeAiNotes:${VV}`
```

#### 681. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12875` → after: `L12969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12969) · [Before (L12875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12875)

```diff
-     const oF = FF => lF.d.find((jF => jF.id === FF)),
+     const pV = VV => LV.e.find((XV => XV.id === VV)),
```

#### 682. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12878` → after: `L12972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12972) · [Before (L12878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12878)

```diff
-         return null !== (jF = null === (pF = oF(FF)) || void 0 === pF ? void 0 : pF.content) && void 0 !== jF ? jF : ""
+         return null !== (XV = null === (PV = pV(VV)) || void 0 === PV ? void 0 : PV.content) && void 0 !== XV ? XV : ""
```

#### 683. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12886-L12887` → after: `L12980-L12981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR12980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L12980-L12981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L12980-L12981) · [Before (L12886-L12887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12886-L12887)

```diff
-       itemNames: null !== (FF = null === (jF = oF("itemNames")) || void 0 === jF ? void 0 : jF.raw) && void 0 !== FF ? FF : "",
-       blockNames: null !== (pF = null === (HF = oF("blockNames")) || void 0 === HF ? void 0 : HF.raw) && void 0 !== pF ? pF : "",
+       itemNames: null !== (VV = null === (XV = pV("itemNames")) || void 0 === XV ? void 0 : XV.raw) && void 0 !== VV ? VV : "",
+       blockNames: null !== (PV = null === (tV = pV("blockNames")) || void 0 === tV ? void 0 : tV.raw) && void 0 !== PV ? PV : "",
```

#### 684. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12953` → after: `L13047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13047) · [Before (L12953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12953)

```diff
-   return `They asked: "${FF}"\nYour last answer wrote this for ${jF}, but you hadn't seen that file, so it didn't go in. ${jF} is open now, its code above. Put your code into it, keeping everything it already has and changing only what the request needs:\n\`\`\`js\n${pF.replace(/ … [truncated]
+   return `They asked: "${VV}"\nYour last answer wrote this for ${XV}, but you hadn't seen that file, so it didn't go in. ${XV} is open now, its code above. Put your code into it, keeping everything it already has and changing only what the request needs:\n\`\`\`js\n${PV.replace(/ … [truncated]
```

#### 685. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12973` → after: `L13067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13067) · [Before (L12973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12973)

```diff
-   return Object.entries(null !== (pF = FF.leftFiles) && void 0 !== pF ? pF : {}).every((FF => {
+   return Object.entries(null !== (PV = VV.leftFiles) && void 0 !== PV ? PV : {}).every((VV => {
```

#### 686. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12976` → after: `L13070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13070) · [Before (L12976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12976)

```diff
-     return (null !== (pF = jF[HF]) && void 0 !== pF ? pF : "") === oF
+     return (null !== (PV = XV[tV]) && void 0 !== PV ? PV : "") === pV
```

#### 687. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L12985-L12986` → after: `L13079-L13080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13079-L13080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13079-L13080) · [Before (L12985-L12986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L12985-L12986)

```diff
-     return pF.length > 0 && pF.every((FF => void 0 !== FF && (void 0 === jF || jF.some((jF => iK(jF, [FF]) !== jF))))) ? pF : void 0
-   }(null !== (jF = FF.warnings) && void 0 !== jF ? jF : [], FF.changes.map((FF => FF.after)))
+     return PV.length > 0 && PV.every((VV => void 0 !== VV && (void 0 === XV || XV.some((XV => wg(XV, [VV]) !== XV))))) ? PV : void 0
+   }(null !== (XV = VV.warnings) && void 0 !== XV ? XV : [], VV.changes.map((VV => VV.after)))
```

#### 688. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13012` → after: `L13106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13106) · [Before (L13012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13012)

```diff
-     fF = null !== (jF = gF.warnings) && void 0 !== jF ? jF : [],
+     zV = null !== (XV = bV.warnings) && void 0 !== XV ? XV : [],
```

#### 689. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13015` → after: `L13109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13109) · [Before (L13015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13015)

```diff
-     EF = null !== (pF = null === (oF = gF.swappedTo) || void 0 === oF ? void 0 : oF[0]) && void 0 !== pF ? pF : aF ? null !== (KF = null === (zF = /"([^"]+)"/.exec(fF[0])) || void 0 === zF ? void 0 : zF[1]) && void 0 !== KF ? KF : null === (CF = /^api\.[\w$]+/.exec(fF[0])) || voi … [truncated]
+     DV = null !== (PV = null === (pV = bV.swappedTo) || void 0 === pV ? void 0 : pV[0]) && void 0 !== PV ? PV : uV ? null !== (gV = null === (jV = /"([^"]+)"/.exec(zV[0])) || void 0 === jV ? void 0 : jV[1]) && void 0 !== gV ? gV : null === (ZV = /^api\.[\w$]+/.exec(zV[0])) || voi … [truncated]
```

#### 690. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13020` → after: `L13114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13114) · [Before (L13020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13020)

```diff
-       return new Map((null !== (FF = gF.warnings) && void 0 !== FF ? FF : []).map((FF => [FF, 1 === gF.changes.length && jF ? iq(FF, jF) : void 0])))
+       return new Map((null !== (VV = bV.warnings) && void 0 !== VV ? VV : []).map((VV => [VV, 1 === bV.changes.length && XV ? wc(VV, XV) : void 0])))
```

#### 691. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13024` → after: `L13118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13118) · [Before (L13024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13024)

```diff
-       return null !== (jF = null === (pF = nF.get(FF)) || void 0 === pF ? void 0 : pF.line) && void 0 !== jF ? jF : FF
+       return null !== (XV = null === (PV = QV.get(VV)) || void 0 === PV ? void 0 : PV.line) && void 0 !== XV ? XV : VV
```

#### 692. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13033` → after: `L13127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13127) · [Before (L13033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13033)

```diff
-     GF((FF => 0 === FF.size ? FF : new Set))
+     JV((VV => 0 === VV.size ? VV : new Set))
```

#### 693. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13045` → after: `L13139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13139) · [Before (L13045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13045)

```diff
-         const pF = new Set((null !== (jF = cF.get(FF.path)) && void 0 !== jF ? jF : []).filter((jF => !eF.has(`${FF.path}:${jF.index}`))).map((FF => FF.index))),
+         const PV = new Set((null !== (XV = MV.get(VV.path)) && void 0 !== XV ? XV : []).filter((XV => !GV.has(`${VV.path}:${XV.index}`))).map((VV => VV.index))),
```

#### 694. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13051` → after: `L13145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13145) · [Before (L13051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13051)

```diff
-             return `${HF.join("\n")}${oF}`
+             return `${tV.join("\n")}${pV}`
```

#### 695. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13073` → after: `L13167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13167) · [Before (L13073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13073)

```diff
-       title: Hj ? `Editing code: ${oj}` : `Code change: ${oj}`,
+       title: tX ? `Editing code: ${pX}` : `Code change: ${pX}`,
```

#### 696. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13093` → after: `L13187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13187) · [Before (L13093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13093)

```diff
-           }(jj ? null !== (jF = jj.find((jF => jF.path === FF.path))) && void 0 !== jF ? jF : {
+           }(XX ? null !== (XV = XX.find((XV => XV.path === VV.path))) && void 0 !== XV ? XV : {
```

#### 697. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13096` → after: `L13190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13190) · [Before (L13096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13096)

```diff
-           } : FF), vF = null !== (pF = cF.get(FF.path)) && void 0 !== pF ? pF : [], tF = "offered" !== IF && "applied" !== IF || "" === FF.before ? [] : function(FF, jF) {
+           } : VV), fV = null !== (PV = MV.get(VV.path)) && void 0 !== PV ? PV : [], SV = "offered" !== rV && "applied" !== rV || "" === VV.before ? [] : function(VV, XV) {
```

#### 698. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13109` → after: `L13203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13203) · [Before (L13109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13109)

```diff
-                 children: 1 === HF ? "1 line added" : `${HF} lines added`
+                 children: 1 === tV ? "1 line added" : `${tV} lines added`
```

#### 699. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13117-L13119` → after: `L13211-L13213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13211-L13213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13211-L13213) · [Before (L13117-L13119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13117-L13119)

```diff
-                 const pF = `${FF.path}:${jF.index}`,
-                   HF = [jF.added.length > 0 ? `+${jF.added.length}` : "", jF.removed.length > 0 ? `\u2212${jF.removed.length}` : ""].filter(Boolean).join(" "),
-                   oF = [jF.added.length > 0 ? `${jF.added.length} ${1===jF.added.length?"line":"lines"} added` : "", jF.removed.length > 0 ? `${jF.removed.length} taken out` : ""].filter(Boolean).join(", ");
+                 const PV = `${VV.path}:${XV.index}`,
+                   tV = [XV.added.length > 0 ? `+${XV.added.length}` : "", XV.removed.length > 0 ? `\u2212${XV.removed.length}` : ""].filter(Boolean).join(" "),
+                   pV = [XV.added.length > 0 ? `${XV.added.length} ${1===XV.added.length?"line":"lines"} added` : "", XV.removed.length > 0 ? `${XV.removed.length} taken out` : ""].filter(Boolean).join(", ");
```

#### 700. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13145` → after: `L13239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13239) · [Before (L13145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13145)

```diff
-                       children: `${HF} ${jF.added.length+jF.removed.length===1?"line":"lines"}`
+                       children: `${tV} ${XV.added.length+XV.removed.length===1?"line":"lines"}`
```

#### 701. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13161` → after: `L13255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13255) · [Before (L13161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13161)

```diff
-               children: kF ? `Hide the ${vF.length} parts` : `Show the ${vF.length} parts that went in`
+               children: xV ? `Hide the ${fV.length} parts` : `Show the ${fV.length} parts that went in`
```

#### 702. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13174` → after: `L13268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13268) · [Before (L13174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13174)

```diff
-               }, `${FF.path}:${jF.index}`)))
+               }, `${VV.path}:${XV.index}`)))
```

#### 703. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13184` → after: `L13278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13278) · [Before (L13184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13184)

```diff
-                 const pF = null !== (jF = Ez(FF)) && void 0 !== jF ? jF : rz(FF);
+                 const PV = null !== (XV = oj(VV)) && void 0 !== XV ? XV : mj(VV);
```

#### 704. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13186` → after: `L13280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13280) · [Before (L13186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13186)

```diff
-               })).join(", "), tF.length > 6 ? ` and ${tF.length-6} more` : "", ".", " ", (0, WF.jsx)("code", {
+               })).join(", "), SV.length > 6 ? ` and ${SV.length-6} more` : "", ".", " ", (0, IV.jsx)("code", {
```

#### 705. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13211-L13212` → after: `L13305-L13306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13305-L13306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13305-L13306) · [Before (L13211-L13212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13211-L13212)

```diff
-           children: dF ? 1 === BF ? `${AF?`Line ${AF.line}`:"This line"} ${VF?"will":"would"} never work:` : `${BF} lines ${VF?"will":"would"} never work:` : 1 === BF ? `${AF?`Line ${AF.line}`:"This line"} ${VF?"will":"would"} break:` : `${BF} lines ${VF?"will":"would"} break:`
-         }), (LF ? fF : fF.slice(0, 1)).map(((FF, jF, pF) => {
+           children: BV ? 1 === oV ? `${hV?`Line ${hV.line}`:"This line"} ${vV?"will":"would"} never work:` : `${oV} lines ${vV?"will":"would"} never work:` : 1 === oV ? `${hV?`Line ${hV.line}`:"This line"} ${vV?"will":"would"} break:` : `${oV} lines ${vV?"will":"would"} break:`
+         }), (aV ? zV : zV.slice(0, 1)).map(((VV, XV, PV) => {
```

#### 706. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13219` → after: `L13313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13313) · [Before (L13219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13219)

```diff
-               children: [BF > 1 && `Line ${vF.line}: `, (0, WF.jsx)("code", {
+               children: [oV > 1 && `Line ${fV.line}: `, (0, IV.jsx)("code", {
```

#### 707. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13223` → after: `L13317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13317) · [Before (L13223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13223)

```diff
-               children: !vF || 1 !== BF && sq(FF) ? FF : Zq(FF)
+               children: !fV || 1 !== oV && ec(VV) ? VV : sc(VV)
```

#### 708. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13246` → after: `L13340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13340) · [Before (L13246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13246)

```diff
-         children: QF ? QF.codeBlock ? "Apply in that code block" : "Apply in World Code" : rF && Fj < uF ? `Apply ${Fj} of ${uF} changes` : aF ? "Apply anyway" : "Apply to my code"
+         children: FV ? FV.codeBlock ? "Apply in that code block" : "Apply in World Code" : yV && VX < AV ? `Apply ${VX} of ${AV} changes` : uV ? "Apply anyway" : "Apply to my code"
```

#### 709. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13361` → after: `L13455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13455) · [Before (L13361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13361)

```diff
-       title: HF ? "That change didn't work, so your code is the same." : 1 === pF.length ? "One part didn't work, so it's left out." : `${pF.length} parts didn't work, so they're left out.`,
+       title: tV ? "That change didn't work, so your code is the same." : 1 === PV.length ? "One part didn't work, so it's left out." : `${PV.length} parts didn't work, so they're left out.`,
```

#### 710. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13369` → after: `L13463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13463) · [Before (L13369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13369)

```diff
-           children: zF.text.split("\n").length > 4 ? `${zF.text.split("\n").slice(0,4).join("\n")}\n\u2026` : zF.text
+           children: jV.text.split("\n").length > 4 ? `${jV.text.split("\n").slice(0,4).join("\n")}\n\u2026` : jV.text
```

#### 711. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13423` → after: `L13517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13517) · [Before (L13423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13423)

```diff
-         return `Not answered: ${HF} didn't accept your key.`;
+         return `Not answered: ${tV} didn't accept your key.`;
```

#### 712. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13425` → after: `L13519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13519) · [Before (L13425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13425)

```diff
-         return `Not answered: ${HF} couldn't find ${pF}.`;
+         return `Not answered: ${tV} couldn't find ${PV}.`;
```

#### 713. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13427` → after: `L13521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13521) · [Before (L13427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13427)

```diff
-         return `Not answered: ${HF} stopped your key for now.`;
+         return `Not answered: ${tV} stopped your key for now.`;
```

#### 714. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13429` → after: `L13523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13523) · [Before (L13429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13429)

```diff
-         return `Not answered: too many requests to ${pF}.`;
+         return `Not answered: too many requests to ${PV}.`;
```

#### 715. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13431` → after: `L13525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13525) · [Before (L13431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13431)

```diff
-         return `Not answered: ${pF} took too long.`;
+         return `Not answered: ${PV} took too long.`;
```

#### 716. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13433` → after: `L13527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13527) · [Before (L13433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13433)

```diff
-         return `Not answered: couldn't reach ${HF}.`;
+         return `Not answered: couldn't reach ${tV}.`;
```

#### 717. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13435` → after: `L13529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13529) · [Before (L13435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13435)

```diff
-         return `Not answered: ${HF} doesn't work from where you are.`;
+         return `Not answered: ${tV} doesn't work from where you are.`;
```

#### 718. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13439` → after: `L13533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13533) · [Before (L13439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13439)

```diff
-         return `Not answered: ${pF} couldn't be used.`
+         return `Not answered: ${PV} couldn't be used.`
```

#### 719. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13446` → after: `L13540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13540) · [Before (L13446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13446)

```diff
-   return `Add this to my World Code:\n\`\`\`js\n${FF.join("\n").replace(/\s*$/,"\n")}\`\`\``
+   return `Add this to my World Code:\n\`\`\`js\n${VV.join("\n").replace(/\s*$/,"\n")}\`\`\``
```

#### 720. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13451` → after: `L13545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13545) · [Before (L13451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13451)

```diff
-   return `${Math.floor(jF/60)}:${String(jF%60).padStart(2,"0")}`
+   return `${Math.floor(XV/60)}:${String(XV%60).padStart(2,"0")}`
```

#### 721. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13459` → after: `L13553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13553) · [Before (L13459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13459)

```diff
-   return FF.keyModel ? `${FF.keyModel} is answering with your key.` : FF.isSuperBot ? `${xW} is answering from your usage.` : jF - FF.startedAt > 6e4 ? "Lots of people are asking Bot.xd, so this can take a few minutes." : MC(pF, FF.model)
+   return VV.keyModel ? `${VV.keyModel} is answering with your key.` : VV.isSuperBot ? `${DI} is answering from your usage.` : XV - VV.startedAt > 6e4 ? "Lots of people are asking Bot.xd, so this can take a few minutes." : iZ(PV, VV.model)
```

#### 722. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13470` → after: `L13564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13564) · [Before (L13470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13470)

```diff
-     children: (oF = !jF.skipsSafetyCheck, oF ? sC : sC.filter((FF => "Safety check" !== FF))).map(((FF, jF) => (0, WF.jsx)("li", {
+     children: (pV = !XV.skipsSafetyCheck, pV ? eZ : eZ.filter((VV => "Safety check" !== VV))).map(((VV, XV) => (0, IV.jsx)("li", {
```

#### 723. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13472` → after: `L13566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13566) · [Before (L13472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13472)

```diff
-       children: jF < pF ? `\u2713 ${FF}` : FF
+       children: XV < PV ? `\u2713 ${VV}` : VV
```

#### 724. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13517` → after: `L13611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13611) · [Before (L13517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13517)

```diff
-         const jF = "function" === typeof FF ? FF : () => FF;
+         const XV = "function" === typeof VV ? VV : () => VV;
```

#### 725. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13523` → after: `L13617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13617) · [Before (L13523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13523)

```diff
-     const [Kj, zj] = (0, HF.useState)(null), [qj, gj] = (0, HF.useState)([]), [ij, lj] = (0, HF.useState)(!1), [sj, Zj] = (0, HF.useState)([]), [yj, Jj] = (0, HF.useState)(!1), [Rj, Dj] = (0, HF.useState)(!1), [hj, bj] = (0, HF.useState)(null), [Oj, Yj] = (0, HF.useState)(!1), [X … [truncated]
+     const [gX, jX] = (0, tV.useState)(null), [cX, bX] = (0, tV.useState)([]), [kX, LX] = (0, tV.useState)(!1), [TX, wX] = (0, tV.useState)([]), [nX, eX] = (0, tV.useState)(!1), [sX, YX] = (0, tV.useState)(!1), [UX, CX] = (0, tV.useState)(null), [lX, EX] = (0, tV.useState)(!1), [O … [truncated]
```

#### 726. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13526` → after: `L13620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13620) · [Before (L13526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13526)

```diff
-         const jF = JSON.parse(null !== (FF = localStorage.getItem(IC)) && void 0 !== FF ? FF : "{}");
+         const XV = JSON.parse(null !== (VV = localStorage.getItem(aZ)) && void 0 !== VV ? VV : "{}");
```

#### 727. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13543` → after: `L13637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13637) · [Before (L13543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13543)

```diff
-       [wj, cj] = (0, HF.useState)(null !== (jF = pj.dismissedErrorCounts.get(BF.key)) && void 0 !== jF ? jF : 0),
+       [RX, MX] = (0, tV.useState)(null !== (XV = PX.dismissedErrorCounts.get(oV.key)) && void 0 !== XV ? XV : 0),
```

#### 728. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13551-L13552` → after: `L13645-L13646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13645-L13646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13645-L13646) · [Before (L13551-L13552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13551-L13552)

```diff
-       Wp = (0, Hz.s)(AF),
-       tp = null !== op && void 0 !== op ? op : null === Wp || void 0 === Wp ? void 0 : Wp.entryId,
+       IP = (0, Ij.x)(hV),
+       SP = null !== pP && void 0 !== pP ? pP : null === IP || void 0 === IP ? void 0 : IP.entryId,
```

#### 729. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13604` → after: `L13698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13698) · [Before (L13604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13604)

```diff
-           oF = Math.max(oF, Math.min(WF, jF ? HF(jF) - pF : HF(KF)))
+           pV = Math.max(pV, Math.min(IV, XV ? tV(XV) - PV : tV(gV)))
```

#### 730. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13629` → after: `L13723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13723) · [Before (L13629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13629)

```diff
-         }(), fK.e.close()
+         }(), Dg.c.close()
```

#### 731. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13667` → after: `L13761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13761) · [Before (L13667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13667)

```diff
-     const hp = null !== (oF = null === (KF = Hj.findLast((FF => FF.target.key === BF.key))) || void 0 === KF ? void 0 : KF.retryAt) && void 0 !== oF ? oF : 0,
+     const UP = null !== (pV = null === (gV = tX.findLast((VV => VV.target.key === oV.key))) || void 0 === gV ? void 0 : gV.retryAt) && void 0 !== pV ? pV : 0,
```

#### 732. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13696` → after: `L13790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13790) · [Before (L13696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13696)

```diff
-         return null !== (pF = HF) && void 0 !== pF ? pF : ut(FF)
+         return null !== (PV = tV) && void 0 !== PV ? PV : HS(VV)
```

#### 733. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13736` → after: `L13830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13830) · [Before (L13736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13736)

```diff
-           about: WF = (null !== jF && void 0 !== jF ? jF : FF.trim()),
+           about: IV = (null !== XV && void 0 !== XV ? XV : VV.trim()),
```

#### 734. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13756` → after: `L13850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13850) · [Before (L13756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13756)

```diff
-         const mF = null !== iF && void 0 !== iF ? iF : Oj && !qF && void 0 === lF && void 0 === yF,
+         const KV = null !== kV && void 0 !== kV ? kV : lX && !cV && void 0 === LV && void 0 === nV,
```

#### 735. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13760` → after: `L13854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13854) · [Before (L13760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13760)

```diff
-           aF = fF && !sF.k.get(),
+           uV = zV && !TV.f.get(),
```

#### 736. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13763` → after: `L13857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13857) · [Before (L13763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13763)

```diff
-           dF = !!EF || fK.f.get();
+           BV = !!DV || Dg.e.get();
```

#### 737. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13773` → after: `L13867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13867) · [Before (L13773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13773)

```diff
-               } = await Promise.resolve().then((() => pF(1571)));
+               } = await Promise.resolve().then((() => PV(1634)));
```

#### 738. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13779` → after: `L13873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13873) · [Before (L13779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13779)

```diff
-                 middleScreenPopupContainerClassName: Jv.b
+                 middleScreenPopupContainerClassName: Uf.c
```

#### 739. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13791` → after: `L13885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13885) · [Before (L13791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13791)

```diff
-         const AF = null !== (HF = null !== OF && void 0 !== OF ? OF : null === YF || void 0 === YF ? void 0 : YF.openPath) && void 0 !== HF ? HF : TF;
+         const hV = null !== (tV = null !== lV && void 0 !== lV ? lV : null === EV || void 0 === EV ? void 0 : EV.openPath) && void 0 !== tV ? tV : dV;
```

#### 740. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13803` → after: `L13897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13897) · [Before (L13803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13803)

```diff
-           kF = (rF < 0 ? Hj : Hj.slice(0, rF)).filter((FF => !FF.isNotice && !FF.leftOut && Qp(FF) && (aF || !FF.isUnchecked))).slice(-4).map((FF => ({
+           xV = (yV < 0 ? tX : tX.slice(0, yV)).filter((VV => !VV.isNotice && !VV.leftOut && FP(VV) && (uV || !VV.isUnchecked))).slice(-4).map((VV => ({
```

#### 741. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13805` → after: `L13899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13899) · [Before (L13805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13805)

```diff
-             text: FF.question ? `${FF.text}\n${FF.question.question}` : FF.text
+             text: VV.question ? `${VV.text}\n${VV.question.question}` : VV.text
```

#### 742. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13808` → after: `L13902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13902) · [Before (L13808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13808)

```diff
-           NF = void 0 === zF ? void 0 === jF ? QF : void 0 : null !== zF && void 0 !== zF ? zF : void 0,
+           mV = void 0 === jV ? void 0 === XV ? FV : void 0 : null !== jV && void 0 !== jV ? jV : void 0,
```

#### 743. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13811` → after: `L13905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13905) · [Before (L13811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13811)

```diff
-           vj = jj ? oj : void 0;
+           fX = XX ? pX : void 0;
```

#### 744. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13824` → after: `L13918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13918) · [Before (L13824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13824)

```diff
-             text: FF ? QF : null !== jF && void 0 !== jF ? jF : QF,
+             text: VV ? FV : null !== XV && void 0 !== XV ? XV : FV,
```

#### 745. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13869` → after: `L13963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13963) · [Before (L13869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13869)

```diff
-           text: `${MF?PK(MF):uF?xW:"Bot.xd"} can't be used without the safety check.`,
+           text: `${WV?Xj(WV):AV?DI:"Bot.xd"} can't be used without the safety check.`,
```

#### 746. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13875` → after: `L13969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR13969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L13969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L13969) · [Before (L13875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13875)

```diff
-           chatGpt: null !== (lj = gj.chatGpt) && void 0 !== lj ? lj : ij ? {
+           chatGpt: null !== (LX = bX.chatGpt) && void 0 !== LX ? LX : kX ? {
```

#### 747. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13920` → after: `L14014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14014) · [Before (L13920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13920)

```diff
-             gF = null !== (Rj = null === YF || void 0 === YF ? void 0 : YF.files) && void 0 !== Rj ? Rj : Zp.current,
+             bV = null !== (sX = null === EV || void 0 === EV ? void 0 : EV.files) && void 0 !== sX ? sX : wP.current,
```

#### 748. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13940` → after: `L14034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14034) · [Before (L13940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13940)

```diff
-                 outline: (fj = Cj(iF, new Set(Mq().callbackNames())), [fj.callbacks.length > 0 ? `Callbacks: ${fj.callbacks.join(", ")}` : "", fj.commands.length > 0 ? `Commands: ${fj.commands.join(", ")}` : "", fj.functions.length > 0 ? `Functions: ${fj.functions.join(", ")}` :  … [truncated]
+                 outline: (zX = ZX(kV, new Set(ic().callbackNames())), [zX.callbacks.length > 0 ? `Callbacks: ${zX.callbacks.join(", ")}` : "", zX.commands.length > 0 ? `Commands: ${zX.commands.join(", ")}` : "", zX.functions.length > 0 ? `Functions: ${zX.functions.join(", ")}` :  … [truncated]
```

#### 749. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13976-L13977` → after: `L14070-L14071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14070-L14071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14070-L14071) · [Before (L13976-L13977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13976-L13977)

```diff
-               const pF = `${FF.format} ${FF.nativeTools}`,
-                 HF = null !== (jF = XF.get(pF)) && void 0 !== jF ? jF : Uo(Mq(), sF, FF);
+               const PV = `${VV.format} ${VV.nativeTools}`,
+                 tV = null !== (XV = OV.get(PV)) && void 0 !== XV ? XV : Jp(ic(), TV, VV);
```

#### 750. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13981` → after: `L14075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14075) · [Before (L13981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13981)

```diff
-             BF = (Lj = null === (Dj = nW.getState().status) || void 0 === Dj ? void 0 : Dj.provider, fW[null !== Lj && void 0 !== Lj ? Lj : "ovh"]),
+             oV = (aX = null === (YX = GI.getState().status) || void 0 === YX ? void 0 : YX.provider, BI[null !== aX && void 0 !== aX ? aX : "ovh"]),
```

#### 751. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13988` → after: `L14082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14082) · [Before (L13988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13988)

```diff
-                 text: "unsafe" === FF.safety ? (jF = FF.categories, jF.length > 0 ? `That answer was flagged for: ${yC(jF)}, so it isn't shown. Try again, or ask in a different way.` : "That answer didn't pass Bloxd's safety check, so it isn't shown. Try again, or ask in a differ … [truncated]
+                 text: "unsafe" === VV.safety ? (XV = VV.categories, XV.length > 0 ? `That answer was flagged for: ${YZ(XV)}, so it isn't shown. Try again, or ask in a different way.` : "That answer didn't pass Bloxd's safety check, so it isn't shown. Try again, or ask in a differ … [truncated]
```

#### 752. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L13997` → after: `L14091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14091) · [Before (L13997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L13997)

```diff
-               const HF = "superBotXd" === FF ? BF : Ct,
+               const tV = "superBotXd" === VV ? oV : LS,
```

#### 753. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14006` → after: `L14100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14100) · [Before (L14006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14006)

```diff
-               const vF = rF < 0 ? Hj : Hj.slice(0, rF),
+               const fV = yV < 0 ? tX : tX.slice(0, yV),
```

#### 754. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14017` → after: `L14111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14111) · [Before (L14017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14017)

```diff
-                     format: null !== (jF = FF.callFormat) && void 0 !== jF ? jF : "simple",
+                     format: null !== (XV = VV.callFormat) && void 0 !== XV ? XV : "simple",
```

#### 755. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14026` → after: `L14120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14120) · [Before (L14026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14026)

```diff
-                   VZ: Uo(Mq(), sF, iF, {
+                   Yw: Jp(ic(), TV, kV, {
```

#### 756. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14028` → after: `L14122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14122) · [Before (L14028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14028)

```diff
-                     VZ: !0
+                     Yw: !0
```

#### 757. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14030` → after: `L14124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14124) · [Before (L14030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14030)

```diff
-                   toolResults: [...(null !== CF && void 0 !== CF ? CF : []).flatMap((FF => FF.call ? [{
+                   toolResults: [...(null !== ZV && void 0 !== ZV ? ZV : []).flatMap((VV => VV.call ? [{
```

#### 758. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14033` → after: `L14127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14127) · [Before (L14033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14033)

```diff
-                   }] : [])), ...(null !== (jF = sF.lookups) && void 0 !== jF ? jF : []).flatMap((FF => FF.call ? [{
+                   }] : [])), ...(null !== (XV = TV.lookups) && void 0 !== XV ? XV : []).flatMap((VV => VV.call ? [{
```

#### 759. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14035` → after: `L14129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14129) · [Before (L14035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14035)

```diff
-                     text: `${FF.about}:\n${FF.text}`
+                     text: `${VV.about}:\n${VV.text}`
```

#### 760. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14049` → after: `L14143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14143) · [Before (L14049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14049)

```diff
-                 console.warn(`AI Helper: ${HF.name} couldn't be reached`, DF), RF = {
+                 console.warn(`AI Helper: ${tV.name} couldn't be reached`, YV), sV = {
```

#### 761. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14083` → after: `L14177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14177) · [Before (L14083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14083)

```diff
-               content: (Tj = null === vj || void 0 === vj || null === (hj = vj.cutShort) || void 0 === hj ? void 0 : hj.cutCall, "Your answer was cut short. Continue exactly where you stopped, from the next character: don't repeat anything or start again, and add nothing before i … [truncated]
+               content: (dX = null === fX || void 0 === fX || null === (UX = fX.cutShort) || void 0 === UX ? void 0 : UX.cutCall, "Your answer was cut short. Continue exactly where you stopped, from the next character: don't repeat anything or start again, and add nothing before i … [truncated]
```

#### 762. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14109` → after: `L14203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14203) · [Before (L14109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14109)

```diff
-                 model: MF.name ? `${MF.name} \xb7 ${MF.model.name}` : MF.model.name
+                 model: WV.name ? `${WV.name} \xb7 ${WV.model.name}` : WV.model.name
```

#### 763. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14132` → after: `L14226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14226) · [Before (L14132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14132)

```diff
-               }, oj = null !== (bj = BF.callFormat) && void 0 !== bj ? bj : "simple", lj = {
+               }, pX = null !== (CX = oV.callFormat) && void 0 !== CX ? CX : "simple", LX = {
```

#### 764. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14156` → after: `L14250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14250) · [Before (L14156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14156)

```diff
-                   return !Number.isFinite(pF) || pF <= 0 ? FF : {
+                   return !Number.isFinite(PV) || PV <= 0 ? VV : {
```

#### 765. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14158` → after: `L14252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14252) · [Before (L14158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14158)

```diff
-                     [jF]: [...null !== (HF = FF[jF]) && void 0 !== HF ? HF : [], pF].slice(-10)
+                     [XV]: [...null !== (tV = VV[XV]) && void 0 !== tV ? tV : [], PV].slice(-10)
```

#### 766. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14165` → after: `L14259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14259) · [Before (L14165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14165)

```diff
-                 }(Mj.current), pj = jF, oj = null !== (Xj = Ct.callFormat) && void 0 !== Xj ? Xj : "simple", ij = {
+                 }(WX.current), PX = XV, pX = null !== (OX = LS.callFormat) && void 0 !== OX ? OX : "simple", kX = {
```

#### 767. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14174` → after: `L14268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14268) · [Before (L14174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14174)

```diff
-             Qj = Co(pj.answer, oj, iF, AF, Yj.callbackNames(), Fj ? ZF.e : void 0, Jj, new Set([xo(iF, AF, Fj), AF, ...hF, ...Object.keys(null !== DF && void 0 !== DF ? DF : {})].filter((FF => null !== FF))), Yj.realName),
+             FX = kp(PX.answer, pX, kV, hV, EX.callbackNames(), VX ? wV.e : void 0, eX, new Set([vp(kV, hV, VX), hV, ...UV, ...Object.keys(null !== YV && void 0 !== YV ? YV : {})].filter((VV => null !== VV))), EX.realName),
```

#### 768. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14211` → after: `L14305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14305) · [Before (L14211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14211)

```diff
-                 return null !== (jF = CK(FF)) && void 0 !== jF ? jF : []
+                 return null !== (XV = kg(VV)) && void 0 !== XV ? XV : []
```

#### 769. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14223` → after: `L14317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14317) · [Before (L14223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14223)

```diff
-               path: (0, ZF.k)(FF.path)
+               path: (0, wV.j)(VV.path)
```

#### 770. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14260` → after: `L14354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14354) · [Before (L14260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14260)

```diff
-                 failedEdits: [...(null !== CF && void 0 !== CF ? CF : []).map(hq), ...pp],
+                 failedEdits: [...(null !== ZV && void 0 !== ZV ? ZV : []).map(Ec), ...PP],
```

#### 771. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14276` → after: `L14370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14370) · [Before (L14276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14276)

```diff
-             Dp = () => ej.changes.length > 0 ? "Here's a change for your code." : Bj.length > 0 ? "This changes your World Code." : ej.worldCode.length > 0 ? "This needs World Code." : kj.length > 0 ? `I'll put it into ${kj.map((FF=>FF.path)).join(" and ")}.` : sp ? "Quick questi … [truncated]
+             YP = () => GX.changes.length > 0 ? "Here's a change for your code." : oX.length > 0 ? "This changes your World Code." : GX.worldCode.length > 0 ? "This needs World Code." : xX.length > 0 ? `I'll put it into ${xX.map((VV=>VV.path)).join(" and ")}.` : TP ? "Quick questi … [truncated]
```

#### 772. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14285-L14287` → after: `L14379-L14381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14379-L14381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14379-L14381) · [Before (L14285-L14287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14285-L14287)

```diff
-               failedEdits: jp.length > 0 ? jp : void 0,
-               question: null !== sp && void 0 !== sp ? sp : void 0,
-               askedFor: sp ? QF : void 0,
+               failedEdits: XP.length > 0 ? XP : void 0,
+               question: null !== TP && void 0 !== TP ? TP : void 0,
+               askedFor: TP ? FV : void 0,
```

#### 773. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14289` → after: `L14383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14383) · [Before (L14289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14289)

```diff
-               plan: gp.length > 0 ? gp : void 0,
+               plan: bP.length > 0 ? bP : void 0,
```

#### 774. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14343` → after: `L14437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14437) · [Before (L14343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14343)

```diff
-             text: (0, Hz.w)(Sj),
+             text: (0, Ij.E)(NX),
```

#### 775. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14383` → after: `L14477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14477) · [Before (L14383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14383)

```diff
-             }, nC.i);
+             }, qZ.g);
```

#### 776. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14431` → after: `L14525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14525) · [Before (L14431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14431)

```diff
-                 return `In a code block, they asked: "${FF}"\nThe code block's answer needs this part in World Code, which is open now, its code above. Put it in, keeping everything World Code already has: a callback it already defines is changed, with what it does kept, never de … [truncated]
+                 return `In a code block, they asked: "${VV}"\nThe code block's answer needs this part in World Code, which is open now, its code above. Put it in, keeping everything World Code already has: a callback it already defines is changed, with what it does kept, never de … [truncated]
```

#### 777. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14433-L14434` → after: `L14527-L14528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14527-L14528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14527-L14528) · [Before (L14433-L14434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14433-L14434)

```diff
-             HH(null !== pF && void 0 !== pF ? pF : jF ? function(FF) {
-               return `In a code block, they asked for this in World Code, which is open now: ${FF}`
+             Pt(null !== PV && void 0 !== PV ? PV : XV ? function(VV) {
+               return `In a code block, they asked for this in World Code, which is open now: ${VV}`
```

#### 778. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14440` → after: `L14534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14534) · [Before (L14440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14440)

```diff
-             }, Hp ? FF : void 0)
+             }, tP ? VV : void 0)
```

#### 779. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14445` → after: `L14539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14539) · [Before (L14445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14445)

```diff
-             FH(null !== FF && void 0 !== FF ? FF : ej.worldCode.length > 0 ? Hg(ej.worldCode) : "", {
+             mP(null !== VV && void 0 !== VV ? VV : GX.worldCode.length > 0 ? Ib(GX.worldCode) : "", {
```

#### 780. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14454` → after: `L14548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14548) · [Before (L14454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14454)

```diff
-               text: (0, Hz.G)(Gj),
+               text: (0, Ij.L)(JX),
```

#### 781. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14463` → after: `L14557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14557) · [Before (L14463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14463)

```diff
-               text: Hz.t,
+               text: Ij.B,
```

#### 782. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14488` → after: `L14582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14582) · [Before (L14488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14488)

```diff
-             ...gj.chatGpt ? gj : {}
+             ...bX.chatGpt ? bX : {}
```

#### 783. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14496` → after: `L14590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14590) · [Before (L14496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14496)

```diff
-               oF = null !== jF && void 0 !== jF ? jF : HF && "checkUnavailable" !== FF ? "Bot.xd doesn't seem to be working right now." : function(FF) {
+               pV = null !== XV && void 0 !== XV ? XV : tV && "checkUnavailable" !== VV ? "Bot.xd doesn't seem to be working right now." : function(VV) {
```

#### 784. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14515` → after: `L14609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14609) · [Before (L14515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14515)

```diff
-               text: null === pF ? oF : `${oF} ${pF}`,
+               text: null === PV ? pV : `${pV} ${PV}`,
```

#### 785. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14522` → after: `L14616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14616) · [Before (L14522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14522)

```diff
-               chatGpt: null !== (Qj = gj.chatGpt) && void 0 !== Qj ? Qj : HF ? {
+               chatGpt: null !== (FX = bX.chatGpt) && void 0 !== FX ? FX : tV ? {
```

#### 786. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14566` → after: `L14660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14660) · [Before (L14566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14566)

```diff
-         if (!jF && null !== dH && !sF.k.get() || null !== fK.f.get()) {
+         if (!XV && null !== Bt && !TV.f.get() || null !== Dg.e.get()) {
```

#### 787. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14586` → after: `L14680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14680) · [Before (L14586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14586)

```diff
-               const HF = null !== (pF = xH.askedFor) && void 0 !== pF ? pF : "",
+               const tV = null !== (PV = it.askedFor) && void 0 !== PV ? PV : "",
```

#### 788. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14591` → after: `L14685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14685) · [Before (L14591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14591)

```diff
-                 asked: `${HF} ${FF}`,
+                 asked: `${tV} ${VV}`,
```

#### 789. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14613` → after: `L14707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14707) · [Before (L14613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14613)

```diff
-           const oF = null !== (HF = pF.useFree) && void 0 !== HF ? HF : Oj && null !== dH;
+           const pV = null !== (tV = PV.useFree) && void 0 !== tV ? tV : lX && null !== Bt;
```

#### 790. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14635` → after: `L14729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14729) · [Before (L14635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14635)

```diff
-           return (null !== (jF = MF[pF]) && void 0 !== jF ? jF : "") === HF
+           return (null !== (XV = WV[PV]) && void 0 !== XV ? XV : "") === tV
```

#### 791. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14638` → after: `L14732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14732) · [Before (L14638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14638)

```diff
-         const FF = (null !== (WF = HF.until) && void 0 !== WF ? WF : 0) - Date.now();
+         const VV = (null !== (IV = tV.until) && void 0 !== IV ? IV : 0) - Date.now();
```

#### 792. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14670` → after: `L14764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14764) · [Before (L14670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14670)

```diff
-       const KF = null !== (pF = HF.followUp) && void 0 !== pF ? pF : {
+       const gV = null !== (PV = tV.followUp) && void 0 !== PV ? PV : {
```

#### 793. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14707` → after: `L14801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14801) · [Before (L14707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14707)

```diff
-             return (null !== (jF = HF[FF.path]) && void 0 !== jF ? jF : "") !== FF.before
+             return (null !== (XV = tV[VV.path]) && void 0 !== XV ? XV : "") !== VV.before
```

#### 794. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14718` → after: `L14812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14812) · [Before (L14718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14718)

```diff
-           return `Before "${jF.length>200?`${jF.slice(0,200).trimEnd()}\u2026`:jF}"`
+           return `Before "${XV.length>200?`${XV.slice(0,200).trimEnd()}\u2026`:XV}"`
```

#### 795. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14722` → after: `L14816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14816) · [Before (L14722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14722)

```diff
-             return null !== (jF = FF.why) && void 0 !== jF ? jF : []
+             return null !== (XV = VV.why) && void 0 !== XV ? XV : []
```

#### 796. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14726` → after: `L14820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14820) · [Before (L14726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14726)

```diff
-           return pF.length > 400 ? `${pF.slice(0,400).trimEnd()}\u2026` : pF
+           return PV.length > 400 ? `${PV.slice(0,400).trimEnd()}\u2026` : PV
```

#### 797. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14741` → after: `L14835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14835) · [Before (L14741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14741)

```diff
-               planDone: Math.max(null !== (jF = FF.planDone) && void 0 !== jF ? jF : 0, HF.index + 1)
+               planDone: Math.max(null !== (XV = VV.planDone) && void 0 !== XV ? XV : 0, tV.index + 1)
```

#### 798. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14752` → after: `L14846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14846) · [Before (L14752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14752)

```diff
-       const HF = null !== (FF = jF.picked) && void 0 !== FF ? FF : pF.changes,
+       const tV = null !== (VV = XV.picked) && void 0 !== VV ? VV : PV.changes,
```

#### 799. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14755` → after: `L14849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14849) · [Before (L14755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14755)

```diff
-           return (null !== (jF = Zp.current[FF.path]) && void 0 !== jF ? jF : "") === FF.before
+           return (null !== (XV = wP.current[VV.path]) && void 0 !== XV ? XV : "") === VV.before
```

#### 800. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14824` → after: `L14918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14918) · [Before (L14824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14824)

```diff
-             fW: "//export",
+             WI: "//export",
```

#### 801. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14869` → after: `L14963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14963) · [Before (L14869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14869)

```diff
-             targetKey: nC.i.key,
+             targetKey: qZ.g.key,
```

#### 802. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14872` → after: `L14966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14966) · [Before (L14872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14872)

```diff
-           }, cF(nC.i)
+           }, MV(qZ.g)
```

#### 803. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14892` → after: `L14986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14986) · [Before (L14892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14892)

```diff
-             targetKey: nC.i.key,
+             targetKey: qZ.g.key,
```

#### 804. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14898` → after: `L14992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR14992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L14992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L14992) · [Before (L14898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14898)

```diff
-           }), cF(nC.i)
+           }), MV(qZ.g)
```

#### 805. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14916` → after: `L15010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR15010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L15010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L15010) · [Before (L14916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14916)

```diff
-             } : FF.result), HF = null !== (oF = FF.worldCodeFiles) && void 0 !== oF ? oF : HF
+             } : VV.result), tV = null !== (pV = VV.worldCodeFiles) && void 0 !== pV ? pV : tV
```

#### 806. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14926-L14927` → after: `L15020-L15021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR15020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L15020-L15021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L15020-L15021) · [Before (L14926-L14927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14926-L14927)

```diff
-           viewChunk: null !== SF && void 0 !== SF ? SF : Bq,
-           viewGameState: null !== wF && void 0 !== wF ? wF : Aq,
+           viewChunk: null !== NV && void 0 !== NV ? NV : Gc,
+           viewGameState: null !== RV && void 0 !== RV ? RV : Jc,
```

#### 807. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14930` → after: `L15024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR15024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L15024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L15024) · [Before (L14930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14930)

```diff
-             if ("" === FF.trim()) return `No url was given: give ${JF.m}, or a page it links to.`;
+             if ("" === VV.trim()) return `No url was given: give ${eV.h}, or a page it links to.`;
```

#### 808. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14932-L14934` → after: `L15026-L15028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR15026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L15026-L15028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L15026-L15028) · [Before (L14932-L14934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14932-L14934)

```diff
-             if (null === HF) return FF.includes(JF.g) ? `${FF} is every page at once, too long to read: read ${JF.m}, then the page you need.` : `Only Bloxd's docs can be read: ${JF.m} and the pages it links to.`;
-             const oF = `There is no docs page at ${FF}. ${JF.m} lists every page with its link.`,
-               vF = `${FF} couldn't be read just now. Use get_docs instead.`,
+             if (null === tV) return VV.includes(eV.e) ? `${VV} is every page at once, too long to read: read ${eV.h}, then the page you need.` : `Only Bloxd's docs can be read: ${eV.h} and the pages it links to.`;
+             const pV = `There is no docs page at ${VV}. ${eV.h} lists every page with its link.`,
+               fV = `${VV} couldn't be read just now. Use get_docs instead.`,
```

#### 809. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14939` → after: `L15033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR15033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L15033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L15033) · [Before (L14939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14939)

```diff
-               const FF = await fetch(`${jF}${HF}`, {
+               const VV = await fetch(`${XV}${tV}`, {
```

#### 810. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14951-L14952` → after: `L15045-L15046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR15045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L15045-L15046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L15045-L15046) · [Before (L14951-L14952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14951-L14952)

```diff
-             const zF = (0, JF.A)(HF);
-             return null !== zF && null === zF.part && tF.length > JF.c ? `${FF} is too long to read whole: read the part you need. Its parts start at ${yF.b}${(0,JF.v)(zF.name,0)}, and ${JF.m} says what each part has.` : tF.length <= 4e4 ? tF : (console.warn("AI Helper: a docs fi … [truncated]
+             const jV = (0, eV.z)(tV);
+             return null !== jV && null === jV.part && SV.length > eV.b ? `${VV} is too long to read whole: read the part you need. Its parts start at ${nV.d}${(0,eV.u)(jV.name,0)}, and ${eV.h} says what each part has.` : SV.length <= 4e4 ? SV : (console.warn("AI Helper: a docs fi … [truncated]
```

#### 811. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14960-L14962` → after: `L15054-L15056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR15054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L15054-L15056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L15054-L15056) · [Before (L14960-L14962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14960-L14962)

```diff
-             lookups: [...(null !== (pF = jF.options.lookups) && void 0 !== pF ? pF : []).map(hq), ...KF],
-             worldCodeFiles: null !== (HF = tF.worldCodeFiles) && void 0 !== HF ? HF : jF.options.worldCodeFiles,
-             viewedPaths: [...null !== (oF = jF.options.viewedPaths) && void 0 !== oF ? oF : [], ...zF]
+             lookups: [...(null !== (PV = XV.options.lookups) && void 0 !== PV ? PV : []).map(Ec), ...gV],
+             worldCodeFiles: null !== (tV = SV.worldCodeFiles) && void 0 !== tV ? tV : XV.options.worldCodeFiles,
+             viewedPaths: [...null !== (pV = XV.options.viewedPaths) && void 0 !== pV ? pV : [], ...jV]
```

#### 812. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14978` → after: `L15072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR15072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L15072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L15072) · [Before (L14978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14978)

```diff
-           trialErrors: null !== pF && void 0 !== pF ? pF : HF.trialErrors
+           trialErrors: null !== PV && void 0 !== PV ? PV : tV.trialErrors
```

#### 813. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14991` → after: `L15085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR15085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L15085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L15085) · [Before (L14991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14991)

```diff
-         qp(), (0, Hz.c)(AF)
+         cP(), (0, Ij.d)(hV)
```

#### 814. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L14997` → after: `L15091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR15091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L15091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L15091) · [Before (L14997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L14997)

```diff
-       const jF = (0, Hz.B)(FF);
+       const XV = (0, Ij.G)(VV);
```

#### 815. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L15008` → after: `L15102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR15102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L15102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L15102) · [Before (L15008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L15008)

```diff
-         text: (0, Hz.z)(FF.errors),
+         text: (0, Ij.F)(VV.errors),
```

#### 816. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L15017` → after: `L15111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR15111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L15111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L15111) · [Before (L15017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L15017)

```diff
-           forgetStatus: jF ? "forgotten" : "Wq"
+           forgetStatus: XV ? "forgotten" : "Pc"
```

#### 817. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L15019` → after: `L15113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR15113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L15113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L15113) · [Before (L15019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L15019)

```diff
-         for (const jF of null !== (pF = FF.forgetNotes) && void 0 !== pF ? pF : []) {
+         for (const XV of null !== (PV = VV.forgetNotes) && void 0 !== PV ? PV : []) {
```

#### 818. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L15039` → after: `L15133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR15133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L15133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L15133) · [Before (L15039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L15039)

```diff
-             const tF = new Map(bz(null !== (HF = FF[oF]) && void 0 !== HF ? HF : "").map((FF => [FF.key, FF.value]))),
+             const SV = new Map(Oj(null !== (tV = VV[pV]) && void 0 !== tV ? tV : "").map((VV => [VV.key, VV.value]))),
```

#### 819. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L15045` → after: `L15139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR15139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L15139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L15139) · [Before (L15045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L15045)

```diff
-               jF && jF.value !== pF && KF.get(FF) === jF.value && (zF = null !== (CF = Oz(zF, jF, pF)) && void 0 !== CF ? CF : zF)
+               XV && XV.value !== PV && gV.get(VV) === XV.value && (jV = null !== (ZV = Fj(jV, XV, PV)) && void 0 !== ZV ? ZV : jV)
```

#### 820. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L15061` → after: `L15155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR15155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L15155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L15155) · [Before (L15061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L15061)

```diff
-           return jF.length > 0 ? mz(jF, "undoing") : 0 === FF.length ? "Before undoing settings" : `Before undoing settings: ${(FF.length>3?[...FF.slice(0,3),FF.length-3+" more"]:FF).join(", ")}`
+           return XV.length > 0 ? dj(XV, "undoing") : 0 === VV.length ? "Before undoing settings" : `Before undoing settings: ${(VV.length>3?[...VV.slice(0,3),VV.length-3+" more"]:VV).join(", ")}`
```

#### 821. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L15072` → after: `L15166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR15166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L15166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L15166) · [Before (L15072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L15072)

```diff
-         (0, wK.G)("aiNotes", !jF)
+         (0, yg.J)("aiNotes", !XV)
```

#### 822. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L15074` → after: `L15168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR15168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L15168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L15168) · [Before (L15074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L15074)

```diff
-         (0, wK.G)("aiGameSettings", pF)
+         (0, yg.J)("aiGameSettings", PV)
```

#### 823. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L15076-L15077` → after: `L15170-L15171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR15170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L15170-L15171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L15170-L15171) · [Before (L15076-L15077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L15076-L15077)

```diff
-         (0, wK.G)("aiEdits", oF)
-       }), [oF]), (0, cK.o)("aiHelperOverview")
+         (0, yg.J)("aiEdits", pV)
+       }), [pV]), (0, xg.l)("aiHelperOverview")
```

#### 824. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L15093` → after: `L15187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR15187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L15187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L15187) · [Before (L15093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L15093)

```diff
-       return "unchecked" === pF.safety ? pg : "ok" !== pF.safety ? `This note can't be saved because it was flagged for: ${yC(pF.categories)}.` : (Zj(await Qq.add(UF, jF)), null)
+       return "unchecked" === PV.safety ? fb : "ok" !== PV.safety ? `This note can't be saved because it was flagged for: ${YZ(PV.categories)}.` : (wX(await Wc.add(qV, XV)), null)
```

#### 825. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L15121-L15122` → after: `L15215-L15216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR15215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L15215-L15216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L15215-L15216) · [Before (L15121-L15122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L15121-L15122)

```diff
-       return null !== (jF = null !== (pF = null === HF || void 0 === HF ? void 0 : HF.about) && void 0 !== pF ? pF : null === HF || void 0 === HF ? void 0 : HF.text) && void 0 !== jF ? jF : "a change"
-     }, mH = Hj.filter(Qp), IH = null === (lF = mH[mH.length - 1]) || void 0 === lF ? void 0 : lF.id, MH = null !== (DF = null === (bF = mH.findLast((FF => "user" === FF.role))) || void 0 === bF ? void 0 : bF.id) && void 0 !== DF ? DF : 0, TH = mH.length < Hj.length, LH = mH[mH.le … [truncated]
+       return null !== (XV = null !== (PV = null === tV || void 0 === tV ? void 0 : tV.about) && void 0 !== PV ? PV : null === tV || void 0 === tV ? void 0 : tV.text) && void 0 !== XV ? XV : "a change"
+     }, Ft = tX.filter(FP), Kt = null === (LV = Ft[Ft.length - 1]) || void 0 === LV ? void 0 : LV.id, rt = null !== (YV = null === (CV = Ft.findLast((VV => "user" === VV.role))) || void 0 === CV ? void 0 : CV.id) && void 0 !== YV ? YV : 0, Wt = Ft.length < tX.length, dt = Ft[Ft.le … [truncated]
```

#### 826. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L15124` → after: `L15218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR15218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L15218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L15218) · [Before (L15124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L15124)

```diff
-       xp(null !== (pF = FF.retry) && void 0 !== pF ? pF : "", FF.retryShown, {
+       iP(null !== (PV = VV.retry) && void 0 !== PV ? PV : "", VV.retryShown, {
```

#### 827. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L15203` → after: `L15297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR15297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L15297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L15297) · [Before (L15203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L15203)

```diff
-     }(AH, dH ? null : UH), GH = null !== (YF = null === eH || void 0 === eH ? void 0 : eH.resetsAt) && void 0 !== YF ? YF : null, SH = null !== (XF = null === eH || void 0 === eH ? void 0 : eH.store) && void 0 !== XF ? XF : null, wH = (0, HF.useRef)({
+     }(ht, Bt ? null : qt), Jt = null !== (EV = null === Gt || void 0 === Gt ? void 0 : Gt.resetsAt) && void 0 !== EV ? EV : null, Nt = null !== (OV = null === Gt || void 0 === Gt ? void 0 : Gt.store) && void 0 !== OV ? OV : null, Rt = (0, tV.useRef)({
```

#### 828. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L15224` → after: `L15318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR15318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L15318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L15318) · [Before (L15224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L15224)

```diff
-           FF.nextAt = Date.now() + (null !== (HF = jF[FF.count]) && void 0 !== HF ? HF : 0), FF.count++, SH.refresh().then((() => {
+           VV.nextAt = Date.now() + (null !== (tV = XV[VV.count]) && void 0 !== tV ? tV : 0), VV.count++, Nt.refresh().then((() => {
```

#### 829. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L15239` → after: `L15333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR15333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L15333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L15333) · [Before (L15239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L15239)

```diff
-     const cH = dH ? `${dH.id}/${dH.model.id}` : null;
+     const Mt = Bt ? `${Bt.id}/${Bt.model.id}` : null;
```

#### 830. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L15245` → after: `L15339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR15339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L15339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L15339) · [Before (L15245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L15245)

```diff
-       kH = "aiAnswer" === DH || ("aiNotes" === DH || "aiGameSettings" === DH || "aiGear" === DH) && rH ? DH : "aiPanel",
+       xt = "aiAnswer" === st || ("aiNotes" === st || "aiGameSettings" === st || "aiGear" === st) && yt ? st : "aiPanel",
```

#### 831. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L15254` → after: `L15348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR15348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L15348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L15348) · [Before (L15254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L15254)

```diff
-         null === (FF = (hj ? PH : NH).current) || void 0 === FF || FF.focus()
+         null === (VV = (UX ? Ht : mt).current) || void 0 === VV || VV.focus()
```

#### 832. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L15330` → after: `L15424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR15424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L15424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L15424) · [Before (L15330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L15330)

```diff
-           children: "settings" === hj ? "AI settings" : mj ? `Edit ${hW(mj)} key` : "Add an API key"
+           children: "settings" === UX ? "AI settings" : KX ? `Edit ${OI(KX)} key` : "Add an API key"
```

#### 833. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L15335` → after: `L15429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR15429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L15429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L15429) · [Before (L15335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L15335)

```diff
-             children: ["Using:", " ", dH ? Oj ? "Bot.xd (free) for the next question" : PK(dH) : AH ? xW : "Bot.xd (free)"]
+             children: ["Using:", " ", Bt ? lX ? "Bot.xd (free) for the next question" : Xj(Bt) : ht ? DI : "Bot.xd (free)"]
```

#### 834. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L15421` → after: `L15515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR15515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L15515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L15515) · [Before (L15421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L15421)

```diff
-                   return null !== (jF = FF.note) && void 0 !== jF ? jF : ""
+                   return null !== (XV = VV.note) && void 0 !== XV ? XV : ""
```

#### 835. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L15437` → after: `L15531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR15531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L15531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L15531) · [Before (L15437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L15437)

```diff
-                 forgetNotes: vF.length > 0 ? vF : void 0
+                 forgetNotes: fV.length > 0 ? fV : void 0
```
