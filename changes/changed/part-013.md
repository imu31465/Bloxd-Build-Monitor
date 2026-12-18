# Changed — Bundle Modifications Report (Part 013 / 129)

- **Updated at**: `2026-12-19T01:32 JST`
- **Part**: `13 / 129` (**396** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 012](part-012.md) · [Part 014 →](part-014.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/122.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50 · continued)

- **File**: `bundles/bloxd.io/chunks/js/122.js` (2857 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260)

#### 2133. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23163` → after: `L23163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23163) · [Before (L23163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23163)

```diff
-                         const KU = (null !== (nU = jU.messages) && void 0 !== nU ? nU : []).filter((UU => void 0 !== UU.line && null !== Ih(UU.line, UU.text) && !UU.text.includes("\u2026"))),
+                         const te = (null !== (Me = Pe.messages) && void 0 !== Me ? Me : []).filter((ee => void 0 !== ee.line && null !== Uw(ee.line, ee.text) && !ee.text.includes("\u2026"))),
```

#### 2134. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23168` → after: `L23168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23168) · [Before (L23168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23168)

```diff
-                           return null !== (wU = KU.find((jU => jU.line.trim().replace(/;\s*$/, "").replace(/\s+/g, "") === UU))) && void 0 !== wU ? wU : null
+                           return null !== (se = te.find((Pe => Pe.line.trim().replace(/;\s*$/, "").replace(/\s+/g, "") === ee))) && void 0 !== se ? se : null
```

#### 2135. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23172` → after: `L23172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23172) · [Before (L23172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23172)

```diff
-                         const uU = KU.filter((UU => (0, xu.g)(UU.where) === qU && new RegExp(`\\bapi\\.${eU}\\s*\\(`).test(UU.line))),
+                         const xe = te.filter((ee => (0, Ix.f)(ee.where) === Qe && new RegExp(`\\bapi\\.${Ne}\\s*\\(`).test(ee.line))),
```

#### 2136. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23180` → after: `L23180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23180) · [Before (L23180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23180)

```diff
-                       if (0 === tU.length || !oh.test(`${zU}\n${fU}`)) return null;
+                       if (0 === de.length || !Dw.test(`${He}\n${Xe}`)) return null;
```

#### 2137. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23182` → after: `L23182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23182) · [Before (L23182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23182)

```diff
-                       if ("" === HU || (0, BD.c)(HU, aU.text)) return null;
+                       if ("" === Ve || (0, kF.e)(Ve, ue.text)) return null;
```

#### 2138. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23185` → after: `L23185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23185) · [Before (L23185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23185)

```diff
-                           if (null === eU) return `${yh(UU)} ${yh(jU)}`;
+                           if (null === Ne) return `${ow(ee)} ${ow(Pe)}`;
```

#### 2139. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23187` → after: `L23187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23187) · [Before (L23187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23187)

```diff
-                           return "" === nU ? `${eU[1]} ${yh(jU)}` : `${eU[1]} ${yh(jU)} ${nU}`
+                           return "" === Me ? `${Ne[1]} ${ow(Pe)}` : `${Ne[1]} ${ow(Pe)} ${Me}`
```

#### 2140. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23191-L23192` → after: `L23191-L23192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23191-L23192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23191-L23192) · [Before (L23191-L23192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23191-L23192)

```diff
-                         SU = `${aU.line.slice(0,RU.start)}${(0,xO.F)(DU,RU.quote)}${aU.line.slice(RU.end)}`,
-                         cU = `Change your ${/\bwelcome\b/i.test(aU.text)?`welcome message ("${Vh(aU.text)}")`:`"${Vh(aU.text)}" message in ${(0,xu.g)(aU.where)}`} so it also says "${HU}".`,
+                         je = `${ue.line.slice(0,Se.start)}${(0,fy.M)(Fe,Se.quote)}${ue.line.slice(Se.end)}`,
+                         Ke = `Change your ${/\bwelcome\b/i.test(ue.text)?`welcome message ("${Tw(ue.text)}")`:`"${Tw(ue.text)}" message in ${(0,Ix.f)(ue.where)}`} so it also says "${Ve}".`,
```

#### 2141. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23201` → after: `L23201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23201) · [Before (L23201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23201)

```diff
-                         newCode: [`${LU}${SU}`],
+                         newCode: [`${Ze}${je}`],
```

#### 2142. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23209` → after: `L23209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23209) · [Before (L23209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23209)

```diff
-                         null !== jU && null !== nU && (UU[oU] = `${jU[0]}${nU[1]}${cU}`)
+                         null !== Pe && null !== Me && (ee[ke] = `${Pe[0]}${Me[1]}${Ke}`)
```

#### 2143. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23227` → after: `L23227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23227) · [Before (L23227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23227)

```diff
-                       const [, FU, OU, pU, KU, TU] = nU, wU = (null !== (eU = jU.messages) && void 0 !== eU ? eU : []).find((UU => Yh(UU.text) === Yh(KU)));
+                       const [, qe, ye, Ye, te, le] = Me, se = (null !== (Ne = Pe.messages) && void 0 !== Ne ? Ne : []).find((ee => nw(ee.text) === nw(te)));
```

#### 2144. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23230` → after: `L23230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23230) · [Before (L23230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23230)

```diff
-                       if (0 === qU.length || (0, BD.c)(pU, wU.text)) return null;
+                       if (0 === Qe.length || (0, kF.e)(Ye, se.text)) return null;
```

#### 2145. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23232` → after: `L23232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23232) · [Before (L23232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23232)

```diff
-                         to: `${FU}${OU}hange your "${KU}" message in ${(0,xu.g)(wU.where)} so it also says "${pU}"${TU}`,
+                         to: `${qe}${ye}hange your "${te}" message in ${(0,Ix.f)(se.where)} so it also says "${Ye}"${le}`,
```

#### 2146. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23238` → after: `L23238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23238) · [Before (L23238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23238)

```diff
-                       sh = new RegExp(`\\b(?:the|your)\\s+(${[...mh,...kh].join("|")})\\s+(?:(?:\`[^\`\\n]+\`|[A-Za-z-]+)\\s+){0,2}?(?:message|line)\\b`, "gi"),
+                       Iw = new RegExp(`\\b(?:the|your)\\s+(${[...Cw,...fw].join("|")})\\s+(?:(?:\`[^\`\\n]+\`|[A-Za-z-]+)\\s+){0,2}?(?:message|line)\\b`, "gi"),
```

#### 2147. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23267` → after: `L23267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23267) · [Before (L23267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23267)

```diff
-                       const nU = null !== (eU = null === jU || void 0 === jU ? void 0 : jU.messageOrders) && void 0 !== eU ? eU : [];
+                       const Me = null !== (Ne = null === Pe || void 0 === Pe ? void 0 : Pe.messageOrders) && void 0 !== Ne ? Ne : [];
```

#### 2148. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23335` → after: `L23335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23335) · [Before (L23335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23335)

```diff
-                       return `(?:\\b${UU}s?(?:_start)?[\\s:#]*\\d+\\b|\\b\\d+\\s+${UU}s?\\b)`
+                       return `(?:\\b${ee}s?(?:_start)?[\\s:#]*\\d+\\b|\\b\\d+\\s+${ee}s?\\b)`
```

#### 2149. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23357` → after: `L23357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23357) · [Before (L23357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23357)

```diff
-                         for (const jU of (0, vO.g)(UU[FU], eU, nU)) {
+                         for (const Pe of (0, Iy.h)(ee[qe], Ne, Me)) {
```

#### 2150. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23373` → after: `L23373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23373) · [Before (L23373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23373)

```diff
-                       return "final" === UU ? "final\\s+wave" : (0, xO.h)(UU)
+                       return "final" === ee ? "final\\s+wave" : (0, fy.f)(ee)
```

#### 2151. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23380-L23383` → after: `L23380-L23383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23380-L23383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23380-L23383) · [Before (L23380-L23383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23380-L23383)

```diff
-                         pU = `[\\w'\u2019-]+${OU}`,
-                         KU = `(?:['\u2019]s)?${OU}(?:${pU}){0,${FV}}?`,
-                         TU = new RegExp(`(?:^|[^\\w-])${nU}(?![\\w-])${KU}${FU}|${FU}${KU}(?:${pU})?${nU}(?![\\w-])`, "i");
-                       return (0, xO.m)(UU).some((UU => TU.test(UU)))
+                         Ye = `[\\w'\u2019-]+${ye}`,
+                         te = `(?:['\u2019]s)?${ye}(?:${Ye}){0,${YE}}?`,
+                         le = new RegExp(`(?:^|[^\\w-])${Me}(?![\\w-])${te}${qe}|${qe}${te}(?:${Ye})?${Me}(?![\\w-])`, "i");
+                       return (0, fy.k)(ee).some((ee => le.test(ee)))
```

#### 2152. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23387-L23388` → after: `L23387-L23388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23387-L23388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23387-L23388) · [Before (L23387-L23388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23387-L23388)

```diff
-                       const eU = new RegExp(`\\b(${jU})\\s+\\d+`, "i").exec(UU);
-                       return null === eU ? jU : eU[1]
+                       const Ne = new RegExp(`\\b(${Pe})\\s+\\d+`, "i").exec(ee);
+                       return null === Ne ? Pe : Ne[1]
```

#### 2153. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23393` → after: `L23393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23393) · [Before (L23393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23393)

```diff
-                       return (null !== (jU = null === UU || void 0 === UU ? void 0 : UU.ordinals) && void 0 !== jU ? jU : []).filter((UU => /^[a-z]{3,20}$/.test(UU.thing)))
+                       return (null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.ordinals) && void 0 !== Pe ? Pe : []).filter((ee => /^[a-z]{3,20}$/.test(ee.thing)))
```

#### 2154. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23411` → after: `L23411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23411) · [Before (L23411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23411)

```diff
-                         const jU = `${TU.unit}\n${TU.n}`;
+                         const Pe = `${le.unit}\n${le.n}`;
```

#### 2155. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23414-L23416` → after: `L23414-L23416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23414-L23416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23414-L23416) · [Before (L23414-L23416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23414-L23416)

```diff
-                           wU = new RegExp(`(?:^|[^\\w-])${eV}\\s+(?:the|your)\\s+${jV}$`, "i"),
-                           qU = new RegExp(`${nU}(?![\\w-])`, "gi"),
-                           uU = "final" === TU.thing ? ` (${uV(UU,TU.unit)} ${TU.n})` : ` ${"round"===TU.unit?"in":"on"} ${uV(UU,TU.unit)} ${TU.n}`,
+                           se = new RegExp(`(?:^|[^\\w-])${qE}\\s+(?:the|your)\\s+${ME}$`, "i"),
+                           Qe = new RegExp(`${Me}(?![\\w-])`, "gi"),
+                           xe = "final" === le.thing ? ` (${LE(ee,le.unit)} ${le.n})` : ` ${"round"===le.unit?"in":"on"} ${LE(ee,le.unit)} ${le.n}`,
```

#### 2156. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23418-L23419` → after: `L23418-L23419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23418-L23419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23418-L23419) · [Before (L23418-L23419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23418-L23419)

```diff
-                           lU = new RegExp(`(?:^|[^\\d.,])${TU.n}(?!\\d|[.,]\\d)`),
-                           JU = TV(FU, OU, qU, (0, vO.k)("\\w-"));
+                           Le = new RegExp(`(?:^|[^\\d.,])${le.n}(?!\\d|[.,]\\d)`),
+                           me = QE(qe, ye, Qe, (0, Iy.m)("\\w-"));
```

#### 2157. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23426` → after: `L23426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23426) · [Before (L23426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23426)

```diff
-                         eU.has(WU) || !wU.test(fU.slice(0, aU)) || /^(?:['\u2019]s\b|-)/.test(fU.slice(tU)) || lU.test(fU.slice(HU, DU)) || AU.test(fU.slice(tU, DU)) || !nV.test(fU.slice(tU)) || (FU[WU] = `${fU.slice(0,tU)}${uU}${fU.slice(tU)}`, pU.push({
+                         Ne.has(he) || !se.test(Xe.slice(0, ue)) || /^(?:['\u2019]s\b|-)/.test(Xe.slice(de)) || Le.test(Xe.slice(Ve, Fe)) || Re.test(Xe.slice(de, Fe)) || !yE.test(Xe.slice(de)) || (qe[he] = `${Xe.slice(0,de)}${xe}${Xe.slice(de)}`, Ye.push({
```

#### 2158. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23428` → after: `L23428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23428) · [Before (L23428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23428)

```diff
-                           text: `${fU.slice(aU,tU)}${uU}`
+                           text: `${Xe.slice(ue,de)}${xe}`
```

#### 2159. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23432` → after: `L23432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23432) · [Before (L23432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23432)

```diff
-                         markdown: 0 === pU.length ? UU : FU.join("\n"),
+                         markdown: 0 === Ye.length ? ee : qe.join("\n"),
```

#### 2160. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23471` → after: `L23471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23471) · [Before (L23471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23471)

```diff
-                         sections: UU.sections.map(((UU, jU) => qU[jU + 1] === UU.markdown ? UU : {
+                         sections: ee.sections.map(((ee, Pe) => Qe[Pe + 1] === ee.markdown ? ee : {
```

#### 2161. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23481` → after: `L23481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23481) · [Before (L23481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23481)

```diff
-                         FU = null !== (eU = null === UU || void 0 === UU ? void 0 : UU.ordinals) && void 0 !== eU ? eU : [],
+                         qe = null !== (Ne = null === ee || void 0 === ee ? void 0 : ee.ordinals) && void 0 !== Ne ? Ne : [],
```

#### 2162. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23487` → after: `L23487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23487) · [Before (L23487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23487)

```diff
-                           return `${jU}\n${eU}`
+                           return `${Pe}\n${Ne}`
```

#### 2163. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23501` → after: `L23501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23501) · [Before (L23501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23501)

```diff
-                         })).filter((UU => "final" !== UU)), qU = wU.includes("boss") ? "boss" : null !== (pU = wU[0]) && void 0 !== pU ? pU : null;
+                         })).filter((ee => "final" !== ee)), Qe = se.includes("boss") ? "boss" : null !== (Ye = se[0]) && void 0 !== Ye ? Ye : null;
```

#### 2164. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23510` → after: `L23510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23510) · [Before (L23510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23510)

```diff
-                           const eU = TU ? `${jU("your last")} ${UU}, ${jU("with the")} ${qU}` : `${jU("your")} ${qU} ${UU}`;
+                           const Ne = le ? `${Pe("your last")} ${ee}, ${Pe("with the")} ${Qe}` : `${Pe("your")} ${Qe} ${ee}`;
```

#### 2165. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23516-L23517` → after: `L23516-L23517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23516-L23517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23516-L23517) · [Before (L23516-L23517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23516-L23517)

```diff
-                           paren: `${jU("your last")} ${UU}`,
-                           inline: `${jU("your last")} ${UU}`
+                           paren: `${Pe("your last")} ${ee}`,
+                           inline: `${Pe("your last")} ${ee}`
```

#### 2166. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23525-L23526` → after: `L23525-L23526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23525-L23526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23525-L23526) · [Before (L23525-L23526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23525-L23526)

```diff
-                       return 0 === jU.size ? [...UU] : UU.map((UU => "string" !== typeof UU ? UU : UU.replace(/\b(wave|level|round|stage)\s+(\d+)\b(?![\d.,]\d)(\s*\(|\s*\u2192)?/gi, ((UU, nU, FU, OU) => {
-                         const pU = `${nU.toLowerCase()}\n${FU}`,
+                       return 0 === Pe.size ? [...ee] : ee.map((ee => "string" !== typeof ee ? ee : ee.replace(/\b(wave|level|round|stage)\s+(\d+)\b(?![\d.,]\d)(\s*\(|\s*\u2192)?/gi, ((ee, Me, qe, ye) => {
+                         const Ye = `${Me.toLowerCase()}\n${qe}`,
```

#### 2167. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23528` → after: `L23528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23528) · [Before (L23528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23528)

```diff
-                         return void 0 === KU || eU.has(pU) || null !== OU && void 0 !== OU && OU.includes("\u2192") ? UU : (eU.add(pU), void 0 === OU ? `${nU} ${FU} (${KU.paren})` : `${nU} ${FU}, ${KU.inline}${OU}`)
+                         return void 0 === te || Ne.has(Ye) || null !== ye && void 0 !== ye && ye.includes("\u2192") ? ee : (Ne.add(Ye), void 0 === ye ? `${Me} ${qe} (${te.paren})` : `${Me} ${qe}, ${te.inline}${ye}`)
```

#### 2168. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23563` → after: `L23563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23563) · [Before (L23563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23563)

```diff
-                         keep: (0, vO.h)(/\b(?:iron|items?|mobs?|blocks?|ores?|loot|chests?|resources?|gold)\s+$/i),
+                         keep: (0, Iy.l)(/\b(?:iron|items?|mobs?|blocks?|ores?|loot|chests?|resources?|gold)\s+$/i),
```

#### 2169. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23623-L23624` → after: `L23623-L23624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23623-L23624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23623-L23624) · [Before (L23623-L23624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23623-L23624)

```diff
-                       const eU = (0, xO.h)(jU);
-                       return new RegExp(`\\b(?:from|is|currently|now)\\s+${eU}(?![\\d.,]*\\d)|(?:^|[^\\d.,])${eU}(?:\\s*(?:seconds?|secs?|ms|milliseconds?|coins|gold))?\\s*(?:to|->|\u2192)\\s*\\d`, "i").test(UU.replace(/(\d),(?=\d{3}\b)/g, "$1"))
+                       const Ne = (0, fy.f)(Pe);
+                       return new RegExp(`\\b(?:from|is|currently|now)\\s+${Ne}(?![\\d.,]*\\d)|(?:^|[^\\d.,])${Ne}(?:\\s*(?:seconds?|secs?|ms|milliseconds?|coins|gold))?\\s*(?:to|->|\u2192)\\s*\\d`, "i").test(ee.replace(/(\d),(?=\d{3}\b)/g, "$1"))
```

#### 2170. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23629` → after: `L23629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23629) · [Before (L23629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23629)

```diff
-                       return new RegExp(`(?:^|\\W)${(0,xO.h)(jU)}(?![\\w])`).test(UU)
+                       return new RegExp(`(?:^|\\W)${(0,fy.f)(Pe)}(?![\\w])`).test(ee)
```

#### 2171. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23665` → after: `L23665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23665) · [Before (L23665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23665)

```diff
-                         } = wU[0], AU = qU.split(".").pop(), lU = /(?:ms|millis?)$/i.test(AU) || /\*\s*1000$/.test(uU) ? XG(/ms$/i.test(AU) ? AU : `${AU}_MS`, uU.trim()) : null, JU = null === lU ? null : /^[\d.]+/.exec(lU)[0];
+                         } = se[0], Re = Qe.split(".").pop(), Le = /(?:ms|millis?)$/i.test(Re) || /\*\s*1000$/.test(xe) ? kU(/ms$/i.test(Re) ? Re : `${Re}_MS`, xe.trim()) : null, me = null === Le ? null : /^[\d.]+/.exec(Le)[0];
```

#### 2172. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23676` → after: `L23676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23676) · [Before (L23676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23676)

```diff
-                             return `${UU} (\`${qU}${OU?"":` = ${uU.trim()}${null===lU?"":` // ${lU}`}`}\`)`
+                             return `${ee} (\`${Qe}${ye?"":` = ${xe.trim()}${null===Le?"":` // ${Le}`}`}\`)`
```

#### 2173. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23687` → after: `L23687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23687) · [Before (L23687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23687)

```diff
-                         const nU = null !== (eU = UU.calls) && void 0 !== eU ? eU : null;
+                         const Me = null !== (Ne = ee.calls) && void 0 !== Ne ? Ne : null;
```

#### 2174. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23759` → after: `L23759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23759) · [Before (L23759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23759)

```diff
-                           phrase: new RegExp(`\\b(?:the|your|their|a|an)\\s+(?:(?:free|starter|starting)\\s+)?${UU}\\b(?!\\s*-)`, "i"),
+                           phrase: new RegExp(`\\b(?:the|your|their|a|an)\\s+(?:(?:free|starter|starting)\\s+)?${ee}\\b(?!\\s*-)`, "i"),
```

#### 2175. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23769` → after: `L23769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23769) · [Before (L23769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23769)

```diff
-                             return [/^[A-Z]/.test(nU) ? `${wU[0].toUpperCase()}${wU.slice(1)}` : wU, ...FU, OU].join(" ")
+                             return [/^[A-Z]/.test(Me) ? `${se[0].toUpperCase()}${se.slice(1)}` : se, ...qe, ye].join(" ")
```

#### 2176. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23791` → after: `L23791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23791) · [Before (L23791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23791)

```diff
-                           return [`\`${jU}\``, `${jU}:`, `"${jU}"`, `${jU} event`]
+                           return [`\`${Pe}\``, `${Pe}:`, `"${Pe}"`, `${Pe} event`]
```

#### 2177. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23799` → after: `L23799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23799) · [Before (L23799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23799)

```diff
-                         rewrite: UU => `${UU} (logged as \`${pU}\`)`
+                         rewrite: ee => `${ee} (logged as \`${Ye}\`)`
```

#### 2178. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23807` → after: `L23807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23807) · [Before (L23807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23807)

```diff
-                         rewrite: UU => `${UU} (logged as \`${KU}\`)`
+                         rewrite: ee => `${ee} (logged as \`${te}\`)`
```

#### 2179. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23827` → after: `L23827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23827) · [Before (L23827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23827)

```diff
-                             return jU.includes(nU) ? `${eU} (logged as \`${UU}: ${nU}\`)` : null
+                             return Pe.includes(Me) ? `${Ne} (logged as \`${ee}: ${Me}\`)` : null
```

#### 2180. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23836` → after: `L23836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23836) · [Before (L23836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23836)

```diff
-                       for (const nU of (0, vO.g)(UU, new RegExp(jU.phrase.source, "gi"), jU.keep)) {
+                       for (const Me of (0, Iy.h)(ee, new RegExp(Pe.phrase.source, "gi"), Pe.keep)) {
```

#### 2181. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23845` → after: `L23845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23845) · [Before (L23845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23845)

```diff
-                         if (null !== KU && KU !== nU[0]) return `${UU.slice(0,FU)}${KU}${UU.slice(OU)}`
+                         if (null !== te && te !== Me[0]) return `${ee.slice(0,qe)}${te}${ee.slice(ye)}`
```

#### 2182. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23896-L23900` → after: `L23896-L23900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23896-L23900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23896-L23900) · [Before (L23896-L23900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23896-L23900)

```diff
-                       GV = new RegExp(String.raw`(${IV})\s*,\s*(${IV})\s*,\s*(${IV})(?![\w.])`, "g"),
-                       hV = (0, vO.k)("\\w."),
-                       VV = new RegExp(String.raw`(\bapi\s*\.\s*setPosition\s*\(\s*[A-Za-z_$][\w$.[\]]*\s*,\s*)(\[\s*)?(${IV}|x)(\s*,\s*)(${IV}|y)(\s*,\s*)(${IV}|z)(\s*\]?\s*\))`, "g"),
-                       yV = new RegExp(String.raw`(\bapi\s*\.\s*setBlock\s*\(\s*)(\[\s*)?(${IV}|x)(\s*,\s*)(${IV}|y)(\s*,\s*)(${IV}|z)(\s*\]?\s*,)`, "g"),
-                       iV = new RegExp(String.raw`^(.*?)\breturn\s*\[\s*(${IV})\s*,\s*(${IV})\s*,\s*(${IV})\s*\]`),
+                       EE = new RegExp(String.raw`(${wE})\s*,\s*(${wE})\s*,\s*(${wE})(?![\w.])`, "g"),
+                       TE = (0, Iy.m)("\\w."),
+                       oE = new RegExp(String.raw`(\bapi\s*\.\s*setPosition\s*\(\s*[A-Za-z_$][\w$.[\]]*\s*,\s*)(\[\s*)?(${wE}|x)(\s*,\s*)(${wE}|y)(\s*,\s*)(${wE}|z)(\s*\]?\s*\))`, "g"),
+                       gE = new RegExp(String.raw`(\bapi\s*\.\s*setBlock\s*\(\s*)(\[\s*)?(${wE}|x)(\s*,\s*)(${wE}|y)(\s*,\s*)(${wE}|z)(\s*\]?\s*,)`, "g"),
+                       GE = new RegExp(String.raw`^(.*?)\breturn\s*\[\s*(${wE})\s*,\s*(${wE})\s*,\s*(${wE})\s*\]`),
```

#### 2183. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23932` → after: `L23932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23932) · [Before (L23932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23932)

```diff
-                             const OU = null !== (FU = eU.get(UU)) && void 0 !== FU ? FU : new Map;
+                             const ye = null !== (qe = Ne.get(ee)) && void 0 !== qe ? qe : new Map;
```

#### 2184. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23947` → after: `L23947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23947) · [Before (L23947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23947)

```diff
-                           for (const OU of [...UU.callbacks, ...null !== (eU = UU.functions) && void 0 !== eU ? eU : []]) {
+                           for (const ye of [...ee.callbacks, ...null !== (Ne = ee.functions) && void 0 !== Ne ? Ne : []]) {
```

#### 2185. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23970` → after: `L23970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23970) · [Before (L23970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23970)

```diff
-                             of [...null !== (nU = UU.messages) && void 0 !== nU ? nU : [], ...null !== (FU = UU.calls) && void 0 !== FU ? FU : []]) {
+                             of [...null !== (Me = ee.messages) && void 0 !== Me ? Me : [], ...null !== (qe = ee.calls) && void 0 !== qe ? qe : []]) {
```

#### 2186. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23979` → after: `L23979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23979) · [Before (L23979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23979)

```diff
-                             text: `${OU.name} = ${OU.value}`,
+                             text: `${ye.name} = ${ye.value}`,
```

#### 2187. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23989` → after: `L23989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23989) · [Before (L23989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23989)

```diff
-                         for (const nU of (0, vO.g)(FU, GV, hV)) jU.add(PV([nU[1], nU[2], nU[3]]));
+                         for (const Me of (0, Iy.h)(qe, EE, TE)) Pe.add(eT([Me[1], Me[2], Me[3]]));
```

#### 2188. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23995` → after: `L23995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23995) · [Before (L23995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23995)

```diff
-                             test: `${null!==pU&&void 0!==pU?pU:""} ${FU.slice(0,UU.index)}`,
+                             test: `${null!==Ye&&void 0!==Ye?Ye:""} ${qe.slice(0,ee.index)}`,
```

#### 2189. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L23999` → after: `L23999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R23999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L23999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L23999) · [Before (L23999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L23999)

```diff
-                             test: `${null!==pU&&void 0!==pU?pU:""} ${eU[1]}`,
+                             test: `${null!==Ye&&void 0!==Ye?Ye:""} ${Ne[1]}`,
```

#### 2190. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24005` → after: `L24005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24005) · [Before (L24005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24005)

```diff
-                         nU(wU ? vV(TU.test, !1) : null !== qU && void 0 !== qU ? qU : vV(OU, !1), TU.position, OU)
+                         Me(se ? bE(le.test, !1) : null !== Qe && void 0 !== Qe ? Qe : bE(ye, !1), le.position, ye)
```

#### 2191. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24023-L24025` → after: `L24023-L24025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24023-L24025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24023-L24025) · [Before (L24023-L24025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24023-L24025)

```diff
-                             if (null === UU || "" === UU[1] || !new RegExp(`^${IV}$`).test(pU)) continue;
-                             const KU = null !== (nU = jU.get(UU[1])) && void 0 !== nU ? nU : {};
-                             KU[UU[2].toLowerCase()] = pU, jU.set(UU[1], KU), eU.set(UU[1], [...null !== (FU = eU.get(UU[1])) && void 0 !== FU ? FU : [], OU])
+                             if (null === ee || "" === ee[1] || !new RegExp(`^${wE}$`).test(Ye)) continue;
+                             const te = null !== (Me = Pe.get(ee[1])) && void 0 !== Me ? Me : {};
+                             te[ee[2].toLowerCase()] = Ye, Pe.set(ee[1], te), Ne.set(ee[1], [...null !== (qe = Ne.get(ee[1])) && void 0 !== qe ? qe : [], ye])
```

#### 2192. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24058-L24060` → after: `L24058-L24060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24058-L24060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24058-L24060) · [Before (L24058-L24060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24058-L24060)

```diff
-                       if (new RegExp(String.raw`\b(?:const|let|var)\s+(?:\[[^\]]*\b${UU}\b|\{[^}]*\b${UU}\b|${UU}\b)|\(([^()]*\b)?${UU}\b[^()]*\)\s*=>`).test(jU)) return !0;
-                       const TU = new Set(null !== (FU = eU.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== FU ? FU : []),
-                         wU = [...null !== (OU = nU.messages) && void 0 !== OU ? OU : [], ...null !== (pU = nU.calls) && void 0 !== pU ? pU : []].flatMap((UU => {
+                       if (new RegExp(String.raw`\b(?:const|let|var)\s+(?:\[[^\]]*\b${ee}\b|\{[^}]*\b${ee}\b|${ee}\b)|\(([^()]*\b)?${ee}\b[^()]*\)\s*=>`).test(Pe)) return !0;
+                       const le = new Set(null !== (qe = Ne.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== qe ? qe : []),
+                         se = [...null !== (ye = Me.messages) && void 0 !== ye ? ye : [], ...null !== (Ye = Me.calls) && void 0 !== Ye ? Ye : []].flatMap((ee => {
```

#### 2193. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24067` → after: `L24067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24067) · [Before (L24067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24067)

```diff
-                       return [...nU.callbacks, ...null !== (KU = nU.functions) && void 0 !== KU ? KU : []].some((jU => {
+                       return [...Me.callbacks, ...null !== (te = Me.functions) && void 0 !== te ? te : []].some((Pe => {
```

#### 2194. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24069` → after: `L24069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24069) · [Before (L24069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24069)

```diff
-                         return (TU.has(jU.name) || wU.includes(jU.name)) && ((null !== (eU = jU.params) && void 0 !== eU ? eU : []).includes(UU) || (null !== (nU = null === (FU = jU.body) || void 0 === FU ? void 0 : FU.locals) && void 0 !== nU ? nU : []).includes(UU))
+                         return (le.has(Pe.name) || se.includes(Pe.name)) && ((null !== (Ne = Pe.params) && void 0 !== Ne ? Ne : []).includes(ee) || (null !== (Me = null === (qe = Pe.body) || void 0 === qe ? void 0 : qe.locals) && void 0 !== Me ? Me : []).includes(ee))
```

#### 2195. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24097` → after: `L24097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24097) · [Before (L24097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24097)

```diff
-                         const eU = [...UU.matchAll(new RegExp(String.raw`\b${cI}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "gi"))].flatMap((UU => {
+                         const Ne = [...ee.matchAll(new RegExp(String.raw`\b${jn}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "gi"))].flatMap((ee => {
```

#### 2196. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24125` → after: `L24125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24125) · [Before (L24125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24125)

```diff
-                       for (const zU of null !== (JU = null === FU || void 0 === FU ? void 0 : FU.codeLines) && void 0 !== JU ? JU : []) {
+                       for (const He of null !== (me = null === qe || void 0 === qe ? void 0 : qe.codeLines) && void 0 !== me ? me : []) {
```

#### 2197. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24127` → after: `L24127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24127) · [Before (L24127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24127)

```diff
-                         for (const UU of (0, vO.g)(zU, GV, hV)) KU.add(PV([UU[1], UU[2], UU[3]]))
+                         for (const ee of (0, Iy.h)(He, EE, TE)) te.add(eT([ee[1], ee[2], ee[3]]))
```

#### 2198. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24146-L24149` → after: `L24146-L24149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24146-L24149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24146-L24149) · [Before (L24146-L24149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24146-L24149)

```diff
-                       const FU = new RegExp(String.raw`\bthe\s+(?:${nU.join("|")})\b`, "gi");
-                       return UU.replace(jU ? xV : MV, (UU => UU.replace(FU, (UU => {
-                         const jU = `the ${eU}`;
-                         return UU === UU.toUpperCase() ? jU.toUpperCase() : /^The/.test(UU) ? `T${jU.slice(1)}` : jU
+                       const qe = new RegExp(String.raw`\bthe\s+(?:${Me.join("|")})\b`, "gi");
+                       return ee.replace(Pe ? aE : cE, (ee => ee.replace(qe, (ee => {
+                         const Pe = `the ${Ne}`;
+                         return ee === ee.toUpperCase() ? Pe.toUpperCase() : /^The/.test(ee) ? `T${Pe.slice(1)}` : Pe
```

#### 2199. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24183` → after: `L24183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24183) · [Before (L24183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24183)

```diff
-                         WU = ny(AU.code, null !== (FU = AU.where) && void 0 !== FU ? FU : "", lU, jU, eU, nU, OU);
+                         he = yT(Re.code, null !== (qe = Re.where) && void 0 !== qe ? qe : "", Le, Pe, Ne, Me, ye);
```

#### 2200. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24189` → after: `L24189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24189) · [Before (L24189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24189)

```diff
-                           return `${arguments.length<=1?void 0:arguments[1]}${null!==(jU=arguments.length<=2?void 0:arguments[2])&&void 0!==jU?jU:""}${eU}${arguments.length<=4?void 0:arguments[4]}${nU}${arguments.length<=6?void 0:arguments[6]}${FU}${arguments.length<=8?void 0:arg … [truncated]
+                           return `${arguments.length<=1?void 0:arguments[1]}${null!==(Pe=arguments.length<=2?void 0:arguments[2])&&void 0!==Pe?Pe:""}${Ne}${arguments.length<=4?void 0:arguments[4]}${Me}${arguments.length<=6?void 0:arguments[6]}${qe}${arguments.length<=8?void 0:arg … [truncated]
```

#### 2201. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24210` → after: `L24210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24210) · [Before (L24210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24210)

```diff
-                         const UU = [...jU.playerText, ...(null !== (zU = jU.messages) && void 0 !== zU ? zU : []).map((UU => {
+                         const ee = [...Pe.playerText, ...(null !== (He = Pe.messages) && void 0 !== He ? He : []).map((ee => {
```

#### 2202. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24215-L24216` → after: `L24215-L24216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24215-L24216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24215-L24216) · [Before (L24215-L24216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24215-L24216)

```diff
-                           })), null !== (fU = null === eU || void 0 === eU ? void 0 : eU.gameText) && void 0 !== fU ? fU : ""].join("\n"),
-                           nU = ["exit", "finish line", "finish"].filter((jU => !new RegExp(`\\b${jU.split(" ")[0]}`, "i").test(UU)));
+                           })), null !== (Xe = null === Ne || void 0 === Ne ? void 0 : Ne.gameText) && void 0 !== Xe ? Xe : ""].join("\n"),
+                           Me = ["exit", "finish line", "finish"].filter((Pe => !new RegExp(`\\b${Pe.split(" ")[0]}`, "i").test(ee)));
```

#### 2203. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24226` → after: `L24226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24226) · [Before (L24226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24226)

```diff
-                       return 0 === JU.length ? pU : {
+                       return 0 === me.length ? Ye : {
```

#### 2204. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24231` → after: `L24231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24231) · [Before (L24231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24231)

```diff
-                     const py = (0, vO.k)("\\w");
+                     const lT = (0, Iy.m)("\\w");
```

#### 2205. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24247-L24251` → after: `L24247-L24251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24247-L24251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24247-L24251) · [Before (L24247-L24251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24247-L24251)

```diff
-                         KU = null !== pU && pU.length >= 3 && !/^-?\d+$/.test(pU) ? pU : null,
-                         TU = [...new Set([UU, FU, ...null === KU ? [] : [KU, KU.replace(/_/g, " ")]])].sort(((UU, jU) => jU.length - UU.length)).map(xO.h),
-                         wU = null !== (jU = null === (eU = /(?:^|\s|:)(-?\d+)$/.exec(UU)) || void 0 === eU ? void 0 : eU[1]) && void 0 !== jU ? jU : null,
-                         qU = null === wU ? "" : `|([A-Za-z][\\w-]*)\\s+${(0,xO.h)(wU)}(?![\\w]|\\.\\d)`,
-                         uU = `(${TU.join("|")})(?![\\w])${qU}`,
+                         te = null !== Ye && Ye.length >= 3 && !/^-?\d+$/.test(Ye) ? Ye : null,
+                         le = [...new Set([ee, qe, ...null === te ? [] : [te, te.replace(/_/g, " ")]])].sort(((ee, Pe) => Pe.length - ee.length)).map(fy.f),
+                         se = null !== (Pe = null === (Ne = /(?:^|\s|:)(-?\d+)$/.exec(ee)) || void 0 === Ne ? void 0 : Ne[1]) && void 0 !== Pe ? Pe : null,
+                         Qe = null === se ? "" : `|([A-Za-z][\\w-]*)\\s+${(0,fy.f)(se)}(?![\\w]|\\.\\d)`,
+                         xe = `(${le.join("|")})(?![\\w])${Qe}`,
```

#### 2206. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24256-L24258` → after: `L24256-L24258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24256-L24258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24256-L24258) · [Before (L24256-L24258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24256-L24258)

```diff
-                           parts: (0, xO.v)(UU),
-                           atStart: new RegExp(`^(?:${uU})`, "i"),
-                           anywhere: new RegExp(`(?:${uU})`, "gi")
+                           parts: (0, fy.A)(ee),
+                           atStart: new RegExp(`^(?:${xe})`, "i"),
+                           anywhere: new RegExp(`(?:${xe})`, "gi")
```

#### 2207. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24291` → after: `L24291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24291) · [Before (L24291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24291)

```diff
-                       for (const eU of (0, vO.g)(UU, jU.anywhere, py)) {
+                       for (const Ne of (0, Iy.h)(ee, Pe.anywhere, lT)) {
```

#### 2208. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24312` → after: `L24312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24312) · [Before (L24312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24312)

```diff
-                       return [UU, ...jU.flowSteps].some((jU => jU.from === UU.from && (0, xO.v)(jU.to).some((UU => wy.test(UU)))))
+                       return [ee, ...Pe.flowSteps].some((Pe => Pe.from === ee.from && (0, fy.A)(Pe.to).some((ee => xT.test(ee)))))
```

#### 2209. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24321` → after: `L24321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24321) · [Before (L24321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24321)

```diff
-                       for (const eU of (0, vO.g)(UU, fy, (0, vO.k)("\\w.,"))) {
+                       for (const Ne of (0, Iy.h)(ee, VT, (0, Iy.m)("\\w.,"))) {
```

#### 2210. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24358` → after: `L24358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24358) · [Before (L24358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24358)

```diff
-                       }(jU, UU)))))) && void 0 !== FU ? FU : null : 1 === eU.length && cy.test(jU) ? eU[0] : null
+                       }(Pe, ee)))))) && void 0 !== qe ? qe : null : 1 === Ne.length && WT.test(Pe) ? Ne[0] : null
```

#### 2211. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24391` → after: `L24391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24391) · [Before (L24391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24391)

```diff
-                       return null !== jU.word && null !== UU.number && Ay(jU.word, UU) ? `${jU.word} ${UU.number}` : jU.isValue && null !== UU.value ? UU.value : UU.plain
+                       return null !== Pe.word && null !== ee.number && mT(Pe.word, ee) ? `${Pe.word} ${ee.number}` : Pe.isValue && null !== ee.value ? ee.value : ee.plain
```

#### 2212. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24404` → after: `L24404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24404) · [Before (L24404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24404)

```diff
-                       const pU = null === jU.to.number ? null : new RegExp(`^${(0,xO.h)(jU.to.number)}(?![\\w]|\\.\\d)`).exec(FU);
+                       const Ye = null === Pe.to.number ? null : new RegExp(`^${(0,fy.f)(Pe.to.number)}(?![\\w]|\\.\\d)`).exec(qe);
```

#### 2213. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24458` → after: `L24458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24458) · [Before (L24458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24458)

```diff
-                           ZU = null !== (TU = null !== (wU = Ny(BU, HU, EU)) && void 0 !== wU ? wU : Ny(BU, HU, gy(EU, NU))) && void 0 !== TU ? TU : XU && 1 === EU.length && 0 === Ry(BU).length ? EU[0] : null;
+                           ve = null !== (le = null !== (se = kT(Je, Ve, De)) && void 0 !== se ? se : kT(Je, Ve, rT(De, ze))) && void 0 !== le ? le : We && 1 === De.length && 0 === jT(Je).length ? De[0] : null;
```

#### 2214. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24468-L24469` → after: `L24468-L24469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24468-L24469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24468-L24469) · [Before (L24468-L24469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24468-L24469)

```diff
-                         })), IU = hy(Gy(null === JU || void 0 === JU ? void 0 : JU.toLowerCase(), WU, aU), nU), GU = fU + lU.indexOf(aU) - (null !== (qU = null === RU || void 0 === RU || null === (uU = RU[1]) || void 0 === uU ? void 0 : uU.length) && void 0 !== qU ? qU : 0);
-                         let hU = `${IU} `,
+                         })), ne = TT(ET(null === me || void 0 === me ? void 0 : me.toLowerCase(), he, ue), Me), Ue = Xe + Le.indexOf(ue) - (null !== (Qe = null === Se || void 0 === Se || null === (xe = Se[1]) || void 0 === xe ? void 0 : xe.length) && void 0 !== Qe ? Qe : 0);
+                         let we = `${ne} `,
```

#### 2215. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24472` → after: `L24472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24472) · [Before (L24472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24472)

```diff
-                         if (null !== YU) hU = `${IU} ${YU.text} after ${cU.slice(0,rU.length)}`, VU = tU + SU.length + rU.length + YU.length, yU = VU;
+                         if (null !== Ae) we = `${ne} ${Ae.text} after ${Ke.slice(0,pe.length)}`, Ee = de + je.length + pe.length + Ae.length, Te = Ee;
```

#### 2216. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24479` → after: `L24479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24479) · [Before (L24479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24479)

```diff
-                             hU = `${IU} ${jU.slice(eU[0].length,eU[0].length+nU.length)} after ${UU}`, VU = tU + UU.length + eU[0].length + nU.length, yU = VU
+                             we = `${ne} ${Pe.slice(Ne[0].length,Ne[0].length+Me.length)} after ${ee}`, Ee = de + ee.length + Ne[0].length + Me.length, Te = Ee
```

#### 2217. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24482` → after: `L24482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24482) · [Before (L24482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24482)

```diff
-                             hU = `${IU} ${/^[a-z][a-z_]*$/.test(UU)&&new RegExp(`\\bthe\\s+${(0,xO.h)(UU)}\\b`,"i").test(BU)?"the ":""}${UU} after `, VU = tU
+                             we = `${ne} ${/^[a-z][a-z_]*$/.test(ee)&&new RegExp(`\\bthe\\s+${(0,fy.f)(ee)}\\b`,"i").test(Je)?"the ":""}${ee} after `, Ee = de
```

#### 2218. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24508` → after: `L24508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24508) · [Before (L24508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24508)

```diff
-                             RU = null === tU ? Ny(aU, fU, HU) : null !== (TU = jU.find((UU => DU.some((jU => Sy(jU, UU)))))) && void 0 !== TU ? TU : null;
+                             Se = null === de ? kT(ue, Xe, Ve) : null !== (le = Pe.find((ee => Fe.some((Pe => zT(Pe, ee)))))) && void 0 !== le ? le : null;
```

#### 2219. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24511-L24513` → after: `L24511-L24513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24511-L24513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24511-L24513) · [Before (L24511-L24513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24511-L24513)

```diff
-                             SU = /[_:]/.test(RU.to.plain) ? `\`${RU.step.to}\`` : RU.to.plain,
-                             cU = `${hy(Gy(void 0,void 0,lU),nU)} ${null===LU?SU:Vy(RU.to,LU)}`,
-                             NU = JU - (null !== (wU = null === tU || void 0 === tU || null === (qU = tU[1]) || void 0 === qU ? void 0 : qU.length) && void 0 !== wU ? wU : 0);
+                             je = /[_:]/.test(Se.to.plain) ? `\`${Se.step.to}\`` : Se.to.plain,
+                             Ke = `${TT(ET(void 0,void 0,Le),Me)} ${null===Ze?je:oT(Se.to,Ze)}`,
+                             ze = me - (null !== (se = null === de || void 0 === de || null === (Qe = de[1]) || void 0 === Qe ? void 0 : Qe.length) && void 0 !== se ? se : 0);
```

#### 2220. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24525` → after: `L24525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24525) · [Before (L24525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24525)

```diff
-                         const eU = (0, vO.g)(UU, jU.from.anywhere, py).at(-1);
+                         const Ne = (0, Iy.h)(ee, Pe.from.anywhere, lT).at(-1);
```

#### 2221. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24575` → after: `L24575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24575) · [Before (L24575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24575)

```diff
-                       const jU = (0, xO.l)(UU, xy - 1),
+                       const Pe = (0, fy.i)(ee, aT - 1),
```

#### 2222. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24577` → after: `L24577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24577) · [Before (L24577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24577)

```diff
-                       return `${(eU>xy/2?jU.slice(0,eU):jU).replace(/[\s,.;:!?-]+$/,"")}\u2026`
+                       return `${(Ne>aT/2?Pe.slice(0,Ne):Pe).replace(/[\s,.;:!?-]+$/,"")}\u2026`
```

#### 2223. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24601` → after: `L24601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24601) · [Before (L24601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24601)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:(?:at|on|for|in|during)\s+(?:the\s+(?:start|beginning)\s+of\s+)?|(?:when|as)\s+)wave(?:_start)?\s*:?\s*(\d{1,3})${dy}(?:\s+(?:starts|begins|start|begin))?|(?:when|as)\s+(?:a|each|every|the)\s+(?:new\s+)?wa … [truncated]
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:(?:at|on|for|in|during)\s+(?:the\s+(?:start|beginning)\s+of\s+)?|(?:when|as)\s+)wave(?:_start)?\s*:?\s*(\d{1,3})${Po}(?:\s+(?:starts|begins|start|begin))?|(?:when|as)\s+(?:a|each|every|the)\s+(?:new\s+)?wa … [truncated]
```

#### 2224. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24613` → after: `L24613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24613) · [Before (L24613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24613)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:at|on|after|upon)\s+(?:reaching\s+|saving\s+)?|when\s+${Py}?(?:reach(?:es)?|saves?|gets?\s+to)\s+)(?:the\s+)?checkpoint\s*:?\s*(\d{1,3})${dy}(?!\w)\s*`, "i"),
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:at|on|after|upon)\s+(?:reaching\s+|saving\s+)?|when\s+${eo}?(?:reach(?:es)?|saves?|gets?\s+to)\s+)(?:the\s+)?checkpoint\s*:?\s*(\d{1,3})${Po}(?!\w)\s*`, "i"),
```

#### 2225. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24625` → after: `L24625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24625) · [Before (L24625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24625)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${Py}(?:dies|die)|(?:on|after|upon)\s+(?:each\s+|every\s+|a\s+|their\s+)?death|after\s+(?:they\s+)?(?:die|dying)|each\s+time\s+${Py}dies?)(?!\w)\s*`, "i"),
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${eo}(?:dies|die)|(?:on|after|upon)\s+(?:each\s+|every\s+|a\s+|their\s+)?death|after\s+(?:they\s+)?(?:die|dying)|each\s+time\s+${eo}dies?)(?!\w)\s*`, "i"),
```

#### 2226. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24638` → after: `L24638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24638) · [Before (L24638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24638)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:on|after|for)\s+(?:each|every|a)\s+kill|when\s+${Py}(?:gets?\s+a\s+kill|kills?\s+(?:someone|another\s+player|a\s+player)))(?!\w)\s*`, "i"),
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:on|after|for)\s+(?:each|every|a)\s+kill|when\s+${eo}(?:gets?\s+a\s+kill|kills?\s+(?:someone|another\s+player|a\s+player)))(?!\w)\s*`, "i"),
```

#### 2227. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24650` → after: `L24650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24650) · [Before (L24650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24650)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${Py}(?:wins?|finish(?:es)?|escapes?)|(?:on|after|at)\s+(?:the\s+)?(?:win|finish(?:\s+line)?|victory))(?!\w)\s*`, "i"),
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${eo}(?:wins?|finish(?:es)?|escapes?)|(?:on|after|at)\s+(?:the\s+)?(?:win|finish(?:\s+line)?|victory))(?!\w)\s*`, "i"),
```

#### 2228. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24662` → after: `L24662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24662) · [Before (L24662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24662)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${Py}(?:buys?|purchases?)\s+(?:something|anything|an\s+item)|(?:on|after)\s+(?:each\s+|every\s+|a\s+)?(?:purchase|buying))(?!\w)\s*`, "i"),
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${eo}(?:buys?|purchases?)\s+(?:something|anything|an\s+item)|(?:on|after)\s+(?:each\s+|every\s+|a\s+)?(?:purchase|buying))(?!\w)\s*`, "i"),
```

#### 2229. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24671-L24672` → after: `L24671-L24672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24671-L24672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24671-L24672) · [Before (L24671-L24672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24671-L24672)

```diff
-                       const jU = (0, xu.l)(UU);
-                       return /[|&?=<>!,]/.test(jU) ? `(${jU})` : jU
+                       const Pe = (0, Ix.h)(ee);
+                       return /[|&?=<>!,]/.test(Pe) ? `(${Pe})` : Pe
```

#### 2230. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24677-L24678` → after: `L24677-L24678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24677-L24678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24677-L24678) · [Before (L24677-L24678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24677-L24678)

```diff
-                       const OU = (0, xu.l)(UU);
-                       return null !== (jU = null !== (eU = null === (nU = /^(.+)\.toString\(\)$/.exec(OU)) || void 0 === nU ? void 0 : nU[1]) && void 0 !== eU ? eU : null === (FU = /^String\((.+)\)$/.exec(OU)) || void 0 === FU ? void 0 : FU[1]) && void 0 !== jU ? jU : UU
+                       const ye = (0, Ix.h)(ee);
+                       return null !== (Pe = null !== (Ne = null === (Me = /^(.+)\.toString\(\)$/.exec(ye)) || void 0 === Me ? void 0 : Me[1]) && void 0 !== Ne ? Ne : null === (qe = /^String\((.+)\)$/.exec(ye)) || void 0 === qe ? void 0 : qe[1]) && void 0 !== Pe ? Pe : ee
```

#### 2231. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24682` → after: `L24682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24682) · [Before (L24682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24682)

```diff
-                       return (0, xu.l)(UU).replace(/\s+/g, "")
+                       return (0, Ix.h)(ee).replace(/\s+/g, "")
```

#### 2232. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24688` → after: `L24688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24688) · [Before (L24688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24688)

```diff
-                         return "literal" in eU && new RegExp(String.raw`\b${jU}\s*[:#]?\s*$`, "i").test(eU.literal) && void 0 !== FU && "code" in FU
+                         return "literal" in Ne && new RegExp(String.raw`\b${Pe}\s*[:#]?\s*$`, "i").test(Ne.literal) && void 0 !== qe && "code" in qe
```

#### 2233. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24713` → after: `L24713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24713) · [Before (L24713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24713)

```diff
-                       if (qG(FU) && /\p{L}{2}/u.test(FU)) return `"${Ui(FU)}"`;
+                       if (xU(qe) && /\p{L}{2}/u.test(qe)) return `"${No(qe)}"`;
```

#### 2234. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24717` → after: `L24717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24717) · [Before (L24717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24717)

```diff
-                       }(OU) ? `\`${OU}\`` : null
+                       }(ye) ? `\`${ye}\`` : null
```

#### 2235. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24722` → after: `L24722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24722) · [Before (L24722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24722)

```diff
-                       const FU = (null !== (nU = UU.messages) && void 0 !== nU ? nU : []).filter((UU => jU.isMessage(UU) && (null === eU || ji(UU.where).includes(eU)))),
+                       const qe = (null !== (Me = ee.messages) && void 0 !== Me ? Me : []).filter((ee => Pe.isMessage(ee) && (null === Ne || Mo(ee.where).includes(Ne)))),
```

#### 2236. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24727` → after: `L24727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24727) · [Before (L24727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24727)

```diff
-                             OU = null === FU ? null : (0, BD.r)(nU, FU[0].length);
+                             ye = null === qe ? null : (0, kF.u)(Me, qe[0].length);
```

#### 2237. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24744` → after: `L24744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24744) · [Before (L24744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24744)

```diff
-                                       '"' === pU || "'" === pU ? nU = pU : "([{".includes(pU) ? eU++ : ")]}".includes(pU) ? eU-- : "+" === pU && 0 === eU && (jU.push(UU.slice(FU, OU).trim()), FU = OU + 1)
+                                       '"' === Ye || "'" === Ye ? Me = Ye : "([{".includes(Ye) ? Ne++ : ")]}".includes(Ye) ? Ne-- : "+" === Ye && 0 === Ne && (Pe.push(ee.slice(qe, ye).trim()), qe = ye + 1)
```

#### 2238. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24747` → after: `L24747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24747) · [Before (L24747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24747)

```diff
-                                   return jU.push(UU.slice(FU).trim()), jU.every((UU => "" !== UU)) ? jU : null
+                                   return Pe.push(ee.slice(qe).trim()), Pe.every((ee => "" !== ee)) ? Pe : null
```

#### 2239. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24755-L24756` → after: `L24755-L24756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24755-L24756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24755-L24756) · [Before (L24755-L24756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24755-L24756)

```diff
-                                 }))) && void 0 !== jU ? jU : null
-                               }(null !== (eU = null === nU || void 0 === nU ? void 0 : nU[1]) && void 0 !== eU ? eU : jU);
+                                 }))) && void 0 !== Pe ? Pe : null
+                               }(null !== (Ne = null === Me || void 0 === Me ? void 0 : Me[1]) && void 0 !== Ne ? Ne : Pe);
```

#### 2240. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24768` → after: `L24768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24768) · [Before (L24768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24768)

```diff
-                           } = pU[0], qU = nU.indexOf(KU, FU[0].length), uU = null !== (jU = null === (eU = /["']/.exec(KU)) || void 0 === eU ? void 0 : eU[0]) && void 0 !== jU ? jU : '"';
+                           } = Ye[0], Qe = Me.indexOf(te, qe[0].length), xe = null !== (Pe = null === (Ne = /["']/.exec(te)) || void 0 === Ne ? void 0 : Ne[0]) && void 0 !== Pe ? Pe : '"';
```

#### 2241. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24787` → after: `L24787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24787) · [Before (L24787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24787)

```diff
-                       return new Set([...UU.callbacks, ...null !== (jU = UU.functions) && void 0 !== jU ? jU : []].map((UU => {
+                       return new Set([...ee.callbacks, ...null !== (Pe = ee.functions) && void 0 !== Pe ? Pe : []].map((ee => {
```

#### 2242. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24802` → after: `L24802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24802) · [Before (L24802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24802)

```diff
-                       if (null === nU || null === FU || Uh.test(null !== (eU = FU[1]) && void 0 !== eU ? eU : "") || Wi.test(nU.text)) return null;
+                       if (null === Me || null === qe || Pw.test(null !== (Ne = qe[1]) && void 0 !== Ne ? Ne : "") || Ho.test(Me.text)) return null;
```

#### 2243. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24817` → after: `L24817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24817) · [Before (L24817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24817)

```diff
-                           const FU = null !== (jU = null === (eU = UU.ideaPlace) || void 0 === eU ? void 0 : eU.exec(pU)) && void 0 !== jU ? jU : null;
+                           const qe = null !== (Pe = null === (Ne = ee.ideaPlace) || void 0 === Ne ? void 0 : Ne.exec(Ye)) && void 0 !== Pe ? Pe : null;
```

#### 2244. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24820` → after: `L24820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24820) · [Before (L24820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24820)

```diff
-                             number: null !== (nU = FU[1]) && void 0 !== nU ? nU : null,
+                             number: null !== (Me = qe[1]) && void 0 !== Me ? Me : null,
```

#### 2245. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24838-L24840` → after: `L24838-L24840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24838-L24840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24838-L24840) · [Before (L24838-L24840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24838-L24840)

```diff
-                       const WU = null === AU ? "" : `at ${uU.numberWord} ${AU} `,
-                         aU = `hange your ${uU.noun} message (${JU}) so ${WU}it also ${wU.verb} ${wU.after}`;
-                       return `${nU.head}${/^[A-Z]/.test(nU.text)?"C":"c"}${aU}`
+                       const he = null === Re ? "" : `at ${xe.numberWord} ${Re} `,
+                         ue = `hange your ${xe.noun} message (${me}) so ${he}it also ${se.verb} ${se.after}`;
+                       return `${Me.head}${/^[A-Z]/.test(Me.text)?"C":"c"}${ue}`
```

#### 2246. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24875` → after: `L24875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24875) · [Before (L24875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24875)

```diff
-                             pU = null === OU ? null : (0, BD.r)(FU, OU[0].length),
+                             Ye = null === ye ? null : (0, kF.u)(qe, ye[0].length),
```

#### 2247. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24900` → after: `L24900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24900) · [Before (L24900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24900)

```diff
-                             player: "broadcastMessage" === OU[3] ? null : null !== (jU = pU[0]) && void 0 !== jU ? jU : null,
+                             player: "broadcastMessage" === ye[3] ? null : null !== (Pe = Ye[0]) && void 0 !== Pe ? Pe : null,
```

#### 2248. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24902` → after: `L24902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24902) · [Before (L24902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24902)

```diff
-                             condition: null !== (eU = OU[2]) && void 0 !== eU ? eU : null,
+                             condition: null !== (Ne = ye[2]) && void 0 !== Ne ? Ne : null,
```

#### 2249. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24911-L24912` → after: `L24911-L24912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24911-L24912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24911-L24912) · [Before (L24911-L24912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24911-L24912)

```diff
-                           const nU = null === UU.mention ? "join" === UU.kind && "onPlayerJoin" === WU : UU.mention.test(aU),
-                             FU = (null !== (eU = jU.messages) && void 0 !== eU ? eU : []).filter((jU => UU.isMessage(jU) && ji(jU.where).includes(WU)));
+                           const Me = null === ee.mention ? "join" === ee.kind && "onPlayerJoin" === he : ee.mention.test(ue),
+                             qe = (null !== (Ne = Pe.messages) && void 0 !== Ne ? Ne : []).filter((Pe => ee.isMessage(Pe) && Mo(Pe.where).includes(he)));
```

#### 2250. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24930-L24931` → after: `L24930-L24931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24930-L24931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24930-L24931) · [Before (L24930-L24931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24930-L24931)

```diff
-                           return void 0 === OU || "broadcastMessage" === OU === (null === UU.player) && (null === UU.player || (0, BD.q)(UU.player, jU.line, eU, nU))
-                         }(JU, HU.read, ji(HU.message.where)[0], jU) || (0, BD.c)(JU.words, HU.message.text)) return null;
+                           return void 0 === ye || "broadcastMessage" === ye === (null === ee.player) && (null === ee.player || (0, kF.t)(ee.player, Pe.line, Ne, Me))
+                         }(me, Ve.read, Mo(Ve.message.where)[0], Pe) || (0, kF.e)(me.words, Ve.message.text)) return null;
```

#### 2251. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24936-L24937` → after: `L24936-L24937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24936-L24937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24936-L24937) · [Before (L24936-L24937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24936-L24937)

```diff
-                         cU = null !== tU.numberWord && new RegExp(String.raw`\b(?:each|every|all)\s+(?:new\s+)?${tU.numberWord}s?\b`, "i").test(aU),
-                         NU = null === tU.numberWord || cU ? new Set : new Set((0, xO.m)(aU).filter((UU => !/\d\s*%/.test(UU))).flatMap((UU => [...UU.matchAll(new RegExp(String.raw`\b${tU.numberWord}\s*:?\s*(\d{1,3})\b${dy}`, "gi"))].map((UU => UU[1])))));
+                         Ke = null !== de.numberWord && new RegExp(String.raw`\b(?:each|every|all)\s+(?:new\s+)?${de.numberWord}s?\b`, "i").test(ue),
+                         ze = null === de.numberWord || Ke ? new Set : new Set((0, fy.k)(ue).filter((ee => !/\d\s*%/.test(ee))).flatMap((ee => [...ee.matchAll(new RegExp(String.raw`\b${de.numberWord}\s*:?\s*(\d{1,3})\b${Po}`, "gi"))].map((ee => ee[1])))));
```

#### 2252. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24939` → after: `L24939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24939) · [Before (L24939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24939)

```diff
-                       const XU = null !== (eU = null === SU || void 0 === SU ? void 0 : SU[2]) && void 0 !== eU ? eU : 1 === NU.size ? [...NU][0] : null;
+                       const We = null !== (Ne = null === je || void 0 === je ? void 0 : je[2]) && void 0 !== Ne ? Ne : 1 === ze.size ? [...ze][0] : null;
```

#### 2253. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24948` → after: `L24948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24948) · [Before (L24948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24948)

```diff
-                       })) && Hi.test(UU), rU = null !== (nU = tU.mention) && void 0 !== nU ? nU : /\bjoin(?:s|ed|ing)?\b|\bonPlayerJoin\b/i;
+                       })) && Zo.test(ee), pe = null !== (Me = de.mention) && void 0 !== Me ? Me : /\bjoin(?:s|ed|ing)?\b|\bonPlayerJoin\b/i;
```

#### 2254. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24952-L24954` → after: `L24952-L24954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24952-L24954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24952-L24954) · [Before (L24952-L24954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24952-L24954)

```diff
-                             eU = null === jU ? UU : UU.slice(jU[0].length),
-                             nU = (null === jU ? (0, vO.s)(eU, /\s+(?=[A-Z`"])/g, (0, vO.p)(".!?")) : [eU]).some((UU => {
-                               const jU = /^(?:at|in|inside)\s+(?:that|this|the\s+same)\b/i.test(UU) ? `${YU} ${UU}` : UU;
+                             Ne = null === Pe ? ee : ee.slice(Pe[0].length),
+                             Me = (null === Pe ? (0, Iy.u)(Ne, /\s+(?=[A-Z`"])/g, (0, Iy.p)(".!?")) : [Ne]).some((ee => {
+                               const Pe = /^(?:at|in|inside)\s+(?:that|this|the\s+same)\b/i.test(ee) ? `${Ae} ${ee}` : ee;
```

#### 2255. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24968` → after: `L24968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24968) · [Before (L24968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24968)

```diff
-                               literal: `${nU}${/[.!?]$/.test(nU)||""===nU?" ":". "}${jU}`
+                               literal: `${Me}${/[.!?]$/.test(Me)||""===Me?" ":". "}${Pe}`
```

#### 2256. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24972` → after: `L24972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24972) · [Before (L24972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24972)

```diff
-                             literal: `. ${jU}`
+                             literal: `. ${Pe}`
```

#### 2257. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24983` → after: `L24983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24983) · [Before (L24983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24983)

```diff
-                           return eU.map((UU => "literal" in UU ? (0, xO.F)(UU.literal, jU) : UU.code)).join(" + ")
+                           return Ne.map((ee => "literal" in ee ? (0, fy.M)(ee.literal, Pe) : ee.code)).join(" + ")
```

#### 2258. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24985-L24986` → after: `L24985-L24986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24985-L24986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24985-L24986) · [Before (L24985-L24986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24985-L24986)

```diff
-                         yU = `${EU.line.slice(0,EU.start)}${EU.isList?`[${VU}]`:VU}${EU.line.slice(EU.end)}`,
-                         iU = null === XU ? lU.map((UU => UU === JU.line ? `${JU.indent}${yU}` : UU)) : [`${JU.indent}if (${null!==(FU=null===(OU=JU.condition)||void 0===OU?void 0:OU.trim())&&void 0!==FU?FU:`${Fi(Oi(LU))} === ${XU}`}) ${yU}`, `${JU.indent}else ${EU.line}`],
+                         Te = `${De.line.slice(0,De.start)}${De.isList?`[${Ee}]`:Ee}${De.line.slice(De.end)}`,
+                         oe = null === We ? Le.map((ee => ee === me.line ? `${me.indent}${Te}` : ee)) : [`${me.indent}if (${null!==(qe=null===(ye=me.condition)||void 0===ye?void 0:ye.trim())&&void 0!==qe?qe:`${Yo(to(Ze))} === ${We}`}) ${Te}`, `${me.indent}else ${De.line}`],
```

#### 2259. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L24988` → after: `L24988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R24988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L24988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L24988) · [Before (L24988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L24988)

```diff
-                         QU = IU ? `Change your ${tU.noun} message (${oU}) to "${JU.words}"${gU}` : `Change your ${tU.noun} message (${oU}) so ${null===XU?"":`at ${tU.numberWord} ${XU} `}it also says "${JU.words}"${gU}`,
+                         Ge = ne ? `Change your ${de.noun} message (${ke}) to "${me.words}"${ge}` : `Change your ${de.noun} message (${ke}) so ${null===We?"":`at ${de.numberWord} ${We} `}it also says "${me.words}"${ge}`,
```

#### 2260. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25007` → after: `L25007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25007) · [Before (L25007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25007)

```diff
-                       const nU = null !== (eU = null === jU || void 0 === jU ? void 0 : jU.messages) && void 0 !== eU ? eU : [];
+                       const Me = null !== (Ne = null === Pe || void 0 === Pe ? void 0 : Pe.messages) && void 0 !== Ne ? Ne : [];
```

#### 2261. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25032` → after: `L25032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25032) · [Before (L25032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25032)

```diff
-                         return Ni(null !== FU && void 0 !== FU ? FU : OU, void 0 === pU ? TU ? "players coming back" : "keeping players" : TU ? "how many players come back" : "how many players stay")
+                         return Do(null !== qe && void 0 !== qe ? qe : ye, void 0 === Ye ? le ? "players coming back" : "keeping players" : le ? "how many players come back" : "how many players stay")
```

#### 2262. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25046-L25047` → after: `L25046-L25047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25046-L25047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25046-L25047) · [Before (L25046-L25047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25046-L25047)

```diff
-                           const FU = null !== (eU = UU.match(Bi)) && void 0 !== eU ? eU : [],
-                             OU = null !== (nU = jU.match(Bi)) && void 0 !== nU ? nU : [],
+                           const qe = null !== (Ne = ee.match(Ao)) && void 0 !== Ne ? Ne : [],
+                             ye = null !== (Me = Pe.match(Ao)) && void 0 !== Me ? Me : [],
```

#### 2263. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25060` → after: `L25060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25060) · [Before (L25060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25060)

```diff
-                           return "" === TU ? KU : [...KU, TU]
+                           return "" === le ? te : [...te, le]
```

#### 2264. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25081` → after: `L25081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25081) · [Before (L25081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25081)

```diff
-                           nU = (0, rw.c)(UU.constants),
+                           Me = (0, Ds.d)(ee.constants),
```

#### 2265. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25085` → after: `L25085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25085) · [Before (L25085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25085)

```diff
-                           FU.set(qU.name, (null !== (OU = FU.get(qU.name)) && void 0 !== OU ? OU : 0) + 1)
+                           qe.set(Qe.name, (null !== (ye = qe.get(Qe.name)) && void 0 !== ye ? ye : 0) + 1)
```

#### 2266. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25090` → after: `L25090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25090) · [Before (L25090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25090)

```diff
-                           const UU = (0, rw.p)(qU.value),
+                           const ee = (0, Ds.u)(Qe.value),
```

#### 2267. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25092-L25094` → after: `L25092-L25094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25092-L25094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25092-L25094) · [Before (L25092-L25094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25092-L25094)

```diff
-                             uU = (0, xO.q)(qU.name),
-                             AU = null !== (pU = qU.usedIn) && void 0 !== pU ? pU : "",
-                             lU = void 0 === OU ? null : null !== (KU = wq(OU)) && void 0 !== KU ? KU : null;
+                             xe = (0, fy.u)(Qe.name),
+                             Re = null !== (Ye = Qe.usedIn) && void 0 !== Ye ? Ye : "",
+                             Le = void 0 === ye ? null : null !== (te = tQ(ye)) && void 0 !== te ? te : null;
```

#### 2268. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25101` → after: `L25101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25101) · [Before (L25101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25101)

```diff
-                             value: null !== (TU = null === OU || void 0 === OU ? void 0 : OU.value) && void 0 !== TU ? TU : UU,
+                             value: null !== (le = null === ye || void 0 === ye ? void 0 : ye.value) && void 0 !== le ? le : ee,
```

#### 2269. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25103` → after: `L25103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25103) · [Before (L25103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25103)

```diff
-                             codeKind: null === WU ? lU : null,
+                             codeKind: null === he ? Le : null,
```

#### 2270. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25105` → after: `L25105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25105) · [Before (L25105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25105)

```diff
-                             hazard: null !== (wU = null === WU || void 0 === WU ? void 0 : WU.hazard) && void 0 !== wU ? wU : null,
+                             hazard: null !== (se = null === he || void 0 === he ? void 0 : he.hazard) && void 0 !== se ? se : null,
```

#### 2271. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25109` → after: `L25109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25109) · [Before (L25109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25109)

```diff
-                           const zU = (0, rw.s)(qU.name, nU);
+                           const He = (0, Ds.y)(Qe.name, Me);
```

#### 2272. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25113` → after: `L25113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25113) · [Before (L25113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25113)

```diff
-                       }(OU), WU), fU = iq(rc(OU), WU), tU = null !== (eU = null === pU || void 0 === pU ? void 0 : pU.places) && void 0 !== eU ? eU : Ei, HU = null !== (nU = null === TU || void 0 === TU ? void 0 : TU.grounds) && void 0 !== nU ? nU : null, DU = (() => {
+                       }(ye), he), Xe = EQ(JK(ye), he), de = null !== (Ne = null === Ye || void 0 === Ye ? void 0 : Ye.places) && void 0 !== Ne ? Ne : po, Ve = null !== (Me = null === le || void 0 === le ? void 0 : le.grounds) && void 0 !== Me ? Me : null, Fe = (() => {
```

#### 2273. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25134` → after: `L25134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25134) · [Before (L25134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25134)

```diff
-                                 const jU = (null !== (FU = nU.get(UU.name)) && void 0 !== FU ? FU : []).filter((UU => JSON.stringify(UU.selection) !== JSON.stringify(aU.selection)));
+                                 const Pe = (null !== (qe = Me.get(ee.name)) && void 0 !== qe ? qe : []).filter((ee => JSON.stringify(ee.selection) !== JSON.stringify(ue.selection)));
```

#### 2274. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25146` → after: `L25146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25146) · [Before (L25146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25146)

```diff
-                             const [pU, [KU]] = OU[0], TU = new RegExp(`${(0,xO.h)(pU)}(?![\\w$])`);
+                             const [Ye, [te]] = ye[0], le = new RegExp(`${(0,fy.f)(Ye)}(?![\\w$])`);
```

#### 2275. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25160` → after: `L25160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25160) · [Before (L25160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25160)

```diff
-                               if (wU || !qU || /^\s*[#|]/.test(zU) || Wa.test(zU) || 0 === (0, vO.g)(zU.replace(/\[\[[^\]\n]+\]\]/g, " "), TU, vO.m).length) continue;
+                               if (se || !Qe || /^\s*[#|]/.test(He) || mu.test(He) || 0 === (0, Iy.h)(He.replace(/\[\[[^\]\n]+\]\]/g, " "), le, Iy.n).length) continue;
```

#### 2276. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25165` → after: `L25165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25165) · [Before (L25165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25165)

```diff
-                               const jU = null !== (AU = null === (lU = Ja.exec(zU)) || void 0 === lU ? void 0 : lU[0].length) && void 0 !== AU ? AU : 0,
+                               const Pe = null !== (Re = null === (Le = Lu.exec(He)) || void 0 === Le ? void 0 : Le[0].length) && void 0 !== Re ? Re : 0,
```

#### 2277. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25173` → after: `L25173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25173) · [Before (L25173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25173)

```diff
-                                 OU = FU + (null !== (JU = null === (WU = xS.exec(zU.slice(FU))) || void 0 === WU ? void 0 : WU[0].length) && void 0 !== JU ? JU : 0),
+                                 ye = qe + (null !== (me = null === (he = Ij.exec(He.slice(qe))) || void 0 === he ? void 0 : he[0].length) && void 0 !== me ? me : 0),
```

#### 2278. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25175-L25176` → after: `L25175-L25176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25175-L25176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25175-L25176) · [Before (L25175-L25176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25175-L25176)

```diff
-                                 fU = `${vS(KU)} [[Heatmap]].`;
-                               return uU[aU] = `${zU.slice(0,OU)}${pU} ${fU}${zU.slice(OU)}`, {
+                                 Xe = `${ij(te)} [[Heatmap]].`;
+                               return xe[ue] = `${He.slice(0,ye)}${Ye} ${Xe}${He.slice(ye)}`, {
```

#### 2279. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25192` → after: `L25192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25192) · [Before (L25192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25192)

```diff
-                           }(TU.markdown, [...null !== AU && void 0 !== AU ? AU : [], ...null !== lU && void 0 !== lU ? lU : []], OU);
+                           }(le.markdown, [...null !== Re && void 0 !== Re ? Re : [], ...null !== Le && void 0 !== Le ? Le : []], ye);
```

#### 2280. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25200-L25202` → after: `L25200-L25202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25200-L25202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25200-L25202) · [Before (L25200-L25202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25200-L25202)

```diff
-                         const UU = [...(null !== uU && void 0 !== uU ? uU : []).flatMap((UU => [UU.reason, UU.typical])), ...DU.repairs.map((UU => UU.to))];
-                         return YW(wU, null === qU ? UU : [qU.change, ...UU])
-                       })(), LU = new Set((null !== uU && void 0 !== uU ? uU : []).flatMap((UU => "good" === UU.verdict ? [UU.key] : []))), SU = lJ(KU), cU = function(UU, jU) {
+                         const ee = [...(null !== xe && void 0 !== xe ? xe : []).flatMap((ee => [ee.reason, ee.typical])), ...Fe.repairs.map((ee => ee.to))];
+                         return ph(se, null === Qe ? ee : [Qe.change, ...ee])
+                       })(), Ze = new Set((null !== xe && void 0 !== xe ? xe : []).flatMap((ee => "good" === ee.verdict ? [ee.key] : []))), je = xm(te), Ke = function(ee, Pe) {
```

#### 2281. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25210-L25211` → after: `L25210-L25211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25210-L25211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25210-L25211) · [Before (L25210-L25211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25210-L25211)

```diff
-                             return `${jU} ${eU}`
-                           })), ...(null !== (eU = jU.calls) && void 0 !== eU ? eU : []).flatMap((UU => {
+                             return `${Pe} ${Ne}`
+                           })), ...(null !== (Ne = Pe.calls) && void 0 !== Ne ? Ne : []).flatMap((ee => {
```

#### 2282. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25216` → after: `L25216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25216) · [Before (L25216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25216)

```diff
-                           })), ...(null !== (nU = jU.messages) && void 0 !== nU ? nU : []).map((UU => {
+                           })), ...(null !== (Me = Pe.messages) && void 0 !== Me ? Me : []).map((ee => {
```

#### 2283. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25227-L25228` → after: `L25227-L25228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25227-L25228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25227-L25228) · [Before (L25227-L25228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25227-L25228)

```diff
-                             return [jU, ...eU, null !== nU && void 0 !== nU ? nU : ""]
-                           })), ...(null !== (FU = jU.functions) && void 0 !== FU ? FU : []).map((UU => {
+                             return [Pe, ...Ne, null !== Me && void 0 !== Me ? Me : ""]
+                           })), ...(null !== (qe = Pe.functions) && void 0 !== qe ? qe : []).map((ee => {
```

#### 2284. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25236` → after: `L25236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25236) · [Before (L25236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25236)

```diff
-                           text: `${UU.gameText}\n${OU.toLowerCase()}${pU===OU?"":`\n${pU.toLowerCase()}`}`.replace(/([a-z\d])[\u2019'](?=[a-z])/g, "$1"),
+                           text: `${ee.gameText}\n${ye.toLowerCase()}${Ye===ye?"":`\n${Ye.toLowerCase()}`}`.replace(/([a-z\d])[\u2019'](?=[a-z])/g, "$1"),
```

#### 2285. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25239` → after: `L25239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25239) · [Before (L25239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25239)

```diff
-                       }(HU, OU), NU = DU.markdown, XU = null === TU ? NU : nY(NU, TU, LU, "young" === KU, RU).markdown, oU = SU ? HS(XU, (EU = pU, null === EU ? [] : [...EU.flowSteps, ...EU.progressSteps].flatMap((UU => {
+                       }(Ve, ye), ze = Fe.markdown, We = null === le ? ze : PA(ze, le, Ze, "young" === te, Se).markdown, ke = je ? Xj(We, (De = Ye, null === De ? [] : [...De.flowSteps, ...De.progressSteps].flatMap((ee => {
```

#### 2286. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25258` → after: `L25258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25258) · [Before (L25258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25258)

```diff
-                             markdown: 0 === FU.length ? UU : OU,
+                             markdown: 0 === qe.length ? ee : ye,
```

#### 2287. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25287` → after: `L25287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25287) · [Before (L25287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25287)

```diff
-                             return `${UU.slice(0,FU.end)}${pU}${UU.slice(OU)}`
+                             return `${ee.slice(0,qe.end)}${Ye}${ee.slice(ye)}`
```

#### 2288. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25325` → after: `L25325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25325) · [Before (L25325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25325)

```diff
-                             markdown: 0 === jU.length ? UU : eU,
+                             markdown: 0 === Pe.length ? ee : Ne,
```

#### 2289. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25342` → after: `L25342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25342) · [Before (L25342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25342)

```diff
-                               const jU = `the ${UU}`;
+                               const Pe = `the ${ee}`;
```

#### 2290. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25353` → after: `L25353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25353) · [Before (L25353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25353)

```diff
-                             of eU) FU = (0, vO.r)(FU, new RegExp(`(${(0,xO.h)(OU)})(?![\\w-])`, "gi"), (0, vO.k)("\\w-"), (UU => {
+                             of Ne) qe = (0, Iy.r)(qe, new RegExp(`(${(0,fy.f)(ye)})(?![\\w-])`, "gi"), (0, Iy.m)("\\w-"), (ee => {
```

#### 2291. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25355` → after: `L25355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25355) · [Before (L25355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25355)

```diff
-                             return /^T/.test(jU) ? `T${pU.slice(1)}` : pU
+                             return /^T/.test(Pe) ? `T${Ye.slice(1)}` : Ye
```

#### 2292. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25362` → after: `L25362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25362) · [Before (L25362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25362)

```diff
-                         GU = [...null !== AU && void 0 !== AU ? AU : [], ...null !== lU && void 0 !== lU ? lU : []].flatMap((UU => "deaths" === UU.kind ? [UU.square] : [])),
+                         Ue = [...null !== Re && void 0 !== Re ? Re : [], ...null !== Le && void 0 !== Le ? Le : []].flatMap((ee => "deaths" === ee.kind ? [ee.square] : [])),
```

#### 2293. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25365` → after: `L25365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25365) · [Before (L25365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25365)

```diff
-                           if (null === jU || void 0 === jU || UU.length > xO.o) return {
+                           if (null === Pe || void 0 === Pe || ee.length > fy.n) return {
```

#### 2294. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25367` → after: `L25367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25367) · [Before (L25367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25367)

```diff
-                             Wu: []
+                             Ax: []
```

#### 2295. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25393` → after: `L25393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25393) · [Before (L25393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25393)

```diff
-                             Wu: []
+                             Ax: []
```

#### 2296. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25396` → after: `L25396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25396) · [Before (L25396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25396)

```diff
-                             Wu: nU
+                             Ax: Me
```

#### 2297. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25409` → after: `L25409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25409) · [Before (L25409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25409)

```diff
-                           if (null === jU || void 0 === jU || UU.length > xO.o) return {
+                           if (null === Pe || void 0 === Pe || ee.length > fy.n) return {
```

#### 2298. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25420` → after: `L25420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25420) · [Before (L25420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25420)

```diff
-                             KU = `${null!==eU&&void 0!==eU?eU:""}\n${pU}\n${pU.replace(/([a-z])([A-Z])/g,"$1 $2")}`,
+                             te = `${null!==Ne&&void 0!==Ne?Ne:""}\n${Ye}\n${Ye.replace(/([a-z])([A-Z])/g,"$1 $2")}`,
```

#### 2299. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25429` → after: `L25429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25429) · [Before (L25429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25429)

```diff
-                         }(VU, OU, null !== (FU = null === cU || void 0 === cU ? void 0 : cU.text) && void 0 !== FU ? FU : null, yU).markdown,
+                         }(Ee, ye, null !== (qe = null === Ke || void 0 === Ke ? void 0 : Ke.text) && void 0 !== qe ? qe : null, Te).markdown,
```

#### 2300. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25433` → after: `L25433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25433) · [Before (L25433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25433)

```diff
-                               if (null === jU || void 0 === jU || UU.length > xO.o || 0 === (null !== (eU = jU.messages) && void 0 !== eU ? eU : []).length) return {
+                               if (null === Pe || void 0 === Pe || ee.length > fy.n || 0 === (null !== (Ne = Pe.messages) && void 0 !== Ne ? Ne : []).length) return {
```

#### 2301. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25483` → after: `L25483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25483) · [Before (L25483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25483)

```diff
-                                 if (null !== UU && qT(UU.text)) FU = null !== (TU = eU.get("fixFirst")) && void 0 !== TU ? TU : [], eU.set("fixFirst", FU), FU.push(uU);
+                                 if (null !== ee && tl(ee.text)) qe = null !== (le = Ne.get("fixFirst")) && void 0 !== le ? le : [], Ne.set("fixFirst", qe), qe.push(xe);
```

#### 2302. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25486` → after: `L25486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25486) · [Before (L25486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25486)

```diff
-                                   OU ??= UU.style, fT(UU.text) === uT(lU, !0).toLowerCase() && nU.add(lU), FU = null !== (wU = eU.get(lU)) && void 0 !== wU ? wU : [], eU.set(lU, FU), FU.length > 0 && FU.push(DT)
+                                   ye ??= ee.style, hl(ee.text) === ll(Le, !0).toLowerCase() && Me.add(Le), qe = null !== (se = Ne.get(Le)) && void 0 !== se ? se : [], Ne.set(Le, qe), qe.length > 0 && qe.push(Xl)
```

#### 2303. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25505` → after: `L25505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25505) · [Before (L25505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25505)

```diff
-                             FU = null === nU || null === OU ? nU : {
+                             qe = null === Me || null === ye ? Me : {
```

#### 2304. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25568` → after: `L25568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25568) · [Before (L25568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25568)

```diff
-                               return null === UU || 0 === eU.length ? UU : {
+                               return null === ee || 0 === Ne.length ? ee : {
```

#### 2305. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25572` → after: `L25572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25572) · [Before (L25572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25572)

```diff
-                             }(null !== (UU = null === TU || void 0 === TU ? void 0 : TU.grounds) && void 0 !== UU ? UU : null, DU.repairs),
+                             }(null !== (ee = null === le || void 0 === le ? void 0 : le.grounds) && void 0 !== ee ? ee : null, Fe.repairs),
```

#### 2306. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25606` → after: `L25606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25606) · [Before (L25606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25606)

```diff
-                                 eU = null === pU ? jU : da(jU, pU, RU).markdown;
+                                 Ne = null === Ye ? Pe : au(Pe, Ye, Se).markdown;
```

#### 2307. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25663` → after: `L25663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25663) · [Before (L25663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25663)

```diff
-                                 markdown: 0 === nU.length ? UU : FU.join("\n"),
+                                 markdown: 0 === Me.length ? ee : qe.join("\n"),
```

#### 2308. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25673` → after: `L25673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25673) · [Before (L25673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25673)

```diff
-                             layout: 0 === jU ? gU : {
+                             layout: 0 === Pe ? ge : {
```

#### 2309. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25708` → after: `L25708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25708) · [Before (L25708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25708)

```diff
-                         PU = null === RU || null === kU || null === xU || xU === kU ? RU : YW(RU, Zi(kU, xU));
+                         ae = null === Se || null === Ce || null === Oe || Oe === Ce ? Se : ph(Se, no(Ce, Oe));
```

#### 2310. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25752` → after: `L25752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25752) · [Before (L25752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25752)

```diff
-                       return new RegExp(`(?:^|[^\\w$])${(0,xO.h)(jU)}(?![\\w$])`, "i").test(UU)
+                       return new RegExp(`(?:^|[^\\w$])${(0,fy.f)(Pe)}(?![\\w$])`, "i").test(ee)
```

#### 2311. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25760` → after: `L25760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25760) · [Before (L25760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25760)

```diff
-                       return (0, vO.g)(UU, /[A-Za-z_$][\w$]*(?![\w$])/g, vO.m).map((UU => {
+                       return (0, Iy.h)(ee, /[A-Za-z_$][\w$]*(?![\w$])/g, Iy.n).map((ee => {
```

#### 2312. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25769` → after: `L25769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25769) · [Before (L25769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25769)

```diff
-                         nU = null !== (jU = new RegExp(String.raw`^\s*${eU}\s*===?\s*(-?\d+)\s*$`).exec(UU)) && void 0 !== jU ? jU : new RegExp(String.raw`^\s*(-?\d+)\s*===?\s*${eU}\s*$`).exec(UU);
+                         Me = null !== (Pe = new RegExp(String.raw`^\s*${Ne}\s*===?\s*(-?\d+)\s*$`).exec(ee)) && void 0 !== Pe ? Pe : new RegExp(String.raw`^\s*(-?\d+)\s*===?\s*${Ne}\s*$`).exec(ee);
```

#### 2313. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25780` → after: `L25780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25780) · [Before (L25780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25780)

```diff
-                       const nU = new Set([...jU.callbacks, ...null !== (eU = jU.functions) && void 0 !== eU ? eU : []].map((UU => {
+                       const Me = new Set([...Pe.callbacks, ...null !== (Ne = Pe.functions) && void 0 !== Ne ? Ne : []].map((ee => {
```

#### 2314. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25798` → after: `L25798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25798) · [Before (L25798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25798)

```diff
-                             const OU = new RegExp(`^${(0,xO.h)(jU)} (\\d{1,4})$`).exec(UU);
+                             const ye = new RegExp(`^${(0,fy.f)(Pe)} (\\d{1,4})$`).exec(ee);
```

#### 2315. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25805` → after: `L25805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25805) · [Before (L25805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25805)

```diff
-                             else if (UU.startsWith(`${jU}: `) && UU.length > jU.length + 2) {
+                             else if (ee.startsWith(`${Pe}: `) && ee.length > Pe.length + 2) {
```

#### 2316. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25830` → after: `L25830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25830) · [Before (L25830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25830)

```diff
-                       return Yi.has(UU) || xu.b.test(UU)
+                       return wo.has(ee) || Ix.c.test(ee)
```

#### 2317. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25835` → after: `L25835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25835) · [Before (L25835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25835)

```diff
-                       if (null === UU || null === jU || null === nU || void 0 === nU || UU.length > xO.p || "" === UU.trim()) return null;
+                       if (null === ee || null === Pe || null === Me || void 0 === Me || ee.length > fy.r || "" === ee.trim()) return null;
```

#### 2318. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25837` → after: `L25837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25837) · [Before (L25837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25837)

```diff
-                       const pU = ng(FU, `${eU}\n${jU}`, nU)[0],
+                       const Ye = yg(qe, `${Ne}\n${Pe}`, Me)[0],
```

#### 2319. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25845` → after: `L25845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25845) · [Before (L25845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25845)

```diff
-                           const nU = [...jU.callbacks, ...null !== (eU = jU.functions) && void 0 !== eU ? eU : []].filter((jU => jU.name === UU));
+                           const Me = [...Pe.callbacks, ...null !== (Ne = Pe.functions) && void 0 !== Ne ? Ne : []].filter((Pe => Pe.name === ee));
```

#### 2320. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25873` → after: `L25873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25873) · [Before (L25873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25873)

```diff
-                           const wU = null !== (nU = null === (FU = UU.valueExpression) || void 0 === FU ? void 0 : FU.trim()) && void 0 !== nU ? nU : null;
+                           const se = null !== (Me = null === (qe = ee.valueExpression) || void 0 === qe ? void 0 : qe.trim()) && void 0 !== Me ? Me : null;
```

#### 2321. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25878-L25879` → after: `L25878-L25879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25878-L25879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25878-L25879) · [Before (L25878-L25879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25878-L25879)

```diff
-                                 nU = null === eU ? null : (0, xu.l)(eU),
-                                 FU = aU === Qi[0] || aU === Qi[3] || nU !== eU || /^[A-Za-z_$][\w$.]*$/.test(null !== eU && void 0 !== eU ? eU : "");
+                                 Me = null === Ne ? null : (0, Ix.h)(Ne),
+                                 qe = ue === Bo[0] || ue === Bo[3] || Me !== Ne || /^[A-Za-z_$][\w$.]*$/.test(null !== Ne && void 0 !== Ne ? Ne : "");
```

#### 2322. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25881` → after: `L25881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25881) · [Before (L25881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25881)

```diff
-                                 TU = `${nU} === ${Number(jU)}`;
+                                 le = `${Me} === ${Number(Pe)}`;
```

#### 2323. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25886-L25887` → after: `L25886-L25887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25886-L25887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25886-L25887) · [Before (L25886-L25887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25886-L25887)

```diff
-                             uU = null === qU ? null : null !== (OU = null !== (pU = null !== (KU = qU[1]) && void 0 !== KU ? KU : qU[2]) && void 0 !== pU ? pU : qU[3]) && void 0 !== OU ? OU : null,
-                             AU = null !== uU && void 0 !== uU ? uU : UU.numberExpression,
+                             xe = null === Qe ? null : null !== (ye = null !== (Ye = null !== (te = Qe[1]) && void 0 !== te ? te : Qe[2]) && void 0 !== Ye ? Ye : Qe[3]) && void 0 !== ye ? ye : null,
+                             Re = null !== xe && void 0 !== xe ? xe : ee.numberExpression,
```

#### 2324. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25894-L25895` → after: `L25894-L25895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25894-L25895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25894-L25895) · [Before (L25894-L25895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25894-L25895)

```diff
-                               nU = new RegExp(`\\[(?:[^\\]]*[^\\]\\w$.])?${(0,xO.h)(UU)}(?![\\w$])`).test(wU);
-                             Ug(wU).includes(UU) && eU >= 0 && (null !== uU || !nU) && (TU = `${UU} === ${eU}`)
+                               Me = new RegExp(`\\[(?:[^\\]]*[^\\]\\w$.])?${(0,fy.f)(ee)}(?![\\w$])`).test(se);
+                             Ng(se).includes(ee) && Ne >= 0 && (null !== xe || !Me) && (le = `${ee} === ${Ne}`)
```

#### 2325. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25898` → after: `L25898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25898) · [Before (L25898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25898)

```diff
-                           return null !== TU && Ug(TU).every((UU => WU.has(UU))) ? TU : null
+                           return null !== le && Ng(le).every((ee => he.has(ee))) ? le : null
```

#### 2326. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25913` → after: `L25913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25913) · [Before (L25913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25913)

```diff
-                       const LU = (null !== (OU = nU.messages) && void 0 !== OU ? OU : []).filter((UU => {
+                       const Ze = (null !== (ye = Me.messages) && void 0 !== ye ? ye : []).filter((ee => {
```

#### 2327. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25917` → after: `L25917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25917) · [Before (L25917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25917)

```diff
-                         SU = 1 !== LU.length || Ii.test(`${eU}\n${jU}`) ? KU : LU[0].at;
+                         je = 1 !== Ze.length || Eo.test(`${Ne}\n${Pe}`) ? te : Ze[0].at;
```

#### 2328. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25949` → after: `L25949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25949) · [Before (L25949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25949)

```diff
-                         for (const KU of (0, vO.g)(UU, uW, vO.m)) zW(KU[0], jU, eU, nU) || (KU.index > pU && OU.push({
+                         for (const te of (0, Iy.h)(ee, Qh, Iy.n)) uh(te[0], Pe, Ne, Me) || (te.index > Ye && ye.push({
```

#### 2329. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25959` → after: `L25959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25959) · [Before (L25959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25959)

```diff
-                         title: !0 === UU.isApiCall ? KU : pU("Not found in your code"),
+                         title: !0 === ee.isApiCall ? te : Ye("Not found in your code"),
```

#### 2330. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25961` → after: `L25961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25961) · [Before (L25961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25961)

```diff
-                       }, `${jU}-name-${eU}`) : UU.text))
+                       }, `${Pe}-name-${Ne}`) : ee.text))
```

#### 2331. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25988` → after: `L25988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25988) · [Before (L25988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25988)

```diff
-                       }, `${eU}-number-${jU}`)] : Kg(UU.text, `${eU}-${jU}`, nU)))
+                       }, `${Ne}-number-${Pe}`)] : sg(ee.text, `${Ne}-${Pe}`, Me)))
```

#### 2332. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L25992` → after: `L25992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R25992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L25992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L25992) · [Before (L25992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L25992)

```diff
-                       return null === UU.suggestion ? jU("Not a Bloxd item") : `${jU("Not a Bloxd item")}: ${jU("Bloxd writes it")} "${UU.suggestion}"`
+                       return null === ee.suggestion ? Pe("Not a Bloxd item") : `${Pe("Not a Bloxd item")}: ${Pe("Bloxd writes it")} "${ee.suggestion}"`
```

#### 2333. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26003` → after: `L26003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26003) · [Before (L26003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26003)

```diff
-                       for (const wU of pU) KU.push(...Kg(UU.slice(TU, wU.start), `${jU}-${TU}`, eU, nU)), KU.push((0, EU.jsx)("span", {
+                       for (const se of Ye) te.push(...sg(ee.slice(le, se.start), `${Pe}-${le}`, Ne, Me)), te.push((0, De.jsx)("span", {
```

#### 2334. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26007-L26008` → after: `L26007-L26008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26007-L26008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26007-L26008) · [Before (L26007-L26008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26007-L26008)

```diff
-                       }, `${jU}-item-${wU.start}`)), TU = wU.end;
-                       return KU.push(...Kg(UU.slice(TU), `${jU}-${TU}`, eU, nU)), KU
+                       }, `${Pe}-item-${se.start}`)), le = se.end;
+                       return te.push(...sg(ee.slice(le), `${Pe}-${le}`, Ne, Me)), te
```

#### 2335. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26023` → after: `L26023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26023) · [Before (L26023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26023)

```diff
-                         AU <= OU || (OU > KU && pU.push(...Tg(UU.slice(KU, OU), jU + UU.slice(0, KU), `${nU}-${KU}`, FU)), pU.push((0, EU.jsx)("span", {
+                         Re <= ye || (ye > te && Ye.push(...Qg(ee.slice(te, ye), Pe + ee.slice(0, te), `${Me}-${te}`, qe)), Ye.push((0, De.jsx)("span", {
```

#### 2336. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26027` → after: `L26027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26027) · [Before (L26027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26027)

```diff
-                         }, `${nU}-marked-${OU}`)), KU = AU)
+                         }, `${Me}-marked-${ye}`)), te = Re)
```

#### 2337. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26029` → after: `L26029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26029) · [Before (L26029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26029)

```diff
-                       return 0 === KU ? Tg(UU, jU, nU, FU) : (KU < UU.length && pU.push(...Tg(UU.slice(KU), jU + UU.slice(0, KU), `${nU}-${KU}`, FU)), pU)
+                       return 0 === te ? Qg(ee, Pe, Me, qe) : (te < ee.length && Ye.push(...Qg(ee.slice(te), Pe + ee.slice(0, te), `${Me}-${te}`, qe)), Ye)
```

#### 2338. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26040` → after: `L26040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26040) · [Before (L26040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26040)

```diff
-                         title: `${eU("What your code says")}: ${jU.hint}`,
+                         title: `${Ne("What your code says")}: ${Pe.hint}`,
```

#### 2339. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26054` → after: `L26054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26054) · [Before (L26054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26054)

```diff
-                         title: `${eU("Worked out by Studio from your code")}:\n${jU.hint}`,
+                         title: `${Ne("Worked out by Studio from your code")}:\n${Pe.hint}`,
```

#### 2340. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26094` → after: `L26094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26094) · [Before (L26094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26094)

```diff
-                           }, `${jU}-note-${pU}`))
+                           }, `${Pe}-note-${Ye}`))
```

#### 2341. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26100-L26101` → after: `L26100-L26101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26100-L26101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26100-L26101) · [Before (L26100-L26101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26100-L26101)

```diff
-                             const TU = Math.min(wU, Math.max(qU, null !== (uU = null === (AU = OU[pU]) || void 0 === AU ? void 0 : AU.end) && void 0 !== uU ? uU : wU));
-                             TU > qU && nU.push(...ug(UU.slice(qU, TU), UU.slice(0, qU), qU, `${jU}-${qU}`, eU, FU)), qU = TU, KU(qU)
+                             const le = Math.min(se, Math.max(Qe, null !== (xe = null === (Re = ye[Ye]) || void 0 === Re ? void 0 : Re.end) && void 0 !== xe ? xe : se));
+                             le > Qe && Me.push(...Lg(ee.slice(Qe, le), ee.slice(0, Qe), Qe, `${Pe}-${Qe}`, Ne, qe)), Qe = le, te(Qe)
```

#### 2342. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26105` → after: `L26105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26105) · [Before (L26105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26105)

```diff
-                       for (const lU of UU.matchAll(gE.c)) {
+                       for (const Le of ee.matchAll(ED.e)) {
```

#### 2343. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26107-L26108` → after: `L26107-L26108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26107-L26108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26107-L26108) · [Before (L26107-L26108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26107-L26108)

```diff
-                         const [, OU, pU, JU, WU, aU, zU] = lU, fU = `${jU}-${lU.index}`, tU = UU.slice(0, lU.index);
-                         if (void 0 !== OU) nU.push((0, gE.f)(OU, pU));
+                         const [, ye, Ye, me, he, ue, He] = Le, Xe = `${Pe}-${Le.index}`, de = ee.slice(0, Le.index);
+                         if (void 0 !== ye) Me.push((0, ED.i)(ye, Ye));
```

#### 2344. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26112` → after: `L26112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26112) · [Before (L26112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26112)

```diff
-                             children: ug(null !== (qU = null !== JU && void 0 !== JU ? JU : WU) && void 0 !== qU ? qU : "", tU, lU.index + 2, fU, eU, FU)
+                             children: Lg(null !== (Qe = null !== me && void 0 !== me ? me : he) && void 0 !== Qe ? Qe : "", de, Le.index + 2, Xe, Ne, qe)
```

#### 2345. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26126` → after: `L26126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26126) · [Before (L26126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26126)

```diff
-                               children: qg(null !== zU && void 0 !== zU ? zU : "", fU, eU, "code")
+                               children: Rg(null !== He && void 0 !== He ? He : "", Xe, Ne, "code")
```

#### 2346. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26128` → after: `L26128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26128) · [Before (L26128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26128)

```diff
-                             OU = void 0 === UU ? Nu(null !== zU && void 0 !== zU ? zU : "") : null;
+                             ye = void 0 === ee ? jx(null !== He && void 0 !== He ? He : "") : null;
```

#### 2347. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26131` → after: `L26131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26131) · [Before (L26131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26131)

```diff
-                             title: (uU = OU, AU = eU.t, `${AU("World Code has no")} ${uU}, ${AU("so this code won't run")}`),
+                             title: (xe = ye, Re = Ne.t, `${Re("World Code has no")} ${xe}, ${Re("so this code won't run")}`),
```

#### 2348. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26133` → after: `L26133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26133) · [Before (L26133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26133)

```diff
-                           }, fU) : void 0 === UU ? jU : (0, EU.jsx)("span", {
+                           }, Xe) : void 0 === ee ? Pe : (0, De.jsx)("span", {
```

#### 2349. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26158` → after: `L26158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26158) · [Before (L26158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26158)

```diff
-                         children: [(0, EU.jsx)(HU.c, {
+                         children: [(0, De.jsx)(Ve.b, {
```

#### 2350. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26161` → after: `L26161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26161) · [Before (L26161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26161)

```diff
-                         }), void 0 === TU ? KU : (0, EU.jsxs)(EU.Fragment, {
+                         }), void 0 === le ? te : (0, De.jsxs)(De.Fragment, {
```

#### 2351. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26184` → after: `L26184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26184) · [Before (L26184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26184)

```diff
-                       Hg = new RegExp(`${fg}([${String.fromCharCode(tg)}-${String.fromCharCode(63743)}])`, "g");
+                       Sg = new RegExp(`${Vg}([${String.fromCharCode(Fg)}-${String.fromCharCode(63743)}])`, "g");
```

#### 2352. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26188` → after: `L26188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26188) · [Before (L26188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26188)

```diff
-                         nU = UU.replace(ag, ((UU, jU) => zg.test(jU) ? UU : jU.startsWith("[[") && jU.endsWith("]]") && null !== Xe(jU.slice(2, -2)) ? jU : (eU.push(UU), fg + String.fromCharCode(tg + eU.length - 1)))),
+                         Me = ee.replace(Xg, ((ee, Pe) => dg.test(Pe) ? ee : Pe.startsWith("[[") && Pe.endsWith("]]") && null !== WN(Pe.slice(2, -2)) ? Pe : (Ne.push(ee), Vg + String.fromCharCode(Fg + Ne.length - 1)))),
```

#### 2353. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26195` → after: `L26195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26195) · [Before (L26195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26195)

```diff
-                             "" !== UU && ("text" === (null === eU || void 0 === eU ? void 0 : eU.kind) ? eU.text += UU : jU.push({
+                             "" !== ee && ("text" === (null === Ne || void 0 === Ne ? void 0 : Ne.kind) ? Ne.text += ee : Pe.push({
```

#### 2354. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26213` → after: `L26213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26213) · [Before (L26213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26213)

```diff
-                             const AU = null !== (OU = null === (pU = Ee.exec(UU.slice(nU))) || void 0 === pU ? void 0 : pU[0]) && void 0 !== OU ? OU : "";
+                             const Re = null !== (ye = null === (Ye = DN.exec(ee.slice(Me))) || void 0 === Ye ? void 0 : Ye[0]) && void 0 !== ye ? ye : "";
```

#### 2355. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26237` → after: `L26237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26237) · [Before (L26237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26237)

```diff
-                           const lU = ow(Number((null !== (AU = null !== FU && void 0 !== FU ? FU : pU) && void 0 !== AU ? AU : "").replace(/,/g, "")), null !== OU && void 0 !== OU ? OU : KU, Number(TU.replace(/,/g, "")), wU);
+                           const Le = Ks(Number((null !== (Re = null !== qe && void 0 !== qe ? qe : Ye) && void 0 !== Re ? Re : "").replace(/,/g, "")), null !== ye && void 0 !== ye ? ye : te, Number(le.replace(/,/g, "")), se);
```

#### 2356. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26242` → after: `L26242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26242) · [Before (L26242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26242)

```diff
-                           return void 0 === zU ? UU : `${Bw(zU,jU)}${UU.slice(jU.length)}`
+                           return void 0 === He ? ee : `${Ws(He,Pe)}${ee.slice(Pe.length)}`
```

#### 2357. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26261` → after: `L26261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26261) · [Before (L26261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26261)

```diff
-                       return void 0 === UU[3] || !(0, vO.e)(UU, "*\\w")
+                       return void 0 === ee[3] || !(0, Iy.d)(ee, "*\\w")
```

#### 2358. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26277-L26278` → after: `L26277-L26278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26277-L26278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26277-L26278) · [Before (L26277-L26278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26277-L26278)

```diff
-                           const pU = null !== nU && void 0 !== nU ? nU : "*";
-                           return (null !== FU && void 0 !== FU ? FU : OU).split(/(\[\[[^\]\n]+\]\])/).map(((UU, jU) => {
+                           const Ye = null !== Me && void 0 !== Me ? Me : "*";
+                           return (null !== qe && void 0 !== qe ? qe : ye).split(/(\[\[[^\]\n]+\]\])/).map(((ee, Pe) => {
```

#### 2359. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26282` → after: `L26282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26282) · [Before (L26282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26282)

```diff
-                             return `${eU}${pU}${UU.trim()}${pU}${nU}`
+                             return `${Ne}${Ye}${ee.trim()}${Ye}${Me}`
```

#### 2360. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26295-L26296` → after: `L26295-L26296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26295-L26296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26295-L26296) · [Before (L26295-L26296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26295-L26296)

```diff
-                             lU = null === AU || "heatmap" !== UU.link.key ? AU : Kp(qp(AU, null === (wU = eU.checkData) || void 0 === wU ? void 0 : wU.heatmapEvents), uU),
-                             JU = null !== lU || "heatmap" !== UU.link.key ? lU : pE(lp(KU(nU), pU(nU + 1, OU.length) + FU), {
+                             Le = null === Re || "heatmap" !== ee.link.key ? Re : qY(tY(Re, null === (se = Ne.checkData) || void 0 === se ? void 0 : se.heatmapEvents), xe),
+                             me = null !== Le || "heatmap" !== ee.link.key ? Le : MD(sY(te(Me), Ye(Me + 1, ye.length) + qe), {
```

#### 2361. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26304` → after: `L26304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26304) · [Before (L26304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26304)

```diff
-                           }, `${jU}stat-${nU}`)]
+                           }, `${Pe}stat-${Me}`)]
```

#### 2362. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26306` → after: `L26306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26306) · [Before (L26306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26306)

```diff
-                         return Jg(UU.text, `${jU}${nU}`, eU)
+                         return ug(ee.text, `${Pe}${Me}`, Ne)
```

#### 2363. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26318` → after: `L26318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26318) · [Before (L26318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26318)

```diff
-                         children: [(0, EU.jsx)(HU.c, {
+                         children: [(0, De.jsx)(Ve.b, {
```

#### 2364. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26321` → after: `L26321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26321) · [Before (L26321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26321)

```diff
-                         }), null === jU ? eU("Studio has no data on this: a guess") : `${eU("Only")} ${jU} ${eU("players so far: a guess")}`]
+                         }), null === Pe ? Ne("Studio has no data on this: a guess") : `${Ne("Only")} ${Pe} ${Ne("players so far: a guess")}`]
```

#### 2365. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26334-L26335` → after: `L26334-L26335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26334-L26335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26334-L26335) · [Before (L26334-L26335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26334-L26335)

```diff
-                         title: `${eU("What your code says")}: ${jU.hint}`,
-                         children: [(0, EU.jsx)(HU.c, {
+                         title: `${Ne("What your code says")}: ${Pe.hint}`,
+                         children: [(0, De.jsx)(Ve.b, {
```

#### 2366. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26363` → after: `L26363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26363) · [Before (L26363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26363)

```diff
-                             }), " ", eU("events"), "" === UU.category ? "" : ` ${eU("in")} ${UU.category}`, " ", eU("are at"), " ", UU.text]
+                             }), " ", Ne("events"), "" === ee.category ? "" : ` ${Ne("in")} ${ee.category}`, " ", Ne("are at"), " ", ee.text]
```

#### 2367. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26370` → after: `L26370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26370) · [Before (L26370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26370)

```diff
-                         children: [(0, EU.jsx)(HU.c, {
+                         children: [(0, De.jsx)(Ve.b, {
```

#### 2368. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26392` → after: `L26392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26392) · [Before (L26392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26392)

```diff
-                         children: [(0, EU.jsx)(HU.c, {
+                         children: [(0, De.jsx)(Ve.b, {
```

#### 2369. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26395` → after: `L26395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26395) · [Before (L26395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26395)

```diff
-                         }), eU ? `${jU.from} ${nU("also leads to")} ${jU.other}, ${nU("so players who didn't get to")} ${jU.to} ${nU("may have gone there instead")}.` : `${jU.from} ${nU("also leads on to")} ${jU.other} (${jU.otherShare}% ${nU("of its players")}), ${nU("so the")}  … [truncated]
+                         }), Ne ? `${Pe.from} ${Me("also leads to")} ${Pe.other}, ${Me("so players who didn't get to")} ${Pe.to} ${Me("may have gone there instead")}.` : `${Pe.from} ${Me("also leads on to")} ${Pe.other} (${Pe.otherShare}% ${Me("of its players")}), ${Me("so the")}  … [truncated]
```

#### 2370. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26416` → after: `L26416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26416) · [Before (L26416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26416)

```diff
-                               uU = (0, xO.D)(UU, OU.end);
+                               xe = (0, fy.L)(ee, ye.end);
```

#### 2371. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26421-L26422` → after: `L26421-L26422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26421-L26422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26421-L26422) · [Before (L26421-L26422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26421-L26422)

```diff
-                               text: "turned" === wU ? `Studio turned this round: in your code ${qU}.` : `${nU?"Careful":"Check the direction"}: in your code ${qU}.`,
-                               hint: "" === jU.usedIn ? `its name, ${jU.name}` : jU.usedIn
+                               text: "turned" === se ? `Studio turned this round: in your code ${Qe}.` : `${Me?"Careful":"Check the direction"}: in your code ${Qe}.`,
+                               hint: "" === Pe.usedIn ? `its name, ${Pe.name}` : Pe.usedIn
```

#### 2372. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26441` → after: `L26441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26441) · [Before (L26441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26441)

```diff
-                             }, `bump-${FU}`)
+                             }, `bump-${qe}`)
```

#### 2373. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26448` → after: `L26448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26448) · [Before (L26448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26448)

```diff
-                           }, `guess-${eU}`)
+                           }, `guess-${Ne}`)
```

#### 2374. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26454` → after: `L26454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26454) · [Before (L26454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26454)

```diff
-                           }, `place-${eU}`)
+                           }, `place-${Ne}`)
```

#### 2375. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26461` → after: `L26461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26461) · [Before (L26461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26461)

```diff
-                           }, `branch-${eU}`)
+                           }, `branch-${Ne}`)
```

#### 2376. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26467` → after: `L26467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26467) · [Before (L26467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26467)

```diff
-                           }, `constant-${eU}`)
+                           }, `constant-${Ne}`)
```

#### 2377. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26473` → after: `L26473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26473) · [Before (L26473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26473)

```diff
-                           }, `goal-${eU}`)
+                           }, `goal-${Ne}`)
```

#### 2378. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26476` → after: `L26476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26476) · [Before (L26476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26476)

```diff
-                       for (const nU of UU.matchAll(gE.c)) {
+                       for (const Me of ee.matchAll(ED.e)) {
```

#### 2379. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26491` → after: `L26491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26491) · [Before (L26491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26491)

```diff
-                         const OU = cg(TU(wU, nU), `g${eU}-`, jU, Rg(TU(0, wU)), Rg(TU(nU)));
+                         const ye = Wg(le(se, Me), `g${Ne}-`, Pe, jg(le(0, se)), jg(le(Me)));
```

#### 2380. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26493` → after: `L26493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26493) · [Before (L26493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26493)

```diff
-                       })), ...cg(TU(wU), `g${KU.length}-`, jU, Rg(TU(0, wU)))]
+                       })), ...Wg(le(se), `g${te.length}-`, Pe, jg(le(0, se)))]
```

#### 2381. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26536` → after: `L26536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26536) · [Before (L26536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26536)

```diff
-                           children: [(0, EU.jsx)(HU.c, {
+                           children: [(0, De.jsx)(Ve.b, {
```

#### 2382. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26569` → after: `L26569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26569) · [Before (L26569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26569)

```diff
-                         children: [(0, EU.jsx)(HU.c, {
+                         children: [(0, De.jsx)(Ve.b, {
```

#### 2383. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26587-L26588` → after: `L26587-L26588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26587-L26588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26587-L26588) · [Before (L26587-L26588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26587-L26588)

```diff
-                         title: null !== (jU = eU.line) && void 0 !== jU ? jU : `"${eU.text}"`,
-                         children: [(0, EU.jsx)(HU.c, {
+                         title: null !== (Pe = Ne.line) && void 0 !== Pe ? Pe : `"${Ne.text}"`,
+                         children: [(0, De.jsx)(Ve.b, {
```

#### 2384. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26607` → after: `L26607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26607) · [Before (L26607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26607)

```diff
-                           return `"${jU}"`
+                           return `"${Pe}"`
```

#### 2385. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26618` → after: `L26618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26618) · [Before (L26618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26618)

```diff
-                         children: [(0, EU.jsx)(HU.c, {
+                         children: [(0, De.jsx)(Ve.b, {
```

#### 2386. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26621` → after: `L26621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26621) · [Before (L26621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26621)

```diff
-                         }), " ", eU ? `${nU("Studio can't find")} ${FU} ${nU("in your game")}: ${nU(OU?"use your own place's name":"use one your game has")}.` : `${nU("Is")} ${FU} ${nU("in your game? If not, use one that is.")}`]
+                         }), " ", Ne ? `${Me("Studio can't find")} ${qe} ${Me("in your game")}: ${Me(ye?"use your own place's name":"use one your game has")}.` : `${Me("Is")} ${qe} ${Me("in your game? If not, use one that is.")}`]
```

#### 2387. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26631` → after: `L26631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26631) · [Before (L26631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26631)

```diff
-                       const FU = eU ? "badge" === jU.kind ? `${nU("Your game already has the")} "${jU.name}" ${nU("badge")}` : `${nU("Your game already sends")} "${jU.name}"` : "badge" === jU.kind ? nU("You already have this badge.") : nU("You already have this message.");
+                       const qe = Ne ? "badge" === Pe.kind ? `${Me("Your game already has the")} "${Pe.name}" ${Me("badge")}` : `${Me("Your game already sends")} "${Pe.name}"` : "badge" === Pe.kind ? Me("You already have this badge.") : Me("You already have this message.");
```

#### 2388. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26634` → after: `L26634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26634) · [Before (L26634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26634)

```diff
-                         children: [(0, EU.jsx)(HU.c, {
+                         children: [(0, De.jsx)(Ve.b, {
```

#### 2389. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26735` → after: `L26735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26735) · [Before (L26735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26735)

```diff
-                       return Qg((0, gW.z)(UU), jU)
+                       return Bg((0, oh.x)(ee), Pe)
```

#### 2390. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26746` → after: `L26746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26746) · [Before (L26746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26746)

```diff
-                         children: [eU.includes(jU.counts) ? "" : `${jU.counts}. `, nU("Why this number"), ": ", jU.basis]
+                         children: [Ne.includes(Pe.counts) ? "" : `${Pe.counts}. `, Me("Why this number"), ": ", Pe.basis]
```

#### 2391. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26751` → after: `L26751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26751) · [Before (L26751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26751)

```diff
-                       return `${jU("Target")}: ${UU.change} ${UU.counts}`
+                       return `${Pe("Target")}: ${ee.change} ${ee.counts}`
```

#### 2392. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26783` → after: `L26783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26783) · [Before (L26783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26783)

```diff
-                           children: [(0, EU.jsx)(HU.c, {
+                           children: [(0, De.jsx)(Ve.b, {
```

#### 2393. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26814` → after: `L26814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26814) · [Before (L26814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26814)

```diff
-                           wU = UU => `${UU}%`,
+                           se = ee => `${ee}%`,
```

#### 2394. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26820` → after: `L26820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26820) · [Before (L26820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26820)

```diff
-                             AU = [`${wU(OU)} ${eU("of sessions")} ${Vf(FU.minutes,eU)}`], lU = wU;
+                             Re = [`${se(ye)} ${Ne("of sessions")} ${UX(qe.minutes,Ne)}`], Le = se;
```

#### 2395. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26823` → after: `L26823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26823) · [Before (L26823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26823)

```diff
-                             AU = [`${wU(OU)} ${eU("of players at")} `, {
+                             Re = [`${se(ye)} ${Ne("of players at")} `, {
```

#### 2396. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26825` → after: `L26825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26825) · [Before (L26825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26825)

```diff
-                             }, ` ${eU("reach")} `, {
+                             }, ` ${Ne("reach")} `, {
```

#### 2397. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26827` → after: `L26827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26827) · [Before (L26827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26827)

```diff
-                             }, FU.isOrLater ? ` ${eU("or a later one")}` : ""], lU = wU;
+                             }, qe.isOrLater ? ` ${Ne("or a later one")}` : ""], Le = se;
```

#### 2398. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26830` → after: `L26830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26830) · [Before (L26830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26830)

```diff
-                             AU = [`${hf(FU.toPlayers)} ${eU("of the")} ${hf(FU.fromPlayers)} ${eU("players who reached")} ${FU.from} ${eU("also reached")} ${FU.to} (${wU(OU)})`], lU = wU;
+                             Re = [`${nX(qe.toPlayers)} ${Ne("of the")} ${nX(qe.fromPlayers)} ${Ne("players who reached")} ${qe.from} ${Ne("also reached")} ${qe.to} (${se(ye)})`], Le = se;
```

#### 2399. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26833` → after: `L26833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26833) · [Before (L26833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26833)

```diff
-                             AU = [`${hf(OU)} ${eU("plays a day")}`], lU = UU => `${hf(UU)} ${eU("plays a day")}`;
+                             Re = [`${nX(ye)} ${Ne("plays a day")}`], Le = ee => `${nX(ee)} ${Ne("plays a day")}`;
```

#### 2400. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26836` → after: `L26836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26836) · [Before (L26836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26836)

```diff
-                             AU = [`${eU("an average session lasts")} ${hf(OU)} ${eU("minutes")}`], lU = UU => `${hf(UU)} ${eU("minutes")}`;
+                             Re = [`${Ne("an average session lasts")} ${nX(ye)} ${Ne("minutes")}`], Le = ee => `${nX(ee)} ${Ne("minutes")}`;
```

#### 2401. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26839` → after: `L26839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26839) · [Before (L26839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26839)

```diff
-                             AU = [`${eU("each player plays")} ${hf(OU)} ${eU("times in")} ${FU.days} ${eU("days")}`], lU = UU => `${hf(UU)} ${eU("times")}`
+                             Re = [`${Ne("each player plays")} ${nX(ye)} ${Ne("times in")} ${qe.days} ${Ne("days")}`], Le = ee => `${nX(ee)} ${Ne("times")}`
```

#### 2402. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26842` → after: `L26842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26842) · [Before (L26842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26842)

```diff
-                           WU = nU ? "" : `${eU("now")} ${lU(OU)}`;
+                           he = Me ? "" : `${Ne("now")} ${Le(ye)}`;
```

#### 2403. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26845-L26847` → after: `L26845-L26847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26845-L26847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26845-L26847) · [Before (L26845-L26847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26845-L26847)

```diff
-                           const UU = nU ? "" : `, ${WU}`,
-                             jU = qU ? `, ${eU("the goal")}` : null === KU ? "" : `; ${eU("the goal is")} ${wU(KU)}`;
-                           aU = `${TU.helpedAt} ${eU("above")} ${hf(TU.helpedPlayers)} (${wU(pU)} ${eU("of the new players")}${UU}${jU}) ${uU}.`
+                           const ee = Me ? "" : `, ${he}`,
+                             Pe = Qe ? `, ${Ne("the goal")}` : null === te ? "" : `; ${Ne("the goal is")} ${se(te)}`;
+                           ue = `${le.helpedAt} ${Ne("above")} ${nX(le.helpedPlayers)} (${se(Ye)} ${Ne("of the new players")}${ee}${Pe}) ${xe}.`
```

#### 2404. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26849-L26850` → after: `L26849-L26850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26849-L26850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26849-L26850) · [Before (L26849-L26850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26849-L26850)

```diff
-                           const UU = JU ? ` ${eU("over those")} ${TU.days} ${eU("days")}` : "";
-                           aU = `${qU?`${eU(JU?"an average of":"reaching")} ${lU(pU)}${UU} (${eU("the goal")}${nU?"":`; ${WU}`})`:`${eU(JU?"an average above":"above")} ${lU(pU)}${UU}${nU?"":` (${WU})`}`} ${uU}${qU||null===KU?"":` (${eU("the goal is")} ${lU(KU)})`}.`
+                           const ee = me ? ` ${Ne("over those")} ${le.days} ${Ne("days")}` : "";
+                           ue = `${Qe?`${Ne(me?"an average of":"reaching")} ${Le(Ye)}${ee} (${Ne("the goal")}${Me?"":`; ${he}`})`:`${Ne(me?"an average above":"above")} ${Le(Ye)}${ee}${Me?"":` (${he})`}`} ${xe}${Qe||null===te?"":` (${Ne("the goal is")} ${Le(te)})`}.`
```

#### 2405. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26853` → after: `L26853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26853) · [Before (L26853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26853)

```diff
-                           fU = null !== zU && zU.high >= pU ? ` ${eU("In the last")} ${Ff} ${eU("days, single days went from")} ${hf(zU.low)} ${eU("to")} ${lU(zU.high)}, ${eU("so go by the average")}.` : "";
+                           Xe = null !== He && He.high >= Ye ? ` ${Ne("In the last")} ${MX} ${Ne("days, single days went from")} ${nX(He.low)} ${Ne("to")} ${Le(He.high)}, ${Ne("so go by the average")}.` : "";
```

#### 2406. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26858` → after: `L26858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26858) · [Before (L26858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26858)

```diff
-                             tU = [`${eU("In")} ${TU.days} ${eU("days")}, ${eU("check")} `, yf(UU), "days" !== TU.kind || JU ? "" : ` ${eU("over those days")}`, `: ${eU("now")} `, ...AU, `, ${eU("and")} ${aU}`];
+                             de = [`${Ne("In")} ${le.days} ${Ne("days")}, ${Ne("check")} `, wX(ee), "days" !== le.kind || me ? "" : ` ${Ne("over those days")}`, `: ${Ne("now")} `, ...Re, `, ${Ne("and")} ${ue}`];
```

#### 2407. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26861` → after: `L26861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26861) · [Before (L26861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26861)

```diff
-                             tU = [`${eU("When")} ${TU.at} ${eU("has about")} ${hf(TU.players)} ${eU("players")}, ${eU("check")} `, yf(UU), `: ${aU}`]
+                             de = [`${Ne("When")} ${le.at} ${Ne("has about")} ${nX(le.players)} ${Ne("players")}, ${Ne("check")} `, wX(ee), `: ${ue}`]
```

#### 2408. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26866` → after: `L26866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26866) · [Before (L26866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26866)

```diff
-                               jU = [`${eU("After your change, wait")} ${TU.days} ${eU("days")} (${eU("about")} ${hf(TU.count)} `, "plays" === TU.counts ? eU("new plays") : eU("new players at that step"), `), ${eU("for the chart to count only those, then check")} `, yf(UU), ": "];
+                               Pe = [`${Ne("After your change, wait")} ${le.days} ${Ne("days")} (${Ne("about")} ${nX(le.count)} `, "plays" === le.counts ? Ne("new plays") : Ne("new players at that step"), `), ${Ne("for the chart to count only those, then check")} `, wX(ee), ": "];
```

#### 2409. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26869` → after: `L26869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26869) · [Before (L26869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26869)

```diff
-                               jU = [`${eU("After your change, wait")} ${TU.days} ${eU("days, then check")} `, yf(UU), JU ? ": " : ` ${eU("over those days")}: `];
+                               Pe = [`${Ne("After your change, wait")} ${le.days} ${Ne("days, then check")} `, wX(ee), me ? ": " : ` ${Ne("over those days")}: `];
```

#### 2410. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26872` → after: `L26872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26872) · [Before (L26872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26872)

```diff
-                               jU = [`${eU("After your change, wait until")} ${TU.at} ${eU("has about")} ${hf(TU.players)} ${eU("players")} (${hf(TU.more)} ${eU("more")}), ${eU("then check")} `, yf(UU), ": "]
+                               Pe = [`${Ne("After your change, wait until")} ${le.at} ${Ne("has about")} ${nX(le.players)} ${Ne("players")} (${nX(le.more)} ${Ne("more")}), ${Ne("then check")} `, wX(ee), ": "]
```

#### 2411. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26874` → after: `L26874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26874) · [Before (L26874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26874)

```diff
-                           tU = [`${"sessionsLasting"===FU.kind&&void 0!==FU.after?`${eU("Your change starts at")} ${FU.after} ${eU("minutes, so this checks the")} ${FU.minutes}${eU("-minute mark")}. `:""}${eU("Now")}: `, ...AU, ". ", ...jU, aU, fU]
+                           de = [`${"sessionsLasting"===qe.kind&&void 0!==qe.after?`${Ne("Your change starts at")} ${qe.after} ${Ne("minutes, so this checks the")} ${qe.minutes}${Ne("-minute mark")}. `:""}${Ne("Now")}: `, ...Re, ". ", ...Pe, ue, Xe]
```

#### 2412. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26879` → after: `L26879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26879) · [Before (L26879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26879)

```diff
-                           undo: null === UU.undo ? null : [`${eU("If it got worse, put back")} `, {
+                           undo: null === ee.undo ? null : [`${Ne("If it got worse, put back")} `, {
```

#### 2413. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26881` → after: `L26881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26881) · [Before (L26881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26881)

```diff
-                           }, ...null === UU.undo.inside ? [] : [` ${eU("inside")} `, {
+                           }, ...null === ee.undo.inside ? [] : [` ${Ne("inside")} `, {
```

#### 2414. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26895` → after: `L26895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26895) · [Before (L26895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26895)

```diff
-                           children: [(0, EU.jsx)(HU.c, {
+                           children: [(0, De.jsx)(Ve.b, {
```

#### 2415. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26930` → after: `L26930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26930) · [Before (L26930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26930)

```diff
-                       } = (0, JU.P)(), lU = null === KU ? null : Yf(eU, KU, OU, uU.constantLines), WU = function(UU, jU) {
+                       } = (0, me.D)(), Le = null === te ? null : vX(Ne, te, ye, xe.constantLines), he = function(ee, Pe) {
```

#### 2416. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L26936` → after: `L26936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R26936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L26936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L26936) · [Before (L26936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L26936)

```diff
-                       }(lU, KU).join("\n"), aU = (0, nU.useMemo)((() => "" === WU ? vg : WU.split("\n")), [WU]), zU = null !== lU && null !== KU && uU.isOlder ? ZX(lU, KU, TU) : null, {
+                       }(Le, te).join("\n"), ue = (0, Me.useMemo)((() => "" === he ? bg : he.split("\n")), [he]), He = null !== Le && null !== te && xe.isOlder ? DW(Le, te, le) : null, {
```

#### 2417. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27001` → after: `L27001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27001) · [Before (L27001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27001)

```diff
-                       }(null !== (jU = null === RU || void 0 === RU ? void 0 : RU.nextChange) && void 0 !== jU ? jU : DU) : {
+                       }(null !== (Pe = null === Se || void 0 === Se ? void 0 : Se.nextChange) && void 0 !== Pe ? Pe : Fe) : {
```

#### 2418. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27006-L27007` → after: `L27006-L27007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27006-L27007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27006-L27007) · [Before (L27006-L27007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27006-L27007)

```diff
-                         return eU.steps.indexOf(null !== (jU = SU.get(UU)) && void 0 !== jU ? jU : UU)
-                       }, oU = LU.steps.length, BU = LU.steps.filter((UU => cU.includes(XU(UU)))).length, ZU = null !== OU && null !== LU.target && Aa(LU.target, OU.change), rU = null !== OU && (null === lU ? DU : eU).blocks.some((UU => "list" === UU.kind ? UU.items.some((UU => Aa … [truncated]
+                         return Ne.steps.indexOf(null !== (Pe = je.get(ee)) && void 0 !== Pe ? Pe : ee)
+                       }, ke = Ze.steps.length, Je = Ze.steps.filter((ee => Ke.includes(We(ee)))).length, ve = null !== ye && null !== Ze.target && xu(Ze.target, ye.change), pe = null !== ye && (null === Le ? Fe : Ne).blocks.some((ee => "list" === ee.kind ? ee.items.some((ee => xu … [truncated]
```

#### 2419. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27031` → after: `L27031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27031) · [Before (L27031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27031)

```diff
-                                 children: [(0, EU.jsx)(tn.d, {
+                                 children: [(0, De.jsx)(XM.e, {
```

#### 2420. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27051` → after: `L27051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27051) · [Before (L27051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27051)

```diff
-                           children: [(0, EU.jsx)(HU.c, {
+                           children: [(0, De.jsx)(Ve.b, {
```

#### 2421. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27056` → after: `L27056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27056) · [Before (L27056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27056)

```diff
-                             children: [null === LU.title ? AU(wT) : `${AU(wT)}:`, null !== LU.title && (0, EU.jsxs)("span", {
+                             children: [null === Ze.title ? Re(Yl) : `${Re(Yl)}:`, null !== Ze.title && (0, De.jsxs)("span", {
```

#### 2422. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27064` → after: `L27064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27064) · [Before (L27064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27064)

```diff
-                             children: `${BU}/${oU}`
+                             children: `${Je}/${ke}`
```

#### 2423. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27079` → after: `L27079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27079) · [Before (L27079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27079)

```diff
-                           children: [(0, EU.jsx)(HU.c, {
+                           children: [(0, De.jsx)(Ve.b, {
```

#### 2424. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27098` → after: `L27098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27098) · [Before (L27098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27098)

```diff
-                           children: [(0, EU.jsx)(HU.c, {
+                           children: [(0, De.jsx)(Ve.b, {
```

#### 2425. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27114` → after: `L27114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27114) · [Before (L27114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27114)

```diff
-                           children: [(0, EU.jsx)(HU.c, {
+                           children: [(0, De.jsx)(Ve.b, {
```

#### 2426. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27133` → after: `L27133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27133) · [Before (L27133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27133)

```diff
-                         OU = 1 === FU ? nU("in the first minute") : FU < 1 ? nU("this early") : `${nU("in the first")} ${FU} ${nU("minutes")}`,
+                         ye = 1 === qe ? Me("in the first minute") : qe < 1 ? Me("this early") : `${Me("in the first")} ${qe} ${Me("minutes")}`,
```

#### 2427. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27138` → after: `L27138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27138) · [Before (L27138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27138)

```diff
-                         children: eU ? `${nU("Nobody dies")} ${OU} ${nU("in your game, so this may not help")}.` : `${nU("Studio sees no deaths")} ${OU} (${nU("the earliest")}, ${jU.earliest.name}, ${nU("comes at")} ${pU} ${nU("min on average")}), ${nU("so this may not be why pla … [truncated]
+                         children: Ne ? `${Me("Nobody dies")} ${ye} ${Me("in your game, so this may not help")}.` : `${Me("Studio sees no deaths")} ${ye} (${Me("the earliest")}, ${Pe.earliest.name}, ${Me("comes at")} ${Ye} ${Me("min on average")}), ${Me("so this may not be why pla … [truncated]
```

#### 2428. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27151` → after: `L27151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27151) · [Before (L27151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27151)

```diff
-                       } = (0, JU.P)(), wU = OU.blocks.flatMap((UU => {
+                       } = (0, me.D)(), se = ye.blocks.flatMap((ee => {
```

#### 2429. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27153-L27154` → after: `L27153-L27154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27153-L27154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27153-L27154) · [Before (L27153-L27154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27153-L27154)

```diff
-                         return "list" === UU.kind ? [null !== (jU = null === (eU = UU.items[0]) || void 0 === eU ? void 0 : eU.text) && void 0 !== jU ? jU : ""] : "paragraph" === UU.kind ? [UU.text] : []
-                       }))[0], qU = null !== (jU = null !== (eU = null !== (nU = null !== (FU = OU.title) && void 0 !== FU ? FU : null === pU ? null : kg(pU, TU)) && void 0 !== nU ? nU : OU.target) && void 0 !== eU ? eU : wU) && void 0 !== jU ? jU : null;
+                         return "list" === ee.kind ? [null !== (Pe = null === (Ne = ee.items[0]) || void 0 === Ne ? void 0 : Ne.text) && void 0 !== Pe ? Pe : ""] : "paragraph" === ee.kind ? [ee.text] : []
+                       }))[0], Qe = null !== (Pe = null !== (Ne = null !== (Me = null !== (qe = ye.title) && void 0 !== qe ? qe : null === Ye ? null : Ig(Ye, le)) && void 0 !== Me ? Me : ye.target) && void 0 !== Ne ? Ne : se) && void 0 !== Pe ? Pe : null;
```

#### 2430. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27157` → after: `L27157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27157) · [Before (L27157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27157)

```diff
-                         children: [(0, EU.jsx)(HU.c, {
+                         children: [(0, De.jsx)(Ve.b, {
```

#### 2431. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27194` → after: `L27194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27194) · [Before (L27194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27194)

```diff
-                         children: [(0, EU.jsx)(HU.c, {
+                         children: [(0, De.jsx)(Ve.b, {
```

#### 2432. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27207` → after: `L27207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27207) · [Before (L27207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27207)

```diff
-                       const FU = eU ? ST.k.get(jU.callback) : void 0;
+                       const qe = Ne ? Fl.p.get(Pe.callback) : void 0;
```

#### 2433. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27252` → after: `L27252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27252) · [Before (L27252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27252)

```diff
-                         return null !== (UU = EL(WU, aU, NU)) && void 0 !== UU ? UU : function(UU, jU, eU, nU) {
+                         return null !== (ee = WZ(he, ue, ze)) && void 0 !== ee ? ee : function(ee, Pe, Ne, Me) {
```

#### 2434. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27256` → after: `L27256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27256) · [Before (L27256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27256)

```diff
-                           const KU = null !== (FU = bi[pU[1].toLowerCase()]) && void 0 !== FU ? FU : Number(pU[1]),
+                           const te = null !== (qe = Oo[Ye[1].toLowerCase()]) && void 0 !== qe ? qe : Number(Ye[1]),
```

#### 2435. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27258` → after: `L27258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27258) · [Before (L27258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27258)

```diff
-                           if (KU < 1 || UU.length > xO.p || Gi.test(jU) || /\b(?:if|for|while|now|function|setTimeout|setInterval)\b|=>/.test(TU)) return null;
+                           if (te < 1 || ee.length > fy.r || To.test(Pe) || /\b(?:if|for|while|now|function|setTimeout|setInterval)\b|=>/.test(le)) return null;
```

#### 2436. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27262` → after: `L27262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27262) · [Before (L27262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27262)

```diff
-                               return null !== (jU = null === (eU = Mi.exec(UU)) || void 0 === eU ? void 0 : eU[1]) && void 0 !== jU ? jU : null
+                               return null !== (Pe = null === (Ne = co.exec(ee)) || void 0 === Ne ? void 0 : Ne[1]) && void 0 !== Pe ? Pe : null
```

#### 2437. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27266` → after: `L27266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27266) · [Before (L27266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27266)

```diff
-                             lU = null !== (OU = jU.match(/\b(?:on[A-Z]\w*|tick)\b/g)) && void 0 !== OU ? OU : [],
+                             Le = null !== (ye = Pe.match(/\b(?:on[A-Z]\w*|tick)\b/g)) && void 0 !== ye ? ye : [],
```

#### 2438. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27269` → after: `L27269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27269) · [Before (L27269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27269)

```diff
-                           return null !== uU && 0 !== wU.length && JU && void 0 !== WU ? EL([`if (Date.now() - ${WU}[${uU}] >= ${6e4*KU}) {`, ...wU.map((UU => `  ${UU}`)), "}"].join("\n"), "onPlayerJoin", nU) : null
+                           return null !== xe && 0 !== se.length && me && void 0 !== he ? WZ([`if (Date.now() - ${he}[${xe}] >= ${6e4*te}) {`, ...se.map((ee => `  ${ee}`)), "}"].join("\n"), "onPlayerJoin", Me) : null
```

#### 2439. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27285` → after: `L27285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27285) · [Before (L27285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27285)

```diff
-                             }))).size ? jU[0] : null !== (uU = null === (AU = ng(nU, UU, eU)[0]) || void 0 === AU ? void 0 : AU.event) && void 0 !== uU ? uU : null,
+                             }))).size ? Pe[0] : null !== (xe = null === (Re = yg(Me, ee, Ne)[0]) || void 0 === Re ? void 0 : Re.event) && void 0 !== xe ? xe : null,
```

#### 2440. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27299` → after: `L27299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27299) · [Before (L27299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27299)

```diff
-                         if (void 0 === JU || null === jU || jU.length > xO.p) return null;
+                         if (void 0 === me || null === Pe || Pe.length > fy.r) return null;
```

#### 2441. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27301` → after: `L27301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27301) · [Before (L27301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27301)

```diff
-                           aU = new Set([...null !== (OU = JU.params) && void 0 !== OU ? OU : [], ...null !== (pU = JU.idNames) && void 0 !== pU ? pU : [], ...null !== (KU = null === (TU = JU.body) || void 0 === TU ? void 0 : TU.locals) && void 0 !== KU ? KU : []]),
+                           ue = new Set([...null !== (ye = me.params) && void 0 !== ye ? ye : [], ...null !== (Ye = me.idNames) && void 0 !== Ye ? Ye : [], ...null !== (te = null === (le = me.body) || void 0 === le ? void 0 : le.locals) && void 0 !== te ? te : []]),
```

#### 2442. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27305-L27306` → after: `L27305-L27306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27305-L27306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27305-L27306) · [Before (L27305-L27306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27305-L27306)

```diff
-                               pU = null !== (jU = null === (nU = UU.numberExpression) || void 0 === nU ? void 0 : nU.trim()) && void 0 !== jU ? jU : "",
-                               KU = null === OU ? void 0 : (null !== (FU = eU.functions) && void 0 !== FU ? FU : []).find((UU => UU.name === OU[OU.length - 1])),
+                               Ye = null !== (Pe = null === (Me = ee.numberExpression) || void 0 === Me ? void 0 : Me.trim()) && void 0 !== Pe ? Pe : "",
+                               te = null === ye ? void 0 : (null !== (qe = Ne.functions) && void 0 !== qe ? qe : []).find((ee => ee.name === ye[ye.length - 1])),
```

#### 2443. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27319` → after: `L27319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27319) · [Before (L27319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27319)

```diff
-                       }(aU, WU, NU, tU) : null), [BU, aU, WU, NU, tU]), rU = null !== (jU = null === BU || void 0 === BU ? void 0 : BU.code) && void 0 !== jU ? jU : WU, YU = null !== (eU = null !== (FU = null === BU || void 0 === BU ? void 0 : BU.where) && void 0 !== FU ? FU : nu … [truncated]
+                       }(ue, he, ze, de) : null), [Je, ue, he, ze, de]), pe = null !== (Pe = null === Je || void 0 === Je ? void 0 : Je.code) && void 0 !== Pe ? Pe : he, Ae = null !== (Ne = null !== (qe = null === Je || void 0 === Je ? void 0 : Je.where) && void 0 !== qe ? qe : nu … [truncated]
```

#### 2444. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27324` → after: `L27324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27324) · [Before (L27324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27324)

```diff
-                         const jU = null === IU ? rU : IU.code;
+                         const Pe = null === ne ? pe : ne.code;
```

#### 2445. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27328` → after: `L27328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27328) · [Before (L27328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27328)

```diff
-                           runnable: null === eU || null === nU ? eU : {
+                           runnable: null === Ne || null === Me ? Ne : {
```

#### 2446. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27334-L27336` → after: `L27334-L27336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27334-L27336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27334-L27336) · [Before (L27334-L27336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27334-L27336)

```diff
-                       }), [IU, rU, YU, NU, XU, oU]), VU = null !== (OU = null === GU || void 0 === GU ? void 0 : GU.code) && void 0 !== OU ? OU : null, yU = (0, nU.useMemo)((() => null === (null === GU || void 0 === GU ? void 0 : GU.once) || null === GU ? [] : [GU.once.name]), [G … [truncated]
-                         if (null === UU || UU.length > xO.p || IL.test(UU)) return !1;
-                         const nU = new Set([...(null !== jU && void 0 !== jU ? jU : "").matchAll(xu.e)].map((UU => {
+                       }), [ne, pe, Ae, ze, We, ke]), Ee = null !== (ye = null === Ue || void 0 === Ue ? void 0 : Ue.code) && void 0 !== ye ? ye : null, Te = (0, Me.useMemo)((() => null === (null === Ue || void 0 === Ue ? void 0 : Ue.once) || null === Ue ? [] : [Ue.once.name]), [U … [truncated]
+                         if (null === ee || ee.length > fy.r || pZ.test(ee)) return !1;
+                         const Me = new Set([...(null !== Pe && void 0 !== Pe ? Pe : "").matchAll(Ix.d)].map((ee => {
```

#### 2447. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27340` → after: `L27340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27340) · [Before (L27340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27340)

```diff
-                         return !!(null === jU || 0 === nU.size ? /\bonPlayerJoin\s*=/.test(UU) : 1 === nU.size && nU.has("onPlayerJoin")) && (GL(UU).split("\n").some((UU => BL.test(UU) && ZL.test(UU))) || rL.test(null !== eU && void 0 !== eU ? eU : ""))
+                         return !!(null === Pe || 0 === Me.size ? /\bonPlayerJoin\s*=/.test(ee) : 1 === Me.size && Me.has("onPlayerJoin")) && (AZ(ee).split("\n").some((ee => kZ.test(ee) && DZ.test(ee))) || JZ.test(null !== Ne && void 0 !== Ne ? Ne : ""))
```

#### 2448. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27342` → after: `L27342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27342) · [Before (L27342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27342)

```diff
-                         return !(null === UU || UU.length > xO.p) && GL(UU).split("\n").some((UU => BL.test(UU) && YL.test(UU)))
+                         return !(null === ee || ee.length > fy.r) && AZ(ee).split("\n").some((ee => kZ.test(ee) && vZ.test(ee)))
```

#### 2449. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27344` → after: `L27344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27344) · [Before (L27344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27344)

```diff
-                         if (null === UU || null === jU || void 0 === jU || void 0 === jU.declaredNames || UU.length > xO.p) return [];
+                         if (null === ee || null === Pe || void 0 === Pe || void 0 === Pe.declaredNames || ee.length > fy.r) return [];
```

#### 2450. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27349` → after: `L27349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27349) · [Before (L27349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27349)

```diff
-                         for (const [, OU] of(0, vO.g)(nU, rD, vO.m)) YD.has(OU) || eU.has(OU) || gu.has(OU) || ZD.has(OU) || ST.k.has(OU) || /^(?:set|clear)(?:Timeout|Interval|Immediate)$|^(?:queueMicrotask|requestAnimationFrame|cancelAnimationFrame)$/.test(OU) || FU.includes(OU) … [truncated]
+                         for (const [, ye] of(0, Iy.h)(Me, JF, Iy.n)) vF.has(ye) || Ne.has(ye) || Tx.has(ye) || DF.has(ye) || Fl.p.has(ye) || /^(?:set|clear)(?:Timeout|Interval|Immediate)$|^(?:queueMicrotask|requestAnimationFrame|cancelAnimationFrame)$/.test(ye) || qe.includes(ye) … [truncated]
```

#### 2451. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27354` → after: `L27354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27354) · [Before (L27354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27354)

```diff
-                         const UU = [...WR(null !== rU && void 0 !== rU ? rU : "", xU, !0), ...WR(fU, xU)];
+                         const ee = [...LS(null !== pe && void 0 !== pe ? pe : "", Oe, !0), ...LS(Xe, Oe)];
```

#### 2452. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27366` → after: `L27366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27366) · [Before (L27366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27366)

```diff
-                         const UU = (0, rw.e)(VU, YU, LU, RU, SU);
+                         const ee = (0, Ds.h)(Ee, Ae, Ze, Se, je);
```

#### 2453. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27375` → after: `L27375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27375) · [Before (L27375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27375)

```diff
-                             pU = null === OU ? void 0 : null !== (eU = jU.get(OU[1])) && void 0 !== eU ? eU : jU.get(null !== (nU = null === (FU = (0, rw.g)(OU[1])) || void 0 === FU ? void 0 : FU.key) && void 0 !== nU ? nU : ""),
+                             Ye = null === ye ? void 0 : null !== (Ne = Pe.get(ye[1])) && void 0 !== Ne ? Ne : Pe.get(null !== (Me = null === (qe = (0, Ds.k)(ye[1])) || void 0 === qe ? void 0 : qe.key) && void 0 !== Me ? Me : ""),
```

#### 2454. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27385` → after: `L27385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27385) · [Before (L27385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27385)

```diff
-                         if (null !== hU) return null !== (UU = hU.added) && void 0 !== UU ? UU : {
+                         if (null !== we) return null !== (ee = we.added) && void 0 !== ee ? ee : {
```

#### 2455. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27408` → after: `L27408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27408) · [Before (L27408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27408)

```diff
-                       }), [hU, GU, VU, YU, NU, yU]), Fj = null === jj ? dU : 0 === nj.top.length ? RU("Paste at the bottom of your World Code") : nj.join.length > 0 ? RU("Paste the lines above where they say, and this at the bottom of your World Code") : 1 === nj.top.length ? RU( … [truncated]
+                       }), [we, Ue, Ee, Ae, ze, Te]), qP = null === PP ? be : 0 === MP.top.length ? Se("Paste at the bottom of your World Code") : MP.join.length > 0 ? Se("Paste the lines above where they say, and this at the bottom of your World Code") : 1 === MP.top.length ? Se( … [truncated]
```

#### 2456. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27410-L27411` → after: `L27410-L27411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27410-L27411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27410-L27411) · [Before (L27410-L27411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27410-L27411)

```diff
-                         return null === jj ? UU : UU.filter((UU => !jj.params.includes(UU)))
-                       }), [hU, VU, YU, NU, yU, jj]), pj = null === mU && null === kU && 0 === bU.length && 0 === sU.length && (null !== hU || 0 === Oj.length) && !QU, Kj = pj && (null === (null === GU || void 0 === GU ? void 0 : GU.once) || null !== (null === GU || void 0 === GU  … [truncated]
+                         return null === PP ? ee : ee.filter((ee => !PP.params.includes(ee)))
+                       }), [we, Ee, Ae, ze, Te, PP]), YP = null === Be && null === Ce && 0 === Ie.length && 0 === fe.length && (null !== we || 0 === yP.length) && !Ge, tP = YP && (null === (null === Ue || void 0 === Ue ? void 0 : Ue.once) || null !== (null === Ue || void 0 === Ue  … [truncated]
```

#### 2457. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27418` → after: `L27418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27418) · [Before (L27418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27418)

```diff
-                           return `${UU.slice(0,OU)}${jU.test} && ${nU.cond}${UU.slice(OU+nU.cond.length)}`
+                           return `${ee.slice(0,ye)}${Pe.test} && ${Me.cond}${ee.slice(ye+Me.cond.length)}`
```

#### 2458. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27422` → after: `L27422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27422) · [Before (L27422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27422)

```diff
-                         return null === OU || /^(?:const|let|var|class|function)\b/.test(OU) || /;\s*\S/.test(CR(OU)) ? [`if (${jU.test}) {`, ...FU.map((UU => `  ${UU}`)), "}"].join("\n") : `if (${jU.test}) ${OU}`
+                         return null === ye || /^(?:const|let|var|class|function)\b/.test(ye) || /;\s*\S/.test(gS(ye)) ? [`if (${Pe.test}) {`, ...qe.map((ee => `  ${ee}`)), "}"].join("\n") : `if (${Pe.test}) ${ye}`
```

#### 2459. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27430` → after: `L27430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27430) · [Before (L27430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27430)

```diff
-                       }(Tj.after, wj) : qj ? null : Kj && null === jj ? no(VS(PU, dU, NU, fU), fU, NU) : null), [Tj, wj, qj, Kj, jj, PU, dU, NU, fU]), Aj = null !== (pU = null === hU || void 0 === hU ? void 0 : hU.added) && void 0 !== pU ? pU : null, lj = (0, nU.useMemo)((() => n … [truncated]
+                       }(lP.after, sP) : QP ? null : tP && null === PP ? Pk(Uj(ae, be, ze, Xe), Xe, ze) : null), [lP, sP, QP, tP, PP, ae, be, ze, Xe]), RP = null !== (Ye = null === we || void 0 === we ? void 0 : we.added) && void 0 !== Ye ? Ye : null, LP = (0, Me.useMemo)((() => n … [truncated]
```

#### 2460. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27441` → after: `L27441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27441) · [Before (L27441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27441)

```diff
-                         ["leftOut", (null !== (KU = null === IU || void 0 === IU ? void 0 : IU.leftOut.length) && void 0 !== KU ? KU : 0) > 0],
+                         ["leftOut", (null !== (te = null === ne || void 0 === ne ? void 0 : ne.leftOut.length) && void 0 !== te ? te : 0) > 0],
```

#### 2461. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27447` → after: `L27447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27447) · [Before (L27447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27447)

```diff
-                       }))) || void 0 === wU ? void 0 : wU[0]) && void 0 !== TU ? TU : null, Wj = UU => !XU || Jj === UU, aj = Wj("leftOut") ? pQ(null !== (qU = null === IU || void 0 === IU ? void 0 : IU.leftOut) && void 0 !== qU ? qU : [], XU) : [], zj = (0, nU.useMemo)((() => nu … [truncated]
+                       }))) || void 0 === se ? void 0 : se[0]) && void 0 !== le ? le : null, hP = ee => !We || mP === ee, uP = hP("leftOut") ? lG(null !== (Qe = null === ne || void 0 === ne ? void 0 : ne.leftOut) && void 0 !== Qe ? Qe : [], We) : [], HP = (0, Me.useMemo)((() => nu … [truncated]
```

#### 2462. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27454` → after: `L27454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27454) · [Before (L27454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27454)

```diff
-                         if ((null !== (nU = jU.match(/\([^()]*\)/g)) && void 0 !== nU ? nU : []).some((UU => !zE.test(UU))) || aE.test(jU) || hS(UU)) return null;
+                         if ((null !== (Me = Pe.match(/\([^()]*\)/g)) && void 0 !== Me ? Me : []).some((ee => !mD.test(ee))) || LD.test(Pe) || nj(ee)) return null;
```

#### 2463. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27459` → after: `L27459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27459) · [Before (L27459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27459)

```diff
-                         return (0, vO.g)(pU, /return(?![\w$])/, vO.m).length > 0 || FU.body.locals.some((UU => Vu(pU, UU) && !hu(pU, UU))) ? null : {
+                         return (0, Iy.h)(Ye, /return(?![\w$])/, Iy.n).length > 0 || qe.body.locals.some((ee => Ux(Ye, ee) && !nx(Ye, ee))) ? null : {
```

#### 2464. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27465-L27466` → after: `L27465-L27466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27465-L27466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27465-L27466) · [Before (L27465-L27466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27465-L27466)

```diff
-                         const jU = UU === dU ? zj : null,
-                           eU = UU === dU && null !== ZU && dU === ZU.name ? ZU : null;
+                         const Pe = ee === be ? HP : null,
+                           Ne = ee === be && null !== ve && be === ve.name ? ve : null;
```

#### 2465. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27481` → after: `L27481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27481) · [Before (L27481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27481)

```diff
-                               title: `${jU.after.source}, ${RU("line")} ${jU.after.line}: ${jU.after.text}`,
+                               title: `${Pe.after.source}, ${Se("line")} ${Pe.after.line}: ${Pe.after.text}`,
```

#### 2466. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27507` → after: `L27507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27507) · [Before (L27507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27507)

```diff
-                               children: [(0, EU.jsx)(HU.c, {
+                               children: [(0, De.jsx)(Ve.b, {
```

#### 2467. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27512` → after: `L27512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27512) · [Before (L27512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27512)

```diff
-                               code: null !== (uU = null !== (AU = null === jj || void 0 === jj ? void 0 : jj.code) && void 0 !== AU ? AU : wj) && void 0 !== uU ? uU : PU,
+                               code: null !== (xe = null !== (Re = null === PP || void 0 === PP ? void 0 : PP.code) && void 0 !== Re ? Re : sP) && void 0 !== xe ? xe : ae,
```

#### 2468. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27517` → after: `L27517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27517) · [Before (L27517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27517)

```diff
-                               children: qg(null !== (lU = null !== (JU = null === jj || void 0 === jj ? void 0 : jj.code) && void 0 !== JU ? JU : wj) && void 0 !== lU ? lU : PU, "next-change-code", DU, "pasteCode")
+                               children: Rg(null !== (Le = null !== (me = null === PP || void 0 === PP ? void 0 : PP.code) && void 0 !== me ? me : sP) && void 0 !== Le ? Le : ae, "next-change-code", Fe, "pasteCode")
```

#### 2469. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27556` → after: `L27556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27556) · [Before (L27556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27556)

```diff
-                             }), "):", " ", null === iU.line ? `"${iU.text}"` : (0, EU.jsx)("code", {
+                             }), "):", " ", null === oe.line ? `"${oe.text}"` : (0, De.jsx)("code", {
```

#### 2470. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27639` → after: `L27639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27639) · [Before (L27639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27639)

```diff
-                         children: [(0, EU.jsx)(HU.c, {
+                         children: [(0, De.jsx)(Ve.b, {
```

#### 2471. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27657` → after: `L27657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27657) · [Before (L27657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27657)

```diff
-                           children: [FU > 0 && (FU === jU.length - 1 ? ` ${eU("and")} ` : ", "), (0, EU.jsx)("code", {
+                           children: [qe > 0 && (qe === Pe.length - 1 ? ` ${Ne("and")} ` : ", "), (0, De.jsx)("code", {
```

#### 2472. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27666` → after: `L27666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27666) · [Before (L27666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27666)

```diff
-                       return UU.length <= 1 ? null !== (eU = UU[0]) && void 0 !== eU ? eU : "" : `${UU.slice(0,-1).join(", ")} ${jU("and")} ${UU[UU.length-1]}`
+                       return ee.length <= 1 ? null !== (Ne = ee[0]) && void 0 !== Ne ? Ne : "" : `${ee.slice(0,-1).join(", ")} ${Pe("and")} ${ee[ee.length-1]}`
```

#### 2473. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27679` → after: `L27679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27679) · [Before (L27679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27679)

```diff
-                           children: "gives" === jU.kind ? `${nU("You already give")} ${TQ(jU.items,nU)}.` : nU(UU ? "You already have this welcome message." : "You already have this message.")
+                           children: "gives" === Pe.kind ? `${Me("You already give")} ${QG(Pe.items,Me)}.` : Me(ee ? "You already have this welcome message." : "You already have this message.")
```

#### 2474. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27691` → after: `L27691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27691) · [Before (L27691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27691)

```diff
-                           }), "): ", null === jU.line ? `"${jU.text}"` : (0, EU.jsx)("code", {
+                           }), "): ", null === Pe.line ? `"${Pe.text}"` : (0, De.jsx)("code", {
```

#### 2475. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27707` → after: `L27707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27707) · [Before (L27707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27707)

```diff
-                           children: `api.${jU}`
+                           children: `api.${Pe}`
```

#### 2476. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27722` → after: `L27722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27722) · [Before (L27722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27722)

```diff
-                           children: `const ${jU} = ${eU}`
+                           children: `const ${Pe} = ${Ne}`
```

#### 2477. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27749` → after: `L27749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27749) · [Before (L27749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27749)

```diff
-                         of null !== (uU = null === eU || void 0 === eU ? void 0 : eU.renames) && void 0 !== uU ? uU : []) {
+                         of null !== (xe = null === Ne || void 0 === Ne ? void 0 : Ne.renames) && void 0 !== xe ? xe : []) {
```

#### 2478. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27755` → after: `L27755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27755) · [Before (L27755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27755)

```diff
-                         }, `young-${AU}`))
+                         }, `young-${Re}`))
```

#### 2479. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27773` → after: `L27773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27773) · [Before (L27773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27773)

```diff
-                         children: [(0, EU.jsx)(HU.c, {
+                         children: [(0, De.jsx)(Ve.b, {
```

#### 2480. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27784` → after: `L27784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27784) · [Before (L27784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27784)

```diff
-                       return 1 === eU.length ? `${jU("line")} ${eU[0]}` : `${jU("lines")} ${TQ(eU.map(String),jU)}`
+                       return 1 === Ne.length ? `${Pe("line")} ${Ne[0]}` : `${Pe("lines")} ${QG(Ne.map(String),Pe)}`
```

#### 2481. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27800` → after: `L27800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27800) · [Before (L27800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27800)

```diff
-                           children: [(0, EU.jsx)(HU.c, {
+                           children: [(0, De.jsx)(Ve.b, {
```

#### 2482. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27863` → after: `L27863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27863) · [Before (L27863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27863)

```diff
-                         }), " ", nU ? pU : KU]
+                         }), " ", Me ? Ye : te]
```

#### 2483. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27896` → after: `L27896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27896) · [Before (L27896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27896)

```diff
-                             children: [(0, EU.jsx)(HU.c, {
+                             children: [(0, De.jsx)(Ve.b, {
```

#### 2484. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27942` → after: `L27942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27942) · [Before (L27942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27942)

```diff
-                           children: [(0, EU.jsx)(HU.c, {
+                           children: [(0, De.jsx)(Ve.b, {
```

#### 2485. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27986` → after: `L27986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27986) · [Before (L27986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27986)

```diff
-                             children: "insert" === jU.kind ? `  ${UU}` : UU
+                             children: "insert" === Pe.kind ? `  ${ee}` : ee
```

#### 2486. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27988` → after: `L27988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27988) · [Before (L27988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27988)

```diff
-                         }, `added-${eU}`))), "insert" === jU.kind && jU.next.map(((UU, jU) => (0, EU.jsxs)("span", {
+                         }, `added-${Ne}`))), "insert" === Pe.kind && Pe.next.map(((ee, Pe) => (0, De.jsxs)("span", {
```

#### 2487. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27994` → after: `L27994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27994) · [Before (L27994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27994)

```diff
-                             children: `  ${UU}`
+                             children: `  ${ee}`
```

#### 2488. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27996` → after: `L27996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R27996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L27996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L27996) · [Before (L27996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L27996)

```diff
-                         }, `next-${jU}`))), "insert" === jU.kind && jU.next.length >= fQ && (0, EU.jsxs)("span", {
+                         }, `next-${Pe}`))), "insert" === Pe.kind && Pe.next.length >= VG && (0, De.jsxs)("span", {
```

#### 2489. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28028` → after: `L28028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28028) · [Before (L28028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28028)

```diff
-                           children: [(0, EU.jsx)(HU.c, {
+                           children: [(0, De.jsx)(Ve.b, {
```

#### 2490. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28088` → after: `L28088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28088) · [Before (L28088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28088)

```diff
-                       return [UU, ...jU.map((UU => "string" === typeof UU ? UU : "code" in UU ? UU.code : ""))].join(" ")
+                       return [ee, ...Pe.map((ee => "string" === typeof ee ? ee : "code" in ee ? ee.code : ""))].join(" ")
```

#### 2491. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28101` → after: `L28101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28101) · [Before (L28101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28101)

```diff
-                         children: [(0, EU.jsx)(HU.c, {
+                         children: [(0, De.jsx)(Ve.b, {
```

#### 2492. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28104` → after: `L28104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28104) · [Before (L28104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28104)

```diff
-                         }), FU("Your events"), (0, EU.jsx)(HU.c, {
+                         }), qe("Your events"), (0, De.jsx)(Ve.b, {
```

#### 2493. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28112` → after: `L28112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28112) · [Before (L28112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28112)

```diff
-                         return void 0 === nU ? null : `${jU("Only")} ${(0,xO.j)(nU)} ${jU("players this week, so these are hints.")}`
+                         return void 0 === Me ? null : `${Pe("Only")} ${(0,fy.h)(Me)} ${Pe("players this week, so these are hints.")}`
```

#### 2494. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28122` → after: `L28122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28122) · [Before (L28122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28122)

```diff
-                             pU = "spot" === OU.kind && mq(UU.eventType) && "" !== OU.value ? `${UU.eventType}: ${OU.value}` : null,
+                             Ye = "spot" === ye.kind && GQ(ee.eventType) && "" !== ye.value ? `${ee.eventType}: ${ye.value}` : null,
```

#### 2495. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28164` → after: `L28164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28164) · [Before (L28164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28164)

```diff
-                           missing: `${FU("Want to see what players do? Add one tracking line: see")} "${null!==nU&&void 0!==nU?nU:""}" ${FU("below.")}`,
+                           missing: `${qe("Want to see what players do? Add one tracking line: see")} "${null!==Me&&void 0!==Me?Me:""}" ${qe("below.")}`,
```

#### 2496. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28173` → after: `L28173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28173) · [Before (L28173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28173)

```diff
-                           const UU = OU.days < 7 ? ` (${OU.days} ${1===OU.days?FU("day"):FU("days")})` : "",
+                           const ee = ye.days < 7 ? ` (${ye.days} ${1===ye.days?qe("day"):qe("days")})` : "",
```

#### 2497. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28175` → after: `L28175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28175) · [Before (L28175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28175)

```diff
-                           pU = 0 === OU.players ? FU("No players this week, so treat the reasons below as guesses.") : `${FU("Only")} ${OU.players} ${jU}${UU}: ${FU("too few to tell why people leave, so treat the reasons below as guesses.")}`, KU = OU.eventTypes
+                           Ye = 0 === ye.players ? qe("No players this week, so treat the reasons below as guesses.") : `${qe("Only")} ${ye.players} ${Pe}${ee}: ${qe("too few to tell why people leave, so treat the reasons below as guesses.")}`, te = ye.eventTypes
```

#### 2498. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28178` → after: `L28178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28178) · [Before (L28178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28178)

```diff
-                         0 === jU.length && KU.length > 0 ? TU = [`${FU("You already log")} `, ...aH(KU.slice(0, zH), FU), `: ${FU("they will say more as players come.")}`] : 0 === jU.length && null !== nU && (TU = [`${FU("Start with the line under")} "${nU}" ${FU("below.")}`]);
+                         0 === Pe.length && te.length > 0 ? le = [`${qe("You already log")} `, ...mV(te.slice(0, hV), qe), `: ${qe("they will say more as players come.")}`] : 0 === Pe.length && null !== Me && (le = [`${qe("Start with the line under")} "${Me}" ${qe("below.")}`]);
```

#### 2499. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28180` → after: `L28180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28180) · [Before (L28180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28180)

```diff
-                         return jU.length > 0 ? wU = [`${FU("Studio shows each one after about")} ${bt} ${FU("players send it")}: `, {
+                         return Pe.length > 0 ? se = [`${qe("Studio shows each one after about")} ${rd} ${qe("players send it")}: `, {
```

#### 2500. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28182` → after: `L28182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28182) · [Before (L28182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28182)

```diff
-                         }] : "fewPlayers" === OU.kind && (wU = [`${FU("Studio can say why players leave after about")} ${st} ${FU("players a week")}: `, {
+                         }] : "fewPlayers" === ye.kind && (se = [`${qe("Studio can say why players leave after about")} ${Gd} ${qe("players a week")}: `, {
```

#### 2501. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28195` → after: `L28195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28195) · [Before (L28195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28195)

```diff
-                       }), lU = `${eU.length} ${1===eU.length?KU("event to log"):KU("events to log")}`;
+                       }), Le = `${Ne.length} ${1===Ne.length?te("event to log"):te("events to log")}`;
```

#### 2502. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28202` → after: `L28202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28202) · [Before (L28202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28202)

```diff
-                           children: [(0, EU.jsx)(HU.c, {
+                           children: [(0, De.jsx)(Ve.b, {
```

#### 2503. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28217` → after: `L28217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28217) · [Before (L28217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28217)

```diff
-                         }), 0 === eU.length ? AU : (0, EU.jsxs)("details", {
+                         }), 0 === Ne.length ? Re : (0, De.jsxs)("details", {
```

#### 2504. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28220` → after: `L28220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28220) · [Before (L28220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28220)

```diff
-                             children: [(0, EU.jsx)(HU.c, {
+                             children: [(0, De.jsx)(Ve.b, {
```

#### 2505. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28274` → after: `L28274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28274) · [Before (L28274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28274)

```diff
-                                   className: `StudioAiJourneyVerdict StudioAiJourneyVerdict-${UU.verdict}`,
+                                   className: `StudioAiJourneyVerdict StudioAiJourneyVerdict-${ee.verdict}`,
```

#### 2506. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28286` → after: `L28286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28286) · [Before (L28286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28286)

```diff
-                             className: `StudioAiJourneyStep StudioAiJourneyStep-${UU.verdict}`,
+                             className: `StudioAiJourneyStep StudioAiJourneyStep-${ee.verdict}`,
```

#### 2507. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28322` → after: `L28322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28322) · [Before (L28322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28322)

```diff
-                         children: [(0, EU.jsx)(HU.c, {
+                         children: [(0, De.jsx)(Ve.b, {
```

#### 2508. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28373` → after: `L28373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28373) · [Before (L28373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28373)

```diff
-                       } = (0, JU.P)(), [IU, GU] = (0, nU.useState)(null), hU = null !== tU && function(UU) {
+                       } = (0, me.D)(), [ne, Ue] = (0, Me.useState)(null), we = null !== de && function(ee) {
```

#### 2509. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28393-L28394` → after: `L28393-L28394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28393-L28394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28393-L28394) · [Before (L28393-L28394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28393-L28394)

```diff
-                           for (const [, eU] of(0, vO.g)(UU, cR, vO.m))
-                             if (!jU.has(`api.${eU}`)) return !0;
+                           for (const [, Ne] of(0, Iy.h)(ee, ZS, Iy.n))
+                             if (!Pe.has(`api.${Ne}`)) return !0;
```

#### 2510. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28396` → after: `L28396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28396) · [Before (L28396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28396)

```diff
-                         }(KU, null !== aU && void 0 !== aU ? aU : new Set)), [KU, aU]);
+                         }(te, null !== ue && void 0 !== ue ? ue : new Set)), [te, ue]);
```

#### 2511. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28415` → after: `L28415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28415) · [Before (L28415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28415)

```diff
-                           journey: null !== AU && void 0 !== AU ? AU : null,
+                           journey: null !== Re && void 0 !== Re ? Re : null,
```

#### 2512. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28442` → after: `L28442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28442) · [Before (L28442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28442)

```diff
-                           isCodeInPlaceOpen: null === RU ? !0 === WU : JJ(RU),
+                           isCodeInPlaceOpen: null === Se ? !0 === he : Rm(Se),
```

#### 2513. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28456` → after: `L28456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28456) · [Before (L28456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28456)

```diff
-                         UU.length > 0 && console.info(`The Studio AI answer cited ${UU.length} statistics Studio doesn't have, which are left out`, UU)
+                         ee.length > 0 && console.info(`The Studio AI answer cited ${ee.length} statistics Studio doesn't have, which are left out`, ee)
```

#### 2514. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28460` → after: `L28460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28460) · [Before (L28460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28460)

```diff
-                           children: 1 === kU ? YU("Studio left out 1 idea that doesn't fit your game.") : `${YU("Studio left out")} ${kU} ${YU("ideas that don't fit your game")}.`
+                           children: 1 === Ce ? Ae("Studio left out 1 idea that doesn't fit your game.") : `${Ae("Studio left out")} ${Ce} ${Ae("ideas that don't fit your game")}.`
```

#### 2515. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28464` → after: `L28464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28464) · [Before (L28464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28464)

```diff
-                           children: [(0, EU.jsx)(HU.c, {
+                           children: [(0, De.jsx)(Ve.b, {
```

#### 2516. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28469` → after: `L28469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28469) · [Before (L28469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28469)

```diff
-                         dU = null !== (jU = null !== WU && void 0 !== WU ? WU : null === CU || void 0 === CU ? void 0 : CU.sections.some((UU => "fixFirst" === UU.key && UU.heading === uT("fixFirst", !0)))) && void 0 !== jU && jU,
+                         be = null !== (Pe = null !== he && void 0 !== he ? he : null === re || void 0 === re ? void 0 : re.sections.some((ee => "fixFirst" === ee.key && ee.heading === ll("fixFirst", !0)))) && void 0 !== Pe && Pe,
```

#### 2517. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28476` → after: `L28476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28476) · [Before (L28476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28476)

```diff
-                         ej = UU => 0 === uA(UU).length ? UU : AA(UU),
+                         NP = ee => 0 === sR(ee).length ? ee : QR(ee),
```

#### 2518. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28479` → after: `L28479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28479) · [Before (L28479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28479)

```diff
-                         Oj = null !== (eU = null === Fj || void 0 === Fj ? void 0 : Fj.nextChange) && void 0 !== eU ? eU : null,
+                         yP = null !== (Ne = null === qP || void 0 === qP ? void 0 : qP.nextChange) && void 0 !== Ne ? Ne : null,
```

#### 2519. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28492` → after: `L28492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28492) · [Before (L28492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28492)

```diff
-                       const Kj = null !== lU && void 0 !== lU ? lU : [],
+                       const tP = null !== Le && void 0 !== Le ? Le : [],
```

#### 2520. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28494` → after: `L28494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28494) · [Before (L28494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28494)

```diff
-                         wj = null !== mU && void 0 !== mU ? mU : CU,
+                         sP = null !== Be && void 0 !== Be ? Be : re,
```

#### 2521. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28496` → after: `L28496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28496) · [Before (L28496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28496)

```diff
-                         uj = void 0 === qj || qj === nj ? Fj : Ta(ej(qj.markdown)),
+                         xP = void 0 === QP || QP === MP ? qP : tu(NP(QP.markdown)),
```

#### 2522. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28498` → after: `L28498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28498) · [Before (L28498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28498)

```diff
-                         lj = null !== (FU = null === uj || void 0 === uj ? void 0 : uj.nextChange) && void 0 !== FU ? FU : Oj,
+                         LP = null !== (qe = null === xP || void 0 === xP ? void 0 : xP.nextChange) && void 0 !== qe ? qe : yP,
```

#### 2523. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28503` → after: `L28503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28503) · [Before (L28503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28503)

```diff
-                         Wj = null === SU ? [] : Xt(SU, dS(`${CU.summary}\n${null!==(OU=null===nj||void 0===nj?void 0:nj.markdown)&&void 0!==OU?OU:""}`), RU),
+                         hP = null === je ? [] : Zd(je, cj(`${re.summary}\n${null!==(ye=null===MP||void 0===MP?void 0:MP.markdown)&&void 0!==ye?ye:""}`), Se),
```

#### 2524. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28514` → after: `L28514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28514) · [Before (L28514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28514)

```diff
-                         }(null !== SU && void 0 !== SU ? SU : [], null !== cU && void 0 !== cU ? cU : [], Wj, dS(aj)) : [],
+                         }(null !== je && void 0 !== je ? je : [], null !== Ke && void 0 !== Ke ? Ke : [], hP, cj(uP)) : [],
```

#### 2525. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28522` → after: `L28522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28522) · [Before (L28522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28522)

```diff
-                         tj = null === BU ? [] : VH(BU, [...Wj, ...zj], `${aj}\n${function(UU,jU,eU,nU,FU,OU){if(null===UU||null===jU||!OU.isOlder)return"";const pU=Yf(UU,jU,eU,OU.constantLines),KU=null===pU?null:ZX(pU,jU,nU);return null===KU?"":LQ("",hX(KU,OU.t,FU))}(Oj,DU,uU,XU, … [truncated]
+                         dP = null === Je ? [] : UV(Je, [...hP, ...HP], `${uP}\n${function(ee,Pe,Ne,Me,qe,ye){if(null===ee||null===Pe||!ye.isOlder)return"";const Ye=vX(ee,Pe,Ne,ye.constantLines),te=null===Ye?null:DW(Ye,Pe,Me);return null===te?"":KG("",nW(te,ye.t,qe))}(yP,Fe,xe,We, … [truncated]
```

#### 2526. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28528-L28529` → after: `L28528-L28529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28528-L28529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28528-L28529) · [Before (L28528-L28529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28528-L28529)

```diff
-                             OU = new RegExp(`(?:${(0,xO.j)(UU.players)}|${Math.round(UU.players)})(?![\\d]|[,.]\\d|\\s*%)`),
-                             pU = (0, vO.g)(jU, OU, (0, vO.k)("\\d,.")).length > 0;
+                             ye = new RegExp(`(?:${(0,fy.h)(ee.players)}|${Math.round(ee.players)})(?![\\d]|[,.]\\d|\\s*%)`),
+                             Ye = (0, Iy.h)(Pe, ye, (0, Iy.m)("\\d,.")).length > 0;
```

#### 2527. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28537` → after: `L28537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28537) · [Before (L28537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28537)

```diff
-                             FU = (0, xO.j)(UU.players);
+                             qe = (0, fy.h)(ee.players);
```

#### 2528. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L28539` → after: `L28539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R28539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L28539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/122.js#L28539) · [Before (L28539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/122.js#L28539)

```diff
-                             parts: [`${eU("Of the")} ${(0,xO.j)(UU.fromPlayers)} ${eU("players who got to")} ${UU.step}, ${FU} ${eU("later had")} `, {
+                             parts: [`${Ne("Of the")} ${(0,fy.h)(ee.fromPlayers)} ${Ne("players who got to")} ${ee.step}, ${qe} ${Ne("later had")} `, {
```
