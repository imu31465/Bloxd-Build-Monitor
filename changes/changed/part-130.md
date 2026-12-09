# Changed — Bundle Modifications Report (Part 130 / 133)

- **Updated at**: `2026-12-10T00:50 JST`
- **Part**: `130 / 133` (**429** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 129](part-129.md) · [Part 131 →](part-131.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/main.js` (i61msn.7a9e44af → 8wx45.6e265ffb · continued)

- **File**: `bundles/preprod.bloxd.io/main.js` (2123 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78)

#### 813. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15987` → after: `L16319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L16319) · [Before (L15987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L15987)

```diff
-             for (const AP of RP) "number" === typeof AP ? JP.push(`[${AP}]`) : "symbol" === typeof AP ? JP.push(`[${JSON.stringify(String(AP))}]`) : /[^\w$]/.test(AP) ? JP.push(`[${JSON.stringify(AP)}]`) : (JP.length && JP.push("."), JP.push(AP));
+             for (const Lt of ht) "number" === typeof Lt ? pt.push(`[${Lt}]`) : "symbol" === typeof Lt ? pt.push(`[${JSON.stringify(String(Lt))}]`) : /[^\w$]/.test(Lt) ? pt.push(`[${JSON.stringify(Lt)}]`) : (pt.length && pt.push("."), pt.push(Lt));
```

#### 814. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L15994` → after: `L16326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L16326) · [Before (L15994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L15994)

```diff
-             for (const AP of RP) JP.push(`\u2716 ${AP.message}`), AP.path?.length && JP.push(`  \u2192 at ${XP(AP.path)}`);
+             for (const Lt of ht) pt.push(`\u2716 ${Lt.message}`), Lt.path?.length && pt.push(`  \u2192 at ${Wt(Lt.path)}`);
```

#### 815. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16239` → after: `L16571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L16571) · [Before (L16239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L16239)

```diff
-               EP.init(PP, JP), PP._zod.pattern = [...PP?._zod.bag?.patterns ?? []].pop() ?? (RP = PP._zod.bag, new RegExp(`^${RP?`[\\s\\S]{${RP?.minimum??0},${RP?.maximum??""}}`:"[\\s\\S]*"}$`)), PP._zod.parse = (RP, AP) => {
+               Jt.init(tt, pt), tt._zod.pattern = [...tt?._zod.bag?.patterns ?? []].pop() ?? (ht = tt._zod.bag, new RegExp(`^${ht?`[\\s\\S]{${ht?.minimum??0},${ht?.maximum??""}}`:"[\\s\\S]*"}$`)), tt._zod.parse = (ht, Lt) => {
```

#### 816. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16333` → after: `L16665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L16665) · [Before (L16333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L16333)

```diff
-               if (!PP.shape?.[fP]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${fP}": expected a Zod schema`);
+               if (!tt.shape?.[Rt]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${Rt}": expected a Zod schema`);
```

#### 817. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16444` → after: `L16776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L16776) · [Before (L16444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L16444)

```diff
-                 return new RegExp(`^(${PP.map((PP=>jP(PP.source))).join("|")})$`)
+                 return new RegExp(`^(${tt.map((tt=>Tt(tt.source))).join("|")})$`)
```

#### 818. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16474` → after: `L16806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L16806) · [Before (L16474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L16474)

```diff
-                 if (!AP || 0 === Object.keys(AP).length) throw new Error(`Invalid discriminated union option at index "${JP.options.indexOf(RP)}"`);
+                 if (!Lt || 0 === Object.keys(Lt).length) throw new Error(`Invalid discriminated union option at index "${pt.options.indexOf(ht)}"`);
```

#### 819. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16487` → after: `L16819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L16819) · [Before (L16487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L16487)

```diff
-                 if (!PP || 0 === PP.size) throw new Error(`Invalid discriminated union option at index "${JP.options.indexOf(AP)}"`);
+                 if (!tt || 0 === tt.size) throw new Error(`Invalid discriminated union option at index "${pt.options.indexOf(Lt)}"`);
```

#### 820. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16489` → after: `L16821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L16821) · [Before (L16489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L16489)

```diff
-                   if (RP.has(JP)) throw new Error(`Duplicate discriminator value "${String(JP)}"`);
+                   if (ht.has(pt)) throw new Error(`Duplicate discriminator value "${String(pt)}"`);
```

#### 821. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16591` → after: `L16923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L16923) · [Before (L16591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L16591)

```diff
-               PP._zod.values = AP, PP._zod.pattern = new RegExp(`^(${RP.filter((PP=>ZP.has(typeof PP))).map((PP=>"string"===typeof PP?nP(PP):PP.toString())).join("|")})$`), PP._zod.parse = (JP, fP) => {
+               tt._zod.values = Lt, tt._zod.pattern = new RegExp(`^(${ht.filter((tt=>It.has(typeof tt))).map((tt=>"string"===typeof tt?Qt(tt):tt.toString())).join("|")})$`), tt._zod.parse = (pt, Rt) => {
```

#### 822. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16604` → after: `L16936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L16936) · [Before (L16604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L16604)

```diff
-               PP._zod.values = RP, PP._zod.pattern = new RegExp(`^(${JP.values.map((PP=>"string"===typeof PP?nP(PP):PP?nP(PP.toString()):String(PP))).join("|")})$`), PP._zod.parse = (AP, fP) => {
+               tt._zod.values = ht, tt._zod.pattern = new RegExp(`^(${pt.values.map((tt=>"string"===typeof tt?Qt(tt):tt?Qt(tt.toString()):String(tt))).join("|")})$`), tt._zod.parse = (Lt, Rt) => {
```

#### 823. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16619` → after: `L16951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L16951) · [Before (L16619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L16619)

```diff
-                   return (SP instanceof Promise ? SP : Promise.resolve(SP)).then((PP => (RP.value = PP, RP)))
+                   return (bt instanceof Promise ? bt : Promise.resolve(bt)).then((tt => (ht.value = tt, ht)))
```

#### 824. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16635` → after: `L16967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L16967) · [Before (L16635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L16635)

```diff
-                 return PP ? new RegExp(`^(${jP(PP.source)})?$`) : void 0
+                 return tt ? new RegExp(`^(${Tt(tt.source)})?$`) : void 0
```

#### 825. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16641` → after: `L16973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L16973) · [Before (L16641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L16641)

```diff
-                 return void 0 === PP.value ? PP : JP.innerType._zod.run(PP, RP)
+                 return void 0 === tt.value ? tt : pt.innerType._zod.run(tt, ht)
```

#### 826. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16647-L16648` → after: `L16979-L16980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R16979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L16979-L16980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L16979-L16980) · [Before (L16647-L16648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L16647-L16648)

```diff
-                 return PP ? new RegExp(`^(${jP(PP.source)}|null)$`) : void 0
-               })), yP(PP._zod, "values", (() => JP.innerType._zod.values ? new Set([...JP.innerType._zod.values, null]) : void 0)), PP._zod.parse = (PP, RP) => null === PP.value ? PP : JP.innerType._zod.run(PP, RP)
+                 return tt ? new RegExp(`^(${Tt(tt.source)}|null)$`) : void 0
+               })), rt(tt._zod, "values", (() => pt.innerType._zod.values ? new Set([...pt.innerType._zod.values, null]) : void 0)), tt._zod.parse = (tt, ht) => null === tt.value ? tt : pt.innerType._zod.run(tt, ht)
```

#### 827. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16701` → after: `L17033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17033) · [Before (L16701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L16701)

```diff
-                 fP = JP.pg(AP);
+                 Rt = pt.fm(Lt);
```

#### 828. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16758` → after: `L17090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17090) · [Before (L16758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L16758)

```diff
-                 return Object.keys(AP).length ? AP : void 0
+                 return Object.keys(Lt).length ? Lt : void 0
```

#### 829. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L16994` → after: `L17326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17326) · [Before (L16994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L16994)

```diff
-               values: Array.isArray(PP) ? PP : [PP],
+               values: Array.isArray(tt) ? tt : [tt],
```

#### 830. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17052` → after: `L17384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17384) · [Before (L17052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17052)

```diff
-               catchValue: "function" === typeof JP ? JP : () => JP
+               catchValue: "function" === typeof pt ? pt : () => pt
```

#### 831. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17075` → after: `L17407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17407) · [Before (L17075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17075)

```diff
-                 pg: JP,
+                 fm: pt,
```

#### 832. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17080` → after: `L17412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17412) · [Before (L17080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17080)

```diff
-         }, , , , (PP, JP, RP) => {
+         }, , , (tt, pt, ht) => {
```

#### 833. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17084-L17086` → after: `L17417-L17418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17417-L17418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17417-L17418) · [Before (L17084-L17086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17084-L17086)

```diff
-             k: () => wP,
-             m: () => vP,
-             q: () => gP
+             j: () => Ot,
+             n: () => mt
```

#### 834. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17088-L17092` → after: `L17420-L17424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17420-L17424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17420-L17424) · [Before (L17088-L17092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17088-L17092)

```diff
-           var AP = RP(842),
-             fP = RP(855),
-             sP = RP(858);
-           const SP = AP.Q({
-               safeArea: fP.h,
+           var Lt = ht(795),
+             Rt = ht(803),
+             At = ht(805);
+           const bt = Lt.H({
+               safeArea: Rt.i,
```

#### 835. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17094-L17095` → after: `L17426-L17427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17426-L17427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17426-L17427) · [Before (L17094-L17095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17094-L17095)

```diff
-               pushToken: AP.L(AP.hb()),
-               privacyOptionsRequired: AP.L(AP.i())
+               pushToken: Lt.A(Lt.bb()),
+               privacyOptionsRequired: Lt.A(Lt.i())
```

#### 836. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17097-L17102` → after: `L17429-L17434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17429-L17434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17429-L17434) · [Before (L17097-L17102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17097-L17102)

```diff
-             GP = AP.Q({
-               protocol: AP.N(),
-               platform: AP.r(["ios", "android"]),
-               appVersion: AP.hb(),
-               build: AP.hb(),
-               capabilities: AP.X(AP.hb(), AP.N())
+             Ut = Lt.H({
+               protocol: Lt.E(),
+               platform: Lt.p(["ios", "android"]),
+               appVersion: Lt.bb(),
+               build: Lt.bb(),
+               capabilities: Lt.U(Lt.bb(), Lt.E())
```

#### 837. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17104-L17105` → after: `L17436-L17437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17436-L17437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17436-L17437) · [Before (L17104-L17105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17104-L17105)

```diff
-             lP = AP.S(AP.L(sP.d)),
-             wP = AP.v(GP, {
+             Gt = Lt.I(Lt.A(At.i)),
+             et = Lt.s(Ut, {
```

#### 838. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17108` → after: `L17440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17440) · [Before (L17108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17108)

```diff
-             IP = AP.v(GP, {
+             kt = Lt.s(Ut, {
```

#### 839. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17112-L17114` → after: `L17444-L17446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17444-L17446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17444-L17446) · [Before (L17112-L17114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17112-L17114)

```diff
-             gP = AP.Q({
-               protocols: AP.e(AP.N()),
-               webVersion: AP.hb()
+             mt = Lt.H({
+               protocols: Lt.g(Lt.E()),
+               webVersion: Lt.bb()
```

#### 840. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17122` → after: `L17454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17454) · [Before (L17122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17122)

```diff
-         }, , , , , , , , , (PP, JP, RP) => {
+         }, , , , , (tt, pt, ht) => {
```

#### 841. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17124-L17126` → after: `L17456-L17458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17456-L17458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17456-L17458) · [Before (L17124-L17126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17124-L17126)

```diff
-             c: () => SP,
-             g: () => sP,
-             h: () => fP
+             d: () => bt,
+             f: () => At,
+             i: () => Rt
```

#### 842. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17128-L17133` → after: `L17460-L17465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17460-L17465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17460-L17465) · [Before (L17128-L17133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17128-L17133)

```diff
-           var AP = RP(842);
-           const fP = AP.Q({
-               top: AP.N(),
-               right: AP.N(),
-               bottom: AP.N(),
-               left: AP.N()
+           var Lt = ht(795);
+           const Rt = Lt.H({
+               top: Lt.E(),
+               right: Lt.E(),
+               bottom: Lt.E(),
+               left: Lt.E()
```

#### 843. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17136-L17137` → after: `L17468-L17469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17468-L17469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17468-L17469) · [Before (L17136-L17137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17136-L17137)

```diff
-               setOrientation: AP.Q({
-                 orientation: AP.r(["portrait", "landscape", "default"])
+               setOrientation: Lt.H({
+                 orientation: Lt.p(["portrait", "landscape", "default"])
```

#### 844. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17143` → after: `L17475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17475) · [Before (L17143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17143)

```diff
-         }, , , (PP, JP, RP) => {
+         }, , (tt, pt, ht) => {
```

#### 845. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17145-L17146` → after: `L17477-L17478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17477-L17478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17477-L17478) · [Before (L17145-L17146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17145-L17146)

```diff
-             c: () => sP,
-             d: () => fP
+             e: () => At,
+             i: () => Rt
```

#### 846. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17148-L17150` → after: `L17480-L17482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17480-L17482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17480-L17482) · [Before (L17148-L17150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17148-L17150)

```diff
-           var AP = RP(842);
-           const fP = AP.Q({
-               token: AP.hb(),
+           var Lt = ht(795);
+           const Rt = Lt.H({
+               token: Lt.bb(),
```

#### 847. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17152` → after: `L17484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17484) · [Before (L17152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17152)

```diff
-               accountId: AP.S(AP.hb())
+               accountId: Lt.I(Lt.bb())
```

#### 848. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17156-L17157` → after: `L17488-L17489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17488-L17489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17488-L17489) · [Before (L17156-L17157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17156-L17157)

```diff
-                 params: AP.Q({
-                   token: AP.L(AP.hb()),
+                 params: Lt.H({
+                   token: Lt.A(Lt.bb()),
```

#### 849. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17159` → after: `L17491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17491) · [Before (L17159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17159)

```diff
-                   accountId: AP.S(AP.hb())
+                   accountId: Lt.I(Lt.bb())
```

#### 850. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17161` → after: `L17493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17493) · [Before (L17161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17161)

```diff
-                 result: AP.Q({}),
+                 result: Lt.H({}),
```

#### 851. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17182-L17185` → after: `L17514-L17517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17514-L17517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17514-L17517) · [Before (L17182-L17185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17182-L17185)

```diff
-             b: () => AP,
-             e: () => fP
-           })
-         }, , (PP, JP, RP) => {
+             e: () => Lt,
+             h: () => Rt
+           })
+         }, , , , , (tt, pt, ht) => {
```

#### 852. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17187-L17189` → after: `L17519-L17520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17519-L17520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17519-L17520) · [Before (L17187-L17189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17187-L17189)

```diff
-             b: () => fP,
-             c: () => sP,
-             g: () => SP,
+             d: () => Rt,
+             f: () => At,
```

#### 853. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17191` → after: `L17522-L17523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17522-L17523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17522-L17523) · [Before (L17191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17191)

```diff
-             n: () => wP
+             k: () => Gt,
+             l: () => et
```

#### 854. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17193` → after: `L17525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17525) · [Before (L17193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17193)

```diff
-           var AP = RP(411);
+           var Lt = ht(388);
```

#### 855. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17213` → after: `L17545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17545) · [Before (L17213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17213)

```diff
-             let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AP.b.localDomain,
+             let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Lt.d.localDomain,
```

#### 856. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17215` → after: `L17547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17547) · [Before (L17215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17215)

```diff
-             return null !== JP && sP(PP) && SP(JP) ? JP : PP
+             return null !== pt && At(tt) && bt(pt) ? pt : tt
```

#### 857. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17219` → after: `L17551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17551) · [Before (L17219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17219)

```diff
-             let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AP.b.localDomain,
+             let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lt.d.localDomain,
```

#### 858. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17223` → after: `L17555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17555) · [Before (L17223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17223)

```diff
-             return sP(SP) ? `${lP(JP,RP)}${PP.slice(SP.length)}` : PP
+             return At(bt) ? `${Gt(pt,ht)}${tt.slice(bt.length)}` : tt
```

#### 859. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17226-L17227` → after: `L17558-L17559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17558-L17559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17558-L17559) · [Before (L17226-L17227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17226-L17227)

```diff
-           String.raw`(?:10(?:\.${IP}){3}|172\.(?:1[6-9]|2\d|3[01])(?:\.${IP}){2}|192\.168(?:\.${IP}){2})`
-         }, , , (PP, JP, RP) => {
+           String.raw`(?:10(?:\.${kt}){3}|172\.(?:1[6-9]|2\d|3[01])(?:\.${kt}){2}|192\.168(?:\.${kt}){2})`
+         }, , , , , (tt, pt, ht) => {
```

#### 860. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17229` → after: `L17561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17561) · [Before (L17229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17229)

```diff
-             e: () => lP
+             d: () => Gt
```

#### 861. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17231-L17234` → after: `L17563-L17566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17563-L17566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17563-L17566) · [Before (L17231-L17234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17231-L17234)

```diff
-           var AP = RP(846),
-             fP = RP(835),
-             sP = RP(36),
-             SP = RP(127);
+           var Lt = ht(798),
+             Rt = ht(790),
+             At = ht(39),
+             bt = ht(111);
```

#### 862. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17239` → after: `L17571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17571) · [Before (L17239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17239)

```diff
-               SP.currentUrl.removeSearchParam(GP), PP ? sP.j.setItem(GP, "1") : sP.j.removeItem(GP)
+               bt.currentUrl.removeSearchParam(Ut), tt ? At.h.setItem(Ut, "1") : At.h.removeItem(Ut)
```

#### 863. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17241-L17242` → after: `L17573-L17574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17573-L17574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17573-L17574) · [Before (L17241-L17242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17241-L17242)

```diff
-             const PP = (0, fP.e)();
-             return null !== PP ? (0, AP.m)(PP, "appCheck") : !!(0, fP.i)() || "1" === sP.j.getItem(GP) && void 0 !== window.ReactNativeWebView
+             const tt = (0, Rt.c)();
+             return null !== tt ? (0, Lt.j)(tt, "appCheck") : !!(0, Rt.d)() || "1" === At.h.getItem(Ut) && void 0 !== window.ReactNativeWebView
```

#### 864. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17244` → after: `L17576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17576) · [Before (L17244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17244)

```diff
-         }, , , , , , , , , (PP, JP, RP) => {
+         }, , , , , , , (tt, pt, ht) => {
```

#### 865. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17249-L17252` → after: `L17581-L17584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17581-L17584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17581-L17584) · [Before (L17249-L17252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17249-L17252)

```diff
-             h: () => jP,
-             l: () => yP,
-             n: () => zP,
-             q: () => vP
+             f: () => Tt,
+             j: () => rt,
+             k: () => ft,
+             o: () => Ot
```

#### 866. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17254` → after: `L17586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17586) · [Before (L17254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17254)

```diff
-           var AP = RP(878);
+           var Lt = ht(833);
```

#### 867. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17271` → after: `L17603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17603) · [Before (L17271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17271)

```diff
-             const JP = `${PP.vendor} ${PP.renderer}`;
+             const pt = `${tt.vendor} ${tt.renderer}`;
```

#### 868. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17276` → after: `L17608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17608) · [Before (L17276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17276)

```diff
-             return "vm" === PP || AP.m.includes(PP)
+             return "vm" === tt || Lt.f.includes(tt)
```

#### 869. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17286-L17287` → after: `L17618-L17619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17618-L17619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17618-L17619) · [Before (L17286-L17287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17286-L17287)

```diff
-             (null !== (RP = PP.antiAliasing) && void 0 !== RP ? RP : JP.antiAliasing) && JP.antiAliasing && (fP.antiAliasing = PP.antiAliasing);
-             const sP = null !== (AP = PP.pixelScale) && void 0 !== AP ? AP : JP.pixelScale;
+             (null !== (ht = tt.antiAliasing) && void 0 !== ht ? ht : pt.antiAliasing) && pt.antiAliasing && (Rt.antiAliasing = tt.antiAliasing);
+             const At = null !== (Lt = tt.pixelScale) && void 0 !== Lt ? Lt : pt.pixelScale;
```

#### 870. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17294-L17295` → after: `L17626-L17627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17626-L17627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17626-L17627) · [Before (L17294-L17295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17294-L17295)

```diff
-             void 0 !== JP.antiAliasing && PP.antiAliasing === vP.antiAliasing && (AP.antiAliasing = null !== (fP = JP.antiAliasing) && void 0 !== fP ? fP : RP.antiAliasing);
-             void 0 !== JP.pixelScale && PP.pixelScale === vP.pixelScale && (AP.pixelScale = null !== (sP = JP.pixelScale) && void 0 !== sP ? sP : RP.pixelScale);
+             void 0 !== pt.antiAliasing && tt.antiAliasing === Ot.antiAliasing && (Lt.antiAliasing = null !== (Rt = pt.antiAliasing) && void 0 !== Rt ? Rt : ht.antiAliasing);
+             void 0 !== pt.pixelScale && tt.pixelScale === Ot.pixelScale && (Lt.pixelScale = null !== (At = pt.pixelScale) && void 0 !== At ? At : ht.pixelScale);
```

#### 871. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17298` → after: `L17630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17630) · [Before (L17298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17298)

```diff
-         }, , (PP, JP, RP) => {
+         }, , , , , , , (tt, pt, ht) => {
```

#### 872. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17302` → after: `L17633-L17634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17633-L17634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17633-L17634) · [Before (L17302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17302)

```diff
-             H: () => fP,
+             E: () => bt,
+             I: () => rt,
```

#### 873. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17304-L17308` → after: `L17636-L17640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17636-L17640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17636-L17640) · [Before (L17304-L17308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17304-L17308)

```diff
-             N: () => yP,
-             O: () => zP,
-             e: () => jP,
-             i: () => gP,
-             m: () => xP,
+             c: () => Tt,
+             d: () => mt,
+             f: () => it,
+             j: () => Gt,
+             l: () => et,
```

#### 874. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17310-L17311` → after: `L17642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17642) · [Before (L17310-L17311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17310-L17311)

```diff
-             p: () => wP,
-             t: () => IP,
+             s: () => Lt,
```

#### 875. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17313` → after: `L17644-L17645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17644-L17645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17644-L17645) · [Before (L17313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17313)

```diff
-             x: () => GP
+             y: () => Ot,
+             z: () => Kt
```

#### 876. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17333` → after: `L17665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17665) · [Before (L17333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17333)

```diff
-         }, , , , (PP, JP, RP) => {
+         }, , , , , , , , , (tt, pt, ht) => {
```

#### 877. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17348-L17350` → after: `L17694-L17697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17694-L17697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17694-L17697) · [Before (L17348-L17350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17348-L17350)

```diff
-             q: () => wP,
-             u: () => yP,
-             x: () => SP
+             s: () => it,
+             t: () => It,
+             v: () => qt,
+             y: () => Tt
```

#### 878. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17352` → after: `L17699-L17700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17699-L17700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17699-L17700) · [Before (L17352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17352)

```diff
-           var AP = RP(886);
+           var Lt = ht(842),
+             Rt = ht(856);
```

#### 879. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17354` → after: `L17702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17702) · [Before (L17354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17354)

```diff
-             sP = ["mobile", "tablet", "desktop", "_unloaded"],
+             bt = [...Lt.h, "_unloaded"],
```

#### 880. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17358` → after: `L17706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17706) · [Before (L17358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17358)

```diff
-             wP = ["homePageDiscover", "homePageSearch", "homePageRecentlyPlayed", "gameInformationPageDirect", "friendJoin", "friendOnlineToast", "sameNetworkJoin", "partyJoin", "gameInvite", "customGamesBrowse", "customGamePlace", "studioLeaderboard", "customLobbyCard", "worldCr … [truncated]
+             kt = ["homePageDiscover", "homePageSearch", "homePageRecentlyPlayed", "gameInformationPageDirect", "friendJoin", "friendOnlineToast", "sameNetworkJoin", "partyJoin", "gameInvite", "partyPlayRequest", "customGamesBrowse", "customGamePlace", "studioLeaderboard", "custom … [truncated]
```

#### 881. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17372` → after: `L17720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17720) · [Before (L17372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17372)

```diff
-         }, , , , (PP, JP, RP) => {
+         }, , , , , , (tt, pt, ht) => {
```

#### 882. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17374` → after: `L17722-L17723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17722-L17723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17722-L17723) · [Before (L17374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17374)

```diff
-             Bb: () => DP,
+             A: () => Lp,
+             Ab: () => nt,
```

#### 883. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17376-L17379` → after: `L17725-L17728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17725-L17728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17725-L17728) · [Before (L17376-L17379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17376-L17379)

```diff
-             Db: () => yP,
-             Eb: () => LP,
-             G: () => JJ,
-             Ib: () => kP,
+             Cb: () => bt,
+             D: () => hp,
+             Gb: () => Xt,
+             H: () => pp,
```

#### 884. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17381-L17383` → after: `L17730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17730) · [Before (L17381-L17383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17381-L17383)

```diff
-             Mb: () => SP,
-             N: () => fJ,
-             Nb: () => mP,
+             L: () => vt,
```

#### 885. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17385-L17386` → after: `L17732-L17733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17732-L17733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17732-L17733) · [Before (L17385-L17386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17385-L17386)

```diff
-             R: () => EP,
-             S: () => VP,
+             Q: () => St,
+             U: () => rp,
```

#### 886. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17388` → after: `L17735-L17737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17735-L17737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17735-L17737) · [Before (L17388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17388)

```diff
-             Z: () => SJ,
+             X: () => kp,
+             Y: () => zt,
+             ab: () => fp,
```

#### 887. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17390-L17392` → after: `L17739-L17741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17739-L17741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17739-L17741) · [Before (L17390-L17392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17390-L17392)

```diff
-             c: () => oP,
-             e: () => AJ,
-             eb: () => tP,
+             cb: () => tp,
+             d: () => ut,
+             g: () => Rp,
```

#### 888. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17394-L17395` → after: `L17743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17743) · [Before (L17394-L17395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17394-L17395)

```diff
-             i: () => IJ,
-             j: () => gJ,
+             ib: () => it,
```

#### 889. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17397` → after: `L17745-L17746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17745-L17746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17745-L17746) · [Before (L17397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17397)

```diff
-             kb: () => jJ,
+             lb: () => Ot,
+             mb: () => Kt,
```

#### 890. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17399-L17407` → after: `L17748-L17755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17748-L17755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17748-L17755) · [Before (L17399-L17407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17399-L17407)

```diff
-             nb: () => uP,
-             ob: () => bP,
-             p: () => GJ,
-             r: () => lJ,
-             sb: () => xP,
-             v: () => sJ,
-             vb: () => vP,
-             y: () => RJ,
-             yb: () => pP
+             o: () => et,
+             qb: () => Yt,
+             s: () => Ut,
+             tb: () => rt,
+             u: () => Gp,
+             w: () => ep,
+             x: () => bp,
+             xb: () => qt
```

#### 891. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17409-L17411` → after: `L17757-L17759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17757-L17759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17757-L17759) · [Before (L17409-L17411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17409-L17411)

```diff
-           var AP = RP(756),
-             fP = RP(878),
-             sP = RP(892);
+           var Lt = ht(707),
+             Rt = ht(833),
+             At = ht(860);
```

#### 892. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17413` → after: `L17761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17761) · [Before (L17413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17413)

```diff
-               clientArm: "bw",
+               clientArm: "MG",
```

#### 893. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17424-L17425` → after: `L17772-L17773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17772-L17773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17772-L17773) · [Before (L17424-L17425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17424-L17425)

```diff
-             wP = ["shop.buy_pack", "shop.gift_pack", "shop.buy_premium_currency", "checkout.popups_blocked", "auth.login_provider", "auth.login_done", "auth.login_failed", "auth.sign_out", "purchase_protect.dismiss", "account_recovery.open", "restore.log_in", "home.create_game_ct … [truncated]
-             IP = ["cached", "a", "b", "a_b", "a_retry_a", "a_retry_b", "appCheck", "appCheck_b", ...["failed", "error", "timeout", "late", "refused"].map((PP => `appCheck_b_${PP}`))],
+             et = ["shop.buy_pack", "shop.gift_pack", "shop.buy_premium_currency", "checkout.popups_blocked", "auth.login_provider", "auth.login_done", "auth.login_failed", "auth.sign_out", "purchase_protect.dismiss", "account_recovery.open", "restore.log_in", "home.create_game_ct … [truncated]
+             kt = ["cached", "a", "b", "a_b", "a_retry_a", "a_retry_b", "appCheck", "appCheck_b", ...["failed", "error", "timeout", "late", "refused"].map((tt => `appCheck_b_${tt}`))],
```

#### 894. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17438` → after: `L17786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17786) · [Before (L17438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17438)

```diff
-             TP = [...jP.flatMap((PP => [`${vP}:${PP}:popup`, `${vP}:${PP}:click`, `${yP}:${PP}`, ...gP.map((JP => `${yP}:${PP}:${JP}`))])), ...zP.map((PP => `${pP}:${PP}`)), xP, ...zP.flatMap((PP => HP.flatMap((JP => ZP.map((RP => `${LP}:${PP}:${JP}:${RP}`)))))), ...nP.flatMap((P … [truncated]
+             Bt = [...Tt.flatMap((tt => [`${Ot}:${tt}:popup`, `${Ot}:${tt}:click`, `${rt}:${tt}`, ...mt.map((pt => `${rt}:${tt}:${pt}`))])), ...ft.map((tt => `${Kt}:${tt}`)), it, ...ft.flatMap((tt => ot.flatMap((pt => It.map((ht => `${qt}:${tt}:${pt}:${ht}`)))))), ...Qt.flatMap((t … [truncated]
```

#### 895. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17441` → after: `L17789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17789) · [Before (L17441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17441)

```diff
-             YP = hP.flatMap((PP => aP.map((JP => `${PP}:${JP}`)))),
+             Ct = Dt.flatMap((tt => Mt.map((pt => `${tt}:${pt}`)))),
```

#### 896. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17445` → after: `L17793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17793) · [Before (L17445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17445)

```diff
-             }, ((PP, JP) => `queued_${JP}`));
+             }, ((tt, pt) => `queued_${pt}`));
```

#### 897. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17448` → after: `L17796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17796) · [Before (L17448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17448)

```diff
-             return `queued_${Math.min(PP,iP)}`
+             return `queued_${Math.min(tt,jt)}`
```

#### 898. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17461-L17463` → after: `L17809-L17811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17809-L17811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17809-L17811) · [Before (L17461-L17463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17461-L17463)

```diff
-             NP = ["ok", "fetch", "timeout", "integrity", "compile", "call", ...oP.flatMap((PP => [`instantiate_${PP}`, `core_${PP}`]))],
-             cP = rP.flatMap((PP => XP.flatMap((JP => OP.map((RP => `${PP}:${JP}:${RP}`)))))),
-             FP = NP.flatMap((PP => OP.map((JP => `${PP}:${JP}`)))),
+             Pt = ["ok", "fetch", "timeout", "integrity", "compile", "call", ...ut.flatMap((tt => [`instantiate_${tt}`, `core_${tt}`]))],
+             gt = dt.flatMap((tt => Wt.flatMap((pt => st.map((ht => `${tt}:${pt}:${ht}`)))))),
+             Ft = Pt.flatMap((tt => st.map((pt => `${tt}:${pt}`)))),
```

#### 899. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17467` → after: `L17815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17815) · [Before (L17467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17467)

```diff
-             dP = ["blocked", "blocked_ipv6", "direct_reachable", "cf_unreachable", "cf_join", "cf_join_failed", ...eP.map((PP => `cf_join_failed:${PP}`)), "cf_join_refused", "cf_join_left", "alias_recovery_on", "alias_recovery_holdout", "cf_failed_since_route", "cf_retry_joined", … [truncated]
+             yt = ["blocked", "blocked_ipv6", "direct_reachable", "cf_unreachable", "cf_join", "cf_join_failed", ...Zt.map((tt => `cf_join_failed:${tt}`)), "cf_join_refused", "cf_join_left", "alias_recovery_on", "alias_recovery_holdout", "cf_failed_since_route", "cf_retry_joined", … [truncated]
```

#### 900. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17472` → after: `L17820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17820) · [Before (L17472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17472)

```diff
-             MP = KP.flatMap((PP => BP.flatMap((JP => QP.flatMap((RP => CP.map((AP => `${PP}:${JP}:${RP}:${AP}`)))))))),
+             Vt = Nt.flatMap((tt => wt.flatMap((pt => xt.flatMap((ht => Ht.map((Lt => `${tt}:${pt}:${ht}:${Lt}`)))))))),
```

#### 901. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17474` → after: `L17822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17822) · [Before (L17474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17474)

```diff
-             tP = (sP.f, sP.i, AP.R, fP.H, 20),
+             zt = (At.e, At.f, Lt.K, Rt.D, 20),
```

#### 902. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17486` → after: `L17834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17834) · [Before (L17486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17486)

```diff
-             GJ = new RegExp(`^[A-Za-z0-9_.:-]{0,${SJ}}$`),
+             Gp = new RegExp(`^[A-Za-z0-9_.:-]{0,${Up}}$`),
```

#### 903. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17494` → after: `L17842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17842) · [Before (L17494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17494)

```diff
-         }, , , , , , (PP, JP, RP) => {
+         }, , , , (tt, pt, ht) => {
```

#### 904. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17496` → after: `L17844-L17845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17844-L17845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17844-L17845) · [Before (L17496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17496)

```diff
-             c: () => GP,
+             d: () => Ut,
+             e: () => Lt,
```

#### 905. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17498-L17500` → after: `L17847-L17849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17847-L17849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17847-L17849) · [Before (L17498-L17500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17498-L17500)

```diff
-             i: () => fP,
-             m: () => SP,
-             n: () => wP,
+             g: () => bt,
+             k: () => et,
+             o: () => Gt,
```

#### 906. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17502-L17503` → after: `L17851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17851) · [Before (L17502-L17503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17502-L17503)

```diff
-             t: () => IP,
-             u: () => sP
+             t: () => At
```

#### 907. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17509-L17523` → after: `L17857-L17871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17857-L17871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17857-L17871) · [Before (L17509-L17523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17509-L17523)

```diff
-               operatingSystem: "Lw",
-               platformType: "yw",
-               gpuVendor: "zw",
-               gpuFamily: "Tw",
-               softwareRenderer: "kw",
-               iosDeviceClass: "Cw",
-               deviceMemory: "Kw",
-               screenResolutionBand: "Uw",
-               refreshHzBand: "Qw",
-               renderBackend: "pw",
-               webgpuFallbackReason: "Xw",
-               antiAliasing: "Mw",
-               shaderPackActive: "Ow",
-               shaderPackShadows: "ew",
-               gpuClass: "Dw"
+               operatingSystem: "cU",
+               platformType: "wU",
+               gpuVendor: "xU",
+               gpuFamily: "JU",
+               softwareRenderer: "OG",
+               iosDeviceClass: "IG",
+               deviceMemory: "iG",
+               screenResolutionBand: "YG",
+               refreshHzBand: "oG",
+               renderBackend: "HU",
+               webgpuFallbackReason: "eG",
+               antiAliasing: "QG",
+               shaderPackActive: "UG",
+               shaderPackShadows: "fG",
+               gpuClass: "SU"
```

#### 908. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17529` → after: `L17877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17877) · [Before (L17529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17529)

```diff
-         }, , , , , , (PP, JP, RP) => {
+         }, , , , (tt, pt, ht) => {
```

#### 909. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17531-L17533` → after: `L17879-L17881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17879-L17881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17879-L17881) · [Before (L17531-L17533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17531-L17533)

```diff
-             b: () => GP,
-             d: () => SP,
-             f: () => wP,
+             c: () => Ut,
+             e: () => bt,
+             h: () => et,
```

#### 910. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17535-L17536` → after: `L17883-L17884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17883-L17884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17883-L17884) · [Before (L17535-L17536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17535-L17536)

```diff
-             m: () => sP,
-             o: () => lP
+             n: () => At,
+             q: () => Gt
```

#### 911. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17538-L17539` → after: `L17886-L17887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17886-L17887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17886-L17887) · [Before (L17538-L17539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17538-L17539)

```diff
-           var AP = RP(411),
-             fP = RP(419);
+           var Lt = ht(388),
+             Rt = ht(398);
```

#### 912. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17551-L17552` → after: `L17899-L17900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17899-L17900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17899-L17900) · [Before (L17551-L17552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17551-L17552)

```diff
-               Zx: .5,
-               nx: 1.8,
+               Bi: .5,
+               Di: 1.8,
```

#### 913. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17562` → after: `L17910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17910) · [Before (L17562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17562)

```diff
-               hg: 32,
+               Bm: 32,
```

#### 914. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17569` → after: `L17917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17917) · [Before (L17569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17569)

```diff
-               Dx: !0,
+               Mi: !0,
```

#### 915. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17573` → after: `L17921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17921) · [Before (L17573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17573)

```diff
-               Tx: 6,
+               Ci: 6,
```

#### 916. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17608` → after: `L17956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17956) · [Before (L17608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17608)

```diff
-               Mj: 3,
+               ST: 3,
```

#### 917. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17610-L17611` → after: `L17958-L17959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17958-L17959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17958-L17959) · [Before (L17610-L17611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17610-L17611)

```diff
-               discordProductionId: fP.j,
-               discordPreprodId: fP.h,
+               discordProductionId: Rt.k,
+               discordPreprodId: Rt.g,
```

#### 918. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L17613-L17614` → after: `L17961-L17962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17961-L17962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L17961-L17962) · [Before (L17613-L17614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L17613-L17614)

```diff
-               turnstileDisabled: !1 === AP.b.greenlightChecksEnabled,
-               recaptchaDisabled: !1 === AP.b.greenlightChecksEnabled,
+               turnstileDisabled: !1 === Lt.d.greenlightChecksEnabled,
+               recaptchaDisabled: !1 === Lt.d.greenlightChecksEnabled,
```

#### 919. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18016` → after: `L18364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L18364) · [Before (L18016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18016)

```diff
-             if (gP.has(PP)) throw new Error(`Duplicate leave code: ${PP}`);
+             if (mt.has(tt)) throw new Error(`Duplicate leave code: ${tt}`);
```

#### 920. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18019` → after: `L18367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L18367) · [Before (L18019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18019)

```diff
-         }, , (PP, JP, RP) => {
+         }, , , , , , (tt, pt, ht) => {
```

#### 921. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18027` → after: `L18375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L18375) · [Before (L18027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18027)

```diff
-           var AP = RP(902),
+           var Lt = ht(874),
```

#### 922. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18029` → after: `L18377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L18377) · [Before (L18029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18029)

```diff
-             sP = RP(908),
+             At = ht(880),
```

#### 923. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18031` → after: `L18379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L18379) · [Before (L18031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18031)

```diff
-             GP = RP(916),
+             Ut = ht(884),
```

#### 924. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18033` → after: `L18381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L18381) · [Before (L18033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18033)

```diff
-             wP = RP(924);
+             et = ht(886);
```

#### 925. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18137` → after: `L18485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L18485) · [Before (L18137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18137)

```diff
-             return void 0 === RP && (RP = jP(JP), null === RP && console.error(`LocationDetection: "${JP}" (listed for ${PP}) is not a timezone this browser recognises`), yP.set(JP, RP)), RP
+             return void 0 === ht && (ht = Tt(pt), null === ht && console.error(`LocationDetection: "${pt}" (listed for ${tt}) is not a timezone this browser recognises`), rt.set(pt, ht)), ht
```

#### 926. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18142` → after: `L18490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L18490) · [Before (L18142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18142)

```diff
-             return (null !== (RP = vP[PP]) && void 0 !== RP ? RP : []).some((RP => zP(PP, RP) === JP))
+             return (null !== (ht = Ot[tt]) && void 0 !== ht ? ht : []).some((ht => ft(tt, ht) === pt))
```

#### 927. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18152` → after: `L18500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L18500) · [Before (L18152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18152)

```diff
-               return (null !== (JP = vP[PP]) && void 0 !== JP ? JP : []).map((JP => ({
+               return (null !== (pt = Ot[tt]) && void 0 !== pt ? pt : []).map((pt => ({
```

#### 928. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18161` → after: `L18509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L18509) · [Before (L18161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18161)

```diff
-               RP < JP.length && (0, wP.d)(AP)
+               ht < pt.length && (0, et.e)(Lt)
```

#### 929. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18163` → after: `L18511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L18511) · [Before (L18163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18163)

```diff
-             (0, wP.d)(AP)
+             (0, et.e)(Lt)
```

#### 930. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18176` → after: `L18524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L18524) · [Before (L18176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18176)

```diff
-         }, , function(PP) {
+         }, , , , function(tt) {
```

#### 931. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18206` → after: `L18554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L18554) · [Before (L18206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18206)

```diff
-                 return !AP || AP.length >= JP ? PP : "" + Array(JP + 1 - AP.length).join(RP) + PP
+                 return !Lt || Lt.length >= pt ? tt : "" + Array(pt + 1 - Lt.length).join(ht) + tt
```

#### 932. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18223` → after: `L18571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L18571) · [Before (L18223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18223)

```diff
-                   return +(-(AP + (RP - fP) / (sP ? fP - SP : SP - fP)) || 0)
+                   return +(-(Lt + (ht - Rt) / (At ? Rt - bt : bt - Rt)) || 0)
```

#### 933. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18269` → after: `L18617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L18617) · [Before (L18269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18269)

```diff
-                 var RP = "object" == typeof JP ? JP : {};
+                 var ht = "object" == typeof pt ? pt : {};
```

#### 934. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18329` → after: `L18677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L18677) · [Before (L18329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18329)

```diff
-                       return AP ? fP : fP.endOf(GP)
+                       return Lt ? Rt : Rt.endOf(Ut)
```

#### 935. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18339` → after: `L18687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L18687) · [Before (L18339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18339)

```diff
-                     case gP:
+                     case mt:
```

#### 936. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18341` → after: `L18689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L18689) · [Before (L18341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18341)

```diff
-                     case wP:
+                     case et:
```

#### 937. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18343` → after: `L18691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L18691) · [Before (L18343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18343)

```diff
-                     case lP:
+                     case Gt:
```

#### 938. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18346-L18348` → after: `L18694-L18696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18694-L18696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L18694-L18696) · [Before (L18346-L18348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18346-L18348)

```diff
-                       return vP(AP ? xP - ZP : xP + (6 - ZP), pP);
-                     case GP:
-                     case jP:
+                       return Ot(Lt ? it - It : it + (6 - It), Kt);
+                     case Ut:
+                     case Tt:
```

#### 939. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18350` → after: `L18698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L18698) · [Before (L18350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18350)

```diff
-                     case SP:
+                     case bt:
```

#### 940. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18352` → after: `L18700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L18700) · [Before (L18352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18352)

```diff
-                     case sP:
+                     case At:
```

#### 941. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18354` → after: `L18702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L18702) · [Before (L18354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18354)

```diff
-                     case fP:
+                     case Rt:
```

#### 942. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18481` → after: `L18829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L18829) · [Before (L18481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18481)

```diff
-                     case gP:
+                     case mt:
```

#### 943. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18484` → after: `L18832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L18832) · [Before (L18484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18484)

```diff
-                     case wP:
+                     case et:
```

#### 944. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18487` → after: `L18835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L18835) · [Before (L18487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18487)

```diff
-                     case IP:
+                     case kt:
```

#### 945. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18490` → after: `L18838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L18838) · [Before (L18490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18490)

```diff
-                     case lP:
+                     case Gt:
```

#### 946. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18493` → after: `L18841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L18841) · [Before (L18493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18493)

```diff
-                     case GP:
+                     case Ut:
```

#### 947. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18496` → after: `L18844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L18844) · [Before (L18496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18496)

```diff
-                     case SP:
+                     case bt:
```

#### 948. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18499` → after: `L18847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L18847) · [Before (L18499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18499)

```diff
-                     case sP:
+                     case At:
```

#### 949. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18502` → after: `L18850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L18850) · [Before (L18502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18502)

```diff
-                     case fP:
+                     case Rt:
```

#### 950. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18508` → after: `L18856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L18856) · [Before (L18508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18508)

```diff
-                   return vP ? yP : aP.a(yP)
+                   return Ot ? rt : Mt.a(rt)
```

#### 951. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18597` → after: `L18945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L18945) · [Before (L18597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18597)

```diff
-                     return 0 === SP ? 0 : "+" === sP ? SP : -SP
+                     return 0 === bt ? 0 : "+" === At ? bt : -bt
```

#### 952. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18599` → after: `L18947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L18947) · [Before (L18599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18599)

```diff
-                 var SP = Math.abs(AP) <= 16 ? 60 * AP : AP,
+                 var bt = Math.abs(Lt) <= 16 ? 60 * Lt : Lt,
```

#### 953. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18635` → after: `L18983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L18983) · [Before (L18635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18635)

```diff
-         }, , , , , , , , function(PP) {
+         }, , , , function(tt) {
```

#### 954. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18741` → after: `L19089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19089) · [Before (L18741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18741)

```diff
-         }, , , , , , , , (PP, JP, RP) => {
+         }, , (tt, pt, ht) => {
```

#### 955. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18743` → after: `L19091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19091) · [Before (L18743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18743)

```diff
-             d: () => fP
+             e: () => Rt
```

#### 956. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18754` → after: `L19102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19102) · [Before (L18754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18754)

```diff
-                 sP = null !== (JP = fP.nativeRequestIdleCallback) && void 0 !== JP ? JP : fP.requestIdleCallback,
+                 At = null !== (pt = Rt.nativeRequestIdleCallback) && void 0 !== pt ? pt : Rt.requestIdleCallback,
```

#### 957. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18771` → after: `L19119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19119) · [Before (L18771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18771)

```diff
-         }, , , (PP, JP, RP) => {
+         }, , , , (tt, pt, ht) => {
```

#### 958. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18773-L18775` → after: `L19121-L19123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19121-L19123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19121-L19123) · [Before (L18773-L18775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18773-L18775)

```diff
-             d: () => IP,
-             g: () => jP,
-             i: () => wP
+             e: () => kt,
+             i: () => Tt,
+             k: () => et
```

#### 959. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18777-L18781` → after: `L19125-L19129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19125-L19129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19125-L19129) · [Before (L18777-L18781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18777-L18781)

```diff
-           var AP = RP(934),
-             fP = RP(940),
-             sP = RP(115),
-             SP = RP(943),
-             GP = RP(825);
+           var Lt = ht(893),
+             Rt = ht(900),
+             At = ht(97),
+             bt = ht(908),
+             Ut = ht(776);
```

#### 960. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18786` → after: `L19134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19134) · [Before (L18786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18786)

```diff
-             if ((0, SP.e)()) return !1;
+             if ((0, bt.i)()) return !1;
```

#### 961. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18789-L18790` → after: `L19137-L19138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19137-L19138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19137-L19138) · [Before (L18789-L18790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18789-L18790)

```diff
-             const wP = null !== (PP = null !== (JP = null === (RP = (0, GP.o)()) || void 0 === RP ? void 0 : RP.renderer) && void 0 !== JP ? JP : null === (fP = (0, GP.B)()) || void 0 === fP ? void 0 : fP.renderer) && void 0 !== PP ? PP : "";
-             return vP((0, AP.k)(wP).family)
+             const et = null !== (tt = null !== (pt = null === (ht = (0, Ut.n)()) || void 0 === ht ? void 0 : ht.renderer) && void 0 !== pt ? pt : null === (Rt = (0, Ut.A)()) || void 0 === Rt ? void 0 : Rt.renderer) && void 0 !== tt ? tt : "";
+             return Ot((0, Lt.j)(et).family)
```

#### 962. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18794` → after: `L19142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19142) · [Before (L18794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18794)

```diff
-             return !(0, SP.e)() && gP(PP)
+             return !(0, bt.i)() && mt(tt)
```

#### 963. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18800` → after: `L19148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19148) · [Before (L18800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18800)

```diff
-             const JP = (0, fP.f)(PP.vendor, PP.architecture);
+             const pt = (0, Rt.g)(tt.vendor, tt.architecture);
```

#### 964. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18811` → after: `L19159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19159) · [Before (L18811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18811)

```diff
-         }, , , , , , , (PP, JP, RP) => {
+         }, , , (tt, pt, ht) => {
```

#### 965. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18813-L18814` → after: `L19161-L19163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19161-L19163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19161-L19163) · [Before (L18813-L18814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18813-L18814)

```diff
-             e: () => LP,
-             g: () => lP,
+             d: () => qt,
+             h: () => Gt,
+             i: () => rt,
```

#### 966. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18816-L18818` → after: `L19165-L19166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19165-L19166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19165-L19166) · [Before (L18816-L18818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18816-L18818)

```diff
-             k: () => gP,
-             m: () => IP,
-             q: () => zP
+             n: () => kt,
+             p: () => ft
```

#### 967. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18820-L18821` → after: `L19168-L19169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19168-L19169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19168-L19169) · [Before (L18820-L18821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18820-L18821)

```diff
-           var AP = RP(115),
-             fP = RP(825);
+           var Lt = ht(97),
+             Rt = ht(776);
```

#### 968. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18826` → after: `L19174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19174) · [Before (L18826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18826)

```diff
-                 return "intel" === JP ? `windows_intel_${RP()}` : "nvidia" === JP || "amd" === JP ? `windows_${JP}` : "other";
+                 return "intel" === pt ? `windows_intel_${ht()}` : "nvidia" === pt || "amd" === pt ? `windows_${pt}` : "other";
```

#### 969. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18832` → after: `L19180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19180) · [Before (L18832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18832)

```diff
-                 return "qualcomm" === JP || "arm" === JP ? `android_${JP}` : "android_other";
+                 return "qualcomm" === pt || "arm" === pt ? `android_${pt}` : "android_other";
```

#### 970. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18932` → after: `L19280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19280) · [Before (L18932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18932)

```diff
-               const JP = (0, fP.B)();
+               const pt = (0, Rt.A)();
```

#### 971. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18934` → after: `L19282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19282) · [Before (L18934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18934)

```diff
-             }(), null !== (PP = vP) && void 0 !== PP ? PP : "other"
+             }(), null !== (tt = Ot) && void 0 !== tt ? tt : "other"
```

#### 972. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18940` → after: `L19288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19288) · [Before (L18940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18940)

```diff
-               RP = (0, fP.w)();
+               ht = (0, Rt.u)();
```

#### 973. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18961` → after: `L19309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19309) · [Before (L18961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18961)

```diff
-         }, , , , , , (PP, JP, RP) => {
+         }, , , , , , , (tt, pt, ht) => {
```

#### 974. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18965-L18967` → after: `L19313-L19314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19313-L19314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19313-L19314) · [Before (L18965-L18967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18965-L18967)

```diff
-             f: () => HP,
-             h: () => LP,
-             i: () => OP,
+             g: () => ot,
+             j: () => qt,
```

#### 975. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18969` → after: `L19316-L19317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19316-L19317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19316-L19317) · [Before (L18969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18969)

```diff
-             m: () => hP,
+             l: () => It,
+             o: () => Dt,
```

#### 976. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18971` → after: `L19319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19319) · [Before (L18971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18971)

```diff
-             s: () => DP
+             t: () => Yt
```

#### 977. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L18973-L18978` → after: `L19321-L19326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19321-L19326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19321-L19326) · [Before (L18973-L18978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L18973-L18978)

```diff
-           var AP = RP(878),
-             fP = RP(115),
-             sP = RP(825),
-             SP = RP(876),
-             GP = RP(36),
-             lP = RP(934);
+           var Lt = ht(833),
+             Rt = ht(97),
+             At = ht(776),
+             bt = ht(826),
+             Ut = ht(39),
+             Gt = ht(893);
```

#### 978. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19094` → after: `L19442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19442) · [Before (L19094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19094)

```diff
-             if (/\b(mali|immortalis)\b/.test(sP)) return null !== (GP = xP(wP, sP)) && void 0 !== GP ? GP : "other_arm";
+             if (/\b(mali|immortalis)\b/.test(At)) return null !== (Ut = it(et, At)) && void 0 !== Ut ? Ut : "other_arm";
```

#### 979. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19097` → after: `L19445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19445) · [Before (L19097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19097)

```diff
-             if (pP) return null !== (LP = IP[pP[1]]) && void 0 !== LP ? LP : "other_qualcomm";
+             if (Kt) return null !== (qt = kt[Kt[1]]) && void 0 !== qt ? qt : "other_qualcomm";
```

#### 980. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19101-L19102` → after: `L19449-L19450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19449-L19450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19449-L19450) · [Before (L19101-L19102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19101-L19102)

```diff
-             const HP = null !== (RP = xP(yP, sP)) && void 0 !== RP ? RP : (0, fP.normaliseGpuVendor)(PP),
-               ZP = lP.g.test(sP) ? void 0 : function(PP, JP) {
+             const ot = null !== (ht = it(rt, At)) && void 0 !== ht ? ht : (0, Rt.normaliseGpuVendor)(tt),
+               It = Gt.h.test(At) ? void 0 : function(tt, pt) {
```

#### 981. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19105` → after: `L19453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19453) · [Before (L19105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19105)

```diff
-                     return (0, lP.k)(JP).family;
+                     return (0, Gt.j)(pt).family;
```

#### 982. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19108` → after: `L19456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19456) · [Before (L19108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19108)

```diff
-                     const PP = (0, lP.m)(JP);
+                     const tt = (0, Gt.n)(pt);
```

#### 983. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19122` → after: `L19470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19470) · [Before (L19122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19122)

```diff
-             return null !== (AP = null !== ZP && void 0 !== ZP ? ZP : zP[HP]) && void 0 !== AP ? AP : "other"
+             return null !== (Lt = null !== It && void 0 !== It ? It : ft[ot]) && void 0 !== Lt ? Lt : "other"
```

#### 984. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19129` → after: `L19477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19477) · [Before (L19129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19129)

```diff
-             return null !== (RP = null !== (AP = null === (sP = pP[SP]) || void 0 === sP ? void 0 : sP[GP]) && void 0 !== AP ? AP : zP[SP]) && void 0 !== RP ? RP : "other"
+             return null !== (ht = null !== (Lt = null === (At = Kt[bt]) || void 0 === At ? void 0 : At[Ut]) && void 0 !== Lt ? Lt : ft[bt]) && void 0 !== ht ? ht : "other"
```

#### 985. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19140` → after: `L19488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19488) · [Before (L19140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19140)

```diff
-             GP.h.getItem(nP) !== RP && GP.h.setItem(nP, RP)
+             Ut.g.getItem(Qt) !== ht && Ut.g.setItem(Qt, ht)
```

#### 986. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19145-L19146` → after: `L19493-L19494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19493-L19494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19493-L19494) · [Before (L19145-L19146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19145-L19146)

```diff
-             const JP = GP.h.getItem(nP);
-             return null !== (PP = AP.t.find((PP => PP === JP && "_unloaded" !== PP))) && void 0 !== PP ? PP : null
+             const pt = Ut.g.getItem(Qt);
+             return null !== (tt = Lt.o.find((tt => tt === pt && "_unloaded" !== tt))) && void 0 !== tt ? tt : null
```

#### 987. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19150` → after: `L19498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19498) · [Before (L19150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19150)

```diff
-             const PP = (0, sP.o)();
+             const tt = (0, At.n)();
```

#### 988. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19161` → after: `L19509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19509) · [Before (L19161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19161)

```diff
-             return null !== (PP = aP) && void 0 !== PP ? PP : WP()
+             return null !== (tt = Mt) && void 0 !== tt ? tt : lt()
```

#### 989. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19167` → after: `L19515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19515) · [Before (L19167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19167)

```diff
-             return null !== (PP = mP()) && void 0 !== PP ? PP : null === JP ? null : HP(JP.vendor, JP.architecture)
+             return null !== (tt = Xt()) && void 0 !== tt ? tt : null === pt ? null : ot(pt.vendor, pt.architecture)
```

#### 990. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19171` → after: `L19519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19519) · [Before (L19171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19171)

```diff
-             const PP = (0, sP.o)();
+             const tt = (0, At.n)();
```

#### 991. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19175` → after: `L19523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19523) · [Before (L19175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19175)

```diff
-             if ("" === JP.architecture || (0, sP.g)()) {
+             if ("" === pt.architecture || (0, At.i)()) {
```

#### 992. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19177` → after: `L19525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19525) · [Before (L19177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19177)

```diff
-               return null !== PP && ZP(JP.vendor, PP) ? PP : null
+               return null !== tt && It(pt.vendor, tt) ? tt : null
```

#### 993. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19185` → after: `L19533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19533) · [Before (L19185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19185)

```diff
-                 RP = lP.g.test(JP),
+                 ht = Gt.h.test(pt),
```

#### 994. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19191-L19196` → after: `L19539-L19544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19539-L19544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19539-L19544) · [Before (L19191-L19196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19191-L19196)

```diff
-                     SP = null !== (JP = sP[1]) && void 0 !== JP ? JP : sP[0];
-                   return null !== (RP = null === (AP = /^vulkan [\d.]+ \((.*)\)$/i.exec(SP)) || void 0 === AP ? void 0 : AP[1]) && void 0 !== RP ? RP : SP.replace(/^angle metal renderer:\s*/i, "")
-                 }(JP.replace(lP.g, "")).replace(/\s+(direct3d\d*|d3d\d+|opengl|vulkan|metal)\b.*$/i, ""),
-                 fP = (0, lP.m)(AP),
-                 sP = `${void 0===fP?"":`:${fP}`}${RP?":similar":""}`;
-               return `${AP.replace(/\(0x[0-9a-f]+\)/gi,"").replace(/\((r|tm)\)|[\xae\u2122]/gi,"").toLowerCase().replace(/[^a-z0-9.-]+/g,"_").replace(/^_+|_+$/g,"").slice(0,64-sP.length)}${sP}`
+                     bt = null !== (pt = At[1]) && void 0 !== pt ? pt : At[0];
+                   return null !== (ht = null === (Lt = /^vulkan [\d.]+ \((.*)\)$/i.exec(bt)) || void 0 === Lt ? void 0 : Lt[1]) && void 0 !== ht ? ht : bt.replace(/^angle metal renderer:\s*/i, "")
+                 }(pt.replace(Gt.h, "")).replace(/\s+(direct3d\d*|d3d\d+|opengl|vulkan|metal)\b.*$/i, ""),
+                 Rt = (0, Gt.n)(Lt),
+                 At = `${void 0===Rt?"":`:${Rt}`}${ht?":similar":""}`;
+               return `${Lt.replace(/\(0x[0-9a-f]+\)/gi,"").replace(/\((r|tm)\)|[\xae\u2122]/gi,"").toLowerCase().replace(/[^a-z0-9.-]+/g,"_").replace(/^_+|_+$/g,"").slice(0,64-At.length)}${At}`
```

#### 995. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19200` → after: `L19548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19548) · [Before (L19200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19200)

```diff
-               return `webgpu:${PP(JP.vendor)}:${PP(JP.architecture)}`.slice(0, 64)
+               return `webgpu:${tt(pt.vendor)}:${tt(pt.architecture)}`.slice(0, 64)
```

#### 996. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19204` → after: `L19552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19552) · [Before (L19204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19204)

```diff
-         }, , , (PP, JP, RP) => {
+         }, , , , , , , , (tt, pt, ht) => {
```

#### 997. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19211-L19216` → after: `L19559-L19564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19559-L19564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19559-L19564) · [Before (L19211-L19216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19211-L19216)

```diff
-           var AP = RP(984),
-             fP = RP(997),
-             sP = RP(948),
-             SP = RP(115),
-             GP = RP(970),
-             lP = RP(990);
+           var Lt = ht(945),
+             Rt = ht(957),
+             At = ht(914),
+             bt = ht(97),
+             Ut = ht(932),
+             Gt = ht(951);
```

#### 998. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19218` → after: `L19566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19566) · [Before (L19218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19218)

```diff
-             IP = new Set(Object.values(AP.d).flatMap((PP => PP.filter((PP => {
+             kt = new Set(Object.values(Lt.e).flatMap((tt => tt.filter((tt => {
```

#### 999. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19220` → after: `L19568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19568) · [Before (L19220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19220)

```diff
-               return AP.h.includes(JP)
+               return Lt.j.includes(pt)
```

#### 1000. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19225` → after: `L19573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19573) · [Before (L19225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19225)

```diff
-             gP = new lP.e(fP.i, "iosLowMemMsaaFlagOnAt"),
+             mt = new Gt.b(Rt.i, "iosLowMemMsaaFlagOnAt"),
```

#### 1001. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19234` → after: `L19582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19582) · [Before (L19234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19234)

```diff
-             } = (0, GP.g)();
+             } = (0, Ut.j)();
```

#### 1002. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19236` → after: `L19584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19584) · [Before (L19236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19236)

```diff
-               return IP.has((0, AP.l)(PP, JP, RP))
+               return kt.has((0, Lt.n)(tt, pt, ht))
```

#### 1003. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19251` → after: `L19599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19599) · [Before (L19251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19251)

```diff
-             return void 0 === zP && (zP = vP() && "msaa_off" === sP.e.ios_lowmem_msaa_v1), zP
+             return void 0 === ft && (ft = Ot() && "msaa_off" === At.c.ios_lowmem_msaa_v1), ft
```

#### 1004. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19256` → after: `L19604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19604) · [Before (L19256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19256)

```diff
-             return !!jP && (null !== (PP = pP()) && void 0 !== PP ? PP : LP() && gP.on())
+             return !!Tt && (null !== (tt = Kt()) && void 0 !== tt ? tt : qt() && mt.on())
```

#### 1005. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19262` → after: `L19610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19610) · [Before (L19262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19262)

```diff
-         }, , , , , (PP, JP, RP) => {
+         }, , , , , , (tt, pt, ht) => {
```

#### 1006. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19266-L19268` → after: `L19615-L19616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19615-L19616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19615-L19616) · [Before (L19266-L19268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19266-L19268)

```diff
-             m: () => jP,
-             q: () => lP,
-             t: () => gP
+             l: () => Gt,
+             p: () => mt
```

#### 1007. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19270-L19272` → after: `L19618-L19620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19618-L19620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19618-L19620) · [Before (L19270-L19272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19270-L19272)

```diff
-           var AP = RP(957),
-             fP = RP(36),
-             sP = RP(963);
+           var Lt = ht(919),
+             Rt = ht(39),
+             At = ht(925);
```

#### 1008. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19276-L19277` → after: `L19624-L19625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19624-L19625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19624-L19625) · [Before (L19276-L19277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19276-L19277)

```diff
-               const RP = sP.fb[PP].bucketWeights;
-               return (0, AP.e)(RP, JP, PP)
+               const ht = At.db[tt].bucketWeights;
+               return (0, Lt.d)(ht, pt, tt)
```

#### 1009. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19279` → after: `L19627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19627) · [Before (L19279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19279)

```diff
-               const JP = `ab_p_${PP}`;
+               const pt = `ab_p_${tt}`;
```

#### 1010. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19282` → after: `L19630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19630) · [Before (L19282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19282)

```diff
-                 RP = parseFloat(fP.h.getItem(JP))
+                 ht = parseFloat(Rt.g.getItem(pt))
```

#### 1011. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19284` → after: `L19632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19632) · [Before (L19284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19284)

```diff
-                 console.error(`Failed to parse user percentile for "${PP}", defaulting to a random percentile:`, AP)
+                 console.error(`Failed to parse user percentile for "${tt}", defaulting to a random percentile:`, Lt)
```

#### 1012. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19286` → after: `L19634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19634) · [Before (L19286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19286)

```diff
-               return (isNaN(RP) || RP < 0 || RP >= 1) && (RP = Math.random()), fP.h.setItem(JP, RP), RP
+               return (isNaN(ht) || ht < 0 || ht >= 1) && (ht = Math.random()), Rt.g.setItem(pt, ht), ht
```

#### 1013. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19291` → after: `L19639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19639) · [Before (L19291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19291)

```diff
-             for (const JP in sP.fb) PP[JP] = SP(JP);
+             for (const pt in At.db) tt[pt] = bt(pt);
```

#### 1014. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19296` → after: `L19644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19644) · [Before (L19296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19296)

```diff
-             const JP = sP.fb[PP].bucketWeights;
+             const pt = At.db[tt].bucketWeights;
```

#### 1015. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19305` → after: `L19653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19653) · [Before (L19305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19305)

```diff
-             return `ab_exposed_${PP}`
+             return `ab_exposed_${tt}`
```

#### 1016. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19309` → after: `L19657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19657) · [Before (L19309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19309)

```diff
-             wP.has(PP) || (wP.add(PP), fP.h.setItem(IP(PP), !0))
+             et.has(tt) || (et.add(tt), Rt.g.setItem(kt(tt), !0))
```

#### 1017. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19313` → after: `L19661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19661) · [Before (L19313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19313)

```diff
-             return wP.has(PP) || !0 === fP.h.getItem(IP(PP))
+             return et.has(tt) || !0 === Rt.g.getItem(kt(tt))
```

#### 1018. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19320` → after: `L19668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19668) · [Before (L19320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19320)

```diff
-         }, , , , , , , , , (PP, JP, RP) => {
+         }, , , , , (tt, pt, ht) => {
```

#### 1019. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19327` → after: `L19675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19675) · [Before (L19327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19327)

```diff
-             throw new Error(`Failed to determine A/B testing bucket: test key=${RP} user percentile=${JP} bucket weights=${JSON.stringify(PP)}`)
+             throw new Error(`Failed to determine A/B testing bucket: test key=${ht} user percentile=${pt} bucket weights=${JSON.stringify(tt)}`)
```

#### 1020. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19330` → after: `L19678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19678) · [Before (L19330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19330)

```diff
-             e: () => AP
+             d: () => Lt
```

#### 1021. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19337-L19338` → after: `L19685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19685) · [Before (L19337-L19338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19337-L19338)

```diff
-             A: () => xP,
-             C: () => gP,
+             B: () => qt,
```

#### 1022. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19342-L19344` → after: `L19688-L19690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19688-L19690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19688-L19690) · [Before (L19342-L19344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19342-L19344)

```diff
-             I: () => zP,
-             L: () => GP,
-             P: () => SP,
+             J: () => bt,
+             N: () => Qt,
+             O: () => It,
```

#### 1023. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19350-L19351` → after: `L19695-L19697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19695-L19697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19695-L19697) · [Before (L19350-L19351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19350-L19351)

```diff
-             _: () => aP,
-             cb: () => fP,
+             b: () => At,
+             bb: () => Rt,
+             db: () => Ct,
```

#### 1024. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19353` → after: `L19699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19699) · [Before (L19353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19353)

```diff
-             fb: () => YP,
+             g: () => Bt,
```

#### 1025. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19356-L19358` → after: `L19702-L19705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19702-L19705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19702-L19705) · [Before (L19356-L19358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19356-L19358)

```diff
-             l: () => TP,
-             o: () => DP,
-             s: () => hP,
+             j: () => Dt,
+             n: () => rt,
+             q: () => Tt,
+             r: () => it,
```

#### 1026. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19360` → after: `L19707-L19708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19707-L19708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19707-L19708) · [Before (L19360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19360)

```diff
-             y: () => jP
+             v: () => Ot,
+             x: () => Kt
```

#### 1027. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19488` → after: `L19836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19836) · [Before (L19488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19488)

```diff
-                 ccuAnalyticsOtherLabels: ["game_name_with_variation", "xw"],
+                 ccuAnalyticsOtherLabels: ["game_name_with_variation", "VU"],
```

#### 1028. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19559` → after: `L19907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19907) · [Before (L19559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19559)

```diff
-                 ccuAnalyticsOtherLabels: ["Dw", "pw"]
+                 ccuAnalyticsOtherLabels: ["SU", "HU"]
```

#### 1029. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19579` → after: `L19927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19927) · [Before (L19579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19579)

```diff
-                 ccuAnalyticsOtherLabels: ["Dw", "pw"]
+                 ccuAnalyticsOtherLabels: ["SU", "HU"]
```

#### 1030. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19599` → after: `L19947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19947) · [Before (L19599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19599)

```diff
-                 ccuAnalyticsOtherLabels: ["Dw", "pw"],
+                 ccuAnalyticsOtherLabels: ["SU", "HU"],
```

#### 1031. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19620` → after: `L19968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19968) · [Before (L19620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19620)

```diff
-                 ccuAnalyticsOtherLabels: ["Dw", "pw"],
+                 ccuAnalyticsOtherLabels: ["SU", "HU"],
```

#### 1032. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19641` → after: `L19989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L19989) · [Before (L19641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19641)

```diff
-                 ccuAnalyticsOtherLabels: ["Dw", "pw"],
+                 ccuAnalyticsOtherLabels: ["SU", "HU"],
```

#### 1033. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19662` → after: `L20010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L20010) · [Before (L19662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19662)

```diff
-                 ccuAnalyticsOtherLabels: ["Dw", "pw"],
+                 ccuAnalyticsOtherLabels: ["SU", "HU"],
```

#### 1034. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19683` → after: `L20031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L20031) · [Before (L19683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19683)

```diff
-                 ccuAnalyticsOtherLabels: ["yw"],
+                 ccuAnalyticsOtherLabels: ["wU"],
```

#### 1035. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19687-L19689` → after: `L20035-L20037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20035-L20037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L20035-L20037) · [Before (L19687-L19689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19687-L19689)

```diff
-               mobile_walk_curve_v1: {
-                 name: "Mobile walking speed",
-                 summary: "How the joystick's push sets walking speed when Precise Walking is on, the default.",
+               hotbar_scale_touch_v1: {
+                 name: "Touch hotbar size for new players",
+                 summary: "How big the touch hotbar is by default for new players.",
```

#### 1036. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19691-L19692` → after: `L20039-L20104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20039-L20104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L20039-L20104) · [Before (L19691-L19692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19691-L19692)

```diff
-                   short_creep: {
-                     label: "Shorter slow zone",
+                   scale_85: {
+                     label: "Smaller",
+                     description: "The touch hotbar is 85% of today's size by default."
+                   },
+                   scale_110: {
+                     label: "Bigger",
+                     description: "The touch hotbar is 110% of today's size by default on landscape phones."
+                   },
+                   scale_120: {
+                     label: "Biggest",
+                     description: "The touch hotbar is 120% of today's size by default on landscape phones."
+                   },
+                   control: {
+                     label: "Current size",
+                     description: "The touch hotbar is today's size by default."
+                   }
+ ... (50 more added lines; see GitHub link above)
```

#### 1037. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19715` → after: `L20127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L20127) · [Before (L19715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19715)

```diff
-                 ccuAnalyticsOtherLabels: ["yw"],
+                 ccuAnalyticsOtherLabels: ["wU"],
```

#### 1038. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19736` → after: `L20148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L20148) · [Before (L19736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19736)

```diff
-                 ccuAnalyticsOtherLabels: ["Lw"]
+                 ccuAnalyticsOtherLabels: ["cU"]
```

#### 1039. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19756` → after: `L20168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L20168) · [Before (L19756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19756)

```diff
-                 ccuAnalyticsOtherLabels: ["Zw", "site_used"],
+                 ccuAnalyticsOtherLabels: ["aU", "site_used"],
```

#### 1040. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19777` → after: `L20189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L20189) · [Before (L19777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19777)

```diff
-                 ccuAnalyticsOtherLabels: ["Zw", "site_used"],
+                 ccuAnalyticsOtherLabels: ["aU", "site_used"],
```

#### 1041. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19803` → after: `L20215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L20215) · [Before (L19803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19803)

```diff
-                 ccuAnalyticsOtherLabels: ["Zw", "site_used"],
+                 ccuAnalyticsOtherLabels: ["aU", "site_used"],
```

#### 1042. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19894` → after: `L20306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L20306) · [Before (L19894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19894)

```diff
-                 ccuAnalyticsOtherLabels: ["Dw", "pw"],
+                 ccuAnalyticsOtherLabels: ["SU", "HU"],
```

#### 1043. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19920` → after: `L20332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L20332) · [Before (L19920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19920)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "yw"],
+                 ccuAnalyticsOtherLabels: ["site_used", "wU"],
```

#### 1044. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19942` → after: `L20354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L20354) · [Before (L19942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19942)

```diff
-                 ccuAnalyticsOtherLabels: ["Cw", "Mw"],
+                 ccuAnalyticsOtherLabels: ["IG", "QG"],
```

#### 1045. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L19969` → after: `L20381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L20381) · [Before (L19969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L19969)

```diff
-                 ccuAnalyticsOtherLabels: ["yw"],
+                 ccuAnalyticsOtherLabels: ["wU"],
```

#### 1046. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20000` → after: `L20412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L20412) · [Before (L20000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L20000)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "yw"],
+                 ccuAnalyticsOtherLabels: ["site_used", "wU"],
```

#### 1047. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20022` → after: `L20434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L20434) · [Before (L20022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L20022)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "yw"],
+                 ccuAnalyticsOtherLabels: ["site_used", "wU"],
```

#### 1048. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20044` → after: `L20456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L20456) · [Before (L20044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L20044)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "yw"],
+                 ccuAnalyticsOtherLabels: ["site_used", "wU"],
```

#### 1049. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20066` → after: `L20478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L20478) · [Before (L20066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L20066)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "yw"],
+                 ccuAnalyticsOtherLabels: ["site_used", "wU"],
```

#### 1050. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20088` → after: `L20500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L20500) · [Before (L20088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L20088)

```diff
-                 ccuAnalyticsOtherLabels: ["Cw"],
+                 ccuAnalyticsOtherLabels: ["IG"],
```

#### 1051. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20110` → after: `L20522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L20522) · [Before (L20110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L20110)

```diff
-                 ccuAnalyticsOtherLabels: ["Cw"],
+                 ccuAnalyticsOtherLabels: ["IG"],
```

#### 1052. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20137` → after: `L20549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L20549) · [Before (L20137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L20137)

```diff
-                 ccuAnalyticsOtherLabels: ["yw"],
+                 ccuAnalyticsOtherLabels: ["wU"],
```

#### 1053. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20180` → after: `L20592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L20592) · [Before (L20180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L20180)

```diff
-                 ccuAnalyticsOtherLabels: ["Cw", "pw"],
+                 ccuAnalyticsOtherLabels: ["IG", "HU"],
```

#### 1054. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20228` → after: `L20640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L20640) · [Before (L20228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L20228)

```diff
-                 ccuAnalyticsOtherLabels: ["yw"],
+                 ccuAnalyticsOtherLabels: ["wU"],
```

#### 1055. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20250` → after: `L20662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L20662) · [Before (L20250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L20250)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "yw"],
+                 ccuAnalyticsOtherLabels: ["site_used", "wU"],
```

#### 1056. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20361` → after: `L20773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L20773) · [Before (L20361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L20361)

```diff
-                 ccuAnalyticsOtherLabels: ["Cw"],
+                 ccuAnalyticsOtherLabels: ["IG"],
```

#### 1057. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20436` → after: `L20848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L20848) · [Before (L20436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L20436)

```diff
-                 ccuAnalyticsOtherLabels: ["yw"],
+                 ccuAnalyticsOtherLabels: ["wU"],
```

#### 1058. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20463` → after: `L20875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L20875) · [Before (L20463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L20463)

```diff
-                 ccuAnalyticsOtherLabels: ["yw"],
+                 ccuAnalyticsOtherLabels: ["wU"],
```

#### 1059. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20507` → after: `L20919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L20919) · [Before (L20507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L20507)

```diff
-                 ccuAnalyticsOtherLabels: ["yw"],
+                 ccuAnalyticsOtherLabels: ["wU"],
```

#### 1060. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20550` → after: `L20962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L20962) · [Before (L20550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L20550)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "yw"],
+                 ccuAnalyticsOtherLabels: ["site_used", "wU"],
```

#### 1061. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20572` → after: `L20984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L20984) · [Before (L20572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L20572)

```diff
-                 ccuAnalyticsOtherLabels: ["yw"],
+                 ccuAnalyticsOtherLabels: ["wU"],
```

#### 1062. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20594` → after: `L21006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21006) · [Before (L20594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L20594)

```diff
-                 ccuAnalyticsOtherLabels: ["Dw", "pw"],
+                 ccuAnalyticsOtherLabels: ["SU", "HU"],
```

#### 1063. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20615` → after: `L21027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21027) · [Before (L20615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L20615)

```diff
-                 ccuAnalyticsOtherLabels: ["Dw", "pw"],
+                 ccuAnalyticsOtherLabels: ["SU", "HU"],
```

#### 1064. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20663` → after: `L21075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21075) · [Before (L20663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L20663)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "yw"],
+                 ccuAnalyticsOtherLabels: ["site_used", "wU"],
```

#### 1065. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20685` → after: `L21097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21097) · [Before (L20685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L20685)

```diff
-                 ccuAnalyticsOtherLabels: ["Cw"],
+                 ccuAnalyticsOtherLabels: ["IG"],
```

#### 1066. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20707` → after: `L21119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21119) · [Before (L20707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L20707)

```diff
-                 ccuAnalyticsOtherLabels: ["pw", "site_used"],
+                 ccuAnalyticsOtherLabels: ["HU", "site_used"],
```

#### 1067. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20734` → after: `L21146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21146) · [Before (L20734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L20734)

```diff
-                 ccuAnalyticsOtherLabels: ["Dw", "pw"],
+                 ccuAnalyticsOtherLabels: ["SU", "HU"],
```

#### 1068. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20755` → after: `L21167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21167) · [Before (L20755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L20755)

```diff
-                 ccuAnalyticsOtherLabels: ["yw"],
+                 ccuAnalyticsOtherLabels: ["wU"],
```

#### 1069. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20825` → after: `L21237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21237) · [Before (L20825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L20825)

```diff
-                 ccuAnalyticsOtherLabels: ["Dw", "pw"],
+                 ccuAnalyticsOtherLabels: ["SU", "HU"],
```

#### 1070. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20865` → after: `L21277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21277) · [Before (L20865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L20865)

```diff
-                   coarser: 1,
+                   coarser: 0,
```

#### 1071. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20869` → after: `L21281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21281) · [Before (L20869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L20869)

```diff
-                 ccuAnalyticsOtherLabels: ["pw"],
+                 ccuAnalyticsOtherLabels: ["HU"],
```

#### 1072. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20891` → after: `L21303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21303) · [Before (L20891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L20891)

```diff
-                 ccuAnalyticsOtherLabels: ["pw"],
+                 ccuAnalyticsOtherLabels: ["HU"],
```

#### 1073. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20913` → after: `L21325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21325) · [Before (L20913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L20913)

```diff
-                 ccuAnalyticsOtherLabels: ["yw"],
+                 ccuAnalyticsOtherLabels: ["wU"],
```

#### 1074. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20935` → after: `L21347-L21367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21347-L21367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21347-L21367) · [Before (L20935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L20935)

```diff
-                 ccuAnalyticsOtherLabels: ["Dw", "pw"],
+                 ccuAnalyticsOtherLabels: ["SU", "HU"],
+                 primaryMetric: "visit_play_minutes"
+               },
+               cpu_warm_links_v1: {
+                 name: "Shader prep on software-drawn Windows PCs",
+                 summary: "On Windows PCs drawing the new client without a graphics chip, whether preparing shaders one at a time cuts freezes.",
+                 arms: {
+                   capped: {
+                     label: "One at a time",
+                     description: "Shaders prepared after the world first shows go one at a time."
+                   },
+                   uncapped: {
+                     label: "As made (current)",
+                     description: "Shaders prepared after the world first shows all go as they are made."
+                   }
+                 },
+ ... (5 more added lines; see GitHub link above)
```

#### 1075. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20941-L20943` → after: `L21373-L21375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21373-L21375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21373-L21375) · [Before (L20941-L20943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L20941-L20943)

```diff
-             c: () => IP,
-             f: () => wP,
-             g: () => SP
+             e: () => kt,
+             h: () => et,
+             j: () => bt
```

#### 1076. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20945-L20947` → after: `L21377-L21379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21377-L21379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21377-L21379) · [Before (L20945-L20947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L20945-L20947)

```diff
-           var AP = RP(984),
-             fP = RP(115),
-             sP = RP(977);
+           var Lt = ht(945),
+             Rt = ht(97),
+             At = ht(938);
```

#### 1077. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20951` → after: `L21383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21383) · [Before (L20951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L20951)

```diff
-               ...(0, sP.c)(),
+               ...(0, At.e)(),
```

#### 1078. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20959` → after: `L21391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21391) · [Before (L20959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L20959)

```diff
-             return Math.min(PP.screenWidth, PP.screenHeight) >= AP.e ? PP.hardwareConcurrency >= lP ? "ipad_m" : "ipad" : GP.has((0, AP.l)(PP.screenWidth, PP.screenHeight, PP.devicePixelRatio)) ? "iphone_6gb" : "iphone"
+             return Math.min(tt.screenWidth, tt.screenHeight) >= Lt.h ? tt.hardwareConcurrency >= Gt ? "ipad_m" : "ipad" : Ut.has((0, Lt.n)(tt.screenWidth, tt.screenHeight, tt.devicePixelRatio)) ? "iphone_6gb" : "iphone"
```

#### 1079. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20965` → after: `L21397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21397) · [Before (L20965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L20965)

```diff
-         }, , , , , , , (PP, JP, RP) => {
+         }, , , , , , (tt, pt, ht) => {
```

#### 1080. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20968-L20969` → after: `L21400-L21401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21400-L21401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21400-L21401) · [Before (L20968-L20969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L20968-L20969)

```diff
-             c: () => sP,
-             g: () => mP,
+             e: () => At,
+             i: () => Xt,
```

#### 1081. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20973-L20974` → after: `L21405-L21406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21405-L21406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21405-L21406) · [Before (L20973-L20974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L20973-L20974)

```diff
-           var AP = RP(115),
-             fP = RP(862);
+           var Lt = ht(97),
+             Rt = ht(809);
```

#### 1082. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20991` → after: `L21423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21423) · [Before (L20991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L20991)

```diff
-               topLevel: !(0, fP.e)()
+               topLevel: !(0, Rt.h)()
```

#### 1083. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21040` → after: `L21472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21472) · [Before (L21040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21040)

```diff
-             return "windows" === PP ? JP > 1 - wP : "macos" !== PP || (IP(JP, 1) || IP(JP, 2))
+             return "windows" === tt ? pt > 1 - et : "macos" !== tt || (kt(pt, 1) || kt(pt, 2))
```

#### 1084. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21065` → after: `L21497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21497) · [Before (L21065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21065)

```diff
-             const AP = "windows" === RP && PP.outerWidth < PP.availWidth ? yP : 0,
+             const Lt = "windows" === ht && tt.outerWidth < tt.availWidth ? rt : 0,
```

#### 1085. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21083` → after: `L21515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21515) · [Before (L21083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21083)

```diff
-             return void 0 === GP || 0 !== lP.length && !lP.includes(GP) ? null !== (fP = null !== (sP = lP.find((PP => 1 === PP || jP(SP / PP)))) && void 0 !== sP ? sP : lP[0]) && void 0 !== fP ? fP : 1 : GP
+             return void 0 === Ut || 0 !== Gt.length && !Gt.includes(Ut) ? null !== (Rt = null !== (At = Gt.find((tt => 1 === tt || Tt(bt / tt)))) && void 0 !== At ? At : Gt[0]) && void 0 !== Rt ? Rt : 1 : Ut
```

#### 1086. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21137` → after: `L21569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21569) · [Before (L21137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21137)

```diff
-             return Math.min(JP.screenWidth, JP.screenHeight) * (null !== (PP = WP()) && void 0 !== PP ? PP : JP.devicePixelRatio / xP(JP, SP(), (0, AP.getOperatingSystem)(), (0, AP.isBlink)()))
+             return Math.min(pt.screenWidth, pt.screenHeight) * (null !== (tt = lt()) && void 0 !== tt ? tt : pt.devicePixelRatio / it(pt, bt(), (0, Lt.getOperatingSystem)(), (0, Lt.isBlink)()))
```

#### 1087. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21144` → after: `L21575-L21576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21575-L21576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21575-L21576) · [Before (L21144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21144)

```diff
-             l: () => SP
+             j: () => Rt,
+             n: () => bt
```

#### 1088. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21162` → after: `L21594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21594) · [Before (L21162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21162)

```diff
-             return `${Math.min(PP,JP)}x${Math.max(PP,JP)}@${RP}`
+             return `${Math.min(tt,pt)}x${Math.max(tt,pt)}@${ht}`
```

#### 1089. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21166` → after: `L21598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21598) · [Before (L21166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21166)

```diff
-             e: () => fP
+             b: () => Rt
```

#### 1090. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21168` → after: `L21600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21600) · [Before (L21168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21168)

```diff
-           var AP = RP(36);
+           var Lt = ht(39);
```

#### 1091. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21175` → after: `L21607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21607) · [Before (L21175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21175)

```diff
-               return null !== (PP = this.answer) && void 0 !== PP ? PP : this.lastAnswerOn()
+               return null !== (tt = this.answer) && void 0 !== tt ? tt : this.lastAnswerOn()
```

#### 1092. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21179` → after: `L21611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21611) · [Before (L21179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21179)

```diff
-                 null !== PP && (this.answer = PP, PP ? AP.h.setItem(this.storageKey, Date.now()) : AP.h.removeItem(this.storageKey))
+                 null !== tt && (this.answer = tt, tt ? Lt.g.setItem(this.storageKey, Date.now()) : Lt.g.removeItem(this.storageKey))
```

#### 1093. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21183` → after: `L21615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21615) · [Before (L21183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21183)

```diff
-               const PP = AP.h.getItem(this.storageKey);
+               const tt = Lt.g.getItem(this.storageKey);
```

#### 1094. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21187` → after: `L21619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21619) · [Before (L21187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21187)

```diff
-         }, , , , , , , (PP, JP, RP) => {
+         }, , , , , , (tt, pt, ht) => {
```

#### 1095. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21190-L21194` → after: `L21622-L21626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21622-L21626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21622-L21626) · [Before (L21190-L21194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21190-L21194)

```diff
-             F: () => vP,
-             H: () => yP,
-             L: () => GP,
-             N: () => jP,
-             d: () => sP,
+             G: () => Ot,
+             K: () => rt,
+             O: () => Ut,
+             R: () => Tt,
+             e: () => At,
```

#### 1096. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21198-L21203` → after: `L21630-L21635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21630-L21635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21630-L21635) · [Before (L21198-L21203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21198-L21203)

```diff
-             m: () => lP,
-             q: () => wP,
-             s: () => zP,
-             t: () => gP,
-             u: () => IP,
-             y: () => pP
+             l: () => Gt,
+             o: () => et,
+             r: () => ft,
+             v: () => mt,
+             y: () => kt,
+             z: () => Kt
```

#### 1097. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21220` → after: `L21652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21652) · [Before (L21220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21220)

```diff
-         }, , , , , , (PP, JP, RP) => {
+         }, , (tt, pt, ht) => {
```

#### 1098. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21222` → after: `L21654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21654) · [Before (L21222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21222)

```diff
-             b: () => fP
+             c: () => Rt
```

#### 1099. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21224` → after: `L21656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21656) · [Before (L21224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21224)

```diff
-           var AP = RP(1012);
+           var Lt = ht(966);
```

#### 1100. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21227` → after: `L21659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21659) · [Before (L21227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21227)

```diff
-             return 148 === (0, AP.d)(navigator.userAgent)
+             return 148 === (0, Lt.c)(navigator.userAgent)
```

#### 1101. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21229` → after: `L21661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21661) · [Before (L21229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21229)

```diff
-         }, , , , , , , , , (PP, JP, RP) => {
+         }, , , , , , , (tt, pt, ht) => {
```

#### 1102. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21239-L21240` → after: `L21671-L21672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21671-L21672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21671-L21672) · [Before (L21239-L21240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21239-L21240)

```diff
-             d: () => fP,
-             f: () => AP
+             c: () => Rt,
+             e: () => Lt
```

#### 1103. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21242` → after: `L21674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21674) · [Before (L21242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21242)

```diff
-         }, , , , , , , , (PP, JP, RP) => {
+         }, , , (tt, pt, ht) => {
```

#### 1104. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21247-L21248` → after: `L21680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21680) · [Before (L21247-L21248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21247-L21248)

```diff
-             i: () => pP,
-             m: () => HP
+             j: () => ot
```

#### 1105. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21250-L21252` → after: `L21682-L21684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21682-L21684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21682-L21684) · [Before (L21250-L21252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21250-L21252)

```diff
-           var AP = RP(892),
-             fP = RP(115),
-             sP = RP(36);
+           var Lt = ht(860),
+             Rt = ht(97),
+             At = ht(39);
```

#### 1106. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21257` → after: `L21689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21689) · [Before (L21257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21257)

```diff
-             IP = `const kept = []\ntry {\n\twhile (kept.length < ${AP.u}) {\n\t\tkept.push(new WebAssembly.Memory({ initial: 1 }))\n\t}\n} catch {}\npostMessage(kept.length)\nclose()`;
+             kt = `const kept = []\ntry {\n\twhile (kept.length < ${Lt.t}) {\n\t\tkept.push(new WebAssembly.Memory({ initial: 1 }))\n\t}\n} catch {}\npostMessage(kept.length)\nclose()`;
```

#### 1107. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21277` → after: `L21709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21709) · [Before (L21277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21277)

```diff
-                   jP = null, PP.terminate(), URL.revokeObjectURL(RP), vP = AP, AP > 0 && (yP = xP(), sP.h.setItem(lP, [AP, ...yP].slice(0, 2))), JP()
+                   Tt = null, tt.terminate(), URL.revokeObjectURL(ht), Ot = Lt, Lt > 0 && (rt = it(), At.g.setItem(Gt, [Lt, ...rt].slice(0, 2))), pt()
```

#### 1108. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21280` → after: `L21712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21712) · [Before (L21280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21280)

```diff
-                   null === (JP = jP) || void 0 === JP || JP("number" === typeof PP.data ? Math.min(PP.data, AP.u) : 0)
+                   null === (pt = Tt) || void 0 === pt || pt("number" === typeof tt.data ? Math.min(tt.data, Lt.t) : 0)
```

#### 1109. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21294` → after: `L21726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21726) · [Before (L21294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21294)

```diff
-             const PP = sP.h.getItem(lP);
+             const tt = At.g.getItem(Gt);
```

#### 1110. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21310` → after: `L21742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21742) · [Before (L21310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21310)

```diff
-         }, , , , (PP, JP, RP) => {
+         }, , , , , , (tt, pt, ht) => {
```

#### 1111. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21313` → after: `L21745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21745) · [Before (L21313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21313)

```diff
-             h: () => sP
+             f: () => At
```

#### 1112. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21315` → after: `L21747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21747) · [Before (L21315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21315)

```diff
-           var AP = RP(36);
+           var Lt = ht(39);
```

#### 1113. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21319` → after: `L21751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21751) · [Before (L21319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21319)

```diff
-             return null === AP.h.getItem(fP) || null === AP.h.getItem("pixelScale")
+             return null === Lt.g.getItem(Rt) || null === Lt.g.getItem("pixelScale")
```

#### 1114. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21321` → after: `L21753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21753) · [Before (L21321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21321)

```diff
-         }, , , , , (PP, JP, RP) => {
+         }, , , , , , , , (tt, pt, ht) => {
```

#### 1115. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21323` → after: `L21755-L21756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21755-L21756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21755-L21756) · [Before (L21323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21323)

```diff
-             B: () => DP,
+             A: () => Ct,
+             C: () => ut,
```

#### 1116. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21328-L21329` → after: `L21759-L21761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21759-L21761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21759-L21761) · [Before (L21328-L21329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21328-L21329)

```diff
-             e: () => gP,
-             i: () => yP,
+             f: () => mt,
+             g: () => rt,
+             k: () => gt,
```

#### 1117. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21332-L21333` → after: `L21764-L21766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21764-L21766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21764-L21766) · [Before (L21332-L21333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21332-L21333)

```diff
-             p: () => mP,
-             t: () => FP,
+             o: () => Ft,
+             r: () => ft,
+             s: () => Dt,
```

#### 1118. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21336-L21337` → after: `L21769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21769) · [Before (L21336-L21337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21336-L21337)

```diff
-             w: () => NP,
-             z: () => rP
+             x: () => Yt
```

#### 1119. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21339-L21345` → after: `L21771-L21777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21771-L21777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21771-L21777) · [Before (L21339-L21345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21339-L21345)

```diff
-           var AP, fP = RP(445),
-             sP = RP(1035),
-             SP = RP(457),
-             GP = RP(115),
-             lP = RP(1031),
-             wP = RP(36),
-             IP = RP(814);
+           var Lt, Rt = ht(424),
+             At = ht(991),
+             bt = ht(432),
+             Ut = ht(97),
+             Gt = ht(986),
+             et = ht(39),
+             kt = ht(766);
```

#### 1120. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21351` → after: `L21783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21783) · [Before (L21351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21351)

```diff
-             return `${(0,GP.getBrowserName)()} ${String((0,GP.getBrowserVersion)()).split(".")[0]}`
+             return `${(0,Ut.getBrowserName)()} ${String((0,Ut.getBrowserVersion)()).split(".")[0]}`
```

#### 1121. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21355` → after: `L21787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21787) · [Before (L21355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21355)

```diff
-             let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wP.h.getItem(fP.tc);
+             let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : et.g.getItem(Rt.uc);
```

#### 1122. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21362` → after: `L21794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21794) · [Before (L21362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21362)

```diff
-                 }, wP.h.setItem(fP.tc, JP)), Date.now() - JP.at < sP.g) return JP
+                 }, et.g.setItem(Rt.uc, pt)), Date.now() - pt.at < At.f) return pt
```

#### 1123. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21364` → after: `L21796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21796) · [Before (L21364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21364)

```diff
-             return wP.h.removeItem(fP.tc), xP(["hidden", "visible"]), null
+             return et.g.removeItem(Rt.uc), it(["hidden", "visible"]), null
```

#### 1124. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21369-L21370` → after: `L21801-L21802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21801-L21802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21801-L21802) · [Before (L21369-L21370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21369-L21370)

```diff
-             const fP = null !== (RP = wP.h.getItem(jP)) && void 0 !== RP ? RP : {};
-             wP.h.setItem(jP, {
+             const Rt = null !== (ht = et.g.getItem(Tt)) && void 0 !== ht ? ht : {};
+             et.g.setItem(Tt, {
```

#### 1125. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21372` → after: `L21804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21804) · [Before (L21372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21372)

```diff
-               [PP]: (null !== (AP = fP[PP]) && void 0 !== AP ? AP : 0) + JP
+               [tt]: (null !== (Lt = Rt[tt]) && void 0 !== Lt ? Lt : 0) + pt
```

#### 1126. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21378` → after: `L21810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21810) · [Before (L21378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21378)

```diff
-             const RP = null !== (JP = wP.h.getItem(jP)) && void 0 !== JP ? JP : {},
+             const ht = null !== (pt = et.g.getItem(Tt)) && void 0 !== pt ? pt : {},
```

#### 1127. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21381` → after: `L21813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21813) · [Before (L21381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21381)

```diff
-             return Object.keys(AP).length > 0 && (0 === Object.keys(RP).length ? wP.h.removeItem(jP) : wP.h.setItem(jP, RP)), AP
+             return Object.keys(Lt).length > 0 && (0 === Object.keys(ht).length ? et.g.removeItem(Tt) : et.g.setItem(Tt, ht)), Lt
```

#### 1128. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21386` → after: `L21818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21818) · [Before (L21386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21386)

```diff
-             return null !== (JP = PP.holdStep) && void 0 !== JP ? JP : 1
+             return null !== (pt = tt.holdStep) && void 0 !== pt ? pt : 1
```

#### 1129. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21390` → after: `L21822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21822) · [Before (L21390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21390)

```diff
-             return "ios" === (0, GP.getOperatingSystem)() ? JP - PP.at < sP.g : JP - PP.at < sP.i[LP(PP) - 1]
+             return "ios" === (0, Ut.getOperatingSystem)() ? pt - tt.at < At.f : pt - tt.at < At.g[qt(tt) - 1]
```

#### 1130. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21392` → after: `L21824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21824) · [Before (L21392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21392)

```diff
-           const ZP = wP.h.getItem(fP.tc),
+           const It = et.g.getItem(Rt.uc),
```

#### 1131. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21394` → after: `L21826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21826) · [Before (L21394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21394)

```diff
-             DP = null === nP ? "none" : null !== (AP = nP.firstPage) && void 0 !== AP ? AP : "visible";
+             Yt = null === Qt ? "none" : null !== (Lt = Qt.firstPage) && void 0 !== Lt ? Lt : "visible";
```

#### 1132. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21399` → after: `L21831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21831) · [Before (L21399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21399)

```diff
-             const RP = (0, lP.f)(),
+             const ht = (0, Gt.g)(),
```

#### 1133. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21407` → after: `L21839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21839) · [Before (L21407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21407)

```diff
-             const AP = wP.h.setItem(fP.tc, function(PP, JP, RP) {
+             const Lt = et.g.setItem(Rt.uc, function(tt, pt, ht) {
```

#### 1134. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21411` → after: `L21843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21843) · [Before (L21411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21411)

```diff
-               const wP = null !== PP && RP - PP.at < SP.g ? (null !== (AP = PP.losses) && void 0 !== AP ? AP : 1) + 1 : 1,
+               const et = null !== tt && ht - tt.at < bt.g ? (null !== (Lt = tt.losses) && void 0 !== Lt ? Lt : 1) + 1 : 1,
```

#### 1135. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21414` → after: `L21846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21846) · [Before (L21414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21414)

```diff
-                 jP = GP ? sP.i.length : gP ? IP : Math.min(IP + 1, sP.i.length);
+                 Tt = Ut ? At.g.length : mt ? kt : Math.min(kt + 1, At.g.length);
```

#### 1136. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21418` → after: `L21850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21850) · [Before (L21418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21418)

```diff
-                 firstPage: null === PP ? JP : null !== (fP = PP.firstPage) && void 0 !== fP ? fP : "visible",
+                 firstPage: null === tt ? pt : null !== (Rt = tt.firstPage) && void 0 !== Rt ? Rt : "visible",
```

#### 1137. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21455` → after: `L21887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21887) · [Before (L21455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21455)

```diff
-             return `${PP.vendor}/${PP.architecture}`
+             return `${tt.vendor}/${tt.architecture}`
```

#### 1138. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21459` → after: `L21891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21891) · [Before (L21459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21459)

```diff
-             const PP = wP.h.getItem(IP.cb);
+             const tt = et.g.getItem(kt.ab);
```

#### 1139. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21464` → after: `L21896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21896) · [Before (L21464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21464)

```diff
-             const fP = YP.reloaded(JP, RP) && "visible" === TP((0, lP.i)());
+             const Rt = Ct.reloaded(pt, ht) && "visible" === Bt((0, Gt.h)());
```

#### 1140. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21468` → after: `L21900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21900) · [Before (L21468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21468)

```diff
-               JP.includes(RP) || wP.h.setItem(IP.cb, {
+               pt.includes(ht) || et.g.setItem(kt.ab, {
```

#### 1141. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21485` → after: `L21917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21917) · [Before (L21485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21485)

```diff
-             return null === PP ? null : HP(PP, Date.now()) ? PP : null
+             return null === tt ? null : ot(tt, Date.now()) ? tt : null
```

#### 1142. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21491` → after: `L21923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21923) · [Before (L21491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21491)

```diff
-             return null !== JP && ("ios" !== (0, GP.getOperatingSystem)() || (null !== (PP = JP.losses) && void 0 !== PP ? PP : 1) > 1)
+             return null !== pt && ("ios" !== (0, Ut.getOperatingSystem)() || (null !== (tt = pt.losses) && void 0 !== tt ? tt : 1) > 1)
```

#### 1143. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21498` → after: `L21930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21930) · [Before (L21498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21498)

```diff
-               return [JP, null !== (RP = PP[JP]) && void 0 !== RP ? RP : null]
+               return [pt, null !== (ht = tt[pt]) && void 0 !== ht ? ht : null]
```

#### 1144. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21509-L21510` → after: `L21941-L21942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21941-L21942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21941-L21942) · [Before (L21509-L21510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21509-L21510)

```diff
-               now: wP.h.getItem(fP.tc),
-               unreported: wP.h.getItem(jP)
+               now: et.g.getItem(Rt.uc),
+               unreported: et.g.getItem(Tt)
```

#### 1145. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21513` → after: `L21945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21945) · [Before (L21513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21513)

```diff
-         }, , (PP, JP, RP) => {
+         }, , , (tt, pt, ht) => {
```

#### 1146. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21515-L21518` → after: `L21947-L21950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21947-L21950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21947-L21950) · [Before (L21515-L21518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21515-L21518)

```diff
-             c: () => lP,
-             f: () => GP,
-             i: () => wP,
-             l: () => SP
+             e: () => Gt,
+             g: () => Ut,
+             h: () => et,
+             i: () => bt
```

#### 1147. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21541` → after: `L21973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21973) · [Before (L21541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21541)

```diff
-         }, , , , (PP, JP, RP) => {
+         }, , , , , (tt, pt, ht) => {
```

#### 1148. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21545-L21548` → after: `L21978-L21980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21978-L21980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21978-L21980) · [Before (L21545-L21548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21545-L21548)

```diff
-             i: () => wP,
-             m: () => gP,
-             q: () => IP,
-             r: () => GP
+             j: () => mt,
+             l: () => kt,
+             o: () => Ut
```

#### 1149. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21550-L21551` → after: `L21982-L21983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21982-L21983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21982-L21983) · [Before (L21550-L21551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21550-L21551)

```diff
-           var AP = RP(882),
-             fP = RP(457);
+           var Lt = ht(850),
+             Rt = ht(432);
```

#### 1150. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21561` → after: `L21993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L21993) · [Before (L21561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21561)

```diff
-           AP.A.filter((PP => "not_ios" !== PP && "_unloaded" !== PP));
+           Lt.s.filter((tt => "not_ios" !== tt && "_unloaded" !== tt));
```

#### 1151. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21568` → after: `L22000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22000) · [Before (L21568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21568)

```diff
-             return `${PP} ${JP}`
+             return `${tt} ${pt}`
```

#### 1152. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21570` → after: `L22002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22002) · [Before (L21570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21570)

```diff
-         }, , , , , (PP, JP, RP) => {
+         }, , , , , , , (tt, pt, ht) => {
```

#### 1153. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21572-L21573` → after: `L22004-L22005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22004-L22005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22004-L22005) · [Before (L21572-L21573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21572-L21573)

```diff
-             e: () => jP,
-             i: () => gP
+             d: () => Tt,
+             f: () => mt
```

#### 1154. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21575-L21581` → after: `L22007-L22013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22007-L22013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22007-L22013) · [Before (L21575-L21581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21575-L21581)

```diff
-           var AP = RP(151),
-             fP = RP(1035),
-             sP = RP(445),
-             SP = RP(970),
-             GP = RP(36),
-             lP = RP(1029),
-             wP = RP(1045);
+           var Lt = ht(131),
+             Rt = ht(991),
+             At = ht(424),
+             bt = ht(932),
+             Ut = ht(39),
+             Gt = ht(983),
+             et = ht(1007);
```

#### 1155. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21584` → after: `L22016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22016) · [Before (L21584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21584)

```diff
-             const PP = (0, SP.c)();
+             const tt = (0, bt.e)();
```

#### 1156. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21591` → after: `L22023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22023) · [Before (L21591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21591)

```diff
-             const JP = (0, lP.u)();
+             const pt = (0, Gt.r)();
```

#### 1157. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21608-L21610` → after: `L22040-L22042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22040-L22042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22040-L22042) · [Before (L21608-L21610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21608-L21610)

```diff
-             const RP = (0, AP.b)(PP, (0, fP.m)(JP, (0, lP.i)())),
-               SP = (0, lP.u)();
-             return !(void 0 === RP || null !== SP && SP.at >= RP.at) && (null === SP || !0 === SP.causeSent || void 0 === SP.reason && void 0 === SP.message || (0, wP.e)({
+             const ht = (0, Lt.b)(tt, (0, Rt.j)(pt, (0, Gt.g)())),
+               bt = (0, Gt.r)();
+             return !(void 0 === ht || null !== bt && bt.at >= ht.at) && (null === bt || !0 === bt.causeSent || void 0 === bt.reason && void 0 === bt.message || (0, et.b)({
```

#### 1158. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21615` → after: `L22047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22047) · [Before (L21615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21615)

```diff
-             }), GP.h.setItem(sP.tc, RP), !0)
+             }), Ut.g.setItem(At.uc, ht), !0)
```

#### 1159. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21617` → after: `L22049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22049) · [Before (L21617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21617)

```diff
-         }, , , , , (PP, JP, RP) => {
+         }, , , , , , , , , (tt, pt, ht) => {
```

#### 1160. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21619-L21622` → after: `L22051-L22054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22051-L22054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22051-L22054) · [Before (L21619-L21622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21619-L21622)

```diff
-             e: () => lP,
-             f: () => wP,
-             i: () => gP,
-             m: () => jP
+             b: () => Gt,
+             c: () => et,
+             d: () => mt,
+             g: () => Tt
```

#### 1161. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21624-L21627` → after: `L22056-L22059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22056-L22059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22056-L22059) · [Before (L21624-L21627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21624-L21627)

```diff
-           var AP = RP(445),
-             fP = RP(1035),
-             sP = RP(36),
-             SP = RP(1029);
+           var Lt = ht(424),
+             Rt = ht(991),
+             At = ht(39),
+             bt = ht(983);
```

#### 1162. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21631-L21632` → after: `L22063-L22064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22063-L22064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22063-L22064) · [Before (L21631-L21632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21631-L21632)

```diff
-             const JP = sP.h.getItem(GP);
-             ("number" !== typeof(null === JP || void 0 === JP ? void 0 : JP.at) || JP.browser !== PP.browser || JP.at <= PP.at) && sP.h.setItem(GP, PP)
+             const pt = At.g.getItem(Ut);
+             ("number" !== typeof(null === pt || void 0 === pt ? void 0 : pt.at) || pt.browser !== tt.browser || pt.at <= tt.at) && At.g.setItem(Ut, tt)
```

#### 1163. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21638` → after: `L22070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22070) · [Before (L21638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21638)

```diff
-               browser: (0, SP.i)(),
+               browser: (0, bt.g)(),
```

#### 1164. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21644` → after: `L22076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22076) · [Before (L21644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21644)

```diff
-               return sP.h.getItem(GP)
+               return At.g.getItem(Ut)
```

#### 1165. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21655` → after: `L22087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22087) · [Before (L21655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21655)

```diff
-             const PP = (0, SP.u)(),
+             const tt = (0, bt.r)(),
```

#### 1166. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21657` → after: `L22089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22089) · [Before (L21657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21657)

```diff
-             null !== JP && sP.h.setItem(AP.tc, {
+             null !== pt && At.g.setItem(Lt.uc, {
```

#### 1167. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21662` → after: `L22094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22094) · [Before (L21662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21662)

```diff
-               const PP = sP.h.getItem(GP);
+               const tt = At.g.getItem(Ut);
```

#### 1168. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21664` → after: `L22096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22096) · [Before (L21664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21664)

```diff
-               sP.h.removeItem(GP);
+               At.g.removeItem(Ut);
```

#### 1169. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21666-L21667` → after: `L22098-L22099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22098-L22099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22098-L22099) · [Before (L21666-L21667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21666-L21667)

```diff
-               if ("object" !== typeof PP || JP.browser !== (0, SP.i)() || "number" !== typeof JP.at) return null;
-               return Date.now() - JP.at < fP.g ? JP : null
+               if ("object" !== typeof tt || pt.browser !== (0, bt.g)() || "number" !== typeof pt.at) return null;
+               return Date.now() - pt.at < Rt.f ? pt : null
```

#### 1170. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21683` → after: `L22115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22115) · [Before (L21683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21683)

```diff
-         }, , , , (PP, JP, RP) => {
+         }, , , , , , , , (tt, pt, ht) => {
```

#### 1171. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21685` → after: `L22117-L22118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22117-L22118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22117-L22118) · [Before (L21685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21685)

```diff
-             d: () => rP,
+             e: () => dt,
+             g: () => Yt,
```

#### 1172. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21687-L21691` → after: `L22120-L22123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22120-L22123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22120-L22123) · [Before (L21687-L21691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21687-L21691)

```diff
-             i: () => hP,
-             m: () => iP,
-             o: () => WP,
-             s: () => mP,
-             w: () => nP
+             j: () => jt,
+             n: () => lt,
+             q: () => Xt,
+             u: () => Qt
```

#### 1173. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21693-L21709` → after: `L22125-L22141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22125-L22141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22125-L22141) · [Before (L21693-L21709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21693-L21709)

```diff
-           var AP = RP(445),
-             fP = RP(963),
-             sP = RP(1051),
-             SP = RP(1054),
-             GP = RP(948),
-             lP = RP(115),
-             wP = RP(1142),
-             IP = RP(1147),
-             gP = RP(1161),
-             jP = RP(970),
-             vP = RP(1155),
-             yP = RP(36),
-             zP = RP(814),
-             pP = RP(1179),
-             xP = RP(1175);
-           (0, gP.n)((0, IP.f)() ? "guard" : (0, IP.i)() ? "packsOnly" : null);
- ... (1 more removed lines; see GitHub link above)
+           var Lt = ht(424),
+             Rt = ht(925),
+             At = ht(1023),
+             bt = ht(1026),
+             Ut = ht(914),
+             Gt = ht(97),
+             et = ht(1085),
+             kt = ht(1088),
+             mt = ht(1095),
+             Tt = ht(932),
+             Ot = ht(1091),
+             rt = ht(39),
+             ft = ht(766),
+             Kt = ht(1116),
+             it = ht(1110);
+           (0, mt.p)((0, kt.e)() ? "guard" : (0, kt.g)() ? "packsOnly" : null);
+ ... (1 more added lines; see GitHub link above)
```

#### 1174. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21714-L21718` → after: `L22146-L22150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22146-L22150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22146-L22150) · [Before (L21714-L21718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21714-L21718)

```diff
-           const ZP = !pP.e && HP(GP.e.webgl_holdback_v1, LP) && !(SP.B && !0 === yP.h.getItem(zP.Q)),
-             nP = AP.oc && !ZP,
-             DP = AP.oc && !nP,
-             TP = GP.e.intel_gen9_lite_v1,
-             hP = HP(TP, LP) || !SP.B && HP(TP, LP, "wasm_webgpu_default"),
+           const It = !Kt.d && ot(Ut.c.webgl_holdback_v1, qt) && !(bt.A && !0 === rt.g.getItem(ft.Q)),
+             Qt = Lt.pc && !It,
+             Yt = Lt.pc && !Qt,
+             Bt = Ut.c.intel_gen9_lite_v1,
+             Dt = ot(Bt, qt) || !bt.A && ot(Bt, qt, "wasm_webgpu_default"),
```

#### 1175. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21725` → after: `L22157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22157) · [Before (L21725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21725)

```diff
-                 if ((0, IP.d)(PP, JP, RP, AP)) return !0;
+                 if ((0, kt.c)(tt, pt, ht, Lt)) return !0;
```

#### 1176. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21727-L21729` → after: `L22159-L22161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22159-L22161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22159-L22161) · [Before (L21727-L21729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21727-L21729)

```diff
-                 const fP = (0, sP.f)(JP);
-                 return !(null !== fP && fP >= wP.b) || fP >= aP
-               }((0, lP.getOperatingSystem)(), navigator.userAgent, (0, IP.p)(), vP.f)
+                 const Rt = (0, At.g)(pt);
+                 return !(null !== Rt && Rt >= et.d) || Rt >= Mt
+               }((0, Gt.getOperatingSystem)(), navigator.userAgent, (0, kt.k)(), Ot.c)
```

#### 1177. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21738-L21739` → after: `L22170-L22171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22170-L22171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22170-L22171) · [Before (L21738-L21739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21738-L21739)

```diff
-               return RP ? null : "ipad" !== JP && "ipad_m" !== JP ? (0, sP.f)(PP) : null !== (AP = (0, wP.f)(PP)) && void 0 !== AP ? AP : 27
-             }(navigator.userAgent, (0, jP.c)(), (0, IP.p)()) : null
+               return ht ? null : "ipad" !== pt && "ipad_m" !== pt ? (0, At.g)(tt) : null !== (Lt = (0, et.f)(tt)) && void 0 !== Lt ? Lt : 27
+             }(navigator.userAgent, (0, Tt.e)(), (0, kt.k)()) : null
```

#### 1178. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21743-L21744` → after: `L22175-L22176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22175-L22176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22175-L22176) · [Before (L21743-L21744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21743-L21744)

```diff
-             const JP = GP.e.safari26_lite_v1;
-             return HP(JP, LP) || !fP.V.includes(PP) && HP(JP, LP, "iphone_lite_default") || !LP && fP.Y.includes(PP)
+             const pt = Ut.c.safari26_lite_v1;
+             return ot(pt, qt) || !Rt.Q.includes(tt) && ot(pt, qt, "iphone_lite_default") || !qt && Rt.S.includes(tt)
```

#### 1179. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21748` → after: `L22180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22180) · [Before (L21748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21748)

```diff
-             return fP.Z.includes(PP) && HP(GP.e.safari27_lite_v1, LP)
+             return Rt.V.includes(tt) && ot(Ut.c.safari27_lite_v1, qt)
```

#### 1180. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21755-L21756` → after: `L22187-L22188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22187-L22188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22187-L22188) · [Before (L21755-L21756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21755-L21756)

```diff
-               const JP = OP.find((JP => Object.hasOwn(fP.fb[JP].bucketWeights, PP)));
-               return GP.e[null !== JP && void 0 !== JP ? JP : "gpu_class_webgl_v1"]
+               const pt = st.find((pt => Object.hasOwn(Rt.db[pt].bucketWeights, tt)));
+               return Ut.c[null !== pt && void 0 !== pt ? pt : "gpu_class_webgl_v1"]
```

#### 1181. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21759` → after: `L22191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22191) · [Before (L21759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21759)

```diff
-         }, , (PP, JP, RP) => {
+         }, , , , , , , , (tt, pt, ht) => {
```

#### 1182. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21761-L21762` → after: `L22193-L22194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22193-L22194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22193-L22194) · [Before (L21761-L21762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21761-L21762)

```diff
-             d: () => gP,
-             f: () => jP
+             c: () => mt,
+             g: () => Tt
```

#### 1183. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21766-L21768` → after: `L22198-L22200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22198-L22200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22198-L22200) · [Before (L21766-L21768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21766-L21768)

```diff
-             sP = new RegExp(`^${fP}$`);
-           new RegExp(`^(?:(?:ios_app_)?${fP}|webview|(?:${AP.join("|")})(?:_${fP})?)$`);
-           var SP = RP(118),
+             At = new RegExp(`^${Rt}$`);
+           new RegExp(`^(?:(?:ios_app_)?${Rt}|webview|(?:${Lt.join("|")})(?:_${Rt})?)$`);
+           var bt = ht(106),
```

#### 1184. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21780` → after: `L22212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22212) · [Before (L21780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21780)

```diff
-               if (sP.test(PP)) return `ios_app_${PP}`;
+               if (At.test(tt)) return `ios_app_${tt}`;
```

#### 1185. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21788-L21789` → after: `L22220-L22221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22220-L22221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22220-L22221) · [Before (L21788-L21789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21788-L21789)

```diff
-               const AP = null !== (RP = null === JP || void 0 === JP ? void 0 : JP.split(".")[0]) && void 0 !== RP ? RP : "";
-               return sP.test(AP) ? `${PP}_${AP}` : PP
+               const Lt = null !== (ht = null === pt || void 0 === pt ? void 0 : pt.split(".")[0]) && void 0 !== ht ? ht : "";
+               return At.test(Lt) ? `${tt}_${Lt}` : tt
```

#### 1186. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21793` → after: `L22225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22225) · [Before (L21793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21793)

```diff
-             return sP.test(fP) ? fP : null
+             return At.test(Rt) ? Rt : null
```

#### 1187. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21804` → after: `L22236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22236) · [Before (L21804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21804)

```diff
-             B: () => aP,
+             A: () => lt,
```

#### 1188. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21806-L21808` → after: `L22238-L22242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22238-L22242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22238-L22242) · [Before (L21806-L21808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21806-L21808)

```diff
-             g: () => vP,
-             k: () => yP,
-             n: () => DP,
+             f: () => Ot,
+             h: () => rt,
+             i: () => Mt,
+             m: () => jt,
+             p: () => Ct,
```

#### 1189. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21811-L21812` → after: `L22245-L22246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22245-L22246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22245-L22246) · [Before (L21811-L21812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21811-L21812)

```diff
-             x: () => GP,
-             y: () => nP
+             y: () => Qt,
+             z: () => Dt
```

#### 1190. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21814-L21817` → after: `L22248-L22251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22248-L22251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22248-L22251) · [Before (L21814-L21817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21814-L21817)

```diff
-           var AP = RP(1059),
-             fP = RP(1086),
-             sP = RP(1094),
-             SP = RP(1136);
+           var Lt = ht(1028),
+             Rt = ht(1048),
+             At = ht(1051),
+             bt = ht(1081);
```

#### 1191. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21826` → after: `L22260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22260) · [Before (L21826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21826)

```diff
-             jP = fP.c,
+             Tt = Rt.e,
```

#### 1192. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21831` → after: `L22265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22265) · [Before (L21831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21831)

```diff
-             return "wasm" === JP || "js" === JP ? JP : null
+             return "wasm" === pt || "js" === pt ? pt : null
```

#### 1193. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21863` → after: `L22297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22297) · [Before (L21863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21863)

```diff
-             return (0, SP.e)() ? Math.min(window.screen.width, window.screen.height) >= 600 ? "oldipad" : "oldios" : null
+             return (0, bt.g)() ? Math.min(window.screen.width, window.screen.height) >= 600 ? "oldipad" : "oldios" : null
```

#### 1194. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21888-L21890` → after: `L22322-L22330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22322-L22330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22322-L22330) · [Before (L21888-L21890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21888-L21890)

```diff
-           const HP = "undefined" !== typeof window && (0, fP.w)((0, fP.x)(), wP, Date.now(), jP),
-             ZP = "undefined" !== typeof window && "reload" === (0, AP.r)(),
-             nP = ZP && HP;
+           const ot = "undefined" !== typeof window && (0, Rt.s)((0, Rt.t)(), et, Date.now(), Tt),
+             It = "undefined" !== typeof window && "reload" === (0, Lt.y)(),
+             Qt = It && ot,
+             Yt = "wasmClientGlOpenReload",
+             Bt = It && "undefined" !== typeof window && (0, Rt.s)((0, Rt.t)(), Yt, Date.now(), Tt);
+ 
+           function Dt() {
+             (0, Rt.r)(Yt, Date.now(), Tt)
+           }
```

#### 1195. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21893` → after: `L22333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22333) · [Before (L21893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21893)

```diff
-             const PP = (0, fP.x)(),
+             const tt = (0, Rt.t)(),
```

#### 1196. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21895-L21896` → after: `L22335-L22336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22335-L22336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22335-L22336) · [Before (L21895-L21896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21895-L21896)

```diff
-             if (HP || (0, fP.w)(PP, wP, JP, jP) || ZP && (0, fP.w)((0, fP.j)(), IP, JP, gP)) return !1;
-             if (!(0, fP.s)(wP, JP, jP)) return !1;
+             if (ot || (0, Rt.s)(tt, et, pt, Tt) || It && (0, Rt.s)((0, Rt.l)(), kt, pt, mt)) return !1;
+             if (!(0, Rt.r)(et, pt, Tt)) return !1;
```

#### 1197. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21899` → after: `L22339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22339) · [Before (L21899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21899)

```diff
-               null === (RP = (0, fP.j)()) || void 0 === RP || RP.setItem(IP, String(JP))
+               null === (ht = (0, Rt.l)()) || void 0 === ht || ht.setItem(kt, String(pt))
```

#### 1198. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21906` → after: `L22346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22346) · [Before (L21906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21906)

```diff
-         }, , , , , (PP, JP, RP) => {
+         }, , (tt, pt, ht) => {
```

#### 1199. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21908-L21911` → after: `L22348-L22349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22348-L22349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22348-L22349) · [Before (L21908-L21911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21908-L21911)

```diff
-             A: () => HP,
-             B: () => wJ,
-             D: () => fJ,
-             E: () => dP,
+             C: () => rp,
+             G: () => Up,
```

#### 1200. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21920-L21926` → after: `L22355-L22366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22355-L22366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22355-L22366) · [Before (L21920-L21926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21920-L21926)

```diff
-             U: () => UP,
-             Y: () => tP,
-             b: () => zP,
-             c: () => qP,
-             e: () => BP,
-             f: () => CP,
-             j: () => QP,
+             T: () => Kp,
+             W: () => Et,
+             _: () => ut,
+             bb: () => Wt,
+             d: () => ft,
+             db: () => Pt,
+             fb: () => Jt,
+             g: () => vt,
+             gb: () => St,
+             jb: () => ct,
+             k: () => wt,
+             mb: () => zt,
```

#### 1201. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21928` → after: `L22368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22368) · [Before (L21928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21928)

```diff
-             q: () => FP,
+             o: () => xt,
```

#### 1202. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21932` → after: `L22371-L22372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22371-L22372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22371-L22372) · [Before (L21932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21932)

```diff
-             x: () => SJ
+             y: () => Vt,
+             z: () => bp
```

#### 1203. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21934-L21940` → after: `L22374-L22380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22374-L22380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22374-L22380) · [Before (L21934-L21940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21934-L21940)

```diff
-           var AP = RP(457),
-             fP = RP(770),
-             sP = RP(1066),
-             SP = RP(832),
-             GP = RP(36),
-             lP = RP(1070),
-             wP = RP(1077);
+           var Lt = ht(432),
+             Rt = ht(732),
+             At = ht(1033),
+             bt = ht(781),
+             Ut = ht(39),
+             Gt = ht(1036),
+             et = ht(1042);
```

#### 1204. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21950` → after: `L22390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22390) · [Before (L21950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L21950)

```diff
-             HP = (0, sP.d)();
+             ot = (0, At.c)();
```

#### 1205. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22043` → after: `L22483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22483) · [Before (L22043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L22043)

```diff
-                 mP = "reload" === MP() ? JP : {
+                 Xt = "reload" === Vt() ? pt : {
```

#### 1206. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22067` → after: `L22507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22507) · [Before (L22067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L22067)

```diff
-                 distance: RP
+                 LO: ht
```

#### 1207. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22088` → after: `L22528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22528) · [Before (L22088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L22088)

```diff
-                 } = null !== (PP = null === RP || void 0 === RP ? void 0 : RP.snapshot) && void 0 !== PP ? PP : {};
+                 } = null !== (tt = null === ht || void 0 === ht ? void 0 : ht.snapshot) && void 0 !== tt ? tt : {};
```

#### 1208. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22091` → after: `L22531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22531) · [Before (L22091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L22091)

```diff
-                 texturePack: "string" === typeof AP ? AP : null
+                 texturePack: "string" === typeof Lt ? Lt : null
```

#### 1209. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22108` → after: `L22548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22548) · [Before (L22108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L22108)

```diff
-             return GP.j.removeItem(IP), PP
+             return Ut.h.removeItem(kt), tt
```

#### 1210. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22114` → after: `L22554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22554) · [Before (L22114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L22114)

```diff
-             return GP.h.removeItem(jP), PP
+             return Ut.g.removeItem(Tt), tt
```

#### 1211. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22119` → after: `L22559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22559) · [Before (L22119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L22119)

```diff
-             const PP = GP.h.getItem(jP);
+             const tt = Ut.g.getItem(Tt);
```

#### 1212. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22127` → after: `L22567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22567) · [Before (L22127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L22127)

```diff
-             }(PP) ? PP : null
+             }(tt) ? tt : null
```

#### 1213. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22135` → after: `L22575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22575) · [Before (L22135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L22135)

```diff
-             return null === PP || "string" === typeof PP && (0, AP.ed)(PP)
+             return null === tt || "string" === typeof tt && (0, Lt.Rc)(tt)
```

#### 1214. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22139-L22140` → after: `L22579-L22580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22579-L22580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22579-L22580) · [Before (L22139-L22140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L22139-L22140)

```diff
-             const PP = GP.j.getItem(IP);
-             return AJ(PP) ? PP : null
+             const tt = Ut.h.getItem(kt);
+             return Rp(tt) ? tt : null
```

#### 1215. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22149-L22150` → after: `L22589-L22590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22589-L22590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22589-L22590) · [Before (L22149-L22150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L22149-L22150)

```diff
-             const PP = GP.j.getItem(gP);
-             return Array.isArray(PP) ? PP : []
+             const tt = Ut.h.getItem(mt);
+             return Array.isArray(tt) ? tt : []
```

#### 1216. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22154` → after: `L22594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22594) · [Before (L22154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L22154)

```diff
-             GP.j.setItem(gP, [...fJ(), PP].slice(-yP))
+             Ut.h.setItem(mt, [...Ap(), tt].slice(-rt))
```

#### 1217. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22174` → after: `L22614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22614) · [Before (L22174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L22174)

```diff
-             null === (PP = iP) || void 0 === PP || PP.close(), iP = null, GP.j.removeItem(IP), GP.h.removeItem(jP)
+             null === (tt = jt) || void 0 === tt || tt.close(), jt = null, Ut.h.removeItem(kt), Ut.g.removeItem(Tt)
```

#### 1218. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22193-L22194` → after: `L22633-L22634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22633-L22634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22633-L22634) · [Before (L22193-L22194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L22193-L22194)

```diff
-                 release: String(fP.c),
-                 build: (0, wP.e)()
+                 release: String(Rt.b),
+                 build: (0, et.h)()
```

#### 1219. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22196` → after: `L22636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22636) · [Before (L22196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L22196)

```diff
-             if (GP.j.setItem(IP, RP)) {
+             if (Ut.h.setItem(kt, ht)) {
```

#### 1220. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22199` → after: `L22639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22639) · [Before (L22199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L22199)

```diff
-                 PP.hiddenAt = RP.visible ? null : null !== (AP = PP.hiddenAt) && void 0 !== AP ? AP : RP.beatAt;
+                 tt.hiddenAt = ht.visible ? null : null !== (Lt = tt.hiddenAt) && void 0 !== Lt ? Lt : ht.beatAt;
```

#### 1221. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22205` → after: `L22645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22645) · [Before (L22205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L22205)

```diff
-                 GP.h.setItem(jP, fP) || (PP.appCopy = !1, GP.h.removeItem(jP))
+                 Ut.g.setItem(Tt, Rt) || (tt.appCopy = !1, Ut.g.removeItem(Tt))
```

#### 1222. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22255-L22258` → after: `L22695-L22698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22695-L22698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22695-L22698) · [Before (L22255-L22258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L22255-L22258)

```diff
-               deviceMemory: null !== (PP = navigator.deviceMemory) && void 0 !== PP ? PP : null,
-               cores: null !== (JP = navigator.hardwareConcurrency) && void 0 !== JP ? JP : null,
-               jsHeapMiB: RP ? zJ(RP.IH) : null,
-               jsHeapLimitMiB: RP ? zJ(RP.jH) : null
+               deviceMemory: null !== (tt = navigator.deviceMemory) && void 0 !== tt ? tt : null,
+               cores: null !== (pt = navigator.hardwareConcurrency) && void 0 !== pt ? pt : null,
+               jsHeapMiB: ht ? Kp(ht.kY) : null,
+               jsHeapLimitMiB: ht ? Kp(ht.TY) : null
```

#### 1223. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22279` → after: `L22719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22719) · [Before (L22279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L22279)

```diff
-         }, , , , , , , (PP, JP, RP) => {
+         }, , , , , (tt, pt, ht) => {
```

#### 1224. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22281` → after: `L22721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22721) · [Before (L22281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L22281)

```diff
-             d: () => AP
+             c: () => Lt
```

#### 1225. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22287` → after: `L22727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22727) · [Before (L22287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L22287)

```diff
-         }, , , , (PP, JP, RP) => {
+         }, , , (tt, pt, ht) => {
```

#### 1226. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22299-L22301` → after: `L22739-L22741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22739-L22741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22739-L22741) · [Before (L22299-L22301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L22299-L22301)

```diff
-           var AP = RP(1066),
-             fP = RP(1075),
-             sP = RP(36);
+           var Lt = ht(1033),
+             Rt = ht(1040),
+             At = ht(39);
```

#### 1227. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22322` → after: `L22762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22762) · [Before (L22322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L22322)

```diff
-             let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sP.j;
+             let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : At.h;
```

#### 1228. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22324-L22326` → after: `L22764-L22766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22764-L22766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22764-L22766) · [Before (L22324-L22326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L22324-L22326)

```diff
-               RP = null !== JP && (0, fP.f)(PP, wP),
-               SP = RP ? JP : (0, AP.d)();
-             (0, fP.k)(PP, wP, SP);
+               ht = null !== pt && (0, Rt.h)(tt, et),
+               bt = ht ? pt : (0, Lt.c)();
+             (0, Rt.p)(tt, et, bt);
```

#### 1229. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22338` → after: `L22778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22778) · [Before (L22338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L22338)

```diff
-             let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sP.j;
+             let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : At.h;
```

#### 1230. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22340` → after: `L22780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22780) · [Before (L22340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L22340)

```diff
-             return null !== JP && (0, fP.f)(PP, wP) ? JP : null
+             return null !== pt && (0, Rt.h)(tt, et) ? pt : null
```

#### 1231. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22344-L22345` → after: `L22784-L22785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22784-L22785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22784-L22785) · [Before (L22344-L22345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L22344-L22345)

```diff
-             let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sP.j;
-             HP(), (0, fP.h)(JP, wP);
+             let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : At.h;
+             ot(), (0, Rt.l)(pt, et);
```

#### 1232. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22347` → after: `L22787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22787) · [Before (L22347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L22347)

```diff
-               PP() ? (0, fP.f)(JP, wP) ? (0, fP.h)(JP, wP) : zP(JP) : IP === RP && HP()
+               tt() ? (0, Rt.h)(pt, et) ? (0, Rt.l)(pt, et) : ft(pt) : kt === ht && ot()
```

#### 1233. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22389` → after: `L22829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22829) · [Before (L22389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L22389)

```diff
-         }, , , , , (PP, JP, RP) => {
+         }, , , , (tt, pt, ht) => {
```

#### 1234. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22394` → after: `L22833-L22834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22833-L22834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22833-L22834) · [Before (L22394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L22394)

```diff
-             k: () => GP
+             l: () => bt,
+             p: () => Ut
```

#### 1235. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22396` → after: `L22836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22836) · [Before (L22396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L22396)

```diff
-           var AP = RP(457);
+           var Lt = ht(432);
```

#### 1236. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22400` → after: `L22840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22840) · [Before (L22400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L22400)

```diff
-             return "string" === typeof RP && (0, AP.ed)(RP) ? RP : null
+             return "string" === typeof ht && (0, Lt.Rc)(ht) ? ht : null
```

#### 1237. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22418` → after: `L22858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22858) · [Before (L22418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L22418)

```diff
-             return null !== (PP = "i61msn") ? PP : ""
+             return null !== (tt = "8wx45") ? tt : ""
```

#### 1238. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22428-L22429` → after: `L22868-L22869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22868-L22869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22868-L22869) · [Before (L22428-L22429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L22428-L22429)

```diff
-             c: () => fP,
-             e: () => AP
+             e: () => Rt,
+             h: () => Lt
```

#### 1239. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22431` → after: `L22871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22871) · [Before (L22431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L22431)

```diff
-         }, , , , , , , , , (PP, JP, RP) => {
+         }, , , , , , (tt, pt, ht) => {
```

#### 1240. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22433-L22436` → after: `L22873-L22876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22873-L22876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22873-L22876) · [Before (L22433-L22436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L22433-L22436)

```diff
-             c: () => lP,
-             f: () => sP,
-             j: () => GP,
-             m: () => fP,
+             e: () => Gt,
+             i: () => At,
+             l: () => Ut,
+             n: () => Rt,
```

#### 1241. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22439-L22440` → after: `L22880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/main.js#L22880) · [Before (L22439-L22440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/main.js#L22439-L22440)

```diff
-             w: () => IP,
-             x: () => wP
+             t: () => et
```
