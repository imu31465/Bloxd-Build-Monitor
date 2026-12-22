# Changed — Bundle Modifications Report (Part 092 / 134)

- **Updated at**: `2026-12-23T02:24 JST`
- **Part**: `92 / 134` (**400** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 091](part-091.md) · [Part 093 →](part-093.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (n07lhx.7a0e17e6 → txy4so.c1788b14 · continued)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (747 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90)

#### 88. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L901-L902` → after: `L867-L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L867-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L867-L868) · [Before (L901-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L901-L902)

```diff
-     var Pk = Gk(4290),
-       Lk = Gk(68);
+     var RF = yF(4271),
+       qF = yF(70);
```

#### 89. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L962-L964` → after: `L928-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L928-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L928-L930) · [Before (L962-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L962-L964)

```diff
-         dk = kk => kk < 10 ? `0${kk}` : String(kk),
-         Zk = mk ? `.${Qk}` : "";
-       return Jk > 0 ? `${Jk}:${dk(Hk)}:${dk(ck)}${Zk}` : `${Hk}:${dk(ck)}${Zk}`
+         HF = FF => FF < 10 ? `0${FF}` : String(FF),
+         NF = LF ? `.${EF}` : "";
+       return uF > 0 ? `${uF}:${HF(pF)}:${HF(UF)}${NF}` : `${pF}:${HF(UF)}${NF}`
```

#### 90. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1035-L1040` → after: `L1001-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1001-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1001-L1006) · [Before (L1035-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1035-L1040)

```diff
-     var Wk = Gk(767);
-     var Vk = Gk(13324);
-     var zk = Gk(65300),
-       Ak = Gk(4287),
-       yk = Gk(27),
-       Fk = Gk(12999);
+     var sF = yF(727);
+     var SF = yF(13290);
+     var lF = yF(65265),
+       OF = yF(4263),
+       jF = yF(22),
+       YF = yF(12980);
```

#### 91. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1270` → after: `L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1236) · [Before (L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1270)

```diff
-       return `rgb(${qm[kk].join(", ")})`
+       return `rgb(${QL[FF].join(", ")})`
```

#### 92. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1276` → after: `L1242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1242) · [Before (L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1276)

```diff
-       for (const [hk, ck] of Object.entries(Gk)) Qk[hk] = "string" === typeof ck ? ck : kk(ck.translationKey);
+       for (const [VF, UF] of Object.entries(yF)) EF[VF] = "string" === typeof UF ? UF : FF(UF.translationKey);
```

#### 93. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1324` → after: `L1290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1290) · [Before (L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1324)

```diff
-           kind: null === this.followUp ? Hk : "step",
+           kind: null === this.followUp ? pF : "step",
```

#### 94. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1332` → after: `L1298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1298) · [Before (L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1332)

```diff
-           iconItem: null !== (ck = null === jk || void 0 === jk ? void 0 : jk.step.questIconItem) && void 0 !== ck ? ck : null,
+           iconItem: null !== (UF = null === rF || void 0 === rF ? void 0 : rF.step.questIconItem) && void 0 !== UF ? UF : null,
```

#### 95. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1350` → after: `L1316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1316) · [Before (L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1350)

```diff
-           title: mk(`skyblockGame:${Qk}`),
+           title: LF(`skyblockGame:${EF}`),
```

#### 96. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1354` → after: `L1320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1320) · [Before (L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1354)

```diff
-           description: xk.percent === Hk.percent ? null : mk(`${Hk.translationKey}Change`, {
+           description: ZF.percent === pF.percent ? null : LF(`${pF.translationKey}Change`, {
```

#### 97. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1428` → after: `L1394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1394) · [Before (L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1428)

```diff
-         null === kk || this.held ? this.advance() : (this.followUp = kk, this.token++, this.shownAt = this.now(), this.expiresAt = null !== mk && void 0 !== mk ? mk : this.shownAt + this.durationMs())
+         null === FF || this.held ? this.advance() : (this.followUp = FF, this.token++, this.shownAt = this.now(), this.expiresAt = null !== LF && void 0 !== LF ? LF : this.shownAt + this.durationMs())
```

#### 98. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1440` → after: `L1406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1406) · [Before (L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1440)

```diff
-           ck = null !== (mk = null === hk || void 0 === hk ? void 0 : hk.subquests.find((kk => "ready" === kk.status))) && void 0 !== mk ? mk : null === hk || void 0 === hk ? void 0 : hk.subquests.find((kk => "active" === kk.status));
+           UF = null !== (LF = null === VF || void 0 === VF ? void 0 : VF.subquests.find((FF => "ready" === FF.status))) && void 0 !== LF ? LF : null === VF || void 0 === VF ? void 0 : VF.subquests.find((FF => "active" === FF.status));
```

#### 99. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1453` → after: `L1419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1419) · [Before (L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1453)

```diff
-         this.current = this.held ? null : null !== (kk = this.pending.shift()) && void 0 !== kk ? kk : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.quest … [truncated]
+         this.current = this.held ? null : null !== (FF = this.pending.shift()) && void 0 !== FF ? FF : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.quest … [truncated]
```

#### 100. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1464-L1467` → after: `L1430-L1433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1430-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1430-L1433) · [Before (L1464-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1464-L1467)

```diff
-     var im = Gk(65756),
-       Im = Gk(65815),
-       Tm = Gk(65537),
-       Sm = Gk(3938);
+     var gL = yF(65696),
+       fL = yF(65751),
+       tL = yF(65486),
+       XL = yF(3901);
```

#### 101. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1477` → after: `L1443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1443) · [Before (L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1477)

```diff
-       const mk = new Sm.f(kk);
+       const LF = new XL.g(FF);
```

#### 102. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1516` → after: `L1482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1482) · [Before (L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1516)

```diff
-         ck.push(`${(50+dk*Hk).toFixed(2)} ${(50+dk*Jk).toFixed(2)}`)
+         UF.push(`${(50+HF*pF).toFixed(2)} ${(50+HF*uF).toFixed(2)}`)
```

#### 103. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1518` → after: `L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1484) · [Before (L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1518)

```diff
-       return `M${ck.join("L")}Z`
+       return `M${UF.join("L")}Z`
```

#### 104. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1520-L1521` → after: `L1486-L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1486-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1486-L1487) · [Before (L1520-L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1520-L1521)

```diff
-     var wm = Gk(4513);
-     const Em = `${Gk(13034).y}, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer`;
+     var IL = yF(4492);
+     const DL = `${yF(13025).w}, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer`;
```

#### 105. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1543` → after: `L1509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1509) · [Before (L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1543)

```diff
-         }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.Xe = !1, this.mountCompass = kk => {
+         }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.yJ = !1, this.mountCompass = FF => {
```

#### 106. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1545` → after: `L1511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1511) · [Before (L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1545)

```diff
-           if (null === (mk = this.stopLayout) || void 0 === mk || mk.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !kk || this.Xe) return;
+           if (null === (LF = this.stopLayout) || void 0 === LF || LF.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !FF || this.yJ) return;
```

#### 107. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1556` → after: `L1522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1522) · [Before (L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1556)

```diff
-           const Qk = (0, Tm.c)(Em, [kk], this.layout);
+           const EF = (0, tL.e)(DL, [FF], this.layout);
```

#### 108. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1561` → after: `L1527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1527) · [Before (L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1561)

```diff
-           this.terrain = this.Xe ? null : kk, this.render(this.frame)
+           this.terrain = this.yJ ? null : FF, this.render(this.frame)
```

#### 109. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1567` → after: `L1533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1533) · [Before (L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1567)

```diff
-           this.player = this.Xe ? null : kk, this.render(this.frame)
+           this.player = this.yJ ? null : FF, this.render(this.frame)
```

#### 110. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1570` → after: `L1536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1536) · [Before (L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1570)

```diff
-           if (null === (mk = this.stopWaypoint) || void 0 === mk || mk.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !kk || this.Xe) return;
+           if (null === (LF = this.stopWaypoint) || void 0 === LF || LF.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !FF || this.yJ) return;
```

#### 111. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1572` → after: `L1538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1538) · [Before (L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1572)

```diff
-           Qk.replaceChildren((0, Im.b)("quest")), this.markerIcon = "quest", this.waypoint = {
+           EF.replaceChildren((0, fL.c)("quest")), this.markerIcon = "quest", this.waypoint = {
```

#### 112. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1609` → after: `L1575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1575) · [Before (L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1609)

```diff
-           if (null === (mk = this.stopWaypointOrigin) || void 0 === mk || mk.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = kk && !this.Xe ? Number(kk.dataset.notificationToken) : null, kk && !this.Xe && !(0, wm.c)()) {
+           if (null === (LF = this.stopWaypointOrigin) || void 0 === LF || LF.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = FF && !this.yJ ? Number(FF.dataset.notificationToken) : null, FF && !this.yJ && !(0, IL.b)()) {
```

#### 113. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1638` → after: `L1604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1604) · [Before (L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1638)

```diff
-               return (null !== (mk = kk.querySelector(".MiddleTextTop")) && void 0 !== mk ? mk : kk).getBoundingClientRect()
+               return (null !== (LF = FF.querySelector(".MiddleTextTop")) && void 0 !== LF ? LF : FF).getBoundingClientRect()
```

#### 114. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1651` → after: `L1617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1617) · [Before (L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1651)

```diff
-                 dk = `${Zk}px`, Jk = kk;
+                 HF = `${NF}px`, uF = FF;
```

#### 115. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1668` → after: `L1634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1634) · [Before (L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1668)

```diff
-           kk.style.top = `${Jk}px`, this.compassSize.trackHalfWidth !== jk && this.render(this.frame)
+           FF.style.top = `${uF}px`, this.compassSize.trackHalfWidth !== rF && this.render(this.frame)
```

#### 116. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1672` → after: `L1638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1638) · [Before (L1672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1672)

```diff
-         this.searchAreas[kk] = this.Xe ? null : mk, this.render(this.frame)
+         this.searchAreas[FF] = this.yJ ? null : LF, this.render(this.frame)
```

#### 117. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1675` → after: `L1641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1641) · [Before (L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1675)

```diff
-         if (this.Xe) return;
+         if (this.yJ) return;
```

#### 118. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1687` → after: `L1653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1653) · [Before (L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1687)

```diff
-             xk || (xk = document.createElement("span"), xk.className = "SkyblockCompassMarker", this.markers.set(Qk.id, xk), this.compass.track.appendChild(xk)), xk.dataset.icon !== Qk.icon && (xk.dataset.icon = Qk.icon, xk.replaceChildren((0, Im.b)(Qk.icon))), xk.style.color = n … [truncated]
+             ZF || (ZF = document.createElement("span"), ZF.className = "SkyblockCompassMarker", this.markers.set(EF.id, ZF), this.compass.track.appendChild(ZF)), ZF.dataset.icon !== EF.icon && (ZF.dataset.icon = EF.icon, ZF.replaceChildren((0, fL.c)(EF.icon))), ZF.style.color = n … [truncated]
```

#### 119. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1703-L1704` → after: `L1669-L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1669-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1669-L1670) · [Before (L1703-L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1703-L1704)

```diff
-             Gk.style.left = `${mk.left}%`, Gk.style.top = `${mk.top}%`, Gk.style.width = `${mk.width}%`, Gk.style.height = `${mk.height}%`
-           } if (this.player && (Om(this.player, !(null !== kk && void 0 !== kk && kk.player) || kk.player.hidden), null !== kk && void 0 !== kk && kk.player && (this.player.style.left = `${kk.player.left}%`, this.player.style.top = `${kk.player.top}%`, this.player.style.setProper … [truncated]
+             yF.style.left = `${LF.left}%`, yF.style.top = `${LF.top}%`, yF.style.width = `${LF.width}%`, yF.style.height = `${LF.height}%`
+           } if (this.player && (KL(this.player, !(null !== FF && void 0 !== FF && FF.player) || FF.player.hidden), null !== FF && void 0 !== FF && FF.player && (this.player.style.left = `${FF.player.left}%`, this.player.style.top = `${FF.player.top}%`, this.player.style.setProper … [truncated]
```

#### 120. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1736` → after: `L1702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1702) · [Before (L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1736)

```diff
-               jk = (0, im.e)(Jk, mk, this.viewport),
+               rF = (0, gL.d)(uF, LF, this.viewport),
```

#### 121. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1738-L1740` → after: `L1704-L1706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1704-L1706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1704-L1706) · [Before (L1738-L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1738-L1740)

```diff
-               nk = dk < 1 ? Zk.x + (jk.x - Zk.x) * Mk : jk.x,
-               ek = dk < 1 ? Zk.y + (jk.y - Zk.y) * Mk : jk.y;
-             Gk.style.translate = `${nk}vw ${ek}vh`, Qk.style.clipPath = `inset(${mk.top}px ${mk.x}px ${mk.bottom}px)`, Om(hk, dk < 1 || !kk.waypoint.text), hk.style.opacity = String(1 - kk.waypoint.nearness), kk.waypoint.text && (hk.style.translate = `${kk.waypoint.text.x}vw ${kk … [truncated]
+               CF = HF < 1 ? NF.x + (rF.x - NF.x) * AF : rF.x,
+               JF = HF < 1 ? NF.y + (rF.y - NF.y) * AF : rF.y;
+             yF.style.translate = `${CF}vw ${JF}vh`, EF.style.clipPath = `inset(${LF.top}px ${LF.x}px ${LF.bottom}px)`, KL(VF, HF < 1 || !FF.waypoint.text), VF.style.opacity = String(1 - FF.waypoint.nearness), FF.waypoint.text && (VF.style.translate = `${FF.waypoint.text.x}vw ${FF … [truncated]
```

#### 122. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1749` → after: `L1715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1715) · [Before (L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1749)

```diff
-         }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.Xe = !0
+         }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.yJ = !0
```

#### 123. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1758` → after: `L1724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1724) · [Before (L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1758)

```diff
-     var tm = Gk(65974);
+     var hL = yF(65926);
```

#### 124. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1765` → after: `L1731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1731) · [Before (L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1765)

```diff
-         this.map = kk, this.quests = mk, this.compass = Gk, this.display = new Ym, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.Xe = !1, this.snapshot = null, this.texts = new Map, this.translate = Qk
+         this.map = FF, this.quests = LF, this.compass = yF, this.display = new WL, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.yJ = !1, this.snapshot = null, this.texts = new Map, this.translate = EF
```

#### 125. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1771` → after: `L1737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1737) · [Before (L1771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1771)

```diff
-         const Gk = void 0 === mk ? kk : `${kk} ${mk}`;
+         const yF = void 0 === LF ? FF : `${FF} ${LF}`;
```

#### 126. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1781` → after: `L1747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1747) · [Before (L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1781)

```diff
-         if (this.Xe) return;
+         if (this.yJ) return;
```

#### 127. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1822` → after: `L1788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1788) · [Before (L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1822)

```diff
-             return null !== (mk = kk.displayName) && void 0 !== mk ? mk : this.translateCached(kk.nameKey)
+             return null !== (LF = FF.displayName) && void 0 !== LF ? LF : this.translateCached(FF.nameKey)
```

#### 128. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1833` → after: `L1799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1799) · [Before (L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1833)

```diff
-               cardinals: tm.e.map((kk => {
+               cardinals: hL.c.map((FF => {
```

#### 129. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1838` → after: `L1804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1804) · [Before (L1838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1838)

```diff
-                 const Qk = ek(Mk.d.computeShortestRotation(hk, Gk), xk);
+                 const EF = JF(AF.b.computeShortestRotation(VF, yF), ZF);
```

#### 130. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1841` → after: `L1807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1807) · [Before (L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1841)

```diff
-                   left: null !== Qk && void 0 !== Qk ? Qk : 0,
+                   left: null !== EF && void 0 !== EF ? EF : 0,
```

#### 131. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1845` → after: `L1811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1811) · [Before (L1845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1845)

```diff
-               label: dk ? `${Zk(dk)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",Ck(dk.distance,this.locale))}` : ""
+               label: HF ? `${NF(HF)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",wF(HF.distance,this.locale))}` : ""
```

#### 132. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1858` → after: `L1824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1824) · [Before (L1858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1858)

```diff
-             } = (0, ck.h)(mk, Gk, hk, Qk.background.bounds);
+             } = (0, UF.g)(LF, yF, VF, EF.background.bounds);
```

#### 133. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1863` → after: `L1829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1829) · [Before (L1863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1863)

```diff
-           const [Jk, dk] = (0, ck.d)(mk, Gk, Qk.background.bounds);
+           const [uF, HF] = (0, UF.e)(LF, yF, EF.background.bounds);
```

#### 134. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1877` → after: `L1843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1843) · [Before (L1877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1877)

```diff
-           } = Qk.background, [mk, Gk] = (0, ck.d)(nk.position[0] - Qk.mapOrigin[0], nk.position[2] - Qk.mapOrigin[2], kk);
+           } = EF.background, [LF, yF] = (0, UF.e)(CF.position[0] - EF.mapOrigin[0], CF.position[2] - EF.mapOrigin[2], FF);
```

#### 135. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1910` → after: `L1876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1876) · [Before (L1910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1910)

```diff
-         this.Xe = !0, this.snapshot = null, this.display.dispose()
+         this.yJ = !0, this.snapshot = null, this.display.dispose()
```

#### 136. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1937-L1938` → after: `L1903-L1904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1903-L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1903-L1904) · [Before (L1937-L1938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1937-L1938)

```diff
-           label: this.translate(`skyblockGame:${kk}`),
-           description: this.translate(`skyblockGame:${kk}Description`)
+           label: this.translate(`skyblockGame:${FF}`),
+           description: this.translate(`skyblockGame:${FF}Description`)
```

#### 137. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1958` → after: `L1924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1924) · [Before (L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1958)

```diff
-         }), mk("skyblockGame:noYoungCropXp")] : Object.entries("mining" === kk ? Um : lm).map((kk => {
+         }), LF("skyblockGame:noYoungCropXp")] : Object.entries("mining" === FF ? GL : bL).map((FF => {
```

#### 138. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1976` → after: `L1942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1942) · [Before (L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1976)

```diff
-         if (!this.Xe) {
+         if (!this.yJ) {
```

#### 139. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2002` → after: `L1968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1968) · [Before (L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2002)

```diff
-         if (!this.progress || this.Xe || Gk) return;
+         if (!this.progress || this.yJ || yF) return;
```

#### 140. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2005` → after: `L1971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1971) · [Before (L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2005)

```diff
-           return "Air" === mk || mk === `Barkless ${kk}` ? Object.hasOwn(em, Gk) ? {
+           return "Air" === LF || LF === `Barkless ${FF}` ? Object.hasOwn(CL, yF) ? {
```

#### 141. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2038` → after: `L2004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2004) · [Before (L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2038)

```diff
-         if (this.Xe) return;
+         if (this.yJ) return;
```

#### 142. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2055` → after: `L2021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2021) · [Before (L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2055)

```diff
-           levelUpToken: null !== hk && void 0 !== hk ? hk : xk
+           levelUpToken: null !== VF && void 0 !== VF ? VF : ZF
```

#### 143. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2101` → after: `L2067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2067) · [Before (L2101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2101)

```diff
-           detail: null !== (kk = Qk.find((kk => kk.selected))) && void 0 !== kk ? kk : null,
+           detail: null !== (FF = EF.find((FF => FF.selected))) && void 0 !== FF ? FF : null,
```

#### 144. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2108` → after: `L2074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2074) · [Before (L2108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2108)

```diff
-             levelUpToken: null !== (mk = null === (Gk = this.recent) || void 0 === Gk ? void 0 : Gk.levelUpToken) && void 0 !== mk ? mk : null,
+             levelUpToken: null !== (LF = null === (yF = this.recent) || void 0 === yF ? void 0 : yF.levelUpToken) && void 0 !== LF ? LF : null,
```

#### 145. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2142` → after: `L2108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2108) · [Before (L2142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2142)

```diff
-           this.selected = null !== (kk = null === (mk = this.authoritative) || void 0 === mk ? void 0 : mk.trackedQuestId) && void 0 !== kk ? kk : null, this.show()
+           this.selected = null !== (FF = null === (LF = this.authoritative) || void 0 === LF ? void 0 : LF.trackedQuestId) && void 0 !== FF ? FF : null, this.show()
```

#### 146. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2149` → after: `L2115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2115) · [Before (L2149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2149)

```diff
-           !this.Xe && null !== kk && void 0 !== kk && kk.canTrack && (this.trackReplyDeadline = this.now() + Qk.c, this.requestTracking(kk.id), this.emit())
+           !this.yJ && null !== FF && void 0 !== FF && FF.canTrack && (this.trackReplyDeadline = this.now() + EF.c, this.requestTracking(FF.id), this.emit())
```

#### 147. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2158` → after: `L2124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2124) · [Before (L2158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2158)

```diff
-         return null !== (kk = null === (mk = this.authoritative) || void 0 === mk ? void 0 : mk.trackedQuestId) && void 0 !== kk ? kk : null
+         return null !== (FF = null === (LF = this.authoritative) || void 0 === LF ? void 0 : LF.trackedQuestId) && void 0 !== FF ? FF : null
```

#### 148. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2161` → after: `L2127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2127) · [Before (L2161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2161)

```diff
-         !this.Xe && this.notifications.enqueue(kk) && this.emitNotification()
+         !this.yJ && this.notifications.enqueue(FF) && this.emitNotification()
```

#### 149. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2168-L2169` → after: `L2134-L2135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2134-L2135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2134-L2135) · [Before (L2168-L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2168-L2169)

```diff
-         if (this.Xe) return;
-         this.notifications.kM() && this.emitNotification();
+         if (this.yJ) return;
+         this.notifications.Kr() && this.emitNotification();
```

#### 150. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2180` → after: `L2146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2146) · [Before (L2180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2180)

```diff
-         if (!this.Xe)
+         if (!this.yJ)
```

#### 151. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2192-L2194` → after: `L2158-L2160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2158-L2160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2158-L2160) · [Before (L2192-L2194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2192-L2194)

```diff
-             params: null !== (mk = kk.npcNoteParams) && void 0 !== mk ? mk : {},
-             nameKeys: null !== (Gk = kk.npcNoteNameKeys) && void 0 !== Gk ? Gk : {},
-             iconItem: null !== (Qk = kk.npcNoteIconItem) && void 0 !== Qk ? Qk : null
+             params: null !== (LF = FF.npcNoteParams) && void 0 !== LF ? LF : {},
+             nameKeys: null !== (yF = FF.npcNoteNameKeys) && void 0 !== yF ? yF : {},
+             iconItem: null !== (EF = FF.npcNoteIconItem) && void 0 !== EF ? EF : null
```

#### 152. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2203` → after: `L2169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2169) · [Before (L2203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2203)

```diff
-           this.authoritative = kk.snapshot, this.notifications.kM() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
+           this.authoritative = FF.snapshot, this.notifications.Kr() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
```

#### 153. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2212` → after: `L2178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2178) · [Before (L2212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2212)

```diff
-         this.Xe || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
+         this.yJ || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
```

#### 154. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2216` → after: `L2182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2182) · [Before (L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2216)

```diff
-         return null !== (kk = this.translateWithIcons) && void 0 !== kk ? kk : this.translate
+         return null !== (FF = this.translateWithIcons) && void 0 !== FF ? FF : this.translate
```

#### 155. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2247-L2248` → after: `L2213-L2214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2213-L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2213-L2214) · [Before (L2247-L2248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2247-L2248)

```diff
-           finished: new Set([...null !== (Gk = null === Jk || void 0 === Jk ? void 0 : Jk.finished) && void 0 !== Gk ? Gk : [], ...xk]),
-           unlocked: new Set([...null !== (Qk = null === Jk || void 0 === Jk ? void 0 : Jk.unlocked) && void 0 !== Qk ? Qk : [], ...Hk])
+           finished: new Set([...null !== (yF = null === uF || void 0 === uF ? void 0 : uF.finished) && void 0 !== yF ? yF : [], ...ZF]),
+           unlocked: new Set([...null !== (EF = null === uF || void 0 === uF ? void 0 : uF.unlocked) && void 0 !== EF ? EF : [], ...pF])
```

#### 156. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2258` → after: `L2224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2224) · [Before (L2258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2258)

```diff
-             const Zk = null !== (Gk = mk.handInNpcName) && void 0 !== Gk ? Gk : kk.giverName,
+             const NF = null !== (yF = LF.handInNpcName) && void 0 !== yF ? yF : FF.giverName,
```

#### 157. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2280` → after: `L2246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2246) · [Before (L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2280)

```diff
-               iconItem: nk && null !== (Qk = mk.questIconItem) && void 0 !== Qk ? Qk : null,
+               iconItem: CF && null !== (EF = LF.questIconItem) && void 0 !== EF ? EF : null,
```

#### 158. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2301` → after: `L2267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2267) · [Before (L2301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2301)

```diff
-           focusStep: null !== (Qk = Hk.find((kk => null !== kk.barPercent))) && void 0 !== Qk ? Qk : null,
+           focusStep: null !== (EF = pF.find((FF => null !== FF.barPercent))) && void 0 !== EF ? EF : null,
```

#### 159. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2310` → after: `L2276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2276) · [Before (L2310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2310)

```diff
-         const Zk = [...null !== (kk = null === (mk = this.authoritative) || void 0 === mk ? void 0 : mk.active) && void 0 !== kk ? kk : [], ...null !== (Gk = null === (Qk = this.authoritative) || void 0 === Qk ? void 0 : Qk.completed) && void 0 !== Gk ? Gk : []];
+         const NF = [...null !== (FF = null === (LF = this.authoritative) || void 0 === LF ? void 0 : LF.active) && void 0 !== FF ? FF : [], ...null !== (yF = null === (EF = this.authoritative) || void 0 === EF ? void 0 : EF.completed) && void 0 !== yF ? yF : []];
```

#### 160. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2312-L2313` → after: `L2278-L2279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2278-L2279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2278-L2279) · [Before (L2312-L2313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2312-L2313)

```diff
-         Zk.some((kk => kk.id === this.selected)) || (this.selected = null !== (jk = null !== (Mk = null === (nk = this.authoritative) || void 0 === nk ? void 0 : nk.trackedQuestId) && void 0 !== Mk ? Mk : null === (ek = Zk[0]) || void 0 === ek ? void 0 : ek.id) && void 0 !== jk ? … [truncated]
-         const Xk = null !== (hk = null === (ck = this.authoritative) || void 0 === ck ? void 0 : ck.active.map((kk => this.entry(kk, !1)))) && void 0 !== hk ? hk : [];
+         NF.some((FF => FF.id === this.selected)) || (this.selected = null !== (rF = null !== (AF = null === (CF = this.authoritative) || void 0 === CF ? void 0 : CF.trackedQuestId) && void 0 !== AF ? AF : null === (JF = NF[0]) || void 0 === JF ? void 0 : JF.id) && void 0 !== rF ? … [truncated]
+         const GF = null !== (VF = null === (UF = this.authoritative) || void 0 === UF ? void 0 : UF.active.map((FF => this.entry(FF, !1)))) && void 0 !== VF ? VF : [];
```

#### 161. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2315` → after: `L2281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2281) · [Before (L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2315)

```diff
-         const Uk = null !== (xk = null === (Hk = this.authoritative) || void 0 === Hk ? void 0 : Hk.completed.map((kk => this.entry(kk, !0)))) && void 0 !== xk ? xk : [];
+         const eF = null !== (ZF = null === (pF = this.authoritative) || void 0 === pF ? void 0 : pF.completed.map((FF => this.entry(FF, !0)))) && void 0 !== ZF ? ZF : [];
```

#### 162. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2322-L2323` → after: `L2288-L2289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2288-L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2288-L2289) · [Before (L2322-L2323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2322-L2323)

```diff
-           detail: null !== (Jk = [...Xk, ...Uk].find((kk => kk.selected))) && void 0 !== Jk ? Jk : null,
-           tracked: null !== (dk = Xk.find((kk => kk.tracked))) && void 0 !== dk ? dk : null,
+           detail: null !== (uF = [...GF, ...eF].find((FF => FF.selected))) && void 0 !== uF ? uF : null,
+           tracked: null !== (HF = GF.find((FF => FF.tracked))) && void 0 !== HF ? HF : null,
```

#### 163. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2333` → after: `L2299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2299) · [Before (L2333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2333)

```diff
-       return null !== (mk = null === kk || void 0 === kk ? void 0 : kk.active.find((mk => mk.id === kk.trackedQuestId))) && void 0 !== mk ? mk : null
+       return null !== (LF = null === FF || void 0 === FF ? void 0 : FF.active.find((LF => LF.id === FF.trackedQuestId))) && void 0 !== LF ? LF : null
```

#### 164. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2364` → after: `L2330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2330) · [Before (L2364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2364)

```diff
-         if (!this.Xe) return "open" === kk.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== kk.kind ? "snapshot" === kk.kind && (this.authoritative = kk.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (mk = null === (Gk = this.p … [truncated]
+         if (!this.yJ) return "open" === FF.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== FF.kind ? "snapshot" === FF.kind && (this.authoritative = FF.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (LF = null === (yF = this.p … [truncated]
```

#### 165. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2375` → after: `L2341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2341) · [Before (L2375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2375)

```diff
-         void 0 !== Gk ? this.open && this.pickerDungeonId === kk || (this.pickerDungeonId = kk, this.pageIndex = Math.max(0, Gk.difficulties.findLastIndex((kk => null !== kk.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknow … [truncated]
+         void 0 !== yF ? this.open && this.pickerDungeonId === FF || (this.pickerDungeonId = FF, this.pageIndex = Math.max(0, yF.difficulties.findLastIndex((FF => null !== FF.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknow … [truncated]
```

#### 166. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2379` → after: `L2345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2345) · [Before (L2379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2379)

```diff
-         const Qk = null !== (mk = null === (Gk = this.pickerEntry()) || void 0 === Gk ? void 0 : Gk.difficulties.length) && void 0 !== mk ? mk : 0;
+         const EF = null !== (LF = null === (yF = this.pickerEntry()) || void 0 === yF ? void 0 : yF.difficulties.length) && void 0 !== LF ? LF : 0;
```

#### 167. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2384` → after: `L2350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2350) · [Before (L2384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2384)

```diff
-         return null !== (kk = null === (mk = this.authoritative) || void 0 === mk ? void 0 : mk.dungeons.find((kk => kk.id === this.pickerDungeonId))) && void 0 !== kk ? kk : null
+         return null !== (FF = null === (LF = this.authoritative) || void 0 === LF ? void 0 : LF.dungeons.find((FF => FF.id === this.pickerDungeonId))) && void 0 !== FF ? FF : null
```

#### 168. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2410` → after: `L2376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2376) · [Before (L2410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2410)

```diff
-           beatenSummary: `${Gk} / ${mk.length}`,
+           beatenSummary: `${yF} / ${LF.length}`,
```

#### 169. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2425-L2428` → after: `L2391-L2394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2391-L2394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2391-L2394) · [Before (L2425-L2428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2425-L2428)

```diff
-             bossMobType: null !== (Qk = null === Hk || void 0 === Hk ? void 0 : Hk.bossMobType) && void 0 !== Qk ? Qk : null,
-             bossMobVariation: null !== (hk = null === Hk || void 0 === Hk ? void 0 : Hk.bossMobVariation) && void 0 !== hk ? hk : null,
-             lockedHint: null !== (ck = null === Jk || void 0 === Jk ? void 0 : Jk.text) && void 0 !== ck ? ck : null,
-             lockedHintHighlight: null !== (xk = null === Jk || void 0 === Jk ? void 0 : Jk.highlight) && void 0 !== xk ? xk : null,
+             bossMobType: null !== (EF = null === pF || void 0 === pF ? void 0 : pF.bossMobType) && void 0 !== EF ? EF : null,
+             bossMobVariation: null !== (VF = null === pF || void 0 === pF ? void 0 : pF.bossMobVariation) && void 0 !== VF ? VF : null,
+             lockedHint: null !== (UF = null === uF || void 0 === uF ? void 0 : uF.text) && void 0 !== UF ? UF : null,
+             lockedHintHighlight: null !== (ZF = null === uF || void 0 === uF ? void 0 : uF.highlight) && void 0 !== ZF ? ZF : null,
```

#### 170. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2452-L2453` → after: `L2418-L2419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2418-L2419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2418-L2419) · [Before (L2452-L2453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2452-L2453)

```diff
-         const ck = null !== (Gk = null === (Qk = this.authoritative) || void 0 === Qk ? void 0 : Qk.dungeons) && void 0 !== Gk ? Gk : [],
-           xk = mk > 0 ? kk : null !== (hk = ck[ck.indexOf(kk) - 1]) && void 0 !== hk ? hk : null,
+         const UF = null !== (yF = null === (EF = this.authoritative) || void 0 === EF ? void 0 : EF.dungeons) && void 0 !== yF ? yF : [],
+           ZF = LF > 0 ? FF : null !== (VF = UF[UF.indexOf(FF) - 1]) && void 0 !== VF ? VF : null,
```

#### 171. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2507` → after: `L2473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2473) · [Before (L2507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2507)

```diff
-         const Qk = null !== (kk = null === (mk = this.authoritative) || void 0 === mk ? void 0 : mk.dungeons) && void 0 !== kk ? kk : [];
+         const EF = null !== (FF = null === (LF = this.authoritative) || void 0 === LF ? void 0 : LF.dungeons) && void 0 !== FF ? FF : [];
```

#### 172. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2509` → after: `L2475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2475) · [Before (L2509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2509)

```diff
-         Qk.some((kk => kk.id === this.selected)) || (this.selected = null !== (hk = null === (ck = Qk[0]) || void 0 === ck ? void 0 : ck.id) && void 0 !== hk ? hk : null);
+         EF.some((FF => FF.id === this.selected)) || (this.selected = null !== (VF = null === (UF = EF[0]) || void 0 === UF ? void 0 : UF.id) && void 0 !== VF ? VF : null);
```

#### 173. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2515` → after: `L2481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2481) · [Before (L2515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2515)

```diff
-           detail: null !== (Gk = xk.find((kk => kk.selected))) && void 0 !== Gk ? Gk : null,
+           detail: null !== (yF = ZF.find((FF => FF.selected))) && void 0 !== yF ? yF : null,
```

#### 174. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2696` → after: `L2662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2662) · [Before (L2696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2696)

```diff
-       for (const [kk, mk] of Object.entries(null !== (XG = YH.blocks) && void 0 !== XG ? XG : {})) {
+       for (const [FF, LF] of Object.entries(null !== (Cy = Kp.blocks) && void 0 !== Cy ? Cy : {})) {
```

#### 175. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2703` → after: `L2669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2669) · [Before (L2703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2703)

```diff
-       for (const kk of null !== (UG = YH.drops) && void 0 !== UG ? UG : []) {
+       for (const FF of null !== (Jy = Kp.drops) && void 0 !== Jy ? Jy : []) {
```

#### 176. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2741` → after: `L2707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2707) · [Before (L2741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2741)

```diff
-         if (!this.Xe)
+         if (!this.yJ)
```

#### 177. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2771` → after: `L2737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2737) · [Before (L2771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2771)

```diff
-           detail: null !== (kk = mk.find((kk => kk.selected))) && void 0 !== kk ? kk : null,
+           detail: null !== (FF = LF.find((FF => FF.selected))) && void 0 !== FF ? FF : null,
```

#### 178. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2783` → after: `L2749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2749) · [Before (L2783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2783)

```diff
-           label: this.translate(`skyblockGame:${kk}`),
+           label: this.translate(`skyblockGame:${FF}`),
```

#### 179. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2794` → after: `L2760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2760) · [Before (L2794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2794)

```diff
-         const Qk = null !== (mk = this.counts.get(kk.id)) && void 0 !== mk ? mk : 0,
+         const EF = null !== (LF = this.counts.get(FF.id)) && void 0 !== LF ? LF : 0,
```

#### 180. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2796` → after: `L2762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2762) · [Before (L2796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2796)

```diff
-           ck = null !== (Gk = kk.tiers[hk]) && void 0 !== Gk ? Gk : null,
+           UF = null !== (yF = FF.tiers[VF]) && void 0 !== yF ? yF : null,
```

#### 181. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2820` → after: `L2786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2786) · [Before (L2820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2820)

```diff
-           skill: this.translate(`skyblockGame:${kk.category}`)
+           skill: this.translate(`skyblockGame:${FF.category}`)
```

#### 182. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2830` → after: `L2796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2796) · [Before (L2830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2830)

```diff
-         return gG(kk, null !== (mk = this.counts.get(kk.id)) && void 0 !== mk ? mk : 0)
+         return Gy(FF, null !== (LF = this.counts.get(FF.id)) && void 0 !== LF ? LF : 0)
```

#### 183. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2844` → after: `L2810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2810) · [Before (L2844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2844)

```diff
-         this.Ij = kk, this.storage = mk, this.now = Gk, this.view = null, this.token = 0, this.hideTimer = null
+         this.Hr = FF, this.storage = LF, this.now = yF, this.view = null, this.token = 0, this.hideTimer = null
```

#### 184. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2866` → after: `L2832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2832) · [Before (L2866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2866)

```diff
-         "arrival" === (null === (mk = this.view) || void 0 === mk ? void 0 : mk.phase) && this.view.token === kk && (this.clearTimer(), this.view = null, this.Ij(null))
+         "arrival" === (null === (LF = this.view) || void 0 === LF ? void 0 : LF.phase) && this.view.token === FF && (this.clearTimer(), this.view = null, this.Hr(null))
```

#### 185. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2878-L2879` → after: `L2844-L2845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2844-L2845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2844-L2845) · [Before (L2878-L2879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2878-L2879)

```diff
-         }, this.Ij(this.view), this.hideTimer = setTimeout((() => {
-           this.hideTimer = null, this.view = null, this.Ij(null), null === ck || void 0 === ck || ck()
+         }, this.Hr(this.view), this.hideTimer = setTimeout((() => {
+           this.hideTimer = null, this.view = null, this.Hr(null), null === UF || void 0 === UF || UF()
```

#### 186. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2895` → after: `L2861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2861) · [Before (L2895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2895)

```diff
-         this.Ij = kk, this.isBusy = mk, this.holdQuestPopups = Gk, this.onHeldCoinsChanged = Qk, this.onCoinLanded = hk, this.onStarted = ck, this.onFinished = xk, this.onItemLanded = Hk, this.now = Jk, this.held = [], this.queue = [], this.playing = null, this.token = 0
+         this.Hr = FF, this.isBusy = LF, this.holdQuestPopups = yF, this.onHeldCoinsChanged = EF, this.onCoinLanded = VF, this.onStarted = UF, this.onFinished = ZF, this.onItemLanded = pF, this.now = uF, this.held = [], this.queue = [], this.playing = null, this.token = 0
```

#### 187. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2899` → after: `L2865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2865) · [Before (L2899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2899)

```diff
-         return null !== (kk = null === (mk = this.playing) || void 0 === mk ? void 0 : mk.view) && void 0 !== kk ? kk : null
+         return null !== (FF = null === (LF = this.playing) || void 0 === LF ? void 0 : LF.view) && void 0 !== FF ? FF : null
```

#### 188. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2905` → after: `L2871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2871) · [Before (L2905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2905)

```diff
-         return Gk - (null !== (kk = null === (mk = this.playing) || void 0 === mk ? void 0 : mk.released) && void 0 !== kk ? kk : 0)
+         return yF - (null !== (FF = null === (LF = this.playing) || void 0 === LF ? void 0 : LF.released) && void 0 !== FF ? FF : 0)
```

#### 189. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2908` → after: `L2874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2874) · [Before (L2908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2908)

```diff
-         "dailyRewardClaimed" !== kk.kind ? (this.queue.push(kk), this.kM()) : this.held.push({
+         "dailyRewardClaimed" !== FF.kind ? (this.queue.push(FF), this.Kr()) : this.held.push({
```

#### 190. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2932` → after: `L2898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2898) · [Before (L2932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2932)

```diff
-         null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.Ij(null)
+         null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.Hr(null)
```

#### 191. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2952` → after: `L2918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2918) · [Before (L2952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2952)

```diff
-         }, this.holdQuestPopups(!0), this.Ij(Gk), this.onStarted(Gk)
+         }, this.holdQuestPopups(!0), this.Hr(yF), this.onStarted(yF)
```

#### 192. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2955` → after: `L2921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2921) · [Before (L2955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2955)

```diff
-         this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.Ij(null), this.onHeldCoinsChanged(), this.onFinished()
+         this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.Hr(null), this.onHeldCoinsChanged(), this.onFinished()
```

#### 193. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2976` → after: `L2942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2942) · [Before (L2976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2976)

```diff
-         this.Ij = kk, this.isBusy = mk, this.onStarted = Gk, this.now = Qk, this.waiting = [], this.playing = null, this.token = 0, this.itemName = kk => kk
+         this.Hr = FF, this.isBusy = LF, this.onStarted = yF, this.now = EF, this.waiting = [], this.playing = null, this.token = 0, this.itemName = FF => FF
```

#### 194. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2980` → after: `L2946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2946) · [Before (L2980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2980)

```diff
-         return null !== (kk = null === (mk = this.playing) || void 0 === mk ? void 0 : mk.view) && void 0 !== kk ? kk : null
+         return null !== (FF = null === (LF = this.playing) || void 0 === LF ? void 0 : LF.view) && void 0 !== FF ? FF : null
```

#### 195. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2986` → after: `L2952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2952) · [Before (L2986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2986)

```diff
-         this.waiting.push(...kk.mailLetters), this.kM()
+         this.waiting.push(...FF.mailLetters), this.Kr()
```

#### 196. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2990` → after: `L2956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2956) · [Before (L2990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2990)

```diff
-         null !== this.playing && kk - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.Ij(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(kk)
+         null !== this.playing && FF - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.Hr(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(FF)
```

#### 197. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2993` → after: `L2959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2959) · [Before (L2993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2993)

```diff
-         this.playing = null, this.waiting = [], this.Ij(null)
+         this.playing = null, this.waiting = [], this.Hr(null)
```

#### 198. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3007` → after: `L2973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2973) · [Before (L3007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3007)

```diff
-         }, this.Ij(Gk), this.onStarted(Gk)
+         }, this.Hr(yF), this.onStarted(yF)
```

#### 199. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3017` → after: `L2983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2983) · [Before (L3017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3017)

```diff
-               label: null !== (mk = kk.mailItemLabel) && void 0 !== mk ? mk : this.itemName(kk.mailItemName)
+               label: null !== (LF = FF.mailItemLabel) && void 0 !== LF ? LF : this.itemName(FF.mailItemName)
```

#### 200. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3030` → after: `L2996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2996) · [Before (L3030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3030)

```diff
-       const mk = [`M ${kk[0].x} ${kk[0].y}`];
+       const LF = [`M ${FF[0].x} ${FF[0].y}`];
```

#### 201. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3033` → after: `L2999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2999) · [Before (L3033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3033)

```diff
-         mk.push(`Q ${kk[Qk].x} ${kk[Qk].y} ${(kk[Qk].x+Gk.x)/2} ${(kk[Qk].y+Gk.y)/2}`)
+         LF.push(`Q ${FF[EF].x} ${FF[EF].y} ${(FF[EF].x+yF.x)/2} ${(FF[EF].y+yF.y)/2}`)
```

#### 202. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3036` → after: `L3002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3002) · [Before (L3036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3036)

```diff
-       return mk.push(`L ${Gk.x} ${Gk.y}`), mk.join(" ")
+       return LF.push(`L ${yF.x} ${yF.y}`), LF.join(" ")
```

#### 203. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3040` → after: `L3006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3006) · [Before (L3040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3040)

```diff
-       return kk < mk ? `${kk}|${mk}` : `${mk}|${kk}`
+       return FF < LF ? `${FF}|${LF}` : `${LF}|${FF}`
```

#### 204. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3069` → after: `L3035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3035) · [Before (L3069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3069)

```diff
-         if (!this.Xe)
+         if (!this.yJ)
```

#### 205. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3082` → after: `L3048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3048) · [Before (L3082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3082)

```diff
-             Gk.e(164).then((() => Gk(9510))).then((Gk => {
+             yF.e(164).then((() => yF(9452))).then((yF => {
```

#### 206. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3086` → after: `L3052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3052) · [Before (L3086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3086)

```diff
-               this.Xe || mk !== this.graphCount || (this.layout = function(kk, mk, Gk) {
+               this.yJ || LF !== this.graphCount || (this.layout = function(FF, LF, yF) {
```

#### 207. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3110-L3111` → after: `L3076-L3077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3076-L3077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3076-L3077) · [Before (L3110-L3111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3110-L3111)

```diff
-                   width: Math.ceil(null !== (Qk = dk.width) && void 0 !== Qk ? Qk : 0),
-                   height: Math.ceil(null !== (hk = dk.height) && void 0 !== hk ? hk : 0),
+                   width: Math.ceil(null !== (EF = HF.width) && void 0 !== EF ? EF : 0),
+                   height: Math.ceil(null !== (VF = HF.height) && void 0 !== VF ? VF : 0),
```

#### 208. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3117-L3118` → after: `L3083-L3084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3083-L3084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3083-L3084) · [Before (L3117-L3118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3117-L3118)

```diff
-                       left: (null !== (mk = Qk.x) && void 0 !== mk ? mk : 0) - 95,
-                       top: (null !== (Gk = Qk.y) && void 0 !== Gk ? Gk : 0) - 26
+                       left: (null !== (LF = EF.x) && void 0 !== LF ? LF : 0) - 95,
+                       top: (null !== (yF = EF.y) && void 0 !== yF ? yF : 0) - 26
```

#### 209. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3124` → after: `L3090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3090) · [Before (L3124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3124)

```diff
-                       Qk = null !== (mk = ck.edge(Gk.graphFromId, Gk.graphToId).points) && void 0 !== mk ? mk : [];
+                       EF = null !== (LF = UF.edge(yF.graphFromId, yF.graphToId).points) && void 0 !== LF ? LF : [];
```

#### 210. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3127-L3128` → after: `L3093-L3094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3093-L3094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3093-L3094) · [Before (L3127-L3128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3127-L3128)

```diff
-                       key: `${kk.graphFromId}|${kk.graphToId}|${kk.graphEdgeKind}`,
-                       path: wG(Gk.graphFromId === kk.graphFromId ? Qk : [...Qk].reverse())
+                       key: `${FF.graphFromId}|${FF.graphToId}|${FF.graphEdgeKind}`,
+                       path: Iy(yF.graphFromId === FF.graphFromId ? EF : [...EF].reverse())
```

#### 211. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3157` → after: `L3123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3123) · [Before (L3157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3157)

```diff
-         return null !== (kk = null === this.hoveredId || null === (mk = this.layout) || void 0 === mk ? void 0 : mk.plans.get(this.hoveredId)) && void 0 !== kk ? kk : new Set
+         return null !== (FF = null === this.hoveredId || null === (LF = this.layout) || void 0 === LF ? void 0 : LF.plans.get(this.hoveredId)) && void 0 !== FF ? FF : new Set
```

#### 212. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3185` → after: `L3151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3151) · [Before (L3185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3185)

```diff
-               detail: null === Gk.graphGiverName ? Gk.graphZoneId : `${Gk.graphGiverName} \xb7 ${Gk.graphZoneId}`,
+               detail: null === yF.graphGiverName ? yF.graphZoneId : `${yF.graphGiverName} \xb7 ${yF.graphZoneId}`,
```

#### 213. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3210` → after: `L3176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3176) · [Before (L3210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3210)

```diff
-     var OG = Gk(9901);
+     var Ky = yF(9830);
```

#### 214. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3239-L3240` → after: `L3205-L3206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3205-L3206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3205-L3206) · [Before (L3239-L3240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3239-L3240)

```diff
-             "--from-x": `calc(var(--sword-size) * ${(Math.cos(Gk)*Qk).toFixed(3)})`,
-             "--from-y": `calc(var(--sword-size) * ${(Math.sin(Gk)*Qk).toFixed(3)})`,
+             "--from-x": `calc(var(--sword-size) * ${(Math.cos(yF)*EF).toFixed(3)})`,
+             "--from-y": `calc(var(--sword-size) * ${(Math.sin(yF)*EF).toFixed(3)})`,
```

#### 215. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3243-L3244` → after: `L3209-L3210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3209-L3210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3209-L3210) · [Before (L3243-L3244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3243-L3244)

```diff
-             "--duration": `${(1.8+7*mk%5*.35).toFixed(2)}s`,
-             "--delay": `${(-.83*mk%3).toFixed(2)}s`
+             "--duration": `${(1.8+7*LF%5*.35).toFixed(2)}s`,
+             "--delay": `${(-.83*LF%3).toFixed(2)}s`
```

#### 216. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3262-L3265` → after: `L3228-L3231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3228-L3231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3228-L3231) · [Before (L3262-L3265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3262-L3265)

```diff
-           "--distance": `${hk.toFixed(2)}rem`,
-           "--length": `${ck.toFixed(2)}rem`,
-           "--width": `${xk}rem`,
-           "--duration": `${Math.round(Hk)}ms`,
+           "--distance": `${VF.toFixed(2)}rem`,
+           "--length": `${UF.toFixed(2)}rem`,
+           "--width": `${ZF}rem`,
+           "--duration": `${Math.round(pF)}ms`,
```

#### 217. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3317` → after: `L3283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3283) · [Before (L3317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3317)

```diff
-           Hk.push(`${(Jk/xk*100).toFixed(3)}% { opacity: ${nk.toFixed(3)}; transform: translate(${ek.toFixed(3)}rem, ${Xk.toFixed(3)}rem) rotate(${Uk.toFixed(2)}deg) scale(${jk.toFixed(3)}); filter: brightness(${Mk.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier … [truncated]
+           pF.push(`${(uF/ZF*100).toFixed(3)}% { opacity: ${CF.toFixed(3)}; transform: translate(${JF.toFixed(3)}rem, ${GF.toFixed(3)}rem) rotate(${eF.toFixed(2)}deg) scale(${rF.toFixed(3)}); filter: brightness(${AF.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier … [truncated]
```

#### 218. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3319` → after: `L3285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3285) · [Before (L3319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3319)

```diff
-         return `@keyframes SkyblockForgeSwordBurst { ${Hk.join(" ")} }`
+         return `@keyframes SkyblockForgeSwordBurst { ${pF.join(" ")} }`
```

#### 219. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3336` → after: `L3302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3302) · [Before (L3336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3336)

```diff
-           null !== this.forging || (null !== (Gk = this.owned[(0, OG.p)(mk, kk)]) && void 0 !== Gk ? Gk : 0) <= 0 || (this.selected[kk] = this.selected[kk] === mk ? null : mk, this.status = null, null === (Qk = this.onPartSelected) || void 0 === Qk || Qk.call(this), this.emit())
+           null !== this.forging || (null !== (yF = this.owned[(0, Ky.q)(LF, FF)]) && void 0 !== yF ? yF : 0) <= 0 || (this.selected[FF] = this.selected[FF] === LF ? null : LF, this.status = null, null === (EF = this.onPartSelected) || void 0 === EF || EF.call(this), this.emit())
```

#### 220. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3341` → after: `L3307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3307) · [Before (L3341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3341)

```diff
-           const ck = (0, OG.o)(hk);
+           const UF = (0, Ky.m)(VF);
```

#### 221. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3344` → after: `L3310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3310) · [Before (L3344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3344)

```diff
-             Hk = null !== (mk = null === (Gk = this.onForgeStarted) || void 0 === Gk ? void 0 : Gk.call(this, xk.tier, xk.named, kk)) && void 0 !== mk ? mk : () => {};
+             pF = null !== (LF = null === (yF = this.onForgeStarted) || void 0 === yF ? void 0 : yF.call(this, ZF.tier, ZF.named, FF)) && void 0 !== LF ? LF : () => {};
```

#### 222. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3376` → after: `L3342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3342) · [Before (L3376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3376)

```diff
-           const Gk = (0, OG.o)(kk.forgeForgedSwordId);
+           const yF = (0, Ky.m)(FF.forgeForgedSwordId);
```

#### 223. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3381` → after: `L3347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3347) · [Before (L3381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3381)

```diff
-               sword: null !== (mk = null === Gk || void 0 === Gk ? void 0 : Gk.displayName) && void 0 !== mk ? mk : ""
+               sword: null !== (LF = null === yF || void 0 === yF ? void 0 : yF.displayName) && void 0 !== LF ? LF : ""
```

#### 224. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3408` → after: `L3374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3374) · [Before (L3408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3408)

```diff
-           sameSword: null !== Gk && (null === (mk = (0, OG.o)(Gk)) || void 0 === mk ? void 0 : mk.displayName) === kk.preview.name,
+           sameSword: null !== yF && (null === (LF = (0, Ky.m)(yF)) || void 0 === LF ? void 0 : LF.displayName) === FF.preview.name,
```

#### 225. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3429-L3430` → after: `L3395-L3396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3395-L3396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3395-L3396) · [Before (L3429-L3430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3429-L3430)

```diff
-           hk = null === Qk ? null : (0, OG.o)(Qk),
-           ck = null !== (kk = null === (mk = this.forging) || void 0 === mk ? void 0 : mk.preview) && void 0 !== kk ? kk : null === hk ? null : this.preview(hk);
+           VF = null === EF ? null : (0, Ky.m)(EF),
+           UF = null !== (FF = null === (LF = this.forging) || void 0 === LF ? void 0 : LF.preview) && void 0 !== FF ? FF : null === VF ? null : this.preview(VF);
```

#### 226. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3434` → after: `L3400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3400) · [Before (L3434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3434)

```diff
-           slots: OG.m.map((kk => ({
+           slots: Ky.k.map((FF => ({
```

#### 227. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3441` → after: `L3407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3407) · [Before (L3441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3441)

```diff
-           unformedSword: OG.i[null !== (Gk = this.selected.Blade) && void 0 !== Gk ? Gk : "Iron"].baseSword,
+           unformedSword: Ky.h[null !== (yF = this.selected.Blade) && void 0 !== yF ? yF : "Iron"].baseSword,
```

#### 228. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3474` → after: `L3440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3440) · [Before (L3474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3474)

```diff
-         for (const Qk of OG.h) {
+         for (const EF of Ky.g) {
```

#### 229. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3476-L3477` → after: `L3442-L3443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3442-L3443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3442-L3443) · [Before (L3476-L3477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3476-L3477)

```diff
-           const hk = (0, OG.p)(Qk, kk),
-             ck = null !== (Gk = this.owned[hk]) && void 0 !== Gk ? Gk : 0;
+           const VF = (0, Ky.q)(EF, FF),
+             UF = null !== (yF = this.owned[VF]) && void 0 !== yF ? yF : 0;
```

#### 230. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3487` → after: `L3453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3453) · [Before (L3487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3487)

```diff
-           const Gk = OG.h[0];
+           const yF = Ky.g[0];
```

#### 231. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3490` → after: `L3456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3456) · [Before (L3490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3490)

```diff
-             itemName: (0, OG.p)(Gk, kk),
+             itemName: (0, Ky.q)(yF, FF),
```

#### 232. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3501` → after: `L3467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3467) · [Before (L3501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3501)

```diff
-           value: `\xd7${kk.powerMultiplier.toFixed(2)}`,
+           value: `\xd7${FF.powerMultiplier.toFixed(2)}`,
```

#### 233. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3505` → after: `L3471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3471) · [Before (L3505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3505)

```diff
-           value: `\xd7${kk.damageMultiplier.toFixed(2)}`,
+           value: `\xd7${FF.damageMultiplier.toFixed(2)}`,
```

#### 234. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3509` → after: `L3475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3475) · [Before (L3509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3509)

```diff
-           value: `\xd7${(1/kk.cooldownMultiplier).toFixed(2)}`,
+           value: `\xd7${(1/FF.cooldownMultiplier).toFixed(2)}`,
```

#### 235. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3513` → after: `L3479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3479) · [Before (L3513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3513)

```diff
-           value: `\xd7${kk.knockbackMultiplier.toFixed(2)}`,
+           value: `\xd7${FF.knockbackMultiplier.toFixed(2)}`,
```

#### 236. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3518` → after: `L3484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3484) · [Before (L3518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3518)

```diff
-           value: `+${kk.reachBonus.toFixed(1)}`,
+           value: `+${FF.reachBonus.toFixed(1)}`,
```

#### 237. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3522` → after: `L3488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3488) · [Before (L3522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3522)

```diff
-           value: `${Math.round(100*kk.damageReduction)}%`,
+           value: `${Math.round(100*FF.damageReduction)}%`,
```

#### 238. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3539` → after: `L3505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3505) · [Before (L3539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3539)

```diff
-         for (const Gk of OG.m) {
+         for (const yF of Ky.k) {
```

#### 239. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3542` → after: `L3508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3508) · [Before (L3542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3542)

```diff
-           if (null !== Qk && (null !== (mk = this.owned[(0, OG.p)(Qk, Gk)]) && void 0 !== mk ? mk : 0) > 0) continue;
+           if (null !== EF && (null !== (LF = this.owned[(0, Ky.q)(EF, yF)]) && void 0 !== LF ? LF : 0) > 0) continue;
```

#### 240. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3547` → after: `L3513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3513) · [Before (L3547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3547)

```diff
-           const hk = [...OG.h].reverse().find((kk => {
+           const VF = [...Ky.g].reverse().find((FF => {
```

#### 241. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3549` → after: `L3515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3515) · [Before (L3549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3549)

```diff
-             return (null !== (mk = this.owned[(0, OG.p)(kk, Gk)]) && void 0 !== mk ? mk : 0) > 0
+             return (null !== (LF = this.owned[(0, Ky.q)(FF, yF)]) && void 0 !== LF ? LF : 0) > 0
```

#### 242. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3551` → after: `L3517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3517) · [Before (L3551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3551)

```diff
-           this.selected[Gk] = null !== hk && void 0 !== hk ? hk : null
+           this.selected[yF] = null !== VF && void 0 !== VF ? VF : null
```

#### 243. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3582` → after: `L3548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3548) · [Before (L3582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3582)

```diff
-               amount: String(null !== (mk = null === Qk || void 0 === Qk ? void 0 : Qk.smugglerDealAmount) && void 0 !== mk ? mk : 0)
+               amount: String(null !== (LF = null === EF || void 0 === EF ? void 0 : EF.smugglerDealAmount) && void 0 !== LF ? LF : 0)
```

#### 244. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3731` → after: `L3697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3697) · [Before (L3731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3731)

```diff
-         return this.islands = kk.keepersChairIslands, this.favoured = kk.keepersChairFavoured, this.passage = null !== (mk = kk.keepersChairPassage) && void 0 !== mk ? mk : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (Gk = kk.keepersChairAtChair) || void  … [truncated]
+         return this.islands = FF.keepersChairIslands, this.favoured = FF.keepersChairFavoured, this.passage = null !== (LF = FF.keepersChairPassage) && void 0 !== LF ? LF : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (yF = FF.keepersChairAtChair) || void  … [truncated]
```

#### 245. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3765` → after: `L3731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3731) · [Before (L3765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3765)

```diff
-         return void 0 === mk ? kk : this.translate(mk.keepersChairIslandNameKey)
+         return void 0 === LF ? FF : this.translate(LF.keepersChairIslandNameKey)
```

#### 246. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3864` → after: `L3830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3830) · [Before (L3864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3864)

```diff
-         return null !== (kk = null !== (mk = null === (Gk = this.pages.filter((kk => kk.reachLogIslandAwake)).at(-1)) || void 0 === Gk ? void 0 : Gk.reachLogIslandId) && void 0 !== mk ? mk : null === (Qk = this.pages[0]) || void 0 === Qk ? void 0 : Qk.reachLogIslandId) && void 0  … [truncated]
+         return null !== (FF = null !== (LF = null === (yF = this.pages.filter((FF => FF.reachLogIslandAwake)).at(-1)) || void 0 === yF ? void 0 : yF.reachLogIslandId) && void 0 !== LF ? LF : null === (EF = this.pages[0]) || void 0 === EF ? void 0 : EF.reachLogIslandId) && void 0  … [truncated]
```

#### 247. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3920` → after: `L3886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3886) · [Before (L3920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3920)

```diff
-             returner: this.buildReturner(null !== (mk = kk.reachLogPageReturner) && void 0 !== mk ? mk : null)
+             returner: this.buildReturner(null !== (LF = FF.reachLogPageReturner) && void 0 !== LF ? LF : null)
```

#### 248. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3944` → after: `L3910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3910) · [Before (L3944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3944)

```diff
-         this.Ij = kk, this.translate = mk, this.requestCommand = Gk, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGaine … [truncated]
+         this.Hr = FF, this.translate = LF, this.requestCommand = yF, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGaine … [truncated]
```

#### 249. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3951` → after: `L3917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3917) · [Before (L3951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3951)

```diff
-           this.send("socket", null !== kk && void 0 !== kk ? kk : wk)
+           this.send("socket", null !== FF && void 0 !== FF ? FF : DF)
```

#### 250. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3953` → after: `L3919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3919) · [Before (L3953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3953)

```diff
-           this.send("tint", null !== kk && void 0 !== kk ? kk : wk)
+           this.send("tint", null !== FF && void 0 !== FF ? FF : DF)
```

#### 251. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3966` → after: `L3932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3932) · [Before (L3966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3966)

```diff
-             count: (null !== (Qk = null === (hk = this.sparkle) || void 0 === hk ? void 0 : hk.count) && void 0 !== Qk ? Qk : 0) + 1
+             count: (null !== (EF = null === (VF = this.sparkle) || void 0 === VF ? void 0 : VF.count) && void 0 !== EF ? EF : 0) + 1
```

#### 252. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3975` → after: `L3941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3941) · [Before (L3975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3975)

```diff
-         this.translate = kk, this.locale = null !== mk && void 0 !== mk ? mk : this.locale, this.emit()
+         this.translate = FF, this.locale = null !== LF && void 0 !== LF ? LF : this.locale, this.emit()
```

#### 253. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3981` → after: `L3947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3947) · [Before (L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3981)

```diff
-         this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.Xe = !0
+         this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.yJ = !0
```

#### 254. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4010` → after: `L3976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3976) · [Before (L4010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4010)

```diff
-         this.Xe || (this.snapshot = this.buildSnapshot(), this.Ij(this.snapshot))
+         this.yJ || (this.snapshot = this.buildSnapshot(), this.Hr(this.snapshot))
```

#### 255. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4047` → after: `L4013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4013) · [Before (L4047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4047)

```diff
-             } [kk]) && void 0 !== Gk ? Gk : 0
+             } [FF]) && void 0 !== yF ? yF : 0
```

#### 256. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4077-L4078` → after: `L4043-L4044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4043-L4044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4043-L4044) · [Before (L4077-L4078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4077-L4078)

```diff
-           name: this.translate(`skyblockGame:lampLightCharm${Qk}`),
-           effect: this.translate(`skyblockGame:lampLightCharm${Qk}Effect`),
+           name: this.translate(`skyblockGame:lampLightCharm${EF}`),
+           effect: this.translate(`skyblockGame:lampLightCharm${EF}Effect`),
```

#### 257. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4092` → after: `L4058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4058) · [Before (L4092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4092)

```diff
-           xk = null !== (kk = null === hk || void 0 === hk ? void 0 : hk.lampLightBalance) && void 0 !== kk ? kk : 0,
+           ZF = null !== (FF = null === VF || void 0 === VF ? void 0 : VF.lampLightBalance) && void 0 !== FF ? FF : 0,
```

#### 258. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4095` → after: `L4061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4061) · [Before (L4095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4095)

```diff
-           dk = "ready" !== (null === hk || void 0 === hk ? void 0 : hk.lampLightStatus) || Hk ? null !== (mk = this.refusalKey) && void 0 !== mk ? mk : Jk : "skyblockGame:lampLightTooFar";
+           HF = "ready" !== (null === VF || void 0 === VF ? void 0 : VF.lampLightStatus) || pF ? null !== (LF = this.refusalKey) && void 0 !== LF ? LF : uF : "skyblockGame:lampLightTooFar";
```

#### 259. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4098` → after: `L4064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4064) · [Before (L4098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4098)

```diff
-           status: null !== (Gk = null === hk || void 0 === hk ? void 0 : hk.lampLightStatus) && void 0 !== Gk ? Gk : "loading",
+           status: null !== (yF = null === VF || void 0 === VF ? void 0 : VF.lampLightStatus) && void 0 !== yF ? yF : "loading",
```

#### 260. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4123` → after: `L4089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4089) · [Before (L4123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4123)

```diff
-                 name: this.translate(`skyblockGame:lampLightTint${mk.charAt(0).toUpperCase()}${mk.slice(1)}`),
+                 name: this.translate(`skyblockGame:lampLightTint${LF.charAt(0).toUpperCase()}${LF.slice(1)}`),
```

#### 261. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4130` → after: `L4096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4096) · [Before (L4130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4130)

```diff
-                 colour: `rgb(${Gk}, ${Qk}, ${hk})`
+                 colour: `rgb(${yF}, ${EF}, ${VF})`
```

#### 262. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4144` → after: `L4110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4110) · [Before (L4144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4144)

```diff
-         this.Ij = kk, this.now = mk, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = Bk.map((() => 0)), this.wornAt = Bk.map((() => -1 / 0))
+         this.Hr = FF, this.now = LF, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = BF.map((() => 0)), this.wornAt = BF.map((() => -1 / 0))
```

#### 263. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4152` → after: `L4118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4118) · [Before (L4152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4152)

```diff
-         if (!Qk.includes(!0)) return this.snapshot = null, void this.Ij(null);
+         if (!EF.includes(!0)) return this.snapshot = null, void this.Hr(null);
```

#### 264. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4158-L4159` → after: `L4124-L4125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4124-L4125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4124-L4125) · [Before (L4158-L4159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4158-L4159)

```diff
-         let Jk = null !== (mk = null === ck || void 0 === ck ? void 0 : ck.pulse) && void 0 !== mk ? mk : null,
-           dk = null !== (Gk = null === ck || void 0 === ck ? void 0 : ck.flare) && void 0 !== Gk ? Gk : null;
+         let uF = null !== (LF = null === UF || void 0 === UF ? void 0 : UF.pulse) && void 0 !== LF ? LF : null,
+           HF = null !== (yF = null === UF || void 0 === UF ? void 0 : UF.flare) && void 0 !== yF ? yF : null;
```

#### 265. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4173` → after: `L4139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4139) · [Before (L4173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4173)

```diff
-           pulse: this.isPlaying(this.pulseAt, hk) ? Jk : null,
+           pulse: this.isPlaying(this.pulseAt, VF) ? uF : null,
```

#### 266. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4175` → after: `L4141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4141) · [Before (L4175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4175)

```diff
-           flare: this.isPlaying(this.flareAt, hk) ? dk : null,
+           flare: this.isPlaying(this.flareAt, VF) ? HF : null,
```

#### 267. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4179` → after: `L4145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4145) · [Before (L4179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4179)

```diff
-         }, this.Ij(this.snapshot)
+         }, this.Hr(this.snapshot)
```

#### 268. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4182` → after: `L4148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4148) · [Before (L4182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4182)

```diff
-         this.snapshot = null, this.Ij(null)
+         this.snapshot = null, this.Hr(null)
```

#### 269. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4191` → after: `L4157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4157) · [Before (L4191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4191)

```diff
-         this.Ij = kk, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = kk => {
+         this.Hr = FF, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = FF => {
```

#### 270. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4199` → after: `L4165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4165) · [Before (L4199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4199)

```diff
-         this.bloom = kk.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.Ij(null))
+         this.bloom = FF.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.Hr(null))
```

#### 271. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4217-L4219` → after: `L4183-L4185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4183-L4185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4183-L4185) · [Before (L4217-L4219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4217-L4219)

```diff
-         (null === xk || dk.colour !== xk.colour || dk.inRange !== xk.inRange || !Jk && dk.distance !== xk.distance) && (this.snapshot = dk, this.Ij(dk));
-         const Zk = Mk.d.computeShortestRotation(mk, (0, Mk.pb)([Qk, 0, hk]));
-         null === this.arrow || Math.abs(Zk - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${Zk}rad)`, this.arrowTurn = Zk)
+         (null === ZF || HF.colour !== ZF.colour || HF.inRange !== ZF.inRange || !uF && HF.distance !== ZF.distance) && (this.snapshot = HF, this.Hr(HF));
+         const NF = AF.b.computeShortestRotation(LF, (0, AF.sb)([EF, 0, VF]));
+         null === this.arrow || Math.abs(NF - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${NF}rad)`, this.arrowTurn = NF)
```

#### 272. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4222` → after: `L4188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4188) · [Before (L4222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4222)

```diff
-         this.bloom = null, this.arrow = null, this.snapshot = null, this.Ij(null)
+         this.bloom = null, this.arrow = null, this.snapshot = null, this.Hr(null)
```

#### 273. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4229` → after: `L4195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4195) · [Before (L4229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4229)

```diff
-         this.Ij = kk, this.now = mk, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
+         this.Hr = FF, this.now = LF, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
```

#### 274. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4254` → after: `L4220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4220) · [Before (L4254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4254)

```diff
-         }, this.Ij(this.snapshot)
+         }, this.Hr(this.snapshot)
```

#### 275. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4257` → after: `L4223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4223) · [Before (L4257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4257)

```diff
-         this.snapshot = null, this.Ij(null)
+         this.snapshot = null, this.Hr(null)
```

#### 276. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4266` → after: `L4232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4232) · [Before (L4266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4266)

```diff
-         this.Ij = kk, this.snapshot = null, this.token = 0, this.timers = []
+         this.Hr = FF, this.snapshot = null, this.token = 0, this.timers = []
```

#### 277. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4288` → after: `L4254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4254) · [Before (L4288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4288)

```diff
-         const hk = Math.max(null !== Gk && void 0 !== Gk ? Gk : mk, mk),
+         const VF = Math.max(null !== yF && void 0 !== yF ? yF : LF, LF),
```

#### 278. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4315` → after: `L4281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4281) · [Before (L4315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4315)

```diff
-         this.snapshot = kk, this.Ij(kk)
+         this.snapshot = FF, this.Hr(FF)
```

#### 279. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4367` → after: `L4333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4333) · [Before (L4367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4367)

```diff
-         }, this.Ue = kk => {
+         }, this.EJ = FF => {
```

#### 280. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4377` → after: `L4343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4343) · [Before (L4377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4377)

```diff
-               hk = Qk.tideChartLit & ~(null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.tideChartLit) && void 0 !== Gk ? Gk : 0);
+               VF = EF.tideChartLit & ~(null !== (yF = null === FF || void 0 === FF ? void 0 : FF.tideChartLit) && void 0 !== yF ? yF : 0);
```

#### 281. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4390` → after: `L4356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4356) · [Before (L4390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4390)

```diff
-           hk = null !== (Gk = null === Qk || void 0 === Qk ? void 0 : Qk.tideChartIsland) && void 0 !== Gk ? Gk : null,
+           VF = null !== (yF = null === EF || void 0 === EF ? void 0 : EF.tideChartIsland) && void 0 !== yF ? yF : null,
```

#### 282. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4440` → after: `L4406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4406) · [Before (L4440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4440)

```diff
-         return null !== (Gk = kk.tideCharts.find((kk => kk.tideChartIsland === mk))) && void 0 !== Gk ? Gk : null
+         return null !== (yF = FF.tideCharts.find((FF => FF.tideChartIsland === LF))) && void 0 !== yF ? yF : null
```

#### 283. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4463` → after: `L4429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4429) · [Before (L4463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4463)

```diff
-           Mk = [`${Jk}: ${dk}.`];
+           AF = [`${uF}: ${HF}.`];
```

#### 284. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4487` → after: `L4453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4453) · [Before (L4487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4487)

```diff
-           castToken: null !== (Gk = null === (Qk = this.cast) || void 0 === Qk ? void 0 : Qk.token) && void 0 !== Gk ? Gk : 0
+           castToken: null !== (yF = null === (EF = this.cast) || void 0 === EF ? void 0 : EF.token) && void 0 !== yF ? yF : 0
```

#### 285. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4503` → after: `L4469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4469) · [Before (L4503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4503)

```diff
-           ck = null !== (kk = null !== (mk = null !== (Gk = this.findChart(Qk, this.open ? this.picked : null)) && void 0 !== Gk ? Gk : hk) && void 0 !== mk ? mk : this.findChart(Qk, this.lastIsland)) && void 0 !== kk ? kk : Qk.tideCharts[0],
+           UF = null !== (FF = null !== (LF = null !== (yF = this.findChart(EF, this.open ? this.picked : null)) && void 0 !== yF ? yF : VF) && void 0 !== LF ? LF : this.findChart(EF, this.lastIsland)) && void 0 !== FF ? FF : EF.tideCharts[0],
```

#### 286. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4509` → after: `L4475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4475) · [Before (L4509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4509)

```diff
-           card: ck === hk ? xk : this.describe(ck),
+           card: UF === VF ? ZF : this.describe(UF),
```

#### 287. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4630` → after: `L4596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4596) · [Before (L4630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4630)

```diff
-           xk = null !== (kk = null !== (mk = null === (Gk = ck.find((kk => kk.id === this.selected))) || void 0 === Gk ? void 0 : Gk.id) && void 0 !== mk ? mk : null === (Qk = ck[0]) || void 0 === Qk ? void 0 : Qk.id) && void 0 !== kk ? kk : "";
+           ZF = null !== (FF = null !== (LF = null === (yF = UF.find((FF => FF.id === this.selected))) || void 0 === yF ? void 0 : yF.id) && void 0 !== LF ? LF : null === (EF = UF[0]) || void 0 === EF ? void 0 : EF.id) && void 0 !== FF ? FF : "";
```

#### 288. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4645` → after: `L4611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4611) · [Before (L4645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4645)

```diff
-         this.Ij = kk, this.snapshot = null
+         this.Hr = FF, this.snapshot = null
```

#### 289. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4658` → after: `L4624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4624) · [Before (L4658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4658)

```diff
-             const kk = null !== (ck = hk.get(xk)) && void 0 !== ck ? ck : [];
+             const FF = null !== (UF = VF.get(ZF)) && void 0 !== UF ? UF : [];
```

#### 290. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4684` → after: `L4650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4650) · [Before (L4684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4684)

```diff
-         }(kk), this.Ij(this.snapshot)
+         }(FF), this.Hr(this.snapshot)
```

#### 291. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4748` → after: `L4714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4714) · [Before (L4748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4748)

```diff
-         const hk = null !== Gk.npcId && Qk.includes(Gk.npcId) ? Gk.npcId : null !== (kk = Qk[0]) && void 0 !== kk ? kk : null;
+         const VF = null !== yF.npcId && EF.includes(yF.npcId) ? yF.npcId : null !== (FF = EF[0]) && void 0 !== FF ? FF : null;
```

#### 292. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4755` → after: `L4721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4721) · [Before (L4755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4755)

```diff
-               styling: null !== (mk = null === (Gk = this.speakers.get(kk)) || void 0 === Gk ? void 0 : Gk.dialogueSpeakerStyling) && void 0 !== mk ? mk : kk,
+               styling: null !== (LF = null === (yF = this.speakers.get(FF)) || void 0 === yF ? void 0 : yF.dialogueSpeakerStyling) && void 0 !== LF ? LF : FF,
```

#### 293. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4789` → after: `L4755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4755) · [Before (L4789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4789)

```diff
-           return [mk, "string" === typeof Gk ? Gk : this.translate(Gk.translationKey)]
+           return [LF, "string" === typeof yF ? yF : this.translate(yF.translationKey)]
```

#### 294. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4793-L4795` → after: `L4759-L4761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4759-L4761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4759-L4761) · [Before (L4793-L4795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4793-L4795)

```diff
-     var AQ = Gk(722),
-       yQ = Gk(1494),
-       FQ = Gk(110);
+     var lE = yF(681),
+       OE = yF(1533),
+       jE = yF(104);
```

#### 295. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4799` → after: `L4765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4765) · [Before (L4799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4799)

```diff
-       const mk = AQ.l[kk];
+       const LF = lE.g[FF];
```

#### 296. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4832` → after: `L4798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4798) · [Before (L4832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4832)

```diff
-         const mk = null !== (kk = this.signatures) && void 0 !== kk ? kk : [],
+         const LF = null !== (FF = this.signatures) && void 0 !== FF ? FF : [],
```

#### 297. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4837-L4838` → after: `L4803-L4804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4803-L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4803-L4804) · [Before (L4837-L4838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4837-L4838)

```diff
-             key: `${kk.autographSignedAtMs}|${kk.autographSignerName}`,
-             name: (0, yQ.c)(kk.autographSignerName, !FQ.featureFlags.canSeeRealPlayerNames),
+             key: `${FF.autographSignedAtMs}|${FF.autographSignerName}`,
+             name: (0, OE.e)(FF.autographSignerName, !jE.featureFlags.canSeeRealPlayerNames),
```

#### 298. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4956` → after: `L4922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4922) · [Before (L4956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4956)

```diff
-         }), km), this.mailbox = new uG(Xk, (() => wk() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), bk), this.quests.translateWithIcons = null !== Gk && void 0 !== Gk ? Gk : null, this.skills.onLevelUp = kk => {
+         }), dF), this.mailbox = new ky(GF, (() => DF() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), hF), this.quests.translateWithIcons = null !== yF && void 0 !== yF ? yF : null, this.skills.onLevelUp = FF => {
```

#### 299. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4963` → after: `L4929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4929) · [Before (L4963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4963)

```diff
-         return null === kk || mk <= 0 || !("hudPurseCoins" in kk) ? kk : {
+         return null === FF || LF <= 0 || !("hudPurseCoins" in FF) ? FF : {
```

#### 300. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4980` → after: `L4946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4946) · [Before (L4980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4980)

```diff
-         this.quests.translateWithIcons = null !== Gk && void 0 !== Gk ? Gk : null, this.navigation.setTranslator(kk, mk), this.lampLight.setTranslator(kk, mk), this.mailbox.setItemName(Qk);
+         this.quests.translateWithIcons = null !== yF && void 0 !== yF ? yF : null, this.navigation.setTranslator(FF, LF), this.lampLight.setTranslator(FF, LF), this.mailbox.setItemName(EF);
```

#### 301. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4988` → after: `L4954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4954) · [Before (L4988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4988)

```diff
-     var hh = Gk(1291),
+     var yV = yF(1302),
```

#### 302. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4990-L4998` → after: `L4956-L4964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4956-L4964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4956-L4964) · [Before (L4990-L4998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4990-L4998)

```diff
-       xh = Gk(19),
-       Hh = Gk(42350),
-       Jh = Gk(6400),
-       dh = Gk(2748),
-       Zh = Gk(2548),
-       jh = Gk(9928),
-       Mh = Gk(1424),
-       nh = Gk(1905),
-       eh = Gk(1322);
+       VV = yF(15),
+       UV = yF(42453),
+       ZV = yF(6391),
+       pV = yF(2783),
+       uV = yF(2597),
+       HV = yF(9862),
+       NV = yF(1469),
+       rV = yF(1920),
+       AV = yF(1343);
```

#### 303. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5006` → after: `L4972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4972) · [Before (L5006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5006)

```diff
-       const hk = (0, nh.k)(kh, mk.getHudSnapshot()),
+       const VF = (0, rV.g)(iE, LF.getHudSnapshot()),
```

#### 304. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5008` → after: `L4974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4974) · [Before (L5008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5008)

```diff
-       (0, nh.h)(Wm, (kk => {
+       (0, rV.f)(oL, (FF => {
```

#### 305. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5012` → after: `L4978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4978) · [Before (L5012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5012)

```diff
-       (0, nh.h)(iG, (kk => {
+       (0, rV.f)(qy, (FF => {
```

#### 306. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5019` → after: `L4985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4985) · [Before (L5019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5019)

```diff
-             transform: `scale(${Gk})`
+             transform: `scale(${yF})`
```

#### 307. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5030` → after: `L4996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4996) · [Before (L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5030)

```diff
-       } = (0, Mh.F)(), {
+       } = (0, NV.H)(), {
```

#### 308. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5032-L5033` → after: `L4998-L4999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4998-L4999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4998-L4999) · [Before (L5032-L5033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5032-L5033)

```diff
-       } = (0, xh.o)(["isTouchScreen"]), [Zk, jk] = (0, Lk.useState)(null);
-       return (0, Jh.r)(Zk, ".SkyblockRightHud"), null !== hk || Gk ? (0, eh.jsx)(Hh.g, {
+       } = (0, VV.k)(["isTouchScreen"]), [NF, rF] = (0, qF.useState)(null);
+       return (0, ZV.v)(NF, ".SkyblockRightHud"), null !== VF || yF ? (0, AV.jsx)(UV.f, {
```

#### 309. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5052` → after: `L5018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5018) · [Before (L5052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5052)

```diff
-                       color: Mk.t.cyanUiText
+                       color: AF.u.cyanUiText
```

#### 310. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5057` → after: `L5023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5023) · [Before (L5057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5057)

```diff
-                       color: Mk.t.goldUiText
+                       color: AF.u.goldUiText
```

#### 311. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5068` → after: `L5034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5034) · [Before (L5068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5068)

```diff
-                     children: (0, eh.jsx)(dh.b, {
+                     children: (0, AV.jsx)(pV.d, {
```

#### 312. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5076` → after: `L5042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5042) · [Before (L5076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5076)

```diff
-                 children: (0, eh.jsx)(Zh.d, {
+                 children: (0, AV.jsx)(uV.b, {
```

#### 313. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5088` → after: `L5054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5054) · [Before (L5088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5088)

```diff
-     var Uh = Gk(65807);
+     var JV = yF(65744);
```

#### 314. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5096` → after: `L5062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5062) · [Before (L5096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5096)

```diff
-       } = (0, Mh.F)();
+       } = (0, NV.H)();
```

#### 315. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5101` → after: `L5067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5067) · [Before (L5101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5101)

```diff
-         children: (0, eh.jsx)(Uh.c, {
+         children: (0, AV.jsx)(JV.b, {
```

#### 316. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5106` → after: `L5072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5072) · [Before (L5106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5106)

```diff
-     const lh = Gk(65997),
+     const eV = yF(65953),
```

#### 317. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5111` → after: `L5077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5077) · [Before (L5111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5111)

```diff
-       return null !== (Gk = ph[kk]) && void 0 !== Gk ? Gk : ph[mk]
+       return null !== (yF = bV[FF]) && void 0 !== yF ? yF : bV[LF]
```

#### 318. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5162-L5163` → after: `L5128-L5129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5128-L5129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5128-L5129) · [Before (L5162-L5163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5162-L5163)

```diff
-     var oh = Gk(6948),
-       Rh = Gk(1913);
+     var MV = yF(6983),
+       wV = yF(1936);
```

#### 319. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5203` → after: `L5169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5169) · [Before (L5203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5203)

```diff
-             transform: `scaleX(${mk/100})`
+             transform: `scaleX(${LF/100})`
```

#### 320. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5287` → after: `L5253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5253) · [Before (L5287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5287)

```diff
-               kk.style.left = `${mk.x}px`, kk.style.top = `${mk.y}px`
+               FF.style.left = `${LF.x}px`, FF.style.top = `${LF.y}px`
```

#### 321. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5299-L5300` → after: `L5265-L5266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5265-L5266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5265-L5266) · [Before (L5299-L5300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5299-L5300)

```diff
-     var vh = Gk(65796),
-       Sh = Gk(65786);
+     var tV = yF(65733),
+       XV = yF(65722);
```

#### 322. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5308` → after: `L5274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5274) · [Before (L5308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5308)

```diff
-       const Hk = (0, nh.k)(Zk, ck.getSnapshot()),
+       const pF = (0, rV.g)(NF, UF.getSnapshot()),
```

#### 323. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5311` → after: `L5277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5277) · [Before (L5311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5311)

```diff
-         } = (0, Mh.F)(),
+         } = (0, NV.H)(),
```

#### 324. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5317` → after: `L5283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5283) · [Before (L5317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5317)

```diff
-         Xk = (0, vh.c)(Mk, ek, `${Hk.open}|${Hk.tab}|${null===jk||void 0===jk||null===(mk=jk.background)||void 0===mk?void 0:mk.geometryKey}`, null !== (Gk = null === jk || void 0 === jk || null === (Qk = jk.background) || void 0 === Qk ? void 0 : Qk.ratio) && void 0 !== Gk ? Gk  … [truncated]
+         GF = (0, tV.e)(AF, JF, `${pF.open}|${pF.tab}|${null===rF||void 0===rF||null===(LF=rF.background)||void 0===LF?void 0:LF.geometryKey}`, null !== (yF = null === rF || void 0 === rF || null === (EF = rF.background) || void 0 === EF ? void 0 : EF.ratio) && void 0 !== yF ? yF  … [truncated]
```

#### 325. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5321` → after: `L5287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5287) · [Before (L5321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5321)

```diff
-           "--map-ratio": String(null !== (hk = null === Uk || void 0 === Uk ? void 0 : Uk.ratio) && void 0 !== hk ? hk : 2),
+           "--map-ratio": String(null !== (VF = null === eF || void 0 === eF ? void 0 : eF.ratio) && void 0 !== VF ? VF : 2),
```

#### 326. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5326` → after: `L5292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5292) · [Before (L5326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5326)

```diff
-           transform: `translate(${100*Xk.view.x}%, ${100*Xk.view.y}%) scale(${Xk.view.zoom})`
+           transform: `translate(${100*GF.view.x}%, ${100*GF.view.y}%) scale(${GF.view.zoom})`
```

#### 327. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5328` → after: `L5294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5294) · [Before (L5328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5328)

```diff
-       return (0, eh.jsx)(oh.b, {
+       return (0, AV.jsx)(MV.c, {
```

#### 328. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5367` → after: `L5333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5333) · [Before (L5367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5367)

```diff
-             }), (0, eh.jsx)(Rh.g, {
+             }), (0, AV.jsx)(wV.h, {
```

#### 329. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5384` → after: `L5350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5350) · [Before (L5384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5384)

```diff
-                 style: ek ? lk : void 0,
+                 style: JF ? vF : void 0,
```

#### 330. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5417-L5418` → after: `L5383-L5384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5383-L5384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5383-L5384) · [Before (L5417-L5418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5417-L5418)

```diff
-                         left: `${kk.position[0]}%`,
-                         top: `${kk.position[1]}%`
+                         left: `${FF.position[0]}%`,
+                         top: `${FF.position[1]}%`
```

#### 331. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5436` → after: `L5402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5402) · [Before (L5436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5436)

```diff
-                           children: (0, eh.jsx)(Uh.c, {
+                           children: (0, AV.jsx)(JV.b, {
```

#### 332. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5453-L5454` → after: `L5419-L5420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5419-L5420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5419-L5420) · [Before (L5453-L5454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5453-L5454)

```diff
-                       left: `clamp(3rem, ${kk.position[0]}%, calc(100% - 3rem))`,
-                       top: `clamp(2rem, ${kk.position[1]}%, calc(100% - 2rem))`
+                       left: `clamp(3rem, ${FF.position[0]}%, calc(100% - 3rem))`,
+                       top: `clamp(2rem, ${FF.position[1]}%, calc(100% - 2rem))`
```

#### 333. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5468` → after: `L5434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5434) · [Before (L5468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5468)

```diff
-                         children: (0, eh.jsx)(Uh.c, {
+                         children: (0, AV.jsx)(JV.b, {
```

#### 334. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5480` → after: `L5446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5446) · [Before (L5480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5480)

```diff
-               }), ek && (0, eh.jsx)(Sh.c, {
+               }), JF && (0, AV.jsx)(XV.e, {
```

#### 335. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5520` → after: `L5486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5486) · [Before (L5520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5520)

```diff
-       } = (0, Mh.F)(), {
+       } = (0, NV.H)(), {
```

#### 336. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5522` → after: `L5488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5488) · [Before (L5522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5522)

```diff
-       } = (0, xh.o)(["isTouchScreen"]);
+       } = (0, VV.k)(["isTouchScreen"]);
```

#### 337. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5552-L5553` → after: `L5518-L5519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5518-L5519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5518-L5519) · [Before (L5552-L5553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5552-L5553)

```diff
-                 left: `${kk.position[0]}%`,
-                 top: `${kk.position[1]}%`,
+                 left: `${FF.position[0]}%`,
+                 top: `${FF.position[1]}%`,
```

#### 338. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5557` → after: `L5523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5523) · [Before (L5557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5557)

```diff
-               children: (0, eh.jsx)(Uh.c, {
+               children: (0, AV.jsx)(JV.b, {
```

#### 339. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5564` → after: `L5530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5530) · [Before (L5564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5564)

```diff
-             children: (0, eh.jsx)(Uh.c, {
+             children: (0, AV.jsx)(JV.b, {
```

#### 340. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5602` → after: `L5568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5568) · [Before (L5602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5602)

```diff
-       } = (0, Mh.F)(), hk = (0, nh.k)(Wm, mk.getSnapshot()), ck = Lh();
+       } = (0, NV.H)(), VF = (0, rV.g)(oL, LF.getSnapshot()), UF = RV();
```

#### 341. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5604` → after: `L5570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5570) · [Before (L5604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5604)

```diff
-         children: ["hud" === Gk && (0, eh.jsx)(Hh.g, {
+         children: ["hud" === yF && (0, AV.jsx)(UV.f, {
```

#### 342. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5625` → after: `L5591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5591) · [Before (L5625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5625)

```diff
-         }), "hud" === Gk && (0, eh.jsx)(Hh.g, {
+         }), "hud" === yF && (0, AV.jsx)(UV.f, {
```

#### 343. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5649` → after: `L5615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5615) · [Before (L5649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5649)

```diff
-         }), "menu" === Gk && (0, eh.jsx)(oh.b, {
+         }), "menu" === yF && (0, AV.jsx)(MV.c, {
```

#### 344. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5671` → after: `L5637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5637) · [Before (L5671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5671)

```diff
-               }), (0, eh.jsx)(Rh.g, {
+               }), (0, AV.jsx)(wV.h, {
```

#### 345. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5690` → after: `L5656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5656) · [Before (L5690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5690)

```diff
-                     children: (0, eh.jsx)(dh.b, {
+                     children: (0, AV.jsx)(pV.d, {
```

#### 346. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5705` → after: `L5671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5671) · [Before (L5705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5705)

```diff
-                       label: `${kk.label}: ${kk.xp}`
+                       label: `${FF.label}: ${FF.xp}`
```

#### 347. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5716` → after: `L5682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5682) · [Before (L5716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5716)

```diff
-                   children: (0, eh.jsx)(dh.b, {
+                   children: (0, AV.jsx)(pV.d, {
```

#### 348. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5752-L5754` → after: `L5718-L5720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5718-L5720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5718-L5720) · [Before (L5752-L5754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5752-L5754)

```diff
-     var Eh = Gk(1770),
-       Yh = Gk(7834),
-       Oh = Gk(439);
+     var DV = yF(1803),
+       WV = yF(7808),
+       KV = yF(430);
```

#### 349. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5763` → after: `L5729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5729) · [Before (L5763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5763)

```diff
-         children: (0, eh.jsx)(dh.b, {
+         children: (0, AV.jsx)(pV.d, {
```

#### 350. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5780` → after: `L5746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5746) · [Before (L5780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5780)

```diff
-           label: `${(0,Oh.Mb)(mk)}: ${Qk}`
+           label: `${(0,KV.Gb)(LF)}: ${EF}`
```

#### 351. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5829` → after: `L5795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5795) · [Before (L5829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5829)

```diff
-           return mk ? (0, eh.jsx)(Eh.h, {
+           return LF ? (0, AV.jsx)(DV.e, {
```

#### 352. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5854` → after: `L5820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5820) · [Before (L5854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5854)

```diff
-       } = (0, Mh.F)(), hk = mk.focusStep;
+       } = (0, NV.H)(), VF = LF.focusStep;
```

#### 353. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5894` → after: `L5860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5860) · [Before (L5894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5894)

```diff
-       const Qk = (0, nh.k)(ym, mk.getSnapshot()),
+       const EF = (0, rV.g)(OL, LF.getSnapshot()),
```

#### 354. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5897` → after: `L5863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5863) · [Before (L5897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5897)

```diff
-         } = (0, Mh.F)(),
+         } = (0, NV.H)(),
```

#### 355. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5927` → after: `L5893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5893) · [Before (L5927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5927)

```diff
-         }), "menu" === Gk && (0, eh.jsx)(oh.b, {
+         }), "menu" === yF && (0, AV.jsx)(MV.c, {
```

#### 356. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5947` → after: `L5913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5913) · [Before (L5947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5947)

```diff
-               }), (0, eh.jsx)(Rh.g, {
+               }), (0, AV.jsx)(wV.h, {
```

#### 357. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6012` → after: `L5978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5978) · [Before (L6012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6012)

```diff
-                 }), !Qk.detail.completed && !Qk.detail.tracked && (0, eh.jsx)(Rh.k, {
+                 }), !EF.detail.completed && !EF.detail.tracked && (0, AV.jsx)(wV.i, {
```

#### 358. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6027-L6028` → after: `L5993-L5994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5993-L5994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5993-L5994) · [Before (L6027-L6028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6027-L6028)

```diff
-     var Wh = Gk(1807),
-       Vh = Gk(4529);
+     var oV = yF(1824),
+       sV = yF(4504);
```

#### 359. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6031-L6032` → after: `L5997-L5998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5997-L5998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5997-L5998) · [Before (L6031-L6032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6031-L6032)

```diff
-       const ck = kk => "linear" === hk ? kk : {
-           Nc: hk,
+       const UF = FF => "linear" === VF ? FF : {
+           DU: VF,
```

#### 360. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6041` → after: `L6007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6007) · [Before (L6041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6041)

```diff
-         Oc: mk,
+         XU: LF,
```

#### 361. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6043` → after: `L6009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6009) · [Before (L6043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6043)

```diff
-         bc: xk
+         PU: ZF
```

#### 362. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6201-L6203` → after: `L6167-L6169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6167-L6169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6167-L6169) · [Before (L6201-L6203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6201-L6203)

```diff
-     var cc = Gk(42040),
-       xc = Gk(65545),
-       Hc = Gk(42037);
+     var EU = yF(42172),
+       VU = yF(65492),
+       UU = yF(42168);
```

#### 363. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6211-L6212` → after: `L6177-L6178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6177-L6178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6177-L6178) · [Before (L6211-L6212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6211-L6212)

```diff
-         [xk, Hk] = null !== (Qk = kk.legs) && void 0 !== Qk ? Qk : [0, 0],
-         [Jk, dk] = null !== (hk = mk.legs) && void 0 !== hk ? hk : [0, 0];
+         [ZF, pF] = null !== (EF = FF.legs) && void 0 !== EF ? EF : [0, 0],
+         [uF, HF] = null !== (VF = LF.legs) && void 0 !== VF ? VF : [0, 0];
```

#### 364. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6418` → after: `L6384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6384) · [Before (L6418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6418)

```diff
-         return [mk, (0, Hc.b)((0, cc.b)(Gk), mk)]
+         return [LF, (0, UU.c)((0, EU.b)(yF), LF)]
```

#### 365. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6425` → after: `L6391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6391) · [Before (L6425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6425)

```diff
-         return null !== (mk = Uc[kk]) && void 0 !== mk ? mk : void 0 === Gk ? null : Xc[Gk]
+         return null !== (LF = JU[FF]) && void 0 !== LF ? LF : void 0 === yF ? null : CU[yF]
```

#### 366. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6435` → after: `L6401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6401) · [Before (L6435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6435)

```diff
-     const qc = (0, Lk.lazy)((() => (0, Vh.b)(Gk.e(291).then((() => Gk(68010))), (kk => kk.MobPreview))));
+     const vU = (0, qF.lazy)((() => (0, sV.b)(yF.e(291).then((() => yF(68021))), (FF => FF.MobPreview))));
```

#### 367. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6445` → after: `L6411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6411) · [Before (L6445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6445)

```diff
-       } = (0, Mh.F)(), Hk = Lh(), {
+       } = (0, NV.H)(), pF = RV(), {
```

#### 368. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6464` → after: `L6430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6430) · [Before (L6464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6464)

```diff
-           }), (0, eh.jsx)(Rh.g, {
+           }), (0, AV.jsx)(wV.h, {
```

#### 369. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6478` → after: `L6444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6444) · [Before (L6478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6478)

```diff
-                 children: (0, eh.jsx)(Wh.c, {
+                 children: (0, AV.jsx)(oV.b, {
```

#### 370. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6494` → after: `L6460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6460) · [Before (L6494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6494)

```diff
-                   animation: null !== (mk = lc(Jk.bossMobType)) && void 0 !== mk ? mk : void 0
+                   animation: null !== (LF = eU(uF.bossMobType)) && void 0 !== LF ? LF : void 0
```

#### 371. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6507` → after: `L6473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6473) · [Before (L6507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6507)

```diff
-                 children: (0, eh.jsx)(Wh.c, {
+                 children: (0, AV.jsx)(oV.b, {
```

#### 372. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6522` → after: `L6488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6488) · [Before (L6522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6522)

```diff
-               children: null !== (Gk = Jk.bossName) && void 0 !== Gk ? Gk : "???"
+               children: null !== (yF = uF.bossName) && void 0 !== yF ? yF : "???"
```

#### 373. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6534` → after: `L6500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6500) · [Before (L6534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6534)

```diff
-                     children: (0, eh.jsx)(dh.b, {
+                     children: (0, AV.jsx)(pV.d, {
```

#### 374. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6540` → after: `L6506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6506) · [Before (L6540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6540)

```diff
-               }), null === Jk.lockedHintHighlight && (null !== (Qk = Jk.lockedHint) && void 0 !== Qk ? Qk : Jk.summary)]
+               }), null === uF.lockedHintHighlight && (null !== (EF = uF.lockedHint) && void 0 !== EF ? EF : uF.summary)]
```

#### 375. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6552` → after: `L6518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6518) · [Before (L6552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6552)

```diff
-           }), (0, eh.jsx)(Rh.p, {
+           }), (0, AV.jsx)(wV.l, {
```

#### 376. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6602` → after: `L6568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6568) · [Before (L6602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6602)

```diff
-       const Gk = (0, nh.k)(sm, mk.getSnapshot()),
+       const yF = (0, rV.g)(TL, LF.getSnapshot()),
```

#### 377. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6605` → after: `L6571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6571) · [Before (L6605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6605)

```diff
-         } = (0, Mh.F)(),
+         } = (0, NV.H)(),
```

#### 378. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6607` → after: `L6573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6573) · [Before (L6607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6607)

```diff
-       return Gk.enabled ? (0, eh.jsxs)(oh.b, {
+       return yF.enabled ? (0, AV.jsxs)(MV.c, {
```

#### 379. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6632` → after: `L6598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6598) · [Before (L6632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6632)

```diff
-             }), (0, eh.jsx)(Rh.g, {
+             }), (0, AV.jsx)(wV.h, {
```

#### 380. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6689` → after: `L6655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6655) · [Before (L6689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6689)

```diff
-           children: (0, eh.jsx)(dh.b, {
+           children: (0, AV.jsx)(pV.d, {
```

#### 381. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6704` → after: `L6670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6670) · [Before (L6704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6704)

```diff
-             label: `${mk.name}: ${mk.progress}`
+             label: `${LF.name}: ${LF.progress}`
```

#### 382. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6719` → after: `L6685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6685) · [Before (L6719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6719)

```diff
-       } = (0, Mh.F)();
+       } = (0, NV.H)();
```

#### 383. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6724` → after: `L6690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6690) · [Before (L6724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6724)

```diff
-           children: (0, eh.jsx)(dh.b, {
+           children: (0, AV.jsx)(pV.d, {
```

#### 384. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6755` → after: `L6721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6721) · [Before (L6755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6755)

```diff
-       const Gk = (0, nh.k)(qG, mk.getSnapshot()),
+       const yF = (0, rV.g)(vy, LF.getSnapshot()),
```

#### 385. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6758` → after: `L6724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6724) · [Before (L6758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6758)

```diff
-         } = (0, Mh.F)(),
+         } = (0, NV.H)(),
```

#### 386. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6760` → after: `L6726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6726) · [Before (L6760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6760)

```diff
-       return Gk.enabled ? (0, eh.jsx)(oh.b, {
+       return yF.enabled ? (0, AV.jsx)(MV.c, {
```

#### 387. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6782` → after: `L6748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6748) · [Before (L6782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6782)

```diff
-             }), (0, eh.jsx)(Rh.g, {
+             }), (0, AV.jsx)(wV.h, {
```

#### 388. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6800` → after: `L6766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6766) · [Before (L6800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6800)

```diff
-                 children: (0, eh.jsx)(dh.b, {
+                 children: (0, AV.jsx)(pV.d, {
```

#### 389. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6837` → after: `L6803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6803) · [Before (L6837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6837)

```diff
-       const Gk = (0, nh.k)(DG, mk.getSnapshot()),
+       const yF = (0, rV.g)(Py, LF.getSnapshot()),
```

#### 390. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6840` → after: `L6806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6806) · [Before (L6840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6840)

```diff
-         } = (0, Mh.F)(),
+         } = (0, NV.H)(),
```

#### 391. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6842` → after: `L6808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6808) · [Before (L6842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6842)

```diff
-       return Gk.enabled ? (0, eh.jsx)(oh.b, {
+       return yF.enabled ? (0, AV.jsx)(MV.c, {
```

#### 392. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6864` → after: `L6830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6830) · [Before (L6864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6864)

```diff
-             }), (0, eh.jsx)(Rh.g, {
+             }), (0, AV.jsx)(wV.h, {
```

#### 393. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6871` → after: `L6837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6837) · [Before (L6871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6871)

```diff
-               children: Qk(`skyblockDevQuests:state_${kk}`)
+               children: EF(`skyblockDevQuests:state_${FF}`)
```

#### 394. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6885` → after: `L6851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6851) · [Before (L6885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6885)

```diff
-               }), Qk(`skyblockDevQuests:edge_${kk}`)]
+               }), EF(`skyblockDevQuests:edge_${FF}`)]
```

#### 395. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6966` → after: `L6932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6932) · [Before (L6966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6966)

```diff
-         "--pop-at": `${zG}ms`,
+         "--pop-at": `${Sy}ms`,
```

#### 396. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6972` → after: `L6938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6938) · [Before (L6972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6972)

```diff
-         "--ember-left": `${(4+92*(.618034*mk%1)).toFixed(1)}%`,
+         "--ember-left": `${(4+92*(.618034*LF%1)).toFixed(1)}%`,
```

#### 397. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6975-L6976` → after: `L6941-L6942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6941-L6942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6941-L6942) · [Before (L6975-L6976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6975-L6976)

```diff
-         "--ember-duration": `${(5.5+7*mk%5*.9).toFixed(1)}s`,
-         "--ember-delay": `${(-1.37*mk%8).toFixed(2)}s`
+         "--ember-duration": `${(5.5+7*LF%5*.9).toFixed(1)}s`,
+         "--ember-delay": `${(-1.37*LF%8).toFixed(2)}s`
```

#### 398. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7000` → after: `L6966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6966) · [Before (L7000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7000)

```diff
-       kk.style.setProperty("--part-size", `${Math.floor(Math.max(Qk,Math.min(...ck)))}px`)
+       FF.style.setProperty("--part-size", `${Math.floor(Math.max(EF,Math.min(...UF)))}px`)
```

#### 399. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7008` → after: `L6974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6974) · [Before (L7008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7008)

```diff
-       const Hk = (0, nh.k)(kQ, xk.getSnapshot()),
+       const pF = (0, rV.g)(iy, ZF.getSnapshot()),
```

#### 400. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7011` → after: `L6977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6977) · [Before (L7011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7011)

```diff
-         } = (0, Mh.F)(),
+         } = (0, NV.H)(),
```

#### 401. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7040` → after: `L7006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7006) · [Before (L7040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7040)

```diff
-         Uk = null !== (Gk = null === Xk || void 0 === Xk ? void 0 : Xk.preview.tier) && void 0 !== Gk ? Gk : 0,
+         eF = null !== (yF = null === GF || void 0 === GF ? void 0 : GF.preview.tier) && void 0 !== yF ? yF : 0,
```

#### 402. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7056-L7059` → after: `L7022-L7025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7022-L7025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7022-L7025) · [Before (L7056-L7059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7056-L7059)

```diff
-                 "--x0": `${(.15*ck).toFixed(2)}rem`,
-                 "--y0": `${(.15*xk).toFixed(2)}rem`,
-                 "--x": `${ck.toFixed(2)}rem`,
-                 "--y": `${xk.toFixed(2)}rem`,
+                 "--x0": `${(.15*UF).toFixed(2)}rem`,
+                 "--y0": `${(.15*ZF).toFixed(2)}rem`,
+                 "--x": `${UF.toFixed(2)}rem`,
+                 "--y": `${ZF.toFixed(2)}rem`,
```

#### 403. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7061-L7062` → after: `L7027-L7028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7027-L7028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7027-L7028) · [Before (L7061-L7062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7061-L7062)

```diff
-                 "--size": `${dk.toFixed(2)}rem`,
-                 "--duration": `${Math.round(Zk)}ms`,
+                 "--size": `${HF.toFixed(2)}rem`,
+                 "--duration": `${Math.round(NF)}ms`,
```

#### 404. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7074` → after: `L7040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7040) · [Before (L7074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7074)

```diff
-         Rk = null !== pk && (0, eh.jsx)(dh.b, {
+         aF = null !== QF && (0, AV.jsx)(pV.d, {
```

#### 405. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7079` → after: `L7045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7045) · [Before (L7079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7079)

```diff
-       return (0, eh.jsx)(oh.b, {
+       return (0, AV.jsx)(MV.c, {
```

#### 406. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7107` → after: `L7073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7073) · [Before (L7107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7107)

```diff
-             }), (0, eh.jsx)(Rh.g, {
+             }), (0, AV.jsx)(wV.h, {
```

#### 407. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7135` → after: `L7101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7101) · [Before (L7135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7135)

```diff
-                     children: (0, eh.jsx)(dh.b, {
+                     children: (0, AV.jsx)(pV.d, {
```

#### 408. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7147` → after: `L7113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7113) · [Before (L7147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7147)

```diff
-                 "--tier": null === pk ? "transparent" : Mk.cb[pk.enchantmentTier]
+                 "--tier": null === QF ? "transparent" : AF.fb[QF.enchantmentTier]
```

#### 409. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7160` → after: `L7126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7126) · [Before (L7160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7160)

```diff
-                     children: (0, eh.jsx)(dh.b, {
+                     children: (0, AV.jsx)(pV.d, {
```

#### 410. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7232` → after: `L7198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7198) · [Before (L7232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7232)

```diff
-               }), (0, eh.jsxs)(Rh.p, {
+               }), (0, AV.jsxs)(wV.l, {
```

#### 411. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7243-L7244` → after: `L7209-L7210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7209-L7210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7209-L7210) · [Before (L7243-L7244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7243-L7244)

```diff
-                       "--settle-y": `${Gk.f.toFixed(2)}px`,
-                       "--settle-turn": `${(180*Math.atan2(Gk.b,Gk.a)/Math.PI).toFixed(2)}deg`
+                       "--settle-y": `${yF.f.toFixed(2)}px`,
+                       "--settle-turn": `${(180*Math.atan2(yF.b,yF.a)/Math.PI).toFixed(2)}deg`
```

#### 412. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7246` → after: `L7212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7212) · [Before (L7246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7246)

```diff
-                   }(nk.current), sG(), xk.forge(!(0, wm.c)())
+                   }(CF.current), Ty(), ZF.forge(!(0, IL.b)())
```

#### 413. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7254-L7255` → after: `L7220-L7221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7220-L7221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7220-L7221) · [Before (L7254-L7255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7254-L7255)

```diff
-                     children: (0, eh.jsx)(dh.b, {
-                       itemName: OG.e,
+                     children: (0, AV.jsx)(pV.d, {
+                       itemName: Ky.c,
```

#### 414. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7305` → after: `L7271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7271) · [Before (L7305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7305)

```diff
-     var Ec = Gk(65836);
+     var DU = yF(65792);
```

#### 415. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7319` → after: `L7285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7285) · [Before (L7319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7319)

```diff
-           children: (0, eh.jsx)(dh.b, {
+           children: (0, AV.jsx)(pV.d, {
```

#### 416. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7343` → after: `L7309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7309) · [Before (L7343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7343)

```diff
-       } = (0, Mh.F)(), Hk = function(kk) {
+       } = (0, NV.H)(), pF = function(FF) {
```

#### 417. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7363` → after: `L7329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7329) · [Before (L7363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7363)

```diff
-           children: [(0, eh.jsx)(dh.b, {
+           children: [(0, AV.jsx)(pV.d, {
```

#### 418. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7391` → after: `L7357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7357) · [Before (L7391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7391)

```diff
-       }, Gk.justBought ? hk : 0)
+       }, yF.justBought ? VF : 0)
```

#### 419. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7411-L7412` → after: `L7377-L7378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7377-L7378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7377-L7378) · [Before (L7411-L7412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7411-L7412)

```diff
-       } = (0, Mh.F)(), ek = (0, Ec.e)(mk, xk, Gk);
-       return (0, eh.jsx)(oh.b, {
+       } = (0, NV.H)(), JF = (0, DU.c)(LF, ZF, yF);
+       return (0, AV.jsx)(MV.c, {
```

#### 420. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7456` → after: `L7422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7422) · [Before (L7456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7456)

```diff
-               }), (0, eh.jsx)(Rh.g, {
+               }), (0, AV.jsx)(wV.h, {
```

#### 421. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7500` → after: `L7466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7466) · [Before (L7500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7500)

```diff
-       const Gk = (0, nh.k)(QQ, mk.getSnapshot()),
+       const yF = (0, rV.g)(LE, LF.getSnapshot()),
```

#### 422. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7546` → after: `L7512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7512) · [Before (L7546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7546)

```diff
-         className: ch()("SkyblockMoon", `Moon-${mk}`, Gk),
+         className: EV()("SkyblockMoon", `Moon-${LF}`, yF),
```

#### 423. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7555` → after: `L7521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7521) · [Before (L7555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7555)

```diff
-       const Gk = (0, nh.k)(xQ, mk.getSnapshot()),
+       const yF = (0, rV.g)(VE, LF.getSnapshot()),
```

#### 424. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7558-L7559` → after: `L7524-L7525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7524-L7525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7524-L7525) · [Before (L7558-L7559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7558-L7559)

```diff
-         } = (0, Mh.F)();
-       return Gk.enabled ? (0, eh.jsx)(Hh.g, {
+         } = (0, NV.H)();
+       return yF.enabled ? (0, AV.jsx)(UV.f, {
```

#### 425. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7590` → after: `L7556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7556) · [Before (L7590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7590)

```diff
-           children: (0, eh.jsx)(dh.b, {
+           children: (0, AV.jsx)(pV.d, {
```

#### 426. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7611` → after: `L7577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7577) · [Before (L7611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7611)

```diff
-       const Gk = (0, nh.k)(xQ, mk.getSnapshot()),
+       const yF = (0, rV.g)(VE, LF.getSnapshot()),
```

#### 427. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7614` → after: `L7580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7580) · [Before (L7614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7614)

```diff
-         } = (0, Mh.F)(),
+         } = (0, NV.H)(),
```

#### 428. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7616` → after: `L7582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7582) · [Before (L7616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7616)

```diff
-       return Gk.enabled ? (0, eh.jsx)(oh.b, {
+       return yF.enabled ? (0, AV.jsx)(MV.c, {
```

#### 429. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7642` → after: `L7608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7608) · [Before (L7642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7642)

```diff
-             }), (0, eh.jsx)(Rh.g, {
+             }), (0, AV.jsx)(wV.h, {
```

#### 430. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7707` → after: `L7673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7673) · [Before (L7707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7707)

```diff
-       } = (0, Mh.F)(), xk = Qk.shop, Hk = (null === (mk = Qk.sparkle) || void 0 === mk ? void 0 : mk.id) === Gk.id;
+       } = (0, NV.H)(), ZF = EF.shop, pF = (null === (LF = EF.sparkle) || void 0 === LF ? void 0 : LF.id) === yF.id;
```

#### 431. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7736` → after: `L7702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7702) · [Before (L7736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7736)

```diff
-             }), (0, eh.jsx)(Rh.ab, {
+             }), (0, AV.jsx)(wV.R, {
```

#### 432. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7779` → after: `L7745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7745) · [Before (L7779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7779)

```diff
-       } = (0, Mh.F)();
+       } = (0, NV.H)();
```

#### 433. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7814` → after: `L7780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7780) · [Before (L7814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7814)

```diff
-       const Gk = (0, nh.k)(pQ, mk.getSnapshot()),
+       const yF = (0, rV.g)(bE, LF.getSnapshot()),
```

#### 434. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7817` → after: `L7783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7783) · [Before (L7817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7817)

```diff
-         } = (0, Mh.F)(),
+         } = (0, NV.H)(),
```

#### 435. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7923` → after: `L7889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7889) · [Before (L7923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7923)

```diff
-       const Gk = (0, nh.k)(pQ, mk.getSnapshot()),
+       const yF = (0, rV.g)(bE, LF.getSnapshot()),
```

#### 436. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7926-L7927` → after: `L7892-L7893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7892-L7893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7892-L7893) · [Before (L7926-L7927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7926-L7927)

```diff
-         } = (0, Mh.F)();
-       return Gk.releasing ? (0, eh.jsx)(Hh.g, {
+         } = (0, NV.H)();
+       return yF.releasing ? (0, AV.jsx)(UV.f, {
```

#### 437. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7960` → after: `L7926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7926) · [Before (L7960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7960)

```diff
-       } = (0, Mh.F)(), ck = mk.featuredFish;
+       } = (0, NV.H)(), UF = LF.featuredFish;
```

#### 438. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7962` → after: `L7928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7928) · [Before (L7962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7962)

```diff
-         className: ch()("SkyblockKeepersChairIsland", `Island-${mk.id}`, mk.favoured && "Aimed", !mk.relit && "Dark"),
+         className: EV()("SkyblockKeepersChairIsland", `Island-${LF.id}`, LF.favoured && "Aimed", !LF.relit && "Dark"),
```

#### 439. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7972` → after: `L7938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7938) · [Before (L7972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7972)

```diff
-             children: (0, eh.jsx)(dh.b, {
+             children: (0, AV.jsx)(pV.d, {
```

#### 440. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8008-L8009` → after: `L7974-L7975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7974-L7975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7974-L7975) · [Before (L8008-L8009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8008-L8009)

```diff
-       const Qk = (0, nh.k)(jQ, mk.getSnapshot()),
-         hk = (0, nh.k)(pQ, Gk.getSnapshot()),
+       const EF = (0, rV.g)(HE, LF.getSnapshot()),
+         VF = (0, rV.g)(bE, yF.getSnapshot()),
```

#### 441. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8013` → after: `L7979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7979) · [Before (L8013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8013)

```diff
-         } = (0, Mh.F)(),
+         } = (0, NV.H)(),
```

#### 442. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8017` → after: `L7983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7983) · [Before (L8017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8017)

```diff
-       return (0, eh.jsx)(oh.b, {
+       return (0, AV.jsx)(MV.c, {
```

#### 443. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8039` → after: `L8005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8005) · [Before (L8039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8039)

```diff
-             }), (0, eh.jsx)(Rh.g, {
+             }), (0, AV.jsx)(wV.h, {
```

#### 444. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8084` → after: `L8050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8050) · [Before (L8084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8084)

```diff
-       } = (0, Mh.F)();
+       } = (0, NV.H)();
```

#### 445. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8114` → after: `L8080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8080) · [Before (L8114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8114)

```diff
-           }), mk.aimed && (0, eh.jsx)(Rh.ab, {
+           }), LF.aimed && (0, AV.jsx)(wV.R, {
```

#### 446. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8136` → after: `L8102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8102) · [Before (L8136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8136)

```diff
-       } = (0, Mh.F)(), Qk = (0, nh.k)(nQ, mk.getSnapshot());
+       } = (0, NV.H)(), EF = (0, rV.g)(rE, LF.getSnapshot());
```

#### 447. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8141` → after: `L8107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8107) · [Before (L8141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8141)

```diff
-       return (0, eh.jsx)(Hh.g, {
+       return (0, AV.jsx)(UV.f, {
```

#### 448. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8152` → after: `L8118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8118) · [Before (L8152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8152)

```diff
-           }, `pulse:${Qk.newsToken}`), (0, eh.jsx)("span", {
+           }, `pulse:${EF.newsToken}`), (0, AV.jsx)("span", {
```

#### 449. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8155` → after: `L8121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8121) · [Before (L8155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8155)

```diff
-             children: (0, eh.jsx)(dh.b, {
+             children: (0, AV.jsx)(pV.d, {
```

#### 450. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8159` → after: `L8125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8125) · [Before (L8159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8159)

```diff
-           }, `icon:${Qk.newsToken}`), Qk.freshCount > 0 && (0, eh.jsx)("span", {
+           }, `icon:${EF.newsToken}`), EF.freshCount > 0 && (0, AV.jsx)("span", {
```

#### 451. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8183` → after: `L8149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8149) · [Before (L8183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8183)

```diff
-       } = (0, Mh.F)();
+       } = (0, NV.H)();
```

#### 452. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8191` → after: `L8157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8157) · [Before (L8191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8191)

```diff
-             children: (0, eh.jsx)(dh.b, {
+             children: (0, AV.jsx)(pV.d, {
```

#### 453. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8240` → after: `L8206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8206) · [Before (L8240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8240)

```diff
-       } = (0, Mh.F)(), hk = (0, nh.k)(OQ, mk.getSnapshot()), ck = hk.islands.find((kk => kk.id === Gk));
+       } = (0, NV.H)(), VF = (0, rV.g)(KE, LF.getSnapshot()), UF = VF.islands.find((FF => FF.id === yF));
```

#### 454. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8257` → after: `L8223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8223) · [Before (L8257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8257)

```diff
-           children: (0, eh.jsx)(dh.b, {
+           children: (0, AV.jsx)(pV.d, {
```

#### 455. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8270` → after: `L8236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8236) · [Before (L8270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8270)

```diff
-       const Qk = (0, nh.k)(OQ, Gk.getSnapshot()),
+       const EF = (0, rV.g)(KE, yF.getSnapshot()),
```

#### 456. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8273` → after: `L8239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8239) · [Before (L8273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8273)

```diff
-         } = (0, Mh.F)(),
+         } = (0, NV.H)(),
```

#### 457. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8276-L8277` → after: `L8242-L8243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8242-L8243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8242-L8243) · [Before (L8276-L8277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8276-L8277)

```diff
-       const xk = null !== (mk = Qk.islands.find((kk => kk.id === Qk.selected))) && void 0 !== mk ? mk : null;
-       return (0, eh.jsx)(oh.b, {
+       const ZF = null !== (LF = EF.islands.find((FF => FF.id === EF.selected))) && void 0 !== LF ? LF : null;
+       return (0, AV.jsx)(MV.c, {
```

#### 458. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8299` → after: `L8265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8265) · [Before (L8299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8299)

```diff
-             }), (0, eh.jsx)(Rh.g, {
+             }), (0, AV.jsx)(wV.h, {
```

#### 459. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8315` → after: `L8281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8281) · [Before (L8315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8315)

```diff
-                 className: ch()("SkyblockReachLogTab", `Island-${kk.id}`, mk && "Selected", kk.charm.given && "GoldPage"),
+                 className: EV()("SkyblockReachLogTab", `Island-${FF.id}`, LF && "Selected", FF.charm.given && "GoldPage"),
```

#### 460. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8326` → after: `L8292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8292) · [Before (L8326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8326)

```diff
-             className: ch()("SkyblockRegularsPage", null !== xk && `Island-${xk.id}`),
+             className: EV()("SkyblockRegularsPage", null !== ZF && `Island-${ZF.id}`),
```

#### 461. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8362-L8363` → after: `L8328-L8329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8328-L8329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8328-L8329) · [Before (L8362-L8363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8362-L8363)

```diff
-         "--x": `${(88*(.618034*mk%1)).toFixed(1)}%`,
-         "--y": `${(10+37*mk%70).toFixed(1)}%`,
+         "--x": `${(88*(.618034*LF%1)).toFixed(1)}%`,
+         "--y": `${(10+37*LF%70).toFixed(1)}%`,
```

#### 462. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8373` → after: `L8339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8339) · [Before (L8373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8373)

```diff
-         "--left": `${(3+94*((.618034*mk+.3)%1)).toFixed(1)}%`,
+         "--left": `${(3+94*((.618034*LF+.3)%1)).toFixed(1)}%`,
```

#### 463. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8376-L8377` → after: `L8342-L8343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8342-L8343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8342-L8343) · [Before (L8376-L8377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8376-L8377)

```diff
-         "--duration": `${(8+7*mk%6*1.1).toFixed(1)}s`,
-         "--delay": `${(-1.73*mk%12).toFixed(2)}s`
+         "--duration": `${(8+7*LF%6*1.1).toFixed(1)}s`,
+         "--delay": `${(-1.73*LF%12).toFixed(2)}s`
```

#### 464. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8384` → after: `L8350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8350) · [Before (L8384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8384)

```diff
-           className: ch()("SkyblockReachLogDepths", null !== mk && `Island-${mk}`),
+           className: EV()("SkyblockReachLogDepths", null !== LF && `Island-${LF}`),
```

#### 465. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8389` → after: `L8355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8355) · [Before (L8389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8389)

```diff
-           }, `shaft${mk}`))), Zx.map(((kk, mk) => (0, eh.jsx)("span", {
+           }, `shaft${LF}`))), uZ.map(((FF, LF) => (0, AV.jsx)("span", {
```

#### 466. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8392` → after: `L8358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8358) · [Before (L8392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8392)

```diff
-           }, `mote${mk}`))), jx.map(((kk, mk) => (0, eh.jsx)("span", {
+           }, `mote${LF}`))), HZ.map(((FF, LF) => (0, AV.jsx)("span", {
```

#### 467. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8395` → after: `L8361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8361) · [Before (L8395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8395)

```diff
-           }, `bubble${mk}`)))]
+           }, `bubble${LF}`)))]
```

#### 468. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8406` → after: `L8372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8372) · [Before (L8406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8406)

```diff
-       } = (0, Mh.F)();
+       } = (0, NV.H)();
```

#### 469. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8415` → after: `L8381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8381) · [Before (L8415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8415)

```diff
-         title: `${Gk("skyblockGame:hiddenWatersTitle")}: ${hk}`,
+         title: `${yF("skyblockGame:hiddenWatersTitle")}: ${VF}`,
```

#### 470. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8418` → after: `L8384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8384) · [Before (L8418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8418)

```diff
-           viewBox: `0 0 100 ${Qk}`,
+           viewBox: `0 0 100 ${EF}`,
```

#### 471. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8452` → after: `L8418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8418) · [Before (L8452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8452)

```diff
-       } = (0, Mh.F)(), hk = null === mk || void 0 === mk ? void 0 : mk.glimpses.get(Gk);
+       } = (0, NV.H)(), VF = null === LF || void 0 === LF ? void 0 : LF.glimpses.get(yF);
```

#### 472. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8463` → after: `L8429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8429) · [Before (L8463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8463)

```diff
-             children: (0, eh.jsx)(dh.b, {
+             children: (0, AV.jsx)(pV.d, {
```

#### 473. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8488` → after: `L8454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8454) · [Before (L8488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8488)

```diff
-       return kk ? gx : lx
+       return FF ? GZ : eZ
```

#### 474. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8498` → after: `L8464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8464) · [Before (L8498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8498)

```diff
-       } = (0, Mh.F)();
+       } = (0, NV.H)();
```

#### 475. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8523` → after: `L8489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8489) · [Before (L8523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8523)

```diff
-       } = (0, Mh.F)();
+       } = (0, NV.H)();
```

#### 476. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8563` → after: `L8529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8529) · [Before (L8563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8563)

```diff
-           children: (0, eh.jsx)(dh.b, {
+           children: (0, AV.jsx)(pV.d, {
```

#### 477. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8581` → after: `L8547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8547) · [Before (L8581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8581)

```diff
-       } = (0, Mh.F)();
+       } = (0, NV.H)();
```

#### 478. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8597` → after: `L8563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8563) · [Before (L8597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8597)

```diff
-           }), (0, eh.jsx)(dh.b, {
+           }), (0, AV.jsx)(pV.d, {
```

#### 479. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8628` → after: `L8594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8594) · [Before (L8628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8628)

```diff
-       } = (0, Mh.F)();
+       } = (0, NV.H)();
```

#### 480. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8653` → after: `L8619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8619) · [Before (L8653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8653)

```diff
-       const xk = (0, nh.k)(nQ, Qk.getSnapshot()),
+       const ZF = (0, rV.g)(rE, EF.getSnapshot()),
```

#### 481. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8655` → after: `L8621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8621) · [Before (L8655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8655)

```diff
-           return (0, nh.k)(NQ, kk.getSnapshot())
+           return (0, rV.g)(BE, FF.getSnapshot())
```

#### 482. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8657` → after: `L8623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8623) · [Before (L8657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8657)

```diff
-         Jk = (0, nh.k)(OQ, hk.getSnapshot()),
+         uF = (0, rV.g)(KE, VF.getSnapshot()),
```

#### 483. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8660` → after: `L8626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8626) · [Before (L8660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8660)

```diff
-         } = (0, Mh.F)(),
+         } = (0, NV.H)(),
```

#### 484. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8663-L8664` → after: `L8629-L8630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8629-L8630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8629-L8630) · [Before (L8663-L8664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8663-L8664)

```diff
-       const jk = null !== (mk = xk.pages.find((kk => kk.id === xk.selected))) && void 0 !== mk ? mk : null;
-       return (0, eh.jsx)(oh.b, {
+       const rF = null !== (LF = ZF.pages.find((FF => FF.id === ZF.selected))) && void 0 !== LF ? LF : null;
+       return (0, AV.jsx)(MV.c, {
```

#### 485. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8678` → after: `L8644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8644) · [Before (L8678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8678)

```diff
-             island: null !== (Gk = null === jk || void 0 === jk ? void 0 : jk.id) && void 0 !== Gk ? Gk : null
+             island: null !== (yF = null === rF || void 0 === rF ? void 0 : rF.id) && void 0 !== yF ? yF : null
```

#### 486. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8690` → after: `L8656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8656) · [Before (L8690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8690)

```diff
-             }), (0, eh.jsx)(Rh.g, {
+             }), (0, AV.jsx)(wV.h, {
```

#### 487. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8707` → after: `L8673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8673) · [Before (L8707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8707)

```diff
-                 className: ch()("SkyblockReachLogTab", `Island-${kk.id}`, mk && "Selected", !kk.awake && "Asleep", kk.gold && "GoldPage", Gk && "HasNews"),
+                 className: EV()("SkyblockReachLogTab", `Island-${FF.id}`, LF && "Selected", !FF.awake && "Asleep", FF.gold && "GoldPage", yF && "HasNews"),
```
