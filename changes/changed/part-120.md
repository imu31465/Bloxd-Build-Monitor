# Changed — Bundle Modifications Report (Part 120 / 173)

- **Updated at**: `2026-12-04T02:09 JST`
- **Part**: `120 / 173` (**392** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 119](part-119.md) · [Part 121 →](part-121.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/98.js` (gn1nl.b9ab5dee → 0vgmun.d6cc5321 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/98.js` (4954 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec)

#### 4705. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39845` → after: `L39941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L39941) · [Before (L39845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L39845)

```diff
-         in_out_cubic: UU => UU < .5 ? 4 * UU * UU * UU : (UU - 1) * (2 * UU - 2) * (2 * UU - 2) + 1,
+         in_out_cubic: II => II < .5 ? 4 * II * II * II : (II - 1) * (2 * II - 2) * (2 * II - 2) + 1,
```

#### 4706. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39848` → after: `L39944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L39944) · [Before (L39848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L39848)

```diff
-         in_out_quart: UU => UU < .5 ? 8 * UU * UU * UU * UU : 1 - 8 * (UU - 1) * (UU - 1) * (UU - 1) * (UU - 1),
+         in_out_quart: II => II < .5 ? 8 * II * II * II * II : 1 - 8 * (II - 1) * (II - 1) * (II - 1) * (II - 1),
```

#### 4707. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39851` → after: `L39947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L39947) · [Before (L39851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L39851)

```diff
-         in_out_quint: UU => UU < .5 ? 16 * UU * UU * UU * UU * UU : 1 + 16 * (UU - 1) * (UU - 1) * (UU - 1) * (UU - 1) * (UU - 1),
+         in_out_quint: II => II < .5 ? 16 * II * II * II * II * II : 1 + 16 * (II - 1) * (II - 1) * (II - 1) * (II - 1) * (II - 1),
```

#### 4708. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39854` → after: `L39950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L39950) · [Before (L39854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L39854)

```diff
-         in_out_expo: UU => 0 === UU || 1 === UU ? UU : 2 * UU < 1 ? .5 * 2 ** (10 * (2 * UU - 1)) : .5 * (2 - 2 ** (-10 * (2 * UU - 1))),
+         in_out_expo: II => 0 === II || 1 === II ? II : 2 * II < 1 ? .5 * 2 ** (10 * (2 * II - 1)) : .5 * (2 - 2 ** (-10 * (2 * II - 1))),
```

#### 4709. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39871-L39872` → after: `L39967-L39968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39967-L39968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L39967-L39968) · [Before (L39871-L39872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L39871-L39872)

```diff
-         in_elastic: UU => 0 === UU || 1 === UU ? UU : -(2 ** (10 * (UU - 1))) * NU(UU - 1, .7),
-         out_elastic: UU => 0 === UU || 1 === UU ? UU : 2 ** (2 * UU * -10) * NU(2 * UU, .7) + 1,
+         in_elastic: II => 0 === II || 1 === II ? II : -(2 ** (10 * (II - 1))) * MI(II - 1, .7),
+         out_elastic: II => 0 === II || 1 === II ? II : 2 ** (2 * II * -10) * MI(2 * II, .7) + 1,
```

#### 4710. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39894` → after: `L39990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L39990) · [Before (L39894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L39894)

```diff
-         apply: uU => UU(uU * aU.e)
+         apply: RI => II(RI * QI.c)
```

#### 4711. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39902` → after: `L39998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L39998) · [Before (L39902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L39902)

```diff
-         apply: uU => UU(uU) / aU.e
+         apply: RI => II(RI) / QI.c
```

#### 4712. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39911` → after: `L40007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40007) · [Before (L39911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L39911)

```diff
-         ["atan2", WU(((UU, uU) => Math.atan2(UU, uU) / aU.e))],
+         ["atan2", cI(((II, RI) => Math.atan2(II, RI) / QI.c))],
```

#### 4713. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39914-L39915` → after: `L40010-L40011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40010-L40011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40010-L40011) · [Before (L39914-L39915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L39914-L39915)

```diff
-           const tU = UU > FU ? FU : UU;
-           return tU < uU ? uU : tU
+           const WI = II > sI ? sI : II;
+           return WI < RI ? RI : WI
```

#### 4714. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L39944` → after: `L40040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40040) · [Before (L39944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L39944)

```diff
-           return [`ease_${uU}`, uU.includes("elastic") || uU.includes("bounce") ? LU(tU, 2) : tU]
+           return [`ease_${RI}`, RI.includes("elastic") || RI.includes("bounce") ? qI(WI, 2) : WI]
```

#### 4715. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40039` → after: `L40135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40135) · [Before (L40039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40039)

```diff
-             if (tU < UU.length && cU.test(UU[tU])) throw new SU(`malformed number '${UU.slice(FU,tU+1)}'`, FU);
+             if (WI < II.length && dI.test(II[WI])) throw new ZI(`malformed number '${II.slice(sI,WI+1)}'`, sI);
```

#### 4716. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40057` → after: `L40153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40153) · [Before (L40057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40057)

```diff
-           if (void 0 === pU) throw new SU(`unexpected character '${tU}'`, FU);
+           if (void 0 === eI) throw new ZI(`unexpected character '${WI}'`, sI);
```

#### 4717. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40072` → after: `L40168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40168) · [Before (L40072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40072)

```diff
-       QU = UU => UU.kind === JU.End ? "end of expression" : `'${UU.text}'`;
+       FI = II => II.kind === nI.End ? "end of expression" : `'${II.text}'`;
```

#### 4718. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40122` → after: `L40218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40218) · [Before (L40122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40122)

```diff
-         if (this.depth--, null !== UU.constant) return qU(UU.constant) ? uU : FU;
+         if (this.depth--, null !== II.constant) return EI(II.constant) ? RI : sI;
```

#### 4719. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40137` → after: `L40233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40233) · [Before (L40137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40137)

```diff
-             nU = null !== (FU = tU(aU.text, uU, pU)) && void 0 !== FU ? FU : iU(aU.text, uU.evaluate, pU.evaluate);
+             gI = null !== (sI = WI(QI.text, RI, eI)) && void 0 !== sI ? sI : xI(QI.text, RI.evaluate, eI.evaluate);
```

#### 4720. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40158` → after: `L40254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40254) · [Before (L40158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40158)

```diff
-         throw new SU(`expected an expression but found ${QU(UU)}`, UU.offset)
+         throw new ZI(`expected an expression but found ${FI(II)}`, II.offset)
```

#### 4721. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40166` → after: `L40262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40262) · [Before (L40166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40166)

```diff
-         if (-1 === tU) throw new SU(`unknown identifier '${UU.text}'`, UU.offset);
+         if (-1 === WI) throw new ZI(`unknown identifier '${II.text}'`, II.offset);
```

#### 4722. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40173` → after: `L40269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40269) · [Before (L40173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40173)

```diff
-             if (void 0 === uU) throw new SU(`unknown query '${UU.text}'`, UU.offset);
+             if (void 0 === RI) throw new ZI(`unknown query '${II.text}'`, II.offset);
```

#### 4723. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40183` → after: `L40279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40279) · [Before (L40183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40183)

```diff
-             if (void 0 === uU) throw new SU(`unknown variable '${UU.text}'`, UU.offset);
+             if (void 0 === RI) throw new ZI(`unknown variable '${II.text}'`, II.offset);
```

#### 4724. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40193` → after: `L40289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40289) · [Before (L40193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40193)

```diff
-         throw new SU(null !== (uU = hU.get(aU)) && void 0 !== uU ? uU : `unknown identifier '${UU.text}'`, UU.offset)
+         throw new ZI(null !== (RI = vI.get(QI)) && void 0 !== RI ? RI : `unknown identifier '${II.text}'`, II.offset)
```

#### 4725. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40197` → after: `L40293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40293) · [Before (L40197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40197)

```diff
-         if (UU.startsWith("random") || UU.startsWith("die_roll")) throw new SU(`'${uU.text}' is non-deterministic and not supported`, uU.offset);
+         if (II.startsWith("random") || II.startsWith("die_roll")) throw new ZI(`'${RI.text}' is non-deterministic and not supported`, RI.offset);
```

#### 4726. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40199` → after: `L40295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40295) · [Before (L40199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40199)

```diff
-         if (void 0 === FU) throw new SU(`unknown function '${uU.text}'`, uU.offset);
+         if (void 0 === sI) throw new ZI(`unknown function '${RI.text}'`, RI.offset);
```

#### 4727. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40208` → after: `L40304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40304) · [Before (L40208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40208)

```diff
-         if (tU.length !== FU.arity) throw new SU(`'${uU.text}' takes ${FU.arity} argument(s) but was given ${tU.length}`, uU.offset);
+         if (WI.length !== sI.arity) throw new ZI(`'${RI.text}' takes ${sI.arity} argument(s) but was given ${WI.length}`, RI.offset);
```

#### 4728. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40213` → after: `L40309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40309) · [Before (L40213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40213)

```diff
-           for (let dU = 1; dU < (null !== (NU = FU.cost) && void 0 !== NU ? NU : 1); dU++) {
+           for (let OI = 1; OI < (null !== (MI = sI.cost) && void 0 !== MI ? MI : 1); OI++) {
```

#### 4729. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40250` → after: `L40346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40346) · [Before (L40250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40250)

```diff
-           throw new SU(`expected '${UU}' but found ${QU(uU)}`, uU.offset)
+           throw new ZI(`expected '${II}' but found ${FI(RI)}`, RI.offset)
```

#### 4730. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40255` → after: `L40351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40351) · [Before (L40255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40255)

```diff
-         if (UU.kind !== JU.End) throw new SU(`unexpected ${QU(UU)}`, UU.offset)
+         if (II.kind !== nI.End) throw new ZI(`unexpected ${FI(II)}`, II.offset)
```

#### 4731. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40258` → after: `L40354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40354) · [Before (L40258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40258)

```diff
-     const RU = UU => Number.isFinite(UU) ? UU : 0;
+     const fI = II => Number.isFinite(II) ? II : 0;
```

#### 4732. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40270` → after: `L40366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40366) · [Before (L40270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40270)

```diff
-         if (UU.length > IU) throw new SU(`expression is longer than ${IU} characters`, IU);
+         if (II.length > mI) throw new ZI(`expression is longer than ${mI} characters`, mI);
```

#### 4733. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40284` → after: `L40380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40380) · [Before (L40284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40284)

```diff
-           error: `${FU.message} at offset ${FU.offset}`
+           error: `${sI.message} at offset ${sI.offset}`
```

#### 4734. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40290` → after: `L40386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40386) · [Before (L40290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40290)

```diff
-   41730: (UU, uU, FU) => {
+   41599: (II, RI, sI) => {
```

#### 4735. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40292-L40293` → after: `L40388-L40389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40388-L40389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40388-L40389) · [Before (L40292-L40293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40292-L40293)

```diff
-       b: () => jU,
-       d: () => QU
+       c: () => CI,
+       g: () => FI
```

#### 4736. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40295` → after: `L40391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40391) · [Before (L40295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40295)

```diff
-     var tU = FU(11314),
+     var WI = sI(11309),
```

#### 4737. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40305-L40307` → after: `L40401-L40403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40401-L40403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40401-L40403) · [Before (L40305-L40307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40305-L40307)

```diff
-     var pU = FU(11367),
-       nU = FU(41559),
-       NU = FU(11361);
+     var eI = sI(11357),
+       gI = sI(41405),
+       MI = sI(11354);
```

#### 4738. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40333` → after: `L40429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40429) · [Before (L40333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40333)

```diff
-     var xU = FU(11397);
+     var JI = sI(11374);
```

#### 4739. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40336` → after: `L40432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40432) · [Before (L40336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40336)

```diff
-       return uU < xU.n || uU >= xU.n + xU.p || Math.floor(UU / xU.s) === Math.floor(tU / xU.s) && Math.floor(FU / xU.s) === Math.floor(aU / xU.s)
+       return RI < JI.o || RI >= JI.o + JI.s || Math.floor(II / JI.x) === Math.floor(WI / JI.x) && Math.floor(sI / JI.x) === Math.floor(QI / JI.x)
```

#### 4740. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40340-L40342` → after: `L40436-L40438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40436-L40438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40436-L40438) · [Before (L40340-L40342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40340-L40342)

```diff
-       qU = new Set(xU.E),
-       CU = new Set([...xU.E, "Belt Loader", "Fast Loader", bU]),
-       vU = new Set(xU.q),
+       EI = new Set(JI.O),
+       kI = new Set([...JI.O, "Belt Loader", "Fast Loader", wI]),
+       bI = new Set(JI.t),
```

#### 4741. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40354` → after: `L40450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40450) · [Before (L40354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40354)

```diff
-       return null !== (uU = null === (FU = tU.j[UU]) || void 0 === FU ? void 0 : FU.meta.rootName) && void 0 !== uU ? uU : ""
+       return null !== (RI = null === (sI = WI.l[II]) || void 0 === sI ? void 0 : sI.meta.rootName) && void 0 !== RI ? RI : ""
```

#### 4742. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40358` → after: `L40454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40454) · [Before (L40358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40358)

```diff
-       return sU(UU) === xU.j && (0, xU.Q)(tU.j[UU].name)
+       return SI(II) === JI.i && (0, JI.Y)(WI.l[II].name)
```

#### 4743. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40360-L40361` → after: `L40456-L40457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40456-L40457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40456-L40457) · [Before (L40360-L40361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40360-L40361)

```diff
-     var PU = FU(11352),
-       hU = FU(11377);
+     var pI = sI(11345),
+       vI = sI(11362);
```

#### 4744. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40371-L40374` → after: `L40467-L40470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40467-L40470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40467-L40470) · [Before (L40371-L40374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40371-L40374)

```diff
-       const aU = null === (uU = tU.j[UU]) || void 0 === uU ? void 0 : uU.meta;
-       return (null === aU || void 0 === aU ? void 0 : aU.rootName) !== hU.n ? null : {
-         rot: null !== (FU = aU.rot) && void 0 !== FU ? FU : 1,
-         half: (0, hU.e)(aU.rootName, aU.metaStr)
+       const QI = null === (RI = WI.l[II]) || void 0 === RI ? void 0 : RI.meta;
+       return (null === QI || void 0 === QI ? void 0 : QI.rootName) !== vI.s ? null : {
+         rot: null !== (sI = QI.rot) && void 0 !== sI ? sI : 1,
+         half: (0, vI.g)(QI.rootName, QI.metaStr)
```

#### 4745. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40383` → after: `L40479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40479) · [Before (L40383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40383)

```diff
-       return null !== uU ? (0, hU.c)(hU.n, UU, uU) : 1 === UU ? hU.n : `${hU.n}|meta|rot${UU}`
+       return null !== RI ? (0, vI.e)(vI.s, II, RI) : 1 === II ? vI.s : `${vI.s}|meta|rot${II}`
```

#### 4746. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40391-L40392` → after: `L40487-L40488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40487-L40488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40487-L40488) · [Before (L40391-L40392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40391-L40392)

```diff
-       const [nU, NU] = (0, hU.j)(gU, pU), dU = cU(UU, uU + nU, FU, tU + NU);
-       return null !== dU && dU.rot === gU && dU.half === hU.o[pU]
+       const [gI, MI] = (0, vI.o)(TI, eI), OI = dI(II, RI + gI, sI, WI + MI);
+       return null !== OI && OI.rot === TI && OI.half === vI.u[eI]
```

#### 4747. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40394` → after: `L40490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40490) · [Before (L40394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40394)

```diff
-     var SU = FU(41736);
+     var ZI = sI(41606);
```

#### 4748. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40401` → after: `L40497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40497) · [Before (L40401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40401)

```diff
-         return "Stairs" === (null === (uU = tU.j[UU]) || void 0 === uU ? void 0 : uU.model)
+         return "Stairs" === (null === (RI = WI.l[II]) || void 0 === RI ? void 0 : RI.model)
```

#### 4749. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40410` → after: `L40506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40506) · [Before (L40410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40410)

```diff
-         return (0, tU.l)(`${tU.j[gU].meta.rootName}|meta|rot${pU.rot}|${dU}${null===nU?"":`|${nU}`}`)
+         return (0, WI.p)(`${WI.l[TI].meta.rootName}|meta|rot${eI.rot}|${OI}${null===gI?"":`|${gI}`}`)
```

#### 4750. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40416` → after: `L40512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40512) · [Before (L40416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40416)

```diff
-         } = tU.j[UU].meta;
+         } = WI.l[II].meta;
```

#### 4751. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40451` → after: `L40547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40547) · [Before (L40451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40451)

```diff
-         this.reshapeOffsets = gU, this.rootIds = new Set(aU.f.map((UU => (0, tU.l)(UU))))
+         this.reshapeOffsets = TI, this.rootIds = new Set(QI.k.map((II => (0, WI.p)(II))))
```

#### 4752. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40455` → after: `L40551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40551) · [Before (L40455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40455)

```diff
-         const FU = null === (uU = tU.j[UU]) || void 0 === uU ? void 0 : uU.meta;
+         const sI = null === (RI = WI.l[II]) || void 0 === RI ? void 0 : RI.meta;
```

#### 4753. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40462` → after: `L40558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40558) · [Before (L40462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40462)

```diff
-         return tU.j[UU].meta.rootName === aU.m ? null : aU.m
+         return WI.l[II].meta.rootName === QI.q ? null : QI.q
```

#### 4754. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40469` → after: `L40565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40565) · [Before (L40469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40469)

```diff
-         } = tU.j[pU].meta;
+         } = WI.l[eI].meta;
```

#### 4755. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40471` → after: `L40567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40567) · [Before (L40471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40471)

```diff
-         return aU.t[dU].forEach(((aU, pU) => {
+         return QI.z[OI].forEach(((QI, eI) => {
```

#### 4756. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40474` → after: `L40570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40570) · [Before (L40474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40474)

```diff
-           const xU = null === (NU = tU.j[UU(uU + oU, FU + WU, gU + KU)]) || void 0 === NU ? void 0 : NU.meta;
+           const JI = null === (MI = WI.l[II(RI + AI, sI + cI, TI + zI)]) || void 0 === MI ? void 0 : MI.meta;
```

#### 4757. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40476` → after: `L40572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40572) · [Before (L40476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40476)

```diff
-         })), (0, tU.l)((0, aU.e)(NU, dU, AU))
+         })), (0, WI.p)((0, QI.h)(MI, OI, lI))
```

#### 4758. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40478` → after: `L40574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40574) · [Before (L40478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40478)

```diff
-     }, ...pU.c.map((UU => new nU.b(UU))), new class {
+     }, ...eI.d.map((II => new gI.c(II))), new class {
```

#### 4759. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40484` → after: `L40580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40580) · [Before (L40484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40484)

```diff
-         return qU.has(uU) || uU === xU.j
+         return EI.has(RI) || RI === JI.i
```

#### 4760. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40488` → after: `L40584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40584) · [Before (L40488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40488)

```diff
-         return CU.has(uU) || vU.has(uU) || uU === eU || uU === xU.j || void 0 !== xU.d[uU]
+         return kI.has(RI) || bI.has(RI) || RI === XI || RI === JI.i || void 0 !== JI.e[RI]
```

#### 4761. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40494-L40497` → after: `L40590-L40593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40590-L40593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40590-L40593) · [Before (L40494-L40497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40494-L40497)

```diff
-         } = tU.j[gU].meta;
-         return nU === xU.j ? pU ? gU : function(UU, uU, FU, aU, gU) {
-           const [pU, nU] = xU.g[gU - 1];
-           for (let NU = 1; NU <= xU.C; NU++) {
+         } = WI.l[TI].meta;
+         return gI === JI.i ? eI ? TI : function(II, RI, sI, QI, TI) {
+           const [eI, gI] = JI.f[TI - 1];
+           for (let MI = 1; MI <= JI.L; MI++) {
```

#### 4762. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40499` → after: `L40595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40595) · [Before (L40499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40499)

```diff
-             if (sU(oU) === xU.j && tU.j[oU].meta.rot === gU && LU(uU, FU, aU, dU, AU)) return (0, tU.l)((0, xU.V)(gU, !GU(oU)))
+             if (SI(AI) === JI.i && WI.l[AI].meta.rot === TI && qI(RI, sI, QI, OI, lI)) return (0, WI.p)((0, JI.eb)(TI, !HI(AI)))
```

#### 4763. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40501-L40503` → after: `L40597-L40599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40597-L40599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40597-L40599) · [Before (L40501-L40503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40501-L40503)

```diff
-           return (0, tU.l)((0, xU.V)(gU, !1))
-         }(UU, uU, FU, aU, NU) : (0, tU.l)((0, xU.H)(nU, NU, function(UU, uU, FU, aU, gU) {
-           const [pU, nU] = xU.g[gU - 1], NU = (gU, pU) => function(UU, uU, FU) {
+           return (0, WI.p)((0, JI.eb)(TI, !1))
+         }(II, RI, sI, QI, MI) : (0, WI.p)((0, JI.Q)(gI, MI, function(II, RI, sI, QI, TI) {
+           const [eI, gI] = JI.f[TI - 1], MI = (TI, eI) => function(II, RI, sI) {
```

#### 4764. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40505` → after: `L40601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40601) · [Before (L40505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40505)

```diff
-             const gU = null === (aU = tU.j[UU]) || void 0 === aU ? void 0 : aU.meta;
+             const TI = null === (QI = WI.l[II]) || void 0 === QI ? void 0 : QI.meta;
```

#### 4765. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40510` → after: `L40606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40606) · [Before (L40510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40510)

```diff
-             const [NU, dU] = xU.g[gU.rot - 1];
+             const [MI, OI] = JI.f[TI.rot - 1];
```

#### 4766. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40513-L40514` → after: `L40609-L40610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40609-L40610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40609-L40610) · [Before (L40513-L40514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40513-L40514)

```diff
-             const AU = tU.j[UU].name;
-             return (pU === eU ? (0, xU.S)(AU, NU, dU) : pU === bU ? [(0, xU.K)(AU, NU, dU)] : []).some((UU => {
+             const lI = WI.l[II].name;
+             return (eI === XI ? (0, JI.bb)(lI, MI, OI) : eI === wI ? [(0, JI.T)(lI, MI, OI)] : []).some((II => {
```

#### 4767. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40518` → after: `L40614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40614) · [Before (L40518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40518)

```diff
-           }(UU(uU + gU, FU, aU + pU), gU, pU), dU = UU(uU - pU, FU, aU - nU), AU = sU(dU) === eU && tU.j[dU].meta.rot === gU, oU = 1 === xU.d[sU(UU(uU, FU - 1, aU))] || -1 === xU.d[sU(UU(uU, FU + 1, aU))];
+           }(II(RI + TI, sI, QI + eI), TI, eI), OI = II(RI - eI, sI, QI - gI), lI = SI(OI) === XI && WI.l[OI].meta.rot === TI, AI = 1 === JI.e[SI(II(RI, sI - 1, QI))] || -1 === JI.e[SI(II(RI, sI + 1, QI))];
```

#### 4768. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40528` → after: `L40624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40624) · [Before (L40528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40528)

```diff
-         this.reshapeOffsets = EU, this.rootId = (0, tU.l)(hU.n)
+         this.reshapeOffsets = KI, this.rootId = (0, WI.p)(vI.s)
```

#### 4769. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40532` → after: `L40628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40628) · [Before (L40532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40532)

```diff
-         return (null === (uU = tU.j[UU]) || void 0 === uU ? void 0 : uU.meta.rootId) === this.rootId
+         return (null === (RI = WI.l[II]) || void 0 === RI ? void 0 : RI.meta.rootId) === this.rootId
```

#### 4770. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40539` → after: `L40635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40635) · [Before (L40539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40539)

```diff
-         return pU ? (0, tU.l)(zU(NU.rot, this.reshapedHalf(UU, uU, FU, aU, NU))) : (0, tU.l)(zU(NU.rot, nU ? null : this.placedHalf(UU, uU, FU, aU, NU.rot)))
+         return eI ? (0, WI.p)(jI(MI.rot, this.reshapedHalf(II, RI, sI, QI, MI))) : (0, WI.p)(jI(MI.rot, gI ? null : this.placedHalf(II, RI, sI, QI, MI.rot)))
```

#### 4771. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40542` → after: `L40638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40638) · [Before (L40542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40542)

```diff
-         const [gU, pU] = PU.d[aU];
+         const [TI, eI] = pI.e[QI];
```

#### 4772. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40557-L40558` → after: `L40653-L40654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40653-L40654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40653-L40654) · [Before (L40557-L40558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40557-L40558)

```diff
-           const [pU, nU] = (0, hU.j)(aU.rot, gU), NU = cU(UU, uU + pU, FU, tU + nU);
-           if (null !== NU && NU.rot === aU.rot && NU.half === hU.o[gU]) return gU
+           const [eI, gI] = (0, vI.o)(QI.rot, TI), MI = dI(II, RI + eI, sI, WI + gI);
+           if (null !== MI && MI.rot === QI.rot && MI.half === vI.u[TI]) return TI
```

#### 4773. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40575` → after: `L40671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40671) · [Before (L40575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40575)

```diff
-         if (tU.handles(UU)) return null !== (uU = null === (FU = tU.placedBy) || void 0 === FU ? void 0 : FU.call(tU, UU)) && void 0 !== uU ? uU : null
+         if (WI.handles(II)) return null !== (RI = null === (sI = WI.placedBy) || void 0 === sI ? void 0 : sI.call(WI, II)) && void 0 !== RI ? RI : null
```

#### 4774. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40580` → after: `L40676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40676) · [Before (L40580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40580)

```diff
-   41736: (UU, uU, FU) => {
+   41606: (II, RI, sI) => {
```

#### 4775. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40583` → after: `L40679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40679) · [Before (L40583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40583)

```diff
-       d: () => vU,
+       f: () => bI,
```

#### 4776. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40586-L40593` → after: `L40682-L40689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40682-L40689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40682-L40689) · [Before (L40586-L40593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40586-L40593)

```diff
-     var tU = FU(11314),
-       aU = FU(11335),
-       gU = FU(11404),
-       pU = FU(41744),
-       nU = FU(11397);
-     const NU = (0, pU.L)("pipe"),
-       dU = (0, pU.L)("tank"),
-       AU = (0, pU.L)("port"),
+     var WI = sI(11309),
+       QI = sI(11334),
+       TI = sI(11381),
+       eI = sI(41612),
+       gI = sI(11374);
+     const MI = (0, eI.R)("pipe"),
+       OI = (0, eI.R)("tank"),
+       lI = (0, eI.R)("port"),
```

#### 4777. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40597` → after: `L40693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40693) · [Before (L40597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40597)

```diff
-       const tU = new Set([gU.f, gU.c, oU, ...uU, ...FU, ...UU ? [pU.j] : []]);
+       const WI = new Set([TI.g, TI.c, AI, ...RI, ...sI, ...II ? [eI.m] : []]);
```

#### 4778. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40604-L40605` → after: `L40700-L40701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40700-L40701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40700-L40701) · [Before (L40604-L40605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40604-L40605)

```diff
-         water: WU(!0, ["Condenser"], ["Centrifuge", "Synthesizer", pU.c]),
-         cryo: WU(!1, [pU.c], [])
+         water: cI(!0, ["Condenser"], ["Centrifuge", "Synthesizer", eI.e]),
+         cryo: cI(!1, [eI.e], [])
```

#### 4779. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40616` → after: `L40712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40712) · [Before (L40616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40616)

```diff
-       eU = aU.e.map((UU => LU[UU])),
+       XI = QI.d.map((II => qI[II])),
```

#### 4780. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40619` → after: `L40715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40715) · [Before (L40619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40619)

```diff
-         return pU.u.findIndex((UU => {
+         return eI.w.findIndex((II => {
```

#### 4781. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40627` → after: `L40723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40723) · [Before (L40627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40627)

```diff
-       const FU = tU.j[UU],
+       const sI = WI.l[II],
```

#### 4782. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40631-L40635` → after: `L40727-L40731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40727-L40731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40727-L40731) · [Before (L40631-L40635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40631-L40635)

```diff
-       if ((0, gU.j)(aU)) return (0, pU.I)(FU.name) === uU ? NU : null;
-       if (aU === pU.j) return dU;
-       if (aU === oU) return FU.name.endsWith("|Water") ? AU : null;
-       const [xU, LU] = nU.g[(FU.meta.rot || 1) - 1];
-       return (0, pU.L)(WU.makers.has(aU) ? "maker" : "user", [-xU, 0, -LU])
+       if ((0, TI.j)(QI)) return (0, eI.O)(sI.name) === RI ? MI : null;
+       if (QI === eI.m) return OI;
+       if (QI === AI) return sI.name.endsWith("|Water") ? lI : null;
+       const [JI, qI] = gI.f[(sI.meta.rot || 1) - 1];
+       return (0, eI.R)(cI.makers.has(QI) ? "maker" : "user", [-JI, 0, -qI])
```

#### 4783. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40648` → after: `L40744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40744) · [Before (L40648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40648)

```diff
-         return null !== CU && nU.has(null !== (oU = null === (WU = tU.j[eU]) || void 0 === WU ? void 0 : WU.meta.rootName) && void 0 !== oU ? oU : "") && !(0, pU.M)(NU, CU, bU[AU])
+         return null !== kI && gI.has(null !== (AI = null === (cI = WI.l[XI]) || void 0 === cI ? void 0 : cI.meta.rootName) && void 0 !== AI ? AI : "") && !(0, eI.T)(MI, kI, wI[lI])
```

#### 4784. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40653-L40654` → after: `L40749-L40750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40749-L40750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40749-L40750) · [Before (L40653-L40654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40653-L40654)

```diff
-       const uU = tU.j[UU];
-       return uU ? (0, pU.I)(uU.name) : null
+       const RI = WI.l[II];
+       return RI ? (0, eI.O)(RI.name) : null
```

#### 4785. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40663-L40664` → after: `L40759-L40760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40759-L40760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40759-L40760) · [Before (L40663-L40664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40663-L40664)

```diff
-             for (const FU of [!1, !0]) iU.set((0, gU.l)(UU, uU, FU), {
-               ZK: UU,
+             for (const sI of [!1, !0]) xI.set((0, TI.n)(II, RI, sI), {
+               Sz: II,
```

#### 4786. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40672-L40673` → after: `L40768-L40769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40768-L40769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40768-L40769) · [Before (L40672-L40673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40672-L40673)

```diff
-       length: gU.g + 1
-     }, ((UU, uU) => [(0, gU.m)(uU), uU])));
+       length: TI.i + 1
+     }, ((II, RI) => [(0, TI.q)(RI), RI])));
```

#### 4787. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40680` → after: `L40776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40776) · [Before (L40680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40680)

```diff
-         const LU = null !== (dU = null === (AU = tU.j[UU(uU + WU, FU + KU, aU + xU)]) || void 0 === AU ? void 0 : AU.name) && void 0 !== dU ? dU : "",
+         const qI = null !== (OI = null === (lI = WI.l[II(RI + cI, sI + zI, QI + JI)]) || void 0 === lI ? void 0 : lI.name) && void 0 !== OI ? OI : "",
```

#### 4788. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40682` → after: `L40778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40778) · [Before (L40682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40682)

```diff
-         return eU ? eU.ZK === gU && eU.full : (null !== (oU = function(UU) {
+         return XI ? XI.Sz === TI && XI.full : (null !== (AI = function(II) {
```

#### 4789. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40684-L40685` → after: `L40780-L40781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40780-L40781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40780-L40781) · [Before (L40684-L40685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40684-L40685)

```diff
-           return null !== (uU = GU.get(UU)) && void 0 !== uU ? uU : null
-         }(LU)) && void 0 !== oU ? oU : 0) > 0
+           return null !== (RI = HI.get(II)) && void 0 !== RI ? RI : null
+         }(qI)) && void 0 !== AI ? AI : 0) > 0
```

#### 4790. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40697` → after: `L40793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40793) · [Before (L40697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40697)

```diff
-         return xU.has(null !== (uU = null === (FU = tU.j[UU]) || void 0 === FU ? void 0 : FU.meta.rootName) && void 0 !== uU ? uU : "")
+         return JI.has(null !== (RI = null === (sI = WI.l[II]) || void 0 === sI ? void 0 : sI.meta.rootName) && void 0 !== RI ? RI : "")
```

#### 4791. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40701` → after: `L40797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40797) · [Before (L40701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40701)

```diff
-         return (null === (uU = tU.j[UU]) || void 0 === uU ? void 0 : uU.meta.rootName) === gU.c ? gU.f : null
+         return (null === (RI = WI.l[II]) || void 0 === RI ? void 0 : RI.meta.rootName) === TI.c ? TI.g : null
```

#### 4792. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40705-L40706` → after: `L40801-L40802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40801-L40802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40801-L40802) · [Before (L40705-L40706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40705-L40706)

```diff
-         const KU = null !== (AU = null === (oU = tU.j[nU]) || void 0 === oU ? void 0 : oU.name) && void 0 !== AU ? AU : "",
-           xU = dU || KU !== gU.f ? null !== (WU = (0, pU.I)(KU)) && void 0 !== WU ? WU : "water" : function(UU, uU, FU, tU) {
+         const zI = null !== (lI = null === (AI = WI.l[gI]) || void 0 === AI ? void 0 : AI.name) && void 0 !== lI ? lI : "",
+           JI = OI || zI !== TI.g ? null !== (cI = (0, eI.O)(zI)) && void 0 !== cI ? cI : "water" : function(II, RI, sI, WI) {
```

#### 4793. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40710` → after: `L40806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40806) · [Before (L40710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40710)

```diff
-               return null !== oU && "port" !== oU.kind && (0, pU.M)(NU, oU, bU[gU])
+               return null !== AI && "port" !== AI.kind && (0, eI.T)(MI, AI, wI[TI])
```

#### 4794. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40719` → after: `L40815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40815) · [Before (L40719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40719)

```diff
-               KU && (0, pU.M)(NU, KU, bU[dU]) && (gU |= 1 << dU)
+               zI && (0, eI.T)(MI, zI, wI[OI]) && (TI |= 1 << OI)
```

#### 4795. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40726` → after: `L40822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40822) · [Before (L40726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40726)

```diff
-         return (0, tU.l)((0, gU.l)(xU, LU, CU))
+         return (0, WI.p)((0, TI.n)(JI, qI, kI))
```

#### 4796. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40730` → after: `L40826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40826) · [Before (L40730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40730)

```diff
-   41759: (UU, uU, FU) => {
+   41626: (II, RI, sI) => {
```

#### 4797. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40735` → after: `L40831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40831) · [Before (L40735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40735)

```diff
-     var tU = FU(402),
+     var WI = sI(437),
```

#### 4798. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40737` → after: `L40833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40833) · [Before (L40737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40737)

```diff
-       gU = FU(41763),
+       TI = sI(41634),
```

#### 4799. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40748-L40749` → after: `L40844-L40845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40844-L40845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40844-L40845) · [Before (L40748-L40749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40748-L40749)

```diff
-         vy: function(UU, uU) {},
-         qT: null,
+         WK: function(II, RI) {},
+         lB: null,
```

#### 4800. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40752` → after: `L40848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40848) · [Before (L40752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40752)

```diff
-             const uU = UU.Gy.oV("collideEntitiesProjectile");
+             const RI = II.zK.xG("collideEntitiesProjectile");
```

#### 4801. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40764-L40767` → after: `L40860-L40863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40860-L40863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40860-L40863) · [Before (L40764-L40767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40764-L40767)

```diff
-         gU = UU.Gy.I6(uU),
-         pU = UU.Gy.sUU(uU),
-         nU = [gU.ZW.base[0] + pU.width / 2, gU.ZW.base[1] + pU.height / 2, gU.ZW.base[2] + pU.width / 2];
-       aU().add(nU, nU, null !== (FU = pU.aK) && void 0 !== FU ? FU : UU.aK), oU(UU, UU.Gy.getState(uU, "collideEntitiesProjectile"), tU, nU)
+         TI = II.zK.Y5(RI),
+         eI = II.zK.bII(RI),
+         gI = [TI.Ec.base[0] + eI.width / 2, TI.Ec.base[1] + eI.height / 2, TI.Ec.base[2] + eI.width / 2];
+       QI().add(gI, gI, null !== (sI = eI.uc) && void 0 !== sI ? sI : II.uc), AI(II, II.zK.getState(RI, "collideEntitiesProjectile"), WI, gI)
```

#### 4802. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40773` → after: `L40869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40869) · [Before (L40773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40773)

```diff
-       let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU.Gy.mC(uU.GV);
+       let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : II.zK.Fk(RI.pG);
```

#### 4803. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40780-L40781` → after: `L40876-L40877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40876-L40877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40876-L40877) · [Before (L40780-L40781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40780-L40781)

```diff
-         if (!UU.Gy.ZtU(tU.GV, "collideEntities")) continue;
-         if (!tU.BgU) continue;
+         if (!II.zK.LWI(WI.pG, "collideEntities")) continue;
+         if (!WI.BTI) continue;
```

#### 4804. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40783` → after: `L40879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40879) · [Before (L40783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40783)

```diff
-         if (nU = uU._lastPos, NU = AU[aU], (nU[0] >= NU[0][0] && nU[0] <= NU[1][0] && nU[1] >= NU[0][1] && nU[1] <= NU[1][1] && nU[2] >= NU[0][2] && nU[2] <= NU[1][2] || Math.abs(oU) <= gU) && (uU.callback(tU.GV), !UU.Gy.ZtU(uU.GV, "collideEntitiesProjectile"))) break
+         if (gI = RI._lastPos, MI = lI[QI], (gI[0] >= MI[0][0] && gI[0] <= MI[1][0] && gI[1] >= MI[0][1] && gI[1] <= MI[1][1] && gI[2] >= MI[0][2] && gI[2] <= MI[1][2] || Math.abs(AI) <= TI) && (RI.callback(WI.pG), !II.zK.LWI(RI.pG, "collideEntitiesProjectile"))) break
```

#### 4805. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40790` → after: `L40886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40886) · [Before (L40790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40790)

```diff
-       const uU = UU.Gy.oV("collideEntities");
+       const RI = II.zK.xG("collideEntities");
```

#### 4806. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40793-L40795` → after: `L40889-L40891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40889-L40891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40889-L40891) · [Before (L40793-L40795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40793-L40795)

```diff
-         const pU = UU.Gy.sUU(uU[gU].GV),
-           nU = uU[gU].IgU / 2,
-           NU = uU[gU].kgU / 2;
+         const eI = II.zK.bII(RI[TI].pG),
+           gI = RI[TI].VTI / 2,
+           MI = RI[TI].DTI / 2;
```

#### 4807. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40797-L40799` → after: `L40893-L40895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40893-L40895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40893-L40895) · [Before (L40797-L40799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40797-L40799)

```diff
-           [pU.vgU[0] - nU, pU.vgU[1] - NU, pU.vgU[2] - nU],
-           [pU.vgU[3] + nU, pU.vgU[4] + NU, pU.vgU[5] + nU]
-         ], aU().add(AU[gU][0], AU[gU][0], null !== (FU = pU.aK) && void 0 !== FU ? FU : UU.aK), aU().add(AU[gU][1], AU[gU][1], null !== (tU = pU.aK) && void 0 !== tU ? tU : UU.aK)
+           [eI.bTI[0] - gI, eI.bTI[1] - MI, eI.bTI[2] - gI],
+           [eI.bTI[3] + gI, eI.bTI[4] + MI, eI.bTI[5] + gI]
+         ], QI().add(lI[TI][0], lI[TI][0], null !== (sI = eI.uc) && void 0 !== sI ? sI : II.uc), QI().add(lI[TI][1], lI[TI][1], null !== (WI = eI.uc) && void 0 !== WI ? WI : II.uc)
```

#### 4808. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40804` → after: `L40900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40900) · [Before (L40804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40804)

```diff
-   40999: (UU, uU, FU) => {
+   40853: (II, RI, sI) => {
```

#### 4809. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40806-L40807` → after: `L40902-L40903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40902-L40903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40902-L40903) · [Before (L40806-L40807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40806-L40807)

```diff
-       d: () => dU,
-       g: () => AU
+       b: () => OI,
+       d: () => lI
```

#### 4810. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40809-L40811` → after: `L40905-L40907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40905-L40907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40905-L40907) · [Before (L40809-L40811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40809-L40811)

```diff
-     var tU = FU(40984),
-       aU = FU(8141),
-       gU = FU(8139);
+     var WI = sI(40830),
+       QI = sI(8205),
+       TI = sI(8198);
```

#### 4811. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40814-L40815` → after: `L40910-L40911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40910-L40911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40910-L40911) · [Before (L40814-L40815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40814-L40815)

```diff
-         this.GV = void 0, this.maxSpeed = 4, this.moveForce = 80, this.responsiveness = 20, this.movingFriction = 0, this.standingFriction = 5, this.boatStandingFriction = .4, this.gliderFriction = 0, this.airMoveMult = 1, this.jumpForce = 0, this.jumpTime = 500, this.isGliding = … [truncated]
-           type: aU.o.DEFAULT,
+         this.pG = void 0, this.maxSpeed = 4, this.moveForce = 80, this.responsiveness = 20, this.movingFriction = 0, this.standingFriction = 5, this.boatStandingFriction = .4, this.gliderFriction = 0, this.airMoveMult = 1, this.jumpForce = 0, this.jumpTime = 500, this.isGliding = … [truncated]
+           type: QI.q.DEFAULT,
```

#### 4812. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40821` → after: `L40917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40917) · [Before (L40821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40821)

```diff
-         }, this.fb = 0, this.steeringHeading = 0, this._steeringHeadingPrevTick = 0, this._steeringActiveLastTick = !1, this._lastTickVelocity = [0, 0, 0], this._beenOnSolidGroundSinceBhopBounce = !0, this.movementType = aU.l.NORMAL, this.movementTypeLastTick = aU.l.NORMAL, this. … [truncated]
+         }, this.fb = 0, this.steeringHeading = 0, this._steeringHeadingPrevTick = 0, this._steeringActiveLastTick = !1, this._lastTickVelocity = [0, 0, 0], this._beenOnSolidGroundSinceBhopBounce = !0, this.movementType = QI.m.NORMAL, this.movementTypeLastTick = QI.m.NORMAL, this. … [truncated]
```

#### 4813. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40830` → after: `L40926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40926) · [Before (L40830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40830)

```diff
-         return this.XW.Gy.I6(this.GV).atRestY() < 0
+         return this.dc.zK.Y5(this.pG).atRestY() < 0
```

#### 4814. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40836` → after: `L40932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40932) · [Before (L40836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40836)

```diff
-         return (0, tU.h)(this.XW, this.GV, !1)
+         return (0, WI.d)(this.dc, this.pG, !1)
```

#### 4815. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40839` → after: `L40935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40935) · [Before (L40839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40839)

```diff
-         return UU === aU.l.GLIDING ? this.hitWhilstGliding : this.hitWhilstFloating
+         return II === QI.m.GLIDING ? this.hitWhilstGliding : this.hitWhilstFloating
```

#### 4816. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40842` → after: `L40938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40938) · [Before (L40842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40842)

```diff
-         UU === aU.l.GLIDING ? this.hitWhilstGliding = uU : this.hitWhilstFloating = uU
+         II === QI.m.GLIDING ? this.hitWhilstGliding = RI : this.hitWhilstFloating = RI
```

#### 4817. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40848` → after: `L40944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40944) · [Before (L40848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40848)

```diff
-       const uU = UU.Gy.mtU(UU.pY);
+       const RI = II.zK.aWI(II.pU);
```

#### 4818. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40857-L40858` → after: `L40953-L40954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40953-L40954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40953-L40954) · [Before (L40857-L40858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40857-L40858)

```diff
-         vy: (uU, FU) => {
-           FU.XW = UU, nU = FU.isInCobweb, NU = FU.isInFluid
+         WK: (RI, sI) => {
+           sI.dc = II, gI = sI.isInCobweb, MI = sI.isInFluid
```

#### 4819. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40860` → after: `L40956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40956) · [Before (L40860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40860)

```diff
-         qT: null,
+         lB: null,
```

#### 4820. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40865` → after: `L40961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40961) · [Before (L40865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40865)

```diff
-   40499: (UU, uU, FU) => {
+   40325: (II, RI, sI) => {
```

#### 4821. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40867` → after: `L40963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40963) · [Before (L40867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40867)

```diff
-       e: () => tU
+       b: () => WI
```

#### 4822. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40901` → after: `L40997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40997) · [Before (L40901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40901)

```diff
-   41130: (UU, uU, FU) => {
+   40970: (II, RI, sI) => {
```

#### 4823. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40903` → after: `L40999-L41000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40999-L41000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L40999-L41000) · [Before (L40903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40903)

```diff
-       d: () => eU,
+       b: () => XI,
+       f: () => eI,
```

#### 4824. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40908-L40911` → after: `L41003-L41007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41003-L41007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41003-L41007) · [Before (L40908-L40911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40908-L40911)

```diff
-       n: () => NU,
-       q: () => WU,
-       s: () => LU,
-       t: () => xU
+       o: () => lI,
+       p: () => MI,
+       t: () => cI,
+       v: () => qI,
+       x: () => JI
```

#### 4825. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40913-L40915` → after: `L41009-L41011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41009-L41011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41009-L41011) · [Before (L40913-L40915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40913-L40915)

```diff
-     var tU = FU(221),
-       aU = FU(11314),
-       gU = FU(41137);
+     var WI = sI(237),
+       QI = sI(11309),
+       TI = sI(40977);
```

#### 4826. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40918` → after: `L41014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41014) · [Before (L40918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40918)

```diff
-       return null !== uU && void 0 !== uU ? uU : UU ? 0 : tU.e.ezBridgeGrowMs
+       return null !== RI && void 0 !== RI ? RI : II ? 0 : WI.i.ezBridgeGrowMs
```

#### 4827. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40943-L40944` → after: `L41039-L41040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41039-L41040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41039-L41040) · [Before (L40943-L40944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40943-L40944)

```diff
-       const uU = aU.j[UU];
-       return !!uU && (!(UU in gU.f) && (uU.model ? "Slab" === uU.model : !uU.twoDBlockItem))
+       const RI = QI.l[II];
+       return !!RI && (!(II in TI.i) && (RI.model ? "Slab" === RI.model : !RI.twoDBlockItem))
```

#### 4828. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40956` → after: `L41052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41052) · [Before (L40956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40956)

```diff
-       return KU(uU.startedAtMs, uU.endsAtMs, FU) >= tU ? uU : UU
+       return zI(RI.startedAtMs, RI.endsAtMs, sI) >= WI ? RI : II
```

#### 4829. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40970` → after: `L41066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41066) · [Before (L40970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40970)

```diff
-   41100: (UU, uU, FU) => {
+   40951: (II, RI, sI) => {
```

#### 4830. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40975-L40977` → after: `L41070-L41071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41070-L41071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41070-L41071) · [Before (L40975-L40977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40975-L40977)

```diff
-       i: () => KU,
-       k: () => oU,
-       l: () => nU,
+       j: () => kI,
+       n: () => zI,
```

#### 4831. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40979-L40980` → after: `L41073-L41076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41073-L41076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41073-L41076) · [Before (L40979-L40980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40979-L40980)

```diff
-       p: () => NU,
-       r: () => WU
+       s: () => gI,
+       t: () => wI,
+       u: () => MI,
+       y: () => cI
```

#### 4832. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40982-L40983` → after: `L41078-L41079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41078-L41079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41078-L41079) · [Before (L40982-L40983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40982-L40983)

```diff
-     var tU = FU(11412),
-       aU = FU(11314);
+     var WI = sI(11388),
+       QI = sI(11309);
```

#### 4833. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40985` → after: `L41081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41081) · [Before (L40985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40985)

```diff
-         const uU = (0, tU.j)(UU.source, UU.reach).map((UU => aU.j[UU].id)),
+         const RI = (0, WI.h)(II.source, II.reach).map((II => QI.l[II].id)),
```

#### 4834. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40993-L40994` → after: `L41089-L41090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41089-L41090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41089-L41090) · [Before (L40993-L40994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40993-L40994)

```diff
-           sourceId: aU.j[UU.source].id,
-           fallingId: aU.j[(0, tU.f)(UU.source)].id,
+           sourceId: QI.l[II.source].id,
+           fallingId: QI.l[(0, WI.e)(II.source)].id,
```

#### 4835. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L40997` → after: `L41093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41093) · [Before (L40997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L40997)

```diff
-           stillId: aU.j[UU.still].id
+           stillId: QI.l[II.still].id
```

#### 4836. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41031` → after: `L41127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41127) · [Before (L41031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41031)

```diff
-       return null !== (uU = null === (FU = NU(UU)) || void 0 === FU ? void 0 : FU.kind.family) && void 0 !== uU ? uU : WU(UU)
+       return null !== (RI = null === (sI = MI(II)) || void 0 === sI ? void 0 : sI.kind.family) && void 0 !== RI ? RI : cI(II)
```

#### 4837. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41036` → after: `L41132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41132) · [Before (L41036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41036)

```diff
-       return null === UU ? null : null !== (uU = AU.get(UU)) && void 0 !== uU ? uU : null
+       return null === II ? null : null !== (RI = lI.get(II)) && void 0 !== RI ? RI : null
```

#### 4838. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41038` → after: `L41134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41134) · [Before (L41038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41038)

```diff
-     aU.j.Obsidian.id, aU.j["Messy Stone"].id;
+     QI.l.Obsidian.id, QI.l["Messy Stone"].id;
```

#### 4839. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41068` → after: `L41164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41164) · [Before (L41068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41068)

```diff
-   41048: (UU, uU, FU) => {
+   40912: (II, RI, sI) => {
```

#### 4840. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41075-L41078` → after: `L41170-L41172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41170-L41172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41170-L41172) · [Before (L41075-L41078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41075-L41078)

```diff
-       C: () => bU,
-       c: () => qU,
-       g: () => yU,
-       h: () => hU,
+       E: () => kI,
+       F: () => wI,
+       e: () => EI,
```

#### 4841. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41081` → after: `L41176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41176) · [Before (L41081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41081)

```diff
-       m: () => pU,
+       o: () => gI,
```

#### 4842. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41083-L41084` → after: `L41178-L41180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41178-L41180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41178-L41180) · [Before (L41083-L41084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41083-L41084)

```diff
-       u: () => cU,
-       y: () => EU
+       s: () => TI,
+       v: () => dI,
+       x: () => KI
```

#### 4843. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41108` → after: `L41204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41204) · [Before (L41108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41108)

```diff
-       return `~${function(UU){return UU.length<2?UU:":"===UU[1]?UU[0]:UU[0]+UU[1]}(uU)}~${UU}`
+       return `~${function(II){return II.length<2?II:":"===II[1]?II[0]:II[0]+II[1]}(RI)}~${II}`
```

#### 4844. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41177` → after: `L41273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41273) · [Before (L41177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41177)

```diff
-       if (aU <= uU) return `t ${UU}`;
+       if (QI <= RI) return `t ${II}`;
```

#### 4845. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41221` → after: `L41317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41317) · [Before (L41221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41221)

```diff
-   41523: (UU, uU, FU) => {
+   41366: (II, RI, sI) => {
```

#### 4846. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41223-L41225` → after: `L41319-L41321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41319-L41321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41319-L41321) · [Before (L41223-L41225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41223-L41225)

```diff
-       b: () => NU,
-       c: () => nU,
-       e: () => dU
+       e: () => MI,
+       h: () => gI,
+       k: () => OI
```

#### 4847. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41227-L41229` → after: `L41323-L41325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41323-L41325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41323-L41325) · [Before (L41227-L41229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41227-L41229)

```diff
-     var tU = FU(8141),
-       aU = FU(384),
-       gU = FU(721);
+     var WI = sI(8205),
+       QI = sI(421),
+       TI = sI(744);
```

#### 4848. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41237` → after: `L41333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41333) · [Before (L41237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41237)

```diff
-       for (let uU = 0; uU < gU.p; uU++)
+       for (let RI = 0; RI < TI.r; RI++)
```

#### 4849. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41244` → after: `L41340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41340) · [Before (L41244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41244)

```diff
-       for (let tU = 0; tU < gU.p; tU++) {
+       for (let WI = 0; WI < TI.r; WI++) {
```

#### 4850. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41247` → after: `L41343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41343) · [Before (L41247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41247)

```diff
-         if (pU(aU)) uU += null !== (FU = aU.amount) && void 0 !== FU ? FU : 1
+         if (eI(QI)) RI += null !== (sI = QI.amount) && void 0 !== sI ? sI : 1
```

#### 4851. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41253-L41255` → after: `L41349-L41351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41349-L41351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41349-L41351) · [Before (L41253-L41255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41253-L41255)

```diff
-       if (FU !== tU.l.GLIDING && gU !== tU.l.GLIDING) return;
-       const pU = UU.Gy.mtU(uU);
-       if (pU.gliderFuelCooldownEnd = 0, FU === tU.l.GLIDING) {
+       if (sI !== WI.m.GLIDING && TI !== WI.m.GLIDING) return;
+       const eI = II.zK.aWI(RI);
+       if (eI.gliderFuelCooldownEnd = 0, sI === WI.m.GLIDING) {
```

#### 4852. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41257-L41258` → after: `L41353-L41354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41353-L41354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41353-L41354) · [Before (L41257-L41258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41257-L41258)

```diff
-         const FU = null === (NU = UU.Gy.eaU(uU)) || void 0 === NU ? void 0 : NU.inventory;
-         FU && null !== nU(FU) && UU.bloxd.startGliderFuelCooldown(uU, pU, aU.f.getFirecrackerCooldownMultiplier(FU.getItemAtSelectedSlot()))
+         const sI = null === (MI = II.zK.qQI(RI)) || void 0 === MI ? void 0 : MI.inventory;
+         sI && null !== gI(sI) && II.bloxd.startGliderFuelCooldown(RI, eI, QI.c.getFirecrackerCooldownMultiplier(sI.getItemAtSelectedSlot()))
```

#### 4853. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41262` → after: `L41358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41358) · [Before (L41262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41262)

```diff
-   40125: (UU, uU, FU) => {
+   39956: (II, RI, sI) => {
```

#### 4854. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41268` → after: `L41364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41364) · [Before (L41268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41268)

```diff
-       e: () => tU
+       d: () => WI
```

#### 4855. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41271` → after: `L41367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41367) · [Before (L41271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41271)

```diff
-   41351: (UU, uU, FU) => {
+   41179: (II, RI, sI) => {
```

#### 4856. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41277` → after: `L41371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41371) · [Before (L41277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41277)

```diff
-       j: () => oU,
+       i: () => eI,
```

#### 4857. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41279` → after: `L41373-L41375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41373-L41375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41373-L41375) · [Before (L41279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41279)

```diff
-       l: () => aU
+       l: () => AI,
+       o: () => lI,
+       r: () => QI
```

#### 4858. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41281` → after: `L41377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41377) · [Before (L41281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41281)

```diff
-     var tU = FU(3443);
+     var WI = sI(3450);
```

#### 4859. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41284` → after: `L41380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41380) · [Before (L41284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41284)

```diff
-       const uU = new tU.l(`blockBreakDrop|${UU}`);
+       const RI = new WI.h(`blockBreakDrop|${II}`);
```

#### 4860. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41289` → after: `L41385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41385) · [Before (L41289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41289)

```diff
-       UU.gravityMultiplier = 2, UU.friction = 4, UU.YA = .02, UU.uK = 0, UU.fluidDrag = .2
+       II.gravityMultiplier = 2, II.friction = 4, II.yl = .02, II.Yc = 0, II.fluidDrag = .2
```

#### 4861. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41314` → after: `L41410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41410) · [Before (L41314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41314)

```diff
-   41515: (UU, uU, FU) => {
+   41357: (II, RI, sI) => {
```

#### 4862. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41317` → after: `L41413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41413) · [Before (L41317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41317)

```diff
-       g: () => gU
+       h: () => TI
```

#### 4863. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41344` → after: `L41440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41440) · [Before (L41344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41344)

```diff
-   40242: (UU, uU, FU) => {
+   40078: (II, RI, sI) => {
```

#### 4864. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41361-L41364` → after: `L41457-L41460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41457-L41460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41457-L41460) · [Before (L41361-L41364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41361-L41364)

```diff
-       e: () => pU,
-       i: () => tU,
-       k: () => gU,
-       l: () => aU
+       d: () => eI,
+       g: () => WI,
+       j: () => TI,
+       m: () => QI
```

#### 4865. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41367` → after: `L41463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41463) · [Before (L41367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41367)

```diff
-   40237: (UU, uU, FU) => {
+   40075: (II, RI, sI) => {
```

#### 4866. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41371-L41372` → after: `L41467-L41468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41467-L41468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41467-L41468) · [Before (L41371-L41372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41371-L41372)

```diff
-     var tU = FU(40242),
-       aU = FU(11314);
+     var WI = sI(40078),
+       QI = sI(11309);
```

#### 4867. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41377` → after: `L41473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41473) · [Before (L41377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41377)

```diff
-     for (const AU of Object.keys(aU.o))(0, tU.i)(AU) ? gU.push(AU) : (0, tU.l)(AU) && pU.push(AU), (0, tU.k)(AU) && nU.push(AU), (AU.includes(" Bed Head") || AU.includes(" Strongbed Head")) && NU.push(AU);
+     for (const lI of Object.keys(QI.t))(0, WI.g)(lI) ? TI.push(lI) : (0, WI.m)(lI) && eI.push(lI), (0, WI.j)(lI) && gI.push(lI), (lI.includes(" Bed Head") || lI.includes(" Strongbed Head")) && MI.push(lI);
```

#### 4868. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41387` → after: `L41483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41483) · [Before (L41387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41387)

```diff
-   41786: (UU, uU, FU) => {
+   41659: (II, RI, sI) => {
```

#### 4869. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41389` → after: `L41485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41485) · [Before (L41389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41389)

```diff
-       d: () => gU,
+       e: () => TI,
```

#### 4870. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41392-L41393` → after: `L41488-L41489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41488-L41489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41488-L41489) · [Before (L41392-L41393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41392-L41393)

```diff
-     var tU = FU(41784),
-       aU = FU(41795);
+     var WI = sI(41656),
+       QI = sI(41664);
```

#### 4871. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41402` → after: `L41498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41498) · [Before (L41402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41402)

```diff
-       const AU = (0, tU.d)(uU),
+       const lI = (0, WI.c)(RI),
```

#### 4872. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41407-L41410` → after: `L41503-L41506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41503-L41506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41503-L41506) · [Before (L41407-L41410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41407-L41410)

```diff
-         LU = Math.min(Math.max(oU * UU, pU), aU.e),
-         eU = Math.min(Math.max(WU * UU, nU), aU.c),
-         bU = Math.max(KU * Math.min(UU, aU.e / oU), NU),
-         qU = Math.max(xU * Math.min(UU, aU.c / WU), dU);
+         qI = Math.min(Math.max(AI * II, eI), QI.f),
+         XI = Math.min(Math.max(cI * II, gI), QI.d),
+         wI = Math.max(zI * Math.min(II, QI.f / AI), MI),
+         EI = Math.max(JI * Math.min(II, QI.d / cI), OI);
```

#### 4873. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41416` → after: `L41512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41512) · [Before (L41416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41416)

```diff
-         shadowSize: gU * UU * (null !== (FU = AU.modelScale) && void 0 !== FU ? FU : 1)
+         shadowSize: TI * II * (null !== (sI = lI.modelScale) && void 0 !== sI ? sI : 1)
```

#### 4874. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41420` → after: `L41516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41516) · [Before (L41420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41420)

```diff
-   41039: (UU, uU, FU) => {
+   40895: (II, RI, sI) => {
```

#### 4875. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41423-L41424` → after: `L41520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41520) · [Before (L41423-L41424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41423-L41424)

```diff
-       h: () => dU,
-       l: () => nU
+       g: () => gI
```

#### 4876. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41426-L41427` → after: `L41522-L41523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41522-L41523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41522-L41523) · [Before (L41426-L41427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41426-L41427)

```diff
-     var tU = FU(41041),
-       aU = FU(4686),
+     var WI = sI(40904),
+       QI = sI(4600),
```

#### 4877. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41431` → after: `L41527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41527) · [Before (L41431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41431)

```diff
-       return `${UU}|${uU}|${FU}`
+       return `${II}|${RI}|${sI}`
```

#### 4878. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41438` → after: `L41534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41534) · [Before (L41438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41438)

```diff
-     const NU = FU(221).e.Eo;
+     const MI = sI(237).i.kA;
```

#### 4879. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41446` → after: `L41542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41542) · [Before (L41446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41446)

```diff
-   40995: (UU, uU, FU) => {
+   40847: (II, RI, sI) => {
```

#### 4880. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41448` → after: `L41544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41544) · [Before (L41448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41448)

```diff
-       c: () => pU
+       d: () => eI
```

#### 4881. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41450-L41451` → after: `L41546-L41547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41546-L41547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41546-L41547) · [Before (L41450-L41451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41450-L41451)

```diff
-     var tU = FU(11314),
-       aU = FU(384);
+     var WI = sI(11309),
+       QI = sI(421);
```

#### 4882. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41526` → after: `L41622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41622) · [Before (L41526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41526)

```diff
-       pU = (0, aU.$)(tU.o, (UU => {
+       eI = (0, QI.ib)(WI.t, (II => {
```

#### 4883. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41528-L41529` → after: `L41624-L41625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41624-L41625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41624-L41625) · [Before (L41528-L41529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41528-L41529)

```diff
-         const NU = (0, tU.h)(UU);
-         return null !== (uU = null !== (FU = null === (aU = gU[NU]) || void 0 === aU ? void 0 : aU.upForceScalar) && void 0 !== FU ? FU : null === (pU = tU.o[UU]) || void 0 === pU || null === (nU = pU.climbableInside) || void 0 === nU ? void 0 : nU.upForceScalar) && void 0 !== uU … [truncated]
+         const MI = (0, WI.i)(II);
+         return null !== (RI = null !== (sI = null === (QI = TI[MI]) || void 0 === QI ? void 0 : QI.upForceScalar) && void 0 !== sI ? sI : null === (eI = WI.t[II]) || void 0 === eI || null === (gI = eI.climbableInside) || void 0 === gI ? void 0 : gI.upForceScalar) && void 0 !== RI … [truncated]
```

#### 4884. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41532` → after: `L41628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41628) · [Before (L41532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41532)

```diff
-   41105: (UU, uU, FU) => {
+   40953: (II, RI, sI) => {
```

#### 4885. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41537` → after: `L41633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41633) · [Before (L41537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41537)

```diff
-       d: () => aU,
+       b: () => QI,
```

#### 4886. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41539-L41541` → after: `L41635-L41637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41635-L41637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41635-L41637) · [Before (L41539-L41541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41539-L41541)

```diff
-       i: () => tU,
-       k: () => gU,
-       n: () => pU
+       f: () => WI,
+       h: () => TI,
+       k: () => eI
```

#### 4887. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41544` → after: `L41640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41640) · [Before (L41544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41544)

```diff
-       ZH: 0,
+       uB: 0,
```

#### 4888. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41551` → after: `L41647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41647) · [Before (L41551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41551)

```diff
-       const NU = gU ? UU.ZH + pU : 0;
+       const MI = TI ? II.uB + eI : 0;
```

#### 4889. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41553` → after: `L41649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41649) · [Before (L41553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41553)

```diff
-         ZH: NU,
+         uB: MI,
```

#### 4890. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41566` → after: `L41662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41662) · [Before (L41566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41566)

```diff
-   8139: (UU, uU, FU) => {
+   8198: (II, RI, sI) => {
```

#### 4891. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41568-L41570` → after: `L41664-L41666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41664-L41666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41664-L41666) · [Before (L41568-L41570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41568-L41570)

```diff
-       b: () => oU,
-       c: () => aU,
-       d: () => WU
+       d: () => AI,
+       h: () => QI,
+       l: () => cI
```

#### 4892. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41572` → after: `L41668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41668) · [Before (L41572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41572)

```diff
-     var tU = FU(8141);
+     var WI = sI(8205);
```

#### 4893. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41575` → after: `L41671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41671) · [Before (L41575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41575)

```diff
-       return UU && uU === tU.o.DEFAULT
+       return II && RI === WI.q.DEFAULT
```

#### 4894. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41585` → after: `L41681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41681) · [Before (L41585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41585)

```diff
-         this.ft = 0, this.lt = 0, this.yVelocity = 0
+         this.PW = 0, this.yW = 0, this.yVelocity = 0
```

#### 4895. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41588` → after: `L41684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41684) · [Before (L41588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41588)

```diff
-         this.ft = 0, this.lt = 0, this.yVelocity = 0
+         this.PW = 0, this.yW = 0, this.yVelocity = 0
```

#### 4896. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41594-L41595` → after: `L41690-L41691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41690-L41691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41690-L41691) · [Before (L41594-L41595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41594-L41595)

```diff
-       UU.ft = uU ? Math.min(UU.ft + pU / gU * aU, pU) : 0, 0 === FU ? UU.lt = 0 : tU ? UU.lt = aU : UU.lt += aU;
-       const oU = Math.min(UU.lt, gU) / gU,
+       II.PW = RI ? Math.min(II.PW + eI / TI * QI, eI) : 0, 0 === sI ? II.yW = 0 : WI ? II.yW = QI : II.yW += QI;
+       const AI = Math.min(II.yW, TI) / TI,
```

#### 4897. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41600` → after: `L41696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41696) · [Before (L41600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41600)

```diff
-   41795: (UU, uU, FU) => {
+   41664: (II, RI, sI) => {
```

#### 4898. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41602-L41603` → after: `L41698-L41699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41698-L41699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41698-L41699) · [Before (L41602-L41603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41602-L41603)

```diff
-       c: () => aU,
-       e: () => tU
+       d: () => QI,
+       f: () => WI
```

#### 4899. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41609` → after: `L41705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41705) · [Before (L41609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41609)

```diff
-   40955: (UU, uU, FU) => {
+   40800: (II, RI, sI) => {
```

#### 4900. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41611-L41613` → after: `L41707-L41709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41707-L41709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41707-L41709) · [Before (L41611-L41613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41611-L41613)

```diff
-       d: () => NU,
-       e: () => pU,
-       g: () => nU
+       c: () => MI,
+       g: () => eI,
+       j: () => gI
```

#### 4901. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41615` → after: `L41711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41711) · [Before (L41615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41615)

```diff
-     var tU = FU(402),
+     var WI = sI(437),
```

#### 4902. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41617` → after: `L41713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41713) · [Before (L41617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41617)

```diff
-       gU = FU(384);
+       TI = sI(421);
```

#### 4903. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41620` → after: `L41716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41716) · [Before (L41620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41620)

```diff
-     const qU = [140, 0, 1, 33, 117, "a", "i", "g", 5, "f", "d", 8, 255, "length", 2, 146, 40, "undefined", void 0, "c", 4, 203, 229, 63, 6, "fromCodePoint", 7, 12, "push", 71, "b", 3, !0, 256, 65537, 100, 30, 119, 84, 9, 246, 91, 8191, 88, 13, 14, 96, "h", 249, 241, 188, 45, 62,  … [truncated]
+     const EI = [2, 0, 1, "h", "c", "a", "i", "g", 226, 188, 4, 8, 255, "length", "e", 30, 178, "undefined", void 0, 53, 248, 38, 63, 6, "fromCodePoint", 7, 12, "push", 121, 112, 9, 91, 8191, 88, 13, 14, 3, 86, 103, "f", "d", "b", 105, 229, 181, 65, 199, 17, 119, 5, 71, 191, 72, 2 … [truncated]
```

#### 4904. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41624-L41625` → after: `L41720-L41721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41720-L41721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41720-L41721) · [Before (L41624-L41625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41624-L41625)

```diff
-         for (EU(UU[qU[13]] = qU[2], UU[qU[5]] = '6tDLHnflOJXCjWKSoNmMQ,@z(xk{!)5.U[3iAY*P`EI71<eG0r~h%;Vu|w#ds4a/v2B^&}]yFc?8pb+T9"Rq=_$:Zg>', UU[-qU[0]] = "" + (UU[qU[1]] || ""), UU[-qU[4]] = UU[-qU[0]].length, UU[qU[10]] = [], UU[qU[8]] = qU[1], UU[qU[9]] = qU[1], UU[qU[7]] = - … [truncated]
-           if (UU[qU[6]] = UU[qU[5]].indexOf(UU[-qU[0]][UU[-qU[3]]]), UU[qU[6]] !== -qU[2])
+         for (KI(II[EI[13]] = EI[2], II[EI[5]] = 'LOgu9H^=8lRGt>1/;JUj0:pPkvAsr_[D`WX,eFQ3CE<ZVI52"?&wh|Y4!d)Tqc}fxm@.a%KS6BM*niozN$y+(]{7~#b', II[EI[0]] = "" + (II[EI[1]] || ""), II[EI[4]] = II[EI[0]].length, II[EI[10]] = [], II[-EI[8]] = EI[1], II[EI[9]] = EI[1], II[EI[7]] = -EI … [truncated]
+           if (II[EI[6]] = II[EI[5]].indexOf(II[EI[0]][II[EI[3]]]), II[EI[6]] !== -EI[2])
```

#### 4905. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41628` → after: `L41724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41724) · [Before (L41628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41628)

```diff
-               EU(UU[qU[7]] += UU[qU[6]] * qU[41], UU[qU[8]] |= UU[qU[7]] << UU[qU[9]], UU[qU[9]] += (UU[qU[7]] & qU[42]) > qU[43] ? qU[44] : qU[45]);
+               KI(II[EI[7]] += II[EI[6]] * EI[31], II[-EI[8]] |= II[EI[7]] << II[EI[9]], II[EI[9]] += (II[EI[7]] & EI[32]) > EI[33] ? EI[34] : EI[35]);
```

#### 4906. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41630-L41631` → after: `L41726-L41727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41726-L41727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41726-L41727) · [Before (L41630-L41631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41630-L41631)

```diff
-                 EU(UU[qU[10]].push(UU[qU[8]] & qU[12]), UU[qU[8]] >>= qU[11], UU[qU[9]] -= qU[11])
-               } while (UU[qU[9]] > qU[26]);
+                 KI(II[EI[10]].push(II[-EI[8]] & EI[12]), II[-EI[8]] >>= EI[11], II[EI[9]] -= EI[11])
+               } while (II[EI[9]] > EI[25]);
```

#### 4907. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41633` → after: `L41729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41729) · [Before (L41633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41633)

```diff
-             } return UU[qU[7]] > -qU[2] && UU[qU[10]].push((UU[qU[8]] | UU[qU[7]] << UU[qU[9]]) & qU[12]), vU(UU[qU[10]])
+             } return II[EI[7]] > -EI[2] && II[EI[10]].push((II[-EI[8]] | II[EI[7]] << II[EI[9]]) & EI[12]), bI(II[EI[10]])
```

#### 4908. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41642-L41643` → after: `L41738-L41739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41738-L41739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41738-L41739) · [Before (L41642-L41643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41642-L41643)

```diff
-     EU(dU = {}, AU = ['caEf@~[Mf#d|JFP.qcUf:}nMj2&|=ilx20zftAt;"/w%!G>IMVvc6TntRS', "]Vz5vs353/1d|dgiQm7U6?=`,vXXU{0kr./r$~`%IaJVp{MQ5?0c{_#D", "eyofZqtEY#`cj0n7DrUh{", "1QwhX~4zT/GdvL03Jt", "9aXbX}tEI2YBtA,iYQ6f", "^0]ucw:wT;YT=ik)YJAb.G3je;6FiK:o", '+Ko+9"PMXdBxDnJ*U0MXxGBf"J', … [truncated]
-       EU(UU[qU[13]] = qU[1], UU[qU[5]] = [function() {
+     KI(OI = {}, lI = [',"kYO|Y5J@VhPQIjEakl', "5Ddw|3l=Wl]K0/gPCuu", "6Dd^D2YC{x16HFoALqz^c3#J_1", "=f*8!3Le&jHYzA?A%J/hkQPE*m6N?vb<`uo=0&.dHjYN=us_W^Mwr", 'SYkWg"2fQxa,me^vxalYZB=E,d`}QF#_tAa_o"N^"ly.a9p,19Shc")5r13', ",lrMXNxkb0s})%V3ldnDF?}go|:0@%zs;tj`n4O>T0rs=&^", '$^WssB/jd … [truncated]
+       KI(II[EI[13]] = EI[1], II[EI[16]] = [function() {
```

#### 4909. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41653` → after: `L41749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41749) · [Before (L41653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41653)

```diff
-         EU(UU[qU[2]] = Object, UU[qU[14]][qU[28]]("".__proto__.constructor.name))
+         KI(II[EI[2]] = Object, II[EI[14]][EI[27]]("".__proto__.constructor.name))
```

#### 4910. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41655-L41657` → after: `L41751-L41753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41751-L41753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41751-L41753) · [Before (L41655-L41657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41655-L41657)

```diff
-       UU: for (UU[-qU[15]] = qU[1]; UU[-qU[15]] < UU[qU[5]][qU[13]]; UU[-qU[15]]++) try {
-         for (UU[qU[2]] = UU[qU[5]][UU[-qU[15]]](), UU[-qU[16]] = qU[1]; UU[-qU[16]] < UU[qU[14]][qU[13]]; UU[-qU[16]]++)
-           if (typeof UU[qU[2]][UU[qU[14]][UU[-qU[16]]]] === qU[17]) continue UU;
+       II: for (II[EI[15]] = EI[1]; II[EI[15]] < II[EI[16]][EI[13]]; II[EI[15]]++) try {
+         for (II[EI[2]] = II[EI[16]][II[EI[15]]](), II[EI[10]] = EI[1]; II[EI[10]] < II[EI[14]][EI[13]]; II[EI[10]]++)
+           if (typeof II[EI[2]][II[EI[14]][II[EI[10]]]] === EI[17]) continue II;
```

#### 4911. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41661-L41662` → after: `L41757-L41758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41757-L41758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41757-L41758) · [Before (L41661-L41662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41661-L41662)

```diff
-     }() || {}, WU = oU.TextDecoder, KU = oU.Uint8Array, xU = oU.po, LU = oU.String || String, eU = oU.Array || Array, bU = function(...UU) {
-       return EU(UU[qU[13]] = qU[1], UU[qU[29]] = new eU(128), UU[qU[30]] = LU[qU[25]] || LU.fromCharCode, UU[qU[19]] = []),
+     }() || {}, cI = AI.TextDecoder, zI = AI.Uint8Array, JI = AI.TA, qI = AI.String || String, XI = AI.Array || Array, wI = function(...II) {
+       return KI(II[EI[13]] = EI[1], II[-EI[19]] = new XI(EI[67]), II[EI[28]] = qI[EI[24]] || qI.fromCharCode, II[-EI[20]] = []),
```

#### 4912. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41664-L41698` → after: `L41760-L41761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41760-L41761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41760-L41761) · [Before (L41664-L41698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41664-L41698)

```diff
-           for (EU(uU[qU[13]] = qU[2], uU[qU[2]] = qU[18], uU[qU[22]] = qU[18], uU[qU[21]] = uU[qU[1]][qU[13]], UU[qU[19]][qU[13]] = qU[1]), uU[qU[20]] = qU[1]; uU[qU[20]] < uU[qU[21]];) EU(uU[qU[22]] = uU[qU[1]][uU[qU[20]]++], uU[qU[22]] <= 127 ? uU[qU[2]] = uU[qU[22]] : uU[qU[22 … [truncated]
-           return UU[qU[19]].join("")
-         }
-     }()), CU(82) + "B" in iU && function(...UU) {
-       UU[qU[13]] = qU[1];
-       const uU = require("big-integer");
-       EU(UU[qU[5]] = class {
-         static randomPrime(...UU) {
-           UU[qU[13]] = qU[2];
-           const FU = uU.one.shiftLeft(UU[qU[1]] - qU[2]),
-             tU = uU.one.shiftLeft(UU[qU[1]]).prev();
-           for (; qU[32];) {
-             let UU = uU.randBetween(FU, tU);
-             if (UU.isProbablePrime(qU[33])) return UU
-           }
-         }
- ... (19 more removed lines; see GitHub link above)
+           for (KI(RI[EI[13]] = EI[2], RI[EI[21]] = EI[18], RI[EI[0]] = EI[18], RI[EI[19]] = RI[EI[1]][EI[13]], II[-EI[20]][EI[13]] = EI[1]), RI[EI[10]] = EI[1]; RI[EI[10]] < RI[EI[19]];) KI(RI[EI[0]] = RI[EI[1]][RI[EI[10]]++], RI[EI[0]] <= EI[66] ? RI[EI[21]] = RI[EI[0]] : RI[EI[ … [truncated]
+           return II[-EI[20]].join("")
```

#### 4913. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41700-L41720` → after: `L41763-L41767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41763-L41767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41763-L41767) · [Before (L41700-L41720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41700-L41720)

```diff
-         static encode(...UU) {
-           UU[qU[13]] = qU[2];
-           const FU = UU[qU[1]].split("").map((UU => UU.charCodeAt())).join("");
-           return uU(FU)
-         }
-         static decode(...UU) {
-           UU[qU[13]] = qU[2];
-           const uU = UU[qU[1]].toString();
-           UU[qU[5]] = "";
-           for (let FU = qU[1]; FU < uU.length; FU += qU[14]) {
-             let tU = Number(uU.substr(FU, qU[14]));
-             tU <= qU[36] ? (UU[qU[5]] += String.fromCharCode(Number(uU.substr(FU, qU[31]))), FU++) : UU[qU[5]] += String.fromCharCode(tU)
-           }
-           return UU[qU[5]]
-         }
-       }, module.exports = UU[qU[5]])
- ... (5 more removed lines; see GitHub link above)
+     }());
+     const SI = QI()[kI(EI[54])](),
+       HI = QI()[kI(EI[54])](),
+       pI = QI()[kI(EI[54])](),
+       vI = EI[26];
```

#### 4914. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41728-L41730` → after: `L41775-L41777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41775-L41777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41775-L41777) · [Before (L41728-L41730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41728-L41730)

```diff
-           for (EU(UU[qU[13]] = qU[2], UU[qU[40]] = ',PhSsrjlAmYq=#JBu.(3[cN~gfE|CIp4]8eMi1%)LU"d7ob{*vOFQH2`K@w_GD+RT5x9^;Z?W0>6$XV/}yn!kta&:z<', UU[qU[14]] = "" + (UU[qU[1]] || ""), UU[qU[19]] = UU[qU[14]].length, UU[qU[10]] = [], UU[qU[8]] = qU[1], UU[qU[24]] = qU[1], UU[qU[7]] … [truncated]
-             if (UU[qU[39]] = UU[qU[40]].indexOf(UU[qU[14]][UU[-qU[0]]]), UU[qU[39]] !== -qU[2])
-               if (UU[qU[7]] < qU[1]) UU[qU[7]] = UU[qU[39]];
+           for (KI(II[EI[13]] = EI[2], II[EI[2]] = '04%8_v;$:a.HM|9P}umtADU{zeB,>qg1C/X2sr*R5)K!E[F(nNow7Jf<T&Si~#6y^khZIGx3LVc?dp@]Qj`"+=WOYbl', II[EI[0]] = "" + (II[EI[1]] || ""), II[EI[36]] = II[EI[0]].length, II[EI[57]] = [], II[EI[14]] = EI[1], II[-EI[56]] = EI[1], II[EI[7]]  … [truncated]
+             if (II[EI[6]] = II[EI[2]].indexOf(II[EI[0]][II[-EI[55]]]), II[EI[6]] !== -EI[2])
+               if (II[EI[7]] < EI[1]) II[EI[7]] = II[EI[6]];
```

#### 4915. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41732` → after: `L41779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41779) · [Before (L41732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41732)

```diff
-                 EU(UU[qU[7]] += UU[qU[39]] * qU[41], UU[qU[8]] |= UU[qU[7]] << UU[qU[24]], UU[qU[24]] += (UU[qU[7]] & qU[42]) > qU[43] ? qU[44] : qU[45]);
+                 KI(II[EI[7]] += II[EI[6]] * EI[31], II[EI[14]] |= II[EI[7]] << II[-EI[56]], II[-EI[56]] += (II[EI[7]] & EI[32]) > EI[33] ? EI[34] : EI[35]);
```

#### 4916. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41734-L41735` → after: `L41781-L41782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41781-L41782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41781-L41782) · [Before (L41734-L41735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41734-L41735)

```diff
-                   EU(UU[qU[10]].push(UU[qU[8]] & qU[12]), UU[qU[8]] >>= qU[11], UU[qU[24]] -= qU[11])
-                 } while (UU[qU[24]] > qU[26]);
+                   KI(II[EI[57]].push(II[EI[14]] & EI[12]), II[EI[14]] >>= EI[11], II[-EI[56]] -= EI[11])
+                 } while (II[-EI[56]] > EI[25]);
```

#### 4917. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41737` → after: `L41784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41784) · [Before (L41737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41737)

```diff
-               } return UU[qU[7]] > -qU[2] && UU[qU[10]].push((UU[qU[8]] | UU[qU[7]] << UU[qU[24]]) & qU[12]), vU(UU[qU[10]])
+               } return II[EI[7]] > -EI[2] && II[EI[57]].push((II[EI[14]] | II[EI[7]] << II[-EI[56]]) & EI[12]), bI(II[EI[57]])
```

#### 4918. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41740` → after: `L41787-L41789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41787-L41789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41787-L41789) · [Before (L41740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41740)

```diff
-       if (UU[qU[13]] = qU[39], !UU[qU[2]][CU(85) + uU(qU[57]) + uU(qU[58]) + uU(qU[43])]) {
+       if (II[EI[13]] = EI[30], kI(116) + EI[14] in xI && function(...II) {
+           II[EI[13]] = EI[1]
+         }(), !II[EI[2]][RI(EI[70]) + RI(EI[66]) + RI(EI[67]) + RI(EI[71])]) {
```

#### 4919. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41742-L41744` → after: `L41791-L41793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41791-L41793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41791-L41793) · [Before (L41742-L41744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41742-L41744)

```diff
-           for (EU(UU[qU[13]] = qU[2], UU[qU[5]] = 'OuHhX>{rR*_0G7PJ~[E4DCv.^L/f+295Ww@Ub:I"kg3mVnc68l<Bj?&M1A%|)(,a=Zqx`i!tY]SdKsyzQNp$To}#Fe;', UU[-qU[46]] = "" + (UU[qU[1]] || ""), UU[qU[19]] = UU[-qU[46]].length, UU[qU[48]] = [], UU[-qU[44]] = qU[1], UU[qU[9]] = qU[1], UU[qU[7 … [truncated]
-             if (UU[qU[39]] = UU[qU[5]].indexOf(UU[-qU[46]][UU[qU[47]]]), UU[qU[39]] !== -qU[2])
-               if (UU[qU[7]] < qU[1]) UU[qU[7]] = UU[qU[39]];
+           for (KI(II[EI[13]] = EI[2], II[EI[5]] = 'M:.w>Bek8|Uc+9KHp,{u=AJ~];aq5b#lST}^Lf!XtD6h[$sGrWY0nOV<ER(z/@?xymjF*%CIN7igv"dQ)3oPZ24`1_&', II[EI[0]] = "" + (II[EI[1]] || ""), II[EI[4]] = II[EI[0]].length, II[EI[69]] = [], II[EI[68]] = EI[1], II[EI[23]] = EI[1], II[EI[25]] = … [truncated]
+             if (II[EI[30]] = II[EI[5]].indexOf(II[EI[0]][II[EI[11]]]), II[EI[30]] !== -EI[2])
+               if (II[EI[25]] < EI[1]) II[EI[25]] = II[EI[30]];
```

#### 4920. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41746` → after: `L41795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41795) · [Before (L41746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41746)

```diff
-                 EU(UU[qU[7]] += UU[qU[39]] * qU[41], UU[-qU[44]] |= UU[qU[7]] << UU[qU[9]], UU[qU[9]] += (UU[qU[7]] & qU[42]) > qU[43] ? qU[44] : qU[45]);
+                 KI(II[EI[25]] += II[EI[30]] * EI[31], II[EI[68]] |= II[EI[25]] << II[EI[23]], II[EI[23]] += (II[EI[25]] & EI[32]) > EI[33] ? EI[34] : EI[35]);
```

#### 4921. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41748-L41751` → after: `L41797-L41800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41797-L41800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41797-L41800) · [Before (L41748-L41751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41748-L41751)

```diff
-                   EU(UU[qU[48]].push(UU[-qU[44]] & qU[12]), UU[-qU[44]] >>= qU[11], UU[qU[9]] -= qU[11])
-                 } while (UU[qU[9]] > qU[26]);
-                 UU[qU[7]] = -qU[2]
-               } return UU[qU[7]] > -qU[2] && UU[qU[48]].push((UU[-qU[44]] | UU[qU[7]] << UU[qU[9]]) & qU[12]), vU(UU[qU[48]])
+                   KI(II[EI[69]].push(II[EI[68]] & EI[12]), II[EI[68]] >>= EI[11], II[EI[23]] -= EI[11])
+                 } while (II[EI[23]] > EI[25]);
+                 II[EI[25]] = -EI[2]
+               } return II[EI[25]] > -EI[2] && II[EI[69]].push((II[EI[68]] | II[EI[25]] << II[EI[23]]) & EI[12]), bI(II[EI[69]])
```

#### 4922. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41757-L41769` → after: `L41806-L41819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41806-L41819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41806-L41819) · [Before (L41757-L41769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41757-L41769)

```diff
- 
-         function eU() {
-           console.log((function(...UU) {
-             if (EU(UU[qU[13]] = qU[2], UU[-qU[49]] = UU[qU[1]].length), UU[-qU[49]] < qU[14]) return qU[1];
-             if (EU(UU[-qU[50]] = Math.max(...UU[qU[1]]), UU[qU[19]] = Math.min(...UU[qU[1]])), UU[-qU[50]] === UU[qU[19]]) return qU[1];
-             for (EU(UU[-qU[53]] = Array(UU[-qU[49]] - qU[2]).fill(Number.MAX_SAFE_INTEGER), UU[qU[54]] = Array(UU[-qU[49]] - qU[2]).fill(Number.MIN_SAFE_INTEGER), UU[qU[52]] = Math.ceil((UU[-qU[50]] - UU[qU[19]]) / (UU[-qU[49]] - qU[2])), UU[-qU[51]] = qU[1]), UU[qU[47]] = qU[1]; … [truncated]
-             for (EU(UU[qU[6]] = Number.MIN_SAFE_INTEGER, UU[qU[55]] = UU[qU[19]]), UU[qU[56]] = qU[1]; UU[qU[56]] < UU[-qU[49]] - qU[2]; UU[qU[56]]++) UU[-qU[53]][UU[qU[56]]] === Number.MAX_SAFE_INTEGER && UU[qU[54]][UU[qU[56]]] === Number.MIN_SAFE_INTEGER || EU(UU[qU[6]] = Math. … [truncated]
-             return UU[qU[6]] = Math.max(UU[qU[6]], UU[-qU[50]] - UU[qU[55]]), UU[qU[6]]
-           }))
-         }
-         uU(89) + "X" in iU && eU(), UU[qU[2]][LU(90) + LU(qU[41]) + LU(92)] = UU[qU[26]]
-       }
-       if (EU(UU[qU[2]][uU(93) + uU(qU[57]) + uU(qU[58]) + uU(qU[43])] = qU[32], UU[qU[2]][uU(94) + uU(95) + uU(qU[46])] = UU[qU[2]][uU(qU[64]) + uU(qU[59]) + uU(qU[65])], UU[qU[39]] = UU[qU[20]]), UU[qU[20]] === qU[1] && UU[qU[8]] !== qU[1]) {
+         II[EI[2]][qI(130) + qI(131) + qI(132)] = II[EI[25]]
+       }
+       KI(II[EI[2]][RI(EI[70]) + RI(EI[66]) + RI(EI[67]) + RI(EI[71])] = EI[80], II[EI[2]][RI(EI[70]) + RI(133) + RI(134) + RI(135)] = II[EI[2]][RI(EI[74]) + RI(EI[75]) + RI(EI[76])], II[EI[72]] = II[EI[10]]), II[EI[10]] === EI[1] && II[EI[49]] !== EI[1] && (II[EI[72]] = EI[2]);
+       const sI = II[EI[72]] < EI[1] ? -II[EI[49]] : II[EI[49]],
+         WI = II[EI[10]] !== EI[1] ? Math[EI[73]] / EI[10] : Math[EI[73]] / EI[0],
+         QI = II[EI[25]] + sI * WI,
+         eI = TI[EI[41]][RI(139)](II[EI[2]][RI(EI[74]) + RI(EI[75]) + RI(EI[76])], QI),
+         gI = II[EI[11]] / EI[99],
+         MI = eI * (EI[2] - Math[RI(140)](-vI * gI)),
+         AI = II[EI[36]][RI(141) + "te"] * gI,
+         cI = TI[EI[41]][RI(EI[77])](MI, -AI, AI);
+       II[EI[2]][RI(EI[74]) + RI(EI[75]) + RI(EI[76])] = (II[EI[2]][RI(EI[74]) + RI(EI[75]) + RI(EI[76])] + cI) % (Math[EI[73]] * EI[0]);
+       const zI = TI[EI[41]][RI(EI[77])](Math[RI(EI[84])](eI) / (Math[EI[73]] / EI[0]), EI[1], EI[2]);
+       if (II[EI[72]] === EI[1]) {
```

#### 4923. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41771-L41773` → after: `L41821-L41823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41821-L41823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41821-L41823) · [Before (L41771-L41773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41771-L41773)

```diff
-           for (EU(UU[qU[13]] = qU[2], UU[qU[2]] = 'mH^a:Dx`8.91OW3zB[!<{e>2X*I/KQLfg@Pw%7cF}n6l"~$dUsj;uvVtk)R#ZJo0GSbA?,(r]YqMhy|C_4T&E=+Ni5p', UU[qU[14]] = "" + (UU[qU[1]] || ""), UU[qU[31]] = UU[qU[14]].length, UU[qU[10]] = [], UU[qU[60]] = qU[1], UU[qU[24]] = qU[1], UU[qU[7]] … [truncated]
-             if (UU[qU[59]] = UU[qU[2]].indexOf(UU[qU[14]][UU[qU[11]]]), UU[qU[59]] !== -qU[2])
-               if (UU[qU[7]] < qU[1]) UU[qU[7]] = UU[qU[59]];
+           for (KI(II[EI[13]] = EI[2], II[-EI[78]] = '+MXjeqFExI}hs{9A!~#4zUw*n=uJt5NRTKg2^p;1.,7OWl`]BdYm&kQiDvfc083(/Z"|:LCbH@oPSVr%aG$6?<[y_>)', II[EI[41]] = "" + (II[EI[1]] || ""), II[-EI[74]] = II[EI[41]].length, II[EI[64]] = [], II[EI[71]] = EI[1], II[-EI[26]] = EI[1], II[EI … [truncated]
+             if (II[EI[30]] = II[-EI[78]].indexOf(II[EI[41]][II[EI[3]]]), II[EI[30]] !== -EI[2])
+               if (II[EI[25]] < EI[1]) II[EI[25]] = II[EI[30]];
```

#### 4924. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41775` → after: `L41825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41825) · [Before (L41775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41775)

```diff
-                 EU(UU[qU[7]] += UU[qU[59]] * qU[41], UU[qU[60]] |= UU[qU[7]] << UU[qU[24]], UU[qU[24]] += (UU[qU[7]] & qU[42]) > qU[43] ? qU[44] : qU[45]);
+                 KI(II[EI[25]] += II[EI[30]] * EI[31], II[EI[71]] |= II[EI[25]] << II[-EI[26]], II[-EI[26]] += (II[EI[25]] & EI[32]) > EI[33] ? EI[34] : EI[35]);
```

#### 4925. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41777-L41780` → after: `L41827-L41830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41827-L41830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41827-L41830) · [Before (L41777-L41780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41777-L41780)

```diff
-                   EU(UU[qU[10]].push(UU[qU[60]] & qU[12]), UU[qU[60]] >>= qU[11], UU[qU[24]] -= qU[11])
-                 } while (UU[qU[24]] > qU[26]);
-                 UU[qU[7]] = -qU[2]
-               } return UU[qU[7]] > -qU[2] && UU[qU[10]].push((UU[qU[60]] | UU[qU[7]] << UU[qU[24]]) & qU[12]), vU(UU[qU[10]])
+                   KI(II[EI[64]].push(II[EI[71]] & EI[12]), II[EI[71]] >>= EI[11], II[-EI[26]] -= EI[11])
+                 } while (II[-EI[26]] > EI[25]);
+                 II[EI[25]] = -EI[2]
+               } return II[EI[25]] > -EI[2] && II[EI[64]].push((II[EI[71]] | II[EI[25]] << II[-EI[26]]) & EI[12]), bI(II[EI[64]])
```

#### 4926. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41788-L41809` → after: `L41838-L41853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41838-L41853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41838-L41853) · [Before (L41788-L41809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41788-L41809)

```diff
-           EU(UU[qU[13]] = qU[1], UU[qU[62]] = function(...uU) {
-             return EU(uU[qU[13]] = qU[14], uU[qU[5]] = [], uU[qU[31]] = uU[qU[1]].length, uU[qU[1]].sort(((UU, uU) => UU - uU)), UU[qU[2]](uU[qU[5]], [], qU[1], uU[qU[31]], uU[qU[1]], uU[qU[2]])), uU[qU[5]]
-           }, UU[qU[2]] = function(...uU) {
-             if (EU(uU[qU[13]] = qU[24], uU[qU[5]] = null), !(uU[qU[8]] < qU[1])) {
-               if (uU[qU[8]] === qU[1]) return uU[qU[1]].push(uU[qU[2]]);
-               for (uU[-qU[61]] = uU[qU[14]]; uU[-qU[61]] < uU[qU[31]] && !(uU[qU[20]][uU[-qU[61]]] > uU[qU[8]]); uU[-qU[61]]++) uU[-qU[61]] > uU[qU[14]] && uU[qU[20]][uU[-qU[61]]] === uU[qU[20]][uU[-qU[61]] - qU[2]] || EU(uU[qU[5]] = Array.from(uU[qU[2]]), uU[qU[5]].push(uU[qU[20 … [truncated]
-             }
-           }, console.log(UU[qU[62]]))
-         }
-         sU(qU[35]) in iU && GU(), UU[qU[39]] = qU[2]
-       }
-       const FU = UU[qU[39]] < qU[1] ? -UU[qU[8]] : UU[qU[8]],
-         tU = UU[qU[20]] !== qU[1] ? Math[qU[63]] / qU[20] : Math[qU[63]] / qU[14],
-         aU = UU[qU[26]] + FU * tU,
-         pU = gU[qU[19]][uU(101)](UU[qU[2]][uU(qU[64]) + uU(qU[59]) + uU(qU[65])], aU),
-         nU = UU[qU[11]] / qU[76],
- ... (6 more removed lines; see GitHub link above)
+           KI(II[EI[13]] = EI[1], II[EI[5]] = function(...RI) {
+             return RI[EI[13]] = EI[0], II[-EI[79]]({}, RI[EI[1]], RI[EI[2]])
+           }, II[-EI[79]] = function(...RI) {
+             if (KI(RI[EI[13]] = EI[36], RI[EI[5]] = {}), RI[EI[1]][RI[EI[2]] + RI[EI[0]]] !== EI[18]) return RI[EI[1]][RI[EI[2]] + RI[EI[0]]];
+             if (RI[EI[2]] === RI[EI[0]]) return EI[80];
+             for (RI[EI[41]] = EI[1]; RI[EI[41]] < RI[EI[2]].length; RI[EI[41]]++) RI[EI[5]][RI[EI[2]][RI[EI[41]]]] === EI[18] && (RI[EI[5]][RI[EI[2]][RI[EI[41]]]] = EI[1]), RI[EI[5]][RI[EI[0]][RI[EI[41]]]] === EI[18] && (RI[EI[5]][RI[EI[0]][RI[EI[41]]]] = EI[1]), KI(RI[EI[5]][RI[ … [truncated]
+             for (RI[-EI[81]] in RI[EI[5]])
+               if (RI[EI[5]][RI[-EI[81]]] !== EI[1]) return RI[EI[1]][RI[EI[2]] + RI[EI[0]]] = EI[82], EI[82];
+             for (RI[EI[23]] = EI[2]; RI[EI[23]] < RI[EI[2]].length; RI[EI[23]]++)
+               if (II[-EI[79]](RI[EI[1]], RI[EI[2]].substr(EI[1], RI[EI[23]]), RI[EI[0]].substr(EI[1], RI[EI[23]])) && II[-EI[79]](RI[EI[1]], RI[EI[2]].substr(RI[EI[23]]), RI[EI[0]].substr(RI[EI[23]])) || II[-EI[79]](RI[EI[1]], RI[EI[2]].substr(EI[1], RI[EI[23]]), RI[EI[0]].substr … [truncated]
+             return RI[EI[1]][RI[EI[2]] + RI[EI[0]]] = EI[82], EI[82]
+           }, console.log(II[EI[5]]))
+         }
+         return wI(EI[78]) in xI && SI(), void(II[EI[0]][EI[83]] = EI[1])
+       }
+       KI(II[EI[0]].heading = II[EI[72]] > EI[1] ? II[EI[2]][RI(EI[74]) + RI(EI[75]) + RI(EI[76])] : II[EI[2]][RI(EI[74]) + RI(EI[75]) + RI(EI[76])] + Math[EI[73]], II[EI[0]][EI[83]] = II[EI[23]] * Math[RI(EI[84])](II[EI[72]]) * (EI[2] - II[EI[36]][RI(145) + RI(146) + RI(147) + RI … [truncated]
```

#### 4927. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41811-L41815` → after: `L41855-L41859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41855-L41859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41855-L41859) · [Before (L41811-L41815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41811-L41815)

```diff
-       function uU(UU) {
-         return typeof dU[UU] === qU[17] ? dU[UU] = function(...UU) {
-           for (EU(UU[qU[13]] = qU[2], UU[qU[5]] = '?x~|GSbBuC)M`UcdF<45;6z>KgVJmqDEs[9Y{knt&/3rI%Hy@PA1pv}:_]$=Ro!#.2LQlefa8+NhZWi"j,^0w7*XOT(', UU[qU[69]] = "" + (UU[qU[1]] || ""), UU[qU[19]] = UU[qU[69]].length, UU[qU[20]] = [], UU[qU[8]] = qU[1], UU[-qU[70]] = qU[1], UU[qU[26] … [truncated]
-             if (UU[qU[39]] = UU[qU[5]].indexOf(UU[qU[69]][UU[qU[11]]]), UU[qU[39]] !== -qU[2])
-               if (UU[qU[26]] < qU[1]) UU[qU[26]] = UU[qU[39]];
+       function RI(...II) {
+         return II[EI[13]] = EI[2], typeof OI[II[EI[1]]] === EI[17] ? OI[II[EI[1]]] = function(...II) {
+           for (KI(II[EI[13]] = EI[2], II[EI[5]] = '/lXFgpmZ$i5j%OCn<>TVRzDNGELtkxH{3BcQ2}!Ko6W^*190qs8+yuhfr:dMU@bv[,|;S=AYaP~`w.(_?7#JeI&"])4', II[-EI[85]] = "" + (II[EI[1]] || ""), II[EI[4]] = II[-EI[85]].length, II[EI[40]] = [], II[-EI[15]] = EI[1], II[EI[39]] = EI[1], II[EI[5 … [truncated]
+             if (II[EI[30]] = II[EI[5]].indexOf(II[-EI[85]][II[EI[35]]]), II[EI[30]] !== -EI[2])
+               if (II[EI[58]] < EI[1]) II[EI[58]] = II[EI[30]];
```

#### 4928. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41817` → after: `L41861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41861) · [Before (L41817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41817)

```diff
-                 EU(UU[qU[26]] += UU[qU[39]] * qU[41], UU[qU[8]] |= UU[qU[26]] << UU[-qU[70]], UU[-qU[70]] += (UU[qU[26]] & qU[42]) > qU[43] ? qU[44] : qU[45]);
+                 KI(II[EI[58]] += II[EI[30]] * EI[31], II[-EI[15]] |= II[EI[58]] << II[EI[39]], II[EI[39]] += (II[EI[58]] & EI[32]) > EI[33] ? EI[34] : EI[35]);
```

#### 4929. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41819-L41823` → after: `L41863-L41867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41863-L41867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41863-L41867) · [Before (L41819-L41823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41819-L41823)

```diff
-                   EU(UU[qU[20]].push(UU[qU[8]] & qU[12]), UU[qU[8]] >>= qU[11], UU[-qU[70]] -= qU[11])
-                 } while (UU[-qU[70]] > qU[26]);
-                 UU[qU[26]] = -qU[2]
-               } return UU[qU[26]] > -qU[2] && UU[qU[20]].push((UU[qU[8]] | UU[qU[26]] << UU[-qU[70]]) & qU[12]), vU(UU[qU[20]])
-         }(AU[UU]) : dU[UU]
+                   KI(II[EI[40]].push(II[-EI[15]] & EI[12]), II[-EI[15]] >>= EI[11], II[EI[39]] -= EI[11])
+                 } while (II[EI[39]] > EI[25]);
+                 II[EI[58]] = -EI[2]
+               } return II[EI[58]] > -EI[2] && II[EI[40]].push((II[-EI[15]] | II[EI[58]] << II[EI[39]]) & EI[12]), bI(II[EI[40]])
+         }(lI[II[EI[1]]]) : OI[II[EI[1]]]
```

#### 4930. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41825-L41828` → after: `L41869-L41874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41869-L41874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41869-L41874) · [Before (L41825-L41828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41825-L41828)

```diff
-       UU[qU[13]] = qU[14];
-       const FU = UU[qU[2]][uU(109) + uU(110) + uU(111) + uU(112)],
-         tU = UU[qU[1]].NtU;
-       return gU[qU[19]][uU(113)](FU + gU[qU[19]][uU(114)](FU, UU[qU[2]][uU(115) + uU(116) + uU(qU[4])]) * tU, Math[qU[63]] * qU[14])
+       II[EI[13]] = EI[0], RI(148) in xI && function(...II) {
+         II[EI[13]] = EI[1]
+       }();
+       const sI = II[EI[2]][RI(158) + RI(159) + RI(160) + RI(161)],
+         WI = II[EI[1]].OWI;
+       return TI[EI[41]][RI(162)](sI + TI[EI[41]][RI(163)](sI, II[EI[2]][RI(164) + RI(165) + RI(EI[60])]) * WI, Math[EI[73]] * EI[0])
```

#### 4931. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41832-L41834` → after: `L41878-L41880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41878-L41880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41878-L41880) · [Before (L41832-L41834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41832-L41834)

```diff
-           for (EU(UU[qU[13]] = qU[2], UU[qU[71]] = 'Kwv}&2*$7G_s^z:`l~4Dhf!|0(?"%]PxuH)[,kjcg;659.BOLrQ8Ja<1+yX3qA@p>{T=tE#S/ZWMCmbIFoVednUYRNi', UU[qU[30]] = "" + (UU[qU[1]] || ""), UU[qU[31]] = UU[qU[30]].length, UU[qU[10]] = [], UU[qU[60]] = qU[1], UU[-qU[73]] = qU[1], UU[-qU[ … [truncated]
-             if (UU[qU[6]] = UU[qU[71]].indexOf(UU[qU[30]][UU[qU[72]]]), UU[qU[6]] !== -qU[2])
-               if (UU[-qU[0]] < qU[1]) UU[-qU[0]] = UU[qU[6]];
+           for (KI(II[EI[13]] = EI[2], II[EI[91]] = 'HDuxVyPZ3)|!&"z8I5v:fn+s*^N69CSRlFwr#7d4T2q]Jh1b/BXUe,jL}$a0;<ioG@M(%`?c_W~>EQY[{=ktm.gAOpK', II[EI[41]] = "" + (II[EI[1]] || ""), II[EI[4]] = II[EI[41]].length, II[EI[10]] = [], II[-EI[57]] = EI[1], II[EI[94]] = EI[1], II[EI[93 … [truncated]
+             if (II[-EI[92]] = II[EI[91]].indexOf(II[EI[41]][II[EI[11]]]), II[-EI[92]] !== -EI[2])
+               if (II[EI[93]] < EI[1]) II[EI[93]] = II[-EI[92]];
```

#### 4932. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41836` → after: `L41882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41882) · [Before (L41836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41836)

```diff
-                 EU(UU[-qU[0]] += UU[qU[6]] * qU[41], UU[qU[60]] |= UU[-qU[0]] << UU[-qU[73]], UU[-qU[73]] += (UU[-qU[0]] & qU[42]) > qU[43] ? qU[44] : qU[45]);
+                 KI(II[EI[93]] += II[-EI[92]] * EI[31], II[-EI[57]] |= II[EI[93]] << II[EI[94]], II[EI[94]] += (II[EI[93]] & EI[32]) > EI[33] ? EI[34] : EI[35]);
```

#### 4933. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41838-L41841` → after: `L41884-L41887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41884-L41887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41884-L41887) · [Before (L41838-L41841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41838-L41841)

```diff
-                   EU(UU[qU[10]].push(UU[qU[60]] & qU[12]), UU[qU[60]] >>= qU[11], UU[-qU[73]] -= qU[11])
-                 } while (UU[-qU[73]] > qU[26]);
-                 UU[-qU[0]] = -qU[2]
-               } return UU[-qU[0]] > -qU[2] && UU[qU[10]].push((UU[qU[60]] | UU[-qU[0]] << UU[-qU[73]]) & qU[12]), vU(UU[qU[10]])
+                   KI(II[EI[10]].push(II[-EI[57]] & EI[12]), II[-EI[57]] >>= EI[11], II[EI[94]] -= EI[11])
+                 } while (II[EI[94]] > EI[25]);
+                 II[EI[93]] = -EI[2]
+               } return II[EI[93]] > -EI[2] && II[EI[10]].push((II[-EI[57]] | II[EI[93]] << II[EI[94]]) & EI[12]), bI(II[EI[10]])
```

#### 4934. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41844-L41849` → after: `L41890-L41903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41890-L41903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41890-L41903) · [Before (L41844-L41849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41844-L41849)

```diff
-       UU[qU[13]] = qU[20], EU(aU()[uU(qU[75])](sU, UU[qU[1]][qU[74]][qU[1]], qU[1], UU[qU[1]][qU[74]][qU[14]]), aU()[uU(qU[75])](GU, qU[1], qU[1], qU[2]), aU().ye(GU, GU, aU()[uU(qU[37])], UU[qU[2]]));
-       const FU = aU()[uU(120)](sU, GU);
-       aU().ge(PU, sU, GU, -FU);
-       const tU = UU[qU[31]] / qU[76],
-         gU = qU[2] - Math[uU(121)](-UU[qU[14]] * tU);
-       EU(aU()[uU(122)](PU, PU, -gU * UU[qU[1]].YA / tU), UU[qU[1]][uU(123) + uU(124)](PU))
+       II[EI[13]] = EI[10], kI(167) in xI && function() {
+         var II;
+ 
+         function RI() {}
+         KI(II = function(...II) {
+           for (KI(II[EI[13]] = EI[0], II[EI[0]] = EI[1], II[EI[36]] = EI[1], II[EI[95]] = new RI(EI[1]), II[EI[49]] = II[EI[95]], II[EI[23]] = II[EI[1]], II[EI[25]] = II[EI[2]]); II[EI[23]] !== EI[65] || II[EI[25]] !== EI[65];) KI(II[EI[36]] = (II[EI[23]] ? II[EI[23]].val : EI[1] … [truncated]
+           return II[EI[0]] && (II[EI[49]].next = new RI(II[EI[0]])), II[EI[95]].next
+         }, console.log(II))
+       }(), KI(QI()[RI(EI[98])](SI, II[EI[1]][EI[97]][EI[1]], EI[1], II[EI[1]][EI[97]][EI[0]]), QI()[RI(EI[98])](HI, EI[1], EI[1], EI[2]), QI().WX(HI, HI, QI()[RI(EI[79])], II[EI[2]]));
+       const sI = QI()[RI(EI[95])](SI, HI);
+       QI().rc(pI, SI, HI, -sI);
+       const WI = II[EI[36]] / EI[99],
+         TI = EI[2] - Math[RI(171)](-II[EI[0]] * WI);
+       KI(QI()[RI(172)](pI, pI, -TI * II[EI[1]].yl / WI), II[EI[1]][RI(173) + RI(174)](pI))
```

#### 4935. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41852` → after: `L41906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41906) · [Before (L41852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41852)

```diff
-   41715: (UU, uU, FU) => {
+   41574: (II, RI, sI) => {
```

#### 4936. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41854-L41855` → after: `L41908-L41909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41908-L41909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41908-L41909) · [Before (L41854-L41855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41854-L41855)

```diff
-       d: () => NU,
-       f: () => AU
+       e: () => MI,
+       g: () => lI
```

#### 4937. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41871` → after: `L41925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41925) · [Before (L41871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41871)

```diff
-           const nU = Array.isArray(pU) ? pU : gU;
+           const gI = Array.isArray(eI) ? eI : TI;
```

#### 4938. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41889` → after: `L41943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41943) · [Before (L41889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41889)

```diff
-       return UU.B_ && UU.YA > 0 && UU.depenetrate && null === UU.M_
+       return II.n_ && II.yl > 0 && II.depenetrate && null === II.L_
```

#### 4939. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41912` → after: `L41966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41966) · [Before (L41912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41912)

```diff
-   41684: (UU, uU, FU) => {
+   41532: (II, RI, sI) => {
```

#### 4940. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41914-L41915` → after: `L41968-L41969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41968-L41969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41968-L41969) · [Before (L41914-L41915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41914-L41915)

```diff
-       b: () => aU,
-       d: () => tU
+       d: () => QI,
+       h: () => WI
```

#### 4941. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41920` → after: `L41974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41974) · [Before (L41920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41920)

```diff
-   40944: (UU, uU, FU) => {
+   40784: (II, RI, sI) => {
```

#### 4942. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41922-L41923` → after: `L41976-L41977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41976-L41977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41976-L41977) · [Before (L41922-L41923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41922-L41923)

```diff
-       d: () => tU,
-       h: () => gU
+       e: () => WI,
+       i: () => TI
```

#### 4943. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41935` → after: `L41989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L41989) · [Before (L41935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41935)

```diff
-         return null !== (uU = aU[this.suffixMapping[UU]]) && void 0 !== uU ? uU : []
+         return null !== (RI = QI[this.suffixMapping[II]]) && void 0 !== RI ? RI : []
```

#### 4944. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41954` → after: `L42008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR42008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L42008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L42008) · [Before (L41954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41954)

```diff
-           uU[FU] = (null !== (dU = uU[FU]) && void 0 !== dU ? dU : 0) + 1, uU[FU] >= nU && aU.splice(aU.indexOf(FU), 1)
+           RI[sI] = (null !== (OI = RI[sI]) && void 0 !== OI ? OI : 0) + 1, RI[sI] >= gI && QI.splice(QI.indexOf(sI), 1)
```

#### 4945. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41993-L41994` → after: `L42047-L42048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR42047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L42047-L42048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L42047-L42048) · [Before (L41993-L41994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41993-L41994)

```diff
-   36698: () => {},
-   41406: UU => {
+   36555: () => {},
+   41240: II => {
```

#### 4946. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L41997` → after: `L42051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR42051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L42051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L42051) · [Before (L41997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L41997)

```diff
-   41312: UU => {
+   41148: II => {
```

#### 4947. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L42000` → after: `L42054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR42054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L42054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L42054) · [Before (L42000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L42000)

```diff
-   41299: UU => {
+   41136: II => {
```

#### 4948. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L42003` → after: `L42057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR42057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L42057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L42057) · [Before (L42003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L42003)

```diff
-   41319: UU => {
+   41156: II => {
```

#### 4949. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L42006` → after: `L42060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR42060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L42060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L42060) · [Before (L42006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L42006)

```diff
-   41291: UU => {
+   41130: II => {
```

#### 4950. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L42009` → after: `L42063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR42063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L42063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L42063) · [Before (L42009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L42009)

```diff
-   41306: UU => {
+   41143: II => {
```

#### 4951. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L42012` → after: `L42066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR42066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L42066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L42066) · [Before (L42012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L42012)

```diff
-   41289: (UU, uU, FU) => {
+   41122: (II, RI, sI) => {
```

#### 4952. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L42015` → after: `L42069-L42070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR42069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L42069-L42070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L42069-L42070) · [Before (L42015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L42015)

```diff
-       h: () => gU,
+       i: () => TI,
+       j: () => QI,
```

#### 4953. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L42030` → after: `L42084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR42084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L42084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L42084) · [Before (L42030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L42030)

```diff
-         ld: 512,
+         GO: 512,
```

#### 4954. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L42049` → after: `L42103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR42103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L42103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/98.js#L42103) · [Before (L42049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/98.js#L42049)

```diff
-         ["held", tU.ld],
+         ["held", WI.GO],
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/99.js` (gn1nl.b9ab5dee → 0vgmun.d6cc5321)

- **File**: `bundles/preprod.bloxd.io/chunks/js/99.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52)

#### 1. `bundles/preprod.bloxd.io/chunks/js/99.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/99.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/99.js#L4)

```diff
-   6279: (UU, uU, FU) => {
+   6280: (II, RI, sI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/99.js` (Changed code · before: `L6-L10` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/99.js#L6-L9) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/99.js#L6-L10)

```diff
-       e: () => Xu,
-       f: () => oF,
-       j: () => Yu,
-       k: () => uF,
-       n: () => Hu,
+       d: () => tR,
+       g: () => As,
+       i: () => PR,
+       l: () => Rs,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/99.js` (Changed code · before: `L13-L14` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/99.js#L12) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/99.js#L13-L14)

```diff
-       r: () => lu,
-       v: () => cu,
+       t: () => mR,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/99.js` (Changed code · before: `L18` → after: `L17-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52) · [After (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/99.js#L17-L18) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/99.js#L18)

```diff
-       F: () => ru
+       I: () => GR,
+       J: () => iR
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/99.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/99.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/99.js#L20)

```diff
-     var tU = FU(2863);
+     var WI = sI(2868);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/99.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/99.js#L59) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/99.js#L59)

```diff
-       return UU === `function ${uU}() { [native code] }` || UU === `function ${uU}() {\n    [native code]\n}`
+       return II === `function ${RI}() { [native code] }` || II === `function ${RI}() {\n    [native code]\n}`
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/99.js` (Changed code · before: `L113` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52) · [After (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/99.js#L113) · [Before (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/99.js#L113)

```diff
-       ZU = UU >= 3 ? SU : pU, JU = UU % 3
+       LI = II >= 3 ? ZI : eI, nI = II % 3
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/99.js` (Changed code · before: `L136-L137` → after: `L136-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52) · [After (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/99.js#L136-L137) · [Before (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/99.js#L136-L137)

```diff
-         tU = FU.length > wU ? wU : FU.length,
-         aU = `#${function(UU,uU){const FU=ZU(MU,TU,[uU]);if(null===FU)return"s";const tU=FU[1];if("ProxyObject"===tU)return"p";if(""!==tU)return ZU(RU,tU,["bound "])?"b":"n";try{const uU=kU(UU,"name"),FU=void 0!==uU&&ZU(BU,uU,["value"])?uU.value:void 0;return"string"===typeof FU& … [truncated]
+         WI = sI.length > oI ? oI : sI.length,
+         QI = `#${function(II,RI){const sI=LI(BI,uI,[RI]);if(null===sI)return"s";const WI=sI[1];if("ProxyObject"===WI)return"p";if(""!==WI)return LI(fI,WI,["bound "])?"b":"n";try{const RI=VI(II,"name"),sI=void 0!==RI&&LI(DI,RI,["value"])?RI.value:void 0;return"string"===typeof sI& … [truncated]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/99.js` (Changed code · before: `L143-L145` → after: `L143-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52) · [After (L143-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/99.js#L143-L145) · [Before (L143-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/99.js#L143-L145)

```diff
-       return null === uU ? UU : uU[1]
-     }
-     var uu = FU(2873);
+       return null === RI ? II : RI[1]
+     }
+     var RR = sI(2882);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/99.js` (Changed code · before: `L163` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/99.js#L163) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/99.js#L163)

```diff
-         native: new RegExp(`^function (get )?${FU}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
+         native: new RegExp(`^function (get )?${sI}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/99.js` (Changed code · before: `L279` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/99.js#L279) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/99.js#L279)

```diff
-         return UF(FU, UU) ? Ju(UU, !0) : `${Ju(UU,!1)}${DU(FU??uU)}`
+         return Is(sI, II) ? nR(II, !0) : `${nR(II,!1)}${hI(sI??RI)}`
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/99.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/99.js#L281) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/99.js#L281)

```diff
-         return `${Ju(UU,!1)}${DU(void 0)}`
+         return `${nR(II,!1)}${hI(void 0)}`
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/99.js` (Changed code · before: `L290` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/99.js#L290) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/99.js#L290)

```diff
-       return `wh:${FU}${uU?"-dbg":""}:${tU}`
+       return `wh:${sI}${RI?"-dbg":""}:${WI}`
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/99.js` (Changed code · before: `L318` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/99.js#L318) · [Before (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/99.js#L318)

```diff
-       return new Set(vu.filter((uU => uU.tier === UU)).map((UU => `wh:${UU.code}`)))
+       return new Set(bR.filter((RI => RI.tier === II)).map((II => `wh:${II.code}`)))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/99.js` (Changed code · before: `L322` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/99.js#L322) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/99.js#L322)

```diff
-       Ru = new Set(uu.e),
+       fR = new Set(RR.d),
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/99.js` (Changed code · before: `L441` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52) · [After (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/99.js#L441) · [Before (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/99.js#L441)

```diff
-       const uU = `wh:${UU.code}`;
+       const RI = `wh:${II.code}`;
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/99.js` (Changed code · before: `L444` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/99.js#L444) · [Before (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/99.js#L444)

```diff
-         return `${uU}${DU(nF(UU))}`
+         return `${RI}${hI(gs(II))}`
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/99.js` (Changed code · before: `L446` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52) · [After (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/99.js#L446) · [Before (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/99.js#L446)

```diff
-         return `${uU}${DU(void 0)}`
+         return `${RI}${hI(void 0)}`
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/99.js` (Changed code · before: `L481` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52) · [After (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/99.js#L481) · [Before (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/99.js#L481)

```diff
-             uU((0, uu.k)());
+             RI((0, RR.p)());
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/99.js` (Changed code · before: `L503-L504` → after: `L503-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52) · [After (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/99.js#L503-L504) · [Before (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/99.js#L503-L504)

```diff
-       const UU = (0, tU.q)();
-       return null === UU ? null : `wn:${UU}`
+       const II = (0, WI.m)();
+       return null === II ? null : `wn:${II}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (gn1nl.b9ab5dee → 0vgmun.d6cc5321)

- **File**: `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (231 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L4)

```diff
-   44887: (UU, uU, FU) => {
+   44734: (II, RI, sI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L11-L21` → after: `L11-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L11-L21) · [Before (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L11-L21)

```diff
-     var tU = FU(44891),
-       aU = FU(41355);
-     class gU extends((0, tU.e)(aU.e)) {}(0, tU.g)(aU.e, gU);
-     var pU = FU(40637);
-     class nU extends((0, tU.e)(pU.g)) {}(0, tU.g)(pU.g, nU);
-     var NU = FU(41168);
-     class dU extends((0, tU.e)(NU.d)) {}(0, tU.g)(NU.d, dU);
-     var AU = FU(40655),
-       oU = FU(44034),
-       WU = FU(40652);
-     class KU extends((0, tU.e)(WU.g)) {
+     var WI = sI(44741),
+       QI = sI(41184);
+     class TI extends((0, WI.c)(QI.d)) {}(0, WI.d)(QI.d, TI);
+     var eI = sI(40474);
+     class gI extends((0, WI.c)(eI.h)) {}(0, WI.d)(eI.h, gI);
+     var MI = sI(41020);
+     class OI extends((0, WI.c)(MI.i)) {}(0, WI.d)(MI.i, OI);
+     var lI = sI(40496),
+       AI = sI(43904),
+       cI = sI(40494);
+     class zI extends((0, WI.c)(cI.e)) {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L28-L29` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L28-L29) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L28-L29)

```diff
-     }(0, tU.g)(WU.g, KU), (0, WU.k)({
-       disableUnusedSpecularTerm: tU.d,
+     }(0, WI.d)(cI.e, zI), (0, cI.h)({
+       disableUnusedSpecularTerm: WI.b,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L32-L41` → after: `L32-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L32-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L32-L41) · [Before (L32-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L32-L41)

```diff
-     var xU = FU(42059);
-     class LU extends((0, tU.e)(xU.i)) {}(0, tU.g)(xU.i, LU);
-     var eU = FU(42171),
-       bU = FU(40520),
-       qU = FU(41471),
-       CU = FU(40646);
-     class vU extends((0, tU.e)(eU.e)) {}(0, tU.g)(eU.e, vU);
-     class iU extends((0, tU.e)(bU.c)) {}(0, tU.g)(bU.c, iU);
-     class sU extends((0, tU.e)(qU.i)) {}(0, tU.g)(qU.i, sU);
-     class GU extends((0, tU.e)(CU.b)) {}(0, tU.g)(CU.b, GU)
+     var JI = sI(41921);
+     class qI extends((0, WI.c)(JI.i)) {}(0, WI.d)(JI.i, qI);
+     var XI = sI(42014),
+       wI = sI(40363),
+       EI = sI(41311),
+       kI = sI(40490);
+     class bI extends((0, WI.c)(XI.e)) {}(0, WI.d)(XI.e, bI);
+     class xI extends((0, WI.c)(wI.d)) {}(0, WI.d)(wI.d, xI);
+     class SI extends((0, WI.c)(EI.l)) {}(0, WI.d)(EI.l, SI);
+     class HI extends((0, WI.c)(kI.d)) {}(0, WI.d)(kI.d, HI)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L43)

```diff
-   56642: (UU, uU, FU) => {
+   56450: (II, RI, sI) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L49-L61` → after: `L49-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L49-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L49-L61) · [Before (L49-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L49-L61)

```diff
-     var tU = FU(56645),
-       aU = (FU(43746), FU(44883), FU(44266), FU(56659)),
-       gU = FU(40512),
-       pU = FU(40392),
-       nU = FU(56664),
-       NU = FU(56673),
-       dU = FU(40577),
-       AU = (FU(44891), FU(56683)),
-       oU = FU(56678),
-       WU = FU(42094),
-       KU = FU(56686),
-       xU = FU(43635),
-       LU = FU(42078);
+     var WI = sI(56458),
+       QI = (sI(43599), sI(44729), sI(44127), sI(56465)),
+       TI = sI(40346),
+       eI = sI(40238),
+       gI = sI(56470),
+       MI = sI(56474),
+       OI = sI(40430),
+       lI = (sI(44741), sI(56486)),
+       AI = sI(56480),
+       cI = sI(41945),
+       zI = sI(56492),
+       JI = sI(43483),
+       qI = sI(41934);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L64) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L64)

```diff
-       qU = LU.w,
+       EI = qI.s,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L68-L73` → after: `L68-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L68-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L68-L73) · [Before (L68-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L68-L73)

```diff
-       }, ((aU, gU) => `(${((UU,uU,FU)=>0===uU?`${UU} < 1`:uU===FU-1?`${UU} >= ${uU}`:`${UU} == ${uU}`)(UU,gU,uU)} ? ${FU(gU)} : ${tU})`)).join("\n\t\t+ "),
-       iU = (UU, uU, FU) => `vec4 ${UU}(int i) {\n\treturn ${vU("i",FU,(UU=>`gpuParticleSystem[${uU+UU}]`),"vec4(0.0)")};\n}\n`,
-       sU = `\n${iU("colorPositionsAt",CU(qU.colorPositions),LU.e/4)}\n${iU("color1At",CU(qU.color1),LU.e)}\n${iU("color2At",CU(qU.color2),LU.e)}\n${iU("velocityAt",CU(qU.Re),LU.e)}\n${iU("remapStopAt",CU(qU.remap),LU.e)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${vU("j",4,(U … [truncated]
-       GU = (UU, uU, FU, tU) => UU ? `${FU}(${tU})` : `gpuParticleSystem[${uU} + ${tU}]`,
-       PU = UU => `gpuParticleSystem[${UU>>2}].${"xyzw"[3&UU]}`,
-       hU = UU => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${LU.e}\n#define COLOR_POSITIONS ${CU(qU.colorPositions)}\n#define COLOR1 ${CU(qU.color1)}\n#define COLOR2 ${CU(qU.color2)}\n#define VELOCITY ${CU(qU.Re)}\n#define R … [truncated]
+       }, ((QI, TI) => `(${((II,RI,sI)=>0===RI?`${II} < 1`:RI===sI-1?`${II} >= ${RI}`:`${II} == ${RI}`)(II,TI,RI)} ? ${sI(TI)} : ${WI})`)).join("\n\t\t+ "),
+       xI = (II, RI, sI) => `vec4 ${II}(int i) {\n\treturn ${bI("i",sI,(II=>`gpuParticleSystem[${RI+II}]`),"vec4(0.0)")};\n}\n`,
+       SI = `\n${xI("colorPositionsAt",kI(EI.colorPositions),qI.c/4)}\n${xI("color1At",kI(EI.color1),qI.c)}\n${xI("color2At",kI(EI.color2),qI.c)}\n${xI("velocityAt",kI(EI.qX),qI.c)}\n${xI("remapStopAt",kI(EI.remap),qI.c)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${bI("j",4,(I … [truncated]
+       HI = (II, RI, sI, WI) => II ? `${sI}(${WI})` : `gpuParticleSystem[${RI} + ${WI}]`,
+       pI = II => `gpuParticleSystem[${II>>2}].${"xyzw"[3&II]}`,
+       vI = II => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${qI.c}\n#define COLOR_POSITIONS ${kI(EI.colorPositions)}\n#define COLOR1 ${kI(EI.color1)}\n#define COLOR2 ${kI(EI.color2)}\n#define VELOCITY ${kI(EI.qX)}\n#define R … [truncated]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L75) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L75)

```diff
-     xU.b.ShadersStore[`${eU}VertexShader`] = hU(!1), xU.b.ShadersStore[`${eU}PixelShader`] = EU, xU.b.ShadersStore[`${bU}VertexShader`] = hU(!0), xU.b.ShadersStore[`${bU}PixelShader`] = EU;
+     JI.d.ShadersStore[`${XI}VertexShader`] = vI(!1), JI.d.ShadersStore[`${XI}PixelShader`] = KI, JI.d.ShadersStore[`${wI}VertexShader`] = vI(!0), JI.d.ShadersStore[`${wI}PixelShader`] = KI;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L78-L80` → after: `L78-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L78-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L78-L80) · [Before (L78-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L78-L80)

```diff
-     var zU = FU(42070),
-       JU = FU(56688);
-     class SU extends zU.c {
+     var jI = sI(41929),
+       nI = sI(56501);
+     class ZI extends jI.d {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L82)

```diff
-         super(UU, uU, FU), this.renderer = FU, this.de = tU, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(LU.o), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.ra … [truncated]
+         super(II, RI, sI), this.renderer = sI, this.Uq = WI, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(qI.o), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.ra … [truncated]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L89-L91` → after: `L89-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L89-L91) · [Before (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L89-L91)

```diff
-             const UU = Math.floor(gU / LU.l),
-               FU = Math.min(uU, (UU + 1) * LU.l);
-             tU.texSubImage2D(tU.TEXTURE_2D, 0, gU % LU.l * 4, UU, 4 * (FU - gU), 1, tU.RGBA_INTEGER, tU.UNSIGNED_INT, aU, gU * LU.i), gU = FU
+             const II = Math.floor(TI / qI.m),
+               sI = Math.min(RI, (II + 1) * qI.m);
+             WI.texSubImage2D(WI.TEXTURE_2D, 0, TI % qI.m * 4, II, 4 * (sI - TI), 1, WI.RGBA_INTEGER, WI.UNSIGNED_INT, QI, TI * qI.d), TI = sI
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L95)

```diff
-         const aU = tU.uL();
+         const QI = WI.iJ();
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L98-L99` → after: `L98-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L98-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L98-L99) · [Before (L98-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L98-L99)

```diff
-           pU = Math.min(gU, LU.l);
-         this.records = aU.createRawTexture(null, 4 * pU, Math.ceil(gU / pU), AU.e.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, AU.e.TEXTURE_NEAREST_SAMPLINGMODE, null, AU.e.TEXTURETYPE_UNSIGNED_INTEGER)
+           eI = Math.min(TI, qI.m);
+         this.records = QI.createRawTexture(null, 4 * eI, Math.ceil(TI / eI), lI.b.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, lI.b.TEXTURE_NEAREST_SAMPLINGMODE, null, lI.b.TEXTURETYPE_UNSIGNED_INTEGER)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L102-L103` → after: `L102-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L102-L103) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L102-L103)

```diff
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.de.getAnimationRatio() || 1;
-         const uU = this.de.getFrameId();
+         let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.Uq.getAnimationRatio() || 1;
+         const RI = this.Uq.getFrameId();
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L116-L117` → after: `L116-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L116-L117) · [Before (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L116-L117)

```diff
-         (0, JU.j)(this, this.uniforms, this.uniformBits, UU);
-         for (const FU of LU.s) this.uniforms[FU] = this.uniformBits[FU];
+         (0, nI.i)(this, this.uniforms, this.uniformBits, II);
+         for (const sI of qI.q) this.uniforms[sI] = this.uniformBits[sI];
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L119) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L119)

```diff
-         (0, JU.k)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (uU = this.ramp) || void 0 === uU || uU.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = oU.e.CreateRGBATexture(this.rampTexels.texels, LU.k, … [truncated]
+         (0, nI.k)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (RI = this.ramp) || void 0 === RI || RI.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = AI.b.CreateRGBATexture(this.rampTexels.texels, qI.k, … [truncated]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L129) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L129)

```diff
-         this.de = UU, this.reportFailure = uU, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = eU, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32A … [truncated]
+         this.Uq = II, this.reportFailure = RI, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = XI, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32A … [truncated]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L132` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L132) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L132)

```diff
-         null === tU && null !== FU ? (console.warn(`GPU particles link their fallback here: ${FU}`), this.reportFailure(FU, !0)) : null !== tU && this.fail(tU === ZU ? ZU : null !== FU && void 0 !== FU ? FU : tU)
+         null === WI && null !== sI ? (console.warn(`GPU particles link their fallback here: ${sI}`), this.reportFailure(sI, !0)) : null !== WI && this.fail(WI === LI ? LI : null !== sI && void 0 !== sI ? sI : WI)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L135-L138` → after: `L135-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L135-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L135-L138) · [Before (L135-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L135-L138)

```diff
-         const FU = LU.l * this.engine.getCaps().maxTextureSize;
-         uU > FU && this.warnOnce(`capacity:${UU}`, `particle system ${UU} holds ${FU} particles, not ${uU}: its records texture's limit`);
-         const tU = new SU(UU, Math.min(uU, FU), this, this.de);
-         return this.de.addParticleSystem(tU), tU
+         const sI = qI.m * this.engine.getCaps().maxTextureSize;
+         RI > sI && this.warnOnce(`capacity:${II}`, `particle system ${II} holds ${sI} particles, not ${RI}: its records texture's limit`);
+         const WI = new ZI(II, Math.min(RI, sI), this, this.Uq);
+         return this.Uq.addParticleSystem(WI), WI
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L143) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L143)

```diff
-         for (const tU of (0, WU.h)(UU.blendMode))
+         for (const WI of (0, cI.j)(II.blendMode))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L148) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L148)

```diff
-         this.de._toBeDisposed.push(UU)
+         this.Uq._toBeDisposed.push(II)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L151) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L151)

```diff
-         this.de.removeParticleSystem(UU), UU.releaseGl()
+         this.Uq.removeParticleSystem(II), II.releaseGl()
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L158` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L158) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L158)

```diff
-           de: tU,
+           Uq: WI,
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L164` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L164) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L164)

```diff
-           nU = null !== (uU = UU.ramp) && void 0 !== uU ? uU : this.whiteRamp;
+           gI = null !== (RI = II.ramp) && void 0 !== RI ? RI : this.whiteRamp;
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L166` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L166) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L166)

```diff
-         for (const NU of (0, WU.h)(UU.blendMode)) {
+         for (const MI of (0, cI.j)(II.blendMode)) {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L168) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L168)

```diff
-           FU.enableEffect(uU), uU.setTexture("gpuParticleTexture", UU.texture.mirror), uU.setTexture("gpuParticleRampTexture", nU), uU._bindTexture("gpuParticleRecords", UU.records), uU.setMatrix("gpuParticleView", tU.getViewMatrix()), uU.setMatrix("gpuParticleProjection", tU.get … [truncated]
+           sI.enableEffect(RI), RI.setTexture("gpuParticleTexture", II.texture.mirror), RI.setTexture("gpuParticleRampTexture", gI), RI._bindTexture("gpuParticleRecords", II.records), RI.setMatrix("gpuParticleView", WI.getViewMatrix()), RI.setMatrix("gpuParticleProjection", WI.get … [truncated]
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L170` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L170) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L170)

```diff
-         return FU.setAlphaMode(AU.e.ALPHA_DISABLE), pU
+         return sI.setAlphaMode(lI.b.ALPHA_DISABLE), eI
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L190` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L190) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L190)

```diff
-             if (uU) return `${tU} ${uU}`
+             if (RI) return `${WI} ${RI}`
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L199` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L199) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L199)

```diff
-         return UU === WU.c ? this.multiplyEffect : this.effect
+         return II === cI.b ? this.multiplyEffect : this.effect
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L204` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L204) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L204)

```diff
-           UU === this.shader && this.programFailed(null !== (tU = this.gl()) && void 0 !== tU && tU.isContextLost() ? ZU : function(UU) {
+           II === this.shader && this.programFailed(null !== (WI = this.gl()) && void 0 !== WI && WI.isContextLost() ? LI : function(II) {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L211` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L211) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L211)

```diff
-         this.linkingPair ? this.pairFailure ??= UU : this.fail(UU)
+         this.linkingPair ? this.pairFailure ??= II : this.fail(II)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L215-L216` → after: `L215-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L215-L216) · [Before (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L215-L216)

```diff
-           this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${UU}`), this.reportFailure(UU, !1);
-           for (const UU of this.de.bJ.slice()) UU instanceof SU && UU.disposeOnStop && UU.dispose()
+           this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${II}`), this.reportFailure(II, !1);
+           for (const II of this.Uq.uZ.slice()) II instanceof ZI && II.disposeOnStop && II.dispose()
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L220-L221` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L220-L221) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L220-L221)

```diff
-     var QU = FU(43605);
-     class rU extends QU.d {
+     var FI = sI(43448);
+     class iI extends FI.b {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L234-L250` → after: `L234-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L234-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L234-L250) · [Before (L234-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L234-L250)

```diff
-     var BU = FU(43964),
-       MU = FU(44877),
-       XU = FU(43721),
-       RU = FU(43922),
-       fU = FU(43918),
-       lU = FU(43845),
-       OU = FU(44923),
-       TU = FU(40837),
-       HU = FU(56697),
-       mU = FU(56706),
-       wU = FU(56708),
-       YU = FU(43867),
-       VU = FU(4703),
-       DU = FU(40713),
-       Uu = FU(44081),
-       uu = FU(40795),
- ... (1 more removed lines; see GitHub link above)
+     var DI = sI(43839),
+       BI = sI(44713),
+       tI = sI(43569),
+       fI = sI(43798),
+       YI = sI(43791),
+       UI = sI(43707),
+       GI = sI(44789),
+       uI = sI(40673),
+       NI = sI(56508),
+       aI = sI(56512),
+       oI = sI(56521),
+       PI = sI(43738),
+       yI = sI(4613),
+       hI = sI(40560),
+       IR = sI(43954),
+       RR = sI(40634),
+ ... (1 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L254` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L254) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L254)

```diff
-       const uU = UU.LJ;
+       const RI = II.HZ;
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L258) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L258)

```diff
-           aU = tU.pL();
+           QI = WI.tJ();
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L265) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L265)

```diff
-         this.XW = UU, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, uU.onBeforeActiveMeshesEvaluationObservable.add((() => {
+         this.dc = II, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, RI.onBeforeActiveMeshesEvaluationObservable.add((() => {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L275-L278` → after: `L275-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L275-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L275-L278) · [Before (L275-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L275-L278)

```diff
-           XW: tU
-         } = this, aU = null === (uU = tU.dJ) || void 0 === uU ? void 0 : uU.visibility;
-         if (!aU || !UU || tU.Io.iL) return !1;
-         if (!(tU.fo.VNU[0] >= uu.f)) return !1;
+           dc: WI
+         } = this, QI = null === (RI = WI.NK) || void 0 === RI ? void 0 : RI.visibility;
+         if (!QI || !II || WI.dA.Qq) return !1;
+         if (!(WI.FA.oMI[0] >= RR.c)) return !1;
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L281) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L281)

```diff
-         const pU = tU.aK,
+         const eI = WI.uc,
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L284` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L284) · [Before (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L284)

```diff
-         return NU[0] = nU.x + pU[0], NU[1] = nU.y + pU[1], NU[2] = nU.z + pU[2], !!aU.eyeClear(NU[0], NU[1], NU[2], UU.minZ, gU, tU.fo) && (this.vis = aU, this.passable.clear(), this.count = 0, !0)
+         return MI[0] = gI.x + eI[0], MI[1] = gI.y + eI[1], MI[2] = gI.z + eI[2], !!QI.eyeClear(MI[0], MI[1], MI[2], II.minZ, TI, WI.FA) && (this.vis = QI, this.passable.clear(), this.count = 0, !0)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L305-L306` → after: `L305-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L305-L306) · [Before (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L305-L306)

```diff
-           fo: nU
-         } = this.XW, [NU, dU] = nU.VNU, AU = null !== FU && FU.update(tU[0], tU[1], tU[2], nU.yo, NU, dU, this.passable);
+           FA: gI
+         } = this.dc, [MI, OI] = gI.oMI, lI = null !== sI && sI.update(WI[0], WI[1], WI[2], gI.bA, MI, OI, this.passable);
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L322-L327` → after: `L322-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L322-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L322-L327) · [Before (L322-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L322-L327)

```diff
-     var gu = FU(40775),
-       pu = FU(40729),
-       nu = FU(44063),
-       Nu = FU(56714),
-       du = FU(44068),
-       Au = FU(43979);
+     var TR = sI(40616),
+       eR = sI(40573),
+       gR = sI(43932),
+       MR = sI(56528),
+       OR = sI(43939),
+       lR = sI(43859);
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L341-L342` → after: `L341-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L341-L342) · [Before (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L341-L342)

```diff
-       if (!uU || !0 !== uU[DU.p]) return;
-       const FU = uU[DU.w],
+       if (!RI || !0 !== RI[hI.o]) return;
+       const sI = RI[hI.s],
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L350` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L350) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L350)

```diff
-       const uU = UU.LJ;
+       const RI = II.HZ;
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L352` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L352) · [Before (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L352)

```diff
-         const UU = uU[FU].pL();
+         const II = RI[sI].tJ();
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L356` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L356) · [Before (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L356)

```diff
-         const UU = uU[FU].pL();
+         const II = RI[sI].tJ();
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L366` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L366) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L366)

```diff
-       if ("function" !== typeof FU) throw new Error(`terrainDrawState: Babylon has no ${uU} to hook`);
+       if ("function" !== typeof sI) throw new Error(`terrainDrawState: Babylon has no ${RI} to hook`);
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L371` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L371) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L371)

```diff
-       const gU = FU.fo.yo,
+       const TI = sI.FA.bA,
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L375` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L375) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L375)

```diff
-         dU = new gu.e(gU, UU.uL());
+         OI = new TR.c(TI, II.iJ());
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L377` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L377) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L377)

```diff
-         if (qu.has(UU) || (qu.add(UU), UU.onContextLostObservable.add(xu), UU.UL.add(xu)), bu) return;
+         if (ER.has(II) || (ER.add(II), II.onContextLostObservable.add(JR), II.FJ.add(JR)), wR) return;
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L379` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L379) · [Before (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L379)

```diff
-         const uU = Nu.b.prototype,
+         const RI = MR.e.prototype,
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L386-L387` → after: `L386-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L386-L387) · [Before (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L386-L387)

```diff
-         const tU = Cu(Au.b.prototype, "_syncParentEnabledState");
-         Object.assign(Au.b.prototype, {
+         const WI = kR(lR.d.prototype, "_syncParentEnabledState");
+         Object.assign(lR.d.prototype, {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L392-L393` → after: `L392-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L392-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L392-L393) · [Before (L392-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L392-L393)

```diff
-         const aU = Cu(du.e.prototype, "resetDrawCache");
-         du.e.prototype.resetDrawCache = function(UU, uU) {
+         const QI = kR(OR.b.prototype, "resetDrawCache");
+         OR.b.prototype.resetDrawCache = function(II, RI) {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L396` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L396) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L396)

```diff
-         const gU = nu.c.prototype,
+         const TI = gR.d.prototype,
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L407` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L407) · [Before (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L407)

```diff
-       }(UU.uL());
+       }(II.iJ());
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L422-L423` → after: `L422-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L422-L423) · [Before (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L422-L423)

```diff
-             FU = UU.gdU[0],
-             tU = UU.gdU[1];
+             sI = II.QOI[0],
+             WI = II.QOI[1];
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L439` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L439) · [Before (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L439)

```diff
-             gU = NU.co(UU.activeCamera),
+             TI = MI.xA(II.activeCamera),
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L442` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L442) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L442)

```diff
-             const uU = UU.uL().currentRenderPassId;
+             const RI = II.iJ().currentRenderPassId;
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L459` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L459) · [Before (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L459)

```diff
-             if (!Uu.b.IsInFrustum(uU.gdU, tU)) continue;
+             if (!IR.d.IsInFrustum(RI.QOI, WI)) continue;
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L469` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L469) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L469)

```diff
-                 if (pU && tU[uU] === dU) KU && 1 === aU[uU] && tu(WU) && 0, NU.see(WU, 1 === aU[uU] ? oU : -1);
+                 if (eI && WI[RI] === OI) zI && 1 === QI[RI] && WR(cI) && 0, MI.see(cI, 1 === QI[RI] ? AI : -1);
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L472` → after: `L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L472) · [Before (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L472)

```diff
-                   const UU = !0 === WU.metadata[pu.f];
+                   const II = !0 === cI.metadata[eR.o];
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L476` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L476) · [Before (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L476)

```diff
-                 } else gU ? vU(WU, oU, !0 === WU.metadata[pu.f]) : YU.g.prototype.push.call(FU, WU)
+                 } else TI ? bI(cI, AI, !0 === cI.metadata[eR.o]) : PI.g.prototype.push.call(sI, cI)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L483` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L483) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L483)

```diff
-         const gU = uU.adU;
+         const TI = RI.WOI;
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L490-L491` → after: `L490-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L490-L491) · [Before (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L490-L491)

```diff
-         pdU: () => NU.culled,
-         npU: (UU, uU) => {
+         TOI: () => MI.culled,
+         MeI: (II, RI) => {
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L495` → after: `L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L495) · [Before (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L495)

```diff
-             dU = `${aU}|${nU}|${NU}`;
+             OI = `${QI}|${gI}|${MI}`;
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L499-L501` → after: `L499-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L499-L501) · [Before (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L499-L501)

```diff
-             FU.naU([aU * gU - 1, nU * gU - 1, NU * gU - 1], null, UU), AU = Object.assign(tU(UU, gU + 2), {
-               ndU: dU,
-               NdU: 0,
+             sI.eQI([QI * TI - 1, gI * TI - 1, MI * TI - 1], null, II), lI = Object.assign(WI(II, TI + 2), {
+               eOI: OI,
+               gOI: 0,
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L507` → after: `L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L507) · [Before (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L507)

```diff
-           AU.NdU++, UU.metadata[DU.x] = AU
+           lI.gOI++, II.metadata[hI.w] = lI
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L509-L511` → after: `L509-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L509-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L509-L511) · [Before (L509-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L509-L511)

```diff
-         VY: UU => {
-           const uU = UU.metadata[DU.x];
-           uU && (uU.NdU--, uU.NdU <= 0 && (pU.delete(uU.ndU), eU.push(uU._noaSlot)), UU.metadata[DU.x] = null)
+         lG: II => {
+           const RI = II.metadata[hI.w];
+           RI && (RI.gOI--, RI.gOI <= 0 && (eI.delete(RI.eOI), XI.push(RI._noaSlot)), II.metadata[hI.w] = null)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L513` → after: `L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L513) · [Before (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L513)

```diff
-         tdU: (UU, uU) => {
+         ROI: (II, RI) => {
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L515` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L515) · [Before (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L515)

```diff
-             tU = uU.metadata[DU.x];
+             WI = RI.metadata[hI.w];
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L529` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L529) · [Before (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L529)

```diff
-         fFU: UU => {
+         UsI: II => {
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L531-L532` → after: `L531-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L531-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L531-L532) · [Before (L531-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L531-L532)

```diff
-             uU.YNU.ddU(UU), uU.wNU.ddU(UU);
-             for (const FU of uU.gdU) FU.ddU(UU);
+             RI.aMI.MOI(II), RI.NMI.MOI(II);
+             for (const sI of RI.QOI) sI.MOI(II);
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L554` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L554) · [Before (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L554)

```diff
-         if (!(UU * (UU >= 0 ? pU : tU) + uU * (uU >= 0 ? nU : aU) + AU * (AU >= 0 ? NU : gU) + FU[dU + 3] >= 0)) return !1
+         if (!(II * (II >= 0 ? eI : WI) + RI * (RI >= 0 ? gI : QI) + lI * (lI >= 0 ? MI : TI) + sI[OI + 3] >= 0)) return !1
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L558` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L558) · [Before (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L558)

```diff
-     var Gu = FU(41092);
+     var HR = sI(40942);
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L561-L564` → after: `L561-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L561-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L561-L564) · [Before (L561-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L561-L564)

```diff
-         var FU = UU.de;
-         FU.XgU(new wU.c(FU));
-         var tU = new HU.b(NU);
-         FU.odU = tU, tU.blocks = [];
+         var sI = II.Uq;
+         sI.fTI(new oI.e(sI));
+         var WI = new NI.d(MI);
+         sI.lOI = WI, WI.blocks = [];
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L567-L569` → after: `L567-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L567-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L567-L569) · [Before (L567-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L567-L569)

```diff
-         this.textPlanes = nU, this.pdU = () => aU.pdU(), this.fFU = UU => {
-           AU(tU, UU), aU.fFU(UU)
-         }, this.npU = (uU, FU, pU) => {
+         this.textPlanes = gI, this.TOI = () => QI.TOI(), this.UsI = II => {
+           lI(WI, II), QI.UsI(II)
+         }, this.MeI = (RI, sI, eI) => {
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L571` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L571) · [Before (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L571)

```diff
-           if (!uU.metadata[DU.w] && !uU.metadata[DU.m]) {
+           if (!RI.metadata[hI.s] && !RI.metadata[hI.l]) {
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L573-L574` → after: `L573-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L573-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L573-L574) · [Before (L573-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L573-L574)

```diff
-               var NU = tU.adU;
-               if (uU.metadata[DU.C] && !uU.parent) {
+               var MI = WI.WOI;
+               if (RI.metadata[hI.z] && !RI.parent) {
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L576-L577` → after: `L576-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L576-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L576-L577) · [Before (L576-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L576-L577)

```diff
-                 var AU = uU.nD().KdU;
-                 uU.metadata[DU.G] = AU.center.length() + AU.radius, uU.FL = !0
+                 var lI = RI.kN().zOI;
+                 RI.metadata[hI.A] = lI.center.length() + lI.radius, RI.mJ = !0
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L579` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L579) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L579)

```diff
-               return NU.push(uU), uU.metadata[DU.j] = NU, void(uU.metadata[DU.m] = !0)
+               return MI.push(RI), RI.metadata[hI.i] = MI, void(RI.metadata[hI.l] = !0)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L589` → after: `L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L589) · [Before (L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L589)

```diff
-               UU.XW.naU(bU, null, qU), eU = oU(qU, dU), tU.blocks.push(eU), gU[LU] = eU, eU.ndU = LU
+               II.dc.eQI(wI, null, EI), XI = AI(EI, OI), WI.blocks.push(XI), TI[qI] = XI, XI.eOI = qI
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L591` → after: `L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L591) · [Before (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L591)

```diff
-             aU.npU(uU, pU), aU.tdU(eU, uU), eU.NdU = (eU.NdU || 0) + 1, uU.metadata[DU.w] = eU, uU.metadata[DU.p] = !0, uU.FL = !0
+             QI.MeI(RI, eI), QI.ROI(XI, RI), XI.gOI = (XI.gOI || 0) + 1, RI.metadata[hI.s] = XI, RI.metadata[hI.o] = !0, RI.mJ = !0
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L593` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L593) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L593)

```diff
-         }, this.VY = UU => {
+         }, this.lG = II => {
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L595-L597` → after: `L595-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L595-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L595-L597) · [Before (L595-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L595-L597)

```diff
-             UU.metadata[DU.m] && ((0, VU.q)(UU.metadata[DU.j], UU), UU.metadata[DU.m] = !1), UU.metadata[DU.j] === nU && (UU.FL = !1), UU.metadata[DU.j] = void 0, UU.metadata[DU.G] = void 0;
-             var uU = UU.metadata[DU.w];
-             uU && uU.entries && (UU.metadata[DU.p] && aU.removeEntry(uU, UU), uU.NdU--, uU.NdU <= 0 && (delete gU[uU.ndU], (0, VU.q)(tU.blocks, uU))), aU.VY(UU), UU.metadata[DU.w] = null, UU.metadata[DU.p] = !1
+             II.metadata[hI.l] && ((0, yI.n)(II.metadata[hI.i], II), II.metadata[hI.l] = !1), II.metadata[hI.i] === gI && (II.mJ = !1), II.metadata[hI.i] = void 0, II.metadata[hI.A] = void 0;
+             var RI = II.metadata[hI.s];
+             RI && RI.entries && (II.metadata[hI.o] && QI.removeEntry(RI, II), RI.gOI--, RI.gOI <= 0 && (delete TI[RI.eOI], (0, yI.n)(WI.blocks, RI))), QI.lG(II), II.metadata[hI.s] = null, II.metadata[hI.o] = !1
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L599` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L599) · [Before (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L599)

```diff
-         }, this.GFU = function(UU) {
+         }, this.psI = function(II) {
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L601-L604` → after: `L601-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L601-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L601-L604) · [Before (L601-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L601-L604)

```diff
-           if (UU.metadata[DU.w]) {
-             if (UU.metadata[DU.p] === uU) return;
-             var FU = UU.metadata[DU.w];
-             FU && FU.entries && (uU ? aU.tdU(FU, UU) : aU.removeEntry(FU, UU)), UU.metadata[DU.p] = uU
+           if (II.metadata[hI.s]) {
+             if (II.metadata[hI.o] === RI) return;
+             var sI = II.metadata[hI.s];
+             sI && sI.entries && (RI ? QI.ROI(sI, II) : QI.removeEntry(sI, II)), II.metadata[hI.o] = RI
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L606-L608` → after: `L606-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L606-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L606-L608) · [Before (L606-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L606-L608)

```diff
-             if (UU.metadata[DU.m] === uU) return;
-             var gU = UU.metadata[DU.j] || tU.adU;
-             uU ? gU.push(UU) : (0, VU.q)(gU, UU), UU.metadata[DU.m] = uU
+             if (II.metadata[hI.l] === RI) return;
+             var TI = II.metadata[hI.i] || WI.WOI;
+             RI ? TI.push(II) : (0, yI.n)(TI, II), II.metadata[hI.l] = RI
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L612` → after: `L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L612) · [Before (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L612)

```diff
-           dU = uU * UU.XW.fo.yo,
+           OI = RI * II.dc.FA.bA,
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L615` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L615) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L615)

```diff
-               UU.YNU.ddU(uU), UU.wNU.ddU(uU), UU.gdU.forEach((UU => UU.ddU(uU))), UU.blocks && AU(UU, uU)
+               II.aMI.MOI(RI), II.NMI.MOI(RI), II.QOI.forEach((II => II.MOI(RI))), II.blocks && lI(II, RI)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L619-L621` → after: `L619-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L619-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L619-L621) · [Before (L619-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L619-L621)

```diff
-             var FU = new pU.tL(UU[0], UU[1], UU[2]),
-               tU = new pU.tL(UU[0] + uU, UU[1] + uU, UU[2] + uU);
-             return new mU.c(FU, tU, void 0, void 0, void 0, NU)
+             var sI = new eI.VJ(II[0], II[1], II[2]),
+               WI = new eI.VJ(II[0] + RI, II[1] + RI, II[2] + RI);
+             return new aI.b(sI, WI, void 0, void 0, void 0, MI)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L623` → after: `L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L623) · [Before (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L623)

```diff
-         aU = vu(FU, tU, UU.XW, oU, ((UU, uU) => {
+         QI = bR(sI, WI, II.dc, AI, ((II, RI) => {
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L626` → after: `L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L626) · [Before (L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L626)

```diff
-             tU.isEnabled(!1) && ((0, Gu.b)(tU, uU) && YU.g.prototype.push.call(UU, tU))
+             WI.isEnabled(!1) && ((0, HR.e)(WI, RI) && PI.g.prototype.push.call(II, WI))
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L636` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L636) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L636)

```diff
-         nuU: tU,
+         eRI: WI,
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L640-L641` → after: `L640-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L640-L641) · [Before (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L640-L641)

```diff
-       } = UU.model.puU, nU = UU.idU;
-       nU.position.lFU(uU[0], uU[1], uU[2]), nU.rotation.lFU(FU[0], FU[1], FU[2]);
+       } = II.model.TRI, gI = II.xOI;
+       gI.position.GsI(RI[0], RI[1], RI[2]), gI.rotation.GsI(sI[0], sI[1], sI[2]);
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L643` → after: `L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L643) · [Before (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L643)

```diff
-       NU.position.lFU(tU[0], tU[1], tU[2]), NU.fov = aU, NU.minZ = gU, NU.maxZ = pU
+       MI.position.GsI(WI[0], WI[1], WI[2]), MI.fov = QI, MI.minZ = TI, MI.maxZ = eI
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L647` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L647) · [Before (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L647)

```diff
-       const uU = UU.uL(),
+       const RI = II.iJ(),
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L650` → after: `L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L650) · [Before (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L650)

```diff
-       if (!tU || FU.zL < 2 || uU.NpU || tU.getParameter(tU.DEPTH_BITS) < 24) return !1;
+       if (!WI || sI.cq < 2 || RI.OeI || WI.getParameter(WI.DEPTH_BITS) < 24) return !1;
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L654` → after: `L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L654) · [Before (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L654)

```diff
-         nU = RU.e.prototype.render;
+         gI = fI.c.prototype.render;
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L663` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L663) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L663)

```diff
-         UU ? nU.call(this, UU, FU, aU, pU, NU, dU, oU, WU, KU) : (uU.setAlphaMode(AU.e.ALPHA_DISABLE), nU.call(this, null, !1, !1, pU, NU, dU, oU, !1), gU._empty || (tU.depthRange(1, 1), nU.call(gU, null, FU, aU, pU, NU, dU, oU, WU, KU), tU.depthRange(0, 1)), nU.call(this, null,  … [truncated]
+         II ? gI.call(this, II, sI, QI, eI, MI, OI, AI, cI, zI) : (RI.setAlphaMode(lI.b.ALPHA_DISABLE), gI.call(this, null, !1, !1, eI, MI, OI, AI, !1), TI._empty || (WI.depthRange(1, 1), gI.call(TI, null, sI, QI, eI, MI, OI, AI, cI, zI), WI.depthRange(0, 1)), gI.call(this, null,  … [truncated]
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L668-L670` → after: `L668-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L668-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L668-L670) · [Before (L668-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L668-L670)

```diff
-       return [uU, TU.h].map(((uU, FU) => {
-         const tU = new aU.c("light", pU.tL.FromArray(uU), UU);
-         return tU.diffuse = gU.Color3.FromArray([1, 1, 1]), tU.specular = gU.Color3.FromArray([1, 1, 1]), tU.intensity = TU.d[FU], tU
+       return [RI, uI.g].map(((RI, sI) => {
+         const WI = new QI.d("light", eI.VJ.FromArray(RI), II);
+         return WI.diffuse = TI.Color3.FromArray([1, 1, 1]), WI.specular = TI.Color3.FromArray([1, 1, 1]), WI.intensity = uI.e[sI], WI
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L673` → after: `L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L673) · [Before (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L673)

```diff
-     class cu extends NU.c {
+     class dR extends MI.d {
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L682` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L682) · [Before (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L682)

```diff
-         this.heldTexture = UU, this.particleTexture = null !== (uU = null === UU || void 0 === UU ? void 0 : UU.mirror) && void 0 !== uU ? uU : null
+         this.heldTexture = II, this.particleTexture = null !== (RI = null === II || void 0 === II ? void 0 : II.mirror) && void 0 !== RI ? RI : null
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L691` → after: `L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L691) · [Before (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L691)

```diff
-         UU && (this.particleTexture = null, (0, dU.G)(this.heldTexture), this.heldTexture = null), super.dispose(UU, uU, FU)
+         II && (this.particleTexture = null, (0, OI.C)(this.heldTexture), this.heldTexture = null), super.dispose(II, RI, sI)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L696` → after: `L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L696) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L696)

```diff
-       return uU && !uU.failed ? uU.lV(FU, tU) : new cu(FU, tU, UU)
+       return RI && !RI.failed ? RI.iG(sI, WI) : new dR(sI, WI, II)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L702-L704` → after: `L702-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L702-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L702-L704) · [Before (L702-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L702-L704)

```diff
-       let aU = null !== (tU = Ju.get(UU)) && void 0 !== tU ? tU : null;
-       return !aU && UU.uL().zL >= 2 && (aU = new jU(UU, (uU => {
-         console.error(`Particle programs failed in scene ${UU.uid}: ${uU}`)
+       let QI = null !== (WI = nR.get(II)) && void 0 !== WI ? WI : null;
+       return !QI && II.iJ().cq >= 2 && (QI = new CI(II, (RI => {
+         console.error(`Particle programs failed in scene ${II.uid}: ${RI}`)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L707` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L707) · [Before (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L707)

```diff
-     const Zu = tU.d.Zero();
+     const LR = WI.b.Zero();
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L709-L710` → after: `L709-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L709-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L709-L710) · [Before (L709-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L709-L710)

```diff
-       egU: function(UU, uU) {
-         return new rU(UU, uU.Qm, {
+       XTI: function(II, RI) {
+         return new iI(II, RI.xY, {
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L717` → after: `L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L717) · [Before (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L717)

```diff
-       PdU: function(UU, uU) {
+       pOI: function(II, RI) {
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L719-L723` → after: `L719-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L719-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L719-L723) · [Before (L719-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L719-L723)

```diff
-           const tU = new lU.b(UU.engine);
-           UU.de = tU, tU.detachControl(), tU.autoClear = !1, fU.c.MIN_RENDERINGGROUPS = -1;
-           for (let gU = fU.c.MIN_RENDERINGGROUPS; gU <= 1; gU++) tU.setRenderingOrder(gU, RU.e.PainterSortCompare, RU.e.PainterSortCompare, RU.e.PainterSortCompare);
-           tU.setRenderingAutoClearDepthStencil(0, !1), XU.d.Enabled = !1, UU.qdU = new Pu(UU, Math.round(uU.CdU)), UU.idU = new MU.c("camHolder", tU), UU.camera = new BU.b("camera", new pU.tL(0, 0, 0), tU), UU.camera.parent = UU.idU, hu(UU), (0, TU.j)(UU, ((UU, uU, FU) => (0, OU. … [truncated]
-           const aU = FU(tU, uU.GdU);
+           const WI = new UI.c(II.engine);
+           II.Uq = WI, WI.detachControl(), WI.autoClear = !1, YI.b.MIN_RENDERINGGROUPS = -1;
+           for (let TI = YI.b.MIN_RENDERINGGROUPS; TI <= 1; TI++) WI.setRenderingOrder(TI, fI.c.PainterSortCompare, fI.c.PainterSortCompare, fI.c.PainterSortCompare);
+           WI.setRenderingAutoClearDepthStencil(0, !1), tI.d.Enabled = !1, II.wOI = new pR(II, Math.round(RI.EOI)), II.xOI = new BI.c("camHolder", WI), II.camera = new DI.d("camera", new eI.VJ(0, 0, 0), WI), II.camera.parent = II.xOI, vR(II), (0, uI.i)(II, ((II, RI, sI) => (0, GI. … [truncated]
+           const QI = sI(WI, RI.HOI);
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L725` → after: `L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L725) · [Before (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L725)

```diff
-             aU.some((uU => uU === UU)) || console.error(`Light "${UU.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
+             QI.some((RI => RI === II)) || console.error(`Light "${II.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L727` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L727) · [Before (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L727)

```diff
-         }(UU, uU, yu), Eu(UU.de)
+         }(II, RI, rR), KR(II.Uq)
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L729` → after: `L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L729) · [Before (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L729)

```diff
-       vdU: hu,
+       bOI: vR,
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L731` → after: `L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L731) · [Before (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L731)

```diff
-         const aU = UU.de;
+         const QI = II.Uq;
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L734-L735` → after: `L734-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L734-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L734-L735) · [Before (L734-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L734-L735)

```diff
-       EdU: function(UU, uU, FU) {
-         return UU.engine.zL >= 2 && !UU.ydU && (UU.ydU = new jU(UU.de, UU.cdU)), zu(UU.de, UU.ydU, uU, FU)
+       KOI: function(II, RI, sI) {
+         return II.engine.cq >= 2 && !II.rOI && (II.rOI = new CI(II.Uq, II.dOI)), jR(II.Uq, II.rOI, RI, sI)
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L737-L739` → after: `L737-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L737-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L737-L739) · [Before (L737-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L737-L739)

```diff
-       SdU: function(UU, uU) {
-         UU.de.bJ.forEach((FU => {
-           if (FU instanceof SU) return void FU.fFU(uU, UU.XW.aK);
+       nOI: function(II, RI) {
+         II.Uq.uZ.forEach((sI => {
+           if (sI instanceof ZI) return void sI.UsI(RI, II.dc.uc);
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L745` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L745) · [Before (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L745)

```diff
-             tU.worldOffset.x = -UU.XW.aK[0], tU.worldOffset.y = -UU.XW.aK[1], tU.worldOffset.z = -UU.XW.aK[2]
+             WI.worldOffset.x = -II.dc.uc[0], WI.worldOffset.y = -II.dc.uc[1], WI.worldOffset.z = -II.dc.uc[2]
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L750-L751` → after: `L750-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L750-L751) · [Before (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L750-L751)

```diff
-         const tU = new nU.b(uU, UU.de, null, void 0, void 0, !1);
-         return (0, OU.f)(uU, FU, UU.de, tU), tU
+         const WI = new gI.d(RI, II.Uq, null, void 0, void 0, !1);
+         return (0, GI.i)(RI, sI, II.Uq, WI), WI
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L753-L755` → after: `L753-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L753-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L753-L755) · [Before (L753-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L753-L755)

```diff
-       Ae: Lu,
-       JdU: function(UU, uU) {
-         return Zu.origin.XM(uU.origin), Zu.direction.XM(uU.direction), Zu.length = uU.length, Zu.epsilon = uU.epsilon, Zu.JdU(UU, !1, void 0, !1, void 0, !0).pickedPoint
+       Gq: qR,
+       jOI: function(II, RI) {
+         return LR.origin.VV(RI.origin), LR.direction.VV(RI.direction), LR.length = RI.length, LR.epsilon = RI.epsilon, LR.jOI(II, !1, void 0, !1, void 0, !0).pickedPoint
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L759` → after: `L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L759) · [Before (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L759)

```diff
-   44891: (UU, uU, FU) => {
+   44741: (II, RI, sI) => {
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L761-L763` → after: `L761-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L761-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L761-L763) · [Before (L761-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L761-L763)

```diff
-       d: () => RU,
-       e: () => CU,
-       g: () => wU
+       b: () => fI,
+       c: () => kI,
+       d: () => oI
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L765-L779` → after: `L765-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L765-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L765-L779) · [Before (L765-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L765-L779)

```diff
-     var tU = FU(44034),
-       aU = FU(44893),
-       gU = FU(44929),
-       pU = FU(44895),
-       nU = FU(41143),
-       NU = FU(41146),
-       dU = FU(41151),
-       AU = FU(41154),
-       oU = FU(40618),
-       WU = FU(40574),
-       KU = FU(40577),
-       xU = FU(44897),
-       LU = FU(40546),
-       eU = FU(40563),
-       bU = FU(40530);
+     var WI = sI(43904),
+       QI = sI(44746),
+       TI = sI(44792),
+       eI = sI(44751),
+       gI = sI(40989),
+       MI = sI(40998),
+       OI = sI(41005),
+       lI = sI(41008),
+       AI = sI(40459),
+       cI = sI(40422),
+       zI = sI(40430),
+       JI = sI(44759),
+       qI = sI(40394),
+       XI = sI(40412),
+       wI = sI(40378);
```
