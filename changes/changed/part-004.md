# Changed — Bundle Modifications Report (Part 004 / 134)

- **Updated at**: `2026-12-02T20:23 JST`
- **Part**: `4 / 134` (**362** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 003](part-003.md) · [Part 005 →](part-005.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/105.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/105.js` (933 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff)

#### 73. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1395-L1396` → after: `L1481-L1482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1481-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1481-L1482) · [Before (L1395-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1395-L1396)

```diff
-         formatCall: (FF, jF) => `<tool_call>\n<function=${FF}>\n${Object.entries(jF).flatMap((FF=>{let[jF,pF]=FF;return void 0===pF?[]:[`<parameter=${jF}>\n${pF}\n</parameter>\n`]})).join("")}</function>\n</tool_call>`,
-         declareTools: (FF, jF, pF) => pF || 0 === jF.length ? FF : `${function(FF){return`# Tools\n\nYou have access to the following functions:\n\n<tools>${FF.map((FF=>`\n${jp({type:"function",function:{name:FF.name,description:FF.description,parameters:FF.inputSchema}})}`)).joi … [truncated]
+         formatCall: (VV, XV) => `<tool_call>\n<function=${VV}>\n${Object.entries(XV).flatMap((VV=>{let[XV,PV]=VV;return void 0===PV?[]:[`<parameter=${XV}>\n${PV}\n</parameter>\n`]})).join("")}</function>\n</tool_call>`,
+         declareTools: (VV, XV, PV) => PV || 0 === XV.length ? VV : `${function(VV){return`# Tools\n\nYou have access to the following functions:\n\n<tools>${VV.map((VV=>`\n${pP({type:"function",function:{name:VV.name,description:VV.description,parameters:VV.inputSchema}})}`)).joi … [truncated]
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1398-L1400` → after: `L1484-L1486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1484-L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1484-L1486) · [Before (L1398-L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1398-L1400)

```diff
-         fileResult: (FF, jF, pF) => `<tool_response>\nview_file ${FF}${pF?" (open in the editor)":""}:\n${jF}\n</tool_response>`,
-         editFailure: (FF, jF) => `<tool_response>\nError: ${jF}\n</tool_response>`,
-         lookupResult: (FF, jF, pF) => `<tool_response>\n${FF} ${jF}:\n${pF}\n</tool_response>`
+         fileResult: (VV, XV, PV) => `<tool_response>\nview_file ${VV}${PV?" (open in the editor)":""}:\n${XV}\n</tool_response>`,
+         editFailure: (VV, XV) => `<tool_response>\nError: ${XV}\n</tool_response>`,
+         lookupResult: (VV, XV, PV) => `<tool_response>\n${VV} ${XV}:\n${PV}\n</tool_response>`
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1405-L1406` → after: `L1491-L1492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1491-L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1491-L1492) · [Before (L1405-L1406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1405-L1406)

```diff
-         formatCall: (FF, jF) => `<tool_call name="${FF}">\n${Object.entries(jF).flatMap((FF=>{let[jF,pF]=FF;return void 0===pF?[]:[`<param name="${jF}">${op.has(jF)?pF:`\n${pF}\n`}</param>\n`]})).join("")}</tool_call>`,
-         declareTools: FF => FF,
+         formatCall: (VV, XV) => `<tool_call name="${VV}">\n${Object.entries(XV).flatMap((VV=>{let[XV,PV]=VV;return void 0===PV?[]:[`<param name="${XV}">${SP.has(XV)?PV:`\n${PV}\n`}</param>\n`]})).join("")}</tool_call>`,
+         declareTools: VV => VV,
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1408-L1410` → after: `L1494-L1496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1494-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1494-L1496) · [Before (L1408-L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1408-L1410)

```diff
-         fileResult: (FF, jF, pF) => `<tool_result name="view_file" path="${FF}"${pF?' open_in_editor="true"':""}>\n${jF}\n</tool_result>`,
-         editFailure: (FF, jF) => `<tool_result name="${FF}" is_error="true">\n${jF}\n</tool_result>`,
-         lookupResult: (FF, jF, pF) => `<tool_result name="${FF}" about="${jF.replace(/"/g,"'")}">\n${pF}\n</tool_result>`
+         fileResult: (VV, XV, PV) => `<tool_result name="view_file" path="${VV}"${PV?' open_in_editor="true"':""}>\n${XV}\n</tool_result>`,
+         editFailure: (VV, XV) => `<tool_result name="${VV}" is_error="true">\n${XV}\n</tool_result>`,
+         lookupResult: (VV, XV, PV) => `<tool_result name="${VV}" about="${XV.replace(/"/g,"'")}">\n${PV}\n</tool_result>`
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1428` → after: `L1514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1514) · [Before (L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1428)

```diff
-             if (null === KF || null === CF || (null !== (pF = null === (HF = jF.at(-1)) || void 0 === HF ? void 0 : HF.index) && void 0 !== pF ? pF : -1) + (null !== (oF = null === (vF = jF.at(-1)) || void 0 === vF ? void 0 : vF.call.source.length) && void 0 !== oF ? oF : 0) > tF … [truncated]
+             if (null === gV || null === ZV || (null !== (PV = null === (tV = XV.at(-1)) || void 0 === tV ? void 0 : tV.index) && void 0 !== PV ? PV : -1) + (null !== (pV = null === (fV = XV.at(-1)) || void 0 === fV ? void 0 : fV.call.source.length) && void 0 !== pV ? pV : 0) > SV … [truncated]
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1432` → after: `L1518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1518) · [Before (L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1432)

```diff
-               iF = FF.slice(tF.index, CF + (null !== (WF = null === gF || void 0 === gF ? void 0 : gF[0].length) && void 0 !== WF ? WF : 0));
+               kV = VV.slice(SV.index, ZV + (null !== (IV = null === bV || void 0 === bV ? void 0 : bV[0].length) && void 0 !== IV ? IV : 0));
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1545` → after: `L1631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1631) · [Before (L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1545)

```diff
-           stopsWhen: FF => `${FF} !== undefined && ${FF} !== false`,
+           stopsWhen: VV => `${VV} !== undefined && ${VV} !== false`,
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1549` → after: `L1635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1635) · [Before (L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1549)

```diff
-           stopsWhen: FF => `${FF} === false || ${FF} === null`,
+           stopsWhen: VV => `${VV} === false || ${VV} === null`,
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1553` → after: `L1639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1639) · [Before (L1553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1553)

```diff
-           stopsWhen: FF => `${FF} === "preventDamage"`,
+           stopsWhen: VV => `${VV} === "preventDamage"`,
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1566` → after: `L1652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1652) · [Before (L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1566)

```diff
-         hasErrors: (null !== (jF = null === HF || void 0 === HF ? void 0 : HF.length) && void 0 !== jF ? jF : 0) > 0
+         hasErrors: (null !== (XV = null === tV || void 0 === tV ? void 0 : tV.length) && void 0 !== XV ? XV : 0) > 0
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1576` → after: `L1662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1662) · [Before (L1576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1576)

```diff
-         Cq: FF,
+         Sc: VV,
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1583` → after: `L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1669) · [Before (L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1583)

```diff
-           Cq: pF,
+           Sc: PV,
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1590` → after: `L1676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1676) · [Before (L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1590)

```diff
-         Cq: pF,
+         Sc: PV,
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1621` → after: `L1707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1707) · [Before (L1621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1621)

```diff
-             for (const vF of (null !== (oF = mF().getLeadingCommentRanges(FF, pF.getFullStart())) && void 0 !== oF ? oF : []).reverse()) {
+             for (const fV of (null !== (pV = KV().getLeadingCommentRanges(VV, PV.getFullStart())) && void 0 !== pV ? pV : []).reverse()) {
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1687` → after: `L1773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1773) · [Before (L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1687)

```diff
-       return /^\s*$/.test(oF) ? oF : `${null!==(pF=null===(HF=/^\s*/.exec(oF))||void 0===HF?void 0:HF[0])&&void 0!==pF?pF:""}\t`
+       return /^\s*$/.test(pV) ? pV : `${null!==(PV=null===(tV=/^\s*/.exec(pV))||void 0===tV?void 0:tV[0])&&void 0!==PV?PV:""}\t`
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1696-L1697` → after: `L1782-L1783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1782-L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1782-L1783) · [Before (L1696-L1697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1696-L1697)

```diff
-         vF = /^[\w$"']+\s*:/.test(oF) && "" === FF.slice(Vp(FF, jF.getStart(pF)), jF.getStart(pF)).trim() ? HF.replace(/^\s*/, "\t") : `\t${jF.getText(pF)},`;
-       return /,\s*(?:\/\/.*)?$/.test(vF) ? vF : vF.replace(/(\s*(?:\/\/.*)?)$/, ",$1")
+         fV = /^[\w$"']+\s*:/.test(pV) && "" === VV.slice(QP(VV, XV.getStart(PV)), XV.getStart(PV)).trim() ? tV.replace(/^\s*/, "\t") : `\t${XV.getText(PV)},`;
+       return /,\s*(?:\/\/.*)?$/.test(fV) ? fV : fV.replace(/(\s*(?:\/\/.*)?)$/, ",$1")
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1720` → after: `L1806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1806) · [Before (L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1720)

```diff
-         WF = null !== (pF = vF[vF.length - 1]) && void 0 !== pF ? pF : oF[oF.length - 1];
+         IV = null !== (PV = fV[fV.length - 1]) && void 0 !== PV ? PV : pV[pV.length - 1];
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1731` → after: `L1817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1817) · [Before (L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1731)

```diff
-       return 1 === KF.length ? CF : null
+       return 1 === gV.length ? ZV : null
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1742` → after: `L1828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1828) · [Before (L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1742)

```diff
-         Cq: zF
+         Sc: jV
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1751` → after: `L1837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1837) · [Before (L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1751)

```diff
-           for (let HF = jF; lF.has(pF); HF++) pF = `${FF}${HF}`;
+           for (let tV = XV; LV.has(PV); tV++) PV = `${VV}${tV}`;
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1759` → after: `L1845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1845) · [Before (L1759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1759)

```diff
-           iF.push(null === FF ? "undefined" : `...${FF}`);
+           kV.push(null === VV ? "undefined" : `...${VV}`);
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1763` → after: `L1849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1849) · [Before (L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1763)

```diff
-           iF.push(null !== FF && void 0 !== FF ? FF : "undefined");
+           kV.push(null !== VV && void 0 !== VV ? VV : "undefined");
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1778` → after: `L1864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1864) · [Before (L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1778)

```diff
-             text: `(${[FF.getText(jF),...ZF].join(", ")})`
+             text: `(${[VV.getText(XV),...wV].join(", ")})`
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1785` → after: `L1871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1871) · [Before (L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1785)

```diff
-             text: `${FF}${ZF.join(", ")}`
+             text: `${VV}${wV.join(", ")}`
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1789-L1790` → after: `L1875-L1876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1875-L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1875-L1876) · [Before (L1789-L1790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1789-L1790)

```diff
-       const JF = `${oF}(${iF.join(", ")})`,
-         RF = sF(`${Ap(WF)}Result`, 2),
+       const eV = `${pV}(${kV.join(", ")})`,
+         sV = TV(`${JP(IV)}Result`, 2),
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1792` → after: `L1878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1878) · [Before (L1792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1792)

```diff
-         hF = Yp.has(HF) ? [JF] : DF ? [`const ${RF} = ${JF}`, `if (${DF.stopsWhen(RF)}) return ${RF}`] : [`const ${RF} = ${JF}`],
+         UV = KP.has(tV) ? [eV] : YV ? [`const ${sV} = ${eV}`, `if (${YV.stopsWhen(sV)}) return ${sV}`] : [`const ${sV} = ${eV}`],
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1807` → after: `L1893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1893) · [Before (L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1807)

```diff
-                 return mF().isIdentifier(HF) && jF.has(HF.text) && FF.expression.getText(pF).startsWith(`${HF.text} `)
+                 return KV().isIdentifier(tV) && XV.has(tV.text) && VV.expression.getText(PV).startsWith(`${tV.text} `)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1812` → after: `L1898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1898) · [Before (L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1812)

```diff
-                 text: `return ${RF}`
+                 text: `return ${sV}`
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1819` → after: `L1905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1905) · [Before (L1819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1819)

```diff
-                   text: `${HF.text} !== undefined ? ${HF.text} : ${RF}`
+                   text: `${tV.text} !== undefined ? ${tV.text} : ${sV}`
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1829` → after: `L1915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1915) · [Before (L1829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1829)

```diff
-             HF = vF ? Ep(FF, vF.getStart(jF)) : `${FF.slice(Vp(FF,zF.getStart(jF)),zF.getStart(jF)).replace(/\S.*$/,"")}\t`,
+             tV = fV ? oP(VV, fV.getStart(XV)) : `${VV.slice(QP(VV,jV.getStart(XV)),jV.getStart(XV)).replace(/\S.*$/,"")}\t`,
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1831` → after: `L1917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1917) · [Before (L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1831)

```diff
-             WF = /^\s*$/.test(oF) ? `${HF}return ${RF}\n${oF}` : `\n${HF}return ${RF}\n`;
+             IV = /^\s*$/.test(pV) ? `${tV}return ${sV}\n${pV}` : `\n${tV}return ${sV}\n`;
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1847` → after: `L1933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1933) · [Before (L1847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1847)

```diff
-         text: `\n${Ep(FF,XF.getStart(jF))}${JF}`
+         text: `\n${oP(VV,OV.getStart(XV))}${eV}`
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1851` → after: `L1937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1937) · [Before (L1851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1851)

```diff
-           HF = pF ? Ep(FF, pF.getStart(jF)) : `${FF.slice(Vp(FF,zF.getStart(jF)),zF.getStart(jF)).replace(/\S.*$/,"")}\t`,
+           tV = PV ? oP(VV, PV.getStart(XV)) : `${VV.slice(QP(VV,jV.getStart(XV)),jV.getStart(XV)).replace(/\S.*$/,"")}\t`,
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1857` → after: `L1943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1943) · [Before (L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1857)

```diff
-           text: `\n${hF.map((FF=>`${HF}${FF}`)).join("\n")}${pF?vF?`\n${HF}`:"":"\n"}`
+           text: `\n${UV.map((VV=>`${tV}${VV}`)).join("\n")}${PV?fV?`\n${tV}`:"":"\n"}`
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1862` → after: `L1948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1948) · [Before (L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1862)

```diff
-           oF = bF ? [`const ${HF} = ${CF.getText(jF)}`, `return ${HF} !== undefined ? ${HF} : ${RF}`] : [`return ${CF.getText(jF)}`];
+           pV = CV ? [`const ${tV} = ${ZV.getText(XV)}`, `return ${tV} !== undefined ? ${tV} : ${sV}`] : [`return ${ZV.getText(XV)}`];
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1866` → after: `L1952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1952) · [Before (L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1866)

```diff
-           text: `{\n${[...hF,...oF].map((FF=>`${pF}\t${FF}`)).join("\n")}\n${pF}}`
+           text: `{\n${[...UV,...pV].map((VV=>`${PV}\t${VV}`)).join("\n")}\n${PV}}`
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1877` → after: `L1963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1963) · [Before (L1877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1877)

```diff
-       return mF().isIdentifier(FF) ? jF.has(FF.text) ? FF : null : mF().isConditionalExpression(FF) ? wp(FF.whenFalse, jF) : null
+       return KV().isIdentifier(VV) ? XV.has(VV.text) ? VV : null : KV().isConditionalExpression(VV) ? yP(VV.whenFalse, XV) : null
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1890` → after: `L1976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1976) · [Before (L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1890)

```diff
-       return (0, Jj.e)(null !== (HF = null === (oF = FF.body) || void 0 === oF ? void 0 : oF.getText(jF)) && void 0 !== HF ? HF : "", new RegExp(`${pF}\\s*\\(`), Jj.i).length > 0
+       return (0, eX.f)(null !== (tV = null === (pV = VV.body) || void 0 === pV ? void 0 : pV.getText(XV)) && void 0 !== tV ? tV : "", new RegExp(`${PV}\\s*\\(`), eX.n).length > 0
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1898` → after: `L1984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1984) · [Before (L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1898)

```diff
-       } = pF, WF = null !== (HF = pF.overrides) && void 0 !== HF ? HF : new Set;
+       } = PV, IV = null !== (tV = PV.overrides) && void 0 !== tV ? tV : new Set;
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1900` → after: `L1986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR1986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L1986) · [Before (L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1900)

```diff
-         const FF = `${vF?`${vF}\n`:""}${jF.trim()}\n`,
+         const VV = `${fV?`${fV}\n`:""}${XV.trim()}\n`,
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1914` → after: `L2000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR2000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L2000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L2000) · [Before (L1914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1914)

```diff
-             return (null !== (jF = null === pF || void 0 === pF ? void 0 : pF.properties) && void 0 !== jF ? jF : []).flatMap((FF => {
+             return (null !== (XV = null === PV || void 0 === PV ? void 0 : PV.properties) && void 0 !== XV ? XV : []).flatMap((VV => {
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1973` → after: `L2059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR2059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L2059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L2059) · [Before (L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1973)

```diff
-                 return mF().isPropertyAssignment(FF) && void 0 !== pF ? `\t${FF.name.getText(jF)}: ${pF},` : `\t${FF.getText(jF)},`
+                 return KV().isPropertyAssignment(VV) && void 0 !== PV ? `\t${VV.name.getText(XV)}: ${PV},` : `\t${VV.getText(XV)},`
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1979` → after: `L2065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR2065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L2065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L2065) · [Before (L1979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1979)

```diff
-                   text: `{\n${[...FF,...CF].join("\n")}\n}`
+                   text: `{\n${[...VV,...ZV].join("\n")}\n}`
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L1994` → after: `L2080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR2080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L2080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L2080) · [Before (L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L1994)

```diff
-               text: `${CF.join("\n")}\n`
+               text: `${ZV.join("\n")}\n`
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L2008` → after: `L2094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR2094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L2094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L2094) · [Before (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L2008)

```diff
-               text: `${JF?",":""}\n${CF.join("\n")}\n`
+               text: `${eV?",":""}\n${ZV.join("\n")}\n`
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L2025` → after: `L2111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR2111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L2111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L2111) · [Before (L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L2025)

```diff
-             text: `${oF}${jF.slice(JF.from,JF.to)}\n\n`
+             text: `${pV}${XV.slice(eV.from,eV.to)}\n\n`
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L2036` → after: `L2122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR2122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L2122) · [Before (L2036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L2036)

```diff
-           lF.push(0 === lF.length ? FF : `${oF}${FF}`), DF.push(pF)
+           LV.push(0 === LV.length ? VV : `${pV}${VV}`), YV.push(PV)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L2052` → after: `L2138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR2138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L2138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L2138) · [Before (L2052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L2052)

```diff
-           const WF = `${Ap(oF)}${Bp(jF)}`,
+           const IV = `${JP(pV)}${GP(XV)}`,
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L2060` → after: `L2146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR2146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L2146) · [Before (L2060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L2060)

```diff
-           const lF = ep(CF.Cq).map(((FF, jF) => null !== FF && void 0 !== FF ? FF : `arg${jF}`));
+           const LV = RP(ZV.Sc).map(((VV, XV) => null !== VV && void 0 !== VV ? VV : `arg${XV}`));
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L2062-L2064` → after: `L2148-L2150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR2148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L2148-L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L2148-L2150) · [Before (L2062-L2064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L2062-L2064)

```diff
-             const FF = `${WF}(${lF.join(", ")})`,
-               pF = `${Ap(oF)}Result`;
-             hF(`function ${jF}(${lF.join(", ")}) {\n\t${Yp.has(jF)?FF:`const ${pF} = ${FF}\n\treturn ${pF}`}\n}`, -1), sF.push(jF), gF.add(jF);
+             const VV = `${IV}(${LV.join(", ")})`,
+               PV = `${JP(pV)}Result`;
+             UV(`function ${XV}(${LV.join(", ")}) {\n\t${KP.has(XV)?VV:`const ${PV} = ${VV}\n\treturn ${PV}`}\n}`, -1), TV.push(XV), bV.add(XV);
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L2067` → after: `L2153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR2153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L2153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L2153) · [Before (L2067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L2067)

```diff
-           rp(vF.Cq, tF.file, WF) || (iF.push(...Gp(FF, tF.file, vF, jF, WF, lF, oF, !0 === pF.runsLast)), ZF.push(jF));
+           HP(fV.Sc, SV.file, IV) || (kV.push(...MP(VV, SV.file, fV, XV, IV, LV, pV, !0 === PV.runsLast)), wV.push(XV));
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L2079` → after: `L2165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR2165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L2165) · [Before (L2079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L2079)

```diff
-         bF = `${""===FF?"":`${FF}\n\n`}${vF?`${vF}\n`:""}${lF.join("")}\n`
+         CV = `${""===VV?"":`${VV}\n\n`}${fV?`${fV}\n`:""}${LV.join("")}\n`
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L2116` → after: `L2202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR2202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L2202) · [Before (L2116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L2116)

```diff
-         oF = null !== (pF = HF.find((FF => "color" === FF.name))) && void 0 !== pF ? pF : HF[0];
+         pV = null !== (PV = tV.find((VV => "color" === VV.name))) && void 0 !== PV ? PV : tV[0];
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L2120` → after: `L2206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR2206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L2206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L2206) · [Before (L2120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L2120)

```diff
-       return `{ ${oF.name}: ${WF} }`
+       return `{ ${pV.name}: ${IV} }`
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L2132` → after: `L2218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR2218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L2218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L2218) · [Before (L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L2132)

```diff
-         return jF.length > 7 ? `${jF.slice(0,7).join(" or ")} or ...` : jF.join(" or ")
+         return XV.length > 7 ? `${XV.slice(0,7).join(" or ")} or ...` : XV.join(" or ")
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L2134-L2135` → after: `L2220-L2221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR2220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L2220-L2221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L2220-L2221) · [Before (L2134-L2135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L2134-L2135)

```diff
-       if (HF.isStringLiteral()) return `"${HF.value}"`;
-       if (HF.isNumberLiteral()) return `${HF.value}`;
+       if (tV.isStringLiteral()) return `"${tV.value}"`;
+       if (tV.isNumberLiteral()) return `${tV.value}`;
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L2140` → after: `L2226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR2226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L2226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L2226) · [Before (L2140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L2140)

```diff
-         return `[${FF.getTypeArguments(HF).map((jF=>oH(FF,jF,pF+1))).join(", ")}]`
+         return `[${VV.getTypeArguments(tV).map((XV=>It(VV,XV,PV+1))).join(", ")}]`
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L2145` → after: `L2231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR2231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L2231) · [Before (L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L2145)

```diff
-         return `a list of ${jF.includes(" or ")?`(${jF})`:jF}`
+         return `a list of ${XV.includes(" or ")?`(${XV})`:XV}`
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L2150` → after: `L2236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR2236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L2236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L2236) · [Before (L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L2150)

```diff
-       return `{ ${oF.slice(0,10).map((FF=>`${FF.name}${FF.flags&mF().SymbolFlags.Optional?"?":""}`)).join(", ")}${oF.length>10?", ...":""} }`
+       return `{ ${pV.slice(0,10).map((VV=>`${VV.name}${VV.flags&KV().SymbolFlags.Optional?"?":""}`)).join(", ")}${pV.length>10?", ...":""} }`
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L2178-L2179` → after: `L2264-L2265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR2264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L2264-L2265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L2264-L2265) · [Before (L2178-L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L2178-L2179)

```diff
-               KF = null !== (vF = null === HF || void 0 === HF ? void 0 : HF.getParameters()) && void 0 !== vF ? vF : [],
-               zF = new Set((null !== (WF = null === HF || void 0 === HF || null === (tF = HF.getDeclaration()) || void 0 === tF ? void 0 : tF.typeParameters) && void 0 !== WF ? WF : []).map((FF => FF.name.text)));
+               gV = null !== (fV = null === tV || void 0 === tV ? void 0 : tV.getParameters()) && void 0 !== fV ? fV : [],
+               jV = new Set((null !== (IV = null === tV || void 0 === tV || null === (SV = tV.getDeclaration()) || void 0 === SV ? void 0 : SV.typeParameters) && void 0 !== IV ? IV : []).map((VV => VV.name.text)));
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L2183` → after: `L2269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR2269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L2269) · [Before (L2183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L2183)

```diff
-                 tF = WF && mF().isParameter(WF) ? WF : void 0;
+                 SV = IV && KV().isParameter(IV) ? IV : void 0;
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L2188` → after: `L2274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR2274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L2274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L2274) · [Before (L2188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L2188)

```diff
-                 pF.add(`${oF.expression.getText(FF)} can't take null as ${KF[HF].name} (value ${HF+1}): ${WF}, or it throws when that line runs.`)
+                 PV.add(`${pV.expression.getText(VV)} can't take null as ${gV[tV].name} (value ${tV+1}): ${IV}, or it throws when that line runs.`)
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L2226` → after: `L2312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR2312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L2312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L2312) · [Before (L2226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L2226)

```diff
-             const HF = null !== (vF = null === (WF = jF.getResolvedSignature(oF)) || void 0 === WF ? void 0 : WF.getParameters()) && void 0 !== vF ? vF : [];
+             const tV = null !== (fV = null === (IV = XV.getResolvedSignature(pV)) || void 0 === IV ? void 0 : IV.getParameters()) && void 0 !== fV ? fV : [];
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L2229` → after: `L2315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR2315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L2315) · [Before (L2229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L2229)

```diff
-               tF && CH(vF, jF.getTypeOfSymbol(tF), FF, jF) && pF.add(`${oF.expression.getText(FF)} can't take api.createEnchantmentAttributesForItem(...) as ${tF.name} (value ${WF+1}): put it in { customAttributes: ... }, or it throws when that line runs.`)
+               SV && bt(fV, XV.getTypeOfSymbol(SV), VV, XV) && PV.add(`${pV.expression.getText(VV)} can't take api.createEnchantmentAttributesForItem(...) as ${SV.name} (value ${IV+1}): put it in { customAttributes: ... }, or it throws when that line runs.`)
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L2267` → after: `L2353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR2353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L2353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L2353) · [Before (L2267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L2267)

```diff
-           return mF().isPropertyAccessExpression(FF) && mF().isIdentifier(FF.expression) && "CONFIG" === FF.expression.text && null !== (jF = pF.get(FF.name.text)) && void 0 !== jF ? jF : FF.getText()
+           return KV().isPropertyAccessExpression(VV) && KV().isIdentifier(VV.expression) && "CONFIG" === VV.expression.text && null !== (XV = PV.get(VV.name.text)) && void 0 !== XV ? XV : VV.getText()
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L2269` → after: `L2355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR2355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L2355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L2355) · [Before (L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L2269)

```diff
-         WF = FF => FF && (mF().isStringLiteral(FF) || mF().isNoSubstitutionTemplateLiteral(FF)) ? FF.text : FF && mF().isObjectLiteralExpression(FF) ? FF.properties.flatMap((FF => mF().isPropertyAssignment(FF) && (mF().isIdentifier(FF.name) || mF().isStringLiteral(FF.name)) ? [`$ … [truncated]
+         IV = VV => VV && (KV().isStringLiteral(VV) || KV().isNoSubstitutionTemplateLiteral(VV)) ? VV.text : VV && KV().isObjectLiteralExpression(VV) ? VV.properties.flatMap((VV => KV().isPropertyAssignment(VV) && (KV().isIdentifier(VV.name) || KV().isStringLiteral(VV.name)) ? [`$ … [truncated]
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5174` → after: `L5260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5260) · [Before (L5174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5174)

```diff
-       } = Qp(`(${FF})`), HF = jF.statements[0];
+       } = WP(`(${VV})`), tV = XV.statements[0];
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5212` → after: `L5298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5298) · [Before (L5212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5212)

```diff
-       }(jF.startsWith("{") ? jF : `{${jF}}`);
+       }(XV.startsWith("{") ? XV : `{${XV}}`);
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5223` → after: `L5309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5309) · [Before (L5223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5223)

```diff
-         if (oF && vF > 0) oF[1] += `\n${jF}`;
+         if (pV && fV > 0) pV[1] += `\n${XV}`;
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5230` → after: `L5316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5316) · [Before (L5230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5230)

```diff
-         vF = Math.max(0, vF + (null !== (tF = null === (KF = pF.match(/[[{(]/g)) || void 0 === KF ? void 0 : KF.length) && void 0 !== tF ? tF : 0) - (null !== (zF = null === (CF = pF.match(/[\]})]/g)) || void 0 === CF ? void 0 : CF.length) && void 0 !== zF ? zF : 0))
+         fV = Math.max(0, fV + (null !== (SV = null === (gV = PV.match(/[[{(]/g)) || void 0 === gV ? void 0 : gV.length) && void 0 !== SV ? SV : 0) - (null !== (jV = null === (ZV = PV.match(/[\]})]/g)) || void 0 === ZV ? void 0 : ZV.length) && void 0 !== jV ? jV : 0))
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5244` → after: `L5330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5330) · [Before (L5244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5244)

```diff
-         problem: `${FF.key} must be a plain value like ${FF.value}, not ${jF}`
+         problem: `${VV.key} must be a plain value like ${VV.value}, not ${XV}`
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5247` → after: `L5333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5333) · [Before (L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5247)

```diff
-         problem: `${FF.key} must be a number, like ${FF.value}`
+         problem: `${VV.key} must be a number, like ${VV.value}`
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5250` → after: `L5336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5336) · [Before (L5250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5250)

```diff
-         problem: `${FF.key} must be true or false`
+         problem: `${VV.key} must be true or false`
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5255` → after: `L5341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5341) · [Before (L5255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5255)

```diff
-         problem: `${FF.key} must be a position [x, y, z], like ${"null"===FF.value?"[0, 10, 0]":FF.value}`
+         problem: `${VV.key} must be a position [x, y, z], like ${"null"===VV.value?"[0, 10, 0]":VV.value}`
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5258` → after: `L5344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5344) · [Before (L5258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5258)

```diff
-         problem: `${FF.key} must be a list in [ ], like ${FF.value}`
+         problem: `${VV.key} must be a list in [ ], like ${VV.value}`
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5286` → after: `L5372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5372) · [Before (L5286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5286)

```diff
-               WF = vF ? qF.get(null !== (jF = bH(vF.initializer)) && void 0 !== jF ? jF : "") : void 0;
+               IV = fV ? cV.get(null !== (XV = Et(fV.initializer)) && void 0 !== XV ? XV : "") : void 0;
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5295` → after: `L5381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5381) · [Before (L5295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5295)

```diff
-           const FF = null !== (iF = bH(lF)) && void 0 !== iF ? iF : "",
+           const VV = null !== (kV = Et(LV)) && void 0 !== kV ? kV : "",
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5299-L5301` → after: `L5385-L5387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5385-L5387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5385-L5387) · [Before (L5299-L5301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5299-L5301)

```diff
-             const jF = oF.named ? `item: ${JSON.stringify(oF.item)}` : `item: ${JSON.stringify(oF.item)}, name: ${JSON.stringify(FF)}`;
-             zF.unshift(`"${FF}" isn't an item, so it is a ${oF.item}${oF.named?"":` named "${FF}"`}`), KF = `${KF.slice(0,oF.property.getStart()-tF)}${jF}${KF.slice(oF.property.getEnd()-tF)}`
-           } else null === jF ? CF.unshift(`"${FF}"`) : jF !== FF && (zF.unshift(`"${FF}" is "${jF}"`), KF = `${KF.slice(0,lF.getStart()-tF)}${JSON.stringify(jF)}${KF.slice(lF.getEnd()-tF)}`)
+             const XV = pV.named ? `item: ${JSON.stringify(pV.item)}` : `item: ${JSON.stringify(pV.item)}, name: ${JSON.stringify(VV)}`;
+             jV.unshift(`"${VV}" isn't an item, so it is a ${pV.item}${pV.named?"":` named "${VV}"`}`), gV = `${gV.slice(0,pV.property.getStart()-SV)}${XV}${gV.slice(pV.property.getEnd()-SV)}`
+           } else null === XV ? ZV.unshift(`"${VV}"`) : XV !== VV && (jV.unshift(`"${VV}" is "${XV}"`), gV = `${gV.slice(0,LV.getStart()-SV)}${JSON.stringify(XV)}${gV.slice(LV.getEnd()-SV)}`)
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5304` → after: `L5390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5390) · [Before (L5304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5304)

```diff
-           problem: `${CF.join(", ")} ${1===CF.length?"item"===pF?"isn't an":"isn't a":"aren't"} ${pF} name${1===CF.length?"":"s"}, so ${FF.key} kept ${FF.value}`
+           problem: `${ZV.join(", ")} ${1===ZV.length?"item"===PV?"isn't an":"isn't a":"aren't"} ${PV} name${1===ZV.length?"":"s"}, so ${VV.key} kept ${VV.value}`
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5316` → after: `L5402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5402) · [Before (L5316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5316)

```diff
-           problem: `${FF.key} must be text in quotes, like ${FF.value}`
+           problem: `${VV.key} must be text in quotes, like ${VV.value}`
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5321` → after: `L5407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5407) · [Before (L5321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5321)

```diff
-             problem: `"${jF}" isn't ${"item"===FF.kind?"an":"a"} ${FF.kind} name, so ${FF.key} kept ${FF.value}`
+             problem: `"${XV}" isn't ${"item"===VV.kind?"an":"a"} ${VV.kind} name, so ${VV.key} kept ${VV.value}`
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5325` → after: `L5411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5411) · [Before (L5325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5325)

```diff
-             fixed: `"${jF}" is "${HF}"`
+             fixed: `"${XV}" is "${tV}"`
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5355` → after: `L5441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5441) · [Before (L5355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5355)

```diff
-       return null !== (jF = QH.find((FF => IH(FF.name) === pF || IH(FF.title) === pF))) && void 0 !== jF ? jF : null
+       return null !== (XV = rt.find((VV => dt(VV.name) === PV || dt(VV.title) === PV))) && void 0 !== XV ? XV : null
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5360` → after: `L5446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5446) · [Before (L5360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5360)

```diff
-       return null !== (jF = JH.find((jF => jF.name === FF))) && void 0 !== jF ? jF : null
+       return null !== (XV = Yt.find((XV => XV.name === VV))) && void 0 !== XV ? XV : null
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5367` → after: `L5453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5453) · [Before (L5367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5367)

```diff
-         return 0 === FF.length ? "" : `const CONFIG = {\n${FF.map((FF=>{var pF;return`\t${FF.key}: ${null!==(pF=jF.get(FF.key))&&void 0!==pF?pF:FF.value}, // ${FF.about}`})).join("\n")}\n}`
+         return 0 === VV.length ? "" : `const CONFIG = {\n${VV.map((VV=>{var PV;return`\t${VV.key}: ${null!==(PV=XV.get(VV.key))&&void 0!==PV?PV:VV.value}, // ${VV.about}`})).join("\n")}\n}`
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5369` → after: `L5455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5455) · [Before (L5369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5369)

```diff
-       return `${""===pF?"":`${pF}\n\n`}${FF.code.trim()}\n`
+       return `${""===PV?"":`${PV}\n\n`}${VV.code.trim()}\n`
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5379` → after: `L5465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5465) · [Before (L5379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5379)

```diff
-             for (const FF of null !== (vF = oF.uses) && void 0 !== vF ? vF : []) {
+             for (const VV of null !== (fV = pV.uses) && void 0 !== fV ? fV : []) {
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5392` → after: `L5478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5478) · [Before (L5392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5392)

```diff
-         HF = new RegExp(`function ${jF.name}\\s*\\([^)]*\\)\\s*\\{`).exec(FF);
+         tV = new RegExp(`function ${XV.name}\\s*\\([^)]*\\)\\s*\\{`).exec(VV);
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5466` → after: `L5552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5552) · [Before (L5466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5466)

```diff
-               oF.push(`${FF.name} has no setting ${tF}`);
+               pV.push(`${VV.name} has no setting ${SV}`);
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5489` → after: `L5575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5575) · [Before (L5489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5489)

```diff
-           heading: "" === FF.trim() ? void 0 : `// ---- ${jF.title} (ready-made) ----`
+           heading: "" === VV.trim() ? void 0 : `// ---- ${XV.title} (ready-made) ----`
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5506` → after: `L5592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5592) · [Before (L5506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5506)

```diff
-       return `- ${FF.name}: ${FF.summary}. Settings: ${FF.settings.map((FF=>FF.key)).join(", ")}`
+       return `- ${VV.name}: ${VV.summary}. Settings: ${VV.settings.map((VV=>VV.key)).join(", ")}`
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5511` → after: `L5597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5597) · [Before (L5511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5511)

```diff
-       const pF = null !== (jF = null === FF || void 0 === FF ? void 0 : FF.trim().toLowerCase()) && void 0 !== jF ? jF : "",
+       const PV = null !== (XV = null === VV || void 0 === VV ? void 0 : VV.trim().toLowerCase()) && void 0 !== XV ? XV : "",
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5515` → after: `L5601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5601) · [Before (L5515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5515)

```diff
-       return `${HF?`Prefabs for ${mH.get(HF)}:`:""===pF||"all"===pF?"Every prefab:":`There is no category ${FF}. Every prefab:`}\n${oF.length>0?oF.map(BH).join("\n"):"(none yet)"}${vF.length>0?`\nReady-made functions for it (call them; their code is added by itself):\n${vF.map((F … [truncated]
+       return `${tV?`Prefabs for ${Wt.get(tV)}:`:""===PV||"all"===PV?"Every prefab:":`There is no category ${VV}. Every prefab:`}\n${pV.length>0?pV.map(Gt).join("\n"):"(none yet)"}${fV.length>0?`\nReady-made functions for it (call them; their code is added by itself):\n${fV.map((V … [truncated]
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5520-L5523` → after: `L5606-L5609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5606-L5609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5606-L5609) · [Before (L5520-L5523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5520-L5523)

```diff
-       const HF = [...FF.settings, ...dH(FF)].map((FF => `- ${FF.key} (${FF.kind}, default ${FF.value}): ${FF.about}`)).join("\n"),
-         oF = null !== (pF = FF.changeable) && void 0 !== pF && pF.length ? `\nFunctions to replace by name for a game of their own:\n${FF.changeable.map((FF=>`- ${FF.name}: ${FF.about}`)).join("\n")}` : "",
-         vF = jF ? `\nIts code, as it goes in with the default settings:\n${LH(FF)}` : "";
-       return `${FF.name} (${FF.title}): ${FF.summary}.\nHow it plays: ${FF.howItPlays}\nSettings:\n${HF}${oF}${FF.setup?`\nThe creator sets up: ${FF.setup}`:""}${vF}`
+       const tV = [...VV.settings, ...ht(VV)].map((VV => `- ${VV.key} (${VV.kind}, default ${VV.value}): ${VV.about}`)).join("\n"),
+         pV = null !== (PV = VV.changeable) && void 0 !== PV && PV.length ? `\nFunctions to replace by name for a game of their own:\n${VV.changeable.map((VV=>`- ${VV.name}: ${VV.about}`)).join("\n")}` : "",
+         fV = XV ? `\nIts code, as it goes in with the default settings:\n${ut(VV)}` : "";
+       return `${VV.name} (${VV.title}): ${VV.summary}.\nHow it plays: ${VV.howItPlays}\nSettings:\n${tV}${pV}${VV.setup?`\nThe creator sets up: ${VV.setup}`:""}${fV}`
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5531` → after: `L5617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5617) · [Before (L5531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5531)

```diff
-         HF = ` ${FF.toLowerCase().replace(/[^a-z0-9]+/g," ")} `;
+         tV = ` ${VV.toLowerCase().replace(/[^a-z0-9]+/g," ")} `;
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5533-L5534` → after: `L5619-L5620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5619-L5620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5619-L5620) · [Before (L5533-L5534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5533-L5534)

```diff
-         const jF = FF.keywords.map((FF => FF.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim())).filter((FF => FF.includes(" ") ? HF.includes(` ${FF} `) : pF.has(FF))),
-           oF = Math.min(...jF.map((FF => HF.indexOf(` ${FF} `))));
+         const XV = VV.keywords.map((VV => VV.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim())).filter((VV => VV.includes(" ") ? tV.includes(` ${VV} `) : PV.has(VV))),
+           pV = Math.min(...XV.map((VV => tV.indexOf(` ${VV} `))));
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5570` → after: `L5656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5656) · [Before (L5570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5570)

```diff
-               WF = FF => "string" === typeof FF ? FF : "boolean" === typeof FF ? String(FF) : Array.isArray(FF) ? FF.filter((FF => "string" === typeof FF)).join("\n") : void 0,
+               IV = VV => "string" === typeof VV ? VV : "boolean" === typeof VV ? String(VV) : Array.isArray(VV) ? VV.filter((VV => "string" === typeof VV)).join("\n") : void 0,
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5584` → after: `L5670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5670) · [Before (L5584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5584)

```diff
-             return HF.startsWith("[") ? oF : FF
+             return tV.startsWith("[") ? pV : VV
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5587-L5588` → after: `L5673-L5674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5673-L5674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5673-L5674) · [Before (L5587-L5588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5587-L5588)

```diff
-         KF = null !== (jF = null === (pF = tF.question) || void 0 === pF ? void 0 : pF.replace(/\s+/g, " ").trim()) && void 0 !== jF ? jF : "",
-         zF = (null !== (HF = tF.choices) && void 0 !== HF ? HF : "").includes("\n") ? (null !== (oF = tF.choices) && void 0 !== oF ? oF : "").split("\n") : (null !== (vF = tF.choices) && void 0 !== vF ? vF : "").split("|"),
+         gV = null !== (XV = null === (PV = SV.question) || void 0 === PV ? void 0 : PV.replace(/\s+/g, " ").trim()) && void 0 !== XV ? XV : "",
+         jV = (null !== (tV = SV.choices) && void 0 !== tV ? tV : "").includes("\n") ? (null !== (pV = SV.choices) && void 0 !== pV ? pV : "").split("\n") : (null !== (fV = SV.choices) && void 0 !== fV ? fV : "").split("|"),
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5612-L5615` → after: `L5698-L5701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5698-L5701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5698-L5701) · [Before (L5612-L5615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5612-L5615)

```diff
-       Fo = new RegExp(String.raw`^(?:(?:async\s+)?function\s+(?:${NH})\s*\(|(?:${NH})\s*=\s*(?:async\s+)?(?:function\b|\())`, "m"),
-       jo = new RegExp(`^(?:${NH})$`),
-       po = new RegExp(String.raw`^(${NH})(\s*\([^()\n]*\)\s*\{)`, "gm"),
-       Ho = new RegExp(String.raw`\bapi\.|\bfunction\s+(?:${NH})\b|\buse_?prefab\s*\(`, "i");
+       tp = new RegExp(String.raw`^(?:(?:async\s+)?function\s+(?:${Pp})\s*\(|(?:${Pp})\s*=\s*(?:async\s+)?(?:function\b|\())`, "m"),
+       pp = new RegExp(`^(?:${Pp})$`),
+       fp = new RegExp(String.raw`^(${Pp})(\s*\([^()\n]*\)\s*\{)`, "gm"),
+       Ip = new RegExp(String.raw`\bapi\.|\bfunction\s+(?:${Pp})\b|\buse_?prefab\s*\(`, "i");
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5628` → after: `L5714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5714) · [Before (L5628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5628)

```diff
-           return void 0 === jF.path ? jF : {
+           return void 0 === XV.path ? XV : {
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5632` → after: `L5718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5718) · [Before (L5632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5632)

```diff
-           return void 0 === jF.url ? jF : {
+           return void 0 === XV.url ? XV : {
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5680` → after: `L5766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5766) · [Before (L5680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5680)

```diff
-         JF = FF => yF(FF) ? `${ZF.n}${(0,ZF.k)(FF)}` : null !== vF && void 0 !== vF ? vF : to(FF),
+         eV = VV => nV(VV) ? `${wV.m}${(0,wV.j)(VV)}` : null !== fV && void 0 !== fV ? fV : Zp(VV),
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5720-L5722` → after: `L5806-L5808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5806-L5808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5806-L5808) · [Before (L5720-L5722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5720-L5722)

```diff
-               return `${pF.slice(0,Math.max(pF.lastIndexOf(" "),40)).replace(/[\s,.;:]+$/,"")}\u2026`
-             }(null !== jF && void 0 !== jF ? jF : ""),
-             vF = null !== (HF = TF.get(FF)) && void 0 !== HF ? HF : [];
+               return `${PV.slice(0,Math.max(PV.lastIndexOf(" "),40)).replace(/[\s,.;:]+$/,"")}\u2026`
+             }(null !== XV && void 0 !== XV ? XV : ""),
+             fV = null !== (tV = dV.get(VV)) && void 0 !== tV ? tV : [];
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5724` → after: `L5810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5810) · [Before (L5724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5724)

```diff
-           ("" === oF || vF.includes(oF) || TF.set(FF, [...vF, oF]), "" !== oF) && xF.set(FF, [...null !== (WF = xF.get(FF)) && void 0 !== WF ? WF : [], {
+           ("" === pV || fV.includes(pV) || dV.set(VV, [...fV, pV]), "" !== pV) && iV.set(VV, [...null !== (IV = iV.get(VV)) && void 0 !== IV ? IV : [], {
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5742` → after: `L5828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5828) · [Before (L5742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5742)

```diff
-               error: `There is no prefab called ${jF}. The prefabs are: ${QH.map((FF=>FF.name)).join(", ")}.`
+               error: `There is no prefab called ${XV}. The prefabs are: ${rt.map((VV=>VV.name)).join(", ")}.`
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5744` → after: `L5830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5830) · [Before (L5744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5744)

```diff
-           }(null !== (oF = zF[FF]) && void 0 !== oF ? oF : "", jF, pF, KF);
+           }(null !== (pV = jV[VV]) && void 0 !== pV ? pV : "", XV, PV, gV);
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5750` → after: `L5836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5836) · [Before (L5750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5750)

```diff
-           }), dF(FF, null !== HF && void 0 !== HF ? HF : WF.prefab.title, WF.text), AF.push({
+           }), BV(VV, null !== tV && void 0 !== tV ? tV : IV.prefab.title, IV.text), hV.push({
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5756` → after: `L5842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5842) · [Before (L5756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5756)

```diff
-             setup: null !== (vF = WF.prefab.setup) && void 0 !== vF ? vF : null
+             setup: null !== (fV = IV.prefab.setup) && void 0 !== fV ? fV : null
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5773` → after: `L5859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5859) · [Before (L5773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5773)

```diff
-       for (const ZF of pj) {
+       for (const [wV, OV] of PX.entries()) {
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5775` → after: `L5861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5861) · [Before (L5775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5775)

```diff
-         const FF = null !== (Kj = Wj.get(ZF.name)) && void 0 !== Kj ? Kj : 0;
+         const VV = null !== (gX = IX.get(OV.name)) && void 0 !== gX ? gX : 0;
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5785` → after: `L5871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5871) · [Before (L5785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5785)

```diff
-               path: null !== (zj = null !== (Cj = null !== (qj = ZF.args.path) && void 0 !== qj ? qj : vF) && void 0 !== Cj ? Cj : HF) && void 0 !== zj ? zj : void 0
+               path: null !== (jX = null !== (ZX = null !== (cX = OV.args.path) && void 0 !== cX ? cX : fV) && void 0 !== ZX ? ZX : tV) && void 0 !== jX ? jX : void 0
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5796` → after: `L5882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5882) · [Before (L5796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5796)

```diff
-           hF = `${jF.name}\n${JSON.stringify({...jF.args,why:void 0})}`,
+           UV = `${XV.name}\n${JSON.stringify({...XV.args,why:void 0})}`,
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5816` → after: `L5902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5902) · [Before (L5816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5816)

```diff
-             const FF = void 0 !== oF && "" !== oF.trim() ? JF(oF) : void 0 === vF ? null !== HF && void 0 !== HF ? HF : "index.js" : null;
+             const VV = void 0 !== pV && "" !== pV.trim() ? eV(pV) : void 0 === fV ? null !== tV && void 0 !== tV ? tV : "index.js" : null;
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5820` → after: `L5906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5906) · [Before (L5820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5820)

```diff
-               rF(FF, jF.args.name, null !== (gj = jF.args.settings) && void 0 !== gj ? gj : "", jF.args.why)
+               yV(VV, XV.args.name, null !== (bX = XV.args.settings) && void 0 !== bX ? bX : "", XV.args.why)
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5827` → after: `L5913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5913) · [Before (L5827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5827)

```diff
-             if (0 === wF.length) wF = yj(null !== (ij = jF.args.steps) && void 0 !== ij ? ij : "")
+             if (0 === RV.length) RV = nX(null !== (kX = XV.args.steps) && void 0 !== kX ? kX : "")
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5830` → after: `L5916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5916) · [Before (L5830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5830)

```diff
-             const FF = tj(null !== (lj = jF.args.note) && void 0 !== lj ? lj : "");
+             const VV = SX(null !== (LX = XV.args.note) && void 0 !== LX ? LX : "");
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5845` → after: `L5931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5931) · [Before (L5845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5845)

```diff
-               if (void 0 !== WF && ("" === WF.trim() && !vj || rH(oo(WF), void 0 === oF ? "" : null !== (Zj = zF[JF(oF)]) && void 0 !== Zj ? Zj : ""))) iF(jF.name, void 0 === oF ? null : JF(oF), "placeholder");
+               if (void 0 !== IV && ("" === IV.trim() && !fX || mt(Sp(IV), void 0 === pV ? "" : null !== (wX = jV[eV(pV)]) && void 0 !== wX ? wX : ""))) kV(XV.name, void 0 === pV ? null : eV(pV), "placeholder");
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5847` → after: `L5933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5933) · [Before (L5847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5847)

```diff
-               else if (void 0 !== oF && DF(JF(oF)) && "" !== (null !== (Jj = pF[JF(oF)]) && void 0 !== Jj ? Jj : "").trim()) iF(jF.name, JF(oF), "unread", void 0 === WF ? void 0 : {
+               else if (void 0 !== pV && YV(eV(pV)) && "" !== (null !== (eX = PV[eV(pV)]) && void 0 !== eX ? eX : "").trim()) kV(XV.name, eV(pV), "unread", void 0 === IV ? void 0 : {
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5865` → after: `L5951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5951) · [Before (L5865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5865)

```diff
-               vF = null === FF ? "" : null !== (Rj = zF[FF]) && void 0 !== Rj ? Rj : "",
+               fV = null === VV ? "" : null !== (sX = jV[VV]) && void 0 !== sX ? sX : "",
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5872-L5873` → after: `L5958-L5959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5958-L5959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5958-L5959) · [Before (L5872-L5873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5872-L5873)

```diff
-               })) || void 0 === bj ? void 0 : bj.text) && void 0 !== Dj ? Dj : null : "replace_function" === jF.name ? kF(vF, pF, WF) : Hj(vF, pF, WF);
-             null === FF || null === qF ? iF(jF.name, FF, Jp(jF) ? "brokenCode" : "missingArgs") : rH(WF, vF) ? iF(jF.name, FF, "placeholder") : "replace_function" === jF.name && DF(FF) && PF(vF, null !== pF && void 0 !== pF ? pF : "", WF) ? (iF(jF.name, FF, "unread", {
+               })) || void 0 === CX ? void 0 : CX.text) && void 0 !== YX ? YX : null : "replace_function" === XV.name ? xV(fV, PV, IV) : tX(fV, PV, IV);
+             null === VV || null === cV ? kV(XV.name, VV, UP(XV) ? "brokenCode" : "missingArgs") : mt(IV, fV) ? kV(XV.name, VV, "placeholder") : "replace_function" === XV.name && YV(VV) && HV(fV, null !== PV && void 0 !== PV ? PV : "", IV) ? (kV(XV.name, VV, "unread", {
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5878-L5879` → after: `L5964-L5965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5964-L5965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5964-L5965) · [Before (L5878-L5879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5878-L5879)

```diff
-             const FF = !0 === (null === (Oj = yF._meta) || void 0 === Oj ? void 0 : Oj.appliesAtOnce) ? null !== vF && void 0 !== vF ? vF : HF : void 0 === oF ? null : JF(oF),
-               pF = null === FF ? "" : null !== (Yj = zF[FF]) && void 0 !== Yj ? Yj : "",
+             const VV = !0 === (null === (lX = nV._meta) || void 0 === lX ? void 0 : lX.appliesAtOnce) ? null !== fV && void 0 !== fV ? fV : tV : void 0 === pV ? null : eV(pV),
+               PV = null === VV ? "" : null !== (EX = jV[VV]) && void 0 !== EX ? EX : "",
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5883-L5885` → after: `L5969-L5972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5969-L5972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5969-L5972) · [Before (L5883-L5885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5883-L5885)

```diff
-               lF = null !== KF && void 0 !== KF ? KF : gF,
-               sF = null !== gF ? Gj(null !== qF && void 0 !== qF ? qF : "") : null !== qF && void 0 !== qF ? qF : "",
-               ZF = null === lF || void 0 === tF ? sF : aF(pF.slice(lF.from, lF.to), fF(pF, lF, null !== gF ? Gj(tF) : tF, sF), VF(pF.slice(lF.to)));
+               LV = null !== gV && void 0 !== gV ? gV : bV,
+               TV = null !== bV ? MX(null !== cV && void 0 !== cV ? cV : "") : null !== cV && void 0 !== cV ? cV : "",
+               YV = null !== bV && void 0 !== SV ? MX(SV) : null !== SV && void 0 !== SV ? SV : "",
+               UV = null === LV || void 0 === SV ? TV : uV(PV.slice(LV.from, LV.to), zV(PV, LV, YV, TV), vV(PV.slice(LV.to)));
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5892-L5893` → after: `L5979-L5987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5979-L5987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5979-L5987) · [Before (L5892-L5893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5892-L5893)

```diff
-               const HF = RF(FF) ? jj(pF, lF.from, lF.to, null !== tF && void 0 !== tF ? tF : "", sF) : null;
-               zF[FF] = null !== HF && void 0 !== HF ? HF : pF.slice(0, lF.from) + ZF + pF.slice(lF.to), CF.add(FF), dF(FF, jF.args.why, ZF)
+               var OX;
+               const tV = sV(VV) ? XX(PV, LV.from, LV.to, null !== SV && void 0 !== SV ? SV : "", TV) : null,
+                 pV = PX.slice(wV + 1).every((VV => {
+                   let {
+                     args: XV
+                   } = VV;
+                   return void 0 === XV.search
+                 }));
+               jV[VV] = null !== (OX = null !== tV && void 0 !== tV ? tV : pV ? BX(PV, YV, TV, LV) : null) && void 0 !== OX ? OX : PV.slice(0, LV.from) + UV + PV.slice(LV.to), ZV.add(VV), BV(VV, XV.args.why, UV)
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5903-L5904` → after: `L5997-L5998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR5997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L5997-L5998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L5997-L5998) · [Before (L5903-L5904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5903-L5904)

```diff
-           oF = null !== (Xj = null !== vF && void 0 !== vF ? vF : HF) && void 0 !== Xj ? Xj : "index.js",
-           WF = null !== (Qj = zF[oF]) && void 0 !== Qj ? Qj : "";
+           pV = null !== (FX = null !== fV && void 0 !== fV ? fV : tV) && void 0 !== FX ? FX : "index.js",
+           IV = null !== (WX = jV[pV]) && void 0 !== WX ? WX : "";
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5919` → after: `L6013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6013) · [Before (L5919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5919)

```diff
-           zF[ZF] = ZH(sH(FF ? zF[ZF] : zF[ZF].replace(/^module\.exports\s*=\s*(?:\{[\s\w$,:]*\}|[\w$]+)\s*;?[ \t]*(?:\n|$)/gm, "")), null !== (Tj = pF[ZF]) && void 0 !== Tj ? Tj : "");
+           jV[wV] = et(nt(VV ? jV[wV] : jV[wV].replace(/^module\.exports\s*=\s*(?:\{[\s\w$,:]*\}|[\w$]+)\s*;?[ \t]*(?:\n|$)/gm, "")), null !== (aX = PV[wV]) && void 0 !== aX ? aX : "");
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5924-L5926` → after: `L6018-L6020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6018-L6020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6018-L6020) · [Before (L5924-L5926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5924-L5926)

```diff
-         const FF = null !== (Mj = pF[ZF]) && void 0 !== Mj ? Mj : "",
-           jF = hj(zo(Ko(zF[ZF])), RF(ZF) ? oF : [], FF);
-         zF[ZF] = jF.code, RF(ZF) && (zF[ZF] = nj(zF[ZF], FF, (0, XF.r)(ZF))), MF.push(...jF.renames)
+         const VV = null !== (dX = PV[wV]) && void 0 !== dX ? dX : "",
+           XV = UX(bp(cp(jV[wV])), sV(wV) ? pV : [], VV);
+         jV[wV] = XV.code, sV(wV) && (jV[wV] = qX(jV[wV], VV, (0, OV.q)(wV))), WV.push(...XV.renames)
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5929-L5931` → after: `L6023-L6025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6023-L6025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6023-L6025) · [Before (L5929-L5931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5929-L5931)

```diff
-         const FF = ZF.problems.length > 0 ? ` Kept as it was: ${ZF.problems.join("; ")}.` : "",
-           jF = ZF.fixed.length > 0 ? ` Names changed to real ones: ${ZF.fixed.join(", ")}.` : "";
-         lF += `\n\nThis uses the ready-made ${ZF.title}.${jF}${FF}${ZF.setup?` ${ZF.setup}`:""}`
+         const VV = wV.problems.length > 0 ? ` Kept as it was: ${wV.problems.join("; ")}.` : "",
+           XV = wV.fixed.length > 0 ? ` Names changed to real ones: ${wV.fixed.join(", ")}.` : "";
+         LV += `\n\nThis uses the ready-made ${wV.title}.${XV}${VV}${wV.setup?` ${wV.setup}`:""}`
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5937` → after: `L6031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6031) · [Before (L5937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5937)

```diff
-         of MF) lF += `\n\nI renamed \`${ZF}\` to \`${XF}\`, the name World Code calls.`;
+         of WV) LV += `\n\nI renamed \`${wV}\` to \`${OV}\`, the name World Code calls.`;
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L5941` → after: `L6035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6035) · [Before (L5941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L5941)

```diff
-         const FF = null !== (xj = pF[ZF]) && void 0 !== xj ? xj : "";
+         const VV = null !== (zX = PV[wV]) && void 0 !== zX ? zX : "";
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6036` → after: `L6130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6130) · [Before (L6036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6036)

```diff
-       const jF = null === FF.path ? FF.tool : `${FF.tool} ${FF.path}`;
+       const XV = null === VV.path ? VV.tool : `${VV.tool} ${VV.path}`;
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6038-L6043` → after: `L6132-L6137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6132-L6137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6132-L6137) · [Before (L6038-L6043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6038-L6043)

```diff
-       if ("prefab" === FF.reason) return `${jF}: ${null!==(pF=FF.detail)&&void 0!==pF?pF:"the prefab couldn't go in."} Nothing changed.`;
-       if ("missingArgs" === FF.reason) return `${jF}: the call was missing an argument it needs, so nothing changed.`;
-       if ("placeholder" === FF.reason) return "write_file" === FF.tool ? `${jF}: the content was only "..." or had a line standing in for the rest, so nothing changed. Send the whole file, every line of it.` : `${jF}: the code had a line standing in for code left out ("// ... exi … [truncated]
-       if ("unread" === FF.reason) return `${jF}: you hadn't seen this code, so writing it whole could have lost what it has, and nothing changed. Make the change from its code, which ${null!==FF.path&&(0,ZF.h)(FF.path)?"view_world_code":"view_file"} shows.`;
-       if ("brokenCode" === FF.reason) return `${jF}: the code around that function doesn't parse (a bracket is likely missing), so where it ends isn't clear and nothing changed. Send the whole fixed file with write_file instead.`;
-       return `${jF}: search matched nothing in the file, so nothing changed. ${FF.closest?`The closest lines (${FF.closest.line}-${FF.closest.lastLine}) are:\n${FF.closest.text}`:"No lines in the file are like it."}\nCopy the lines exactly${FF.functions.length>0?`, or use replace … [truncated]
+       if ("prefab" === VV.reason) return `${XV}: ${null!==(PV=VV.detail)&&void 0!==PV?PV:"the prefab couldn't go in."} Nothing changed.`;
+       if ("missingArgs" === VV.reason) return `${XV}: the call was missing an argument it needs, so nothing changed.`;
+       if ("placeholder" === VV.reason) return "write_file" === VV.tool ? `${XV}: the content was only "..." or had a line standing in for the rest, so nothing changed. Send the whole file, every line of it.` : `${XV}: the code had a line standing in for code left out ("// ... exi … [truncated]
+       if ("unread" === VV.reason) return `${XV}: you hadn't seen this code, so writing it whole could have lost what it has, and nothing changed. Make the change from its code, which ${null!==VV.path&&(0,wV.h)(VV.path)?"view_world_code":"view_file"} shows.`;
+       if ("brokenCode" === VV.reason) return `${XV}: the code around that function doesn't parse (a bracket is likely missing), so where it ends isn't clear and nothing changed. Send the whole fixed file with write_file instead.`;
+       return `${XV}: search matched nothing in the file, so nothing changed. ${VV.closest?`The closest lines (${VV.closest.line}-${VV.closest.lastLine}) are:\n${VV.closest.text}`:"No lines in the file are like it."}\nCopy the lines exactly${VV.functions.length>0?`, or use replace … [truncated]
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6060` → after: `L6154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6154) · [Before (L6060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6060)

```diff
-       Yo = FF => `You are the coding helper inside Bloxd's World Code editor. Bloxd is a voxel game; World Code is JavaScript that runs on the game server for one world. The person asking is a young creator (13 or older) who is new to coding.\n\nHow World Code works:\n- The engin … [truncated]
+       Fp = VV => `You are the coding helper inside Bloxd's World Code editor. Bloxd is a voxel game; World Code is JavaScript that runs on the game server for one world. The person asking is a young creator (13 or older) who is new to coding.\n\nHow World Code works:\n- The engin … [truncated]
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6062` → after: `L6156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6156) · [Before (L6062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6062)

```diff
-       Qo = FF => `You are the coding helper inside Bloxd's code block editor. Bloxd is a voxel game; a code block is a block in the world holding JavaScript that runs on the game server when a player clicks it. The person asking is a young creator (13 or older) who is new to codi … [truncated]
+       rp = VV => `You are the coding helper inside Bloxd's code block editor. Bloxd is a voxel game; a code block is a block in the world holding JavaScript that runs on the game server when a player clicks it. The person asking is a young creator (13 or older) who is new to codi … [truncated]
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6072` → after: `L6166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6166) · [Before (L6072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6072)

```diff
-     const Mo = `You looked at World Code: its files are below, their paths starting ${ZF.n}. Put the part of the request that needs World Code (a callback, or something that happens without a click) straight into World Code with the same calls, its path exactly as shown, e.g. ${Z … [truncated]
+     const ap = `You looked at World Code: its files are below, their paths starting ${wV.m}. Put the part of the request that needs World Code (a callback, or something that happens without a click) straight into World Code with the same calls, its path exactly as shown, e.g. ${w … [truncated]
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6087` → after: `L6181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6181) · [Before (L6087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6087)

```diff
-         RF = jF ? `${ZF.n}index.js` : yF,
+         sV = XV ? `${wV.m}index.js` : nV,
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6091-L6106` → after: `L6185-L6200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6185-L6200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6185-L6200) · [Before (L6091-L6106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6091-L6106)

```diff
-         OF = hF("edit_code_in_place") ? `\nFor a fix of one to a few lines in the code open in the editor, use edit_code_in_place instead: it changes their code straight away, as if they pressed Apply, and they can undo it. search is copied exactly from the open code:\n${DF("edit … [truncated]
-         YF = hF("export_game") ? `\nWhen the creator asks to export, save or publish their world or game, your answer must contain the export_game call; without it nothing is exported. For example, if the creator writes "export the world", your whole answer is:\nSaving your world … [truncated]
-         XF = hF("replace_function") ? `\nWhen you change only one or two functions or callbacks of a file that already has code, you can send just those instead of the whole file. replace_function finds a function by its name and puts your whole new function in its place; with a  … [truncated]
-         QF = hF("edit_file") ? `\nFor a file longer than 6000 characters, don't send it whole: change only the parts that need it, with replace_function where you can, and an edit_file call for each other part, where search is copied exactly from the current file:\n${DF("edit_fil … [truncated]
-         mF = jF ? `2. Then give the whole new code with a write_file call, exactly like this:\n${DF("write_file",{path:yF,why:"what the change does",content:mo.codeBlock})}` : `2. Then give every file you change, in full, with a write_file call, exactly like this:\n${DF("write_fi … [truncated]
-         IF = jF ? "" : ` If there is no code yet, write it in ${yF}.`,
-         MF = DF("switch_to_world_code", {}),
-         TF = jF ? KF ? `\n${Mo}` : `\nIf part of the request needs World Code (a callback, or something that happens without a click), give that part as World Code with an add_world_code call, with its callbacks written as functions (in World Code the player is playerId; there is … [truncated]
-         LF = gF && hF("use_prefab") && qF.length >= 2,
-         xF = LF ? qF.slice(0, 3).map((FF => FF.title)).join("\n") : "A parkour race\nZombie survival\nCapture the flag",
-         fF = LF ? " When you ask what kind of game they want, the choices are the 2 to 4 listed prefabs that fit the request best, by their titles: the one they pick is put in with use_prefab next." : "",
-         aF = hF("ask_creator") ? `\nOnly if the request is too unclear to build anything sensible, ask instead of writing code: call ask_creator with one short question and 2 to 4 short choices, one per line. That is: no idea what kind of thing they want ("make a game"), or askin … [truncated]
-         VF = hF("plan") ? `\n${"deepseek"===pF?"When a request is big, instead of writing it all at once, you may":"This request is big. Instead of writing it all at once, you may"} call plan with 2 to 5 short steps, one per line, each small enough to build and try on its own, th … [truncated]
-         EF = null !== (oF = qF[0]) && void 0 !== oF ? oF : MH("parkour"),
-         dF = (null !== (vF = null === EF || void 0 === EF ? void 0 : EF.settings) && void 0 !== vF ? vF : []).slice(0, 2).map((FF => `${FF.key}: ${FF.value}`)).join("\n");
-       return `How to answer:\n1. Start with one or two short, friendly sentences in simple words saying what the change does, in the present tense as they read it before it goes in ("This adds...", "This changes..."; or what was wrong), and anything you had to do differently from … [truncated]
+         lV = UV("edit_code_in_place") ? `\nFor a fix of one to a few lines in the code open in the editor, use edit_code_in_place instead: it changes their code straight away, as if they pressed Apply, and they can undo it. search is copied exactly from the open code:\n${YV("edit … [truncated]
+         EV = UV("export_game") ? `\nWhen the creator asks to export, save or publish their world or game, your answer must contain the export_game call; without it nothing is exported. For example, if the creator writes "export the world", your whole answer is:\nSaving your world … [truncated]
+         OV = UV("replace_function") ? `\nWhen you change only one or two functions or callbacks of a file that already has code, you can send just those instead of the whole file. replace_function finds a function by its name and puts your whole new function in its place; with a  … [truncated]
+         FV = UV("edit_file") ? `\nFor a file longer than 6000 characters, don't send it whole: change only the parts that need it, with replace_function where you can, and an edit_file call for each other part, where search is copied exactly from the current file:\n${YV("edit_fil … [truncated]
+         KV = XV ? `2. Then give the whole new code with a write_file call, exactly like this:\n${YV("write_file",{path:nV,why:"what the change does",content:Wp.codeBlock})}` : `2. Then give every file you change, in full, with a write_file call, exactly like this:\n${YV("write_fi … [truncated]
+         rV = XV ? "" : ` If there is no code yet, write it in ${nV}.`,
+         WV = YV("switch_to_world_code", {}),
+         dV = XV ? gV ? `\n${ap}` : `\nIf part of the request needs World Code (a callback, or something that happens without a click), give that part as World Code with an add_world_code call, with its callbacks written as functions (in World Code the player is playerId; there is … [truncated]
+         aV = bV && UV("use_prefab") && cV.length >= 2,
+         iV = aV ? cV.slice(0, 3).map((VV => VV.title)).join("\n") : "A parkour race\nZombie survival\nCapture the flag",
+         zV = aV ? " When you ask what kind of game they want, the choices are the 2 to 4 listed prefabs that fit the request best, by their titles: the one they pick is put in with use_prefab next." : "",
+         uV = UV("ask_creator") ? `\nOnly if the request is too unclear to build anything sensible, ask instead of writing code: call ask_creator with one short question and 2 to 4 short choices, one per line. That is: no idea what kind of thing they want ("make a game"), or askin … [truncated]
+         vV = UV("plan") ? `\n${"deepseek"===PV?"When a request is big, instead of writing it all at once, you may":"This request is big. Instead of writing it all at once, you may"} call plan with 2 to 5 short steps, one per line, each small enough to build and try on its own, th … [truncated]
+         DV = null !== (pV = cV[0]) && void 0 !== pV ? pV : it("parkour"),
+         BV = (null !== (fV = null === DV || void 0 === DV ? void 0 : DV.settings) && void 0 !== fV ? fV : []).slice(0, 2).map((VV => `${VV.key}: ${VV.value}`)).join("\n");
+       return `How to answer:\n1. Start with one or two short, friendly sentences in simple words saying what the change does, in the present tense as they read it before it goes in ("This adds...", "This changes..."; or what was wrong), and anything you had to do differently from … [truncated]
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6108` → after: `L6202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6202) · [Before (L6108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6108)

```diff
-         HF ? "The docs aren't in this message: before you use an api method, callback or client option, look up any you aren't sure of, with llms.txt where you can. Make every look-up you need in one answer where you can, up to 4." : "Most requests need no look-up: only look when … [truncated]
+         tV ? "The docs aren't in this message: before you use an api method, callback or client option, look up any you aren't sure of, with llms.txt where you can. Make every look-up you need in one answer where you can, up to 4." : "Most requests need no look-up: only look when … [truncated]
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6111` → after: `L6205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6205) · [Before (L6111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6111)

```diff
-         vF.join("\n")
+         fV.join("\n")
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6113` → after: `L6207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6207) · [Before (L6113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6113)

```diff
-       `}(FF,DF,zF)}\nGive each call that changes code a why: a few plain words the creator sees beside that change, e.g. "gives everyone a sword when they join".\n3. Keep everything that already works; change only what the request needs. Don't add commands or features they didn't … [truncated]
+       `}(VV,YV,jV)}\nGive each call that changes code a why: a few plain words the creator sees beside that change, e.g. "gives everyone a sword when they join".\n3. Keep everything that already works; change only what the request needs. Don't add commands or features they didn't … [truncated]
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6116-L6117` → after: `L6210-L6211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6210-L6211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6210-L6211) · [Before (L6116-L6117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6116-L6117)

```diff
-     function Lo(FF, jF, pF) {
-       return Object.keys(FF).filter((FF => !pF || !(0, ZF.h)(FF))).sort(((FF, pF) => (pF === jF ? 1 : 0) - (FF === jF ? 1 : 0) || FF.localeCompare(pF)))
+     function zp(VV, XV, PV) {
+       return Object.keys(VV).filter((VV => !PV || !(0, wV.h)(VV))).sort(((VV, PV) => (PV === XV ? 1 : 0) - (VV === XV ? 1 : 0) || VV.localeCompare(PV)))
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6120-L6123` → after: `L6214-L6217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6214-L6217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6214-L6217) · [Before (L6120-L6123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6120-L6123)

```diff
-     function xo(FF, jF, pF) {
-       var HF;
-       const oF = Lo(FF, jF, pF);
-       return null !== jF && oF.includes(jF) ? jF : null !== (HF = oF[0]) && void 0 !== HF ? HF : null
+     function vp(VV, XV, PV) {
+       var tV;
+       const pV = zp(VV, XV, PV);
+       return null !== XV && pV.includes(XV) ? XV : null !== (tV = pV[0]) && void 0 !== tV ? tV : null
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6126-L6127` → after: `L6220-L6221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6220-L6221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6220-L6221) · [Before (L6126-L6127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6126-L6127)

```diff
-     function fo(FF) {
-       return FF.includes("index.ts") ? "index.ts" : "index.js"
+     function Dp(VV) {
+       return VV.includes("index.ts") ? "index.ts" : "index.js"
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6130-L6132` → after: `L6224-L6226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6224-L6226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6224-L6226) · [Before (L6130-L6132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6130-L6132)

```diff
-     function ao(FF) {
-       const jF = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:""}${fo(FF)}`;
-       return `Only ${jF} runs by itself: another file runs when ${jF} imports or requires it, so keep the import, require and export lines their files have (no import/export is for one file), and put callbacks in ${jF}.\n`
+     function Bp(VV) {
+       const XV = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:""}${Dp(VV)}`;
+       return `Only ${XV} runs by itself: another file runs when ${XV} imports or requires it, so keep the import, require and export lines their files have (no import/export is for one file), and put callbacks in ${XV}.\n`
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6135-L6136` → after: `L6229-L6230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6229-L6230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6229-L6230) · [Before (L6135-L6136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6135-L6136)

```diff
-     function Vo(FF, jF) {
-       var pF;
+     function Qp(VV, XV) {
+       var PV;
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6138-L6143` → after: `L6232-L6237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6232-L6237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6232-L6237) · [Before (L6138-L6143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6138-L6143)

```diff
-         files: HF,
-         activePath: oF
-       } = FF, vF = !0 === FF.codeBlock, WF = Lo(HF, oF, vF);
-       if (0 === WF.length || WF.every((FF => "" === HF[FF].trim()))) return vF ? "There is no code yet: the code block is empty." : WF.includes("index.ts") ? "There is no code yet: index.ts is empty. Write it in index.ts." : "There is no code yet: index.js is empty.";
-       const tF = null !== (pF = xo(HF, oF, vF)) && void 0 !== pF ? pF : WF[0];
-       return `${WF.length>1?`Their files:\n${WF.map((FF=>{const jF=""===(pF=HF[FF])?0:pF.replace(/\n$/,"").split("\n").length;var pF;return`- ${FF}: ${1===jF?"1 line":`${jF} lines`}${FF===tF?" (open in the editor, its code below)":""}`})).join("\n")}\n${vF?"":ao(WF)}\n`:""}${func … [truncated]
+         files: tV,
+         activePath: pV
+       } = VV, fV = !0 === VV.codeBlock, IV = zp(tV, pV, fV);
+       if (0 === IV.length || IV.every((VV => "" === tV[VV].trim()))) return fV ? "There is no code yet: the code block is empty." : IV.includes("index.ts") ? "There is no code yet: index.ts is empty. Write it in index.ts." : "There is no code yet: index.js is empty.";
+       const SV = null !== (PV = vp(tV, pV, fV)) && void 0 !== PV ? PV : IV[0];
+       return `${IV.length>1?`Their files:\n${IV.map((VV=>{const XV=""===(PV=tV[VV])?0:PV.replace(/\n$/,"").split("\n").length;var PV;return`- ${VV}: ${1===XV?"1 line":`${XV} lines`}${VV===SV?" (open in the editor, its code below)":""}`})).join("\n")}\n${fV?"":Bp(IV)}\n`:""}${func … [truncated]
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6146-L6147` → after: `L6240-L6241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6240-L6241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6240-L6241) · [Before (L6146-L6147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6146-L6147)

```diff
-     function Eo(FF) {
-       var jF, pF, HF, oF, vF, WF;
+     function op(VV) {
+       var XV, PV, tV, pV, fV, IV;
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6149-L6164` → after: `L6243-L6258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6243-L6258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6243-L6258) · [Before (L6149-L6164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6149-L6164)

```diff
-         codeBlock: !0 === FF.codeBlock,
-         hasCode: "" !== (null !== (jF = FF.files[null !== (pF = FF.activePath) && void 0 !== pF ? pF : ""]) && void 0 !== jF ? jF : "").trim(),
-         hasBigFile: Object.values(FF.files).some((FF => FF.length > 6e3)),
-         wantsExport: io(FF.request),
-         canAsk: !0 === FF.canAsk,
-         canRemember: !0 === (null === (HF = FF.about) || void 0 === HF ? void 0 : HF.canRemember),
-         isBigRequest: Zj(FF.request),
-         canLookUp: !0 === FF.canLookUp,
-         hasOtherFiles: Object.keys(FF.files).length > 1,
-         hasErrors: FF.errors.length > 0,
-         canChangeWorldCode: !0 === FF.canChangeWorldCode,
-         hasWorldCodeFiles: Object.keys(FF.files).some(ZF.h),
-         addsToEntryFile: !0 === FF.addsToEntryFile,
-         offersPrefabs: (oF = FF.request, vF = FF.files, WF = no(FF), "never" !== WF.offer && ("always" === WF.offer || eH(oF, 1).length > 0 || Zj(oF) || !bo(vF) && ho.test(oF))),
-         listsPrefabs: no(FF).categories,
-         looksUpDocs: !0 === FF.looksUpDocs
+         codeBlock: !0 === VV.codeBlock,
+         hasCode: "" !== (null !== (XV = VV.files[null !== (PV = VV.activePath) && void 0 !== PV ? PV : ""]) && void 0 !== XV ? XV : "").trim(),
+         hasBigFile: Object.values(VV.files).some((VV => VV.length > 6e3)),
+         wantsExport: wp(VV.request),
+         canAsk: !0 === VV.canAsk,
+         canRemember: !0 === (null === (tV = VV.about) || void 0 === tV ? void 0 : tV.canRemember),
+         isBigRequest: wX(VV.request),
+         canLookUp: !0 === VV.canLookUp,
+         hasOtherFiles: Object.keys(VV.files).length > 1,
+         hasErrors: VV.errors.length > 0,
+         canChangeWorldCode: !0 === VV.canChangeWorldCode,
+         hasWorldCodeFiles: Object.keys(VV.files).some(wV.h),
+         addsToEntryFile: !0 === VV.addsToEntryFile,
+         offersPrefabs: (pV = VV.request, fV = VV.files, IV = hp(VV), "never" !== IV.offer && ("always" === IV.offer || Rt(pV, 1).length > 0 || wX(pV) || !Ep(fV) && lp.test(pV))),
+         listsPrefabs: hp(VV).categories,
+         looksUpDocs: !0 === VV.looksUpDocs
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6168-L6170` → after: `L6262-L6264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6262-L6264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6262-L6264) · [Before (L6168-L6170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6168-L6170)

```diff
-     function no(FF) {
-       var jF;
-       return null !== (jF = FF.prefabs) && void 0 !== jF ? jF : Do
+     function hp(VV) {
+       var XV;
+       return null !== (XV = VV.prefabs) && void 0 !== XV ? XV : Cp
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6173-L6181` → after: `L6267-L6275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6267-L6275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6267-L6275) · [Before (L6173-L6181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6173-L6181)

```diff
-     function Bo(FF, jF) {
-       return "deepseek" === jF ? function(FF) {
-         const jF = so[FF ? "codeBlock" : "worldCode"];
-         return Qj.filter((FF => jF.has(FF.name)))
-       }(!0 === FF.codeBlock) : function(FF) {
-         const jF = (FF.hasCode || FF.hasBigFile) && !FF.codeBlock || !0 === FF.hasWorldCodeFiles || !0 === FF.addsToEntryFile,
-           pF = !0 === FF.canLookUp,
-           HF = FF.codeBlock && !0 === FF.canChangeWorldCode && !0 !== FF.hasWorldCodeFiles && pF,
-           oF = {
+     function qp(VV, XV) {
+       return "deepseek" === XV ? function(VV) {
+         const XV = np[VV ? "codeBlock" : "worldCode"];
+         return FX.filter((VV => XV.has(VV.name)))
+       }(!0 === VV.codeBlock) : function(VV) {
+         const XV = (VV.hasCode || VV.hasBigFile) && !VV.codeBlock || !0 === VV.hasWorldCodeFiles || !0 === VV.addsToEntryFile,
+           PV = !0 === VV.canLookUp,
+           tV = VV.codeBlock && !0 === VV.canChangeWorldCode && !0 !== VV.hasWorldCodeFiles && PV,
+           pV = {
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6183-L6184` → after: `L6277-L6278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6277-L6278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6277-L6278) · [Before (L6183-L6184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6183-L6184)

```diff
-             edit_file: FF.hasBigFile,
-             replace_function: jF,
+             edit_file: VV.hasBigFile,
+             replace_function: XV,
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6186-L6203` → after: `L6280-L6297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6280-L6297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6280-L6297) · [Before (L6186-L6203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6186-L6203)

```diff
-             add_world_code: FF.codeBlock && !0 !== FF.hasWorldCodeFiles,
-             edit_code_in_place: FF.hasCode,
-             export_game: FF.wantsExport,
-             switch_to_world_code: FF.codeBlock,
-             ask_creator: FF.canAsk,
-             remember: !0 === FF.canRemember && !FF.codeBlock,
-             plan: !0 === FF.isBigRequest && FF.canAsk && !FF.codeBlock,
-             view_file: pF && !0 === FF.hasOtherFiles && !FF.codeBlock,
-             view_world_code: HF,
-             view_chunk: pF,
-             view_game_state: pF,
-             get_docs: pF,
-             fetch_url: pF && !0 === FF.looksUpDocs,
-             find_names: pF,
-             view_errors: pF && !0 === FF.hasErrors,
-             use_prefab: !0 === FF.offersPrefabs && !FF.codeBlock,
- ... (2 more removed lines; see GitHub link above)
+             add_world_code: VV.codeBlock && !0 !== VV.hasWorldCodeFiles,
+             edit_code_in_place: VV.hasCode,
+             export_game: VV.wantsExport,
+             switch_to_world_code: VV.codeBlock,
+             ask_creator: VV.canAsk,
+             remember: !0 === VV.canRemember && !VV.codeBlock,
+             plan: !0 === VV.isBigRequest && VV.canAsk && !VV.codeBlock,
+             view_file: PV && !0 === VV.hasOtherFiles && !VV.codeBlock,
+             view_world_code: tV,
+             view_chunk: PV,
+             view_game_state: PV,
+             get_docs: PV,
+             fetch_url: PV && !0 === VV.looksUpDocs,
+             find_names: PV,
+             view_errors: PV && !0 === VV.hasErrors,
+             use_prefab: !0 === VV.offersPrefabs && !VV.codeBlock,
+ ... (2 more added lines; see GitHub link above)
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6205-L6208` → after: `L6299-L6302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6299-L6302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6299-L6302) · [Before (L6205-L6208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6205-L6208)

```diff
-         let vF = Qj.filter((FF => oF[FF.name]));
-         for (const WF of ["remember", "plan"]) vF.filter((FF => !mj(FF.name))).length > 7 && (vF = vF.filter((FF => FF.name !== WF)));
-         return vF
-       }(Eo(FF))
+         let fV = FX.filter((VV => pV[VV.name]));
+         for (const IV of ["remember", "plan"]) fV.filter((VV => !KX(VV.name))).length > 7 && (fV = fV.filter((VV => VV.name !== IV)));
+         return fV
+       }(op(VV))
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6211-L6218` → after: `L6305-L6312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6305-L6312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6305-L6312) · [Before (L6211-L6218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6211-L6218)

```diff
-     function Ao(FF, jF) {
-       var pF, HF;
-       const oF = Eo(FF),
-         vF = !0 === oF.canLookUp,
-         WF = (null !== (pF = null === (HF = FF.lookups) || void 0 === HF ? void 0 : HF.length) && void 0 !== pF ? pF : 0) > 0,
-         tF = !0 === oF.hasWorldCodeFiles,
-         KF = [oF.hasCode ? "" : "No open file has code, so don't call edit_code_in_place.", oF.hasBigFile ? "" : "Every file is short, so change them with write_file or replace_function, not edit_file.", vF ? "" : WF ? "You have looked things up as many times as you can: answer n … [truncated]
-       return KF.length > 0 ? `\n\nFor this request: ${KF.join(" ")}` : ""
+     function Gp(VV, XV) {
+       var PV, tV;
+       const pV = op(VV),
+         fV = !0 === pV.canLookUp,
+         IV = (null !== (PV = null === (tV = VV.lookups) || void 0 === tV ? void 0 : tV.length) && void 0 !== PV ? PV : 0) > 0,
+         SV = !0 === pV.hasWorldCodeFiles,
+         gV = [pV.hasCode ? "" : "No open file has code, so don't call edit_code_in_place.", pV.hasBigFile ? "" : "Every file is short, so change them with write_file or replace_function, not edit_file.", fV ? "" : IV ? "You have looked things up as many times as you can: answer n … [truncated]
+       return gV.length > 0 ? `\n\nFor this request: ${gV.join(" ")}` : ""
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6221-L6223` → after: `L6315-L6317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6315-L6317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6315-L6317) · [Before (L6221-L6223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6221-L6223)

```diff
-     function Uo(FF, jF) {
-       var pF, HF, oF, vF, WF, tF;
-       let KF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Oo,
+     function Jp(VV, XV) {
+       var PV, tV, pV, fV, IV, SV;
+       let gV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Op,
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6225-L6226` → after: `L6319-L6320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6319-L6320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6319-L6320) · [Before (L6225-L6226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6225-L6226)

```diff
-           docsInTurn: zF = !1,
-           VZ: CF = !1
+           docsInTurn: jV = !1,
+           Yw: ZV = !1
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6228-L6260` → after: `L6322-L6354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6322-L6354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6322-L6354) · [Before (L6228-L6260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6228-L6260)

```diff
-       const qF = "deepseek" === KF.format,
-         gF = Object.values(jF.files).join("\n"),
-         iF = jF.history.slice(-2).map((FF => FF.text)).join("\n"),
-         lF = `${jF.request}\n${iF}\n${jF.errors.join("\n")}`,
-         sF = !0 === jF.looksUpDocs,
-         ZF = sF && !0 === jF.canLookUp ? [] : FF.find(lF, gF, 12),
-         yF = FF.matchItemAndBlockNames(lF, 12),
-         JF = !0 === jF.codeBlock,
-         RF = JF ? "myId" : "playerId",
-         DF = Bo(jF, KF.format),
-         hF = DF.some((FF => "use_prefab" === FF.name)),
-         bF = !hF || qF && !0 !== Eo(jF).offersPrefabs ? [] : function(FF, jF, pF) {
-           if ("never" === pF.offer || "none" === pF.list) return [];
-           if ("all" === pF.list) return [...QH];
-           const HF = eH(FF, 4);
-           if (bo(jF) || !ho.test(FF) && !Zj(FF)) return HF;
- ... (17 more removed lines; see GitHub link above)
+       const cV = "deepseek" === gV.format,
+         bV = Object.values(XV.files).join("\n"),
+         kV = XV.history.slice(-2).map((VV => VV.text)).join("\n"),
+         LV = `${XV.request}\n${kV}\n${XV.errors.join("\n")}`,
+         TV = !0 === XV.looksUpDocs,
+         wV = TV && !0 === XV.canLookUp ? [] : VV.find(LV, bV, 12),
+         nV = VV.matchItemAndBlockNames(LV, 12),
+         eV = !0 === XV.codeBlock,
+         sV = eV ? "myId" : "playerId",
+         YV = qp(XV, gV.format),
+         UV = YV.some((VV => "use_prefab" === VV.name)),
+         CV = !UV || cV && !0 !== op(XV).offersPrefabs ? [] : function(VV, XV, PV) {
+           if ("never" === PV.offer || "none" === PV.list) return [];
+           if ("all" === PV.list) return [...rt];
+           const tV = Rt(VV, 4);
+           if (Ep(XV) || !lp.test(VV) && !wX(VV)) return tV;
+ ... (17 more added lines; see GitHub link above)
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6262` → after: `L6356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6356) · [Before (L6262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6262)

```diff
-           content: yo([JF ? Qo(sF) : Yo(sF), ...sF ? [] : [JF ? `## World Code callbacks (all of them; only for World Code, never in the code block)\n${FF.index("callback")}` : `## Callbacks (all of them)\n${FF.index("callback")}`, `## API methods (all of them, call as api.name(. … [truncated]
+           content: sp([eV ? rp(TV) : Fp(TV), ...TV ? [] : [eV ? `## World Code callbacks (all of them; only for World Code, never in the code block)\n${VV.index("callback")}` : `## Callbacks (all of them)\n${VV.index("callback")}`, `## API methods (all of them, call as api.name(. … [truncated]
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6269-L6274` → after: `L6363-L6368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6363-L6368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6363-L6368) · [Before (L6269-L6274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6269-L6274)

```diff
-             hasWorldCodeFiles: !0 === Eo(jF).hasWorldCodeFiles,
-             hasLookedUp: (null !== (pF = null === (HF = jF.lookups) || void 0 === HF ? void 0 : HF.length) && void 0 !== pF ? pF : 0) > 0,
-             movesToWorldCode: !0 === jF.canChangeWorldCode,
-             listedPrefabs: bF,
-             guidesToPrefabs: !0 === no(jF).guide
-           })].filter((FF => "" !== FF)).join("\n\n"), DF, KF.format, KF.nativeTools)
+             hasWorldCodeFiles: !0 === op(XV).hasWorldCodeFiles,
+             hasLookedUp: (null !== (PV = null === (tV = XV.lookups) || void 0 === tV ? void 0 : tV.length) && void 0 !== PV ? PV : 0) > 0,
+             movesToWorldCode: !0 === XV.canChangeWorldCode,
+             listedPrefabs: CV,
+             guidesToPrefabs: !0 === hp(XV).guide
+           })].filter((VV => "" !== VV)).join("\n\n"), YV, gV.format, gV.nativeTools)
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6276-L6279` → after: `L6370-L6373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6370-L6373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6370-L6373) · [Before (L6276-L6279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6276-L6279)

```diff
-       if (!qF)
-         for (const EF of jF.history) QF.push({
-           role: EF.role,
-           content: EF.text
+       if (!cV)
+         for (const DV of XV.history) FV.push({
+           role: DV.role,
+           content: DV.text
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6281-L6289` → after: `L6375-L6383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6375-L6383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6375-L6383) · [Before (L6281-L6289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6281-L6289)

```diff
-       const mF = qF && !CF && jF.history.length > 0 ? `Earlier in this chat:\n${jF.history.map((FF=>`${"user"===FF.role?"They asked":"You answered"}: ${FF.text}`)).join("\n")}\n\n` : "",
-         IF = null !== (oF = jF.about) && void 0 !== oF && oF.notes.length ? `AI notes (notes they kept):\n${jF.about.notes.map((FF=>`- ${FF}`)).join("\n")}\n\n` : "",
-         MF = null !== (vF = jF.about) && void 0 !== vF && vF.outline ? `Outline of their code:\n${jF.about.outline}\n\n` : "",
-         TF = jF.errors.length > 0 ? `\n\nErrors their world showed recently:\n${jF.errors.slice(-5).join("\n")}` : "",
-         LF = null === (WF = jF.failedEdits) || void 0 === WF || !WF.length || qF && CF ? "" : `\n\nWhat happened to your last answer's changes:\n${function(FF,jF){return FF.map((FF=>tp[jF].editFailure(FF.tool,Ro(FF)))).join("\n\n")}(jF.failedEdits,KF.format)}`,
-         xF = [...zF ? XF : [], ...qF ? [OF, YF] : []].filter((FF => "" !== FF)).map((FF => `${FF}\n\n`)).join(""),
-         fF = null === (tF = jF.lookups) || void 0 === tF || !tF.length || qF && CF ? "" : `\n\nWhat you looked up for this request:\n${aF=jF.lookups,VF=KF.format,aF.map((FF=>tp[VF].lookupResult(FF.tool,FF.about,FF.text))).join("\n\n")}`;
-       var aF, VF;
-       return QF.push({
+       const KV = cV && !ZV && XV.history.length > 0 ? `Earlier in this chat:\n${XV.history.map((VV=>`${"user"===VV.role?"They asked":"You answered"}: ${VV.text}`)).join("\n")}\n\n` : "",
+         rV = null !== (pV = XV.about) && void 0 !== pV && pV.notes.length ? `AI notes (notes they kept):\n${XV.about.notes.map((VV=>`- ${VV}`)).join("\n")}\n\n` : "",
+         WV = null !== (fV = XV.about) && void 0 !== fV && fV.outline ? `Outline of their code:\n${XV.about.outline}\n\n` : "",
+         dV = XV.errors.length > 0 ? `\n\nErrors their world showed recently:\n${XV.errors.slice(-5).join("\n")}` : "",
+         aV = null === (IV = XV.failedEdits) || void 0 === IV || !IV.length || cV && ZV ? "" : `\n\nWhat happened to your last answer's changes:\n${function(VV,XV){return VV.map((VV=>ZP[XV].editFailure(VV.tool,Up(VV)))).join("\n\n")}(XV.failedEdits,gV.format)}`,
+         iV = [...jV ? OV : [], ...cV ? [lV, EV] : []].filter((VV => "" !== VV)).map((VV => `${VV}\n\n`)).join(""),
+         zV = null === (SV = XV.lookups) || void 0 === SV || !SV.length || cV && ZV ? "" : `\n\nWhat you looked up for this request:\n${uV=XV.lookups,vV=gV.format,uV.map((VV=>ZP[vV].lookupResult(VV.tool,VV.about,VV.text))).join("\n\n")}`;
+       var uV, vV;
+       return FV.push({
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6292` → after: `L6386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6386) · [Before (L6292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6292)

```diff
-       }), QF
+       }), FV
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6294` → after: `L6388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6388) · [Before (L6294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6294)

```diff
-     var eo = pF(42218);
+     var Np = PV(42757);
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6296-L6297` → after: `L6390-L6391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6390-L6391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6390-L6391) · [Before (L6296-L6297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6296-L6297)

```diff
-     function Go(FF) {
-       var jF, pF, HF, oF, vF, WF;
+     function Rp(VV) {
+       var XV, PV, tV, pV, fV, IV;
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6299-L6301` → after: `L6393-L6395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6393-L6395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6393-L6395) · [Before (L6299-L6301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6299-L6301)

```diff
-         args: tF
-       } = FF;
-       switch (FF.name) {
+         args: SV
+       } = VV;
+       switch (VV.name) {
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6303` → after: `L6397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6397) · [Before (L6303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6303)

```diff
-           return null !== (jF = tF.path) && void 0 !== jF ? jF : "a file";
+           return null !== (XV = SV.path) && void 0 !== XV ? XV : "a file";
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6307` → after: `L6401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6401) · [Before (L6307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6307)

```diff
-           return tF.position ? `the blocks near ${null!==(pF=null===(HF=(0,eo.f)(tF.position))||void 0===HF?void 0:HF.map(Math.floor).join(", "))&&void 0!==pF?pF:tF.position}` : "the blocks around you";
+           return SV.position ? `the blocks near ${null!==(PV=null===(tV=(0,Np.h)(SV.position))||void 0===tV?void 0:tV.map(Math.floor).join(", "))&&void 0!==PV?PV:SV.position}` : "the blocks around you";
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6311` → after: `L6405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6405) · [Before (L6311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6311)

```diff
-           return tF.name ? `the docs for ${tF.name}` : `the list of ${wo(null!==(oF=tF.list)&&void 0!==oF?oF:So)}`;
+           return SV.name ? `the docs for ${SV.name}` : `the list of ${Ap(null!==(pV=SV.list)&&void 0!==pV?pV:Mp)}`;
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6313-L6317` → after: `L6407-L6411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6407-L6411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6407-L6411) · [Before (L6313-L6317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6313-L6317)

```diff
-           return function(FF) {
-             const jF = void 0 === FF ? null : hF(FF);
-             if (null === jF) return null !== FF && void 0 !== FF ? FF : "a docs page";
-             return bF(jF) ? "the list of docs pages" : `the docs page ${function(FF){const jF=(0,JF.A)(FF);return null===jF?FF:`${jF.name}${null===jF.part?"":`/${jF.part}`}`}(jF)}`
-           }(tF.url);
+           return function(VV) {
+             const XV = void 0 === VV ? null : UV(VV);
+             if (null === XV) return null !== VV && void 0 !== VV ? VV : "a docs page";
+             return CV(XV) ? "the list of docs pages" : `the docs page ${function(VV){const XV=(0,eV.z)(VV);return null===XV?VV:`${XV.name}${null===XV.part?"":`/${XV.part}`}`}(XV)}`
+           }(SV.url);
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6319` → after: `L6413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6413) · [Before (L6319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6319)

```diff
-           return `names for "${null!==(vF=tF.words)&&void 0!==vF?vF:""}"`;
+           return `names for "${null!==(fV=SV.words)&&void 0!==fV?fV:""}"`;
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6323` → after: `L6417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6417) · [Before (L6323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6323)

```diff
-           return tF.category ? `the ready-made ${tF.category} games` : "the ready-made games";
+           return SV.category ? `the ready-made ${SV.category} games` : "the ready-made games";
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6325` → after: `L6419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6419) · [Before (L6325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6325)

```diff
-           return `the ready-made ${null!==(WF=tF.name)&&void 0!==WF?WF:"game"}`
+           return `the ready-made ${null!==(IV=SV.name)&&void 0!==IV?IV:"game"}`
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6328` → after: `L6422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6422) · [Before (L6328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6328)

```diff
-     const So = "functions";
+     const Mp = "functions";
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6330-L6331` → after: `L6424-L6425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6424-L6425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6424-L6425) · [Before (L6330-L6331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6330-L6331)

```diff
-     function wo(FF) {
-       return FF.trim().toLowerCase().replace(/[\s_]+/g, " ").replace(/s?$/, "s")
+     function Ap(VV) {
+       return VV.trim().toLowerCase().replace(/[\s_]+/g, " ").replace(/s?$/, "s")
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6334-L6335` → after: `L6428-L6429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6428-L6429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6428-L6429) · [Before (L6334-L6335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6334-L6335)

```diff
-     function co(FF) {
-       return "get_docs" === FF.name || "fetch_url" === FF.name
+     function yp(VV) {
+       return "get_docs" === VV.name || "fetch_url" === VV.name
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6337-L6340` → after: `L6431-L6434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6431-L6434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6431-L6434) · [Before (L6337-L6340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6337-L6340)

```diff
-     async function uo(FF, jF) {
-       var pF;
-       const HF = Go(FF),
-         oF = jF => ({
+     async function xp(VV, XV) {
+       var PV;
+       const tV = Rp(VV),
+         pV = XV => ({
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6342-L6344` → after: `L6436-L6438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6436-L6438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6436-L6438) · [Before (L6342-L6344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6342-L6344)

```diff
-             tool: FF.name,
-             about: HF,
-             text: jF
+             tool: VV.name,
+             about: tV,
+             text: XV
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6347` → after: `L6441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6441) · [Before (L6347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6347)

```diff
-       switch (FF.name) {
+       switch (VV.name) {
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6349` → after: `L6443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6443) · [Before (L6349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6349)

```diff
-           return oF((tF = FF.args.path, KF = jF.files, void 0 === tF ? "No path was given: give the path of a file from the list." : Object.hasOwn(KF, tF) ? "" === KF[tF] ? `${tF} is empty.` : KF[tF] : `There is no file called ${tF}. Their files are: ${Object.keys(KF).join(", ")} … [truncated]
+           return pV((SV = VV.args.path, gV = XV.files, void 0 === SV ? "No path was given: give the path of a file from the list." : Object.hasOwn(gV, SV) ? "" === gV[SV] ? `${SV} is empty.` : gV[SV] : `There is no file called ${SV}. Their files are: ${Object.keys(gV).join(", ")} … [truncated]
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6351-L6356` → after: `L6445-L6450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6445-L6450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6445-L6450) · [Before (L6351-L6356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6351-L6356)

```diff
-           const FF = jF.readWorldCode ? await jF.readWorldCode() : null;
-           if (null === FF) return oF("World Code couldn't be read, so it can't be changed from here. Give its part with add_world_code instead.");
-           const pF = Object.keys(FF).sort(),
-             HF = Object.fromEntries(pF.map((jF => [`${ZF.n}${jF}`, FF[jF]]))),
-             vF = pF.map((jF => `${ZF.n}${jF}:\n${""===FF[jF]?"(empty)":FF[jF]}`)).join("\n\n"),
-             WF = pF.length > 1 ? `\n\n${ao(pF,ZF.n)}` : "";
+           const VV = XV.readWorldCode ? await XV.readWorldCode() : null;
+           if (null === VV) return pV("World Code couldn't be read, so it can't be changed from here. Give its part with add_world_code instead.");
+           const PV = Object.keys(VV).sort(),
+             tV = Object.fromEntries(PV.map((XV => [`${wV.m}${XV}`, VV[XV]]))),
+             fV = PV.map((XV => `${wV.m}${XV}:\n${""===VV[XV]?"(empty)":VV[XV]}`)).join("\n\n"),
+             IV = PV.length > 1 ? `\n\n${Bp(PV,wV.m)}` : "";
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6358-L6359` → after: `L6452-L6453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6452-L6453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6452-L6453) · [Before (L6358-L6359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6358-L6359)

```diff
-             ...oF("" === vF ? `World Code has no code yet: ${ZF.n}index.js is empty.` : `${vF}${WF}`),
-             worldCodeFiles: HF
+             ...pV("" === fV ? `World Code has no code yet: ${wV.m}index.js is empty.` : `${fV}${IV}`),
+             worldCodeFiles: tV
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6363` → after: `L6457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6457) · [Before (L6363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6363)

```diff
-           return oF(await jF.viewChunk((0, eo.f)(FF.args.position)));
+           return pV(await XV.viewChunk((0, Np.h)(VV.args.position)));
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6365` → after: `L6459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6459) · [Before (L6365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6365)

```diff
-           return oF(await jF.viewGameState());
+           return pV(await XV.viewGameState());
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6367-L6370` → after: `L6461-L6464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6461-L6464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6461-L6464) · [Before (L6367-L6370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6367-L6370)

```diff
-           return oF(function(FF, jF, pF) {
-             if (void 0 === FF) {
-               const FF = (0, YF.b)(bj, wo(null !== jF && void 0 !== jF ? jF : So));
-               return void 0 === FF ? `There is no list called ${jF}: ask for ${Oj}.` : pF.index(FF)
+           return pV(function(VV, XV, PV) {
+             if (void 0 === VV) {
+               const VV = (0, EV.b)(CX, Ap(null !== XV && void 0 !== XV ? XV : Mp));
+               return void 0 === VV ? `There is no list called ${XV}: ask for ${lX}.` : PV.index(VV)
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6372-L6376` → after: `L6466-L6470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6466-L6470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6466-L6470) · [Before (L6372-L6376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6372-L6376)

```diff
-             const HF = pF.section(FF);
-             if (HF) return HF.text;
-             const oF = pF.find(FF, "", 3).map((FF => FF.name)).join(", ");
-             return `Nothing is called ${FF}.${""===oF?"":` The closest names are: ${oF}.`}`
-           }(FF.args.name, FF.args.list, jF.docs));
+             const tV = PV.section(VV);
+             if (tV) return tV.text;
+             const pV = PV.find(VV, "", 3).map((VV => VV.name)).join(", ");
+             return `Nothing is called ${VV}.${""===pV?"":` The closest names are: ${pV}.`}`
+           }(VV.args.name, VV.args.list, XV.docs));
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6378` → after: `L6472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6472) · [Before (L6378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6378)

```diff
-           return oF(await jF.fetchDocsPage(null !== (pF = FF.args.url) && void 0 !== pF ? pF : ""));
+           return pV(await XV.fetchDocsPage(null !== (PV = VV.args.url) && void 0 !== PV ? PV : ""));
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6380-L6382` → after: `L6474-L6476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6474-L6476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6474-L6476) · [Before (L6380-L6382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6380-L6382)

```diff
-           var vF, WF;
-           const pF = jF.docs.searchNames(null !== (vF = FF.args.words) && void 0 !== vF ? vF : "", 20);
-           return oF(pF.length > 0 ? pF.join(", ") : `No block, item or mob name has any of the words "${null!==(WF=FF.args.words)&&void 0!==WF?WF:""}".`)
+           var fV, IV;
+           const PV = XV.docs.searchNames(null !== (fV = VV.args.words) && void 0 !== fV ? fV : "", 20);
+           return pV(PV.length > 0 ? PV.join(", ") : `No block, item or mob name has any of the words "${null!==(IV=VV.args.words)&&void 0!==IV?IV:""}".`)
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6385` → after: `L6479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6479) · [Before (L6385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6385)

```diff
-           return oF(jF.errors.length > 0 ? jF.errors.slice(-30).join("\n") : "Their world showed no errors recently.");
+           return pV(XV.errors.length > 0 ? XV.errors.slice(-30).join("\n") : "Their world showed no errors recently.");
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6387` → after: `L6481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6481) · [Before (L6387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6387)

```diff
-           return oF(AH(FF.args.category));
+           return pV(Jt(VV.args.category));
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6389-L6392` → after: `L6483-L6486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6483-L6486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6483-L6486) · [Before (L6389-L6392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6389-L6392)

```diff
-           return oF(function(FF, jF) {
-             const pF = void 0 === FF ? null : MH(FF);
-             return pF ? UH(pF, jF) : `There is no prefab called ${null!==FF&&void 0!==FF?FF:"that"}.\n${AH()}`
-           }(FF.args.name, !0 === jF.showPrefabCode))
+           return pV(function(VV, XV) {
+             const PV = void 0 === VV ? null : it(VV);
+             return PV ? Nt(PV, XV) : `There is no prefab called ${null!==VV&&void 0!==VV?VV:"that"}.\n${Jt()}`
+           }(VV.args.name, !0 === XV.showPrefabCode))
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6394` → after: `L6488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6488) · [Before (L6394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6394)

```diff
-       var tF, KF
+       var SV, gV
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6396-L6399` → after: `L6490-L6493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6490-L6493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6490-L6493) · [Before (L6396-L6399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6396-L6399)

```diff
-     var ro = pF(54881);
-     let ko = [],
-       Po = 0,
-       No = null;
+     var Hp = PV(55279);
+     let mp = [],
+       Vf = 0,
+       Xf = null;
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6401-L6403` → after: `L6495-L6497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6495-L6497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6495-L6497) · [Before (L6401-L6403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6401-L6403)

```diff
-     function Fv() {
-       No ??= setTimeout((() => {
-         jv()
+     function Pf() {
+       Xf ??= setTimeout((() => {
+         tf()
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6406-L6410` → after: `L6500-L6504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6500-L6504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6500-L6504) · [Before (L6406-L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6406-L6410)

```diff
-     async function jv() {
-       null !== No && (clearTimeout(No), No = null);
-       const FF = ko.slice(0, 40);
-       ko = ko.slice(40), ko.length > 0 && (No = setTimeout((() => {
-         jv()
+     async function tf() {
+       null !== Xf && (clearTimeout(Xf), Xf = null);
+       const VV = mp.slice(0, 40);
+       mp = mp.slice(40), mp.length > 0 && (Xf = setTimeout((() => {
+         tf()
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6412-L6416` → after: `L6506-L6510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6506-L6510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6506-L6510) · [Before (L6412-L6416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6412-L6416)

```diff
-       const jF = Po;
-       if (Po = 0, 0 !== FF.length || 0 !== jF) try {
-         await (0, ro.postToGameServer)("/ai-helper/usage", {
-           calls: FF,
-           pastes: jF
+       const XV = Vf;
+       if (Vf = 0, 0 !== VV.length || 0 !== XV) try {
+         await (0, Hp.postToGameServer)("/ai-helper/usage", {
+           calls: VV,
+           pastes: XV
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6420` → after: `L6514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6514) · [Before (L6420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6420)

```diff
-     const pv = 6e4;
+     const pf = 6e4;
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6425-L6427` → after: `L6519-L6521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6519-L6521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6519-L6521) · [Before (L6425-L6427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6425-L6427)

```diff
-       record(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-         this.calls.set(FF, [...this.recent(FF, jF), jF])
+       record(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+         this.calls.set(VV, [...this.recent(VV, XV), XV])
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6429-L6433` → after: `L6523-L6527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6523-L6527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6523-L6527) · [Before (L6429-L6433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6429-L6433)

```diff
-       markFull(FF) {
-         var jF;
-         let pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now(),
-           HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         this.fullUntil.set(FF, Math.max(null !== (jF = this.fullUntil.get(FF)) && void 0 !== jF ? jF : 0, pF + Math.max(HF, pv)))
+       markFull(VV) {
+         var XV;
+         let PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now(),
+           tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this.fullUntil.set(VV, Math.max(null !== (XV = this.fullUntil.get(VV)) && void 0 !== XV ? XV : 0, PV + Math.max(tV, pf)))
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6435-L6437` → after: `L6529-L6531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6529-L6531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6529-L6531) · [Before (L6435-L6437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6435-L6437)

```diff
-       callsInLastMinute(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-         return this.recent(FF, jF).length
+       callsInLastMinute(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+         return this.recent(VV, XV).length
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6439-L6444` → after: `L6533-L6538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6533-L6538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6533-L6538) · [Before (L6439-L6444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6439-L6444)

```diff
-       freeAt(FF) {
-         var jF;
-         let pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-         const HF = this.recent(FF, pF),
-           oF = HF.length < 2 ? pF : HF[HF.length - 2] + pv;
-         return Math.max(oF, null !== (jF = this.fullUntil.get(FF)) && void 0 !== jF ? jF : 0, pF)
+       freeAt(VV) {
+         var XV;
+         let PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+         const tV = this.recent(VV, PV),
+           pV = tV.length < 2 ? PV : tV[tV.length - 2] + pf;
+         return Math.max(pV, null !== (XV = this.fullUntil.get(VV)) && void 0 !== XV ? XV : 0, PV)
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6446-L6448` → after: `L6540-L6542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6540-L6542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6540-L6542) · [Before (L6446-L6448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6446-L6448)

```diff
-       firstFreeAt(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-         return Math.min(...FF.map((FF => this.freeAt(FF, jF))))
+       firstFreeAt(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+         return Math.min(...VV.map((VV => this.freeAt(VV, XV))))
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6453-L6455` → after: `L6547-L6549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6547-L6549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6547-L6549) · [Before (L6453-L6455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6453-L6455)

```diff
-       recent(FF, jF) {
-         var pF;
-         return (null !== (pF = this.calls.get(FF)) && void 0 !== pF ? pF : []).filter((FF => jF - FF < pv))
+       recent(VV, XV) {
+         var PV;
+         return (null !== (PV = this.calls.get(VV)) && void 0 !== PV ? PV : []).filter((VV => XV - VV < pf))
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6459-L6460` → after: `L6553-L6554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6553-L6554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6553-L6554) · [Before (L6459-L6460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6459-L6460)

```diff
-     function Hv(FF) {
-       return FF > 36e5
+     function ff(VV) {
+       return VV > 36e5
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6463-L6466` → after: `L6557-L6560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6557-L6560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6557-L6560) · [Before (L6463-L6466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6463-L6466)

```diff
-     function ov(FF, jF) {
-       var pF;
-       const HF = null === (pF = FF.headers.get(jF)) || void 0 === pF ? void 0 : pF.trim();
-       return void 0 !== HF && /^\d+$/.test(HF) ? Number(HF) : null
+     function If(VV, XV) {
+       var PV;
+       const tV = null === (PV = VV.headers.get(XV)) || void 0 === PV ? void 0 : PV.trim();
+       return void 0 !== tV && /^\d+$/.test(tV) ? Number(tV) : null
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6469-L6472` → after: `L6563-L6566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6563-L6566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6563-L6566) · [Before (L6469-L6472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6469-L6472)

```diff
-     function vv(FF) {
-       var jF;
-       const pF = null !== (jF = ov(FF, "retry-after")) && void 0 !== jF ? jF : ov(FF, "ratelimit-reset");
-       return null === pF ? null : 1e3 * pF
+     function Sf(VV) {
+       var XV;
+       const PV = null !== (XV = If(VV, "retry-after")) && void 0 !== XV ? XV : If(VV, "ratelimit-reset");
+       return null === PV ? null : 1e3 * PV
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6475-L6476` → after: `L6569-L6570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6569-L6570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6569-L6570) · [Before (L6475-L6476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6475-L6476)

```diff
-     function Wv(FF, jF) {
-       return `${function(FF){var jF;if("string"===typeof FF)return FF;if(429!==FF.status)return`http-${FF.status}`;if(Hv(null!==(jF=vv(FF))&&void 0!==jF?jF:0))return"yearly-limit";const pF=ov(FF,"retry-after");return null===pF?"busy":`busy-ra${pF}`}(jF)}__${FF.replace(/[^A-Za-z0- … [truncated]
+     function gf(VV, XV) {
+       return `${function(VV){var XV;if("string"===typeof VV)return VV;if(429!==VV.status)return`http-${VV.status}`;if(ff(null!==(XV=Sf(VV))&&void 0!==XV?XV:0))return"yearly-limit";const PV=If(VV,"retry-after");return null===PV?"busy":`busy-ra${PV}`}(XV)}__${VV.replace(/[^A-Za-z0- … [truncated]
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6479-L6480` → after: `L6573-L6574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6573-L6574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6573-L6574) · [Before (L6479-L6480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6479-L6480)

```diff
-       constructor(FF) {
-         this.loadReporter = FF, this.reportedCodes = new Set
+       constructor(VV) {
+         this.loadReporter = VV, this.reportedCodes = new Set
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6482-L6484` → after: `L6576-L6578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6576-L6578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6576-L6578) · [Before (L6482-L6484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6482-L6484)

```diff
-       qq(FF, jF) {
-         const pF = Wv(FF, jF);
-         "undefined" === typeof window || this.reportedCodes.has(pF) || this.reportedCodes.size >= 2 || (this.reportedCodes.add(pF), this.loadReporter().then((jF => {
+       gc(VV, XV) {
+         const PV = gf(VV, XV);
+         "undefined" === typeof window || this.reportedCodes.has(PV) || this.reportedCodes.size >= 2 || (this.reportedCodes.add(PV), this.loadReporter().then((XV => {
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6486-L6490` → after: `L6580-L6584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6580-L6584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6580-L6584) · [Before (L6486-L6490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6486-L6490)

```diff
-             reportCappedWasmFailure: HF
-           } = jF;
-           HF("ai_helper_failed", `World Code AI: ${FF} failed`, pF)
-         })).catch((FF => {
-           console.error("World Code AI: couldn't report a failure", FF)
+             reportCappedWasmFailure: tV
+           } = XV;
+           tV("ai_helper_failed", `World Code AI: ${VV} failed`, PV)
+         })).catch((VV => {
+           console.error("World Code AI: couldn't report a failure", VV)
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6493-L6498` → after: `L6587-L6592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6587-L6592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6587-L6592) · [Before (L6493-L6498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6493-L6498)

```diff
-     }((() => pF.e(230).then((() => pF(35847)))));
-     const tv = /\n{3,}/,
-       Kv = /<tool_call\b|<function=/;
-     class zv extends Error {
-       constructor(FF, jF) {
-         super(`World Code AI ${FF}`), this.reason = FF, this.why = jF
+     }((() => PV.e(230).then((() => PV(36243)))));
+     const jf = /\n{3,}/,
+       Zf = /<tool_call\b|<function=/;
+     class bf extends Error {
+       constructor(VV, XV) {
+         super(`World Code AI ${VV}`), this.reason = VV, this.why = XV
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6502-L6504` → after: `L6596-L6598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6596-L6598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6596-L6598) · [Before (L6502-L6504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6502-L6504)

```diff
-     function Cv(FF, jF) {
-       var pF, HF, oF, vF, WF;
-       const tF = FF[null !== (pF = jF.index) && void 0 !== pF ? pF : 0] ??= {
+     function kf(VV, XV) {
+       var PV, tV, pV, fV, IV;
+       const SV = VV[null !== (PV = XV.index) && void 0 !== PV ? PV : 0] ??= {
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6508` → after: `L6602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6602) · [Before (L6508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6508)

```diff
-       tF.name += null !== (HF = null === (oF = jF.function) || void 0 === oF ? void 0 : oF.name) && void 0 !== HF ? HF : "", tF.args += null !== (vF = null === (WF = jF.function) || void 0 === WF ? void 0 : WF.arguments) && void 0 !== vF ? vF : ""
+       SV.name += null !== (tV = null === (pV = XV.function) || void 0 === pV ? void 0 : pV.name) && void 0 !== tV ? tV : "", SV.args += null !== (fV = null === (IV = XV.function) || void 0 === IV ? void 0 : IV.arguments) && void 0 !== fV ? fV : ""
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6511-L6512` → after: `L6605-L6606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6605-L6606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6605-L6606) · [Before (L6511-L6512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6511-L6512)

```diff
-     function qv(FF) {
-       return "mcp" === FF ? "simple" : FF
+     function Lf(VV) {
+       return "mcp" === VV ? "simple" : VV
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6515-L6517` → after: `L6609-L6611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6609-L6611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6609-L6611) · [Before (L6515-L6517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6515-L6517)

```diff
-     function gv(FF, jF, pF, HF) {
-       let oF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-       return iv(FF, jF, pF, qv(HF), oF).answer
+     function Tf(VV, XV, PV, tV) {
+       let pV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+       return wf(VV, XV, PV, Lf(tV), pV).answer
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6520-L6523` → after: `L6614-L6617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6614-L6617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6614-L6617) · [Before (L6520-L6523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6520-L6523)

```diff
-     function iv(FF, jF, pF, HF, oF) {
-       const vF = pF.flatMap((FF => {
-         const jF = Rp(FF.name, FF.args);
-         return null === jF ? [] : [Zo(Cp(HF), jF.name, jF.args)]
+     function wf(VV, XV, PV, tV, pV) {
+       const fV = PV.flatMap((VV => {
+         const XV = CP(VV.name, VV.args);
+         return null === XV ? [] : [ep(kP(tV), XV.name, XV.args)]
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6525-L6532` → after: `L6619-L6626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6619-L6626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6619-L6626) · [Before (L6525-L6532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6525-L6532)

```diff
-       let WF = !1;
-       return 0 !== vF.length || 0 !== hp(FF, HF).length || FF.includes("```") || (vF.push(...oF ? [] : function(FF, jF) {
-         let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-         const HF = new Map;
-         for (const tF of Dp(FF, jF)) {
-           const FF = Object.values(tF.args).some((FF => void 0 !== FF && pF.includes(FF.trim())));
-           var oF, vF, WF;
-           "export_game" === tF.name || "switch_to_world_code" === tF.name || mj(tF.name) || FF || HF.set(`${tF.name} ${null!==(oF=tF.args.path)&&void 0!==oF?oF:""} ${null!==(vF=tF.args.search)&&void 0!==vF?vF:""} ${null!==(WF=tF.args.name)&&void 0!==WF?WF:""}`, tF.source)
+       let IV = !1;
+       return 0 !== fV.length || 0 !== EP(VV, tV).length || VV.includes("```") || (fV.push(...pV ? [] : function(VV, XV) {
+         let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+         const tV = new Map;
+         for (const SV of lP(VV, XV)) {
+           const VV = Object.values(SV.args).some((VV => void 0 !== VV && PV.includes(VV.trim())));
+           var pV, fV, IV;
+           "export_game" === SV.name || "switch_to_world_code" === SV.name || KX(SV.name) || VV || tV.set(`${SV.name} ${null!==(pV=SV.args.path)&&void 0!==pV?pV:""} ${null!==(fV=SV.args.search)&&void 0!==fV?fV:""} ${null!==(IV=SV.args.name)&&void 0!==IV?IV:""}`, SV.source)
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6534-L6537` → after: `L6628-L6631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6628-L6631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6628-L6631) · [Before (L6534-L6537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6534-L6537)

```diff
-         return [...new Set(HF.values())]
-       }(jF, HF, Io)), WF = vF.length > 0), {
-         answer: [FF, ...vF].join("\n\n").trim(),
-         hasCallsFromReasoning: WF
+         return [...new Set(tV.values())]
+       }(XV, tV, dp)), IV = fV.length > 0), {
+         answer: [VV, ...fV].join("\n\n").trim(),
+         hasCallsFromReasoning: IV
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6540-L6543` → after: `L6634-L6637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6634-L6637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6634-L6637) · [Before (L6540-L6543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6540-L6543)

```diff
-     async function lv(FF, jF) {
-       const pF = FF.getReader(),
-         HF = new TextDecoder;
-       let oF = "";
+     async function nf(VV, XV) {
+       const PV = VV.getReader(),
+         tV = new TextDecoder;
+       let pV = "";
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6546-L6550` → after: `L6640-L6644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6640-L6644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6640-L6644) · [Before (L6546-L6550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6546-L6550)

```diff
-           done: FF,
-           value: vF
-         } = await pF.read();
-         if (FF) break;
-         oF += HF.decode(vF, {
+           done: VV,
+           value: fV
+         } = await PV.read();
+         if (VV) break;
+         pV += tV.decode(fV, {
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6553-L6559` → after: `L6647-L6653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6647-L6653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6647-L6653) · [Before (L6553-L6559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6553-L6559)

```diff
-         let WF = oF.indexOf("\n");
-         for (; - 1 !== WF;) {
-           const FF = oF.slice(0, WF).trim();
-           if (oF = oF.slice(WF + 1), WF = oF.indexOf("\n"), !FF.startsWith("data:")) continue;
-           const pF = FF.slice(5).trim();
-           if ("[DONE]" === pF) return;
-           let HF;
+         let IV = pV.indexOf("\n");
+         for (; - 1 !== IV;) {
+           const VV = pV.slice(0, IV).trim();
+           if (pV = pV.slice(IV + 1), IV = pV.indexOf("\n"), !VV.startsWith("data:")) continue;
+           const PV = VV.slice(5).trim();
+           if ("[DONE]" === PV) return;
+           let tV;
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6561` → after: `L6655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6655) · [Before (L6561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6561)

```diff
-             HF = JSON.parse(pF)
+             tV = JSON.parse(PV)
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6565` → after: `L6659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6659) · [Before (L6565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6565)

```diff
-           jF(HF)
+           XV(tV)
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6570-L6571` → after: `L6664-L6665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6664-L6665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6664-L6665) · [Before (L6570-L6571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6570-L6571)

```diff
-     function sv(FF) {
-       return FF.map((FF => ({
+     function ef(VV) {
+       return VV.map((VV => ({
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6574-L6576` → after: `L6668-L6670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6668-L6670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6668-L6670) · [Before (L6574-L6576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6574-L6576)

```diff
-           name: FF.name,
-           description: FF.description,
-           parameters: FF.inputSchema
+           name: VV.name,
+           description: VV.description,
+           parameters: VV.inputSchema
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6581-L6601` → after: `L6675-L6695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6675-L6695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6675-L6695) · [Before (L6581-L6601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6581-L6601)

```diff
-     function Zv(FF, jF, pF, HF, oF) {
-       var vF;
-       let WF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         tF = jF;
-       var KF;
-       FF.nativeTools && WF && (tF = null !== (KF = function(FF) {
-         const jF = FF.trimStart(),
-           pF = tv.exec(jF),
-           HF = Kv.exec(jF);
-         if (null === pF || null !== HF && HF.index < pF.index) return null;
-         const oF = jF.slice(pF.index + pF[0].length);
-         return "" === oF.trim() ? null : oF
-       }(tF)) && void 0 !== KF ? KF : tF);
-       tF = tF.replace(/<think>[\s\S]*?<\/think>/g, "").trim();
-       const zF = iv(tF, pF, HF, null !== (vF = FF.callFormat) && void 0 !== vF ? vF : "simple", oF);
-       return "" === zF.answer ? null : {
- ... (5 more removed lines; see GitHub link above)
+     function sf(VV, XV, PV, tV, pV) {
+       var fV;
+       let IV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         SV = XV;
+       var gV;
+       VV.nativeTools && IV && (SV = null !== (gV = function(VV) {
+         const XV = VV.trimStart(),
+           PV = jf.exec(XV),
+           tV = Zf.exec(XV);
+         if (null === PV || null !== tV && tV.index < PV.index) return null;
+         const pV = XV.slice(PV.index + PV[0].length);
+         return "" === pV.trim() ? null : pV
+       }(SV)) && void 0 !== gV ? gV : SV);
+       SV = SV.replace(/<think>[\s\S]*?<\/think>/g, "").trim();
+       const jV = wf(SV, PV, tV, null !== (fV = VV.callFormat) && void 0 !== fV ? fV : "simple", pV);
+       return "" === jV.answer ? null : {
+ ... (5 more added lines; see GitHub link above)
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6605-L6640` → after: `L6699-L6734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6699-L6734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6699-L6734) · [Before (L6605-L6640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6605-L6640)

```diff
-     function yv(FF) {
-       const jF = FF.trim();
-       return jF.length <= 400 && !/<tool_call|<function=|<\|channel\|>|```/.test(jF) && !/^\s*(?:\d+[.)]|[-*\u2022])\s/m.test(jF) && /^(?:I['\u2019]ll|I will|I['\u2019]m going to|We(?:['\u2019]ll| will| need to| should)|Let me(?! know)|Will|Need to)\s(?!not\b|never\b)[^.!?\n]*\b( … [truncated]
-     }
-     var Jv = pF(39154),
-       Rv = pF(39190);
-     const Dv = new Rv.d("aiHelperDataSharing");
-     let hv = null,
-       bv = !1;
-     const Ov = 4e5,
-       Yv = 6e4,
-       Xv = 12,
-       Qv = 9e5;
- 
-     function mv(FF, jF) {
-       if (FF.length <= jF) return FF;
- ... (20 more removed lines; see GitHub link above)
+     function Yf(VV) {
+       const XV = VV.trim();
+       return XV.length <= 400 && !/<tool_call|<function=|<\|channel\|>|```/.test(XV) && !/^\s*(?:\d+[.)]|[-*\u2022])\s/m.test(XV) && /^(?:I['\u2019]ll|I will|I['\u2019]m going to|We(?:['\u2019]ll| will| need to| should)|Let me(?! know)|Will|Need to)\s(?!not\b|never\b)[^.!?\n]*\b( … [truncated]
+     }
+     var Uf = PV(39719),
+       Cf = PV(39751);
+     const lf = new Cf.b("aiHelperDataSharing");
+     let Ef = null,
+       Of = !1;
+     const Ff = 4e5,
+       Kf = 6e4,
+       rf = 12,
+       Wf = 9e5;
+ 
+     function df(VV, XV) {
+       if (VV.length <= XV) return VV;
+ ... (20 more added lines; see GitHub link above)
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6643-L6644` → after: `L6737-L6738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6737-L6738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6737-L6738) · [Before (L6643-L6644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6643-L6644)

```diff
-       var oF;
-       return HF.length > Ov ? null : {
+       var pV;
+       return tV.length > Ff ? null : {
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6646-L6651` → after: `L6740-L6745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6740-L6745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6740-L6745) · [Before (L6646-L6651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6646-L6651)

```diff
-         chatId: FF,
-         responder: jF.responder,
-         promptVersion: jF.promptVersion,
-         clientVersion: String(Iv.e),
-         request: HF,
-         responses: [xv(pF)]
+         chatId: VV,
+         responder: XV.responder,
+         promptVersion: XV.promptVersion,
+         clientVersion: String(af.c),
+         request: tV,
+         responses: [Df(PV)]
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6655` → after: `L6749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6749) · [Before (L6655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6655)

```diff
-     function xv(FF) {
+     function Df(VV) {
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6657-L6658` → after: `L6751-L6752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6751-L6752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6751-L6752) · [Before (L6657-L6658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6657-L6658)

```diff
-         model: FF.model,
-         text: mv(FF.text, Yv)
+         model: VV.model,
+         text: df(VV.text, Kf)
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6661` → after: `L6755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6755) · [Before (L6661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6661)

```diff
-     class fv {
+     class Bf {
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6663-L6664` → after: `L6757-L6758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6757-L6758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6757-L6758) · [Before (L6663-L6664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6663-L6664)

```diff
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dv;
-         this.qq = FF, this.chatId = (0, Mv.e)(12), this.open = new Map
+         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qf;
+         this.gc = VV, this.chatId = (0, zf.c)(12), this.open = new Map
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6666-L6668` → after: `L6760-L6762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6760-L6762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6760-L6762) · [Before (L6666-L6668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6666-L6668)

```diff
-       requestStarted(FF, jF) {
-         const pF = this.open.get(FF);
-         pF && (clearTimeout(pF.timer), jF || (this.open.delete(FF), this.send(pF.qq)))
+       requestStarted(VV, XV) {
+         const PV = this.open.get(VV);
+         PV && (clearTimeout(PV.timer), XV || (this.open.delete(VV), this.send(PV.gc)))
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6670-L6676` → after: `L6764-L6770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6764-L6770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6764-L6770) · [Before (L6670-L6676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6670-L6676)

```diff
-       answered(FF, jF, pF) {
-         if ("" === pF.text.trim()) return;
-         const HF = this.open.get(FF);
-         if (HF) return void(HF.qq.responses.length < Xv && HF.qq.responses.push(xv(pF)));
-         const oF = Lv(this.chatId, jF, pF);
-         oF && this.open.set(FF, {
-           qq: oF
+       answered(VV, XV, PV) {
+         if ("" === PV.text.trim()) return;
+         const tV = this.open.get(VV);
+         if (tV) return void(tV.gc.responses.length < rf && tV.gc.responses.push(Df(PV)));
+         const pV = vf(this.chatId, XV, PV);
+         pV && this.open.set(VV, {
+           gc: pV
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6679-L6681` → after: `L6773-L6775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6773-L6775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6773-L6775) · [Before (L6679-L6681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6679-L6681)

```diff
-       drop(FF) {
-         var jF;
-         clearTimeout(null === (jF = this.open.get(FF)) || void 0 === jF ? void 0 : jF.timer), this.open.delete(FF)
+       drop(VV) {
+         var XV;
+         clearTimeout(null === (XV = this.open.get(VV)) || void 0 === XV ? void 0 : XV.timer), this.open.delete(VV)
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6683-L6686` → after: `L6777-L6780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6777-L6780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6777-L6780) · [Before (L6683-L6686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6683-L6686)

```diff
-       requestEnded(FF) {
-         const jF = this.open.get(FF);
-         jF && (clearTimeout(jF.timer), jF.timer = setTimeout((() => {
-           this.open.delete(FF), this.send(jF.qq)
+       requestEnded(VV) {
+         const XV = this.open.get(VV);
+         XV && (clearTimeout(XV.timer), XV.timer = setTimeout((() => {
+           this.open.delete(VV), this.send(XV.gc)
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6689-L6692` → after: `L6783-L6786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6783-L6786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6783-L6786) · [Before (L6689-L6692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6689-L6692)

```diff
-       send(FF) {
-         (function(FF) {
-           return (new TextEncoder).encode(JSON.stringify(FF)).length <= Qv
-         })(FF) && this.qq(FF)
+       send(VV) {
+         (function(VV) {
+           return (new TextEncoder).encode(JSON.stringify(VV)).length <= Wf
+         })(VV) && this.gc(VV)
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6695-L6697` → after: `L6789-L6791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6789-L6791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6789-L6791) · [Before (L6695-L6697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6695-L6697)

```diff
-     const av = [],
-       Vv = 5;
-     let Ev = !1;
+     const Qf = [],
+       of = 5;
+     let hf = !1;
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6699` → after: `L6793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6793) · [Before (L6699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6699)

```diff
-     function dv(FF) {
+     function qf(VV) {
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6701-L6709` → after: `L6795-L6803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6795-L6803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6795-L6803) · [Before (L6701-L6709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6701-L6709)

```diff
-         const jF = await Dv.refresh(),
-           pF = Dv.getPlayer();
-         "yes" === jF ? await Bv([FF]) : null === jF && null !== pF && function(FF, jF) {
-           Ev || (Ev = !0, Dv.subscribe(nv));
-           av.push({
-             player: FF,
-             qq: jF
-           }), av.length > Vv && av.shift()
-         }(pF, FF)
+         const XV = await lf.refresh(),
+           PV = lf.getPlayer();
+         "yes" === XV ? await Jf([VV]) : null === XV && null !== PV && function(VV, XV) {
+           hf || (hf = !0, lf.subscribe(Gf));
+           Qf.push({
+             player: VV,
+             gc: XV
+           }), Qf.length > of && Qf.shift()
+         }(PV, VV)
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6713-L6718` → after: `L6807-L6812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6807-L6812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6807-L6812) · [Before (L6713-L6718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6713-L6718)

```diff
-     function nv() {
-       const FF = Dv.get();
-       if (null === FF) return;
-       const jF = Dv.getPlayer(),
-         pF = av.splice(0).filter((FF => FF.player === jF));
-       "yes" === FF && pF.length > 0 && Bv(pF.map((FF => FF.qq)))
+     function Gf() {
+       const VV = lf.get();
+       if (null === VV) return;
+       const XV = lf.getPlayer(),
+         PV = Qf.splice(0).filter((VV => VV.player === XV));
+       "yes" === VV && PV.length > 0 && Jf(PV.map((VV => VV.gc)))
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6720-L6722` → after: `L6814-L6816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6814-L6816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6814-L6816) · [Before (L6720-L6722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6720-L6722)

```diff
-     async function Bv(FF) {
-       const jF = Promise.resolve().then((() => pF(54881)));
-       for (const pF of FF) try {
+     async function Jf(VV) {
+       const XV = Promise.resolve().then((() => PV(55279)));
+       for (const PV of VV) try {
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6724-L6728` → after: `L6818-L6822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6818-L6822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6818-L6822) · [Before (L6724-L6728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6724-L6728)

```diff
-           postToGameServer: FF
-         } = await jF;
-         await FF("/ai-helper/turn", pF)
-       } catch (HF) {
-         console.warn("AI Helper: couldn't share a turn", HF)
+           postToGameServer: VV
+         } = await XV;
+         await VV("/ai-helper/turn", PV)
+       } catch (tV) {
+         console.warn("AI Helper: couldn't share a turn", tV)
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6731-L6732` → after: `L6825-L6826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6825-L6826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6825-L6826) · [Before (L6731-L6732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6731-L6732)

```diff
-     var Av = pF(362);
-     const Uv = {
+     var Nf = PV(411);
+     const Rf = {
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6769-L6770` → after: `L6863-L6864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6863-L6864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6863-L6864) · [Before (L6769-L6770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6769-L6770)

```diff
-       ev = ["openrouter", "anthropic", "openai", "gemini", "custom"],
-       Gv = new Set(Object.values(Uv).flatMap((FF => "" === FF.baseUrl ? [] : [new URL(FF.baseUrl).host])));
+       Mf = ["openrouter", "anthropic", "openai", "gemini", "custom"],
+       Af = new Set(Object.values(Rf).flatMap((VV => "" === VV.baseUrl ? [] : [new URL(VV.baseUrl).host])));
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6772-L6773` → after: `L6866-L6867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6866-L6867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6866-L6867) · [Before (L6772-L6773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6772-L6773)

```diff
-     function Sv(FF) {
-       return FF.trim().replace(/^[A-Z_]+\s*=\s*/, "").replace(/^["'`]+|["'`]+$/g, "").replace(/^Bearer\s+/i, "").replace(/\s+/g, "")
+     function yf(VV) {
+       return VV.trim().replace(/^[A-Z_]+\s*=\s*/, "").replace(/^["'`]+|["'`]+$/g, "").replace(/^Bearer\s+/i, "").replace(/\s+/g, "")
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6788` → after: `L6882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6882) · [Before (L6788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6788)

```diff
-       return "https:" !== jF.protocol && ("http:" !== jF.protocol || !pF) || jF.username || jF.password || jF.search ? null : `${jF.origin}${jF.pathname}`.replace(/\/chat\/completions\/?$/, "").replace(/\/+$/, "")
+       return "https:" !== XV.protocol && ("http:" !== XV.protocol || !PV) || XV.username || XV.password || XV.search ? null : `${XV.origin}${XV.pathname}`.replace(/\/chat\/completions\/?$/, "").replace(/\/+$/, "")
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6797` → after: `L6891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6891) · [Before (L6797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6797)

```diff
-         super(`AI key request: ${FF}`), this.problem = FF, this.retryAfterMs = jF, this.status = pF, this.detail = HF
+         super(`AI key request: ${VV}`), this.problem = VV, this.retryAfterMs = XV, this.status = PV, this.detail = tV
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6802` → after: `L6896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6896) · [Before (L6802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6802)

```diff
-       return ("" === jF ? FF : FF.split(jF).join("\u2026")).replace(/[\w-]{24,}/g, "\u2026")
+       return ("" === XV ? VV : VV.split(XV).join("\u2026")).replace(/[\w-]{24,}/g, "\u2026")
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6809` → after: `L6903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6903) · [Before (L6809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6809)

```diff
-           return `${pF} didn't accept your key: it may be wrong or deleted. Check you copied all of it.`;
+           return `${PV} didn't accept your key: it may be wrong or deleted. Check you copied all of it.`;
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6813` → after: `L6907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6907) · [Before (L6813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6813)

```diff
-           return `${pF} can't find that model. Check its name.`;
+           return `${PV} can't find that model. Check its name.`;
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6815` → after: `L6909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6909) · [Before (L6815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6815)

```diff
-           return "anthropic" === jF ? "Claude didn't accept your key: check it, or make a new one." : "custom" === jF ? "Couldn't reach that address. Check it's typed right and the server is running. Your server must allow web pages to use it. In LM Studio turn on CORS; for Ollam … [truncated]
+           return "anthropic" === XV ? "Claude didn't accept your key: check it, or make a new one." : "custom" === XV ? "Couldn't reach that address. Check it's typed right and the server is running. Your server must allow web pages to use it. In LM Studio turn on CORS; for Ollam … [truncated]
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6817` → after: `L6911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6911) · [Before (L6817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6817)

```diff
-           return "custom" === jF ? "That server stopped your key for now: it has used all it can." : `${pF} stopped your key for now: it has used all it can. Check it on ${pF}'s website.`;
+           return "custom" === XV ? "That server stopped your key for now: it has used all it can." : `${PV} stopped your key for now: it has used all it can. Check it on ${PV}'s website.`;
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6819` → after: `L6913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6913) · [Before (L6819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6819)

```diff
-           return `${pF} doesn't work from where you are.`;
+           return `${PV} doesn't work from where you are.`;
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6823` → after: `L6917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6917) · [Before (L6823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6823)

```diff
-           return `${pF} had a problem with that. Try again in a minute.`
+           return `${PV} had a problem with that. Try again in a minute.`
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6849` → after: `L6943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6943) · [Before (L6849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6849)

```diff
-         }(jF)) throw new Error(`AI key request to an unknown host for ${FF}`);
+         }(XV)) throw new Error(`AI key request to an unknown host for ${VV}`);
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6858` → after: `L6952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6952) · [Before (L6858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6858)

```diff
-         throw console.warn(`AI key request: ${FF} answered ${oF.status}`), new rv(function(FF, jF, pF) {
+         throw console.warn(`AI key request: ${VV} answered ${pV.status}`), new VI(function(VV, XV, PV) {
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6865` → after: `L6959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6959) · [Before (L6865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6865)

```diff
-           return Number.isFinite(pF) ? 1e3 * pF : Math.max(0, Date.parse(jF) - Date.now()) || void 0
+           return Number.isFinite(PV) ? 1e3 * PV : Math.max(0, Date.parse(XV) - Date.now()) || void 0
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6872` → after: `L6966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR6966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L6966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L6966) · [Before (L6872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6872)

```diff
-             pF = "string" === typeof oF ? oF : FF
+             PV = "string" === typeof pV ? pV : VV
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6921` → after: `L7015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7015) · [Before (L6921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6921)

```diff
-         jKF: WF,
+         SgV: IV,
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6929` → after: `L7023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7023) · [Before (L6929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6929)

```diff
-         const WF = null !== (pF = null === (HF = FF.match(/```/g)) || void 0 === HF ? void 0 : HF.length) && void 0 !== pF ? pF : 0,
+         const IV = null !== (PV = null === (tV = VV.match(/```/g)) || void 0 === tV ? void 0 : tV.length) && void 0 !== PV ? PV : 0,
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6942` → after: `L7036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7036) · [Before (L6942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6942)

```diff
-         written: tF ? qF : void 0,
+         written: SV ? cV : void 0,
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L6954` → after: `L7048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7048) · [Before (L6954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L6954)

```diff
-       const HF = null !== (pF = jF.tools) && void 0 !== pF ? pF : [];
+       const tV = null !== (PV = XV.tools) && void 0 !== PV ? PV : [];
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7005` → after: `L7099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7099) · [Before (L7005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7005)

```diff
-             models: (null !== (jF = (await pF.json()).data) && void 0 !== jF ? jF : []).map((FF => ({
+             models: (null !== (XV = (await PV.json()).data) && void 0 !== XV ? XV : []).map((VV => ({
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7032` → after: `L7126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7126) · [Before (L7032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7032)

```diff
-           return await lv(null !== (oF = vF.body) && void 0 !== oF ? oF : new ReadableStream, (jF => {
+           return await nf(null !== (pV = fV.body) && void 0 !== pV ? pV : new ReadableStream, (XV => {
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7037-L7038` → after: `L7131-L7132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7131-L7132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7131-L7132) · [Before (L7037-L7038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7037-L7038)

```diff
-             tF += null !== (oF = null !== (vF = null === yF || void 0 === yF || null === (qF = yF.delta) || void 0 === qF ? void 0 : qF.reasoning) && void 0 !== vF ? vF : null === yF || void 0 === yF || null === (gF = yF.delta) || void 0 === gF ? void 0 : gF.reasoning_content) && … [truncated]
-             for (const FF of null !== (JF = null === yF || void 0 === yF || null === (RF = yF.delta) || void 0 === RF ? void 0 : RF.tool_calls) && void 0 !== JF ? JF : []) {
+             SV += null !== (pV = null !== (fV = null === nV || void 0 === nV || null === (cV = nV.delta) || void 0 === cV ? void 0 : cV.reasoning) && void 0 !== fV ? fV : null === nV || void 0 === nV || null === (bV = nV.delta) || void 0 === bV ? void 0 : bV.reasoning_content) && … [truncated]
+             for (const VV of null !== (eV = null === nV || void 0 === nV || null === (sV = nV.delta) || void 0 === sV ? void 0 : sV.tool_calls) && void 0 !== eV ? eV : []) {
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7050` → after: `L7144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7144) · [Before (L7050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7050)

```diff
-             jKF: KF,
+             SgV: gV,
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7070` → after: `L7164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7164) · [Before (L7070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7070)

```diff
-         return await oW(FW, FF, (async FF => HW("openrouter", `${Uv.openrouter.baseUrl}/key`, {
+         return await gI(pI, VV, (async VV => SI("openrouter", `${Rf.openrouter.baseUrl}/key`, {
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7091` → after: `L7185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7185) · [Before (L7091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7091)

```diff
-             models: (null !== (jF = (await pF.json()).data) && void 0 !== jF ? jF : []).map((FF => ({
+             models: (null !== (XV = (await PV.json()).data) && void 0 !== XV ? XV : []).map((VV => ({
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7124` → after: `L7218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7218) · [Before (L7124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7124)

```diff
-           await lv(null !== (vF = WF.body) && void 0 !== vF ? vF : new ReadableStream, (jF => {
+           await nf(null !== (fV = IV.body) && void 0 !== fV ? fV : new ReadableStream, (XV => {
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7129-L7130` → after: `L7223-L7224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7223-L7224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7223-L7224) · [Before (L7129-L7130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7129-L7130)

```diff
-             if ("content_block_start" === vF.type && "tool_use" === (null === (HF = vF.content_block) || void 0 === HF ? void 0 : HF.type)) qF.set(null !== (iF = vF.index) && void 0 !== iF ? iF : qF.size, {
-               name: null !== (lF = vF.content_block.name) && void 0 !== lF ? lF : "",
+             if ("content_block_start" === fV.type && "tool_use" === (null === (tV = fV.content_block) || void 0 === tV ? void 0 : tV.type)) cV.set(null !== (kV = fV.index) && void 0 !== kV ? kV : cV.size, {
+               name: null !== (LV = fV.content_block.name) && void 0 !== LV ? LV : "",
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7135-L7136` → after: `L7229-L7230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7229-L7230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7229-L7230) · [Before (L7135-L7136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7135-L7136)

```diff
-               tF += null !== (sF = null === (ZF = vF.delta) || void 0 === ZF ? void 0 : ZF.text) && void 0 !== sF ? sF : "", KF += null !== (yF = null === (JF = vF.delta) || void 0 === JF ? void 0 : JF.thinking) && void 0 !== yF ? yF : "";
-               const FF = qF.get(null !== (RF = vF.index) && void 0 !== RF ? RF : -1);
+               SV += null !== (TV = null === (wV = fV.delta) || void 0 === wV ? void 0 : wV.text) && void 0 !== TV ? TV : "", gV += null !== (nV = null === (eV = fV.delta) || void 0 === eV ? void 0 : eV.thinking) && void 0 !== nV ? nV : "";
+               const VV = cV.get(null !== (sV = fV.index) && void 0 !== sV ? sV : -1);
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7138` → after: `L7232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7232) · [Before (L7138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7138)

```diff
-               if (FF && "input_json_delta" === (null === (DF = vF.delta) || void 0 === DF ? void 0 : DF.type)) FF.args += null !== (hF = vF.delta.partial_json) && void 0 !== hF ? hF : ""
+               if (VV && "input_json_delta" === (null === (YV = fV.delta) || void 0 === YV ? void 0 : YV.type)) VV.args += null !== (UV = fV.delta.partial_json) && void 0 !== UV ? UV : ""
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7153` → after: `L7247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7247) · [Before (L7153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7153)

```diff
-             jKF: zF,
+             SgV: jV,
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7179` → after: `L7273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7273) · [Before (L7179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7179)

```diff
-             models: (null !== (jF = (await pF.json()).models) && void 0 !== jF ? jF : []).filter((FF => {
+             models: (null !== (XV = (await PV.json()).models) && void 0 !== XV ? XV : []).filter((VV => {
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7202` → after: `L7296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7296) · [Before (L7202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7202)

```diff
-           const WF = await HW("gemini", `${this.baseUrl}/models/${encodeURIComponent(FF)}:streamGenerateContent?alt=sse`, {
+           const IV = await SI("gemini", `${this.baseUrl}/models/${encodeURIComponent(VV)}:streamGenerateContent?alt=sse`, {
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7221` → after: `L7315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7315) · [Before (L7221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7221)

```diff
-           return await lv(null !== (vF = WF.body) && void 0 !== vF ? vF : new ReadableStream, (jF => {
+           return await nf(null !== (fV = IV.body) && void 0 !== fV ? fV : new ReadableStream, (XV => {
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7225` → after: `L7319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7319) · [Before (L7225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7225)

```diff
-             for (const FF of null !== (iF = null === gF || void 0 === gF || null === (lF = gF.content) || void 0 === lF ? void 0 : lF.parts) && void 0 !== iF ? iF : []) {
+             for (const VV of null !== (kV = null === bV || void 0 === bV || null === (LV = bV.content) || void 0 === LV ? void 0 : LV.parts) && void 0 !== kV ? kV : []) {
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7228-L7229` → after: `L7322-L7323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7322-L7323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7322-L7323) · [Before (L7228-L7229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7228-L7229)

```diff
-                 name: null !== (sF = FF.functionCall.name) && void 0 !== sF ? sF : "",
-                 args: JSON.stringify(null !== (ZF = FF.functionCall.args) && void 0 !== ZF ? ZF : {})
+                 name: null !== (TV = VV.functionCall.name) && void 0 !== TV ? TV : "",
+                 args: JSON.stringify(null !== (wV = VV.functionCall.args) && void 0 !== wV ? wV : {})
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7233` → after: `L7327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7327) · [Before (L7233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7233)

```diff
-                 KF += null !== (yF = FF.text) && void 0 !== yF ? yF : ""
+                 gV += null !== (nV = VV.text) && void 0 !== nV ? nV : ""
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7236` → after: `L7330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7330) · [Before (L7236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7236)

```diff
-                 tF += null !== (JF = FF.text) && void 0 !== JF ? JF : ""
+                 SV += null !== (eV = VV.text) && void 0 !== eV ? eV : ""
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7247` → after: `L7341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7341) · [Before (L7247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7247)

```diff
-             jKF: zF,
+             SgV: jV,
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7272` → after: `L7366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7366) · [Before (L7272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7272)

```diff
-           return new zW("custom", null !== pF && void 0 !== pF ? pF : "", jF)
+           return new kI("custom", null !== PV && void 0 !== PV ? PV : "", XV)
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7400` → after: `L7494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7494) · [Before (L7400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7400)

```diff
-         name: null !== (HF = null === oF || void 0 === oF ? void 0 : oF.name) && void 0 !== HF ? HF : jF,
+         name: null !== (tV = null === pV || void 0 === pV ? void 0 : pV.name) && void 0 !== tV ? tV : XV,
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7424` → after: `L7518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7518) · [Before (L7424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7424)

```diff
-       return null !== (jF = FF.find((FF => "smart" === FF.tier))) && void 0 !== jF ? jF : FF[0]
+       return null !== (XV = VV.find((VV => "smart" === VV.tier))) && void 0 !== XV ? XV : VV[0]
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7430` → after: `L7524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7524) · [Before (L7430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7430)

```diff
-       return null !== (jF = FF.name) && void 0 !== jF ? jF : uv(FF.provider, FF.baseUrl, pF)
+       return null !== (XV = VV.name) && void 0 !== XV ? XV : mf(VV.provider, VV.baseUrl, PV)
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7447` → after: `L7541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7541) · [Before (L7447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7447)

```diff
-         return new URL(null !== (jF = FF.baseUrl) && void 0 !== jF ? jF : "").protocol.startsWith("http")
+         return new URL(null !== (XV = VV.baseUrl) && void 0 !== XV ? XV : "").protocol.startsWith("http")
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7457` → after: `L7551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7551) · [Before (L7457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7457)

```diff
-         return console.warn(`AI Helper: no ${FF}`, jF), null
+         return console.warn(`AI Helper: no ${VV}`, XV), null
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7469` → after: `L7563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7563) · [Before (L7469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7469)

```diff
-         this.state = null !== HF && void 0 !== HF && HF.remember ? null !== oF && void 0 !== oF && oF.remember ? oF : {
+         this.state = null !== tV && void 0 !== tV && tV.remember ? null !== pV && void 0 !== pV && pV.remember ? pV : {
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7472` → after: `L7566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7566) · [Before (L7472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7472)

```diff
-         } : null !== (pF = null !== HF && void 0 !== HF ? HF : oF) && void 0 !== pF ? pF : OW, this.ownsRemembered = this.state.remember && null !== oF
+         } : null !== (PV = null !== tV && void 0 !== tV ? tV : pV) && void 0 !== PV ? PV : KI, this.ownsRemembered = this.state.remember && null !== pV
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7489-L7490` → after: `L7583-L7584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7583-L7584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7583-L7584) · [Before (L7489-L7490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7489-L7490)

```diff
-           tF = "custom" !== FF.provider ? FF.provider : null !== (HF = null === WF || void 0 === WF ? void 0 : WF.id) && void 0 !== HF ? HF : `custom-${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,
-           KF = void 0 === jF ? DW(FF.models) : null !== (oF = FF.models.find((FF => FF.id === jF))) && void 0 !== oF ? oF : FF.models[0],
+           SV = "custom" !== VV.provider ? VV.provider : null !== (tV = null === IV || void 0 === IV ? void 0 : IV.id) && void 0 !== tV ? tV : `custom-${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,
+           gV = void 0 === XV ? EI(VV.models) : null !== (pV = VV.models.find((VV => VV.id === XV))) && void 0 !== pV ? pV : VV.models[0],
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7505` → after: `L7599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7599) · [Before (L7505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7505)

```diff
-           iF = gF ? this.state.keys.filter((FF => FF.id !== tF)).map((FF => FF.id === pF ? CF : FF)) : qF ? [...this.state.keys, CF] : this.state.keys.map((FF => FF.id === tF ? CF : FF)),
+           kV = bV ? this.state.keys.filter((VV => VV.id !== SV)).map((VV => VV.id === PV ? ZV : VV)) : cV ? [...this.state.keys, ZV] : this.state.keys.map((VV => VV.id === SV ? ZV : VV)),
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7524` → after: `L7618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7618) · [Before (L7524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7524)

```diff
-             return "" === pF ? oF : {
+             return "" === PV ? pV : {
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7619` → after: `L7713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7713) · [Before (L7619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7619)

```diff
-           HF = (null !== (jF = null === pF || void 0 === pF ? void 0 : pF.keys) && void 0 !== jF ? jF : []).filter((FF => this.state.keys.every((jF => !YW(jF, FF)))));
+           tV = (null !== (XV = null === PV || void 0 === PV ? void 0 : PV.keys) && void 0 !== XV ? XV : []).filter((VV => this.state.keys.every((XV => !rI(XV, VV)))));
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7663` → after: `L7757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7757) · [Before (L7663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7663)

```diff
-           return Array.isArray(jF.keys) && jF.keys.every(XW) ? jF : (console.warn("AI Helper: saved keys are in a form this version doesn't read"), null)
+           return Array.isArray(XV.keys) && XV.keys.every(WI) ? XV : (console.warn("AI Helper: saved keys are in a form this version doesn't read"), null)
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7705` → after: `L7799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7799) · [Before (L7705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7705)

```diff
-       const tF = null !== (pF = null === WF || void 0 === WF ? void 0 : WF.trim()) && void 0 !== pF ? pF : "";
+       const SV = null !== (PV = null === IV || void 0 === IV ? void 0 : IV.trim()) && void 0 !== PV ? PV : "";
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7735` → after: `L7829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7829) · [Before (L7735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7735)

```diff
-               return 0 !== (null !== (pF = null === (HF = jF.tools) || void 0 === HF ? void 0 : HF.length) && void 0 !== pF ? pF : 0) && FF instanceof rv && "failed" === FF.problem && (400 === FF.status || 404 === FF.status && /\btool/i.test(null !== (oF = FF.detail) && void 0 != … [truncated]
+               return 0 !== (null !== (PV = null === (tV = XV.tools) || void 0 === tV ? void 0 : tV.length) && void 0 !== PV ? PV : 0) && VV instanceof VI && "failed" === VV.problem && (400 === VV.status || 404 === VV.status && /\btool/i.test(null !== (pV = VV.detail) && void 0 != … [truncated]
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7750` → after: `L7844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7844) · [Before (L7750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7750)

```diff
-         return await (KF = Math.min(null !== (WF = null !== (tF = qF.retryAfterMs) && void 0 !== tF ? tF : pF.retryWaitMs) && void 0 !== WF ? WF : 3e3, 2e4), zF = pF.signal, new Promise(((FF, jF) => {
+         return await (gV = Math.min(null !== (IV = null !== (SV = cV.retryAfterMs) && void 0 !== SV ? SV : PV.retryWaitMs) && void 0 !== IV ? IV : 3e3, 2e4), jV = PV.signal, new Promise(((VV, XV) => {
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7762` → after: `L7856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7856) · [Before (L7762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7762)

```diff
-     var LW = pF(5232);
+     var vI = PV(4295);
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7886` → after: `L7980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR7980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L7980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L7980) · [Before (L7886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7886)

```diff
-           return FF.isSuper ? `You've used this week's Super Bot.xd usage. It comes back ${function(FF,jF){const pF=Math.ceil((FF-jF)/36e5);if(pF<=24)return pF<=1?"within the hour":`in ${pF} hours`;return`in ${Ft(FF-jF)}`}(FF.resetsAt,jF)}.` : AW;
+           return VV.isSuper ? `You've used this week's Super Bot.xd usage. It comes back ${function(VV,XV){const PV=Math.ceil((VV-XV)/36e5);if(PV<=24)return PV<=1?"within the hour":`in ${PV} hours`;return`in ${pS(VV-XV)}`}(VV.resetsAt,XV)}.` : NI;
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7910` → after: `L8004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8004) · [Before (L7910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7910)

```diff
-       return null !== (jF = UW(FF.status)) && void 0 !== jF ? jF : `Bloxd's better AI. ${FF.status?PW(FF.status):""}`.trim()
+       return null !== (XV = RI(VV.status)) && void 0 !== XV ? XV : `Bloxd's better AI. ${VV.status?PS(VV.status):""}`.trim()
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7926` → after: `L8020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8020) · [Before (L7926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7926)

```diff
-       return `Usage left: ${FF.left}`
+       return `Usage left: ${VV.left}`
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7930` → after: `L8024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8024) · [Before (L7930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7930)

```diff
-       return FF <= jF ? null : `Limit resets in ${(0,LW.d)(Math.ceil((FF-jF)/6e4))}`
+       return VV <= XV ? null : `Limit resets in ${(0,vI.d)(Math.ceil((VV-XV)/6e4))}`
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7934-L7935` → after: `L8028-L8029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8028-L8029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8028-L8029) · [Before (L7934-L7935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7934-L7935)

```diff
-       const jF = Math.max(1, Math.ceil(FF / Av.h));
-       return 1 === jF ? "1 day" : `${jF} days`
+       const XV = Math.max(1, Math.ceil(VV / Nf.j));
+       return 1 === XV ? "1 day" : `${XV} days`
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7940` → after: `L8034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8034) · [Before (L7940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7940)

```diff
-       if (pF) return `${pF} Bot.xd is answering instead.`;
+       if (PV) return `${PV} Bot.xd is answering instead.`;
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7952` → after: `L8046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8046) · [Before (L7952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7952)

```diff
-     var pt = pF(147);
+     var IS = PV(185);
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7981` → after: `L8075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8075) · [Before (L7981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7981)

```diff
-       return null === pF ? "" : ` ${pF}.`
+       return null === PV ? "" : ` ${PV}.`
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7991` → after: `L8085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8085) · [Before (L7991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7991)

```diff
-           return `Bot.xd unlocks in ${Ft((null!==(jF=FF.availableFrom)&&void 0!==jF?jF:pF)-pF)}.`;
+           return `Bot.xd unlocks in ${pS((null!==(XV=VV.availableFrom)&&void 0!==XV?XV:PV)-PV)}.`;
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L7993` → after: `L8087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8087) · [Before (L7993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L7993)

```diff
-           return `You've used this week's Bot.xd usage.${vt(FF,pF)}`;
+           return `You've used this week's Bot.xd usage.${jS(VV,PV)}`;
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8006-L8007` → after: `L8100-L8101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8100-L8101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8100-L8101) · [Before (L8006-L8007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8006-L8007)

```diff
-       const HF = null === FF ? "" : null !== (jF = Wt(FF)) && void 0 !== jF ? jF : "ok" === FF.availability ? PW(FF) : "";
-       return null !== (pF = tt(FF)) && void 0 !== pF ? pF : `Bloxd's own AI. ${HF}`.trim()
+       const tV = null === VV ? "" : null !== (XV = ZS(VV)) && void 0 !== XV ? XV : "ok" === VV.availability ? PS(VV) : "";
+       return null !== (PV = cS(VV)) && void 0 !== PV ? PV : `Bloxd's own AI. ${tV}`.trim()
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8021` → after: `L8115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8115) · [Before (L8021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8021)

```diff
-       const HF = FF => new zv("unavailable", pF ? `${FF} ${pF}` : FF);
+       const tV = VV => new bf("unavailable", PV ? `${VV} ${PV}` : VV);
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8033` → after: `L8127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8127) · [Before (L8033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8033)

```diff
-             return `This needs more Bot.xd usage than you have left. Start a new chat or ask in fewer words.${vt(FF,arguments.length>1&&void 0!==arguments[1]?arguments[1]:Date.now())}`
+             return `This needs more Bot.xd usage than you have left. Start a new chat or ask in fewer words.${jS(VV,arguments.length>1&&void 0!==arguments[1]?arguments[1]:Date.now())}`
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8044` → after: `L8138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8138) · [Before (L8044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8044)

```diff
-           return FF.messages.length > 12 || FF.messages.some((FF => FF.content.length > KF)) || (null !== (jF = null === (pF = FF.toolsJson) || void 0 === pF ? void 0 : pF.length) && void 0 !== jF ? jF : 0) > 1e5 || (null !== (HF = null === (oF = FF.request) || void 0 === oF ? vo … [truncated]
+           return VV.messages.length > 12 || VV.messages.some((VV => VV.content.length > gV)) || (null !== (XV = null === (PV = VV.toolsJson) || void 0 === PV ? void 0 : PV.length) && void 0 !== XV ? XV : 0) > 1e5 || (null !== (tV = null === (pV = VV.request) || void 0 === pV ? vo … [truncated]
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8060` → after: `L8154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8154) · [Before (L8060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8060)

```diff
-         VZ: tF,
+         Yw: SV,
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8065` → after: `L8159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8159) · [Before (L8065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8065)

```diff
-       const qF = "superBotXd" === FF ? nW : Ht,
+       const cV = "superBotXd" === VV ? GI : SS,
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8075` → after: `L8169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8169) · [Before (L8075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8075)

```diff
-                 return (null !== (jF = FF.availableFrom) && void 0 !== jF ? jF : 0) > pF;
+                 return (null !== (XV = VV.availableFrom) && void 0 !== XV ? XV : 0) > PV;
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8082` → after: `L8176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8176) · [Before (L8082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8082)

```diff
-           }(jF) ? jF : null
+           }(XV) ? XV : null
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8096` → after: `L8190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8190) · [Before (L8096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8096)

```diff
-         yF = null !== tF && void 0 !== tF ? tF : pF[pF.length - 1],
+         nV = null !== SV && void 0 !== SV ? SV : PV[PV.length - 1],
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8172-L8174` → after: `L8266-L8268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8266-L8268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8266-L8268) · [Before (L8172-L8174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8172-L8174)

```diff
-     var st = pF(23),
-       Zt = pF(20),
-       yt = pF(3169);
+     var sS = PV(32),
+       YS = PV(24),
+       US = PV(3360);
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8178` → after: `L8272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8272) · [Before (L8178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8178)

```diff
-       Jt ??= Promise.resolve().then((() => pF(3143))), Jt.then((FF => {
+       CS ??= Promise.resolve().then((() => PV(2421))), CS.then((VV => {
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8200` → after: `L8294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8294) · [Before (L8200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8200)

```diff
-         }] = await Promise.all([Promise.resolve().then((() => pF(1571))), pF.e(688).then((() => pF(65747)))]);
+         }] = await Promise.all([Promise.resolve().then((() => PV(1634))), PV.e(690).then((() => PV(65914)))]);
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8207` → after: `L8301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8301) · [Before (L8207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8207)

```diff
-                   st.l.Hq("OpenStoreFromCodeEditor"), (0, yt.q)({
+                   sS.j.mZ("OpenStoreFromCodeEditor"), (0, US.q)({
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8212-L8213` → after: `L8306-L8307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8306-L8307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8306-L8307) · [Before (L8212-L8213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8212-L8213)

```diff
-                   const FF = st.l.subscribe("appManagerUpdated|openEverythingMenuName", (() => {
-                     null === Zt.e.get("openEverythingMenuName") && (st.l.unsubscribe(FF), nW.refresh(), Ht.refresh())
+                   const VV = sS.j.subscribe("appManagerUpdated|openEverythingMenuName", (() => {
+                     null === YS.b.get("openEverythingMenuName") && (sS.j.unsubscribe(VV), GI.refresh(), SS.refresh())
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8218` → after: `L8312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8312) · [Before (L8218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8218)

```diff
-           middleScreenPopupContainerClassName: Jv.b
+           middleScreenPopupContainerClassName: Uf.c
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8397` → after: `L8491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8491) · [Before (L8397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8397)

```diff
-       return FF.length > 4 && FF.endsWith("ies") ? `${FF.slice(0,-3)}y` : FF.length > 3 && FF.endsWith("s") && !FF.endsWith("ss") ? FF.slice(0, -1) : FF
+       return VV.length > 4 && VV.endsWith("ies") ? `${VV.slice(0,-3)}y` : VV.length > 3 && VV.endsWith("s") && !VV.endsWith("ss") ? VV.slice(0, -1) : VV
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8413` → after: `L8507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8507) · [Before (L8413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8413)

```diff
-         oF = xt(jF ? FF : (0, Jj.r)(FF, /require(?=\s*\(\s*["'`](?:\.\.?\/|@plugins\/))/g, Jj.i, (() => "projectRequire"))),
+         pV = DS(XV ? VV : (0, eX.t)(VV, /require(?=\s*\(\s*["'`](?:\.\.?\/|@plugins\/))/g, eX.n, (() => "projectRequire"))),
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8416` → after: `L8510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8510) · [Before (L8416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8416)

```diff
-         for (const oF of (0, Jj.e)(FF, /(global|window|document|process|require)\b\s*[.([]/g, Jj.i)) HF.has(oF[1]) || vF.has(oF[1]) || (HF.add(oF[1]), pF.push(`Line ${jF+1} uses "${oF[1]}", which World Code doesn't have, so it throws there. Callbacks need no export: function onPl … [truncated]
+         for (const pV of (0, eX.f)(VV, /(global|window|document|process|require)\b\s*[.([]/g, eX.n)) tV.has(pV[1]) || fV.has(pV[1]) || (tV.add(pV[1]), PV.push(`Line ${XV+1} uses "${pV[1]}", which World Code doesn't have, so it throws there. Callbacks need no export: function onPl … [truncated]
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8431` → after: `L8525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8525) · [Before (L8431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8431)

```diff
-         const iF = [null !== (vF = jF[HF - 2]) && void 0 !== vF ? vF : "", null !== (WF = jF[HF - 1]) && void 0 !== WF ? WF : "", FF.slice(0, zF)].join(" ");
+         const kV = [null !== (fV = XV[tV - 2]) && void 0 !== fV ? fV : "", null !== (IV = XV[tV - 1]) && void 0 !== IV ? IV : "", VV.slice(0, jV)].join(" ");
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8433-L8434` → after: `L8527-L8528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8527-L8528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8527-L8528) · [Before (L8433-L8434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8433-L8434)

```diff
-         const lF = null !== (tF = null === (KF = /api\.setCurrency\(\s*[^,]+,\s*["']([^"']+)["']/.exec(qF)) || void 0 === KF ? void 0 : KF[1]) && void 0 !== tF ? tF : "coins";
-         pF.push(`Line ${HF+1} sets the saved "${lF}" back to ${gF} each time it runs, so a player who rejoins loses what they had. Set it only when api.getCurrencyAmount(playerId, "${lF}") is null.`)
+         const LV = null !== (SV = null === (gV = /api\.setCurrency\(\s*[^,]+,\s*["']([^"']+)["']/.exec(cV)) || void 0 === gV ? void 0 : gV[1]) && void 0 !== SV ? SV : "coins";
+         PV.push(`Line ${tV+1} sets the saved "${LV}" back to ${bV} each time it runs, so a player who rejoins loses what they had. Set it only when api.getCurrencyAmount(playerId, "${LV}") is null.`)
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8440` → after: `L8534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8534) · [Before (L8440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8440)

```diff
-       const HF = null !== (jF = null === (pF = FF.split("### Parameters:")[1]) || void 0 === pF ? void 0 : pF.split("###")[0]) && void 0 !== jF ? jF : "",
+       const tV = null !== (XV = null === (PV = VV.split("### Parameters:")[1]) || void 0 === PV ? void 0 : PV.split("###")[0]) && void 0 !== XV ? XV : "",
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8488-L8490` → after: `L8582-L8584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8582-L8584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8582-L8584) · [Before (L8488-L8490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8488-L8490)

```diff
-         oF = `\\((?:[^()]*[\\s,])?${HF}(?![\\w$])[^()]*\\)`,
-         vF = new RegExp(`(?:const|let|var)\\s+${HF}(?![\\w$])|${HF}\\s*(?:\\+?=(?![=>])|=>)|${oF}\\s*=>|function\\s*[\\w$]*\\s*${oF}`, "g");
-       return 1 === (0, Jj.e)(FF, vF, Jj.i).length ? null === (pF = new RegExp(`\\b(?:const|let|var)\\s+${HF}\\s*=\\s*${nt}\\s*(?:;|//|$)`, "m").exec(FF)) || void 0 === pF ? void 0 : pF[1] : void 0
+         pV = `\\((?:[^()]*[\\s,])?${tV}(?![\\w$])[^()]*\\)`,
+         fV = new RegExp(`(?:const|let|var)\\s+${tV}(?![\\w$])|${tV}\\s*(?:\\+?=(?![=>])|=>)|${pV}\\s*=>|function\\s*[\\w$]*\\s*${pV}`, "g");
+       return 1 === (0, eX.f)(VV, fV, eX.n).length ? null === (PV = new RegExp(`\\b(?:const|let|var)\\s+${tV}\\s*=\\s*${qS}\\s*(?:;|//|$)`, "m").exec(VV)) || void 0 === PV ? void 0 : PV[1] : void 0
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8499-L8500` → after: `L8593-L8594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8593-L8594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8593-L8594) · [Before (L8499-L8500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8499-L8500)

```diff
-           HF = -1 === pF ? jF : jF.slice(0, pF + 1);
-         return HF.length > 110 ? `${HF.slice(0,107)}...` : HF
+           tV = -1 === PV ? XV : XV.slice(0, PV + 1);
+         return tV.length > 110 ? `${tV.slice(0,107)}...` : tV
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8502` → after: `L8596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8596) · [Before (L8502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8502)

```diff
-       return HF = "api" === FF ? `api.${jF}(${dt(pF).join(", ")})${oF?` \u2014 ${oF}`:""}` : "callback" === FF ? `${jF}(${dt(pF).join(", ")})${oF?` \u2014 ${oF}`:""}` : "clientOption" === FF ? `${jF}: ${function(FF){var jF,pF;return null!==(jF=null===(pF=/\*\*Type:\*\*\s*`([^`]+) … [truncated]
+       return tV = "api" === VV ? `api.${XV}(${hS(PV).join(", ")})${pV?` \u2014 ${pV}`:""}` : "callback" === VV ? `${XV}(${hS(PV).join(", ")})${pV?` \u2014 ${pV}`:""}` : "clientOption" === VV ? `${XV}: ${function(VV){var XV,PV;return null!==(XV=null===(PV=/\*\*Type:\*\*\s*`([^`]+) … [truncated]
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8504` → after: `L8598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8598) · [Before (L8504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8504)

```diff
-         jF.map((FF => `"${FF}"`)).join(" or ")
+         XV.map((VV => `"${VV}"`)).join(" or ")
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8506` → after: `L8600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8600) · [Before (L8506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8506)

```diff
-       The closest name is "${jF[0]}", which may be something
+       The closest name is "${XV[0]}", which may be something
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8508` → after: `L8602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8602) · [Before (L8508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8508)

```diff
-       `}function wt(FF){return FF.split("\n").slice(1).map((FF=>FF.replace(/\s*\[[A-Z]+(?:,[A-Z]+)*\]\s*$/,"").trim())).filter((FF=>""!==FF&&!FF.startsWith("#")))}class ct{constructor(FF){this.sections=void 0,this.mobTypes=void 0,this.byName=new Map,this.itemAndBlockNames=void 0, … [truncated]
+       `}function yS(VV){return VV.split("\n").slice(1).map((VV=>VV.replace(/\s*\[[A-Z]+(?:,[A-Z]+)*\]\s*$/,"").trim())).filter((VV=>""!==VV&&!VV.startsWith("#")))}class xS{constructor(VV){this.sections=void 0,this.mobTypes=void 0,this.byName=new Map,this.itemAndBlockNames=void 0, … [truncated]
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8512` → after: `L8606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8606) · [Before (L8512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8512)

```diff
-       `.replace(/\n\s*\n(\s*\n)+/g,"\n\n").trim();jF.push({name:pF,text:oF})}return jF}(pF))jF.push(Ut(FF,HF,oF))};pF("api",FF.apiReference),pF("callback",FF.callbacks),pF("clientOption",FF.clientOptions),pF("snippet",FF.snippets),pF("howTo",FF.howTo);const HF=function(){const FF … [truncated]
+       `.replace(/\n\s*\n(\s*\n)+/g,"\n\n").trim();XV.push({name:PV,text:pV})}return XV}(PV))XV.push(NS(VV,tV,pV))};PV("api",VV.apiReference),PV("callback",VV.callbacks),PV("clientOption",VV.clientOptions),PV("snippet",VV.snippets),PV("howTo",VV.howTo);const tV=function(){const VV … [truncated]
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8523-L8524` → after: `L8617-L8618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8617-L8618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8617-L8618) · [Before (L8523-L8524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8523-L8524)

```diff
-       n\ nUsage: \`${FF.signature}\`\n\n\`\`\`js\n${FF.example}\n\`\`\``)),
-   jF = QH.map((FF => `## ${FF.name}\nPrefab (${FF.kind}, ${FF.category}): put in with use_prefab. ${UH(FF,!1)}`));
+       n\ nUsage: \`${VV.signature}\`\n\n\`\`\`js\n${VV.example}\n\`\`\``)),
+   XV = rt.map((VV => `## ${VV.name}\nPrefab (${VV.kind}, ${VV.category}): put in with use_prefab. ${Nt(VV,!1)}`));
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8526-L8527` → after: `L8620-L8621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8620-L8621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8620-L8621) · [Before (L8526-L8527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8526-L8527)

```diff
-     helpers: `# Ready-made functions\n\n${FF.join("\n\n")}\n`,
-     prefabs: `# Prefabs\n\n${jF.join("\n\n")}\n`
+     helpers: `# Ready-made functions\n\n${VV.join("\n\n")}\n`,
+     prefabs: `# Prefabs\n\n${XV.join("\n\n")}\n`
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8535` → after: `L8629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8629) · [Before (L8535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8535)

```diff
-     this.wordCounts.set(FF, (null !== (oF = this.wordCounts.get(FF)) && void 0 !== oF ? oF : 0) + 1)
+     this.wordCounts.set(VV, (null !== (pV = this.wordCounts.get(VV)) && void 0 !== pV ? pV : 0) + 1)
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8540` → after: `L8634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8634) · [Before (L8540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8540)

```diff
-   const HF = null !== (jF = null === (pF = FF.split("## Mob Variations")[1]) || void 0 === pF ? void 0 : pF.split("```")[1]) && void 0 !== jF ? jF : "",
+   const tV = null !== (XV = null === (PV = VV.split("## Mob Variations")[1]) || void 0 === PV ? void 0 : PV.split("```")[1]) && void 0 !== XV ? XV : "",
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8563` → after: `L8657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8657) · [Before (L8563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8563)

```diff
-       return null !== (jF = FF[1]) && void 0 !== jF ? jF : FF[2]
+       return null !== (XV = VV[1]) && void 0 !== XV ? XV : VV[2]
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8570` → after: `L8664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8664) · [Before (L8570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8570)

```diff
-     for (const oF of (0, Jj.e)(FF, /([\w$]+)\s*\(/g, Jj.i)) {
+     for (const pV of (0, eX.f)(VV, /([\w$]+)\s*\(/g, eX.n)) {
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8574` → after: `L8668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8668) · [Before (L8574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8574)

```diff
-       vF.has(WF) || HF.has(WF) || tF || "api" !== (null === (pF = this.byName.get(WF)) || void 0 === pF ? void 0 : pF.kind) || vF.set(WF, `Line ${jF+1} calls ${WF} without "api.", so it throws there. Did you mean api.${WF}?`)
+       fV.has(IV) || tV.has(IV) || SV || "api" !== (null === (PV = this.byName.get(IV)) || void 0 === PV ? void 0 : PV.kind) || fV.set(IV, `Line ${XV+1} calls ${IV} without "api.", so it throws there. Did you mean api.${IV}?`)
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8583-L8584` → after: `L8677-L8678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8677-L8678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8677-L8678) · [Before (L8583-L8584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8583-L8584)

```diff
-     const jF = this.find(FF.replace(/([a-z])([A-Z])/g, "$1 $2"), "", 20).filter((FF => "api" === FF.kind)).slice(0, 2).map((FF => `api.${FF.name}`));
-     return `api.${FF} doesn't exist.${jF.length?` Did you mean ${jF.join(" or ")}?`:""}`
+     const XV = this.find(VV.replace(/([a-z])([A-Z])/g, "$1 $2"), "", 20).filter((VV => "api" === VV.kind)).slice(0, 2).map((VV => `api.${VV.name}`));
+     return `api.${VV} doesn't exist.${XV.length?` Did you mean ${XV.join(" or ")}?`:""}`
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8604` → after: `L8698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8698) · [Before (L8604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8604)

```diff
-         gF = qF ? null === (KF = new RegExp(`(?:^|[{,])\\s*${qF.replaceAll("$","\\$")}\\s*:\\s*${nt}`, "m").exec(FF)) || void 0 === KF ? void 0 : KF[1] : void 0,
+         bV = cV ? null === (gV = new RegExp(`(?:^|[{,])\\s*${cV.replaceAll("$","\\$")}\\s*:\\s*${qS}`, "m").exec(VV)) || void 0 === gV ? void 0 : gV[1] : void 0,
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8606-L8607` → after: `L8700-L8701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8700-L8701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8700-L8701) · [Before (L8606-L8607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8606-L8607)

```diff
-         lF = null !== (zF = null === (CF = new RegExp(`\\?\\s*${nt}\\s*:\\s*${nt}$`).exec(HF)) || void 0 === CF ? void 0 : CF.slice(1)) && void 0 !== zF ? zF : [];
-       for (const FF of [null !== (sF = null !== gF && void 0 !== gF ? gF : iF) && void 0 !== sF ? sF : HF, ...lF]) {
+         LV = null !== (jV = null === (ZV = new RegExp(`\\?\\s*${qS}\\s*:\\s*${qS}$`).exec(tV)) || void 0 === ZV ? void 0 : ZV.slice(1)) && void 0 !== jV ? jV : [];
+       for (const VV of [null !== (TV = null !== bV && void 0 !== bV ? bV : kV) && void 0 !== TV ? TV : tV, ...LV]) {
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8615` → after: `L8709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8709) · [Before (L8615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8615)

```diff
-   return [...pF].map((FF => `"${FF}" isn't an item or block name.${St(this.suggestNames(FF))}`))
+   return [...PV].map((VV => `"${VV}" isn't an item or block name.${AS(this.suggestNames(VV))}`))
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8628` → after: `L8722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8722) · [Before (L8628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8628)

```diff
-     return `"${jF}" isn't an item or block name, so giving or selling it fails. Did you mean "${pF}"?`
+     return `"${XV}" isn't an item or block name, so giving or selling it fails. Did you mean "${PV}"?`
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8644` → after: `L8738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8738) · [Before (L8644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8644)

```diff
-       return `"${jF}" isn't a block or item name, so comparing with it is never true. Did you mean "${pF}"?`
+       return `"${XV}" isn't a block or item name, so comparing with it is never true. Did you mean "${PV}"?`
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8649-L8650` → after: `L8743-L8744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8743-L8744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8743-L8744) · [Before (L8649-L8650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8649-L8650)

```diff
-       pF = this.blockNames.has(jF) || !this.itemAndBlockNames.includes(jF) ? void 0 : [`Block of ${jF}`, `${jF} Block`].find((FF => this.blockNames.has(FF)));
-     !pF || FF.includes(`"${pF}"`) || FF.includes(`'${pF}'`) || WF.set(jF, pF)
+       PV = this.blockNames.has(XV) || !this.itemAndBlockNames.includes(XV) ? void 0 : [`Block of ${XV}`, `${XV} Block`].find((VV => this.blockNames.has(VV)));
+     !PV || VV.includes(`"${PV}"`) || VV.includes(`'${PV}'`) || IV.set(XV, PV)
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8654` → after: `L8748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8748) · [Before (L8654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8654)

```diff
-     return `"${jF}" is an item, not a block, so no block is ever called that. Did you mean "${pF}"?`
+     return `"${XV}" is an item, not a block, so no block is ever called that. Did you mean "${PV}"?`
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8671-L8672` → after: `L8765-L8766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8765-L8766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8765-L8766) · [Before (L8671-L8672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8671-L8672)

```diff
-       } : HF.names.length > 0 || HF.isDecided ? HF : {
-         names: pF.length <= 2 ? pF : [],
+       } : tV.names.length > 0 || tV.isDecided ? tV : {
+         names: PV.length <= 2 ? PV : [],
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8676` → after: `L8770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8770) · [Before (L8676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8676)

```diff
-     return `"${FF}" isn't a block or item name, so comparing a block with it is never true.${St(oF)}`
+     return `"${VV}" isn't a block or item name, so comparing a block with it is never true.${AS(pV)}`
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8691-L8692` → after: `L8785-L8786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8785-L8786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8785-L8786) · [Before (L8691-L8692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8691-L8692)

```diff
-           name: null !== (oF = pF[1]) && void 0 !== oF ? oF : pF[2],
-           body: FF.slice(pF.index, null !== (vF = null === (WF = jF[HF + 1]) || void 0 === WF ? void 0 : WF.index) && void 0 !== vF ? vF : FF.length)
+           name: null !== (pV = PV[1]) && void 0 !== pV ? pV : PV[2],
+           body: VV.slice(PV.index, null !== (fV = null === (IV = XV[tV + 1]) || void 0 === IV ? void 0 : IV.index) && void 0 !== fV ? fV : VV.length)
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8700` → after: `L8794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8794) · [Before (L8700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8700)

```diff
-         if (FF.text.includes(`"${HF}"`)) continue;
+         if (VV.text.includes(`"${tV}"`)) continue;
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8702-L8703` → after: `L8796-L8797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8796-L8797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8796-L8797) · [Before (L8702-L8703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8702-L8703)

```diff
-           WF = vF.length > 0 ? `Did you mean ${vF.map((FF=>`"${FF}"`)).join(" or ")}?` : /Return false/i.test(FF.text) ? `To stop it, return false instead of "${HF}".` : "Check Show Docs for what it can return.";
-         jF.add(`${pF} can't use "${HF}" to stop anything. ${WF}`)
+           IV = fV.length > 0 ? `Did you mean ${fV.map((VV=>`"${VV}"`)).join(" or ")}?` : /Return false/i.test(VV.text) ? `To stop it, return false instead of "${tV}".` : "Check Show Docs for what it can return.";
+         XV.add(`${PV} can't use "${tV}" to stop anything. ${IV}`)
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8713` → after: `L8807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8807) · [Before (L8713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8713)

```diff
-     return !pF.some((FF => FF.startsWith(`${jF} `)))
+     return !PV.some((VV => VV.startsWith(`${XV} `)))
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8729` → after: `L8823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8823) · [Before (L8729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8729)

```diff
-     vF = null !== (jF = this.namesByLowerCase.get(pF)) && void 0 !== jF ? jF : this.namesByLowerCase.get(oF);
+     fV = null !== (XV = this.namesByLowerCase.get(PV)) && void 0 !== XV ? XV : this.namesByLowerCase.get(pV);
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8761` → after: `L8855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8855) · [Before (L8761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8761)

```diff
-       FF && HF.set(FF, (null !== (pF = HF.get(FF)) && void 0 !== pF ? pF : 0) + jF)
+       VV && tV.set(VV, (null !== (PV = tV.get(VV)) && void 0 !== PV ? PV : 0) + XV)
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8767` → after: `L8861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8861) · [Before (L8767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8767)

```diff
-   for (const qF of `${FF}\n${jF}`.matchAll(/\bapi\.(\w+)|\b(on[A-Z]\w+|tick|playerCommand)\b|"(\w+)"/g)) {
+   for (const cV of `${VV}\n${XV}`.matchAll(/\bapi\.(\w+)|\b(on[A-Z]\w+|tick|playerCommand)\b|"(\w+)"/g)) {
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/105.js` (Changed code · before: `L8769` → after: `L8863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ffR8863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-485b0e035a6abbe71282d183c42df9261efbe25477edbea3e66a3be8c43591ff) · [After (L8863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/105.js#L8863) · [Before (L8769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/105.js#L8769)

```diff
-     oF(this.byName.get(null !== (tF = null !== (KF = qF[1]) && void 0 !== KF ? KF : qF[2]) && void 0 !== tF ? tF : qF[3]), qF[1] || qF[2] ? 4 : 2)
+     pV(this.byName.get(null !== (SV = null !== (gV = cV[1]) && void 0 !== gV ? gV : cV[2]) && void 0 !== SV ? SV : cV[3]), cV[1] || cV[2] ? 4 : 2)
```
