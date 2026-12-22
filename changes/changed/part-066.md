# Changed — Bundle Modifications Report (Part 066 / 134)

- **Updated at**: `2026-12-23T04:51 JST`
- **Part**: `66 / 134` (**431** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 065](part-065.md) · [Part 067 →](part-067.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/362.js` (txy4so.c1788b14 → 72s1ex.6adffc56 · continued)

- **File**: `bundles/bloxd.io/chunks/js/362.js` (4473 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46)

#### 70. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L3547` → after: `L3547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R3547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L3547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L3547) · [Before (L3547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L3547)

```diff
-           uF(1, "assertNotNode") && NF(void 0 === LF || void 0 === yF || !yF(LF), EF || "Unexpected node.", (() => `Node ${MF(LF.kind)} should not have passed test '${GF(yF)}'.`), VF || FF)
+           fI(1, "assertNotNode") && uI(void 0 === LI || void 0 === eI || !eI(LI), AI || "Unexpected node.", (() => `Node ${zI(LI.kind)} should not have passed test '${cI(eI)}'.`), XI || II)
```

#### 71. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L3549` → after: `L3549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R3549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L3549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L3549) · [Before (L3549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L3549)

```diff
-           uF(1, "assertOptionalNode") && NF(void 0 === yF || void 0 === LF || yF(LF), EF || "Unexpected node.", (() => `Node ${MF(null==LF?void 0:LF.kind)} did not pass test '${GF(yF)}'.`), VF || FF)
+           fI(1, "assertOptionalNode") && uI(void 0 === eI || void 0 === LI || eI(LI), AI || "Unexpected node.", (() => `Node ${zI(null==LI?void 0:LI.kind)} did not pass test '${cI(eI)}'.`), XI || II)
```

#### 72. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L3551` → after: `L3551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R3551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L3551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L3551) · [Before (L3551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L3551)

```diff
-           uF(1, "assertOptionalToken") && NF(void 0 === yF || void 0 === LF || LF.kind === yF, EF || "Unexpected node.", (() => `Node ${MF(null==LF?void 0:LF.kind)} was not a '${MF(yF)}' token.`), VF || FF)
+           fI(1, "assertOptionalToken") && uI(void 0 === eI || void 0 === LI || LI.kind === eI, AI || "Unexpected node.", (() => `Node ${zI(null==LI?void 0:LI.kind)} was not a '${zI(eI)}' token.`), XI || II)
```

#### 73. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L3553` → after: `L3553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R3553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L3553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L3553) · [Before (L3553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L3553)

```diff
-           uF(1, "assertMissingNode") && NF(void 0 === LF, yF || "Unexpected node.", (() => `Node ${MF(LF.kind)} was unexpected'.`), EF || FF)
+           fI(1, "assertMissingNode") && uI(void 0 === LI, eI || "Unexpected node.", (() => `Node ${zI(LI.kind)} was unexpected'.`), AI || II)
```

#### 74. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L3555` → after: `L3555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R3555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L3555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L3555) · [Before (L3555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L3555)

```diff
-           return `{ name: ${KH(FF.escapedName)}; flags: ${gF(FF.flags)}; declarations: ${PF(FF.declarations,(FF=>MF(FF.kind)))} }`
+           return `{ name: ${jG(II.escapedName)}; flags: ${UI(II.flags)}; declarations: ${nI(II.declarations,(II=>zI(II.kind)))} }`
```

#### 75. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L3621` → after: `L3621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R3621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L3621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L3621) · [Before (L3621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L3621)

```diff
-                 return `${FF}${LF?` (${kF(LF)})`:""}`
+                 return `${II}${LI?` (${lI(LI)})`:""}`
```

#### 76. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L3640` → after: `L3640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R3640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L3640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L3640) · [Before (L3640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L3640)

```diff
-               value: FF => `NodeArray ${FF=String(FF).replace(/(?:,[\s\w]+:[^,]+)+\]$/,"]")}`
+               value: II => `NodeArray ${II=String(II).replace(/(?:,[\s\w]+:[^,]+)+\]$/,"]")}`
```

#### 77. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L3657` → after: `L3657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R3657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L3657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L3657) · [Before (L3657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L3657)

```diff
-                 return `${FF} '${hH(this)}'${LF?` (${gF(LF)})`:""}`
+                 return `${II} '${VG(this)}'${LI?` (${UI(LI)})`:""}`
```

#### 78. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L3670` → after: `L3670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R3670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L3670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L3670) · [Before (L3670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L3670)

```diff
-                 return `${FF}${this.symbol?` '${hH(this.symbol)}'`:""}${LF?` (${XF(LF)})`:""}`
+                 return `${II}${this.symbol?` '${VG(this.symbol)}'`:""}${LI?` (${FI(LI)})`:""}`
```

#### 79. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L3686` → after: `L3686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R3686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L3686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L3686) · [Before (L3686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L3686)

```diff
-                 return void 0 === LF && (LF = this.Vr.typeToString(this), FF.set(this, LF)), LF
+                 return void 0 === LI && (LI = this.vy.typeToString(this), II.set(this, LI)), LI
```

#### 80. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L3698` → after: `L3698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R3698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L3698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L3698) · [Before (L3698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L3698)

```diff
-                 return null == (FF = this.Vr) ? void 0 : FF.signatureToString(this)
+                 return null == (II = this.vy) ? void 0 : II.signatureToString(this)
```

#### 81. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L3706` → after: `L3706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R3706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L3706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L3706) · [Before (L3706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L3706)

```diff
-                 return `${Gr(this)?"GeneratedIdentifier":QP(this)?`Identifier '${cH(this)}'`:MP(this)?`PrivateIdentifier '${cH(this)}'`:yP(this)?`StringLiteral ${JSON.stringify(this.text.length<10?this.text:this.text.slice(10)+"...")}`:FP(this)?`NumericLiteral ${this.text}`:LP(th … [truncated]
+                 return `${Jy(this)?"GeneratedIdentifier":Cn(this)?`Identifier '${QG(this)}'`:wn(this)?`PrivateIdentifier '${QG(this)}'`:an(this)?`StringLiteral ${JSON.stringify(this.text.length<10?this.text:this.text.slice(10)+"...")}`:An(this)?`NumericLiteral ${this.text}`:Xn(th … [truncated]
```

#### 82. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L3767` → after: `L3767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R3767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L3767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L3767) · [Before (L3767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L3767)

```diff
-                 return bF(this.sources, this.targets || PF(this.sources, (() => "any")), ((FF, LF) => `${FF.__debugTypeToString()} -> ${"string"===typeof LF?LF:LF.__debugTypeToString()}`)).join(", ");
+                 return BI(this.sources, this.targets || nI(this.sources, (() => "any")), ((II, LI) => `${II.__debugTypeToString()} -> ${"string"===typeof LI?LI:LI.__debugTypeToString()}`)).join(", ");
```

#### 83. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L3769` → after: `L3769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R3769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L3769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L3769) · [Before (L3769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L3769)

```diff
-                 return bF(this.sources, this.targets, ((FF, LF) => `${FF.__debugTypeToString()} -> ${LF().__debugTypeToString()}`)).join(", ");
+                 return BI(this.sources, this.targets, ((II, LI) => `${II.__debugTypeToString()} -> ${LI().__debugTypeToString()}`)).join(", ");
```

#### 84. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L3852` → after: `L3852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R3852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L3852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L3852) · [Before (L3852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L3852)

```diff
-               return `\n${yF.join("\n")}\n`;
+               return `\n${eI.join("\n")}\n`;
```

#### 85. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L3938` → after: `L3938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R3938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L3938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L3938) · [Before (L3938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L3938)

```diff
-             if (LF && (yF = `${yF}#${EF(FF)}`), 128 & FF.flags) {
+             if (LI && (eI = `${eI}#${AI(II)}`), 128 & II.flags) {
```

#### 86. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L3949` → after: `L3949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R3949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L3949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L3949) · [Before (L3949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L3949)

```diff
-               yF += ` (${LF.join(", ")})`
+               eI += ` (${LI.join(", ")})`
```

#### 87. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L3952-L3953` → after: `L3952-L3953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R3952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L3952-L3953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L3952-L3953) · [Before (L3952-L3953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L3952-L3953)

```diff
-             })(FF) && FF.node && (yF += ` (${vF(FF.node)})`);
-             return "circularity" === LF ? `Circular(${yF})` : yF
+             })(II) && II.node && (eI += ` (${hI(II.node)})`);
+             return "circularity" === LI ? `Circular(${eI})` : eI
```

#### 88. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L4027-L4028` → after: `L4027-L4028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R4027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L4027-L4028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L4027-L4028) · [Before (L4027-L4028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L4027-L4028)

```diff
-             const UF = EF ? yy(EF) ? EF : EF.split(".") : HF,
-               ZF = VF ? yy(VF) ? VF : VF.split(".") : HF;
+             const aI = AI ? ee(AI) ? AI : AI.split(".") : GI,
+               KI = XI ? ee(XI) ? XI : XI.split(".") : GI;
```

#### 89. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L4262` → after: `L4262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R4262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L4262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L4262) · [Before (L4262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L4262)

```diff
-         return `${FF.operator}${FF.operand}`
+         return `${II.operator}${II.operand}`
```

#### 90. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L4269` → after: `L4269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R4269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L4269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L4269) · [Before (L4269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L4269)

```diff
-               } = yF(54704);
+               } = eI(54776);
```

#### 91. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L4402` → after: `L4402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R4402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L4402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L4402) · [Before (L4402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L4402)

```diff
-             LF = yF(54706)
+             LI = eI(54779)
```

#### 92. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L4404` → after: `L4404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R4404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L4404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L4404) · [Before (L4404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L4404)

```diff
-             throw new Error(`tracing requires having fs\n(original error: ${eF.message||eF})`)
+             throw new Error(`tracing requires having fs\n(original error: ${JI.message||JI})`)
```

#### 93. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L4409-L4411` → after: `L4409-L4411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R4409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L4409-L4411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L4409-L4411) · [Before (L4409-L4411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L4409-L4411)

```diff
-           const AF = "build" === EF ? `.${process.pid}-${++VF}` : "server" === EF ? `.${process.pid}` : "",
-             CF = TZ(NF, `trace${AF}.json`),
-             JF = TZ(NF, `types${AF}.json`);
+           const TI = "build" === AI ? `.${process.pid}-${++XI}` : "server" === AI ? `.${process.pid}` : "",
+             HI = bK(uI, `trace${TI}.json`),
+             vI = bK(uI, `types${TI}.json`);
```

#### 94. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L4456` → after: `L4456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R4456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L4456) · [Before (L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L4456)

```diff
-                 kF = null == (yF = RF.Vr) ? void 0 : yF.typeToString(RF)
+                 lI = null == (eI = wI.vy) ? void 0 : eI.typeToString(wI)
```

#### 95. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L4512` → after: `L4512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R4512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L4512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L4512) · [Before (L4512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L4512)

```diff
-               const mF = RF.Vr.getRecursionIdentity(RF);
+               const QI = wI.vy.getRecursionIdentity(wI);
```

#### 96. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L4579` → after: `L4579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R4579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L4579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L4579) · [Before (L4579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L4579)

```diff
-           "server" === EF && "checkTypes" === yF || (HV("beginTracing"), LF.writeSync(UF, `,\n{"pid":1,"tid":1,"ph":"${FF}","cat":"${yF}","ts":${uF},"name":"${VF}"`), pF && LF.writeSync(UF, `,${pF}`), ZF && LF.writeSync(UF, `,"args":${JSON.stringify(ZF)}`), LF.writeSync(UF, "}"), … [truncated]
+           "server" === AI && "checkTypes" === eI || (GX("beginTracing"), LI.writeSync(aI, `,\n{"pid":1,"tid":1,"ph":"${II}","cat":"${eI}","ts":${fI},"name":"${XI}"`), SI && LI.writeSync(aI, `,${SI}`), KI && LI.writeSync(aI, `,"args":${JSON.stringify(KI)}`), LI.writeSync(aI, "}"), … [truncated]
```

#### 97. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L4904` → after: `L4904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R4904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L4904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L4904) · [Before (L4904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L4904)

```diff
-           NF(LF).pollScheduled = FF.setTimeout(250 === LF ? uF : pF, LF, 250 === LF ? "pollLowPollingIntervalQueue" : "pollPollingIntervalQueue", NF(LF))
+           uI(LI).pollScheduled = II.setTimeout(250 === LI ? fI : SI, LI, 250 === LI ? "pollLowPollingIntervalQueue" : "pollPollingIntervalQueue", uI(LI))
```

#### 98. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L5043` → after: `L5043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R5043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L5043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L5043) · [Before (L5043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L5043)

```diff
-           Vy(yF) ? ZF = yF : pF = yF, rF.forEach(((FF, yF) => {
+           Xe(eI) ? KI = eI : SI = eI, yI.forEach(((II, eI) => {
```

#### 99. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L5064` → after: `L5064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R5064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L5064) · [Before (L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L5064)

```diff
-           CF = void 0, CZ(`sysLog:: onTimerToUpdateChildWatches:: ${AF.size}`);
+           HI = void 0, HK(`sysLog:: onTimerToUpdateChildWatches:: ${TI.size}`);
```

#### 100. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L5081` → after: `L5081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R5081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L5081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L5081) · [Before (L5081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L5081)

```diff
-           CZ(`sysLog:: invokingWatchers:: Elapsed:: ${TE()-LF}ms:: ${AF.size}`), rF.forEach(((FF, LF) => {
+           HK(`sysLog:: invokingWatchers:: Elapsed:: ${bA()-LI}ms:: ${TI.size}`), yI.forEach(((II, LI) => {
```

#### 101. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L5091` → after: `L5091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R5091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L5091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L5091) · [Before (L5091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L5091)

```diff
-           CZ(`sysLog:: Elapsed:: ${TE()-LF}ms:: onTimerToUpdateChildWatches:: ${AF.size} ${CF}`)
+           HK(`sysLog:: Elapsed:: ${bA()-LI}ms:: onTimerToUpdateChildWatches:: ${TI.size} ${HI}`)
```

#### 102. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L5273` → after: `L5273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R5273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L5273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L5273) · [Before (L5273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L5273)

```diff
-             fallbackPolling: void 0 === EF ? LF : EF
+             fallbackPolling: void 0 === AI ? LI : AI
```

#### 103. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L5293` → after: `L5293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R5293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L5293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L5293) · [Before (L5293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L5293)

```diff
-                     watchDirectory: 0, fallbackPolling: void 0 !== LF ? LF : void 0
+                     watchDirectory: 0, fallbackPolling: void 0 !== LI ? LI : void 0
```

#### 104. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L5317` → after: `L5317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R5317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L5317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L5317) · [Before (L5317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L5317)

```diff
-           return uZ(VF ? MF : QF, pF, FF, EF, (EF => function(FF, LF, EF, VF, pF, uF) {
+           return fK(XI ? zI : pI, SI, II, AI, (AI => function(II, LI, AI, XI, SI, fI) {
```

#### 105. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L5328` → after: `L5328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R5328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L5328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L5328) · [Before (L5328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L5328)

```diff
-               rF && (bF(`sysLog:: ${FF}:: Changing watcher to ${LF===CF?"Present":"Missing"}FileSystemEntryWatcher`), rF.close(), rF = LF())
+               yI && (BI(`sysLog:: ${II}:: Changing watcher to ${LI===HI?"Present":"Missing"}FileSystemEntryWatcher`), yI.close(), yI = LI())
```

#### 106. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L5332` → after: `L5332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R5332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L5332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L5332) · [Before (L5332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L5332)

```diff
-               if (gF) return bF(`sysLog:: ${FF}:: Defaulting to watchFile`), vF();
+               if (UI) return BI(`sysLog:: ${II}:: Defaulting to watchFile`), hI();
```

#### 107. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L5334` → after: `L5334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R5334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L5334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L5334) · [Before (L5334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L5334)

```diff
-                 const yF = (1 !== LF && eF ? DF : UF)(FF, VF, GF ? JF : EF);
+                 const eI = (1 !== LI && JI ? MI : aI)(II, XI, cI ? vI : AI);
```

#### 108. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L5339` → after: `L5339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R5339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L5339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L5339) · [Before (L5339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L5339)

```diff
-                 return gF || (gF = "ENOSPC" === yF.code), bF(`sysLog:: ${FF}:: Changing to watchFile`), vF()
+                 return UI || (UI = "ENOSPC" === eI.code), BI(`sysLog:: ${II}:: Changing to watchFile`), hI()
```

#### 109. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L5348` → after: `L5348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R5348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L5348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L5348) · [Before (L5348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L5348)

```diff
-                 UF && EF(LF, UF, ZF), EF(LF, VF, ZF), GF ? AF(ZF === dU ? QF : CF) : ZF === dU && AF(QF)
+                 aI && AI(LI, aI, KI), AI(LI, XI, KI), cI ? TI(KI === oa ? pI : HI) : KI === oa && TI(pI)
```

#### 110. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L5382-L5384` → after: `L5382-L5384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R5382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L5382-L5384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L5382-L5384) · [Before (L5382-L5384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L5382-L5384)

```diff
-             LF = yF(54706),
-             VF = yF(54714),
-             UF = yF(54720);
+             LI = eI(54779),
+             XI = eI(54784),
+             aI = eI(54792);
```

#### 111. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L5387` → after: `L5387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R5387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L5387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L5387) · [Before (L5387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L5387)

```diff
-             ZF = yF(54727)
+             KI = eI(54796)
```

#### 112. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L5569-L5570` → after: `L5569-L5570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R5569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L5569-L5570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L5569-L5570) · [Before (L5569-L5570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L5569-L5570)

```diff
-               createHash: ZF ? kF : YU,
-               createSHA256Hash: ZF ? kF : void 0,
+               createHash: KI ? lI : ga,
+               createSHA256Hash: KI ? lI : void 0,
```

#### 113. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L5581` → after: `L5581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R5581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L5581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L5581) · [Before (L5581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L5581)

```diff
-                 const EF = yF(54745);
+                 const AI = eI(54818);
```

#### 114. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L5612` → after: `L5612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R5612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L5612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L5612) · [Before (L5612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L5612)

```diff
-                   yF(54733).install()
+                   eI(54804).install()
```

#### 115. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L5631` → after: `L5631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R5631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L5631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L5631) · [Before (L5631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L5631)

```diff
-                     module: yF(54739)(EF),
+                     module: eI(54809)(AI),
```

#### 116. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L5673` → after: `L5673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R5673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L5673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L5673) · [Before (L5673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L5673)

```diff
-                       ZF = `file://${1===BZ(UF)?"":"/"}${UF}`;
+                       KI = `file://${1===EK(aI)?"":"/"}${aI}`;
```

#### 117. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L5677` → after: `L5677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R5677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L5677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L5677) · [Before (L5677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L5677)

```diff
-                         ep(ZF, LF, CF) ? VF.callFrame.url = ap(ZF, LF, ZF, iy(CF), !0) : FF.test(LF) || (VF.callFrame.url = (EF.has(LF) ? EF : EF.set(LF, `external${yF}.js`)).get(LF), yF++)
+                         cS(KI, LI, HI) ? XI.callFrame.url = dS(KI, LI, KI, ke(HI), !0) : II.test(LI) || (XI.callFrame.url = (AI.has(LI) ? AI : AI.set(LI, `external${eI}.js`)).get(LI), eI++)
```

#### 118. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L5695` → after: `L5695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R5695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L5695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L5695) · [Before (L5695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L5695)

```diff
-                 const yF = "string" === typeof LF ? LF : LF.name;
+                 const eI = "string" === typeof LI ? LI : LI.name;
```

#### 119. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L5769` → after: `L5769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R5769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L5769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L5769) · [Before (L5769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L5769)

```diff
-               return FF.getEnvironmentVariable(`${LF}_${yF.toUpperCase()}`)
+               return II.getEnvironmentVariable(`${LI}_${eI.toUpperCase()}`)
```

#### 120. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L5845` → after: `L5845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R5845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L5845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L5845) · [Before (L5845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L5845)

```diff
-           const yF = FF.indexOf(47 === LF ? RZ : qZ, 2);
+           const eI = II.indexOf(47 === LI ? wK : mK, 2);
```

#### 121. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L5884` → after: `L5884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R5884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L5884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L5884) · [Before (L5884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L5884)

```diff
-         return LF < 0 ? ~LF : LF
+         return LI < 0 ? ~LI : LI
```

#### 122. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L5889` → after: `L5889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R5889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L5889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L5889) · [Before (L5889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L5889)

```diff
-         return LF === FF.length ? FF : (FF = Up(FF)).slice(0, Math.max(LF, FF.lastIndexOf(RZ)))
+         return LI === II.length ? II : (II = aS(II)).slice(0, Math.max(LI, II.lastIndexOf(wK)))
```

#### 123. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L5914` → after: `L5914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R5914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L5914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L5914) · [Before (L5914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L5914)

```diff
-         }(Up(FF), LF, yF ? wy : ay);
+         }(aS(II), LI, eI ? de : Ce);
```

#### 124. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L5959` → after: `L5959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R5959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L5959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L5959) · [Before (L5959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L5959)

```diff
-         for (let VF of yF) VF && (VF = YZ(VF), FF = FF && 0 === BZ(VF) ? Zp(FF) + VF : VF);
+         for (let XI of eI) XI && (XI = gK(XI), II = II && 0 === EK(XI) ? KS(II) + XI : XI);
```

#### 125. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L6007` → after: `L6007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R6007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L6007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L6007) · [Before (L6007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L6007)

```diff
-         return void 0 !== LF ? LF : (LF = Fp(FF, ""), LF && mZ(FF) ? Zp(LF) : LF)
+         return void 0 !== LI ? LI : (LI = IS(II, ""), LI && QK(II) ? KS(LI) : LI)
```

#### 126. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L6030` → after: `L6030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R6030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L6030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L6030) · [Before (L6030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L6030)

```diff
-         return mZ(FF) ? FF : FF + RZ
+         return QK(II) ? II : II + wK
```

#### 127. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L6034` → after: `L6034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R6034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L6034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L6034) · [Before (L6034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L6034)

```diff
-         return nZ(FF) || IZ(FF) ? FF : "./" + FF
+         return DK(II) || OK(II) ? II : "./" + II
```

#### 128. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L6039` → after: `L6039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R6039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L6039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L6039) · [Before (L6039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L6039)

```diff
-         return VF ? FF.slice(0, FF.length - VF.length) + (yE(LF, ".") ? LF : "." + LF) : FF
+         return XI ? II.slice(0, II.length - XI.length) + (eA(LI, ".") ? LI : "." + LI) : II
```

#### 129. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L6044` → after: `L6044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R6044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L6044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L6044) · [Before (L6044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L6044)

```diff
-         return yF ? FF.slice(0, FF.length - yF.length) + (yE(LF, ".") ? LF : "." + LF) : Hp(FF, LF)
+         return eI ? II.slice(0, II.length - eI.length) + (eA(LI, ".") ? LI : "." + LI) : fS(II, LI)
```

#### 130. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L6087` → after: `L6087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R6087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L6087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L6087) · [Before (L6087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L6087)

```diff
-         const ZF = EF ? wy : ay;
+         const KI = AI ? de : Ce;
```

#### 131. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L6089` → after: `L6089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R6089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L6089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L6089) · [Before (L6089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L6089)

```diff
-           if (!(0 === pF ? wy : ZF)(VF[pF], UF[pF])) return !1
+           if (!(0 === SI ? de : KI)(XI[SI], aI[SI])) return !1
```

#### 132. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L6105` → after: `L6105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R6105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L6105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L6105) · [Before (L6105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L6105)

```diff
-           if (!(0 === ZF ? wy : yF)(EF(VF[ZF]), EF(UF[ZF]))) break
+           if (!(0 === KI ? de : eI)(AI(XI[KI]), AI(aI[KI]))) break
```

#### 133. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L6116` → after: `L6116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R6116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L6116) · [Before (L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L6116)

```diff
-         return jZ(vp(FF, LF, "boolean" === typeof yF && yF ? wy : ay, "function" === typeof yF ? yF : Ay))
+         return tK(BS(II, LI, "boolean" === typeof eI && eI ? de : Ce, "function" === typeof eI ? eI : Te))
```

#### 134. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L8475` → after: `L8475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R8475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L8475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L8475) · [Before (L8475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L8475)

```diff
-           FF < LF[yF] ? VF = yF : EF = yF + 2
+           II < LI[eI] ? XI = eI : AI = eI + 2
```

#### 135. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L8481` → after: `L8481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R8481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L8481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L8481) · [Before (L8481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L8481)

```diff
-         return op(FF, LF >= 2 ? cp : Wp)
+         return ES(II, LI >= 2 ? ZS : MS)
```

#### 136. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L8533` → after: `L8533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R8533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L8533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L8533) · [Before (L8533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L8533)

```diff
-         (LF < 0 || LF >= FF.length) && (VF ? LF = LF < 0 ? 0 : LF >= FF.length ? FF.length - 1 : LF : bE.fail(`Bad line number. Line: ${LF}, lineStarts.length: ${FF.length} , line map is correct? ${void 0!==EF?VL(FF,ip(EF)):"unknown"}`));
+         (LI < 0 || LI >= II.length) && (XI ? LI = LI < 0 ? 0 : LI >= II.length ? II.length - 1 : LI : BA.fail(`Bad line number. Line: ${LI}, lineStarts.length: ${II.length} , line map is correct? ${void 0!==AI?XL(II,bS(AI)):"unknown"}`));
```

#### 137. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L8535` → after: `L8535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R8535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L8535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L8535) · [Before (L8535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L8535)

```diff
-         return VF ? UF > FF[LF + 1] ? FF[LF + 1] : "string" === typeof EF && UF > EF.length ? EF.length : UF : (LF < FF.length - 1 ? bE.assert(UF < FF[LF + 1]) : void 0 !== EF && bE.assert(UF <= EF.length), UF)
+         return XI ? aI > II[LI + 1] ? II[LI + 1] : "string" === typeof AI && aI > AI.length ? AI.length : aI : (LI < II.length - 1 ? BA.assert(aI < II[LI + 1]) : void 0 !== AI && BA.assert(aI <= AI.length), aI)
```

#### 138. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L8560` → after: `L8560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R8560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L8560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L8560) · [Before (L8560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L8560)

```diff
-           ZF = UF ? LF : yF,
+           KI = aI ? LI : eI,
```

#### 139. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L8563` → after: `L8563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R8563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L8563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L8563) · [Before (L8563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L8563)

```diff
-         return UF ? pF - uF : uF - pF
+         return aI ? SI - fI : fI - SI
```

#### 140. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L8738` → after: `L8738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R8738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L8738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L8738) · [Before (L8738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L8738)

```diff
-         FF: for (; yF >= 0 && yF < LF.length;) {
+         II: for (; eI >= 0 && eI < LI.length;) {
```

#### 141. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L8837` → after: `L8837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R8837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L8837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L8837) · [Before (L8837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L8837)

```diff
-           return op(FF, LF >= 2 ? mp : Kp)
+           return ES(II, LI >= 2 ? jS : NS)
```

#### 142. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L10098` → after: `L10098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R10098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L10098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L10098) · [Before (L10098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L10098)

```diff
-           return void 0 === VF ? FF : pL(FF, {
+           return void 0 === XI ? II : SL(II, {
```

#### 143. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L10319` → after: `L10319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R10319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L10319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L10319) · [Before (L10319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L10319)

```diff
-       function iu(FF, LF) {
+       function of(II, LI) {
```

#### 144. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L10511` → after: `L10511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R10511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L10511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L10511) · [Before (L10511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L10511)

```diff
-         return FF && LF ? LF(FF) ? FF : void 0 : FF
+         return II && LI ? LI(II) ? II : void 0 : II
```

#### 145. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L10530` → after: `L10530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R10530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L10530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L10530) · [Before (L10530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L10530)

```diff
-           if (IH(FF)) return !LF || LF(FF) ? FF : void 0;
+           if (MG(II)) return !LI || LI(II) ? II : void 0;
```

#### 146. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L10536` → after: `L10536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R10536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L10536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L10536) · [Before (L10536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L10536)

```diff
-         return FF.length >= 2 && 95 === FF.charCodeAt(0) && 95 === FF.charCodeAt(1) ? "_" + FF : FF
+         return II.length >= 2 && 95 === II.charCodeAt(0) && 95 === II.charCodeAt(1) ? "_" + II : II
```

#### 147. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L10585` → after: `L10585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R10585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L10585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L10585) · [Before (L10585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L10585)

```diff
-         return LF && QP(LF) ? LF : void 0
+         return LI && Cn(LI) ? LI : void 0
```

#### 148. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L10637` → after: `L10637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R10637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L10637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L10637) · [Before (L10637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L10637)

```diff
-             return QP(LF) ? LF : void 0
+             return Cn(LI) ? LI : void 0
```

#### 149. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L10836` → after: `L10836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R10836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L10836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L10836) · [Before (L10836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L10836)

```diff
-         return "string" === typeof FF ? FF : null == FF ? void 0 : FF.map((FF => 322 === FF.kind ? FF.text : function(FF) {
+         return "string" === typeof II ? II : null == II ? void 0 : II.map((II => 322 === II.kind ? II.text : function(II) {
```

#### 150. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L10840` → after: `L10840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R10840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L10840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L10840) · [Before (L10840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L10840)

```diff
-           return `{@${LF} ${yF}${EF}${FF.text}}`
+           return `{@${LI} ${eI}${AI}${II.text}}`
```

#### 151. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L11945` → after: `L11945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R11945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L11945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L11945) · [Before (L11945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L11945)

```diff
-           pF = ZF && (2 === bq(LF.getCompilerOptions()) ? [fp.There_are_types_at_0_but_this_result_could_not_be_resolved_under_your_current_moduleResolution_setting_Consider_updating_to_node16_nodenext_or_bundler, [ZF]] : [fp.There_are_types_at_0_but_this_result_could_not_be_reso … [truncated]
+           SI = KI && (2 === Cm(LI.getCompilerOptions()) ? [US.There_are_types_at_0_but_this_result_could_not_be_resolved_under_your_current_moduleResolution_setting_Consider_updating_to_node16_nodenext_or_bundler, [KI]] : [US.There_are_types_at_0_but_this_result_could_not_be_reso … [truncated]
```

#### 152. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L11967` → after: `L11967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R11967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L11967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L11967) · [Before (L11967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L11967)

```diff
-         return yF ? `${LF}/${yF}` : LF
+         return eI ? `${LI}/${eI}` : LI
```

#### 153. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L11971` → after: `L11971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R11971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L11971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L11971) · [Before (L11971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L11971)

```diff
-         return `${sC(FF)}@${FF.version}${FF.peerDependencies??""}`
+         return `${rH(II)}@${II.version}${II.peerDependencies??""}`
```

#### 154. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L12028` → after: `L12028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R12028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L12028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L12028) · [Before (L12028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L12028)

```diff
-         return `${LF.fileName}(${yF.line+1},${yF.character+1})`
+         return `${LI.fileName}(${eI.line+1},${eI.character+1})`
```

#### 155. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L12112` → after: `L12112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R12112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L12112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L12112) · [Before (L12112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L12112)

```diff
-         const yF = new Map(LF.map((LF => [`${Uu(FF,LF.range.end).line}`, LF]))),
+         const eI = new Map(LI.map((LI => [`${Xf(II,LI.range.end).line}`, LI]))),
```

#### 156. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L12125-L12126` → after: `L12125-L12126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R12125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L12125-L12126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L12125-L12126) · [Before (L12125-L12126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L12125-L12126)

```diff
-             if (!yF.has(`${FF}`)) return !1;
-             return EF.set(`${FF}`, !0), !0
+             if (!eI.has(`${II}`)) return !1;
+             return AI.set(`${II}`, !0), !0
```

#### 157. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L12406` → after: `L12406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R12406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L12406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L12406) · [Before (L12406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L12406)

```diff
-             const LF = 2 & yF ? GM : 1 & yF || 16777216 & kJ(FF) ? uM : NM;
+             const LI = 2 & eI ? Bz : 1 & eI || 16777216 & nv(II) ? uz : Tz;
```

#### 158. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L12413` → after: `L12413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R12413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L12413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L12413) · [Before (L12413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L12413)

```diff
-             const LF = 1 & yF || 16777216 & kJ(FF) ? uM : NM,
+             const LI = 1 & eI || 16777216 & nv(II) ? uz : Tz,
```

#### 159. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L12433` → after: `L12433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R12433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L12433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L12433) · [Before (L12433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L12433)

```diff
-         return bE.fail(`Literal kind '${FF.kind}' not accounted for.`)
+         return BA.fail(`Literal kind '${II.kind}' not accounted for.`)
```

#### 160. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L12437` → after: `L12437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R12437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L12437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L12437) · [Before (L12437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L12437)

```diff
-         return Vy(FF) ? `"${uM(FF)}"` : "" + FF
+         return Xe(II) ? `"${uz(II)}"` : "" + II
```

#### 161. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L12733` → after: `L12733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R12733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L12733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L12733) · [Before (L12733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L12733)

```diff
-           messageText: EF.next ? EF : EF.messageText,
+           messageText: AI.next ? AI : AI.messageText,
```

#### 162. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L12746` → after: `L12746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R12746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L12746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L12746) · [Before (L12746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L12746)

```diff
-           messageText: LF.next ? LF : LF.messageText,
+           messageText: LI.next ? LI : LI.messageText,
```

#### 163. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L13405` → after: `L13405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R13405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L13405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L13405) · [Before (L13405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L13405)

```diff
-           } = yw(yF.members, LF), ZF = gw(FF) ? FF : VF && gw(VF) ? VF : void 0;
+           } = Xd(eI.members, LI), KI = Fd(II) ? II : XI && Fd(XI) ? XI : void 0;
```

#### 164. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L13674` → after: `L13674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R13674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L13674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L13674) · [Before (L13674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L13674)

```diff
-           return 219 === LF.kind || 220 === LF.kind ? FF : void 0
+           return 219 === LI.kind || 220 === LI.kind ? II : void 0
```

#### 165. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L13676` → after: `L13676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R13676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L13676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L13676) · [Before (L13676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L13676)

```diff
-         return 219 === FF.kind || 232 === FF.kind || 220 === FF.kind || fn(FF) && (0 === FF.properties.length || LF) ? FF : void 0
+         return 219 === II.kind || 232 === II.kind || 220 === II.kind || OD(II) && (0 === II.properties.length || LI) ? II : void 0
```

#### 166. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L13724` → after: `L13724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R13724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L13724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L13724) · [Before (L13724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L13724)

```diff
-         return 5 === LF || rb(FF) ? LF : 0
+         return 5 === LI || TB(II) ? LI : 0
```

#### 167. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L13758` → after: `L13758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R13758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L13758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L13758) · [Before (L13758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L13758)

```diff
-         return FP(LF) || NC(LF) ? LF : FF
+         return An(LI) || yH(LI) ? LI : II
```

#### 168. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L14082` → after: `L14082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R14082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L14082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L14082) · [Before (L14082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L14082)

```diff
-             yF = NL(yF, (LF ? dH : iH)(EF));
+             eI = uL(eI, (LI ? Iu : oG)(AI));
```

#### 169. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L14086` → after: `L14086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R14086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L14086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L14086) · [Before (L14086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L14086)

```diff
-             yF = NL(yF, (LF ? yN : LN)(EF));
+             eI = uL(eI, (LI ? Au : eu)(AI));
```

#### 170. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L14109` → after: `L14109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R14109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L14109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L14109) · [Before (L14109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L14109)

```diff
-         return 304 === LF.kind || 278 === LF.kind || 173 === LF.kind || 245 === LF.kind && 212 === FF.kind || 254 === LF.kind || ev(LF) || xw(FF) ? LF : LF.parent && (Gv(LF.parent) === FF || xw(LF)) ? LF.parent : LF.parent && LF.parent.parent && (Gv(LF.parent.parent) || Jv(LF.par … [truncated]
+         return 304 === LI.kind || 278 === LI.kind || 173 === LI.kind || 245 === LI.kind && 212 === II.kind || 254 === LI.kind || Bh(LI) || od(II) ? LI : LI.parent && (Jh(LI.parent) === II || od(LI)) ? LI.parent : LI.parent && LI.parent.parent && (Jh(LI.parent.parent) || ch(LI.par … [truncated]
```

#### 171. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L14136` → after: `L14136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R14136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L14136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L14136) · [Before (L14136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L14136)

```diff
-         if (LF) return zP(LF) && LF.type && tr(LF.type) ? LF.type : tr(LF) ? LF : void 0
+         if (LI) return Rn(LI) && LI.type && Fy(LI.type) ? LI.type : Fy(LI) ? LI : void 0
```

#### 172. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L14150` → after: `L14150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R14150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L14150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L14150) · [Before (L14150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L14150)

```diff
-         return yF && yF.jsDoc && LF === wL(yF.jsDoc) ? yF : void 0
+         return eI && eI.jsDoc && LI === dL(eI.jsDoc) ? eI : void 0
```

#### 173. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L14176` → after: `L14176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R14176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L14176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L14176) · [Before (L14176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L14176)

```diff
-               return Ow(yF.operatorToken.kind) && yF.left === FF ? yF : void 0;
+               return Pd(eI.operatorToken.kind) && eI.left === II ? eI : void 0;
```

#### 174. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L14181` → after: `L14181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R14181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L14181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L14181) · [Before (L14181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L14181)

```diff
-               return 46 === VF || 47 === VF ? EF : void 0;
+               return 46 === XI || 47 === XI ? AI : void 0;
```

#### 175. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L14185` → after: `L14185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R14185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L14185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L14185) · [Before (L14185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L14185)

```diff
-               return UF.initializer === FF ? UF : void 0;
+               return aI.initializer === II ? aI : void 0;
```

#### 176. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L14317` → after: `L14317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R14317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L14317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L14317) · [Before (L14317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L14317)

```diff
-             if (cA(LF)) return LF.name === FF ? LF : void 0;
+             if (QT(LI)) return LI.name === II ? LI : void 0;
```

#### 177. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L14320` → after: `L14320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R14320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L14320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L14320) · [Before (L14320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L14320)

```diff
-               return HW(FF) && FF.name === LF ? FF : void 0
+               return TN(II) && II.name === LI ? II : void 0
```

#### 178. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L14323` → after: `L14323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R14323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L14323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L14323) · [Before (L14323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L14323)

```diff
-               return Sn(yF) && 0 !== cb(yF) && (yF.left.symbol || yF.symbol) && OH(yF) === FF ? yF : void 0
+               return PD(eI) && 0 !== QB(eI) && (eI.left.symbol || eI.symbol) && tG(eI) === II ? eI : void 0
```

#### 179. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L14326` → after: `L14326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R14326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L14326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L14326) · [Before (L14326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L14326)

```diff
-             return cA(LF) && LF.name === FF ? LF : void 0;
+             return QT(LI) && LI.name === II ? LI : void 0;
```

#### 180. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L14421` → after: `L14421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R14421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L14421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L14421) · [Before (L14421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L14421)

```diff
-         return DI(FF) ? pQ(FF) || HF : Kr(FF) && xF(NE(EQ(FF)), UQ(FF)) || HF
+         return jO(II) ? fp(II) || GI : jy(II) && PI(uA(Xp(II)), Kp(II)) || GI
```

#### 181. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L14562` → after: `L14562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R14562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L14562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L14562) · [Before (L14562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L14562)

```diff
-         return `__#${ds(FF)}@${LF}`
+         return `__#${oY(II)}@${LI}`
```

#### 182. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L14933` → after: `L14933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R14933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L14933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L14933) · [Before (L14933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L14933)

```diff
-         const yF = 96 === LF ? VM : 39 === LF ? EM : yM;
+         const eI = 96 === LI ? Kz : 39 === LI ? az : Xz;
```

#### 183. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L14953` → after: `L14953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R14953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L14953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L14953) · [Before (L14953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L14953)

```diff
-         const yF = 39 === LF ? AM : rM;
+         const eI = 39 === LI ? vz : Hz;
```

#### 184. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L15269` → after: `L15269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R15269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L15269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L15269) · [Before (L15269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L15269)

```diff
-         return RQ(LF) ? (yF = LF, 178 === LF.kind ? VF = LF : 179 === LF.kind ? UF = LF : bE.fail("Accessor has wrong kind")) : AF(FF, (FF => {
+         return Up(LI) ? (eI = LI, 178 === LI.kind ? XI = LI : 179 === LI.kind ? aI = LI : BA.fail("Accessor has wrong kind")) : TI(II, (II => {
```

#### 185. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L15285` → after: `L15285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R15285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L15285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L15285) · [Before (L15285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L15285)

```diff
-         return LF || !rb(FF) ? LF : TN(FF) ? FF.typeExpression && FF.typeExpression.type : qN(FF)
+         return LI || !TB(II) ? LI : ku(II) ? II.typeExpression && II.typeExpression.type : Uu(II)
```

#### 186. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L15728` → after: `L15728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R15728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L15728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L15728) · [Before (L15728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L15728)

```diff
-         const yF = Vy(LF) ? LF : LF.readFile(FF);
+         const eI = Xe(LI) ? LI : LI.readFile(II);
```

#### 187. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L15896` → after: `L15896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R15896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L15896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L15896) · [Before (L15896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L15896)

```diff
-           return FF.parent && 32 & FF.parent.flags ? yF : -8 & yF
+           return II.parent && 32 & II.parent.flags ? eI : -8 & eI
```

#### 188. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L16124` → after: `L16124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R16124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L16124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L16124) · [Before (L16124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L16124)

```diff
-         this.flags = LF, (bE.isDebugging || LV) && (this.Vr = FF)
+         this.flags = LI, (BA.isDebugging || LX) && (this.vy = II)
```

#### 189. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L16128` → after: `L16128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R16128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L16128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L16128) · [Before (L16128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L16128)

```diff
-         this.flags = LF, bE.isDebugging && (this.Vr = FF)
+         this.flags = LI, BA.isDebugging && (this.vy = II)
```

#### 190. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L16273` → after: `L16273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R16273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L16273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L16273) · [Before (L16273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L16273)

```diff
-           messageText: FF.next ? FF : FF.messageText,
+           messageText: II.next ? II : II.messageText,
```

#### 191. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L16285` → after: `L16285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R16285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L16285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L16285) · [Before (L16285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L16285)

```diff
-           next: void 0 === FF || Array.isArray(FF) ? FF : [FF]
+           next: void 0 === II || Array.isArray(II) ? II : [II]
```

#### 192. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L16357-L16358` → after: `L16357-L16358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R16357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L16357-L16358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L16357-L16358) · [Before (L16357-L16358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L16357-L16358)

```diff
-           const yF = "string" === typeof FF ? FF : FF.messageText,
-             EF = "string" === typeof LF ? LF : LF.messageText;
+           const eI = "string" === typeof II ? II : II.messageText,
+             AI = "string" === typeof LI ? LI : LI.messageText;
```

#### 193. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L16378` → after: `L16378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R16378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L16378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L16378) · [Before (L16378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L16378)

```diff
-         if (2 & FF.transformFlags) return jA(FF) || CD(FF) ? FF : tc(FF, pq)
+         if (2 & II.transformFlags) return gT(II) || JM(II) ? II : nj(II, ym)
```

#### 194. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L16639` → after: `L16639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R16639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L16639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L16639) · [Before (L16639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L16639)

```diff
-         return nC(Hm.type, ((LF, yF) => LF === FF ? yF : void 0))
+         return OH(TQ.type, ((LI, eI) => LI === II ? eI : void 0))
```

#### 195. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L16676` → after: `L16676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R16676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L16676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L16676) · [Before (L16676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L16676)

```diff
-         return FF ? `${FF}/${5===LF.jsx?"jsx-dev-runtime":"jsx-runtime"}` : void 0
+         return II ? `${II}/${5===LI.jsx?"jsx-dev-runtime":"jsx-runtime"}` : void 0
```

#### 196. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L16754` → after: `L16754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R16754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L16754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L16754) · [Before (L16754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L16754)

```diff
-           doubleAsteriskRegexFragment: `(?:/${Eg}[^/.][^/]*)*?`,
+           doubleAsteriskRegexFragment: `(?:/${fU}[^/.][^/]*)*?`,
```

#### 197. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L16759` → after: `L16759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R16759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L16759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L16759) · [Before (L16759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L16759)

```diff
-           doubleAsteriskRegexFragment: `(?:/${Eg}[^/.][^/]*)*?`,
+           doubleAsteriskRegexFragment: `(?:/${fU}[^/.][^/]*)*?`,
```

#### 198. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L16776` → after: `L16776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R16776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L16776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L16776) · [Before (L16776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L16776)

```diff
-         return `^(?:${EF.map((FF=>`(?:${FF})`)).join("|")})${"exclude"===yF?"(?:$|/)":"$"}`
+         return `^(?:${AI.map((II=>`(?:${II})`)).join("|")})${"exclude"===eI?"(?:$|/)":"$"}`
```

#### 199. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L16789` → after: `L16789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R16789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L16789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L16789) · [Before (L16789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L16789)

```diff
-         return EF && `^(?:${EF})${"exclude"===yF?"(?:$|/)":"$"}`
+         return AI && `^(?:${AI})${"exclude"===eI?"(?:$|/)":"$"}`
```

#### 200. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L16816` → after: `L16816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R16816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L16816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L16816) · [Before (L16816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L16816)

```diff
-         return "*" === FF ? LF : "?" === FF ? "[^/]" : "\\" + FF
+         return "*" === II ? LI : "?" === II ? "[^/]" : "\\" + II
```

#### 201. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L16823` → after: `L16823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R16823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L16823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L16823) · [Before (L16823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L16823)

```diff
-           includeFilePatterns: PF(Hg(yF, UF, "files"), (FF => `^${FF}$`)),
+           includeFilePatterns: nI(vU(eI, aI, "files"), (II => `^${II}$`)),
```

#### 202. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L16879` → after: `L16879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R16879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L16879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L16879) · [Before (L16879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L16879)

```diff
-             const LF = kZ(yF) ? yF : Lp(TZ(FF, yF));
+             const LI = lK(eI) ? eI : LS(bK(II, eI));
```

#### 203. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L16890` → after: `L16890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R16890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L16890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L16890) · [Before (L16890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L16890)

```diff
-         return LF < 0 ? WZ(FF) ? Up(oZ(FF)) : FF : FF.substring(0, FF.lastIndexOf(RZ, LF))
+         return LI < 0 ? NK(II) ? aS(xK(II)) : II : II.substring(0, II.lastIndexOf(wK, LI))
```

#### 204. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L16942-L16943` → after: `L16942-L16943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R16942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L16942-L16943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L16942-L16943) · [Before (L16942-L16943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L16942-L16943)

```diff
-         if (!LF || 0 === LF.length) return yF ? fg : wg;
-         const EF = yF ? fg : wg,
+         if (!LI || 0 === LI.length) return eI ? DU : sU;
+         const AI = eI ? DU : sU,
```

#### 205. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L16952` → after: `L16952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R16952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L16952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L16952) · [Before (L16952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L16952)

```diff
-         return FF && qq(FF) ? LF === fg ? tg : LF === wg ? Rg : [...LF, [".json"]] : LF
+         return II && lm(II) ? LI === DU ? OU : LI === sU ? FU : [...LI, [".json"]] : LI
```

#### 206. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L17043` → after: `L17043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R17043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L17043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L17043) · [Before (L17043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L17043)

```diff
-         return -1 === LF ? FF : -1 !== FF.indexOf("*", LF + 1) ? void 0 : {
+         return -1 === LI ? II : -1 !== II.indexOf("*", LI + 1) ? void 0 : {
```

#### 207. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L17076` → after: `L17076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R17076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L17076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L17076) · [Before (L17076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L17076)

```diff
-       function Ff(FF) {
+       function as(II) {
```

#### 208. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L17078` → after: `L17078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R17078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L17078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L17078) · [Before (L17078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L17078)

```diff
-         return void 0 !== LF ? LF : bE.fail(`File ${FF} has unknown extension.`)
+         return void 0 !== LI ? LI : BA.fail(`File ${II} has unknown extension.`)
```

#### 209. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L17102` → after: `L17102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R17102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L17102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L17102) · [Before (L17102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L17102)

```diff
-         return (null == yF ? void 0 : yF.has(LF)) ? LF : void 0 !== EF && 0 !== EF.length ? LE(EF, (FF => FF), LF) : void 0
+         return (null == eI ? void 0 : eI.has(LI)) ? LI : void 0 !== AI && 0 !== AI.length ? LA(AI, (II => II), LI) : void 0
```

#### 210. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L17121` → after: `L17121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R17121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L17121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L17121) · [Before (L17121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L17121)

```diff
-           UF < yF ? yF = UF : UF > EF && (EF = UF)
+           aI < eI ? eI = aI : aI > AI && (AI = aI)
```

#### 211. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L17230` → after: `L17230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R17230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L17230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L17230) · [Before (L17230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L17230)

```diff
-           base10Value: ef(`${LF?FF.slice(1):FF}n`)
+           base10Value: Cs(`${LI?II.slice(1):II}n`)
```

#### 212. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L17314` → after: `L17314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R17314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L17314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L17314) · [Before (L17314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L17314)

```diff
-         return FF ? (Xc(FF, TA(FF) ? yF : function(FF, LF) {
+         return II ? (Dj(II, kT(II) ? eI : function(II, LI) {
```

#### 213. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L17447` → after: `L17447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R17447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L17447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L17447) · [Before (L17447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L17447)

```diff
-       function of(FF) {
+       function gs(II) {
```

#### 214. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L17590` → after: `L17590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R17590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L17590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L17590) · [Before (L17590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L17590)

```diff
-         return `${FF.namespace.escapedText}:${cH(FF.name)}`
+         return `${II.namespace.escapedText}:${QG(II.name)}`
```

#### 215. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L17594` → after: `L17594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R17594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L17594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L17594) · [Before (L17594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L17594)

```diff
-         return `${cH(FF.namespace)}:${cH(FF.name)}`
+         return `${QG(II.namespace)}:${QG(II.name)}`
```

#### 216. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L17850-L17851` → after: `L17850-L17851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R17850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L17850-L17851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L17850-L17851) · [Before (L17850-L17851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L17850-L17851)

```diff
-           const DF = Vy(uF) ? uF : uF.escapedText;
-           FF: for (; FF;) {
+           const MI = Xe(fI) ? fI : fI.escapedText;
+           II: for (; II;) {
```

#### 217. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L17879` → after: `L17879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R17879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L17879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L17879) · [Before (L17879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L17879)

```diff
-                   !AF || !Qq(LF) || 33554432 & FF.flags || YC(FF) === YC(fF.valueDeclaration) || VF(gF, fp.Cannot_access_0_from_another_file_without_qualification_when_1_is_enabled_Use_2_instead, KH(DF), JF, `${KH(UF(FF).escapedName)}.${KH(DF)}`);
+                   !TI || !mm(LI) || 33554432 & II.flags || PH(II) === PH(sI.valueDeclaration) || XI(UI, US.Cannot_access_0_from_another_file_without_qualification_when_1_is_enabled_Use_2_instead, jG(MI), vI, `${jG(aI(II).escapedName)}.${jG(MI)}`);
```

#### 218. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L18008` → after: `L18008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R18008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L18008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L18008) · [Before (L18008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L18008)

```diff
-                 return Qw(FF) ? !GF : ZF(FF.name);
+                 return Cd(II) ? !cI : KI(II.name);
```

#### 219. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L18095` → after: `L18095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R18095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L18095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L18095) · [Before (L18095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L18095)

```diff
-         Dt = new Set([...Pt, ...Pt.map((FF => `node:${FF}`)), ...It]);
+         QW = new Set([...NW, ...NW.map((II => `node:${II}`)), ...jW]);
```

#### 220. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L18293` → after: `L18293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R18293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L18293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L18293) · [Before (L18293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L18293)

```diff
-                 return yF.arguments ? LF : FF.createParenthesizedExpression(LF)
+                 return eI.arguments ? LI : II.createParenthesizedExpression(LI)
```

#### 221. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L18299` → after: `L18299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R18299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L18299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L18299) · [Before (L18299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L18299)

```diff
-             return NA(LF) ? LF : iK(FF.createParenthesizedExpression(LF), LF)
+             return yT(LI) ? LI : Lj(II.createParenthesizedExpression(LI), LI)
```

#### 222. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L18302` → after: `L18302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R18302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L18302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L18302) · [Before (L18302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L18302)

```diff
-             return AA(LF) ? LF : iK(FF.createParenthesizedExpression(LF), LF)
+             return HT(LI) ? LI : Lj(II.createParenthesizedExpression(LI), LI)
```

#### 223. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L18364` → after: `L18364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R18364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L18364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L18364) · [Before (L18364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L18364)

```diff
-               yF = yr(LF) && LF === EF(FF.right) ? LF : 0;
+               eI = Ay(LI) && LI === AI(II.right) ? LI : 0;
```

#### 224. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L18371` → after: `L18371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R18371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L18371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L18371) · [Before (L18371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L18371)

```diff
-           return 218 === ON(yF).kind ? yF : function(FF, LF, yF, VF) {
+           return 218 === tu(eI).kind ? eI : function(II, LI, eI, XI) {
```

#### 225. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L18373` → after: `L18373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R18373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L18373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L18373) · [Before (L18373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L18373)

```diff
-             if (Sn(UF) && (ZF = FF, pF = UF.operatorToken.kind, 61 === ZF ? 56 === pF || 57 === pF : 61 === pF && (56 === ZF || 57 === ZF))) return !0;
+             if (PD(aI) && (KI = II, SI = aI.operatorToken.kind, 61 === KI ? 56 === SI || 57 === SI : 61 === SI && (56 === KI || 57 === KI))) return !0;
```

#### 226. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L18413` → after: `L18413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R18413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L18413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L18413) · [Before (L18413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L18413)

```diff
-           return SQ(ON(LF)) > jQ(227, 28) ? LF : iK(FF.createParenthesizedExpression(LF), LF)
+           return qp(tu(LI)) > Pp(227, 28) ? LI : Lj(II.createParenthesizedExpression(LI), LI)
```

#### 227. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L18601-L18603` → after: `L18601-L18603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R18601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L18601-L18603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L18601-L18603) · [Before (L18601-L18603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L18601-L18603)

```diff
-         const yF = 8 & FF ? Ay : gX,
-           EF = by((() => 1 & FF ? VX : EX(MF))),
-           VF = by((() => 2 & FF ? pX : UX(MF))),
+         const eI = 8 & II ? Te : lF,
+           AI = Be((() => 1 & II ? fF : SF(zI))),
+           XI = Be((() => 2 & II ? yF : GF(zI))),
```

#### 228. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L18690` → after: `L18690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R18690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L18690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L18690) · [Before (L18690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L18690)

```diff
-               const EF = WN(FF) ? sK(!0, LF, FF, yF, cH) : `#generated@${is(FF)}`,
+               const AI = Zu(II) ? qZ(!0, LI, II, eI, QG) : `#generated@${kY(II)}`,
```

#### 229. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L19864` → after: `L19864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R19864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L19864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L19864) · [Before (L19864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L19864)

```diff
-           return LF.text = "string" === typeof FF ? FF : bf(FF) + "n", LF.transformFlags |= 32, LF
+           return LI.text = "string" === typeof II ? II : ws(II) + "n", LI.transformFlags |= 32, LI
```

#### 230. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L19916` → after: `L19916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R19916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L19916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L19916) · [Before (L19916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L19916)

```diff
-           const VF = nF(FF ? WN(FF) ? sK(!1, yF, FF, EF, cH) : `generated@${is(FF)}` : "", 4 | LF, yF, EF);
+           const XI = DI(II ? Zu(II) ? qZ(!1, eI, II, AI, QG) : `generated@${kY(II)}` : "", 4 | LI, eI, AI);
```

#### 231. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L20010` → after: `L20010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R20010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L20010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L20010) · [Before (L20010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L20010)

```diff
-           return 32 & FF && LF.push(lF(95)), 128 & FF && LF.push(lF(138)), 2048 & FF && LF.push(lF(90)), 4096 & FF && LF.push(lF(87)), 1 & FF && LF.push(lF(125)), 2 & FF && LF.push(lF(123)), 4 & FF && LF.push(lF(124)), 64 & FF && LF.push(lF(128)), 256 & FF && LF.push(lF(126)), 16 … [truncated]
+           return 32 & II && LI.push(RI(95)), 128 & II && LI.push(RI(138)), 2048 & II && LI.push(RI(90)), 4096 & II && LI.push(RI(87)), 1 & II && LI.push(RI(125)), 2 & II && LI.push(RI(123)), 4 & II && LI.push(RI(124)), 64 & II && LI.push(RI(128)), 256 & II && LI.push(RI(126)), 16 … [truncated]
```

#### 232. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L20060` → after: `L20060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R20060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L20060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L20060) · [Before (L20060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L20060)

```diff
-           UF.modifiers = mU(FF), UF.name = hU(LF), UF.questionToken = yF && GP(yF) ? yF : void 0, UF.exclamationToken = yF && JP(yF) ? yF : void 0, UF.type = EF, UF.initializer = BU(VF);
+           aI.modifiers = Qa(II), aI.name = ia(LI), aI.questionToken = eI && hn(eI) ? eI : void 0, aI.exclamationToken = eI && Bn(eI) ? eI : void 0, aI.type = AI, aI.initializer = Ea(XI);
```

#### 233. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L20066` → after: `L20066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R20066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L20066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L20066) · [Before (L20066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L20066)

```diff
-           return FF.modifiers !== LF || FF.name !== yF || FF.questionToken !== (void 0 !== EF && GP(EF) ? EF : void 0) || FF.exclamationToken !== (void 0 !== EF && JP(EF) ? EF : void 0) || FF.type !== VF || FF.initializer !== UF ? sU(VL(LF, yF, EF, VF, UF), FF) : FF
+           return II.modifiers !== LI || II.name !== eI || II.questionToken !== (void 0 !== AI && hn(AI) ? AI : void 0) || II.exclamationToken !== (void 0 !== AI && Bn(AI) ? AI : void 0) || II.type !== XI || II.initializer !== aI ? Ya(XL(LI, eI, AI, XI, aI), II) : II
```

#### 234. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L21314` → after: `L21314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R21314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L21314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L21314) · [Before (L21314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L21314)

```diff
-           const VF = Zy(FF, zQ(LF) ? LF : qU(LF));
+           const XI = Ke(II, xp(LI) ? LI : ma(LI));
```

#### 235. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L21424` → after: `L21424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R21424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L21424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L21424) · [Before (L21424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L21424)

```diff
-             return bE.fail(`Unsupported kind: ${bE.formatSyntaxKind(FF)}`)
+             return BA.fail(`Unsupported kind: ${BA.formatSyntaxKind(II)}`)
```

#### 236. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L23368` → after: `L23368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R23368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L23368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L23368) · [Before (L23368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L23368)

```diff
-           return 11 === VF.kind ? FF.getGeneratedNameForNode(LF) : Gr(VF) ? VF : FF.createIdentifier(MJ(yF, VF) || cH(VF))
+           return 11 === XI.kind ? II.getGeneratedNameForNode(LI) : Jy(XI) ? XI : II.createIdentifier(dv(eI, XI) || QG(XI))
```

#### 237. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L23466` → after: `L23466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R23466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L23466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L23466) · [Before (L23466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L23466)

```diff
-             if (QP(LF) || !LF.body) return QP(LF) ? LF : LF.name;
+             if (Cn(LI) || !LI.body) return Cn(LI) ? LI : LI.name;
```

#### 238. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L23596` → after: `L23596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R23596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L23596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L23596) · [Before (L23596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L23596)

```diff
-             case LF:
+             case LI:
```

#### 239. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L23598` → after: `L23598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R23598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L23598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L23598) · [Before (L23598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L23598)

```diff
-             case yF:
+             case eI:
```

#### 240. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L23600` → after: `L23600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R23600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L23600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L23600) · [Before (L23600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L23600)

```diff
-             case EF:
+             case AI:
```

#### 241. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L23602` → after: `L23602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R23602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L23602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L23602) · [Before (L23602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L23602)

```diff
-             case VF:
+             case XI:
```

#### 242. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L23604-L23605` → after: `L23604-L23605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R23604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L23604-L23605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L23604-L23605) · [Before (L23604-L23605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L23604-L23605)

```diff
-             case UF:
-             case ZF:
+             case aI:
+             case KI:
```

#### 243. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L23650` → after: `L23650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R23650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L23650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L23650) · [Before (L23650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L23650)

```diff
-         if (void 0 !== LF) return 0 === LF.length ? LF : iK(FF.createNodeArray([], LF.hasTrailingComma), LF)
+         if (void 0 !== LI) return 0 === LI.length ? LI : Lj(II.createNodeArray([], LI.hasTrailingComma), LI)
```

#### 244. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L23672` → after: `L23672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R23672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L23672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L23672) · [Before (L23672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L23672)

```diff
-         return "object" === typeof FF ? sK(!1, FF.prefix, FF.node, FF.suffix, LF) : "string" === typeof FF ? FF.length > 0 && 35 === FF.charCodeAt(0) ? FF.slice(1) : FF : ""
+         return "object" === typeof II ? qZ(!1, II.prefix, II.node, II.suffix, LI) : "string" === typeof II ? II.length > 0 && 35 === II.charCodeAt(0) ? II.slice(1) : II : ""
```

#### 245. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L23676` → after: `L23676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R23676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L23676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L23676) · [Before (L23676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L23676)

```diff
-         return "string" === typeof FF ? FF : function(FF, LF) {
+         return "string" === typeof II ? II : function(II, LI) {
```

#### 246. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L23682` → after: `L23682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R23682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L23682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L23682) · [Before (L23682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L23682)

```diff
-         return LF = BK(LF, VF), EF = BK(EF, VF), `${FF?"#":""}${LF}${yF=oK(yF,VF)}${EF}`
+         return LI = rZ(LI, XI), AI = rZ(AI, XI), `${II?"#":""}${LI}${eI=RZ(eI,XI)}${AI}`
```

#### 247. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L23789` → after: `L23789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R23789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L23789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L23789) · [Before (L23789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L23789)

```diff
-         }(FF, 95) || BI(FF) && uD(FF.moduleReference) || oI(FF) || FD(FF) || LD(FF) ? FF : void 0
+         }(II, 95) || rO(II) && yM(II.moduleReference) || RO(II) || AM(II) || XM(II) ? II : void 0
```

#### 248. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L23795` → after: `L23795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R23795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L23795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L23795) · [Before (L23795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L23795)

```diff
-         }(FF) ? FF : tc(FF, uc)
+         }(II) ? II : nj(II, yj)
```

#### 249. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L24351` → after: `L24351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R24351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L24351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L24351) · [Before (L24351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L24351)

```diff
-         } = "object" === typeof yF ? yF : {
+         } = "object" === typeof eI ? eI : {
```

#### 250. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L24356` → after: `L24356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R24356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L24356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L24356) · [Before (L24356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L24356)

```diff
-           const yF = void 0 === NF ? HF : FF => (FF.impliedNodeFormat = NF, (HF || Pc)(FF));
+           const eI = void 0 === uI ? GI : II => (II.impliedNodeFormat = uI, (GI || Mj)(II));
```

#### 251. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L24526` → after: `L24526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R24526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L24526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L24526) · [Before (L24526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L24526)

```diff
-           return AL(), EF ? yF : void 0
+           return TL(), AI ? eI : void 0
```

#### 252. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L24565` → after: `L24565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R24565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L24565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L24565) · [Before (L24565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L24565)

```diff
-                 uF >= 0 && NL(bF, VF, uF, rF >= 0 ? rF : void 0), Uy((() => {
+                 fI >= 0 && uL(BI, XI, fI, yI >= 0 ? yI : void 0), ae((() => {
```

#### 253. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L24612` → after: `L24612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R24612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L24612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L24612) · [Before (L24612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L24612)

```diff
-           FF ? tF |= LF : tF &= ~LF
+           II ? WI |= LI : WI &= ~LI
```

#### 254. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L24836` → after: `L24836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R24836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L24836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L24836) · [Before (L24836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L24836)

```diff
-               if (FF.length > LF.length + 2 && yE(FF, LF)) return `${LF} ${FF.slice(LF.length)}`;
+               if (II.length > LI.length + 2 && eA(II, LI)) return `${LI} ${II.slice(LI.length)}`;
```

#### 255. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L25430` → after: `L25430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R25430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L25430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L25430) · [Before (L25430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L25430)

```diff
-             return LF ? FF : Xy(80, !0, fp.Identifier_expected)
+             return LI ? II : Fe(80, !0, US.Identifier_expected)
```

#### 256. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L25546` → after: `L25546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R25546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L25546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L25546) · [Before (L25546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L25546)

```diff
-             FF: for (;;) switch (lL()) {
+             II: for (;;) switch (RL()) {
```

#### 257. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L25894` → after: `L25894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R25894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L25894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L25894) · [Before (L25894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L25894)

```diff
-               return 142 !== lL() || ZF.hasPrecedingLineBreak() ? LF : (FF = LF, YL(), ty(XF.createTypePredicateNode(void 0, FF, tV()), FF.pos))
+               return 142 !== RL() || KI.hasPrecedingLineBreak() ? LI : (II = LI, gL(), We(FI.createTypePredicateNode(void 0, II, WX()), II.pos))
```

#### 258. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L26369` → after: `L26369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R26369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L26369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L26369) · [Before (L26369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L26369)

```diff
-             if (!(43 === lL() ? UF >= FF : UF > FF)) break;
+             if (!(43 === RL() ? aI >= II : aI > II)) break;
```

#### 259. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L26764` → after: `L26764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R26764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L26764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L26764) · [Before (L26764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L26764)

```diff
-           }() ? FF : void 0) : void 0
+           }() ? II : void 0) : void 0
```

#### 260. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L27553` → after: `L27553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R27553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L27553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L27553) · [Before (L27553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L27553)

```diff
-             QL(FF), yF = NE(8, FF ? UZ : VZ), QL(LF)
+             pL(II), eI = uA(8, II ? aK : XK), pL(LI)
```

#### 261. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L27589` → after: `L27589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R27589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L27589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L27589) · [Before (L27589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L27589)

```diff
-                 return "constructor" === FF.text ? FF : void 0
+                 return "constructor" === II.text ? II : void 0
```

#### 262. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L27950` → after: `L27950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R27950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L27950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L27950) · [Before (L27950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L27950)

```diff
-               yF = (FF ? vy : ry)(19),
+               eI = (II ? he : ye)(19),
```

#### 263. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L27992` → after: `L27992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R27992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L27992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L27992) · [Before (L27992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L27992)

```diff
-               FF: for (;;) {
+               II: for (;;) {
```

#### 264. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L28031` → after: `L28031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R28031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L28031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L28031) · [Before (L28031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L28031)

```diff
-               return ty(XF.createJSDocComment(GF.length ? fy(GF, FF, AF) : CF.length ? CF : void 0, eF), FF, UF)
+               return We(FI.createJSDocComment(cI.length ? se(cI, II, TI) : HI.length ? HI : void 0, JI), II, aI)
```

#### 265. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L28071` → after: `L28071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R28071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L28071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L28071) · [Before (L28071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L28071)

```diff
-               return LF ? yF : ""
+               return LI ? eI : ""
```

#### 266. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L28279` → after: `L28279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R28279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L28279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L28279) · [Before (L28279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L28279)

```diff
-               FF: for (;;) {
+               II: for (;;) {
```

#### 267. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L28318` → after: `L28318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R28318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L28318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L28318) · [Before (L28318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L28318)

```diff
-               return VF.length ? (rF.length && VF.push(ty(XF.createJSDocText(rF), UF ?? yF)), fy(VF, yF, ZF.getTokenEnd())) : rF.length ? rF : void 0
+               return XI.length ? (yI.length && XI.push(We(FI.createJSDocText(yI), aI ?? eI)), se(XI, eI, KI.getTokenEnd())) : yI.length ? yI : void 0
```

#### 268. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L28761` → after: `L28761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R28761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L28761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L28761) · [Before (L28761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L28761)

```diff
-             ZF = FF.end >= yF ? FF.end + VF : Math.min(FF.end, EF);
+             KI = II.end >= eI ? II.end + XI : Math.min(II.end, AI);
```

#### 269. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L28922` → after: `L28922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R28922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L28922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L28922) · [Before (L28922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L28922)

```diff
-         const LF = new RegExp(`(\\s${FF}\\s*=\\s*)(?:(?:'([^']*)')|(?:"([^"]*)"))`, "im");
+         const LI = new RegExp(`(\\s${II}\\s*=\\s*)(?:(?:'([^']*)')|(?:"([^"]*)"))`, "im");
```

#### 270. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L30430-L30431` → after: `L30430-L30431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R30430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L30430-L30431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L30430-L30431) · [Before (L30430-L30431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L30430-L30431)

```diff
-           EF = (FF.deprecatedKeys ? yF.filter((LF => !FF.deprecatedKeys.has(LF))) : yF).map((FF => `'${FF}'`)).join(", ");
-         return LF(fp.Argument_for_0_option_must_be_Colon_1, `--${FF.name}`, EF)
+           AI = (II.deprecatedKeys ? eI.filter((LI => !II.deprecatedKeys.has(LI))) : eI).map((II => `'${II}'`)).join(", ");
+         return LI(US.Argument_for_0_option_must_be_Colon_1, `--${II.name}`, AI)
```

#### 271. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L30452` → after: `L30452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R30452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L30452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L30452) · [Before (L30452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L30452)

```diff
-             return bE.fail(`List of ${FF.element.type} is not yet supported.`);
+             return BA.fail(`List of ${II.element.type} is not yet supported.`);
```

#### 272. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L30784` → after: `L30784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R30784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L30784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L30784) · [Before (L30784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L30784)

```diff
-         return "listOrElement" === FF.type ? `${ah(FF.element)} or Array` : "list" === FF.type ? "Array" : Vy(FF.type) ? FF.type : "string"
+         return "listOrElement" === II.type ? `${si(II.element)} or Array` : "list" === II.type ? "Array" : Xe(II.type) ? II.type : "string"
```

#### 273. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L30835` → after: `L30835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R30835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L30835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L30835) · [Before (L30835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L30835)

```diff
-             files: rF(pF) ? pF : void 0,
+             files: yI(SI) ? SI : void 0,
```

#### 274. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L30918` → after: `L30918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R30918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L30918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L30918) · [Before (L30918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L30918)

```diff
-         if (EF.push("{"), EF.push(`${yF}// ${zR(fp.Visit_https_Colon_Slash_Slashaka_ms_Slashtsconfig_to_read_more_about_this_file)}`), EF.push(`${yF}"compilerOptions": {`), ZF(fp.File_Layout), pF("rootDir", "./src", "optional"), pF("outDir", "./dist", "optional"), UF(), ZF(fp.Env … [truncated]
+         if (AI.push("{"), AI.push(`${eI}// ${rw(US.Visit_https_Colon_Slash_Slashaka_ms_Slashtsconfig_to_read_more_about_this_file)}`), AI.push(`${eI}"compilerOptions": {`), KI(US.File_Layout), SI("rootDir", "./src", "optional"), SI("outDir", "./dist", "optional"), aI(), KI(US.Env … [truncated]
```

#### 275. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L30926` → after: `L30926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R30926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L30926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L30926) · [Before (L30926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L30926)

```diff
-           EF.push(`${yF}${yF}// ${zR(FF)}`)
+           AI.push(`${eI}${eI}// ${rw(II)}`)
```

#### 276. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L30935` → after: `L30935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R30935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L30935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L30935) · [Before (L30935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L30935)

```diff
-           HF ? EF.push(`${yF}${yF}// "${LF}": ${uF(LF,NF)},`) : EF.push(`${yF}${yF}"${LF}": ${uF(LF,NF)},`)
+           GI ? AI.push(`${eI}${eI}// "${LI}": ${fI(LI,uI)},`) : AI.push(`${eI}${eI}"${LI}": ${fI(LI,uI)},`)
```

#### 277. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L30940` → after: `L30940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R30940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L30940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L30940) · [Before (L30940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L30940)

```diff
-           yF || bE.fail(`No option named ${FF}?`);
+           eI || BA.fail(`No option named ${II}?`);
```

#### 278. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L30944` → after: `L30944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R30944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L30944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L30944) · [Before (L30944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L30944)

```diff
-             return `[${LF.map((LF=>HF(LF,FF))).join(", ")}]`
+             return `[${LI.map((LI=>GI(LI,II))).join(", ")}]`
```

#### 279. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L30950` → after: `L30950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R30950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L30950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L30950) · [Before (L30950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L30950)

```diff
-           return LF && (FF = kh(FF, LF) ?? bE.fail(`No matching value of ${FF}`)), JSON.stringify(FF)
+           return LI && (II = Mi(II, LI) ?? BA.fail(`No matching value of ${II}`)), JSON.stringify(II)
```

#### 280. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L30952` → after: `L30952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R30952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L30952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L30952) · [Before (L30952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L30952)

```diff
-         return EF.push(`${yF}}`), EF.push("}"), EF.push(""), EF.join(LF)
+         return AI.push(`${eI}}`), AI.push("}"), AI.push(""), AI.join(LI)
```

#### 281. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L31090` → after: `L31090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R31090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L31090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L31090) · [Before (L31090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L31090)

```diff
-           return yy(FF) ? FF : void 0
+           return ee(II) ? II : void 0
```

#### 282. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L31289` → after: `L31289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R31289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L31289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L31289) · [Before (L31289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L31289)

```diff
-                 JF === eh ? FF = UF : JF === bh ? FF = pF ?? (pF = {}) : JF === vh ? FF = ZF ?? (ZF = Hz(EF)) : bE.fail("Unknown option"), FF[GF.name] = AF
+                 vI === zi ? II = aI : vI === di ? II = SI ?? (SI = {}) : vI === Ci ? II = KI ?? (KI = HV(AI)) : BA.fail("Unknown option"), II[cI.name] = TI
```

#### 283. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L31305` → after: `L31305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R31305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L31305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L31305) · [Before (L31305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L31305)

```diff
-             const pF = yF.useCaseSensitiveFileNames ? LF : Gy(LF);
+             const SI = eI.useCaseSensitiveFileNames ? LI : ce(LI);
```

#### 284. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L31323` → after: `L31323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R31323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L31323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L31323) · [Before (L31323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L31323)

```diff
-               NF.raw[ZF] || LF[ZF] && (FF[ZF] = PF(LF[ZF], (FF => Oh(FF) || kZ(FF) ? FF : TZ(UF || (UF = Mp(oZ(VF), EF, iy(yF.useCaseSensitiveFileNames))), FF))))
+               uI.raw[KI] || LI[KI] && (II[KI] = nI(LI[KI], (II => bi(II) || lK(II) ? II : bK(aI || (aI = pS(xK(XI), AI, ke(eI.useCaseSensitiveFileNames))), II))))
```

#### 285. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L31351` → after: `L31351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R31351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L31351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L31351) · [Before (L31351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L31351)

```diff
-           return LF.fileExists(ZF) || sy(ZF, ".json") || (ZF = `${ZF}.json`, LF.fileExists(ZF)) ? ZF : void EF.push(Az(UF, VF, fp.File_0_not_found, FF))
+           return LI.fileExists(KI) || Ye(KI, ".json") || (KI = `${KI}.json`, LI.fileExists(KI)) ? KI : void AI.push(JV(aI, XI, US.File_0_not_found, II))
```

#### 286. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L31426-L31427` → after: `L31426-L31427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R31426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L31426-L31427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L31426-L31427) · [Before (L31426-L31427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L31426-L31427)

```diff
-             return hh(uF) ? uF : function(FF, LF, yF) {
-               FF.isFilePath && "" === (yF = Oh(yF = YZ(yF)) ? yF : Fp(yF, LF)) && (yF = ".");
+             return Yi(fI) ? fI : function(II, LI, eI) {
+               II.isFilePath && "" === (eI = bi(eI = gK(eI)) ? eI : IS(eI, LI)) && (eI = ".");
```

#### 287. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L31484` → after: `L31484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R31484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L31484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L31484) · [Before (L31484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L31484)

```diff
-                 const FF = PF(Hg(rF.filter((FF => sy(FF, ".json"))), LF, "files"), (FF => `^${FF}$`));
+                 const II = nI(vU(yI.filter((II => Ye(II, ".json"))), LI, "files"), (II => `^${II}$`));
```

#### 288. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L31570` → after: `L31570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R31570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L31570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L31570) · [Before (L31570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L31570)

```diff
-               (void 0 === ZF || ZF < EF) && (pF[void 0 !== VF ? VF : yF] = EF, void 0 === VF && uF.set(LF, yF), 1 === EF && FF.push(LF))
+               (void 0 === KI || KI < AI) && (SI[void 0 !== XI ? XI : eI] = AI, void 0 === XI && fI.set(LI, eI), 1 === AI && II.push(LI))
```

#### 289. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L31584` → after: `L31584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R31584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L31584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L31584) · [Before (L31584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L31584)

```diff
-         return LF ? FF : Gy(FF)
+         return LI ? II : ce(II)
```

#### 290. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L31610` → after: `L31610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R31610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L31610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L31610) · [Before (L31610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L31610)

```diff
-         const UF = AF(EF, (LF => cZ(FF, LF) ? LF : void 0));
+         const aI = TI(AI, (LI => jK(II, LI) ? LI : void 0));
```

#### 291. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L31624` → after: `L31624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R31624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L31624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L31624) · [Before (L31624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L31624)

```diff
-         const VF = AF(yF, (LF => cZ(FF, LF) ? LF : void 0));
+         const XI = TI(eI, (LI => jK(II, LI) ? LI : void 0));
```

#### 292. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L31650` → after: `L31650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R31650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L31650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L31650) · [Before (L31650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L31650)

```diff
-             return "number" === typeof FF ? FF : "";
+             return "number" === typeof II ? II : "";
```

#### 293. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L31652` → after: `L31652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R31652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L31652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L31652) · [Before (L31652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L31652)

```diff
-             return "boolean" === typeof FF ? FF : "";
+             return "boolean" === typeof II ? II : "";
```

#### 294. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L31755` → after: `L31755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R31755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L31755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L31755) · [Before (L31755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L31755)

```diff
-         return FF.length ? FF : void 0
+         return II.length ? II : void 0
```

#### 295. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L31759` → after: `L31759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R31759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L31759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L31759) · [Before (L31759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L31759)

```diff
-         return (null == LF ? void 0 : LF.length) ? (null == FF ? void 0 : FF.length) ? (FF.push(...LF), FF) : LF : FF
+         return (null == LI ? void 0 : LI.length) ? (null == II ? void 0 : II.length) ? (II.push(...LI), II) : LI : II
```

#### 296. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L31796` → after: `L31796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R31796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L31796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L31796) · [Before (L31796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L31796)

```diff
-         LF.traceEnabled && Wz(LF.host, fp.Expected_type_of_0_field_in_package_json_to_be_1_got_2, `typesVersions['${VF}']`, "object", typeof UF)
+         LI.traceEnabled && iV(LI.host, US.Expected_type_of_0_field_in_package_json_to_be_1_got_2, `typesVersions['${XI}']`, "object", typeof aI)
```

#### 297. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L31832` → after: `L31832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R31832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L31832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L31832) · [Before (L31832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L31832)

```diff
-           resolvedFileName: VF ? FF : EF,
+           resolvedFileName: XI ? II : AI,
```

#### 298. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L31999` → after: `L31999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R31999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L31999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L31999) · [Before (L31999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L31999)

```diff
-         if (yy(FF)) return `[${null==(LF=FF.map((FF=>NB(FF))))?void 0:LF.join(",")}]`;
+         if (ee(II)) return `[${null==(LI=II.map((II=>vE(II))))?void 0:LI.join(",")}]`;
```

#### 299. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L32001` → after: `L32001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R32001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L32001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L32001) · [Before (L32001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L32001)

```diff
-         for (const EF in FF) nL(FF, EF) && (yF += `${EF}: ${NB(FF[EF])}`);
+         for (const AI in II) DL(II, AI) && (eI += `${AI}: ${vE(II[AI])}`);
```

#### 300. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L32006` → after: `L32006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R32006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L32006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L32006) · [Before (L32006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L32006)

```diff
-         return LF.map((LF => NB(Sq(FF, LF)))).join("|") + `|${FF.pathsBasePath}`
+         return LI.map((LI => vE(Pm(II, LI)))).join("|") + `|${II.pathsBasePath}`
```

#### 301. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L32037` → after: `L32037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R32037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L32037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L32037) · [Before (L32037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L32037)

```diff
-               LF === uF ? pF = VF : EF.has(LF) || EF.set(LF, VF)
+               LI === fI ? SI = XI : AI.has(LI) || AI.set(LI, XI)
```

#### 302. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L32057` → after: `L32057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R32057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L32057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L32057) · [Before (L32057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L32057)

```diff
-         return void 0 === LF ? FF : `${LF}|${FF}`
+         return void 0 === LI ? II : `${LI}|${II}`
```

#### 303. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L32252` → after: `L32252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R32252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L32252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L32252) · [Before (L32252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L32252)

```diff
-               return bE.fail(`Unexpected moduleResolution: ${NF}`)
+               return BA.fail(`Unexpected moduleResolution: ${uI}`)
```

#### 304. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L32320` → after: `L32320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R32320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L32320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L32320) · [Before (L32320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L32320)

```diff
-         if (!EF) throw new Error(`Could not resolve JS module '${FF}' starting at '${LF}'. Looked in: ${null==VF?void 0:VF.join(", ")}`);
+         if (!AI) throw new Error(`Could not resolve JS module '${II}' starting at '${LI}'. Looked in: ${null==XI?void 0:XI.join(", ")}`);
```

#### 305. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L32375` → after: `L32375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R32375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L32375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L32375) · [Before (L32375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L32375)

```diff
-         if (bF && Kq(wF) && Wz(VF, fp.Resolving_in_0_mode_with_conditions_1, 32 & FF ? "ESM" : "CJS", RF.conditions.map((FF => `'${FF}'`)).join(", ")), 2 === wF) {
+         if (BI && Em(dI) && iV(XI, US.Resolving_in_0_mode_with_conditions_1, 32 & II ? "ESM" : "CJS", wI.conditions.map((II => `'${II}'`)).join(", ")), 2 === dI) {
```

#### 306. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L32455` → after: `L32455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R32455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L32455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L32455) · [Before (L32455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L32455)

```diff
-                   JF = rF(CF) ? `.${RZ}${CF.join(RZ)}` : ".";
+                   vI = yI(HI) ? `.${wK}${HI.join(wK)}` : ".";
```

#### 307. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L32531` → after: `L32531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R32531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L32531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L32531) · [Before (L32531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L32531)

```diff
-         return -1 === EF ? yF ? FF.length : LF : EF
+         return -1 === AI ? eI ? II.length : LI : AI
```

#### 308. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L32600` → after: `L32600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R32600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L32600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L32600) · [Before (L32600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L32600)

```diff
-             return 4 & LF && !sc(FF + yF) && UF(`.d${yF}.ts`) || void 0
+             return 4 & LI && !qj(II + eI) && aI(`.d${eI}.ts`) || void 0
```

#### 309. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L32739` → after: `L32739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R32739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L32739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L32739) · [Before (L32739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L32739)

```diff
-                 UF += `+${ZF}@${yF}`, LF.traceEnabled && Wz(LF.host, fp.Found_peerDependency_0_with_1_version, ZF, yF)
+                 aI += `+${KI}@${eI}`, LI.traceEnabled && iV(LI.host, US.Found_peerDependency_0_with_1_version, KI, eI)
```

#### 310. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L32753` → after: `L32753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R32753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L32753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L32753) · [Before (L32753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L32753)

```diff
-         if (void 0 !== AF) return uB(AF) ? (NF && Wz(HF, fp.File_0_exists_according_to_earlier_cached_lookups, rF), null == (UF = yF.affectingLocations) || UF.push(rF), AF.packageDirectory === FF ? AF : {
+         if (void 0 !== TI) return TE(TI) ? (uI && iV(GI, US.File_0_exists_according_to_earlier_cached_lookups, yI), null == (aI = eI.affectingLocations) || aI.push(yI), TI.packageDirectory === II ? TI : {
```

#### 311. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L32988` → after: `L32988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R32988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L32988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L32988) · [Before (L32988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L32988)

```diff
-             return void 0 === FF ? FF : Fp(FF, null == (EF = (yF = LF.host).getCurrentDirectory) ? void 0 : EF.call(yF))
+             return void 0 === II ? II : IS(II, null == (AI = (eI = LI.host).getCurrentDirectory) ? void 0 : AI.call(eI))
```

#### 312. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L33034` → after: `L33034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R33034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L33034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L33034) · [Before (L33034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L33034)

```diff
-           return void 0 !== LF ? LF : FF !== VF && void 0
+           return void 0 !== LI ? LI : II !== XI && void 0
```

#### 313. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L33087` → after: `L33087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R33087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L33087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L33087) · [Before (L33087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L33087)

```diff
-             HF = Vy(uF) ? uF : dy(uF);
+             GI = Xe(fI) ? fI : oe(fI);
```

#### 314. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L33116` → after: `L33116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R33116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L33116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L33116) · [Before (L33116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L33116)

```diff
-         return `@types/${ao(FF)}`
+         return `@types/${sx(II)}`
```

#### 315. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L33311` → after: `L33311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R33311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L33311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L33311) · [Before (L33311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L33311)

```diff
-               })), yF
+               })), eI
```

#### 316. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L33445` → after: `L33445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R33445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L33445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L33445) · [Before (L33445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L33445)

```diff
-                       VF = nG(FF) ? FF : void 0;
+                       XI = Oc(II) ? II : void 0;
```

#### 317. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L33454` → after: `L33454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R33454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L33454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L33454) · [Before (L33454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L33454)

```diff
-                       VF = So(FF, yF.parent.expression) ? FF : tn(yF.parent.expression) ? yF.parent.expression.name : yF.parent.expression;
+                       XI = gx(II, eI.parent.expression) ? II : MD(eI.parent.expression) ? eI.parent.expression.name : eI.parent.expression;
```

#### 318. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L33501` → after: `L33501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R33501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L33501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L33501) · [Before (L33501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L33501)

```diff
-               return SJ(FF) ? "__global" : `"${yF}"`
+               return Rv(II) ? "__global" : `"${eI}"`
```

#### 319. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L33539` → after: `L33539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R33539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L33539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L33539) · [Before (L33539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L33539)

```diff
-               bE.assert(318 === FF.parent.kind, "Impossible parameter parent kind", (() => `parent is: ${bE.formatSyntaxKind(FF.parent.kind)}, expected JSDocFunctionType`));
+               BA.assert(318 === II.parent.kind, "Impossible parameter parent kind", (() => `parent is: ${BA.formatSyntaxKind(II.parent.kind)}, expected JSDocFunctionType`));
```

#### 320. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L33566` → after: `L33566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R33566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L33566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L33566) · [Before (L33566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L33566)

```diff
-               WI(EF) && EJ(EF.type) && bw(EF, 32) && 2887656 & NF.flags && ZF.push(cF(EF, fp.Did_you_mean_0, `export type { ${KH(EF.name.escapedText)} }`));
+               QO(AI) && Xv(AI.type) && zd(AI, 32) && 2887656 & uI.flags && KI.push(jI(AI, US.Did_you_mean_0, `export type { ${jG(AI.name.escapedText)} }`));
```

#### 321. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L33727` → after: `L33727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R33727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L33727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L33727) · [Before (L33727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L33727)

```diff
-                   LF.antecedent = xF(xF(EF.antecedent, UF.antecedent), VF.antecedent), CF = LF, SL(FF.finallyBlock), 1 & CF.flags ? CF = DF : (eF && VF.antecedent && uL(eF, UL(LF, VF.antecedent, CF)), MF && UF.antecedent && uL(MF, UL(LF, UF.antecedent, CF)), CF = EF.antecedent ?  … [truncated]
+                   LI.antecedent = PI(PI(AI.antecedent, aI.antecedent), XI.antecedent), HI = LI, rL(II.finallyBlock), 1 & HI.flags ? HI = MI : (JI && XI.antecedent && fL(JI, aL(LI, XI.antecedent, HI)), zI && aI.antecedent && fL(zI, aL(LI, aI.antecedent, HI)), HI = AI.antecedent ?  … [truncated]
```

#### 322. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L34009` → after: `L34009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R34009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L34009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L34009) · [Before (L34009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L34009)

```diff
-           return 1 & LF.flags ? LF : yF ? !(112 === yF.kind && 64 & FF || 97 === yF.kind && 32 & FF) || oN(yF) || SN(yF.parent) ? iF(yF) ? (ZL(LF), ho(FF, yF, LF)) : LF : DF : 32 & FF ? LF : DF
+           return 1 & LI.flags ? LI : eI ? !(112 === eI.kind && 64 & II || 97 === eI.kind && 32 & II) || Yu(eI) || Ru(eI.parent) ? kI(eI) ? (KL(LI), Yx(II, eI, LI)) : LI : MI : 32 & II ? LI : MI
```

#### 323. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L34032` → after: `L34032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R34032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L34032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L34032) · [Before (L34032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L34032)

```diff
-           return LF ? 1 === LF.length ? LF[0] : FF : DF
+           return LI ? 1 === LI.length ? LI[0] : II : MI
```

#### 324. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L34086` → after: `L34086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R34086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L34086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L34086) · [Before (L34086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L34086)

```diff
-           const EF = 253 === FF.kind ? LF : yF;
+           const AI = 253 === II.kind ? LI : eI;
```

#### 325. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L34207` → after: `L34207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R34207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L34207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L34207) · [Before (L34207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L34207)

```diff
-             const LF = kD(FF) ? FF : Zy(FF.body, mI);
+             const LI = OM(II) ? II : Ke(II.body, EO);
```

#### 326. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L34700` → after: `L34700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R34700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L34700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L34700) · [Before (L34700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L34700)

```diff
-           KL(FF, 512, `"${sg(FF.fileName)}"`)
+           ZL(II, 512, `"${gU(II.fileName)}"`)
```

#### 327. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L34794` → after: `L34794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R34794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L34794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L34794) · [Before (L34794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L34794)

```diff
-                 return !!Xb(!Sn(yF) || 57 !== yF.operatorToken.kind && 61 !== yF.operatorToken.kind ? yF : yF.right, FF)
+                 return !!lB(!PD(eI) || 57 !== eI.operatorToken.kind && 61 !== eI.operatorToken.kind ? eI : eI.right, II)
```

#### 328. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L34844` → after: `L34844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R34844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L34844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L34844) · [Before (L34844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L34844)

```diff
-             const LF = 261 === FF.kind ? FF : FF.parent.parent;
+             const LI = 261 === II.kind ? II : II.parent.parent;
```

#### 329. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L34939` → after: `L34939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R34939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L34939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L34939) · [Before (L34939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L34939)

```diff
-         return ZF ? ZF.exportSymbol ?? ZF : kD(FF) && FF.jsGlobalAugmentations && FF.jsGlobalAugmentations.has(LF) ? FF.jsGlobalAugmentations.get(LF) : IA(FF) ? null == (UF = null == (VF = FF.symbol) ? void 0 : VF.exports) ? void 0 : UF.get(LF) : void 0
+         return KI ? KI.exportSymbol ?? KI : OM(II) && II.jsGlobalAugmentations && II.jsGlobalAugmentations.has(LI) ? II.jsGlobalAugmentations.get(LI) : MT(II) ? null == (aI = null == (XI = II.symbol) ? void 0 : XI.exports) ? void 0 : aI.get(LI) : void 0
```

#### 330. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L35096` → after: `L35096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R35096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L35096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L35096) · [Before (L35096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L35096)

```diff
-           return mg(ZF, FF ?? ns(EF, LF, yF), yF, Hb(EF) ? EF : void 0)
+           return YU(KI, II ?? OY(AI, LI, eI), eI, uB(AI) ? AI : void 0)
```

#### 331. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L35175` → after: `L35175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R35175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L35175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L35175) · [Before (L35175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L35175)

```diff
-           moduleSpecifiers: pF && Ns(NF, UF.autoImportSpecifierExcludeRegexes) ? HF : [NF],
+           moduleSpecifiers: SI && TY(uI, aI.autoImportSpecifierExcludeRegexes) ? GI : [uI],
```

#### 332. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L35309` → after: `L35309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R35309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L35309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L35309) · [Before (L35309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L35309)

```diff
-               return as(yF, EF, FF, HF, LF, JF[LF], GF, VF, !0, UF)
+               return wY(eI, AI, II, GI, LI, vI[LI], cI, XI, !0, aI)
```

#### 333. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L35332` → after: `L35332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R35332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L35332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L35332) · [Before (L35332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L35332)

```diff
-           }(es(EF, oZ(UF)), es(EF, JF), !RM(EF)) ? vF : RF
+           }(BY(AI, xK(aI)), BY(AI, vI), !Uz(AI)) ? hI : wI
```

#### 334. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L35334` → after: `L35334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R35334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L35334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L35334) · [Before (L35334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L35334)

```diff
-         return Ps(RF) || Cs(vF) < Cs(RF) ? vF : RF
+         return DY(wI) || cY(hI) < cY(wI) ? hI : wI
```

#### 335. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L35348` → after: `L35348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R35348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L35348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L35348) · [Before (L35348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L35348)

```diff
-         return FF.getNearestAncestorDirectoryWithPackageJson ? FF.getNearestAncestorDirectoryWithPackageJson(LF) : Go(FF, LF, (LF => FF.fileExists(TZ(LF, "package.json")) ? LF : void 0))
+         return II.getNearestAncestorDirectoryWithPackageJson ? II.getNearestAncestorDirectoryWithPackageJson(LI) : px(II, LI, (LI => II.fileExists(bK(LI, "package.json")) ? LI : void 0))
```

#### 336. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L35505` → after: `L35505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R35505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L35505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L35505) · [Before (L35505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L35505)

```diff
-       function as(FF, LF, yF, EF, VF, UF, ZF, pF, uF, HF) {
+       function wY(II, LI, eI, AI, XI, aI, KI, SI, fI, GI) {
```

#### 337. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L35590` → after: `L35590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R35590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L35590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L35590) · [Before (L35590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L35590)

```diff
-           if (Array.isArray(UF)) return AF(UF, (UF => as(FF, LF, yF, EF, VF, UF, ZF, pF, uF, HF)));
+           if (Array.isArray(aI)) return TI(aI, (aI => wY(II, LI, eI, AI, XI, aI, KI, SI, fI, GI)));
```

#### 338. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L35595` → after: `L35595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R35595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L35595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L35595) · [Before (L35595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L35595)

```diff
-                   AF = as(FF, LF, yF, EF, VF, rF, ZF, pF, uF, HF);
+                   TI = wY(II, LI, eI, AI, XI, yI, KI, SI, fI, GI);
```

#### 339. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L35663-L35664` → after: `L35663-L35664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R35663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L35663-L35664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L35663-L35664) · [Before (L35663-L35664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L35663-L35664)

```diff
-                     return as(FF, LF, yF, EF, uF, UF[pF], ZF, HF, !1, !1)
-                   })) : as(FF, LF, yF, EF, VF, UF, ZF, 0, !1, !1)
+                     return wY(II, LI, eI, AI, fI, aI[SI], KI, GI, !1, !1)
+                   })) : wY(II, LI, eI, AI, XI, aI, KI, 0, !1, !1)
```

#### 340. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L35741` → after: `L35741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R35741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L35741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L35741) · [Before (L35741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L35741)

```diff
-             }(EF, ZF) ? VF : ZF;
+             }(AI, KI) ? XI : KI;
```

#### 341. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L35749` → after: `L35749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R35749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L35749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L35749) · [Before (L35749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L35749)

```diff
-               return -1 !== EF && EF < UF ? VF : VF + ts(FF, yF)
+               return -1 !== AI && AI < aI ? XI : XI + FY(II, eI)
```

#### 342. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L35766` → after: `L35766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R35766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L35766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L35766) · [Before (L35766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L35766)

```diff
-         return Xs(FF, LF) ?? bE.fail(`Extension ${Ff(FF)} is unsupported:: FileName:: ${FF}`)
+         return lY(II, LI) ?? BA.fail(`Extension ${as(II)} is unsupported:: FileName:: ${II}`)
```

#### 343. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L36221` → after: `L36221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R36221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L36221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L36221) · [Before (L36221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L36221)

```diff
-                   void 0 === UF && (UF = 98304 & yF.flags && 179 === LF.kind ? Mg(HA(yF), VF.mapper) : !yF || 133120 & yF.flags ? Wy : Mg(CX(rA(yF)), VF.mapper));
+                   void 0 === aI && (aI = 98304 & eI.flags && 179 === LI.kind ? UU(uT(eI), XI.mapper) : !eI || 133120 & eI.flags ? Ne : UU(BF(TT(eI)), XI.mapper));
```

#### 344. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L36392` → after: `L36392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R36392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L36392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L36392) · [Before (L36392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L36392)

```diff
-               const NF = UF || (1 & yF ? QC : vC),
+               const uI = aI || (1 & eI ? zH : pH),
```

#### 345. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L36563` → after: `L36563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R36563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L36563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L36563) · [Before (L36563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L36563)

```diff
-                           const LF = 512 & UF.flags ? rE : xA(UF);
+                           const LI = 512 & aI.flags ? yA : bT(aI);
```

#### 346. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L36737` → after: `L36737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R36737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L36737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L36737) · [Before (L36737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L36737)

```diff
-                     rF = `${wa(FF)}|${UF.flags}|${UF.internalFlags}`;
+                     yI = `${mC(II)}|${aI.flags}|${aI.internalFlags}`;
```

#### 347. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L36791` → after: `L36791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R36791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L36791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L36791) · [Before (L36791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L36791)

```diff
-                       const yF = NH(FF.symbol, FF.members, FF.callSignatures, jF(LF) ? LF : HF, FF.indexInfos);
+                       const eI = yG(II.symbol, II.members, II.callSignatures, tI(LI) ? LI : GI, II.indexInfos);
```

#### 348. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L36812` → after: `L36812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R36812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L36812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L36812) · [Before (L36812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L36812)

```diff
-                     return FF.target === ZV ? EF : RX.createTypeOperatorNode(148, EF)
+                     return II.target === KX ? AI : WF.createTypeOperatorNode(148, AI)
```

#### 349. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L36932-L36933` → after: `L36932-L36933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R36932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L36932-L36933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L36932-L36933) · [Before (L36932-L36933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L36932-L36933)

```diff
-                           LF.push(jX(FF, 3, `... ${yF.length-EF} more elided ...`))
-                         } else LF.push(RX.createPropertySignature(void 0, `... ${yF.length-EF} more ...`, void 0, void 0));
+                           LI.push(kF(II, 3, `... ${eI.length-AI} more elided ...`))
+                         } else LI.push(WF.createPropertySignature(void 0, `... ${eI.length-AI} more ...`, void 0, void 0));
```

#### 350. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L36938` → after: `L36938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R36938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L36938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L36938) · [Before (L36938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L36938)

```diff
-                     } return UF.typeStack.pop(), LF.length ? LF : void 0
+                     } return aI.typeStack.pop(), LI.length ? LI : void 0
```

#### 351. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L36963` → after: `L36963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R36963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L36963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L36963) · [Before (L36963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L36963)

```diff
-                 UF = RF(FF, LF) ? Py : AA(FF),
+                 aI = wI(II, LI) ? ne : HT(II),
```

#### 352. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L37056` → after: `L37056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R37056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L37056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L37056) · [Before (L37056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L37056)

```diff
-                   if (FF.length > 2) return [vF(FF[0], LF), 1 & LF.flags ? SX(RX.createKeywordTypeNode(133), 3, `... ${FF.length-2} more elided ...`) : RX.createTypeReferenceNode(`... ${FF.length-2} more ...`, void 0), vF(FF[FF.length - 1], LF)]
+                   if (II.length > 2) return [hI(II[0], LI), 1 & LI.flags ? gF(WF.createKeywordTypeNode(133), 3, `... ${II.length-2} more elided ...`) : WF.createTypeReferenceNode(`... ${II.length-2} more ...`, void 0), hI(II[II.length - 1], LI)]
```

#### 353. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L37063` → after: `L37063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R37063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L37063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L37063) · [Before (L37063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L37063)

```diff
-                     LF.out.truncated = !0, VF.push(1 & LF.flags ? SX(RX.createKeywordTypeNode(133), 3, `... ${FF.length-UF} more elided ...`) : RX.createTypeReferenceNode(`... ${FF.length-UF} more ...`, void 0));
+                     LI.out.truncated = !0, XI.push(1 & LI.flags ? gF(WF.createKeywordTypeNode(133), 3, `... ${II.length-aI} more elided ...`) : WF.createTypeReferenceNode(`... ${II.length-aI} more ...`, void 0));
```

#### 354. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L37274` → after: `L37274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R37274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L37274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L37274) · [Before (L37274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L37274)

```diff
-                 if (!pF || JH(pF[0], LF.enclosingDeclaration, 1 === pF.length ? VF : AH(VF))) {
+                 if (!SI || cG(SI[0], LI.enclosingDeclaration, 1 === SI.length ? XI : HG(XI))) {
```

#### 355. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L37394` → after: `L37394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R37394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L37394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L37394) · [Before (L37394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L37394)

```diff
-                     HF = EL(VF[0], LF, yF), HF.includes("/node_modules/") ? HF = FF : NF = RX.createImportAttributes(RX.createNodeArray([RX.createImportAttribute(RX.createStringLiteral("resolution-mode"), RX.createStringLiteral(99 === yF ? "import" : "require"))]))
+                     GI = AL(XI[0], LI, eI), GI.includes("/node_modules/") ? GI = II : uI = WF.createImportAttributes(WF.createNodeArray([WF.createImportAttribute(WF.createStringLiteral("resolution-mode"), WF.createStringLiteral(99 === eI ? "import" : "require"))]))
```

#### 356. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L37401` → after: `L37401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R37401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L37401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L37401) · [Before (L37401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L37401)

```diff
-                     uk(QP(FF) ? FF : FF.right, void 0)
+                     Tl(Cn(II) ? II : II.right, void 0)
```

#### 357. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L37414` → after: `L37414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R37414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L37414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L37414) · [Before (L37414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L37414)

```diff
-                 const FF = QP(ZF) ? ZF : ZF.right,
+                 const II = Cn(KI) ? KI : KI.right,
```

#### 358. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L37420` → after: `L37420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R37420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L37420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L37420) · [Before (L37420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L37420)

```diff
-                 const UF = yF === FF.length - 1 ? EF : LL(FF, yF, LF),
+                 const aI = eI === II.length - 1 ? AI : LL(II, eI, LI),
```

#### 359. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L37470` → after: `L37470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R37470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L37470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L37470) · [Before (L37470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L37470)

```diff
-                   (null == (ZF = LF.typeParameterNamesByText) ? void 0 : ZF.has(VF)) || ZL(VF, LF, FF);) EF++, VF = `${yF}_${EF}`;
+                   (null == (KI = LI.typeParameterNamesByText) ? void 0 : KI.has(XI)) || KL(XI, LI, II);) AI++, XI = `${eI}_${AI}`;
```

#### 360. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L37808` → after: `L37808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R37808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L37808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L37808) · [Before (L37808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L37808)

```diff
-                     LF.out.truncated = !0, GF.push(FL(`... (${FF.size-VF} more ...)`)), KF(UF[UF.length - 1], !1, !!EF);
+                     LI.out.truncated = !0, cI.push(IL(`... (${II.size-XI} more ...)`)), ZI(aI[aI.length - 1], !1, !!AI);
```

#### 361. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L37879` → after: `L37879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R37879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L37879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L37879) · [Before (L37879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L37879)

```diff
-                         LF.approximateLength += 7 + pF.length, oF(HF, pF !== UF ? -33 & XF : XF), pF === UF || VF || (LF.approximateLength += 16 + pF.length + UF.length, oF(RX.createExportDeclaration(void 0, !1, RX.createNamedExports([RX.createExportSpecifier(!1, pF, UF)])), 0),  … [truncated]
+                         LI.approximateLength += 7 + SI.length, xI(GI, SI !== aI ? -33 & FI : FI), SI === aI || XI || (LI.approximateLength += 16 + SI.length + aI.length, xI(WF.createExportDeclaration(void 0, !1, WF.createNamedExports([WF.createExportSpecifier(!1, SI, aI)])), 0),  … [truncated]
```

#### 362. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L37890` → after: `L37890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R37890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L37890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L37890) · [Before (L37890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L37890)

```diff
-                         LF.out.truncated = !0, UF.push(RX.createEnumMember(` ... ${ZF.length-pF} more ... `));
+                         LI.out.truncated = !0, aI.push(WF.createEnumMember(` ... ${KI.length-SI} more ... `));
```

#### 363. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L37965` → after: `L37965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R37965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L37965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L37965) · [Before (L37965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L37965)

```diff
-                         const UF = aL(`${EF}_base`),
+                         const aI = CL(`${AI}_base`),
```

#### 364. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L38086` → after: `L38086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R38086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L38086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L38086) · [Before (L38086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L38086)

```diff
-                     const uF = YF(`... ${FF.length-pF} more ... `, yF);
+                     const fI = gI(`... ${II.length-SI} more ... `, eI);
```

#### 365. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L38220` → after: `L38220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R38220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L38220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L38220) · [Before (L38220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L38220)

```diff
-                     LF.approximateLength += 11 + yF.length + KH(NF.escapedName).length, oF(RX.createImportEqualsDeclaration(void 0, !1, RX.createIdentifier(yF), CF ? HL(NF, LF, -1, !1) : RX.createExternalModuleReference(RX.createStringLiteral(EL(NF, LF)))), CF ? EF : 0);
+                     LI.approximateLength += 11 + eI.length + jG(uI.escapedName).length, xI(WF.createImportEqualsDeclaration(void 0, !1, WF.createIdentifier(eI), HI ? GL(uI, LI, -1, !1) : WF.createExternalModuleReference(WF.createStringLiteral(AL(uI, LI)))), HI ? AI : 0);
```

#### 366. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L38230` → after: `L38230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R38230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L38230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L38230) · [Before (L38230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L38230)

```diff
-                     LF.approximateLength += 14 + yF.length + 3 + (UF ? 4 : 0), oF(RX.createImportDeclaration(void 0, RX.createImportClause(UF ? 156 : void 0, RX.createIdentifier(yF), void 0), EF, VF), 0);
+                     LI.approximateLength += 14 + eI.length + 3 + (aI ? 4 : 0), xI(WF.createImportDeclaration(void 0, WF.createImportClause(aI ? 156 : void 0, WF.createIdentifier(eI), void 0), AI, XI), 0);
```

#### 367. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L38237` → after: `L38237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R38237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L38237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L38237) · [Before (L38237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L38237)

```diff
-                     LF.approximateLength += 19 + yF.length + 3 + (VF ? 4 : 0), oF(RX.createImportDeclaration(void 0, RX.createImportClause(VF ? 156 : void 0, void 0, RX.createNamespaceImport(RX.createIdentifier(yF))), EF, HF.parent.attributes), 0);
+                     LI.approximateLength += 19 + eI.length + 3 + (XI ? 4 : 0), xI(WF.createImportDeclaration(void 0, WF.createImportClause(XI ? 156 : void 0, void 0, WF.createNamespaceImport(WF.createIdentifier(eI))), AI, GI.parent.attributes), 0);
```

#### 368. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L38247` → after: `L38247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R38247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L38247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L38247) · [Before (L38247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L38247)

```diff
-                     LF.approximateLength += 19 + yF.length + 3 + (VF ? 4 : 0), oF(RX.createImportDeclaration(void 0, RX.createImportClause(VF ? 156 : void 0, void 0, RX.createNamedImports([RX.createImportSpecifier(!1, yF !== rF ? RX.createIdentifier(rF) : void 0, RX.createIdentif … [truncated]
+                     LI.approximateLength += 19 + eI.length + 3 + (XI ? 4 : 0), xI(WF.createImportDeclaration(void 0, WF.createImportClause(XI ? 156 : void 0, void 0, WF.createNamedImports([WF.createImportSpecifier(!1, eI !== yI ? WF.createIdentifier(yI) : void 0, WF.createIdentif … [truncated]
```

#### 369. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L38256` → after: `L38256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R38256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L38256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L38256) · [Before (L38256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L38256)

```diff
-                     ZL(KH(FF.escapedName), JF ? rF : AF, JF && NC(JF) ? RX.createStringLiteral(JF.text) : void 0);
+                     KL(jG(II.escapedName), vI ? yI : TI, vI && yH(vI) ? WF.createStringLiteral(vI.text) : void 0);
```

#### 370. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L38272` → after: `L38272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R38272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L38272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L38272) · [Before (L38272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L38272)

```diff
-                 LF.approximateLength += 16 + FF.length + (FF !== yF ? yF.length : 0), oF(RX.createExportDeclaration(void 0, !1, RX.createNamedExports([RX.createExportSpecifier(!1, FF !== yF ? yF : void 0, FF)]), EF), 0)
+                 LI.approximateLength += 16 + II.length + (II !== eI ? eI.length : 0), xI(WF.createExportDeclaration(void 0, !1, WF.createNamedExports([WF.createExportSpecifier(!1, II !== eI ? eI : void 0, II)]), AI), 0)
```

#### 371. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L38345` → after: `L38345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R38345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L38345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L38345) · [Before (L38345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L38345)

```diff
-                       const yF = UF.declarations && AF(UF.declarations, (FF => 179 === FF.kind ? FF : kn(FF) && mb(FF) ? AF(FF.arguments[2].properties, (FF => {
+                       const eI = aI.declarations && TI(aI.declarations, (II => 179 === II.kind ? II : ZD(II) && iB(II) ? TI(II.arguments[2].properties, (II => {
```

#### 372. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L38383` → after: `L38383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R38383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L38383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L38383) · [Before (L38383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L38383)

```diff
-                   return bE.fail(`Unhandled class member kind! ${UF.__debugFlags||UF.flags}`)
+                   return BA.fail(`Unhandled class member kind! ${aI.__debugFlags||aI.flags}`)
```

#### 373. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L38454` → after: `L38454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R38454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L38454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L38454) · [Before (L38454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L38454)

```diff
-                 for (; null == (EF = LF.usedSymbolNames) ? void 0 : EF.has(FF);) ZF++, FF = `${pF}_${ZF}`;
+                 for (; null == (AI = LI.usedSymbolNames) ? void 0 : AI.has(II);) KI++, II = `${SI}_${KI}`;
```

#### 374. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L38465` → after: `L38465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R38465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L38465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L38465) · [Before (L38465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L38465)

```diff
-                 return "default" === yF ? yF = "_default" : "export=" === yF && (yF = "_exports"), yF = Du(yF, mF) && !GQ(yF) ? yF : "_" + yF.replace(/[^a-z0-9]/gi, "_")
+                 return "default" === eI ? eI = "_default" : "export=" === eI && (eI = "_exports"), eI = Mf(eI, QI) && !Bp(eI) ? eI : "_" + eI.replace(/[^a-z0-9]/gi, "_")
```

#### 375. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L38520` → after: `L38520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R38520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L38520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L38520) · [Before (L38520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L38520)

```diff
-               if (!lF) return FF && !EF && Ip(FF, LF, LF) || iZ(FF, FF && yF.type && iu(yF.type, FF.pos) ? fp.Type_of_instance_member_variable_0_cannot_reference_identifier_1_declared_in_the_constructor : fp.Initializer_of_instance_member_variable_0_cannot_reference_identifier_1_ … [truncated]
+               if (!RI) return II && !AI && DS(II, LI, LI) || kK(II, II && eI.type && of(eI.type, II.pos) ? US.Type_of_instance_member_variable_0_cannot_reference_identifier_1_declared_in_the_constructor : US.Initializer_of_instance_member_variable_0_cannot_reference_identifier_1_ … [truncated]
```

#### 376. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L38524` → after: `L38524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R38524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L38524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L38524) · [Before (L38524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L38524)

```diff
-               const VF = Vy(LF) ? LF : LF.escapedText;
+               const XI = Xe(LI) ? LI : LI.escapedText;
```

#### 377. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L38734` → after: `L38734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R38734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L38734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L38734) · [Before (L38734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L38734)

```diff
-           getIndexInfoOfType: (FF, LF) => Sb(FF, 0 === LF ? xy : Ty),
+           getIndexInfoOfType: (II, LI) => RB(II, 0 === LI ? Pe : be),
```

#### 378. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L38738` → after: `L38738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R38738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L38738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L38738) · [Before (L38738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L38738)

```diff
-           getIndexTypeOfType: (FF, LF) => lb(FF, 0 === LF ? xy : Ty),
+           getIndexTypeOfType: (II, LI) => qB(II, 0 === LI ? Pe : be),
```

#### 379. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L39075-L39076` → after: `L39075-L39076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R39075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L39075-L39076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L39075-L39076) · [Before (L39075-L39076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L39075-L39076)

```diff
-           getFalseType: FF => FF ? dy : FE,
-           getTrueType: FF => FF ? VE : UE,
+           getFalseType: II => II ? oe : IA,
+           getTrueType: II => II ? XA : aA,
```

#### 380. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L39281` → after: `L39281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R39281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L39281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L39281) · [Before (L39281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L39281)

```diff
-           oy = YF ? zy : EH(32768, "undefined", 65536, "widening"),
+           xe = gI ? Ve : XG(32768, "undefined", 65536, "widening"),
```

#### 381. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L39283` → after: `L39283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R39283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L39283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L39283) · [Before (L39283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L39283)

```diff
-           Sy = HL ? sy : zy,
+           re = GL ? Ye : Ve,
```

#### 382. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L39286` → after: `L39286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R39286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L39286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L39286) · [Before (L39286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L39286)

```diff
-           jy = YF ? Oy : EH(65536, "null", 65536, "widening"),
+           te = gI ? qe : XG(65536, "null", 65536, "widening"),
```

#### 383. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L39309` → after: `L39309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R39309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L39309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L39309) · [Before (L39309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L39309)

```diff
-             return 262144 & FF.flags ? !(LF = FF).constraint && !SQ(LF) || LF.constraint === oE ? LF : LF.restrictiveInstantiation || (LF.restrictiveInstantiation = UH(LF.symbol), LF.restrictiveInstantiation.constraint = oE, LF.restrictiveInstantiation) : FF;
+             return 262144 & II.flags ? !(LI = II).constraint && !qp(LI) || LI.constraint === xA ? LI : LI.restrictiveInstantiation || (LI.restrictiveInstantiation = KG(LI.symbol), LI.restrictiveInstantiation.constraint = xA, LI.restrictiveInstantiation) : II;
```

#### 384. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L39312` → after: `L39312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R39312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L39312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L39312) · [Before (L39312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L39312)

```diff
-           tE = Lg((FF => 262144 & FF.flags ? Iy : FF), (() => "(permissive mapper)")),
+           WA = KU((II => 262144 & II.flags ? Oe : II), (() => "(permissive mapper)")),
```

#### 385. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L39314` → after: `L39314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R39314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L39314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L39314) · [Before (L39314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L39314)

```diff
-           kE = Lg((FF => 262144 & FF.flags ? XE : FF), (() => "(unique literal mapper)")),
+           lA = KU((II => 262144 & II.flags ? FA : II), (() => "(unique literal mapper)")),
```

#### 386. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L39695-L39697` → after: `L39695-L39697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R39695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L39695-L39697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L39695-L39697) · [Before (L39695-L39697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L39695-L39697)

```diff
-               const yF = -1 === Gp(ZF.path, pF.path) ? ZF : pF,
-                 UF = yF === ZF ? pF : ZF,
-                 rF = oF(TE, `${yF.path}|${UF.path}`, (() => ({
+               const eI = -1 === vS(KI.path, SI.path) ? KI : SI,
+                 aI = eI === KI ? SI : KI,
+                 yI = xI(bA, `${eI.path}|${aI.path}`, (() => ({
```

#### 387. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L39736` → after: `L39736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R39736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L39736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L39736) · [Before (L39736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L39736)

```diff
-             rF(UF.relatedInformation) >= 5 || jF(UF.relatedInformation, (FF => 0 === dR(FF, EF) || 0 === dR(FF, LF))) || pf(UF, rF(UF.relatedInformation) ? EF : LF)
+             yI(aI.relatedInformation) >= 5 || tI(aI.relatedInformation, (II => 0 === Am(II, AI) || 0 === Am(II, LI))) || Ts(aI, yI(aI.relatedInformation) ? AI : LI)
```

#### 388. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L39824` → after: `L39824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R39824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L39824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L39824) · [Before (L39824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L39824)

```diff
-               const FF = nH(yF, (FF => FF === LF ? "quit" : KP(FF) ? FF.parent.parent === LF : !BF && hP(FF) && (FF.parent === LF || sP(FF.parent) && FF.parent.parent === LF || KN(FF.parent) && FF.parent.parent === LF || BP(FF.parent) && FF.parent.parent === LF || mP(FF.parent) & … [truncated]
+               const II = OG(eI, (II => II === LI ? "quit" : En(II) ? II.parent.parent === LI : !EI && rn(II) && (II.parent === LI || gn(II.parent) && II.parent.parent === LI || ju(II.parent) && II.parent.parent === LI || qn(II.parent) && II.parent.parent === LI || Yn(II.parent) & … [truncated]
```

#### 389. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L40291` → after: `L40291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R40291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L40291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L40291) · [Before (L40291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L40291)

```diff
-             LF.aliasTarget === fy ? LF.aliasTarget = EF || gy : iZ(yF, fp.Circular_definition_of_import_alias_0, IH(FF))
+             LI.aliasTarget === se ? LI.aliasTarget = AI || Ue : kK(eI, US.Circular_definition_of_import_alias_0, MG(II))
```

#### 390. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L40361` → after: `L40361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R40361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L40361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L40361) · [Before (L40361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L40361)

```diff
-           const UF = 1920 | (rb(FF) ? 111551 & LF : 0);
+           const aI = 1920 | (TB(II) ? 111551 & LI : 0);
```

#### 391. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L40437` → after: `L40437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R40437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L40437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L40437) · [Before (L40437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L40437)

```diff
-           return !zQ(FF) && qr(FF) && (2097152 & ZF.flags || 278 === FF.parent.kind) && ru(iv(FF), ZF, void 0, !0), ZF.flags & LF || EF ? ZF : Hu(ZF)
+           return !xp(II) && Uy(II) && (2097152 & KI.flags || 278 === II.parent.kind) && uf(oh(II), KI, void 0, !0), KI.flags & LI || AI ? KI : ff(KI)
```

#### 392. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L40466` → after: `L40466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R40466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L40466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L40466) · [Before (L40466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L40466)

```diff
-             MF = NC(LF) ? LF : (null == (ZF = cI(LF) ? LF : LF.parent && cI(LF.parent) && LF.parent.name === LF ? LF.parent : void 0) ? void 0 : ZF.name) || (null == (pF = SG(LF) ? LF : void 0) ? void 0 : pF.argument.literal) || (kI(LF) && LF.initializer && eb(LF.initializer, !0) … [truncated]
+             zI = yH(LI) ? LI : (null == (KI = VO(LI) ? LI : LI.parent && VO(LI.parent) && LI.parent.name === LI ? LI.parent : void 0) ? void 0 : KI.name) || (null == (SI = Rc(LI) ? LI : void 0) ? void 0 : SI.argument.literal) || (OO(LI) && LI.initializer && BB(LI.initializer, !0) … [truncated]
```

#### 393. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L40525` → after: `L40525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R40525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L40525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L40525) · [Before (L40525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L40525)

```diff
-                 return mu(LF ? LF : FF.symbol)
+                 return Qf(LI ? LI : II.symbol)
```

#### 394. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L40575` → after: `L40575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R40575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L40575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L40575) · [Before (L40575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L40575)

```diff
-               const EF = 33554432 & FF.flags ? FF : Jp(FF);
+               const AI = 33554432 & II.flags ? II : HS(II);
```

#### 395. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L40710` → after: `L40710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R40710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L40710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L40710) · [Before (L40710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L40710)

```diff
-           return FF && FF.mergeId && (LF = pZ[FF.mergeId]) ? LF : FF
+           return II && II.mergeId && (LI = SK[II.mergeId]) ? LI : II
```

#### 396. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L40741` → after: `L40741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R40741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L40741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L40741) · [Before (L40741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L40741)

```diff
-           const ZF = zF(UF, (FF => Ou(FF, LF) ? FF : void 0));
+           const KI = VI(aI, (II => tf(II, LI) ? II : void 0));
```

#### 397. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L40795` → after: `L40795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R40795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L40795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L40795) · [Before (L40795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L40795)

```diff
-           return EF && ju(EF, LF) ? yF : void 0
+           return AI && gf(AI, LI) ? eI : void 0
```

#### 398. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L40804` → after: `L40804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R40804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L40804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L40804) · [Before (L40804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L40804)

```diff
-           return VF && ju(VF, LF) ? VF : nC(EF, (FF => {
+           return XI && gf(XI, LI) ? XI : OH(AI, (II => {
```

#### 399. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L40840-L40841` → after: `L40840-L40841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R40840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L40840-L40841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L40840-L40841) · [Before (L40840-L40841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L40840-L40841)

```diff
-             const yF = `${FF},${LF??""}`;
-             ky.has(yF) && bE.fail(`Duplicate intrinsic type name ${FF}${LF?` (${LF})`:""}; you may need to pass a name to createIntrinsicType.`);
+             const eI = `${II},${LI??""}`;
+             le.has(eI) && BA.fail(`Duplicate intrinsic type name ${II}${LI?` (${LI})`:""}; you may need to pass a name to createIntrinsicType.`);
```

#### 400. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L40928` → after: `L40928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R40928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L40928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L40928) · [Before (L40928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L40928)

```diff
-             uF = `${EF?0:1}|${pF?is(pF):0}|${yF}`;
+             fI = `${AI?0:1}|${SI?kY(SI):0}|${eI}`;
```

#### 401. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L41033` → after: `L41033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R41033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L41033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L41033) · [Before (L41033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L41033)

```diff
-                 errorNode: rb(LF) ? LF : void 0
+                 errorNode: TB(LI) ? LI : void 0
```

#### 402. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L41162` → after: `L41162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R41162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L41162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L41162) · [Before (L41162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L41162)

```diff
-             AF = VF || (pF ? 2 * QC : 2 * vC);
+             TI = XI || (SI ? 2 * zH : 2 * pH);
```

#### 403. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L41229` → after: `L41229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R41229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L41229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L41229) · [Before (L41229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L41229)

```diff
-               return Du(FF, Gq(cF)) || sf(FF) ? sf(FF) && yE(FF, "-") ? `[${FF}]` : FF : `"${uM(FF,34)}"`
+               return Mf(II, zm(jI)) || Ps(II) ? Ps(II) && eA(II, "-") ? `[${II}]` : II : `"${uz(II,34)}"`
```

#### 404. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L41231` → after: `L41231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R41231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L41231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L41231) · [Before (L41231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L41231)

```diff
-             if (8192 & yF.flags) return `[${HN(yF.symbol,LF)}]`
+             if (8192 & eI.flags) return `[${uu(eI.symbol,LI)}]`
```

#### 405. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L41239` → after: `L41239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R41239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L41239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L41239) · [Before (L41239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L41239)

```diff
-             let yF = JF(FF.declarations, (FF => OH(FF) ? FF : void 0));
+             let eI = vI(II.declarations, (II => tG(II) ? II : void 0));
```

#### 406. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L41261` → after: `L41261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R41261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L41261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L41261) · [Before (L41261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L41261)

```diff
-           return void 0 !== EF ? EF : hH(FF)
+           return void 0 !== AI ? AI : VG(II)
```

#### 407. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L41483` → after: `L41483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R41483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L41483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L41483) · [Before (L41483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L41483)

```diff
-                 VF = NA(LF) ? LF : yc.createParenthesizedExpression(LF),
+                 XI = yT(LI) ? LI : aj.createParenthesizedExpression(LI),
```

#### 408. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L41532` → after: `L41532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R41532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L41532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L41532) · [Before (L41532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L41532)

```diff
-           return FF.initializer ? Ew(aH(FF)) ? YF && !bP(yB(FF, 0), 16777216) ? WN(UF) : UF : VB(FF, Pa([WN(UF), yB(FF, 0)], 2)) : UF
+           return II.initializer ? Kd(wG(II)) ? gI && !zn(KE(II, 0), 16777216) ? Zu(aI) : aI : fE(II, MC([Zu(aI), KE(II, 0)], 2)) : aI
```

#### 409. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L41561` → after: `L41561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R41561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L41561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L41561) · [Before (L41561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L41561)

```diff
-           if (mJ(FF)) return UF ? aN(UF) || UF === hy ? UF : Wy : uL ? hy : Py;
+           if (iv(II)) return aI ? wu(aI) || aI === ie ? aI : Ne : fL ? ie : ne;
```

#### 410. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L41617` → after: `L41617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R41617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L41617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L41617) · [Before (L41617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L41617)

```diff
-           return eD(FF) ? VE : jr(FF.name) ? wr(FF.name, !1, !0) : void 0
+           return pM(II) ? XA : gy(II.name) ? Cy(II.name, !1, !0) : void 0
```

#### 411. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L41668` → after: `L41668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R41668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L41668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L41668) · [Before (L41668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L41668)

```diff
-                 const pF = Sn(EF) || kn(EF) ? EF : vR(EF) ? Sn(EF.parent) ? EF.parent : EF : void 0;
+                 const SI = PD(AI) || ZD(AI) ? AI : Cw(AI) ? PD(AI.parent) ? AI.parent : AI : void 0;
```

#### 412. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L41680` → after: `L41680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R41680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L41680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L41680) · [Before (L41680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L41680)

```diff
-                     VF = Sn(EF) ? EF : Sn(EF.parent) ? EF.parent : void 0;
+                     XI = PD(AI) ? AI : PD(AI.parent) ? AI.parent : void 0;
```

#### 413. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L41688` → after: `L41688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R41688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L41688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L41688) · [Before (L41688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L41688)

```diff
-               EF = Pa(jF(LF, (FF => !!(-98305 & FF.flags))) ? LF : yF)
+               AI = MC(tI(LI, (II => !!(-98305 & II.flags))) ? LI : eI)
```

#### 414. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L41776` → after: `L41776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R41776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L41776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L41776) · [Before (L41776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L41776)

```diff
-               ZF.aliasTypeArguments = rF(FF) ? FF : void 0
+               KI.aliasTypeArguments = yI(II) ? II : void 0
```

#### 415. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L41792` → after: `L41792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R41792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L41792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L41792) · [Before (L41792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L41792)

```diff
-           return jr(FF.name) ? wr(FF.name, LF, yF) : (yF && !zr(FF) && yk(FF, Py), LF ? cy : Py)
+           return gy(II.name) ? Cy(II.name, LI, eI) : (eI && !Ey(II) && Kl(II, ne), LI ? je : ne)
```

#### 416. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L41816` → after: `L41816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R41816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L41816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L41816) · [Before (L41816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L41816)

```diff
-               UF = VF && 209 === VF.kind && VF.dotDotDotToken ? VF : void 0;
+               aI = XI && 209 === XI.kind && XI.dotDotDotToken ? XI : void 0;
```

#### 417. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L41818` → after: `L41818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R41818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L41818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L41818) · [Before (L41818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L41818)

```diff
-             const ZF = PF(EF, (FF => dn(FF) ? Py : Mr(FF, LF, yF))),
+             const KI = nI(AI, (II => eO(II) ? ne : dy(II, LI, eI))),
```

#### 418. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L41855` → after: `L41855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R41855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L41855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L41855) · [Before (L41855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L41855)

```diff
-           return FF ? (4096 & FF.flags && nr(LF.parent) && (FF = Dq(LF)), yF && Ek(LF, FF), 8192 & FF.flags && (qn(LF) || !Br(LF)) && FF.symbol !== hu(LF) && (FF = CE), dX(FF)) : (FF = mP(LF) && LF.dotDotDotToken ? GV : Py, yF && (zr(LF) || yk(LF, FF)), FF)
+           return II ? (4096 & II.flags && Oy(LI.parent) && (II = im(LI)), eI && Sl(LI, II), 8192 & II.flags && (nD(LI) || !xy(LI)) && II.symbol !== Vf(LI) && (II = HA), Al(II)) : (II = Yn(LI) && LI.dotDotDotToken ? cX : ne, eI && (Ey(LI) || Kl(LI, II)), II)
```

#### 419. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L41959` → after: `L41959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R41959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L41959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L41959) · [Before (L41959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L41959)

```diff
-           return 8650752 & LF.flags ? LF : 2097152 & LF.flags ? MF(LF.types, (FF => !!(8650752 & FF.flags))) : void 0
+           return 8650752 & LI.flags ? LI : 2097152 & LI.flags ? zI(LI.types, (II => !!(8650752 & II.flags))) : void 0
```

#### 420. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L41981` → after: `L41981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R41981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L41981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L41981) · [Before (L41981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L41981)

```diff
-                   return GN() ? EF : yA(FF)
+                   return Ju() ? AI : AT(II)
```

#### 421. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L42013` → after: `L42013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R42013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L42013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L42013) · [Before (L42013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L42013)

```diff
-               }(EF) : OS(FF.declarations) ? ny : VF || (111551 & Nu(yF) ? rA(yF) : Wy)), !GN()) return yA(EF ?? FF), LF.type ?? (LF.type = Wy)
+               }(AI) : qr(II.declarations) ? De : XI || (111551 & Gf(eI) ? TT(eI) : Ne)), !Ju()) return AT(AI ?? II), LI.type ?? (LI.type = Ne)
```

#### 422. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L42477` → after: `L42477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R42477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L42477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L42477) · [Before (L42477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L42477)

```diff
-           for (const VF of FF) EF.set(VF.escapedName, yF && tC(VF) ? VF : Ag(VF, LF));
+           for (const XI of II) AI.set(XI.escapedName, eI && FH(XI) ? XI : BU(XI, LI));
```

#### 423. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L42715` → after: `L42715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R42715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L42715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L42715) · [Before (L42715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L42715)

```diff
-                     for (; !sF(LF, FF = `${yF[VF]}_${UF}`);) UF++;
+                     for (; !YI(LI, II = `${eI[XI]}_${aI}`);) aI++;
```

#### 424. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L42733` → after: `L42733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R42733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L42733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L42733) · [Before (L42733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L42733)

```diff
-             if (St(UF, LF, yF, EF, VF, yF ? Ig : Pg)) return UF
+             if (gW(aI, LI, eI, AI, XI, eI ? QU : ZU)) return aI
```

#### 425. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L42745` → after: `L42745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R42745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L42745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L42745) · [Before (L42745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L42745)

```diff
-             const UF = VF === yF ? LF : CJ(FF[VF], LF, !1, !1, !0) || CJ(FF[VF], LF, !0, !1, !0);
+             const aI = XI === eI ? LI : vv(II[XI], LI, !1, !1, !0) || vv(II[XI], LI, !0, !1, !0);
```

#### 426. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L42756` → after: `L42756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R42756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L42756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L42756) · [Before (L42756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L42756)

```diff
-             FF[EF].length > 1 && (yF = void 0 === yF ? EF : -1);
+             II[AI].length > 1 && (eI = void 0 === eI ? AI : -1);
```

#### 427. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L42774` → after: `L42774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R42774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L42774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L42774) · [Before (L42774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L42774)

```diff
-             const EF = FF[void 0 !== yF ? yF : 0];
+             const AI = II[void 0 !== eI ? eI : 0];
```

#### 428. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L42806-L42808` → after: `L42806-L42808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R42806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L42806-L42808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L42806-L42808) · [Before (L42806-L42808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L42806-L42808)

```diff
-                 UF = EF >= VF ? FF : LF,
-                 ZF = UF === FF ? LF : FF,
-                 pF = UF === FF ? EF : VF,
+                 aI = AI >= XI ? II : LI,
+                 KI = aI === II ? LI : II,
+                 SI = aI === II ? AI : XI,
```

#### 429. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L42822` → after: `L42822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R42822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L42822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L42822) · [Before (L42822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L42822)

```diff
-                   QF = Hp(1 | (eF && !GF ? 16777216 : 0), (bF === vF ? bF : bF ? vF ? void 0 : bF : vF) || `arg${rF}`, GF ? 32768 : eF ? 16384 : 0);
+                   pI = fS(1 | (JI && !cI ? 16777216 : 0), (BI === hI ? BI : BI ? hI ? void 0 : BI : hI) || `arg${yI}`, cI ? 32768 : JI ? 16384 : 0);
```

#### 430. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L42837` → after: `L42837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R42837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L42837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L42837) · [Before (L42837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L42837)

```diff
-           return HF.compositeKind = 1048576, HF.compositeSignatures = xF(2097152 !== FF.compositeKind && FF.compositeSignatures || [FF], [LF]), EF ? HF.mapper = 2097152 !== FF.compositeKind && FF.mapper && FF.compositeSignatures ? Ug(FF.mapper, EF) : EF : 2097152 !== FF.composite … [truncated]
+           return GI.compositeKind = 1048576, GI.compositeSignatures = PI(2097152 !== II.compositeKind && II.compositeSignatures || [II], [LI]), AI ? GI.mapper = 2097152 !== II.compositeKind && II.mapper && II.compositeSignatures ? uU(II.mapper, AI) : AI : 2097152 !== II.composite … [truncated]
```

#### 431. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L42854` → after: `L42854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R42854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L42854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L42854) · [Before (L42854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L42854)

```diff
-           return FF ? LF ? ha([FF, LF]) : FF : LF
+           return II ? LI ? xC([II, LI]) : II : LI
```

#### 432. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L42960` → after: `L42960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R42960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L42960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L42960) · [Before (L42960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L42960)

```diff
-               return EF !== GE ? EF : void 0
+               return AI !== cA ? AI : void 0
```

#### 433. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L42994` → after: `L42994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R42994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L42994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L42994) · [Before (L42994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L42994)

```diff
-             return 2 === LF.length && 76 & LF[0].flags && LF[1] === cE ? FF : ha(IF(FF.types, WJ))
+             return 2 === LI.length && 76 & LI[0].flags && LI[1] === jA ? II : xC(OI(II.types, Zv))
```

#### 434. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L43038` → after: `L43038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R43038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L43038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L43038) · [Before (L43038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L43038)

```diff
-                 const LF = 5 & UF.flags ? xy : 40 & UF.flags ? Ty : UF,
+                 const LI = 5 & aI.flags ? Pe : 40 & aI.flags ? be : aI,
```

#### 435. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L43098` → after: `L43098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R43098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L43098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L43098) · [Before (L43098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L43098)

```diff
-             return QF(FF.types, ((FF, yF) => 0 === yF || CG(FF) === LF)) ? LF : 0
+             return pI(II.types, ((II, eI) => 0 === eI || vc(II) === LI)) ? LI : 0
```

#### 436. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L43123` → after: `L43123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R43123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L43123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L43123) · [Before (L43123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L43123)

```diff
-             pJ(FF, LF, yF, EF.length === yF.length ? EF : xF(EF, [FF]))
+             fv(II, LI, eI, AI.length === eI.length ? AI : PI(AI, [II]))
```

#### 437. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L43212` → after: `L43212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R43212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L43212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L43212) · [Before (L43212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L43212)

```diff
-           return LF !== FF ? LF : hG(FF)
+           return LI !== II ? LI : Vc(II)
```

#### 438. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L43221` → after: `L43221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R43221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L43221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L43221) · [Before (L43221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L43221)

```diff
-             FF.resolvedDefaultConstraint = aN(LF) ? yF : aN(yF) ? LF : Pa([LF, yF])
+             II.resolvedDefaultConstraint = wu(LI) ? eI : wu(eI) ? LI : MC([LI, eI])
```

#### 439. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L43250` → after: `L43250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R43250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L43250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L43250) · [Before (L43250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L43250)

```diff
-             return LF !== oE && LF !== sE ? LF : void 0
+             return LI !== xA && LI !== YA ? LI : void 0
```

#### 440. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L43252` → after: `L43252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R43252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L43252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L43252) · [Before (L43252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L43252)

```diff
-           return 4194304 & FF.flags ? aE : void 0
+           return 4194304 & II.flags ? CA : void 0
```

#### 441. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L43276` → after: `L43276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R43276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L43276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L43276) · [Before (L43276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L43276)

```diff
-                     return FF.isThisType || !LF ? LF : VF(LF)
+                     return II.isThisType || !LI ? LI : XI(LI)
```

#### 442. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L43313` → after: `L43313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R43313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L43313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L43313) · [Before (L43313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L43313)

```diff
-                       return EF !== LF && sn(EF, (FF => Tt(FF) && !vX(FF))) ? EF : LF
+                       return AI !== LI && gD(AI, (II => LF(II) && !CF(II))) ? AI : LI
```

#### 443. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L43334` → after: `L43334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R43334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L43334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L43334) · [Before (L43334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L43334)

```diff
-             return LF !== oE && LF !== sE ? LF : void 0
+             return LI !== xA && LI !== YA ? LI : void 0
```

#### 444. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L43354` → after: `L43354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R43354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L43354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L43354) · [Before (L43354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L43354)

```diff
-           return LF !== oE && LF !== sE ? LF : void 0
+           return LI !== xA && LI !== YA ? LI : void 0
```

#### 445. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L43384` → after: `L43384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R43384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L43384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L43384) · [Before (L43384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L43384)

```diff
-           const LF = 465829888 & FF.flags ? TG(FF) || hy : FF,
+           const LI = 465829888 & II.flags ? kc(II) || ie : II,
```

#### 446. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L43388` → after: `L43388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R43388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L43388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L43388) · [Before (L43388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L43388)

```diff
-             const yF = `I${wa(FF)},${wa(LF)}`;
+             const eI = `I${mC(II)},${mC(LI)}`;
```

#### 447. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L43390` → after: `L43390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R43390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L43390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L43390) · [Before (L43390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L43390)

```diff
-           }(LF, FF) : 402653316 & LF.flags ? uV : 296 & LF.flags ? rV : 2112 & LF.flags ? dV || (dV = zM("BigInt", 0, !1)) || IE : 528 & LF.flags ? AV : 12288 & LF.flags ? Lw() : 67108864 & LF.flags ? IE : 4194304 & LF.flags ? aE : 2 & LF.flags && !YF ? IE : LF
+           }(LI, II) : 402653316 & LI.flags ? fX : 296 & LI.flags ? yX : 2112 & LI.flags ? oX || (oX = xz("BigInt", 0, !1)) || OA : 528 & LI.flags ? TX : 12288 & LI.flags ? Ad() : 67108864 & LI.flags ? OA : 4194304 & LI.flags ? CA : 2 & LI.flags && !gI ? OA : LI
```

#### 448. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L43424` → after: `L43424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R43424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L43424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L43424) · [Before (L43424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L43424)

```diff
-                 yF ? (HF = -98305 & HF | 4, JF |= 32 | (yF.isReadonly ? 8 : 0), uF = pL(uF, bX(FF) ? MX(FF) || zy : yF.type)) : !hk(FF) || 2097152 & rR(FF) ? JF |= 16 : (JF |= 32, uF = pL(uF, zy))
+                 eI ? (GI = -98305 & GI | 4, vI |= 32 | (eI.isReadonly ? 8 : 0), fI = SL(fI, dF(II) ? mF(II) || Ve : eI.type)) : !Yl(II) || 2097152 & vw(II) ? vI |= 16 : (vI |= 32, fI = SL(fI, Ve))
```

#### 449. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L43487` → after: `L43487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R43487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L43487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L43487) · [Before (L43487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L43487)

```diff
-           }(FF)) : 2097152 & FF.flags ? (16777216 & FF.objectFlags || (FF.objectFlags |= 16777216 | (jF(cG(FF), je) ? 33554432 : 0)), 33554432 & FF.objectFlags ? GE : FF) : FF
+           }(II)) : 2097152 & II.flags ? (16777216 & II.objectFlags || (II.objectFlags |= 16777216 | (tI(Qc(II), gJ) ? 33554432 : 0)), 33554432 & II.objectFlags ? cA : II) : II
```

#### 450. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L43527` → after: `L43527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R43527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L43527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L43527) · [Before (L43527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L43527)

```diff
-             const uF = ZF === BE ? EV : ZF.callSignatures.length ? VV : ZF.constructSignatures.length ? UV : void 0;
+             const fI = KI === EA ? AX : KI.callSignatures.length ? XX : KI.constructSignatures.length ? aX : void 0;
```

#### 451. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L43561` → after: `L43561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R43561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L43561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L43561) · [Before (L43561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L43561)

```diff
-               const yF = Ww(yI(FF, (FF => iq((wb(FF.symbol.parent) ? pV : ZV).typeParameters[0], FF.mapper))), hn(FF, (FF => wb(FF.symbol.parent))));
+               const eI = Qd(aO(II, (II => AU((CB(II.symbol.parent) ? SX : KX).typeParameters[0], II.mapper))), RD(II, (II => CB(II.symbol.parent))));
```

#### 452. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L43579-L43580` → after: `L43579-L43580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R43579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L43579-L43580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L43579-L43580) · [Before (L43579-L43580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L43579-L43580)

```diff
-           for (const UF of FF) UF.keyType === xy ? yF = UF : hb(LF, UF.keyType) && (EF ? (VF || (VF = [EF])).push(UF) : EF = UF);
-           return VF ? WQ(hy, ha(PF(VF, (FF => FF.type))), kL(VF, ((FF, LF) => FF && LF.isReadonly), !0)) : EF || (yF && hb(LF, xy) ? yF : void 0)
+           for (const aI of II) aI.keyType === Pe ? eI = aI : VB(LI, aI.keyType) && (AI ? (XI || (XI = [AI])).push(aI) : AI = aI);
+           return XI ? jp(ie, xC(nI(XI, (II => II.type))), lL(XI, ((II, LI) => II && LI.isReadonly), !0)) : AI || (eI && VB(LI, Pe) ? eI : void 0)
```

#### 453. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L43616` → after: `L43616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R43616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L43616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L43616) · [Before (L43616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L43616)

```diff
-           return db(FF, zC(LF) ? CE : Rq(KH(LF)))
+           return Ih(II, EH(LI) ? HA : Fm(jG(LI)))
```

#### 454. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L43623` → after: `L43623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R43623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L43623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L43623) · [Before (L43623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L43623)

```diff
-           return (null == yF ? void 0 : yF.length) ? yF : nI(FF) ? null == (LF = Pv(FF)) ? void 0 : LF.typeParameters : void 0
+           return (null == eI ? void 0 : eI.length) ? eI : NO(II) ? null == (LI = Dh(II)) ? void 0 : LI.typeParameters : void 0
```

#### 455. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L43873` → after: `L43873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R43873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L43873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L43873) · [Before (L43873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L43873)

```diff
-                         return 131072 & uF.flags ? ZF : void 0
+                         return 131072 & fI.flags ? KI : void 0
```

#### 456. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L43893` → after: `L43893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R43893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L43893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L43893) · [Before (L43893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L43893)

```diff
-             let LF = FF.target ? Mg(ZQ(FF.target), FF.mapper) : FF.compositeSignatures ? Mg(Tv(PF(FF.compositeSignatures, ZQ), FF.compositeKind, 2), FF.mapper) : uQ(FF.declaration) || (EJ(FF.declaration.body) ? Py : ez(FF.declaration));
+             let LI = II.target ? UU(Sp(II.target), II.mapper) : II.compositeSignatures ? UU(kh(nI(II.compositeSignatures, Sp), II.compositeKind, 2), II.mapper) : Gp(II.declaration) || (Xv(II.declaration.body) ? ne : zV(II.declaration));
```

#### 457. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L44008` → after: `L44008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R44008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L44008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L44008) · [Before (L44008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L44008)

```diff
-             UF.members = nF, UF.properties = HF, UF.callSignatures = VF ? HF : [FF], UF.constructSignatures = VF ? [FF] : HF, UF.indexInfos = HF, FF.isolatedSignatureType = UF
+             aI.members = DI, aI.properties = GI, aI.callSignatures = XI ? GI : [II], aI.constructSignatures = XI ? [II] : GI, aI.indexInfos = GI, II.isolatedSignatureType = aI
```

#### 458. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L44116` → after: `L44116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R44116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L44116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L44116) · [Before (L44116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L44116)

```diff
-                 1 & yF.flags && !gN(yF) && (yF = 201 === LF.parent.parent.kind ? aE : hy), FF.constraint = yF
+                 1 & eI.flags && !su(eI) && (eI = 201 === LI.parent.parent.kind ? CA : ie), II.constraint = eI
```

#### 459. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L44143` → after: `L44143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R44143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L44143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L44143) · [Before (L44143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L44143)

```diff
-           return FF ? `@${ds(FF)}` + (LF ? `:${YQ(LF)}` : "") : ""
+           return II ? `@${oY(II)}` + (LI ? `:${bp(LI)}` : "") : ""
```

#### 460. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L44153` → after: `L44153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R44153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L44153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L44153) · [Before (L44153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L44153)

```diff
-           return jF(LF) && FF === zE ? hy : LM(FF, LF)
+           return tI(LI) && II === VA ? ie : Az(II, LI)
```

#### 461. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L44205` → after: `L44205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R44205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L44205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L44205) · [Before (L44205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L44205)

```diff
-           return XM(FF, LF) ? yF : Wy
+           return nz(II, LI) ? eI : Ne
```

#### 462. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L44228` → after: `L44228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R44228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L44228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L44228) · [Before (L44228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L44228)

```diff
-           return FF.parent ? `${NM(FF.parent)}.${FF.escapedName}` : FF.escapedName
+           return II.parent ? `${Tz(II.parent)}.${II.escapedName}` : II.escapedName
```

#### 463. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L44235` → after: `L44235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R44235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L44235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L44235) · [Before (L44235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L44235)

```diff
-               EF = yF ? `${NM(yF)}.${LF}` : LF;
+               AI = eI ? `${Tz(eI)}.${LI}` : LI;
```

#### 464. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L44254` → after: `L44254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R44254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L44254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L44254) · [Before (L44254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L44254)

```diff
-           return VF && VF !== gy ? VF : yF ? gy : rM(EF)
+           return XI && XI !== Ue ? XI : eI ? Ue : Hz(AI)
```

#### 465. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L44273` → after: `L44273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R44273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L44273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L44273) · [Before (L44273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L44273)

```diff
-               return VF || (VF = EH(1, "error", void 0, `alias ${EF}`), VF.aliasSymbol = LF, VF.aliasTypeArguments = yF, Xy.set(EF, VF)), VF
+               return XI || (XI = XG(1, "error", void 0, `alias ${AI}`), XI.aliasSymbol = LI, XI.aliasTypeArguments = eI, Fe.set(AI, XI)), XI
```

#### 466. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L44293` → after: `L44293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R44293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L44293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L44293) · [Before (L44293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L44293)

```diff
-             return XM(FF, LF) ? yF : Wy
+             return nz(II, LI) ? eI : Ne
```

#### 467. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L44329` → after: `L44329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R44329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L44329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L44329) · [Before (L44329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L44329)

```diff
-           return 3 & LF.flags || LF === FF || 1 & FF.flags ? FF : MM(FF, LF)
+           return 3 & LI.flags || LI === II || 1 & II.flags ? II : Cz(II, LI)
```

#### 468. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L44333` → after: `L44333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R44333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L44333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L44333) · [Before (L44333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L44333)

```diff
-           const yF = `${wa(FF)}>${wa(LF)}`,
+           const eI = `${mC(II)}>${mC(LI)}`,
```

#### 469. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L44435` → after: `L44435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R44435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L44435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L44435) · [Before (L44435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L44435)

```diff
-           if (!FF) return LF ? zE : IE;
+           if (!II) return LI ? VA : OA;
```

#### 470. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L44437` → after: `L44437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R44437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L44437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L44437) · [Before (L44437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L44437)

```diff
-           return 524288 & EF.flags ? rF(EF.typeParameters) !== LF ? (iZ(yF(FF), fp.Global_type_0_must_have_1_type_parameter_s, hH(FF), LF), LF ? zE : IE) : EF : (iZ(yF(FF), fp.Global_type_0_must_be_a_class_or_interface_type, hH(FF)), LF ? zE : IE)
+           return 524288 & AI.flags ? yI(AI.typeParameters) !== LI ? (kK(eI(II), US.Global_type_0_must_have_1_type_parameter_s, VG(II), LI), LI ? VA : OA) : AI : (kK(eI(II), US.Global_type_0_must_be_a_class_or_interface_type, VG(II)), LI ? VA : OA)
```

#### 471. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L44530` → after: `L44530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R44530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L44530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L44530) · [Before (L44530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L44530)

```diff
-           return yL ? zy : Py
+           return eL ? Ve : ne
```

#### 472. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L44544` → after: `L44544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R44544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L44544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L44544) · [Before (L44544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L44544)

```diff
-           return iV || (iV = cM("Awaited", 1, FF) || (FF ? gy : void 0)), iV === gy ? void 0 : iV
+           return kX || (kX = iz("Awaited", 1, II) || (II ? Ue : void 0)), kX === Ue ? void 0 : kX
```

#### 473. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L44560` → after: `L44560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R44560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L44560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L44560) · [Before (L44560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L44560)

```diff
-           return nw(LF ? pV : ZV, [FF])
+           return Nd(LI ? SX : KX, [II])
```

#### 474. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L44584` → after: `L44584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R44584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L44584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L44584) · [Before (L44584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L44584)

```diff
-           if (hq(FF)) return LF ? pV : ZV;
+           if (rm(II)) return LI ? SX : KX;
```

#### 475. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L44589` → after: `L44589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R44589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L44589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L44589) · [Before (L44589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L44589)

```diff
-           return Zn(FF) || mP(FF) ? FF : void 0
+           return TD(II) || Yn(II) ? II : void 0
```

#### 476. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L44649` → after: `L44649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R44649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L44649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L44649) · [Before (L44649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L44649)

```diff
-           return VF === zE ? IE : FF.length ? Ja(VF, FF) : VF
+           return XI === VA ? OA : II.length ? BC(XI, II) : XI
```

#### 477. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L44653` → after: `L44653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R44653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L44653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L44653) · [Before (L44653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L44653)

```diff
-           if (1 === FF.length && 4 & FF[0]) return LF ? pV : ZV;
+           if (1 === II.length && 4 & II[0]) return LI ? SX : KX;
```

#### 478. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L44696` → after: `L44696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R44696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L44696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L44696) · [Before (L44696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L44696)

```diff
-             if (yF >= 0) return Ba(PF(LF, ((LF, yF) => 8 & FF.elementFlags[yF] ? LF : hy))) ? yI(LF[yF], (EF => Ga(FF, fL(LF, yF, EF)))) : Wy
+             if (eI >= 0) return rC(nI(LI, ((LI, eI) => 8 & II.elementFlags[eI] ? LI : ie))) ? aO(LI[eI], (AI => hC(II, sL(LI, eI, AI)))) : Ne
```

#### 479. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L44723` → after: `L44723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R44723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L44723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L44723) · [Before (L44723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L44723)

```diff
-           return JF === zE ? IE : uF.length ? LM(JF, pF) : JF;
+           return vI === VA ? OA : fI.length ? Az(vI, SI) : vI;
```

#### 480. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L44741` → after: `L44741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R44741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L44741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L44741) · [Before (L44741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L44741)

```diff
-           return Pa(pL(cL(FF.target.fixedLength, (FF => Rq("" + FF))), VR(FF.target.readonly ? pV : ZV)))
+           return MC(SL(jL(II.target.fixedLength, (II => Fm("" + II))), Sw(II.target.readonly ? SX : KX)))
```

#### 481. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L44755` → after: `L44755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R44755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L44755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L44755) · [Before (L44755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L44755)

```diff
-           return LF.length === yF ? LF : LF.slice(0, yF)
+           return LI.length === eI ? LI : LI.slice(0, eI)
```

#### 482. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L44777` → after: `L44777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R44777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L44777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L44777) · [Before (L44777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L44777)

```diff
-                 EF = LF && yF.id > FF[LF - 1].id ? ~LF : tL(FF, yF, wa, qy);
+                 AI = LI && eI.id > II[LI - 1].id ? ~LI : WL(II, eI, mC, me);
```

#### 483. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L44830` → after: `L44830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R44830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L44830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L44830) · [Before (L44830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L44830)

```diff
-             if (3 & pF) return 1 & pF ? 8388608 & pF ? Iy : 1073741824 & pF ? Wy : Py : hy;
+             if (3 & SI) return 1 & SI ? 8388608 & SI ? Oe : 1073741824 & SI ? Ne : ne : ie;
```

#### 484. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L44889` → after: `L44889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R44889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L44889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L44889) · [Before (L44889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L44889)

```diff
-                       gf(LF, Pa(PF(FF, (FF => FF === LF ? GE : FF))), nZ) && Yy(FF, uF);
+                       Ds(LI, MC(nI(II, (II => II === LI ? cA : II))), DK) && ge(II, fI);
```

#### 485. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L44912` → after: `L44912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R44912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L44912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L44912) · [Before (L44912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L44912)

```diff
-             if (0 === ZF.length) return 65536 & pF ? 4194304 & pF ? Oy : jy : 32768 & pF ? 4194304 & pF ? zy : oy : GE
+             if (0 === KI.length) return 65536 & SI ? 4194304 & SI ? qe : te : 32768 & SI ? 4194304 & SI ? Ve : xe : cA
```

#### 486. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L44935` → after: `L44935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R44935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L44935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L44935) · [Before (L44935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L44935)

```diff
-           const UF = (VF ? 1048576 & VF.flags ? `|${YQ(VF.types)}` : 2097152 & VF.flags ? `&${YQ(VF.types)}` : `#${VF.type.id}|${YQ(FF)}` : YQ(FF)) + iQ(yF, EF);
+           const aI = (XI ? 1048576 & XI.flags ? `|${bp(XI.types)}` : 2097152 & XI.flags ? `&${bp(XI.types)}` : `#${XI.type.id}|${bp(II)}` : bp(II)) + Iz(eI, AI);
```

#### 487. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L44955` → after: `L44955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R44955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L44955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L44955) · [Before (L44955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L44955)

```diff
-               const FF = 128 & LF.flags ? xy : 288 & LF.flags ? Ty : 2048 & LF.flags ? iy : 8192 & LF.flags ? CE : void 0;
+               const II = 128 & LI.flags ? Pe : 288 & LI.flags ? be : 2048 & LI.flags ? ke : 8192 & LI.flags ? HA : void 0;
```

#### 488. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L44972` → after: `L44972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R44972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L44972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L44972) · [Before (L44972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L44972)

```diff
-           if (131072 & UF) return qF(ZF, eE) ? eE : GE;
+           if (131072 & aI) return mI(KI, JA) ? JA : cA;
```

#### 489. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L44991-L44992` → after: `L44991-L44992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R44991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L44991-L44992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L44991-L44992) · [Before (L44991-L44992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L44991-L44992)

```diff
-           if (1 & UF) return 8388608 & UF ? Iy : 1073741824 & UF ? Wy : Py;
-           if (!YF && 98304 & UF) return 16777216 & UF ? GE : 32768 & UF ? zy : Oy;
+           if (1 & aI) return 8388608 & aI ? Oe : 1073741824 & aI ? Ne : ne;
+           if (!gI && 98304 & aI) return 16777216 & aI ? cA : 32768 & aI ? Ve : qe;
```

#### 490. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L45043` → after: `L45043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R45043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L45043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L45043) · [Before (L45043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L45043)

```diff
-               const FF = jF(ZF, mX) ? sy : zy;
+               const II = tI(KI, xF) ? Ye : Ve;
```

#### 491. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L45120` → after: `L45120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R45120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L45120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L45120) · [Before (L45120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L45120)

```diff
-           return 1048576 & ZF.flags && 1048576 & EF.flags && YQ(ZF.types) === YQ(EF.types) ? EF : ZF;
+           return 1048576 & KI.flags && 1048576 & AI.flags && bp(KI.types) === bp(AI.types) ? AI : KI;
```

#### 492. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L45124` → after: `L45124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R45124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L45124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L45124) · [Before (L45124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L45124)

```diff
-             UF.push(EF === xy ? wE : EF)
+             aI.push(AI === Pe ? dA : AI)
```

#### 493. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L45157` → after: `L45157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R45157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L45157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L45157) · [Before (L45157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L45157)

```diff
-           return Pa(xF(PF(mG(FF), (FF => Ya(FF, LF))), PF(Bb(FF), (FF => FF !== MU && xa(FF.keyType, LF) ? FF.keyType === xy && 8 & LF ? wE : FF.keyType : GE))), 1, void 0, void 0, EF)
+           return MC(PI(nI(ic(II), (II => kC(II, LI))), nI(xB(II), (II => II !== za && oC(II.keyType, LI) ? II.keyType === Pe && 8 & LI ? dA : II.keyType : cA))), 1, void 0, void 0, AI)
```

#### 494. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L45165` → after: `L45165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R45165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L45165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L45165) · [Before (L45165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L45165)

```diff
-               return !!(470810623 & yF.flags) || (16777216 & yF.flags ? yF.root.isDistributive && yF.checkType === LF : 137363456 & yF.flags ? QF(yF.types, FF) : 8388608 & yF.flags ? FF(yF.objectType) && FF(yF.indexType) : 33554432 & yF.flags ? FF(yF.baseType) && FF(yF.constraint … [truncated]
+               return !!(470810623 & eI.flags) || (16777216 & eI.flags ? eI.root.isDistributive && eI.checkType === LI : 137363456 & eI.flags ? pI(eI.types, II) : 8388608 & eI.flags ? II(eI.objectType) && II(eI.indexType) : 33554432 & eI.flags ? II(eI.baseType) && II(eI.constraint … [truncated]
```

#### 495. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L45172` → after: `L45172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R45172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L45172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L45172) · [Before (L45172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L45172)

```diff
-           return vM(FF = Xe(FF)) ? JM(VR(FF.baseType, LF)) : FR(FF, LF) ? la(FF, LF) : 1048576 & FF.flags ? ha(PF(FF.types, (FF => VR(FF, LF)))) : 2097152 & FF.flags ? Pa(PF(FF.types, (FF => VR(FF, LF)))) : 32 & rR(FF) ? Oa(FF, LF) : FF === Iy ? Iy : 2 & FF.flags ? GE : 131073 &  … [truncated]
+           return zz(II = lJ(II)) ? Jz(Sw(II.baseType, LI)) : Aw(II, LI) ? gC(II, LI) : 1048576 & II.flags ? xC(nI(II.types, (II => Sw(II, LI)))) : 2097152 & II.flags ? MC(nI(II.types, (II => Sw(II, LI)))) : 32 & vw(II) ? PC(II, LI) : II === Oe ? Oe : 2 & II.flags ? cA : 131073 &  … [truncated]
```

#### 496. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L45206` → after: `L45206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R45206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L45206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L45206) · [Before (L45206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L45206)

```diff
-           const ZF = `${YQ(EF)}|${PF(VF,(FF=>FF.length)).join(",")}|${VF.join("")}`;
+           const KI = `${bp(AI)}|${nI(XI,(II=>II.length)).join(",")}|${XI.join("")}`;
```

#### 497. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L45226` → after: `L45226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R45226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L45226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L45226) · [Before (L45226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L45226)

```diff
-                 return ["" === LF[0] ? LF : [LF[0].charAt(0).toUpperCase() + LF[0].slice(1), ...LF.slice(1)], "" === LF[0] ? [uR(FF, yF[0]), ...yF.slice(1)] : yF];
+                 return ["" === LI[0] ? LI : [LI[0].charAt(0).toUpperCase() + LI[0].slice(1), ...LI.slice(1)], "" === LI[0] ? [yw(II, eI[0]), ...eI.slice(1)] : eI];
```

#### 498. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L45228` → after: `L45228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R45228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L45228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L45228) · [Before (L45228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L45228)

```diff
-                 return ["" === LF[0] ? LF : [LF[0].charAt(0).toLowerCase() + LF[0].slice(1), ...LF.slice(1)], "" === LF[0] ? [uR(FF, yF[0]), ...yF.slice(1)] : yF]
+                 return ["" === LI[0] ? LI : [LI[0].charAt(0).toLowerCase() + LI[0].slice(1), ...LI.slice(1)], "" === LI[0] ? [yw(II, eI[0]), ...eI.slice(1)] : eI]
```

#### 499. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L45231` → after: `L45231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R45231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L45231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L45231) · [Before (L45231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L45231)

```diff
-           }(FF, LF.texts, LF.types)) : 268435456 & LF.flags && FF === LF.symbol ? LF : 268435461 & LF.flags || tR(LF) ? CR(FF, LF) : aR(LF) ? CR(FF, ZR(["", ""], [LF])) : LF
+           }(II, LI.texts, LI.types)) : 268435456 & LI.flags && II === LI.symbol ? LI : 268435461 & LI.flags || Dw(LI) ? Bw(II, LI) : sw(LI) ? Bw(II, Gw(["", ""], [LI])) : LI
```

#### 500. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L45249` → after: `L45249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R45249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L45249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/362.js#L45249) · [Before (L45249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/362.js#L45249)

```diff
-           const yF = `${ds(FF)},${wa(LF)}`;
+           const eI = `${oY(II)},${mC(LI)}`;
```
