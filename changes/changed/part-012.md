# Changed — Bundle Modifications Report (Part 012 / 088)

- **Updated at**: `2026-12-23T00:39 JST`
- **Part**: `12 / 88` (**366** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 011](part-011.md) · [Part 013 →](part-013.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/116.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/116.js` (2840 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6)

#### 1942. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21030-L21039` → after: `L20740-L20749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20740-L20749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L20740-L20749) · [Before (L21030-L21039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21030-L21039)

```diff
-                       if (JE || void 0 === yE && (eE || /^\s+who\b/i.test(TE))) return [];
-                       const bE = EE.slice(0, UE),
-                         HE = null !== (lE = null === yE || void 0 === yE ? void 0 : yE[2]) && void 0 !== lE ? lE : PB.test(bE) ? "stayed" : oB.test(bE) ? "left" : null;
-                       if (uE && null === HE) return [];
-                       const hE = qE.map((EE => "sessions" === EE.noun ? EE.side : null));
-                       if (!(null === HE || hE.includes(HE) && hE.every((EE => null === EE || EE === HE)))) return [];
-                       if (void 0 === yE) return [{
-                         start: DE,
-                         end: DE + AE[0].length,
-                         text: oE,
+                       if (pk || void 0 === Ck && (Xk || /^\s+who\b/i.test(qk))) return [];
+                       const Rk = kk.slice(0, Hk),
+                         Pk = null !== (xk = null === Ck || void 0 === Ck ? void 0 : Ck[2]) && void 0 !== xk ? xk : xD.test(Rk) ? "stayed" : HD.test(Rk) ? "left" : null;
+                       if (Qk && null === Pk) return [];
+                       const Lk = dk.map((kk => "sessions" === kk.noun ? kk.side : null));
+                       if (!(null === Pk || Lk.includes(Pk) && Lk.every((kk => null === kk || kk === Pk)))) return [];
+                       if (void 0 === Ck) return [{
+                         start: Jk,
+                         end: Jk + Uk[0].length,
+                         text: lk,
```

#### 1943. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21042` → after: `L20752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L20752) · [Before (L21042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21042)

```diff
-                       const [jE, zE] = yE, QE = jE.exec(TE);
+                       const [ik, Ik] = Ck, Tk = ik.exec(qk);
```

#### 1944. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21044-L21046` → after: `L20754-L20756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20754-L20756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L20754-L20756) · [Before (L21044-L21046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21044-L21046)

```diff
-                         start: DE,
-                         end: DE + AE[0].length + QE[0].length,
-                         text: `${oE}${QE[1]}${/\bwho\b/i.test(QE[0])?"that ":""}${zE}`,
+                         start: Jk,
+                         end: Jk + Uk[0].length + Tk[0].length,
+                         text: `${lk}${Tk[1]}${/\bwho\b/i.test(Tk[0])?"that ":""}${Ik}`,
```

#### 1945. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21051-L21054` → after: `L20761-L20764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20761-L20764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L20761-L20764) · [Before (L21051-L21054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21051-L21054)

```diff
-                     function WB(EE) {
-                       var mE;
-                       const XE = /^(\d[\d,]*)(\.\d+)?([kK])?$/.exec(EE);
-                       return null === XE || void 0 !== XE[2] && void 0 === XE[3] ? null : Math.round(Number(`${XE[1].replace(/,/g,"")}${null!==(mE=XE[2])&&void 0!==mE?mE:""}`) * (void 0 === XE[3] ? 1 : 1e3))
+                     function LD(kk) {
+                       var mk;
+                       const Gk = /^(\d[\d,]*)(\.\d+)?([kK])?$/.exec(kk);
+                       return null === Gk || void 0 !== Gk[2] && void 0 === Gk[3] ? null : Math.round(Number(`${Gk[1].replace(/,/g,"")}${null!==(mk=Gk[2])&&void 0!==mk?mk:""}`) * (void 0 === Gk[3] ? 1 : 1e3))
```

#### 1946. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21056-L21061` → after: `L20766-L20771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20766-L20771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L20766-L20771) · [Before (L21056-L21061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21056-L21061)

```diff
-                     const xB = /\b(?:all[- ]time|ever|total|in total|since logging|altogether|so far)\b/i,
-                       NB = /\b(?:(?:this|a|per|past|last|that|each|every)\s+(?:week|7 days)|weekly)\b/i,
-                       FB = /\b(?:(?:this|per|past|last|each|every)\s+(?:day|month|\d+\s+days?)|today|yesterday|daily|monthly)\b/i,
-                       wB = /^\s*(?:seconds?|secs?|s\b|minutes?|mins?|hours?|days?|blocks?|coins?|gold|hp|damage|times|x\b|y\b|z\b)/i,
-                       GB = /\b[xyz]\s*[:=]?\s*-?$/i,
-                       vB = /^\s+(?:of\s+(?:your|the|all|these|those|my)\s+)?(?:[A-Za-z_]+\s+)?(?:players?|people|kids|deaths?|kills?)\b/i;
+                     const iD = /\b(?:all[- ]time|ever|total|in total|since logging|altogether|so far)\b/i,
+                       ID = /\b(?:(?:this|a|per|past|last|that|each|every)\s+(?:week|7 days)|weekly)\b/i,
+                       TD = /\b(?:(?:this|per|past|last|each|every)\s+(?:day|month|\d+\s+days?)|today|yesterday|daily|monthly)\b/i,
+                       vD = /^\s*(?:seconds?|secs?|s\b|minutes?|mins?|hours?|days?|blocks?|coins?|gold|hp|damage|times|x\b|y\b|z\b)/i,
+                       SD = /\b[xyz]\s*[:=]?\s*-?$/i,
+                       uD = /^\s+(?:of\s+(?:your|the|all|these|those|my)\s+)?(?:[A-Za-z_]+\s+)?(?:players?|people|kids|deaths?|kills?)\b/i;
```

#### 1947. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21063-L21066` → after: `L20773-L20776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20773-L20776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L20773-L20776) · [Before (L21063-L21066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21063-L21066)

```diff
-                     function nB(EE, mE, XE) {
-                       var uE;
-                       const OE = vB.exec(EE.slice(mE)),
-                         pE = mE + (null !== (uE = null === OE || void 0 === OE ? void 0 : OE[0].length) && void 0 !== uE ? uE : 0);
+                     function DD(kk, mk, Gk) {
+                       var Qk;
+                       const hk = uD.exec(kk.slice(mk)),
+                         ck = mk + (null !== (Qk = null === hk || void 0 === hk ? void 0 : hk[0].length) && void 0 !== Qk ? Qk : 0);
```

#### 1948. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21068-L21070` → after: `L20778-L20780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20778-L20780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L20778-L20780) · [Before (L21068-L21070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21068-L21070)

```diff
-                         start: pE,
-                         end: pE,
-                         text: ")" === EE[pE] ? `, ${XE}` : ` (${XE})`,
+                         start: ck,
+                         end: ck,
+                         text: ")" === kk[ck] ? `, ${Gk}` : ` (${Gk})`,
```

#### 1949. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21074-L21075` → after: `L20784-L20785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20784-L20785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L20784-L20785) · [Before (L21074-L21075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21074-L21075)

```diff
-                     const VB = /(?:->|\u2192|=>|\bto|\bfrom|\bby|\babout|\baround|\broughly|\bnearly|\balmost|\bover|\bunder|~)[\s*_]*$/i,
-                       YB = /^[\s*_]*(?:->|\u2192|=>|more\b|extra\b|fewer\b|additional\b|less\b)/i;
+                     const aD = /(?:->|\u2192|=>|\bto|\bfrom|\bby|\babout|\baround|\broughly|\bnearly|\balmost|\bover|\bunder|~)[\s*_]*$/i,
+                       wD = /^[\s*_]*(?:->|\u2192|=>|more\b|extra\b|fewer\b|additional\b|less\b)/i;
```

#### 1950. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21077-L21078` → after: `L20787-L20788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20787-L20788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L20787-L20788) · [Before (L21077-L21078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21077-L21078)

```diff
-                     function kB(EE, mE) {
-                       return mE ? String(EE) : EE.toLocaleString("en-US")
+                     function ED(kk, mk) {
+                       return mk ? String(kk) : kk.toLocaleString("en-US")
```

#### 1951. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21080` → after: `L20790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L20790) · [Before (L21080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21080)

```diff
-                     const rB = {
+                     const YD = {
```

#### 1952. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21090-L21094` → after: `L20800-L20804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20800-L20804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L20800-L20804) · [Before (L21090-L21094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21090-L21094)

```diff
-                       ZB = /\b(return|returns|returned|returning|come back|comes back|came back|coming back)(?:\s+to\s+play)?\s+((?:about|around|nearly)\s+)?$/i,
-                       dB = /^(\s+)(?:returns|return visits|comebacks)(?=\s+(?:per|a|each|for each)\s+(?:player|person)\b)/i,
-                       aB = /^(\s+more\s+)(?:players|people)\s+(?:come back|return)\b/i;
-                     const tB = [function(EE, mE) {
-                       return Ay(EE, mE.goodStages).flatMap((XE => {
+                       OD = /\b(return|returns|returned|returning|come back|comes back|came back|coming back)(?:\s+to\s+play)?\s+((?:about|around|nearly)\s+)?$/i,
+                       KD = /^(\s+)(?:returns|return visits|comebacks)(?=\s+(?:per|a|each|for each)\s+(?:player|person)\b)/i,
+                       bD = /^(\s+more\s+)(?:players|people)\s+(?:come back|return)\b/i;
+                     const tD = [function(kk, mk) {
+                       return cC(kk, mk.goodStages).flatMap((Gk => {
```

#### 1953. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21096-L21104` → after: `L20806-L20814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20806-L20814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L20806-L20814) · [Before (L21096-L21104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21096-L21104)

```diff
-                           start: uE,
-                           end: OE
-                         } = XE;
-                         const pE = EE.slice(uE, OE),
-                           lE = /^(?:many|a\s+lot\s+of|lots\s+of)\b/i.exec(pE);
-                         if (null !== lE) return [{
-                           start: uE,
-                           end: uE + lE[0].length,
-                           text: fB("some", pE),
+                           start: Qk,
+                           end: hk
+                         } = Gk;
+                         const ck = kk.slice(Qk, hk),
+                           xk = /^(?:many|a\s+lot\s+of|lots\s+of)\b/i.exec(ck);
+                         if (null !== xk) return [{
+                           start: Qk,
+                           end: Qk + xk[0].length,
+                           text: oD("some", ck),
```

#### 1954. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21107-L21115` → after: `L20817-L20825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20817-L20825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L20817-L20825) · [Before (L21107-L21115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21107-L21115)

```diff
-                         const UE = /^(?:the\s+)?(?:most|majority)(\s+of)?(.*)$/is.exec(pE);
-                         if (null === UE) return [];
-                         const DE = UE[2],
-                           qE = /^\s*\(\s*(\d+(?:\.\d+)?)%\s*\)/.exec(EE.slice(OE));
-                         if (null !== qE && "sessions" === QB(zB(mE.facts, qE[1])) && function(EE, mE, XE, uE, OE) {
-                             const pE = EE.slice(XE),
-                               lE = eB.find((EE => {
-                                 let [mE] = EE;
-                                 return mE.test(pE)
+                         const Hk = /^(?:the\s+)?(?:most|majority)(\s+of)?(.*)$/is.exec(ck);
+                         if (null === Hk) return [];
+                         const Jk = Hk[2],
+                           dk = /^\s*\(\s*(\d+(?:\.\d+)?)%\s*\)/.exec(kk.slice(hk));
+                         if (null !== dk && "sessions" === UD(XD(mk.facts, dk[1])) && function(kk, mk, Gk, Qk, hk) {
+                             const ck = kk.slice(Gk),
+                               xk = hD.find((kk => {
+                                 let [mk] = kk;
+                                 return mk.test(ck)
```

#### 1955. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21117-L21128` → after: `L20827-L20838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20827-L20838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L20827-L20838) · [Before (L21117-L21128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21117-L21128)

```diff
-                               UE = /[,;:](?=\s)|[.!?](?!\d)/.exec(pE),
-                               DE = pE.slice(0, null === UE ? pE.length : UE.index),
-                               qE = yB.test(DE) || OE.facts.stepNames.some((EE => hB(DE, EE))),
-                               CE = zB(OE.facts, uE).map((EE => "sessions" === EE.noun ? EE.side : null));
-                             if (void 0 === lE || qE || !CE.every((EE => null === EE || EE === lE[2]))) return !1;
-                             const IE = `${EE.slice(0,mE)}${uE}% of players${EE.slice(XE)}`,
-                               cE = KB(IE, OE).find((EE => EE.start === mE));
-                             return void 0 !== cE && gB(IE, cE, OE, !1).length > 0
-                           }(EE, uE, OE + qE[0].length, qE[1], mE)) return [{
-                           start: uE,
-                           end: OE + qE[0].length,
-                           text: `${qE[1]}% of players`,
+                               Hk = /[,;:](?=\s)|[.!?](?!\d)/.exec(ck),
+                               Jk = ck.slice(0, null === Hk ? ck.length : Hk.index),
+                               dk = ZD.test(Jk) || hk.facts.stepNames.some((kk => nD(Jk, kk))),
+                               Zk = XD(hk.facts, Qk).map((kk => "sessions" === kk.noun ? kk.side : null));
+                             if (void 0 === xk || dk || !Zk.every((kk => null === kk || kk === xk[2]))) return !1;
+                             const jk = `${kk.slice(0,mk)}${Qk}% of players${kk.slice(Gk)}`,
+                               Mk = RD(jk, hk).find((kk => kk.start === mk));
+                             return void 0 !== Mk && PD(jk, Mk, hk, !1).length > 0
+                           }(kk, Qk, hk + dk[0].length, dk[1], mk)) return [{
+                           start: Qk,
+                           end: hk + dk[0].length,
+                           text: `${dk[1]}% of players`,
```

#### 1956. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21131-L21135` → after: `L20841-L20845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20841-L20845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L20841-L20845) · [Before (L21131-L21135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21131-L21135)

```diff
-                         const CE = (0, Zp.e)(function(EE, mE) {
-                             return EE.slice(...(0, rp.M)(EE, mE))
-                           }(EE, uE), DB, Zp.s).map((EE => Number(EE[1]))),
-                           IE = null === qE ? Math.max(...CE) : Number(qE[1]),
-                           cE = /^\s+(?:your|the|all|these|those|my|them)\b/i.test(DE);
+                         const Zk = (0, Nc.g)(function(kk, mk) {
+                             return kk.slice(...(0, Bc.K)(kk, mk))
+                           }(kk, Qk), fu, Nc.q).map((kk => Number(kk[1]))),
+                           jk = null === dk ? Math.max(...Zk) : Number(dk[1]),
+                           Mk = /^\s+(?:your|the|all|these|those|my|them)\b/i.test(Jk);
```

#### 1957. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21137-L21139` → after: `L20847-L20849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20847-L20849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L20847-L20849) · [Before (L21137-L21139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21137-L21139)

```diff
-                           start: uE,
-                           end: OE,
-                           text: fB((IE >= 45 ? "nearly half of" : IE >= 30 ? cE ? "many of" : "many" : cE ? "some of" : "some") + DE, pE),
+                           start: Qk,
+                           end: hk,
+                           text: oD((jk >= 45 ? "nearly half of" : jk >= 30 ? Mk ? "many of" : "many" : Mk ? "some of" : "some") + Jk, ck),
```

#### 1958. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21143-L21150` → after: `L20853-L20860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20853-L20860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L20853-L20860) · [Before (L21143-L21150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21143-L21150)

```diff
-                     }, function(EE, mE) {
-                       const XE = [...mE.facts.shares].flatMap((EE => {
-                         let [mE, XE] = EE;
-                         return XE.flatMap((EE => {
-                           if ("players" !== EE.noun || null === EE.step) return [];
-                           const XE = [EE.step.from, EE.step.to].flatMap((EE => {
-                             const mE = null === EE || void 0 === EE ? void 0 : EE.split(": ")[1];
-                             return null === EE ? [] : void 0 !== mE && /^[a-z_]{4,}$/i.test(mE) ? [EE, mE] : [EE]
+                     }, function(kk, mk) {
+                       const Gk = [...mk.facts.shares].flatMap((kk => {
+                         let [mk, Gk] = kk;
+                         return Gk.flatMap((kk => {
+                           if ("players" !== kk.noun || null === kk.step) return [];
+                           const Gk = [kk.step.from, kk.step.to].flatMap((kk => {
+                             const mk = null === kk || void 0 === kk ? void 0 : kk.split(": ")[1];
+                             return null === kk ? [] : void 0 !== mk && /^[a-z_]{4,}$/i.test(mk) ? [kk, mk] : [kk]
```

#### 1959. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21153-L21154` → after: `L20863-L20864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20863-L20864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L20863-L20864) · [Before (L21153-L21154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21153-L21154)

```diff
-                             value: mE,
-                             names: XE
+                             value: mk,
+                             names: Gk
```

#### 1960. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21156-L21157` → after: `L20866-L20867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20866-L20867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L20866-L20867) · [Before (L21156-L21157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21156-L21157)

```diff
-                             value: 100 - mE,
-                             names: XE
+                             value: 100 - mk,
+                             names: Gk
```

#### 1961. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21161-L21162` → after: `L20871-L20872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20871-L20872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L20871-L20872) · [Before (L21161-L21162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21161-L21162)

```diff
-                       return hs(EE, mE.facts.timeMarks, XE, hB).map((EE => ({
-                         ...EE,
+                       return eS(kk, mk.facts.timeMarks, Gk, nD).map((kk => ({
+                         ...kk,
```

#### 1962. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21165-L21169` → after: `L20875-L20879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20875-L20879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L20875-L20879) · [Before (L21165-L21169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21165-L21169)

```diff
-                     }, function(EE, mE) {
-                       return [...KB(EE, mE).flatMap((XE => gB(EE, XE, mE, !1))), ...KB(EE, mE, !0).flatMap((XE => gB(EE, XE, mE, !0)))]
-                     }, function(EE, mE) {
-                       return KB(EE, mE).flatMap((XE => {
-                         var uE;
+                     }, function(kk, mk) {
+                       return [...RD(kk, mk).flatMap((Gk => PD(kk, Gk, mk, !1))), ...RD(kk, mk, !0).flatMap((Gk => PD(kk, Gk, mk, !0)))]
+                     }, function(kk, mk) {
+                       return RD(kk, mk).flatMap((Gk => {
+                         var Qk;
```

#### 1963. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21171-L21184` → after: `L20881-L20894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20881-L20894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L20881-L20894) · [Before (L21171-L21184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21171-L21184)

```diff
-                           start: OE,
-                           end: pE,
-                           facts: lE
-                         } = XE;
-                         const UE = iB(lE);
-                         if (null === UE || !UE.isLost || null === UE.to) return [];
-                         const DE = `\`?(?:${[UE.from,UE.to].flatMap((EE=>null===EE?[]:[bB(EE)])).join("|")})\`?`,
-                           qE = null === (uE = /(\d+)$/.exec(UE.to)) || void 0 === uE ? void 0 : uE[1],
-                           CE = new RegExp(`^((?:\\s+of\\s+${CB}(?:players|people)(?:\\s+(?:who|that)\\s+reach(?:ed)?\\s+${DE})?)?)\\s+(?:(?:then|just|still)\\s+)?(?:quit|quits|leave|leaves|left|stop playing|stops playing|stopped playing|stop|stops|stopped|drop off|drops off|dropp … [truncated]
-                         if (null === CE || !JB.test(EE.slice(pE + CE[0].length))) return [];
-                         return "" === CE[1] && /^\s+(?:drop|drops)\b/i.test(CE[0]) && /\b(?:a|the|this|that|its|your)\s+$/i.test(EE.slice(0, OE)) ? [] : [{
-                           start: pE,
-                           end: pE + CE[0].length,
-                           text: `${CE[1]} didn't reach ${jB(UE.to,mE.markdown)}`,
+                           start: hk,
+                           end: ck,
+                           facts: xk
+                         } = Gk;
+                         const Hk = lD(xk);
+                         if (null === Hk || !Hk.isLost || null === Hk.to) return [];
+                         const Jk = `\`?(?:${[Hk.from,Hk.to].flatMap((kk=>null===kk?[]:[jD(kk)])).join("|")})\`?`,
+                           dk = null === (Qk = /(\d+)$/.exec(Hk.to)) || void 0 === Qk ? void 0 : Qk[1],
+                           Zk = new RegExp(`^((?:\\s+of\\s+${su}(?:players|people)(?:\\s+(?:who|that)\\s+reach(?:ed)?\\s+${Jk})?)?)\\s+(?:(?:then|just|still)\\s+)?(?:quit|quits|leave|leaves|left|stop playing|stops playing|stopped playing|stop|stops|stopped|drop off|drops off|dropp … [truncated]
+                         if (null === Zk || !JD.test(kk.slice(ck + Zk[0].length))) return [];
+                         return "" === Zk[1] && /^\s+(?:drop|drops)\b/i.test(Zk[0]) && /\b(?:a|the|this|that|its|your)\s+$/i.test(kk.slice(0, hk)) ? [] : [{
+                           start: ck,
+                           end: ck + Zk[0].length,
+                           text: `${Zk[1]} didn't reach ${eD(Hk.to,mk.markdown)}`,
```

#### 1964. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21188-L21190` → after: `L20898-L20900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20898-L20900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L20898-L20900) · [Before (L21188-L21190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21188-L21190)

```diff
-                     }, function(EE, mE) {
-                       return KB(EE, mE).flatMap((XE => {
-                         var uE, OE;
+                     }, function(kk, mk) {
+                       return RD(kk, mk).flatMap((Gk => {
+                         var Qk, hk;
```

#### 1965. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21192-L21206` → after: `L20902-L20916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20902-L20916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L20902-L20916) · [Before (L21192-L21206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21192-L21206)

```diff
-                           end: pE,
-                           facts: lE,
-                           sentence: UE
-                         } = XE;
-                         const DE = iB(lE),
-                           qE = new RegExp(`^(\\s+of\\s+)${CB}(players|people)\\b(?!['\u2019])(?!\\s+(?:who|that|at|from|on|in|of|reaching)\\b)`, "i").exec(EE.slice(pE));
-                         if (null === DE || null === DE.from || null === DE.to || null === qE) return [];
-                         const CE = SB(DE.to),
-                           IE = mE.facts.stepNames.some((EE => SB(EE) !== CE && hB(UE, EE))),
-                           cE = null === (uE = /(\d+)$/.exec(DE.from)) || void 0 === uE ? void 0 : uE[1],
-                           LE = void 0 !== cE && new RegExp(`\\b(?:after|from|between|past|beyond|once)\\b(?:[^.!?]{0,24}[^.!?\\d])?${cE}(?![\\d%])`, "i").test(UE);
-                         if (!hB(UE, DE.to) || IE || LE || TB.test(UE)) return [];
-                         const ME = HB(UE, DE.to, "i")[0][0],
-                           eE = /^[^:`]*$/.test(DE.from) ? DE.from : null === (OE = /^(.+?):\s*(\d+)$/.exec(DE.from)) || void 0 === OE ? void 0 : OE.slice(1).join(" "),
-                           AE = void 0 === eE || /[:`]/.test(ME) ? jB(DE.from, mE.markdown) : eE;
+                           end: ck,
+                           facts: xk,
+                           sentence: Hk
+                         } = Gk;
+                         const Jk = lD(xk),
+                           dk = new RegExp(`^(\\s+of\\s+)${su}(players|people)\\b(?!['\u2019])(?!\\s+(?:who|that|at|from|on|in|of|reaching)\\b)`, "i").exec(kk.slice(ck));
+                         if (null === Jk || null === Jk.from || null === Jk.to || null === dk) return [];
+                         const Zk = gD(Jk.to),
+                           jk = mk.facts.stepNames.some((kk => gD(kk) !== Zk && nD(Hk, kk))),
+                           Mk = null === (Qk = /(\d+)$/.exec(Jk.from)) || void 0 === Qk ? void 0 : Qk[1],
+                           nk = void 0 !== Mk && new RegExp(`\\b(?:after|from|between|past|beyond|once)\\b(?:[^.!?]{0,24}[^.!?\\d])?${Mk}(?![\\d%])`, "i").test(Hk);
+                         if (!nD(Hk, Jk.to) || jk || nk || dD.test(Hk)) return [];
+                         const ek = MD(Hk, Jk.to, "i")[0][0],
+                           Xk = /^[^:`]*$/.test(Jk.from) ? Jk.from : null === (hk = /^(.+?):\s*(\d+)$/.exec(Jk.from)) || void 0 === hk ? void 0 : hk.slice(1).join(" "),
+                           Uk = void 0 === Xk || /[:`]/.test(ek) ? eD(Jk.from, mk.markdown) : Xk;
```

#### 1966. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21208-L21210` → after: `L20918-L20920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20918-L20920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L20918-L20920) · [Before (L21208-L21210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21208-L21210)

```diff
-                           start: pE,
-                           end: pE + qE[0].length,
-                           text: `${qE[1]}players who reached ${AE}`,
+                           start: ck,
+                           end: ck + dk[0].length,
+                           text: `${dk[1]}players who reached ${Uk}`,
```

#### 1967. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21214` → after: `L20924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L20924) · [Before (L21214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21214)

```diff
-                     }, function(EE, mE) {
+                     }, function(kk, mk) {
```

#### 1968. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21216-L21220` → after: `L20926-L20930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20926-L20930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L20926-L20930) · [Before (L21216-L21220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21216-L21220)

```diff
-                         periods: XE,
-                         wholeCounts: uE
-                       } = mE.facts, OE = RB(EE);
-                       return [...nP(EE, XE.allTimeCounts, uE, OE).map((EE => ({
-                         ...EE,
+                         periods: Gk,
+                         wholeCounts: Qk
+                       } = mk.facts, hk = qD(kk);
+                       return [...ag(kk, Gk.allTimeCounts, Qk, hk).map((kk => ({
+                         ...kk,
```

#### 1969. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21222-L21223` → after: `L20932-L20933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20932-L20933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L20932-L20933) · [Before (L21222-L21223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21222-L21223)

```diff
-                       }))), ...kP(EE, uE, OE).map((EE => ({
-                         ...EE,
+                       }))), ...Yg(kk, Qk, hk).map((kk => ({
+                         ...kk,
```

#### 1970. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21226-L21228` → after: `L20936-L20938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20936-L20938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L20936-L20938) · [Before (L21226-L21228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21226-L21228)

```diff
-                     }, function(EE, mE) {
-                       return yR(EE, mE.facts.eventTimes, RB(EE)).map((EE => ({
-                         ...EE,
+                     }, function(kk, mk) {
+                       return Zu(kk, mk.facts.eventTimes, qD(kk)).map((kk => ({
+                         ...kk,
```

#### 1971. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21231` → after: `L20941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L20941) · [Before (L21231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21231)

```diff
-                     }, function(EE, mE) {
+                     }, function(kk, mk) {
```

#### 1972. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21233-L21254` → after: `L20943-L20964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20943-L20964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L20943-L20964) · [Before (L21233-L21254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21233-L21254)

```diff
-                         checked: XE,
-                         facts: uE
-                       } = mE;
-                       if (null === XE) return [];
-                       const OE = RB(EE);
-                       return We(EE, XE).flatMap((mE => {
-                         var XE;
-                         const pE = mE.index + mE.raw.length;
-                         if (mE.isChecked || !BB(mE.index, pE, OE)) return [];
-                         if (VB.test(EE.slice(Math.max(0, mE.index - 20), mE.index)) || YB.test(EE.slice(pE)) || Ms(EE, mE.index, pE)) return [];
-                         const lE = mE.raw.endsWith("%"),
-                           UE = lE ? Number(mE.raw.slice(0, -1)) : WB(mE.raw);
-                         if (null === UE || !lE && (UE < 1e3 || /k$/i.test(mE.raw))) return [];
-                         const DE = (lE ? [...uE.shares.keys()] : [...uE.periods.counts]).filter((EE => lE ? Math.abs(EE - UE) <= 2 : Math.abs(EE - UE) <= .03 * EE)),
-                           qE = lE && [...uE.shares.keys()].some((EE => Math.abs(100 - EE - UE) < .5));
-                         if (1 !== DE.length || qE) return [];
- ... (6 more removed lines; see GitHub link above)
+                         checked: Gk,
+                         facts: Qk
+                       } = mk;
+                       if (null === Gk) return [];
+                       const hk = qD(kk);
+                       return iX(kk, Gk).flatMap((mk => {
+                         var Gk;
+                         const ck = mk.index + mk.raw.length;
+                         if (mk.isChecked || !CD(mk.index, ck, hk)) return [];
+                         if (aD.test(kk.slice(Math.max(0, mk.index - 20), mk.index)) || wD.test(kk.slice(ck)) || cS(kk, mk.index, ck)) return [];
+                         const xk = mk.raw.endsWith("%"),
+                           Hk = xk ? Number(mk.raw.slice(0, -1)) : LD(mk.raw);
+                         if (null === Hk || !xk && (Hk < 1e3 || /k$/i.test(mk.raw))) return [];
+                         const Jk = (xk ? [...Qk.shares.keys()] : [...Qk.periods.counts]).filter((kk => xk ? Math.abs(kk - Hk) <= 2 : Math.abs(kk - Hk) <= .03 * kk)),
+                           dk = xk && [...Qk.shares.keys()].some((kk => Math.abs(100 - kk - Hk) < .5));
+                         if (1 !== Jk.length || dk) return [];
+ ... (6 more added lines; see GitHub link above)
```

#### 1973. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21258` → after: `L20968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L20968) · [Before (L21258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21258)

```diff
-                     }, function(EE, mE) {
+                     }, function(kk, mk) {
```

#### 1974. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21260-L21271` → after: `L20970-L20981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20970-L20981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L20970-L20981) · [Before (L21260-L21271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21260-L21271)

```diff
-                         allTimeCounts: XE,
-                         weeklyCounts: uE
-                       } = mE.facts.periods;
-                       if (0 === XE.size) return [];
-                       const OE = RB(EE),
-                         pE = We(EE, new Set).flatMap((EE => {
-                           const mE = WB(EE.raw),
-                             XE = EE.index + EE.raw.length;
-                           return null !== mE && BB(EE.index, XE, OE) ? [{
-                             ...EE,
-                             value: mE,
-                             end: XE
+                         allTimeCounts: Gk,
+                         weeklyCounts: Qk
+                       } = mk.facts.periods;
+                       if (0 === Gk.size) return [];
+                       const hk = qD(kk),
+                         ck = iX(kk, new Set).flatMap((kk => {
+                           const mk = LD(kk.raw),
+                             Gk = kk.index + kk.raw.length;
+                           return null !== mk && CD(kk.index, Gk, hk) ? [{
+                             ...kk,
+                             value: mk,
+                             end: Gk
```

#### 1975. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21274-L21282` → after: `L20984-L20992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20984-L20992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L20984-L20992) · [Before (L21274-L21282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21274-L21282)

```diff
-                         lE = [],
-                         UE = new Set;
-                       for (const DE of pE) {
-                         const [mE, OE] = (0, rp.M)(EE, DE.index), qE = EE.slice(mE, OE), CE = mE + Math.max(0, ...[...EE.slice(mE, DE.index).matchAll(/[,;:]\s/g)].map((EE => EE.index + 2))), IE = /[,;:]\s/.exec(EE.slice(DE.end, OE)), cE = EE.slice(CE, null === IE ? OE : DE.end +  … [truncated]
-                         if (XE.has(DE.value) && !LE && !ME && !/^\s*\(?\s*all[- ]time/i.test(EE.slice(DE.end)) && (lE.push(nB(EE, DE.end, "all time")), !UE.has(mE) && !NB.test(qE))) {
-                           UE.add(mE);
-                           for (const XE of pE) {
-                             const pE = XE.value >= 100 && !wB.test(EE.slice(XE.end));
-                             XE.index >= mE && XE.end <= OE && uE.has(XE.value) && pE && lE.push(nB(EE, XE.end, "this week"))
+                         xk = [],
+                         Hk = new Set;
+                       for (const Jk of ck) {
+                         const [mk, hk] = (0, Bc.K)(kk, Jk.index), dk = kk.slice(mk, hk), Zk = mk + Math.max(0, ...[...kk.slice(mk, Jk.index).matchAll(/[,;:]\s/g)].map((kk => kk.index + 2))), jk = /[,;:]\s/.exec(kk.slice(Jk.end, hk)), Mk = kk.slice(Zk, null === jk ? hk : Jk.end +  … [truncated]
+                         if (Gk.has(Jk.value) && !nk && !ek && !/^\s*\(?\s*all[- ]time/i.test(kk.slice(Jk.end)) && (xk.push(DD(kk, Jk.end, "all time")), !Hk.has(mk) && !ID.test(dk))) {
+                           Hk.add(mk);
+                           for (const Gk of ck) {
+                             const ck = Gk.value >= 100 && !vD.test(kk.slice(Gk.end));
+                             Gk.index >= mk && Gk.end <= hk && Qk.has(Gk.value) && ck && xk.push(DD(kk, Gk.end, "this week"))
```

#### 1976. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21286-L21287` → after: `L20996-L20997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20996-L20997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L20996-L20997) · [Before (L21286-L21287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21286-L21287)

```diff
-                       return lE
-                     }, function(EE, mE) {
+                       return xk
+                     }, function(kk, mk) {
```

#### 1977. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21289-L21305` → after: `L20999-L21015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R20999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L20999-L21015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L20999-L21015) · [Before (L21289-L21305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21289-L21305)

```diff
-                         playsPerPlayer: XE,
-                         playsPerPlayerShares: uE
-                       } = mE.facts.periods;
-                       if (0 === XE.size) return [];
-                       const OE = RB(EE);
-                       return (0, Zp.e)(EE, /(\d+(?:\.\d+)?)(%?)/g, Zp.s).flatMap((mE => {
-                         var pE, lE, UE;
-                         const DE = Number(mE[1]),
-                           qE = mE.index + mE[0].length;
-                         if (!BB(mE.index, qE, OE)) return [];
-                         const CE = EE.slice(qE);
-                         if ("%" === mE[2]) {
-                           const EE = uE.has(DE) ? aB.exec(CE) : null;
-                           return null === EE ? [] : [{
-                             start: qE,
-                             end: qE + EE[0].length,
- ... (1 more removed lines; see GitHub link above)
+                         playsPerPlayer: Gk,
+                         playsPerPlayerShares: Qk
+                       } = mk.facts.periods;
+                       if (0 === Gk.size) return [];
+                       const hk = qD(kk);
+                       return (0, Nc.g)(kk, /(\d+(?:\.\d+)?)(%?)/g, Nc.q).flatMap((mk => {
+                         var ck, xk, Hk;
+                         const Jk = Number(mk[1]),
+                           dk = mk.index + mk[0].length;
+                         if (!CD(mk.index, dk, hk)) return [];
+                         const Zk = kk.slice(dk);
+                         if ("%" === mk[2]) {
+                           const kk = Qk.has(Jk) ? bD.exec(Zk) : null;
+                           return null === kk ? [] : [{
+                             start: dk,
+                             end: dk + kk[0].length,
+ ... (1 more added lines; see GitHub link above)
```

#### 1978. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21309-L21315` → after: `L21019-L21025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21019-L21025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21019-L21025) · [Before (L21309-L21315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21309-L21315)

```diff
-                         const IE = 10 ** (null !== (pE = null === (lE = mE[1].split(".")[1]) || void 0 === lE ? void 0 : lE.length) && void 0 !== pE ? pE : 0);
-                         if (![...XE].some((EE => Math.round(EE * IE) === Math.round(DE * IE)))) return [];
-                         const cE = dB.exec(CE);
-                         if (null !== cE) return [{
-                           start: qE,
-                           end: qE + cE[0].length,
-                           text: `${cE[1]}plays`,
+                         const jk = 10 ** (null !== (ck = null === (xk = mk[1].split(".")[1]) || void 0 === xk ? void 0 : xk.length) && void 0 !== ck ? ck : 0);
+                         if (![...Gk].some((kk => Math.round(kk * jk) === Math.round(Jk * jk)))) return [];
+                         const Mk = KD.exec(Zk);
+                         if (null !== Mk) return [{
+                           start: dk,
+                           end: dk + Mk[0].length,
+                           text: `${Mk[1]}plays`,
```

#### 1979. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21318-L21320` → after: `L21028-L21030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21028-L21030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21028-L21030) · [Before (L21318-L21320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21318-L21320)

```diff
-                         const LE = /^\s+times\b(?!\s+(?:the|as|more|less|a)\b)/i.test(CE) ? ZB.exec(EE.slice(0, mE.index)) : null;
-                         if (null === LE) return [];
-                         const ME = rB[LE[1].toLowerCase().replace(/\s+/g, " ")];
+                         const nk = /^\s+times\b(?!\s+(?:the|as|more|less|a)\b)/i.test(Zk) ? OD.exec(kk.slice(0, mk.index)) : null;
+                         if (null === nk) return [];
+                         const ek = YD[nk[1].toLowerCase().replace(/\s+/g, " ")];
```

#### 1980. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21322-L21324` → after: `L21032-L21034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21032-L21034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21032-L21034) · [Before (L21322-L21324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21322-L21324)

```diff
-                           start: mE.index - LE[0].length,
-                           end: mE.index,
-                           text: `${fB(ME,LE[1])} ${null!==(UE=LE[2])&&void 0!==UE?UE:""}`,
+                           start: mk.index - nk[0].length,
+                           end: mk.index,
+                           text: `${oD(ek,nk[1])} ${null!==(Hk=nk[2])&&void 0!==Hk?Hk:""}`,
```

#### 1981. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21330-L21333` → after: `L21040-L21043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21040-L21043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21040-L21043) · [Before (L21330-L21333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21330-L21333)

```diff
-                     function Ef(EE, mE) {
-                       const XE = EE.split("\n");
-                       let uE = !1;
-                       return XE.map(((EE, OE) => MD.test(EE) ? (uE = !uE && eD(XE, OE, XE.length), EE) : uE ? EE : mE(EE))).join("\n")
+                     function BD(kk, mk) {
+                       const Gk = kk.split("\n");
+                       let Qk = !1;
+                       return Gk.map(((kk, hk) => JJ.test(kk) ? (Qk = !Qk && dJ(Gk, hk, Gk.length), kk) : Qk ? kk : mk(kk))).join("\n")
```

#### 1982. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21336-L21341` → after: `L21046-L21051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21046-L21051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21046-L21051) · [Before (L21336-L21341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21336-L21341)

```diff
-                     function mf(EE, mE, XE) {
-                       const uE = [],
-                         OE = {
-                           facts: mE,
-                           goodStages: XE,
-                           markdown: EE,
+                     function ND(kk, mk, Gk) {
+                       const Qk = [],
+                         hk = {
+                           facts: mk,
+                           goodStages: Gk,
+                           markdown: kk,
```

#### 1983. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21345-L21356` → after: `L21055-L21066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21055-L21066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21055-L21066) · [Before (L21345-L21356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21345-L21356)

```diff
-                         pE = Ef(EE, (EE => tB.reduce(((EE, mE) => function(EE, mE, XE) {
-                           const uE = RB(EE);
-                           let OE = "",
-                             pE = 0;
-                           for (const lE of [...mE].sort(((EE, mE) => EE.start - mE.start))) {
-                             if (lE.start < pE || !BB(lE.start, lE.end, uE)) continue;
-                             const mE = EE.slice(lE.start, lE.end);
-                             mE !== lE.text && (XE.push({
-                               kind: lE.kind,
-                               from: mE.trim(),
-                               to: lE.text.trim()
-                             }), OE += EE.slice(pE, lE.start) + lE.text, pE = lE.end)
+                         ck = BD(kk, (kk => tD.reduce(((kk, mk) => function(kk, mk, Gk) {
+                           const Qk = qD(kk);
+                           let hk = "",
+                             ck = 0;
+                           for (const xk of [...mk].sort(((kk, mk) => kk.start - mk.start))) {
+                             if (xk.start < ck || !CD(xk.start, xk.end, Qk)) continue;
+                             const mk = kk.slice(xk.start, xk.end);
+                             mk !== xk.text && (Gk.push({
+                               kind: xk.kind,
+                               from: mk.trim(),
+                               to: xk.text.trim()
+                             }), hk += kk.slice(ck, xk.start) + xk.text, ck = xk.end)
```

#### 1984. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21358-L21359` → after: `L21068-L21069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21068-L21069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21068-L21069) · [Before (L21358-L21359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21358-L21359)

```diff
-                           return OE + EE.slice(pE)
-                         }(EE, mE(EE, OE), uE)), EE)));
+                           return hk + kk.slice(ck)
+                         }(kk, mk(kk, hk), Qk)), kk)));
```

#### 1985. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21361-L21377` → after: `L21071-L21087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21071-L21087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21071-L21087) · [Before (L21361-L21377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21361-L21377)

```diff
-                         markdown: pE,
-                         repairs: uE
-                       }
-                     }
-                     const Xf = /^\s*(?:(?:of|the|your|all|new|more|fewer|unique|daily|returning|other|active|real|extra)\s+){0,3}(?:players?|sessions?|plays|people|visits|visitors|users|joins|kids)\b/i,
-                       uf = /^\s*(?:(?:more|less|extra|bonus)\s+)?(?:damage|dmg|health|hp|speed|chance|boost|bonus|discount|off|faster|slower|cheaper|stronger|weaker|knockback|cooldown|armou?r|defen[cs]e|resistance|heal(?:ing)?|xp|coins?|gold|price|cost|reward)\b/i;
- 
-                     function Of(EE, mE) {
-                       const XE = [];
-                       return Ef(EE, (EE => {
-                         const uE = EE.replace(/`[^`\n]+`|\[\[[^\]\n]*\]\]/g, " ");
-                         for (const OE of We(uE, mE)) {
-                           const EE = uE.slice(OE.index + OE.raw.length, OE.index + OE.raw.length + 40),
-                             mE = OE.raw.endsWith("%") && !uf.test(EE);
-                           XE.push({
-                             isChecked: OE.isChecked,
- ... (1 more removed lines; see GitHub link above)
+                         markdown: ck,
+                         repairs: Qk
+                       }
+                     }
+                     const WD = /^\s*(?:(?:of|the|your|all|new|more|fewer|unique|daily|returning|other|active|real|extra)\s+){0,3}(?:players?|sessions?|plays|people|visits|visitors|users|joins|kids)\b/i,
+                       VD = /^\s*(?:(?:more|less|extra|bonus)\s+)?(?:damage|dmg|health|hp|speed|chance|boost|bonus|discount|off|faster|slower|cheaper|stronger|weaker|knockback|cooldown|armou?r|defen[cs]e|resistance|heal(?:ing)?|xp|coins?|gold|price|cost|reward)\b/i;
+ 
+                     function zD(kk, mk) {
+                       const Gk = [];
+                       return BD(kk, (kk => {
+                         const Qk = kk.replace(/`[^`\n]+`|\[\[[^\]\n]*\]\]/g, " ");
+                         for (const hk of iX(Qk, mk)) {
+                           const kk = Qk.slice(hk.index + hk.raw.length, hk.index + hk.raw.length + 40),
+                             mk = hk.raw.endsWith("%") && !VD.test(kk);
+                           Gk.push({
+                             isChecked: hk.isChecked,
+ ... (1 more added lines; see GitHub link above)
```

#### 1986. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21380-L21406` → after: `L21090-L21116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21090-L21116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21090-L21116) · [Before (L21380-L21406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21380-L21406)

```diff
-                         return EE
-                       })), XE
-                     }
-                     const pf = /^(\s*(?:[-*+]\s+|\d+[.)]\s+)?)(?:(?:\*\*|__)try next\s*:\s*(?:\*\*|__)|(?:\*\*|__)try next(?:\*\*|__)\s*:|try next\s*:)[ \t]*(?=\S)/i,
-                       lf = /^\s*(?:[-*+]\s|\d+[.)]\s|#{1,6}(?:\s|$)|```)/;
- 
-                     function Uf(EE) {
-                       const mE = pf.exec(EE);
-                       if (null === mE) return null;
-                       const XE = EE.slice(mE[0].length);
-                       return `${mE[1]}${XE.charAt(0).toUpperCase()}${XE.slice(1)}`
-                     }
- 
-                     function Df(EE) {
-                       let mE = 0;
-                       const XE = [],
- ... (11 more removed lines; see GitHub link above)
+                         return kk
+                       })), Gk
+                     }
+                     const AD = /^(\s*(?:[-*+]\s+|\d+[.)]\s+)?)(?:(?:\*\*|__)try next\s*:\s*(?:\*\*|__)|(?:\*\*|__)try next(?:\*\*|__)\s*:|try next\s*:)[ \t]*(?=\S)/i,
+                       yD = /^\s*(?:[-*+]\s|\d+[.)]\s|#{1,6}(?:\s|$)|```)/;
+ 
+                     function FD(kk) {
+                       const mk = AD.exec(kk);
+                       if (null === mk) return null;
+                       const Gk = kk.slice(mk[0].length);
+                       return `${mk[1]}${Gk.charAt(0).toUpperCase()}${Gk.slice(1)}`
+                     }
+ 
+                     function fD(kk) {
+                       let mk = 0;
+                       const Gk = [],
+ ... (11 more added lines; see GitHub link above)
```

#### 1987. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21409-L21415` → after: `L21119-L21125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21119-L21125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21119-L21125) · [Before (L21409-L21415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21409-L21415)

```diff
-                             }(EE.markdown),
-                             OE = [];
-                           for (let pE = 0; pE < uE.length; pE++) {
-                             const lE = uE[pE],
-                               UE = lE.isCode ? null : Uf(lE.text);
-                             if (null === UE) OE.push(lE.text);
-                             else if ("tryNext" === EE.key) OE.push(UE), mE++;
+                             }(kk.markdown),
+                             hk = [];
+                           for (let ck = 0; ck < Qk.length; ck++) {
+                             const xk = Qk[ck],
+                               Hk = xk.isCode ? null : FD(xk.text);
+                             if (null === Hk) hk.push(xk.text);
+                             else if ("tryNext" === kk.key) hk.push(Hk), mk++;
```

#### 1988. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21417-L21419` → after: `L21127-L21129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21127-L21129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21127-L21129) · [Before (L21417-L21419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21417-L21419)

```diff
-                               const EE = [UE.replace(/^\s*(?:[-*+]|\d+[.)])\s+/, "").trim()];
-                               for (; pE + 1 < uE.length && "" !== uE[pE + 1].text.trim() && !lf.test(uE[pE + 1].text);) pE++, EE.push(uE[pE].text.trim());
-                               XE.push(`- ${EE.join(" ")}`), mE++
+                               const kk = [Hk.replace(/^\s*(?:[-*+]|\d+[.)])\s+/, "").trim()];
+                               for (; ck + 1 < Qk.length && "" !== Qk[ck + 1].text.trim() && !yD.test(Qk[ck + 1].text);) ck++, kk.push(Qk[ck].text.trim());
+                               Gk.push(`- ${kk.join(" ")}`), mk++
```

#### 1989. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21423-L21424` → after: `L21133-L21134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21133-L21134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21133-L21134) · [Before (L21423-L21424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21423-L21424)

```diff
-                             ...EE,
-                             markdown: OE.join("\n").trim()
+                             ...kk,
+                             markdown: hk.join("\n").trim()
```

#### 1990. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21427-L21430` → after: `L21137-L21140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21137-L21140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21137-L21140) · [Before (L21427-L21430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21427-L21430)

```diff
-                       if (0 === XE.length) return {
-                         layout: 0 === mE ? EE : {
-                           ...EE,
-                           sections: uE
+                       if (0 === Gk.length) return {
+                         layout: 0 === mk ? kk : {
+                           ...kk,
+                           sections: Qk
```

#### 1991. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21433` → after: `L21143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21143) · [Before (L21433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21433)

```diff
-                         unlabelled: mE
+                         unlabelled: mk
```

#### 1992. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21435-L21441` → after: `L21145-L21151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21145-L21151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21145-L21151) · [Before (L21435-L21441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21435-L21441)

```diff
-                       const OE = uE.findIndex((EE => "tryNext" === EE.key));
-                       if (-1 !== OE) {
-                         const EE = uE[OE],
-                           mE = /^\s*[-*+]\s/.test(EE.markdown) || "" === EE.markdown ? "\n" : "\n\n";
-                         uE[OE] = {
-                           ...EE,
-                           markdown: `${XE.join("\n")}${mE}${EE.markdown}`.trim()
+                       const hk = Qk.findIndex((kk => "tryNext" === kk.key));
+                       if (-1 !== hk) {
+                         const kk = Qk[hk],
+                           mk = /^\s*[-*+]\s/.test(kk.markdown) || "" === kk.markdown ? "\n" : "\n\n";
+                         Qk[hk] = {
+                           ...kk,
+                           markdown: `${Gk.join("\n")}${mk}${kk.markdown}`.trim()
```

#### 1993. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21444-L21445` → after: `L21154-L21155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21154-L21155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21154-L21155) · [Before (L21444-L21445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21444-L21445)

```diff
-                         const EE = uE.findIndex((EE => "fixFirst" === EE.key));
-                         uE.splice(EE + 1, 0, {
+                         const kk = Qk.findIndex((kk => "fixFirst" === kk.key));
+                         Qk.splice(kk + 1, 0, {
```

#### 1994. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21447-L21448` → after: `L21157-L21158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21157-L21158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21157-L21158) · [Before (L21447-L21448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21447-L21448)

```diff
-                           heading: qD("tryNext", !1),
-                           markdown: XE.join("\n")
+                           heading: QJ("tryNext", !1),
+                           markdown: Gk.join("\n")
```

#### 1995. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21453-L21454` → after: `L21163-L21164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21163-L21164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21163-L21164) · [Before (L21453-L21454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21453-L21454)

```diff
-                           ...EE,
-                           sections: uE.filter((EE => "" !== EE.markdown))
+                           ...kk,
+                           sections: Qk.filter((kk => "" !== kk.markdown))
```

#### 1996. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21456-L21457` → after: `L21166-L21167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21166-L21167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21166-L21167) · [Before (L21456-L21457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21456-L21457)

```diff
-                         moved: XE.length,
-                         unlabelled: mE
+                         moved: Gk.length,
+                         unlabelled: mk
```

#### 1997. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21460-L21461` → after: `L21170-L21171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21170-L21171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21170-L21171) · [Before (L21460-L21461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21460-L21461)

```diff
-                     const qf = /^(?:add|create|log|track|record|register|send|fire)\s+(?:a\s+|an\s+|the\s+)?(?:new\s+|custom\s+|separate\s+|simple\s+|analytics\s+)*(?:(?:log|event|analytics event|custom event)s?\s+(?:called\s+|named\s+|for\s+|of\s+)?)?/i,
-                       Cf = /^(?:`([^`\n]{1,80})`|"([^"\n]{1,80})"|\u201c([^\u201d\n]{1,80})\u201d)/,
+                     const rD = /^(?:add|create|log|track|record|register|send|fire)\s+(?:a\s+|an\s+|the\s+)?(?:new\s+|custom\s+|separate\s+|simple\s+|analytics\s+)*(?:(?:log|event|analytics event|custom event)s?\s+(?:called\s+|named\s+|for\s+|of\s+)?)?/i,
+                       sD = /^(?:`([^`\n]{1,80})`|"([^"\n]{1,80})"|\u201c([^\u201d\n]{1,80})\u201d)/,
```

#### 1998. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21468` → after: `L21178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21178) · [Before (L21468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21468)

```diff
-                       of = /^\s*(?:[*_`"]+\s*)?(?:,(?!\s*(?:so|because|since|as|which|to|then)\b)|&|\+|\b(?:and|plus|with|along|together|as well)\b)/i,
+                       xa = /^\s*(?:[*_`"]+\s*)?(?:,(?!\s*(?:so|because|since|as|which|to|then)\b)|&|\+|\b(?:and|plus|with|along|together|as well)\b)/i,
```

#### 1999. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21495` → after: `L21205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21205) · [Before (L21495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21495)

```diff
-                               if (!XE.startsWith(`${mE}: `)) continue;
+                               if (!Gk.startsWith(`${mk}: `)) continue;
```

#### 2000. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21504` → after: `L21214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21214) · [Before (L21504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21504)

```diff
-                           }(null !== (OE = null !== (pE = lE[1]) && void 0 !== pE ? pE : lE[2]) && void 0 !== OE ? OE : lE[3], mE) : null;
+                           }(null !== (hk = null !== (ck = xk[1]) && void 0 !== ck ? ck : xk[2]) && void 0 !== hk ? hk : xk[3], mk) : null;
```

#### 2001. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21509` → after: `L21219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21219) · [Before (L21509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21509)

```diff
-                                 return EE.isLiteralType && (uE === mE || uE.startsWith(`${mE}: `))
+                                 return kk.isLiteralType && (Qk === mk || Qk.startsWith(`${mk}: `))
```

#### 2002. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21512-L21513` → after: `L21222-L21223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21222-L21223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21222-L21223) · [Before (L21512-L21513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21512-L21513)

```diff
-                             const pE = (0, Zp.e)(mE, ef, (0, Zp.l)("\\w$")).map((EE => EE[1]));
-                             return pE.length > 0 && !pE.some((EE => OE.some((mE => new RegExp(`(?:^|[^\\w$])${(0,rp.g)(EE)}(?![\\w$])`).test(mE.where)))))
+                             const ck = (0, Nc.g)(mk, Qa, (0, Nc.m)("\\w$")).map((kk => kk[1]));
+                             return ck.length > 0 && !ck.some((kk => hk.some((mk => new RegExp(`(?:^|[^\\w$])${(0,Bc.g)(kk)}(?![\\w$])`).test(mk.where)))))
```

#### 2003. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21517` → after: `L21227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21227) · [Before (L21517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21517)

```diff
-                       if (null !== lE && Af.test(XE) && !of.test(XE.slice(lE[0].length))) {
+                       if (null !== xk && ha.test(Gk) && !xa.test(Gk.slice(xk[0].length))) {
```

#### 2004. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21519-L21520` → after: `L21229-L21230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21229-L21230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21229-L21230) · [Before (L21519-L21520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21519-L21520)

```diff
-                         const EE = (null !== (UE = null !== (DE = null !== (qE = lE[1]) && void 0 !== qE ? qE : lE[2]) && void 0 !== DE ? DE : lE[3]) && void 0 !== UE ? UE : lE[4]).trim(),
-                           XE = (null !== (CE = mE.calls) && void 0 !== CE ? CE : []).find((mE => {
+                         const kk = (null !== (Hk = null !== (Jk = null !== (dk = xk[1]) && void 0 !== dk ? dk : xk[2]) && void 0 !== Jk ? Jk : xk[3]) && void 0 !== Hk ? Hk : xk[4]).trim(),
+                           Gk = (null !== (Zk = mk.calls) && void 0 !== Zk ? Zk : []).find((mk => {
```

#### 2005. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21522` → after: `L21232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21232) · [Before (L21522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21522)

```diff
-                             return "giveItem" === mE.name && "onPlayerJoin" === mE.where.split(" > ")[0] && Tf(null !== (XE = mE.strings[0]) && void 0 !== XE ? XE : "") === Tf(EE)
+                             return "giveItem" === mk.name && "onPlayerJoin" === mk.where.split(" > ")[0] && Ja(null !== (Gk = mk.strings[0]) && void 0 !== Gk ? Gk : "") === Ja(kk)
```

#### 2006. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21556` → after: `L21266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21266) · [Before (L21556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21556)

```diff
-                             const mE = uE.indexOf(`\`${EE}\``);
+                             const mk = Qk.indexOf(`\`${kk}\``);
```

#### 2007. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21559` → after: `L21269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21269) · [Before (L21559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21559)

```diff
-                           const mE = (0, Zp.e)(uE, new RegExp(`${(0,rp.j)(EE)}(?![\\w$])`), Zp.p)[0];
+                           const mk = (0, Nc.g)(Qk, new RegExp(`${(0,Bc.h)(kk)}(?![\\w$])`), Nc.o)[0];
```

#### 2008. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21597` → after: `L21307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21307) · [Before (L21597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21597)

```diff
-                             OE = (0, iq.c)(mE.constants);
+                             hk = (0, qd.b)(mk.constants);
```

#### 2009. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21606` → after: `L21316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21316) · [Before (L21606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21606)

```diff
-                               value: (0, iq.p)(lE)
+                               value: (0, qd.t)(xk)
```

#### 2010. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21609` → after: `L21319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21319) · [Before (L21609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21609)

```diff
-                             const mE = (0, iq.u)(pE, OE);
+                             const mk = (0, qd.y)(ck, hk);
```

#### 2011. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21618` → after: `L21328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21328) · [Before (L21618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21618)

```diff
-                         return (null !== (mE = EE.messages) && void 0 !== mE ? mE : []).some((EE => {
+                         return (null !== (mk = kk.messages) && void 0 !== mk ? mk : []).some((kk => {
```

#### 2012. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21648-L21649` → after: `L21358-L21359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21358-L21359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21358-L21359) · [Before (L21648-L21649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21648-L21649)

```diff
-                       vf = new RegExp(String.raw`\b(${Gf})(the\s+next\s+\p{L}+)(?=\s*[!.,?;]|\s*$|\s+(?:before|and|for|so|now|fast|quickly)\b)`, "iu"),
-                       nf = new RegExp(String.raw`\b(${Gf})(the\s+\p{L}+(?:\s+\p{L}+)?)(?=\s*[!.?]|\s*$)`, "iu"),
+                       va = new RegExp(String.raw`\b(${Ta})(the\s+next\s+\p{L}+)(?=\s*[!.,?;]|\s*$|\s+(?:before|and|for|so|now|fast|quickly)\b)`, "iu"),
+                       Sa = new RegExp(String.raw`\b(${Ta})(the\s+\p{L}+(?:\s+\p{L}+)?)(?=\s*[!.?]|\s*$)`, "iu"),
```

#### 2013. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21658-L21659` → after: `L21368-L21369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21368-L21369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21368-L21369) · [Before (L21658-L21659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21658-L21659)

```diff
-                       const XE = (0, rp.j)(mE.toLowerCase());
-                       return new RegExp(`(?:^|[^\\p{L}\\p{N}])${XE}(?![\\p{L}\\p{N}])`, "u").test(function(EE) {
+                       const Gk = (0, Bc.h)(mk.toLowerCase());
+                       return new RegExp(`(?:^|[^\\p{L}\\p{N}])${Gk}(?![\\p{L}\\p{N}])`, "u").test(function(kk) {
```

#### 2014. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21667` → after: `L21377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21377) · [Before (L21667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21667)

```diff
-                       for (let OE = mE.start + 1; OE < mE.end; OE++) MD.test(EE[OE]) ? uE = !uE : uE && XE.push(OE);
+                       for (let hk = mk.start + 1; hk < mk.end; hk++) JJ.test(kk[hk]) ? Qk = !Qk : Qk && Gk.push(hk);
```

#### 2015. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21678` → after: `L21388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21388) · [Before (L21678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21678)

```diff
-                             return void 0 === UE || rf(XE, `${OE} Potion`) ? EE : `api.applyEffect(${mE}, ${uE}${UE}${uE}, ${Kf}, { inbuiltLevel: ${pE&&Wf.has(lE)?2:1} })`
+                             return void 0 === Hk || wa(Gk, `${hk} Potion`) ? kk : `api.applyEffect(${mk}, ${Qk}${Hk}${Qk}, ${Ca}, { inbuiltLevel: ${ck&&Ra.has(xk)?2:1} })`
```

#### 2016. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21688` → after: `L21398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21398) · [Before (L21688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21688)

```diff
-                         for (let uE = mE.start + 1; uE < mE.end; uE++) XE.has(uE) || MD.test(EE[uE]) || (EE[uE] = EE[uE].replace(Nf, ((EE, mE, XE, uE) => void 0 === mE ? uE : `${mE[0]}${XE}${uE}`)))
+                         for (let Qk = mk.start + 1; Qk < mk.end; Qk++) Gk.has(Qk) || JJ.test(kk[Qk]) || (kk[Qk] = kk[Qk].replace(La, ((kk, mk, Gk, Qk) => void 0 === mk ? Qk : `${mk[0]}${Gk}${Qk}`)))
```

#### 2017. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21711` → after: `L21421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21421) · [Before (L21711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21711)

```diff
-                             DE = null !== lE && void 0 !== lE ? lE : UE;
+                             Jk = null !== xk && void 0 !== xk ? xk : Hk;
```

#### 2018. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21715-L21717` → after: `L21425-L21427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21425-L21427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21425-L21427) · [Before (L21715-L21717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21715-L21717)

```diff
-                           if (!(null !== lE ? !rf(uE, qE.replace(/^the\s+/i, "")) : !Yf.test(IE) && !rf(uE, IE) && !rf(`${XE.from}\n${XE.to}`, IE))) return EE;
-                           const cE = `${pE.slice(0,DE.index)}${DE[1]}${OE}${pE.slice(DE.index+DE[0].length)}`;
-                           return cE.includes(mE) ? EE : (CE.set(pE, cE), `${mE}${cE}${mE}`)
+                           if (!(null !== xk ? !wa(Qk, dk.replace(/^the\s+/i, "")) : !Da.test(jk) && !wa(Qk, jk) && !wa(`${Gk.from}\n${Gk.to}`, jk))) return kk;
+                           const Mk = `${ck.slice(0,Jk.index)}${Jk[1]}${hk}${ck.slice(Jk.index+Jk[0].length)}`;
+                           return Mk.includes(mk) ? kk : (Zk.set(ck, Mk), `${mk}${Mk}${mk}`)
```

#### 2019. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21728` → after: `L21438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21438) · [Before (L21728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21728)

```diff
-                           for (const [mE, XE] of CE) EE[cE] = EE[cE].split(`"${mE}"`).join(`"${XE}"`);
+                           for (const [mk, Gk] of Zk) kk[Mk] = kk[Mk].split(`"${mk}"`).join(`"${Gk}"`);
```

#### 2020. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21736` → after: `L21446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21446) · [Before (L21736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21736)

```diff
-                         const XE = `${(0,rp.j)(EE)}(?![\\w$])`,
+                         const Gk = `${(0,Bc.h)(kk)}(?![\\w$])`,
```

#### 2021. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21738` → after: `L21448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21448) · [Before (L21738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21738)

```diff
-                         return [new RegExp(`\\bsetTimeout\\s*\\(${uE}${XE}`), new RegExp(`\\b(?:Date\\.now\\(\\)|now|currentTime)\\s*\\+${uE}${XE}`), new RegExp(`(?:^|[^\\w$.])${XE}[^;]*\\+\\s*(?:Date\\.now\\(\\)|now|currentTime)\\b`), new RegExp(`\\b(?:Date\\.now\\(\\)|now)\\s*- … [truncated]
+                         return [new RegExp(`\\bsetTimeout\\s*\\(${Qk}${Gk}`), new RegExp(`\\b(?:Date\\.now\\(\\)|now|currentTime)\\s*\\+${Qk}${Gk}`), new RegExp(`(?:^|[^\\w$.])${Gk}[^;]*\\+\\s*(?:Date\\.now\\(\\)|now|currentTime)\\b`), new RegExp(`\\b(?:Date\\.now\\(\\)|now)\\s*- … [truncated]
```

#### 2022. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21747` → after: `L21457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21457) · [Before (L21747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21747)

```diff
-                       const OE = Math.min((0, rp.Q)(EE, mE), XE);
+                       const hk = Math.min((0, Bc.M)(kk, mk), Gk);
```

#### 2023. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21751` → after: `L21461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21461) · [Before (L21751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21751)

```diff
-                         DE = (0, rp.Q)(UE, 0),
+                         Jk = (0, Bc.M)(Hk, 0),
```

#### 2024. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21756-L21757` → after: `L21466-L21467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21466-L21467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21466-L21467) · [Before (L21756-L21757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21756-L21757)

```diff
-                         IE = /^\s*[*_]*(?:this|that|it|doing this)\b/i.test(qE) || /\b(?:longer|shorter|more|extra|bigger|slower)\b/i.test(qE) && CE.some((EE => new RegExp(`\\b${EE}`, "i").test(qE)));
-                       return "" !== UE.trim() && IE && (pE = `${pE} ${qE}`, lE = OE + DE), {
+                         jk = /^\s*[*_]*(?:this|that|it|doing this)\b/i.test(dk) || /\b(?:longer|shorter|more|extra|bigger|slower)\b/i.test(dk) && Zk.some((kk => new RegExp(`\\b${kk}`, "i").test(dk)));
+                       return "" !== Hk.trim() && jk && (ck = `${ck} ${dk}`, xk = hk + Jk), {
```

#### 2025. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21768` → after: `L21478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21478) · [Before (L21768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21768)

```diff
-                         const lE = null !== (OE = null === (pE = XE[uE + 1]) || void 0 === pE ? void 0 : pE.start) && void 0 !== OE ? OE : EE.length,
+                         const xk = null !== (hk = null === (ck = Gk[Qk + 1]) || void 0 === ck ? void 0 : ck.start) && void 0 !== hk ? hk : kk.length,
```

#### 2026. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21792-L21793` → after: `L21502-L21503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21502-L21503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21502-L21503) · [Before (L21792-L21793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21792-L21793)

```diff
-                       const mE = `\`${EE.event}\``;
-                       return EE.clusterShare >= 90 ? `where your ${mE} events happen` : EE.clusterShare >= 50 ? `where most of your ${mE} events happen` : `where the most ${mE} events happen`
+                       const mk = `\`${kk.event}\``;
+                       return kk.clusterShare >= 90 ? `where your ${mk} events happen` : kk.clusterShare >= 50 ? `where most of your ${mk} events happen` : `where the most ${mk} events happen`
```

#### 2027. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21802-L21803` → after: `L21512-L21513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21512-L21513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21512-L21513) · [Before (L21802-L21803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21802-L21803)

```diff
-                       const lE = (null !== (uE = null === (OE = EE.match(/`/g)) || void 0 === OE ? void 0 : OE.length) && void 0 !== uE ? uE : 0) % 2 === 1,
-                         UE = !IK.test(EE) || /\/\/|\/\*/.test(EE) || lE ? null : null !== (pE = (0, Zp.e)(EE, CK, (0, Zp.l)("\\w."))[0]) && void 0 !== pE ? pE : null;
+                       const xk = (null !== (Qk = null === (hk = kk.match(/`/g)) || void 0 === hk ? void 0 : hk.length) && void 0 !== Qk ? Qk : 0) % 2 === 1,
+                         Hk = !ra.test(kk) || /\/\/|\/\*/.test(kk) || xk ? null : null !== (ck = (0, Nc.g)(kk, fa, (0, Nc.m)("\\w."))[0]) && void 0 !== ck ? ck : null;
```

#### 2028. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21811` → after: `L21521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21521) · [Before (L21811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21811)

```diff
-                           return 1 !== uE.length ? null : `your ${"spawn"===uE[0].place?"spawn point":"lobby"} from ${uE[0].from}`
+                           return 1 !== Qk.length ? null : `your ${"spawn"===Qk[0].place?"spawn point":"lobby"} from ${Qk[0].from}`
```

#### 2029. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21813` → after: `L21523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21523) · [Before (L21813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21813)

```diff
-                       return null === qE ? EE : (XE.add(DE), `${EE.trimEnd()} // ${qE}`)
+                       return null === dk ? kk : (Gk.add(Jk), `${kk.trimEnd()} // ${dk}`)
```

#### 2030. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21817-L21818` → after: `L21527-L21528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21527-L21528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21527-L21528) · [Before (L21817-L21818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21817-L21818)

```diff
-                       const [XE, uE] = EE.event.split(": "), OE = (0, rp.C)(XE).every((EE => "death" === uP(EE))) ? void 0 === uE || "" === uE ? "deaths" : "fall" === uP(uE) ? "falls" : `${uE} deaths` : `\`${EE.event}\` events`;
-                       return mE || "" === EE.category ? OE : `${OE} in ${EE.category}`
+                       const [Gk, Qk] = kk.event.split(": "), hk = (0, Bc.y)(Gk).every((kk => "death" === zU(kk))) ? void 0 === Qk || "" === Qk ? "deaths" : "fall" === zU(Qk) ? "falls" : `${Qk} deaths` : `\`${kk.event}\` events`;
+                       return mk || "" === kk.category ? hk : `${hk} in ${kk.category}`
```

#### 2031. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21845` → after: `L21555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21555) · [Before (L21845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21845)

```diff
-                         const lE = EE.markdown.split("\n").map((EE => MD.test(EE) ? (XE = !XE, EE) : XE ? oK(EE, mE, uE) : /^\s*#/.test(EE) ? EE : function(EE, mE, XE) {
+                         const xk = kk.markdown.split("\n").map((kk => JJ.test(kk) ? (Gk = !Gk, kk) : Gk ? xw(kk, mk, Qk) : /^\s*#/.test(kk) ? kk : function(kk, mk, Gk) {
```

#### 2032. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21857` → after: `L21567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21567) · [Before (L21857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21857)

```diff
-                                   UE = !/[\w$]/.test(null !== (XE = EE[pE]) && void 0 !== XE ? XE : "") && !(/^[\w$]/.test(mE) && /[\w$]/.test(null !== (uE = EE[OE - 1]) && void 0 !== uE ? uE : "")),
+                                   Hk = !/[\w$]/.test(null !== (Gk = kk[ck]) && void 0 !== Gk ? Gk : "") && !(/^[\w$]/.test(mk) && /[\w$]/.test(null !== (Qk = kk[hk - 1]) && void 0 !== Qk ? Qk : "")),
```

#### 2033. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21872` → after: `L21582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21582) · [Before (L21872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21872)

```diff
-                               text: ` (${DE.note})`
+                               text: ` (${Jk.note})`
```

#### 2034. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21892` → after: `L21602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21602) · [Before (L21892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21892)

```diff
-                                 text: ` (the spot with the most ${JK(IE,XE.isOneCategory)})`
+                                 text: ` (the spot with the most ${Hw(jk,Gk.isOneCategory)})`
```

#### 2035. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21904` → after: `L21614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21614) · [Before (L21904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21904)

```diff
-                         return pE ||= lE !== EE.markdown, lE === EE.markdown ? EE : {
+                         return ck ||= xk !== kk.markdown, xk === kk.markdown ? kk : {
```

#### 2036. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21918-L21919` → after: `L21628-L21629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21628-L21629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21628-L21629) · [Before (L21918-L21919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21918-L21919)

```diff
-                       zK = new RegExp(String.raw`^\s*,?\s*${jK}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "i"),
-                       QK = new RegExp(String.raw`\b${jK}\s+(?:the\s+|your\s+|their\s+)([a-z]+)(?:\s+(?:area|zone))?\s*(?:,\s*|\(\s*|\bat\s+|\baround\s+)$`, "i"),
+                       ew = new RegExp(String.raw`^\s*,?\s*${nw}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "i"),
+                       Xw = new RegExp(String.raw`\b${nw}\s+(?:the\s+|your\s+|their\s+)([a-z]+)(?:\s+(?:area|zone))?\s*(?:,\s*|\(\s*|\bat\s+|\baround\s+)$`, "i"),
```

#### 2037. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21922-L21923` → after: `L21632-L21633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21632-L21633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21632-L21633) · [Before (L21922-L21923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21922-L21923)

```diff
-                       sK = new RegExp(String.raw`${iK}(?:the\s+(?:area|spot|place)\s+(?:at|near|around)\s+)?\(?$`, "i"),
-                       RK = new RegExp(String.raw`${iK}(?:the\s+|your\s+)?(?!(?:nearest|closest)\b)([A-Za-z]+)(?:\s+(?:area|zone|spot|field|pen|patch))?\b`, "gi"),
+                       lw = new RegExp(String.raw`${gw}(?:the\s+(?:area|spot|place)\s+(?:at|near|around)\s+)?\(?$`, "i"),
+                       pw = new RegExp(String.raw`${gw}(?:the\s+|your\s+)?(?!(?:nearest|closest)\b)([A-Za-z]+)(?:\s+(?:area|zone|spot|field|pen|patch))?\b`, "gi"),
```

#### 2038. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21928-L21929` → after: `L21638-L21639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21638-L21639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21638-L21639) · [Before (L21928-L21929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21928-L21929)

```diff
-                         [new RegExp(String.raw`(${fK})(?:[Pp]lace\s+)?P\d+\s*\((\**x\s*[:=]?\s*-?\d[^()\n]*?\bz\s*[:=]?\s*-?\d+(?:\s*(?:to|-)\s*-?\d+)?\**)\)`, "g"), "$1$2"],
-                         [new RegExp(String.raw`(${fK}|\()(?:[Pp]lace\s+)?P\d+,\s*(?=\**x\s*[:=]?\s*-?\d[^\n]{0,24}?\bz\s*[:=]?\s*-?\d)`, "g"), "$1"]
+                         [new RegExp(String.raw`(${Cw})(?:[Pp]lace\s+)?P\d+\s*\((\**x\s*[:=]?\s*-?\d[^()\n]*?\bz\s*[:=]?\s*-?\d+(?:\s*(?:to|-)\s*-?\d+)?\**)\)`, "g"), "$1$2"],
+                         [new RegExp(String.raw`(${Cw}|\()(?:[Pp]lace\s+)?P\d+,\s*(?=\**x\s*[:=]?\s*-?\d[^\n]{0,24}?\bz\s*[:=]?\s*-?\d)`, "g"), "$1"]
```

#### 2039. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21946` → after: `L21656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21656) · [Before (L21946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21946)

```diff
-                       if (1 !== new Set(OE.map((EE => `${EE.category}\n${WK(EE.event)}`))).size) return null;
+                       if (1 !== new Set(hk.map((kk => `${kk.category}\n${Pw(kk.event)}`))).size) return null;
```

#### 2040. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21948` → after: `L21658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21658) · [Before (L21948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21948)

```diff
-                         lE = (0, rp.C)(pE).map(uP).includes(uE),
+                         xk = (0, Bc.y)(ck).map(zU).includes(Qk),
```

#### 2041. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21961-L21962` → after: `L21671-L21672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21671-L21672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21671-L21672) · [Before (L21961-L21962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21961-L21962)

```diff
-                               XE = `${EE.x},${EE.z}`,
-                               CE = null !== (pE = uE.get(XE)) && void 0 !== pE ? pE : {
+                               Gk = `${kk.x},${kk.z}`,
+                               Zk = null !== (ck = Qk.get(Gk)) && void 0 !== ck ? ck : {
```

#### 2042. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21968` → after: `L21678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21678) · [Before (L21968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21968)

```diff
-                                 y: null !== (lE = EE.y) && void 0 !== lE ? lE : 0,
+                                 y: null !== (xk = kk.y) && void 0 !== xk ? xk : 0,
```

#### 2043. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L21972` → after: `L21682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21682) · [Before (L21972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L21972)

```diff
-                             if (CE.count += mE, CE.sumX += (null !== (UE = EE.centreX) && void 0 !== UE ? UE : EE.x + OE) * mE, CE.sumZ += (null !== (DE = EE.centreZ) && void 0 !== DE ? DE : EE.z + OE) * mE, mE > CE.yCount) CE.y = null !== (qE = EE.y) && void 0 !== qE ? qE : 0, C … [truncated]
+                             if (Zk.count += mk, Zk.sumX += (null !== (Hk = kk.centreX) && void 0 !== Hk ? Hk : kk.x + hk) * mk, Zk.sumZ += (null !== (Jk = kk.centreZ) && void 0 !== Jk ? Jk : kk.z + hk) * mk, mk > Zk.yCount) Zk.y = null !== (dk = kk.y) && void 0 !== dk ? dk : 0, Z … [truncated]
```

#### 2044. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22012` → after: `L21722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21722) · [Before (L22012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22012)

```diff
-                         return mE ? oP(EE) : `x ${Math.round(EE.centreX)}, z ${Math.round(EE.centreZ)}`
+                         return mk ? Jg(kk) : `x ${Math.round(kk.centreX)}, z ${Math.round(kk.centreZ)}`
```

#### 2045. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22017` → after: `L21727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21727) · [Before (L22017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22017)

```diff
-                         return mE === XE ? `${mE}` : `${mE} to ${XE}`
+                         return mk === Gk ? `${mk}` : `${mk} to ${Gk}`
```

#### 2046. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22019` → after: `L21729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21729) · [Before (L22019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22019)

```diff
-                       return `x ${uE(XE.map((EE=>Math.round(EE.centreX))))}, z ${uE(XE.map((EE=>Math.round(EE.centreZ))))}`
+                       return `x ${Qk(Gk.map((kk=>Math.round(kk.centreX))))}, z ${Qk(Gk.map((kk=>Math.round(kk.centreZ))))}`
```

#### 2047. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22028` → after: `L21738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21738) · [Before (L22028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22028)

```diff
-                       }, pE = mE.reduce(((EE, mE) => OE(mE) < OE(EE) ? mE : EE));
+                       }, ck = mk.reduce(((kk, mk) => hk(mk) < hk(kk) ? mk : kk));
```

#### 2048. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22040` → after: `L21750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21750) · [Before (L22040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22040)

```diff
-                           for (const uE of mE) null !== uE.event && uE.words.includes(EE) && XE.set(`${uE.category}\n${WK(uE.event)}`, EE)
+                           for (const Qk of mk) null !== Qk.event && Qk.words.includes(kk) && Gk.set(`${Qk.category}\n${Pw(Qk.event)}`, kk)
```

#### 2049. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22080` → after: `L21790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21790) · [Before (L22080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22080)

```diff
-                         const CE = 0 === mE.length ? DE : function(EE, mE, XE, uE) {
+                         const Zk = 0 === mk.length ? Jk : function(kk, mk, Gk, Qk) {
```

#### 2050. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22120` → after: `L21830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21830) · [Before (L22120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22120)

```diff
-                                       UE = EE.slice(0, JE) + HE.slice(null !== (LE = null === lE || void 0 === lE ? void 0 : lE[0].length) && void 0 !== LE ? LE : 0);
+                                       Hk = kk.slice(0, pk) + Pk.slice(null !== (nk = null === xk || void 0 === xk ? void 0 : xk[0].length) && void 0 !== nk ? nk : 0);
```

#### 2051. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22125` → after: `L21835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21835) · [Before (L22125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22125)

```diff
-                                         DE = null === lE || XE ? "" : OE ? null !== (ME = lE[1]) && void 0 !== ME ? ME : "" : `${null!==(eE=lE[1])&&void 0!==eE?eE:""}, where ${mE.clusterShare}% of \`${mE.event}\` events happen`;
+                                         Jk = null === xk || Gk ? "" : hk ? null !== (ek = xk[1]) && void 0 !== ek ? ek : "" : `${null!==(Xk=xk[1])&&void 0!==Xk?Xk:""}, where ${mk.clusterShare}% of \`${mk.event}\` events happen`;
```

#### 2052. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22137-L22138` → after: `L21847-L21848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21847-L21848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21847-L21848) · [Before (L22137-L22138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22137-L22138)

```diff
-                                     jE = null !== (UE = null === hE || void 0 === hE ? void 0 : hE[1]) && void 0 !== UE ? UE : null === (DE = QK.exec(bE)) || void 0 === DE ? void 0 : DE[1],
-                                     zE = null !== (qE = null === (CE = vK.exec(HE.slice(null !== (IE = null === hE || void 0 === hE ? void 0 : hE[0].length) && void 0 !== IE ? IE : 0))) || void 0 === CE ? void 0 : CE[1]) && void 0 !== qE ? qE : "",
+                                     ik = null !== (Hk = null === Lk || void 0 === Lk ? void 0 : Lk[1]) && void 0 !== Hk ? Hk : null === (Jk = Xw.exec(Rk)) || void 0 === Jk ? void 0 : Jk[1],
+                                     Ik = null !== (dk = null === (Zk = Sw.exec(Pk.slice(null !== (jk = null === Lk || void 0 === Lk ? void 0 : Lk[0].length) && void 0 !== jk ? jk : 0))) || void 0 === Zk ? void 0 : Zk[1]) && void 0 !== dk ? dk : "",
```

#### 2053. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22143` → after: `L21853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21853) · [Before (L22143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22143)

```diff
-                                       return VK(EE, JE, TE + (null !== (mE = null === hE || void 0 === hE ? void 0 : hE[0].length) && void 0 !== mE ? mE : 0), QE, uE)
+                                       return Dw(kk, pk, qk + (null !== (mk = null === Lk || void 0 === Lk ? void 0 : Lk[0].length) && void 0 !== mk ? mk : 0), Tk, Qk)
```

#### 2054. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22177` → after: `L21887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21887) · [Before (L22177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22177)

```diff
-                                     to: ` at ${FK(lE,!1)}`,
+                                     to: ` at ${Iw(xk,!1)}`,
```

#### 2055. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22253` → after: `L21963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21963) · [Before (L22253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22253)

```diff
-                             return null === mE ? null : "-" === EE.text ? -mE : mE
+                             return null === mk ? null : "-" === kk.text ? -mk : mk
```

#### 2056. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22269` → after: `L21979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21979) · [Before (L22269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22269)

```diff
-                             EE = mE ? EE / pE : EE * pE
+                             kk = mk ? kk / ck : kk * ck
```

#### 2057. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22280` → after: `L21990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21990) · [Before (L22280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22280)

```diff
-                             EE = mE ? EE - OE : EE + OE
+                             kk = mk ? kk - hk : kk + hk
```

#### 2058. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22285` → after: `L21995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R21995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L21995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L21995) · [Before (L22285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22285)

```diff
-                       return null !== UE && XE === mE.length && Number.isFinite(UE) ? UE : null
+                       return null !== Hk && Gk === mk.length && Number.isFinite(Hk) ? Hk : null
```

#### 2059. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22291` → after: `L22001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22001) · [Before (L22291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22291)

```diff
-                     const ZK = `\\b(${eq})\\b`,
+                     const Yw = `\\b(${xd})\\b`,
```

#### 2060. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22293-L22294` → after: `L22003-L22004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22003-L22004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22003-L22004) · [Before (L22293-L22294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22293-L22294)

```diff
-                       aK = new RegExp(`${ZK}${`((?:(?!\\b(?:${eq})\\b|\\.\\s|[!?;\\n]).){0,80}?)`}(?:\\bfrom\\s+${dK}\\s+to\\s+|${dK}\\s*(?:\u2192|->)\\s*)${dK}`, "gi"),
-                       tK = new RegExp(`${ZK}[*_]*\\s+${dK}\\s+to\\s+${dK}`, "gi"),
+                       Kw = new RegExp(`${Yw}${`((?:(?!\\b(?:${xd})\\b|\\.\\s|[!?;\\n]).){0,80}?)`}(?:\\bfrom\\s+${Ow}\\s+to\\s+|${Ow}\\s*(?:\u2192|->)\\s*)${Ow}`, "gi"),
+                       bw = new RegExp(`${Yw}[*_]*\\s+${Ow}\\s+to\\s+${Ow}`, "gi"),
```

#### 2061. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22311` → after: `L22021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22021) · [Before (L22311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22311)

```diff
-                         if ((null !== (mE = EE.slice(0, DE).match(/`/g)) && void 0 !== mE ? mE : []).length % 2 === 1) return UE;
+                         if ((null !== (mk = kk.slice(0, Jk).match(/`/g)) && void 0 !== mk ? mk : []).length % 2 === 1) return Hk;
```

#### 2062. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22313` → after: `L22023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22023) · [Before (L22313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22313)

```diff
-                         return null === CE || CE === UE ? UE : (uE++, CE)
+                         return null === Zk || Zk === Hk ? Hk : (Qk++, Zk)
```

#### 2063. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22334` → after: `L22044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22044) · [Before (L22334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22334)

```diff
-                         for (const uE of null !== (XE = null === EE || void 0 === EE ? void 0 : EE.constants) && void 0 !== XE ? XE : []) {
+                         for (const Qk of null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.constants) && void 0 !== Gk ? Gk : []) {
```

#### 2064. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22347` → after: `L22057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22057) · [Before (L22347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22347)

```diff
-                             const [XE, uE, OE, pE, lE, UE] = EE, DE = null !== pE && void 0 !== pE ? pE : lE;
+                             const [Gk, Qk, hk, ck, xk, Hk] = kk, Jk = null !== ck && void 0 !== ck ? ck : xk;
```

#### 2065. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22359` → after: `L22069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22069) · [Before (L22359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22359)

```diff
-                               qE = mg.test(DE) ? null !== (uE = XE.get(DE)) && void 0 !== uE ? uE : null : kK(lE),
+                               dk = Bw.test(Jk) ? null !== (Qk = Gk.get(Jk)) && void 0 !== Qk ? Qk : null : ww(xk),
```

#### 2066. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22366` → after: `L22076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22076) · [Before (L22366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22366)

```diff
-                         markdown: 0 === OE ? EE : pE.join("\n"),
+                         markdown: 0 === hk ? kk : ck.join("\n"),
```

#### 2067. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22382` → after: `L22092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22092) · [Before (L22382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22382)

```diff
-                         return Cg(EE) && (null !== (mE = EE.match(/\p{L}/gu)) && void 0 !== mE ? mE : []).length >= 4
+                         return rw(kk) && (null !== (mk = kk.match(/\p{L}/gu)) && void 0 !== mk ? mk : []).length >= 4
```

#### 2068. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22388` → after: `L22098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22098) · [Before (L22388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22388)

```diff
-                           return EE.length < Dg ? null : `${EE.replace(/\.+$/,"")}\u2026`
+                           return kk.length < Fw ? null : `${kk.replace(/\.+$/,"")}\u2026`
```

#### 2069. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22393` → after: `L22103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22103) · [Before (L22393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22393)

```diff
-                         return `${(OE>lg/2?uE.slice(0,OE):uE).replace(/[\s,.;:!?-]+$/,"")}\u2026`
+                         return `${(hk>Aw/2?Qk.slice(0,hk):Qk).replace(/[\s,.;:!?-]+$/,"")}\u2026`
```

#### 2070. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22396` → after: `L22106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22106) · [Before (L22396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22396)

```diff
-                         words: `"${mE}"`,
+                         words: `"${mk}"`,
```

#### 2071. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22414` → after: `L22124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22124) · [Before (L22414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22414)

```diff
-                           return null !== (mE = EE.messages) && void 0 !== mE ? mE : EE.playerText.map((EE => ({
+                           return null !== (mk = kk.messages) && void 0 !== mk ? mk : kk.playerText.map((kk => ({
```

#### 2072. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22438` → after: `L22148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22148) · [Before (L22438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22438)

```diff
-                       const OE = cg(null !== (mE = EE.messages) && void 0 !== mE ? mE : [], (EE => {
+                       const hk = kE(null !== (mk = kk.messages) && void 0 !== mk ? mk : [], (kk => {
```

#### 2073. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22442` → after: `L22152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22152) · [Before (L22442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22442)

```diff
-                         return "onPlayerJoin" === (0, YI.f)(mE)
+                         return "onPlayerJoin" === (0, Dj.h)(mk)
```

#### 2074. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22449` → after: `L22159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22159) · [Before (L22449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22449)

```diff
-                       const XE = cg(null !== (mE = EE.messages) && void 0 !== mE ? mE : [], (EE => {
+                       const Gk = kE(null !== (mk = kk.messages) && void 0 !== mk ? mk : [], (kk => {
```

#### 2075. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22454` → after: `L22164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22164) · [Before (L22454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22454)

```diff
-                         return "onPlayerJoin" !== (0, YI.f)(XE) && /\b(?:you win|won(?!['\u2019]t)|wins|winner|victory|you finished|beat|escaped|survived)\b/i.test(mE)
+                         return "onPlayerJoin" !== (0, Dj.h)(Gk) && /\b(?:you win|won(?!['\u2019]t)|wins|winner|victory|you finished|beat|escaped|survived)\b/i.test(mk)
```

#### 2076. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22462` → after: `L22172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22172) · [Before (L22462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22462)

```diff
-                       const XE = cg(null !== (mE = EE.messages) && void 0 !== mE ? mE : [], (EE => {
+                       const Gk = kE(null !== (mk = kk.messages) && void 0 !== mk ? mk : [], (kk => {
```

#### 2077. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22467` → after: `L22177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22177) · [Before (L22467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22467)

```diff
-                         return eg.test((0, YI.f)(XE)) || /\b(?:got you|you died|eliminated)\b/i.test(mE)
+                         return QE.test((0, Dj.h)(Gk)) || /\b(?:got you|you died|eliminated)\b/i.test(mk)
```

#### 2078. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22479` → after: `L22189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22189) · [Before (L22479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22479)

```diff
-                             values: (null !== (mE = EE[2]) && void 0 !== mE ? mE : "").split(/,\s*/).filter((EE => "" !== EE.trim()))
+                             values: (null !== (mk = kk[2]) && void 0 !== mk ? mk : "").split(/,\s*/).filter((kk => "" !== kk.trim()))
```

#### 2079. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22483` → after: `L22193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22193) · [Before (L22483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22483)

```diff
-                       return XE.length > 0 ? XE : EE.events
+                       return Gk.length > 0 ? Gk : kk.events
```

#### 2080. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22502` → after: `L22212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22212) · [Before (L22502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22502)

```diff
-                           return 0 === XE.length ? null : XE.length < EE.length ? `${XE.join(", ")}, \u2026` : XE.join(", ")
+                           return 0 === Gk.length ? null : Gk.length < kk.length ? `${Gk.join(", ")}, \u2026` : Gk.join(", ")
```

#### 2081. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22505` → after: `L22215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22215) · [Before (L22505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22505)

```diff
-                         words: `(${uE})`,
+                         words: `(${Qk})`,
```

#### 2082. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22532` → after: `L22242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22242) · [Before (L22532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22532)

```diff
-                         words: `${uE.replace(/(^|\s)([a-z])/g,((EE,mE,XE)=>mE+XE.toUpperCase()))}${/\bboss$/.test(uE)?"":" boss"}`,
+                         words: `${Qk.replace(/(^|\s)([a-z])/g,((kk,mk,Gk)=>mk+Gk.toUpperCase()))}${/\bboss$/.test(Qk)?"":" boss"}`,
```

#### 2083. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22541` → after: `L22251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22251) · [Before (L22541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22541)

```diff
-                       jg = new RegExp(`(?:^|[._])(?:(?:ROUND|MATCH|GAME)_?(?:TIME|LENGTH|DURATION)${hg}?|(?:ROUND|MATCH|GAME)${hg}|TIME_?LIMIT${hg}?)$`),
+                       nE = new RegExp(`(?:^|[._])(?:(?:ROUND|MATCH|GAME)_?(?:TIME|LENGTH|DURATION)${ME}?|(?:ROUND|MATCH|GAME)${ME}|TIME_?LIMIT${ME}?)$`),
```

#### 2084. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22550` → after: `L22260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22260) · [Before (L22550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22550)

```diff
-                         pE = /MS\b|MILLI/.test(OE) || /\*\s*1000\b/.test(mE) ? uE / 1e3 : /SEC/.test(OE) ? uE : /MIN/.test(OE) ? 60 * uE : null;
+                         ck = /MS\b|MILLI/.test(hk) || /\*\s*1000\b/.test(mk) ? Qk / 1e3 : /SEC/.test(hk) ? Qk : /MIN/.test(hk) ? 60 * Qk : null;
```

#### 2085. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22552` → after: `L22262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22262) · [Before (L22552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22552)

```diff
-                       if (pE < 60) return `${pE} second${1===pE?"":"s"}`;
+                       if (ck < 60) return `${ck} second${1===ck?"":"s"}`;
```

#### 2086. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22554` → after: `L22264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22264) · [Before (L22554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22554)

```diff
-                       return Number.isInteger(2 * lE) ? `${lE} minute${1===lE?"":"s"}` : null
+                       return Number.isInteger(2 * xk) ? `${xk} minute${1===xk?"":"s"}` : null
```

#### 2087. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22572` → after: `L22282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22282) · [Before (L22572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22572)

```diff
-                         words: `\`${uE} = ${OE}\``,
+                         words: `\`${Qk} = ${hk}\``,
```

#### 2088. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22616-L22617` → after: `L22326-L22327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22326-L22327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22326-L22327) · [Before (L22616-L22617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22616-L22617)

```diff
-                           cE = `${IE?"Your":"your"} ${qE} ${XE.words}`
-                         } else if ("boss" === mE) cE = `${DE} ${qE}${XE.words}`;
+                           Mk = `${jk?"Your":"your"} ${dk} ${Gk.words}`
+                         } else if ("boss" === mk) Mk = `${Jk} ${dk}${Gk.words}`;
```

#### 2089. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22620` → after: `L22330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22330) · [Before (L22620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22620)

```diff
-                           const mE = null !== (OE = XE.length) && void 0 !== OE ? OE : null,
+                           const mk = null !== (hk = Gk.length) && void 0 !== hk ? hk : null,
```

#### 2090. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22622-L22625` → after: `L22332-L22335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22332-L22335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22332-L22335) · [Before (L22622-L22625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22622-L22625)

```diff
-                             pE = null !== uE && (0, Zp.e)(EE, new RegExp(`${uE.replace(".","\\.")}(?![\\d.])`), (0, Zp.l)("\\d.")).length > 0;
-                           cE = `${DE} ${qE} (${null===mE||pE?XE.words:`${XE.words.slice(0,-1)} // ${mE}\``})`
-                         } else cE = `${IE?"Your":"your"} ${qE} (${XE.words})`;
-                         return `${EE.slice(0,lE)}${cE}${EE.slice(UE)}`
+                             ck = null !== Qk && (0, Nc.g)(kk, new RegExp(`${Qk.replace(".","\\.")}(?![\\d.])`), (0, Nc.m)("\\d.")).length > 0;
+                           Mk = `${Jk} ${dk} (${null===mk||ck?Gk.words:`${Gk.words.slice(0,-1)} // ${mk}\``})`
+                         } else Mk = `${jk?"Your":"your"} ${dk} (${Gk.words})`;
+                         return `${kk.slice(0,xk)}${Mk}${kk.slice(Hk)}`
```

#### 2091. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22697` → after: `L22407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22407) · [Before (L22697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22697)

```diff
-                       return EE.length > Wg ? `${(0,rp.l)(EE,Wg-1).trimEnd()}\u2026` : EE
+                       return kk.length > PE ? `${(0,Bc.l)(kk,PE-1).trimEnd()}\u2026` : kk
```

#### 2092. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22702-L22703` → after: `L22412-L22413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22412-L22413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22412-L22413) · [Before (L22702-L22703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22702-L22703)

```diff
-                       const pE = null !== (XE = EE.messages) && void 0 !== XE ? XE : [],
-                         lE = pE.find((EE => "onPlayerJoin" === (0, YI.f)(EE.where))),
+                       const ck = null !== (Gk = kk.messages) && void 0 !== Gk ? Gk : [],
+                         xk = ck.find((kk => "onPlayerJoin" === (0, Dj.h)(kk.where))),
```

#### 2093. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22706` → after: `L22416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22416) · [Before (L22706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22706)

```diff
-                           return void 0 === EE ? null : null !== (mE = null === (XE = /\bapi\.(\w+)/.exec(EE)) || void 0 === XE ? void 0 : XE[1]) && void 0 !== mE ? mE : null
+                           return void 0 === kk ? null : null !== (mk = null === (Gk = /\bapi\.(\w+)/.exec(kk)) || void 0 === Gk ? void 0 : Gk[1]) && void 0 !== mk ? mk : null
```

#### 2094. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22708` → after: `L22418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22418) · [Before (L22708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22708)

```diff
-                       return null !== (uE = null !== (OE = UE.find((EE => /\bwelcome\b/i.test(EE.text)))) && void 0 !== OE ? OE : UE[0]) && void 0 !== uE ? uE : null
+                       return null !== (Qk = null !== (hk = Hk.find((kk => /\bwelcome\b/i.test(kk.text)))) && void 0 !== hk ? hk : Hk[0]) && void 0 !== Qk ? Qk : null
```

#### 2095. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22736` → after: `L22446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22446) · [Before (L22736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22736)

```diff
-                           UE = null === lE ? mE : mE.slice(lE[0].length);
+                           Hk = null === xk ? mk : mk.slice(xk[0].length);
```

#### 2096. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22738` → after: `L22448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22448) · [Before (L22738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22738)

```diff
-                           Zg.test(UE) || !uE.isAddStep(UE) ? pE.push(mE) : OE || (pE.push(`${lE[1]}${uE.change}`), OE = !0);
+                           YE.test(Hk) || !Qk.isAddStep(Hk) ? ck.push(mk) : hk || (ck.push(`${xk[1]}${Qk.change}`), hk = !0);
```

#### 2097. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22741` → after: `L22451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22451) · [Before (L22741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22741)

```diff
-                         const DE = (0, Zp.D)(UE, /\s+(?=[A-Z`"])/g, (0, Zp.w)(".!?")).flatMap((EE => !uE.isAddSentence(EE) || Zg.test(EE) ? [EE] : OE ? [] : (OE = !0, [uE.change])));
+                         const Jk = (0, Nc.t)(Hk, /\s+(?=[A-Z`"])/g, (0, Nc.r)(".!?")).flatMap((kk => !Qk.isAddSentence(kk) || YE.test(kk) ? [kk] : hk ? [] : (hk = !0, [Qk.change])));
```

#### 2098. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22753` → after: `L22463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22463) · [Before (L22753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22753)

```diff
-                       pE[qE] = `${cA.exec(pE[qE])[1]}replace the line \`${uE.replacedLine}\``;
+                       ck[dk] = `${GU.exec(ck[dk])[1]}replace the line \`${Qk.replacedLine}\``;
```

#### 2099. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22763-L22764` → after: `L22473-L22474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22473-L22474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22473-L22474) · [Before (L22763-L22764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22763-L22764)

```diff
-                           const UE = (null !== (XE = CE.get(OE)) && void 0 !== XE ? XE : 0) + 1;
-                           return CE.set(OE, UE), `${uE[1]}${UE}${uE[3]}${EE.slice(uE[0].length)}`
+                           const Hk = (null !== (Gk = Zk.get(hk)) && void 0 !== Gk ? Gk : 0) + 1;
+                           return Zk.set(hk, Hk), `${Qk[1]}${Hk}${Qk[3]}${kk.slice(Qk[0].length)}`
```

#### 2100. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22788-L22790` → after: `L22498-L22500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22498-L22500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22498-L22500) · [Before (L22788-L22790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22788-L22790)

```diff
-                       OW = new RegExp(`^,?\\s*(?:that|which)\\s+(${uW})(?:s|es)?\\b\\s*`, "i"),
-                       pW = new RegExp(`^,?\\s*(${uW.replace(/e\|/g,"|").replace(/e$/,"")})ing\\b\\s*`, "i"),
-                       lW = new RegExp(`^,?\\s*to\\s+(${uW})\\b\\s*`, "i");
+                       VE = new RegExp(`^,?\\s*(?:that|which)\\s+(${WE})(?:s|es)?\\b\\s*`, "i"),
+                       zE = new RegExp(`^,?\\s*(${WE.replace(/e\|/g,"|").replace(/e$/,"")})ing\\b\\s*`, "i"),
+                       AE = new RegExp(`^,?\\s*to\\s+(${WE})\\b\\s*`, "i");
```

#### 2101. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22804` → after: `L22514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22514) · [Before (L22804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22804)

```diff
-                           OE = null !== (XE = XW[uE]) && void 0 !== XE ? XE : XW[`${uE}e`];
+                           hk = null !== (Gk = NE[Qk]) && void 0 !== Gk ? Gk : NE[`${Qk}e`];
```

#### 2102. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22837` → after: `L22547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22547) · [Before (L22837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22837)

```diff
-                         UE = null !== (mE = null === (XE = xg.exec(lE)) || void 0 === XE ? void 0 : XE[0]) && void 0 !== mE ? mE : "",
+                         Hk = null !== (mk = null === (Gk = LE.exec(xk)) || void 0 === Gk ? void 0 : Gk[0]) && void 0 !== mk ? mk : "",
```

#### 2103. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22839` → after: `L22549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22549) · [Before (L22839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22839)

```diff
-                         qE = null !== (uE = null === (OE = Ng.exec(DE)) || void 0 === OE ? void 0 : OE[0]) && void 0 !== uE ? uE : "";
+                         dk = null !== (Qk = null === (hk = iE.exec(Jk)) || void 0 === hk ? void 0 : hk[0]) && void 0 !== Qk ? Qk : "";
```

#### 2104. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22841` → after: `L22551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22551) · [Before (L22841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22841)

```diff
-                         head: `${pE[0]}${UE}`,
+                         head: `${ck[0]}${Hk}`,
```

#### 2105. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22852` → after: `L22562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22562) · [Before (L22852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22852)

```diff
-                       if (null === pE || EW.test(null !== (XE = pE[1]) && void 0 !== XE ? XE : "")) return null;
+                       if (null === ck || tE.test(null !== (Gk = ck[1]) && void 0 !== Gk ? Gk : "")) return null;
```

#### 2106. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22856` → after: `L22566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22566) · [Before (L22856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22856)

```diff
-                       lE = lE.slice(null !== (uE = null === UE || void 0 === UE ? void 0 : UE[0].length) && void 0 !== uE ? uE : 0);
+                       xk = xk.slice(null !== (Qk = null === Hk || void 0 === Hk ? void 0 : Hk[0].length) && void 0 !== Qk ? Qk : 0);
```

#### 2107. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22859-L22862` → after: `L22569-L22572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22569-L22572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22569-L22572) · [Before (L22859-L22862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22859-L22862)

```diff
-                       if (null === DE) return /\bwelcome\b/i.test(null !== (qE = pE[1]) && void 0 !== qE ? qE : "") ? "drop" : null;
-                       const CE = "onPlayerJoin" === (0, YI.f)(mE.where) ? OE.joinStep : "",
-                         IE = `change your welcome message ("${Gg(mE.text)}") so it also ${DE.verb} ${DE.after}`;
-                       return `${OE.head}${CE}${""===CE&&/^[A-Z]/.test(OE.text)?`C${IE.slice(1)}`:IE}`
+                       if (null === Jk) return /\bwelcome\b/i.test(null !== (dk = ck[1]) && void 0 !== dk ? dk : "") ? "drop" : null;
+                       const Zk = "onPlayerJoin" === (0, Dj.h)(mk.where) ? hk.joinStep : "",
+                         jk = `change your welcome message ("${vE(mk.text)}") so it also ${Jk.verb} ${Jk.after}`;
+                       return `${hk.head}${Zk}${""===Zk&&/^[A-Z]/.test(hk.text)?`C${jk.slice(1)}`:jk}`
```

#### 2108. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22879` → after: `L22589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22589) · [Before (L22879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22879)

```diff
-                       const DE = (null !== (uE = null !== (OE = null !== (pE = UE[1]) && void 0 !== pE ? pE : UE[2]) && void 0 !== OE ? OE : UE[3]) && void 0 !== uE ? uE : UE[4]).trim(),
+                       const Jk = (null !== (Qk = null !== (hk = null !== (ck = Hk[1]) && void 0 !== ck ? ck : Hk[2]) && void 0 !== hk ? hk : Hk[3]) && void 0 !== Qk ? Qk : Hk[4]).trim(),
```

#### 2109. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22890` → after: `L22600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22600) · [Before (L22890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22890)

```diff
-                       return null === IE ? "drop" : `${lE.head}Your shop already has "${DE}": make it ${MW[IE[1].toLowerCase()]}${CE.slice(IE[0].length)}`
+                       return null === jk ? "drop" : `${xk.head}Your shop already has "${Jk}": make it ${GY[jk[1].toLowerCase()]}${Zk.slice(jk[0].length)}`
```

#### 2110. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22901-L22902` → after: `L22611-L22612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22611-L22612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22611-L22612) · [Before (L22901-L22902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22901-L22902)

```diff
-                       const DE = Fg(null !== (XE = null !== (uE = null !== (OE = UE[1]) && void 0 !== OE ? OE : UE[2]) && void 0 !== uE ? uE : UE[3]) && void 0 !== XE ? XE : UE[4]),
-                         qE = (null !== (pE = mE.calls) && void 0 !== pE ? pE : []).flatMap((EE => {
+                       const Jk = IE(null !== (Gk = null !== (Qk = null !== (hk = Hk[1]) && void 0 !== hk ? hk : Hk[2]) && void 0 !== Qk ? Qk : Hk[3]) && void 0 !== Gk ? Gk : Hk[4]),
+                         dk = (null !== (ck = mk.calls) && void 0 !== ck ? ck : []).flatMap((kk => {
```

#### 2111. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22904` → after: `L22614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22614) · [Before (L22904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22904)

```diff
-                           return "giveItem" === EE.name && Fg(null !== (mE = EE.strings[0]) && void 0 !== mE ? mE : "") === DE ? [(0, YI.f)(EE.where)] : []
+                           return "giveItem" === kk.name && IE(null !== (mk = kk.strings[0]) && void 0 !== mk ? mk : "") === Jk ? [(0, Dj.h)(kk.where)] : []
```

#### 2112. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22911` → after: `L22621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22621) · [Before (L22911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22911)

```diff
-                       return qE.length > 0 && (0 === CE.size ? !IE : [...CE].every((EE => qE.includes(EE))))
+                       return dk.length > 0 && (0 === Zk.size ? !jk : [...Zk].every((kk => dk.includes(kk))))
```

#### 2113. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22920` → after: `L22630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22630) · [Before (L22920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22920)

```diff
-                       const UE = (null !== (XE = mE.calls) && void 0 !== XE ? XE : []).filter((EE => EE.strings.some((EE => /leaderboard/i.test(EE)))));
+                       const Hk = (null !== (Gk = mk.calls) && void 0 !== Gk ? Gk : []).filter((kk => kk.strings.some((kk => /leaderboard/i.test(kk)))));
```

#### 2114. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22924-L22925` → after: `L22634-L22635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22634-L22635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22634-L22635) · [Before (L22924-L22925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22924-L22925)

```diff
-                         return /\bkills?\s*:/i.test(null !== (mE = EE.line) && void 0 !== mE ? mE : "")
-                       })) || (null !== (DE = mE.messages) && void 0 !== DE ? DE : []).some((EE => {
+                         return /\bkills?\s*:/i.test(null !== (mk = kk.line) && void 0 !== mk ? mk : "")
+                       })) || (null !== (Jk = mk.messages) && void 0 !== Jk ? Jk : []).some((kk => {
```

#### 2115. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22934` → after: `L22644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22644) · [Before (L22934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22934)

```diff
-                         return (null !== (mE = EE.line) && void 0 !== mE ? mE : "").toLowerCase().includes(qE)
+                         return (null !== (mk = kk.line) && void 0 !== mk ? mk : "").toLowerCase().includes(dk)
```

#### 2116. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22941` → after: `L22651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22651) · [Before (L22941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22941)

```diff
-                       if (null === mE || void 0 === mE || EE.length > rp.s) return {
+                       if (null === mk || void 0 === mk || kk.length > Bc.r) return {
```

#### 2117. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22960-L22961` → after: `L22670-L22671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22670-L22671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22670-L22671) · [Before (L22960-L22961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22960-L22961)

```diff
-                           const CE = (0, zy.q)(UE[0], DE[0].length),
-                             IE = null === CE ? null : (0, zy.n)(UE[0], DE[0].length),
+                           const Zk = (0, XC.w)(Hk[0], Jk[0].length),
+                             jk = null === Zk ? null : (0, XC.q)(Hk[0], Jk[0].length),
```

#### 2118. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22963` → after: `L22673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22673) · [Before (L22963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22963)

```diff
-                             LE = null !== CE && /^\s*;?\s*(?:\/\/.*)?$/.test(cE) ? (0, zy.h)(CE[qE], new Map) : null,
+                             nk = null !== Zk && /^\s*;?\s*(?:\/\/.*)?$/.test(Mk) ? (0, XC.f)(Zk[dk], new Map) : null,
```

#### 2119. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22967` → after: `L22677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22677) · [Before (L22967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22967)

```diff
-                           if ((0, zy.e)(ME, eE.text)) return null;
+                           if ((0, XC.c)(ek, Xk.text)) return null;
```

#### 2120. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22971` → after: `L22681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22681) · [Before (L22971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22971)

```diff
-                             JE = Yg.test(`${AE}\n${PE}`) || "" !== oE && oE === rg(eE.text),
+                             pk = aE.test(`${Uk}\n${gk}`) || "" !== lk && lk === EE(Xk.text),
```

#### 2121. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22974-L22975` → after: `L22684-L22685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22684-L22685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22684-L22685) · [Before (L22974-L22975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22974-L22975)

```diff
-                           const yE = JE ? ME.trim() : /[.!?]$/.test(eE.text.trim()) ? `${eE.text.trim()} ${TE}` : `${eE.text.trim()}. ${TE}`,
-                             bE = "onPlayerJoin" === (0, YI.f)(eE.where),
+                           const Ck = pk ? ek.trim() : /[.!?]$/.test(Xk.text.trim()) ? `${Xk.text.trim()} ${qk}` : `${Xk.text.trim()}. ${qk}`,
+                             Rk = "onPlayerJoin" === (0, Dj.h)(Xk.where),
```

#### 2122. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22978-L22979` → after: `L22688-L22689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22688-L22689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22688-L22689) · [Before (L22978-L22979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22978-L22979)

```diff
-                             jE = `${eE.line.slice(0,HE.start)}${(0,rp.S)(yE,HE.quote)}${eE.line.slice(HE.end)}`,
-                             zE = `Change your welcome message ("${Gg(eE.text)}") to "${yE}".`,
+                             ik = `${Xk.line.slice(0,Pk.start)}${(0,Bc.Q)(Ck,Pk.quote)}${Xk.line.slice(Pk.end)}`,
+                             Ik = `Change your welcome message ("${vE(Xk.text)}") to "${Ck}".`,
```

#### 2123. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22987` → after: `L22697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22697) · [Before (L22987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L22987)

```diff
-                             newCode: [`${hE}${jE}`],
+                             newCode: [`${Lk}${ik}`],
```

#### 2124. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23010` → after: `L22720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22720) · [Before (L23010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23010)

```diff
-                         if (MD.test(EE) && (cE = !cE), !cE && /^##\s/.test(EE) && (CE = oE, IE = /track|measure/i.test(EE)), null !== UE && oE === UE.start) qE.set(CE, (null !== (eE = qE.get(CE)) && void 0 !== eE ? eE : 0) + 1);
+                         if (JJ.test(kk) && (Mk = !Mk), !Mk && /^##\s/.test(kk) && (Zk = lk, jk = /track|measure/i.test(kk)), null !== Hk && lk === Hk.start) dk.set(Zk, (null !== (Xk = dk.get(Zk)) && void 0 !== Xk ? Xk : 0) + 1);
```

#### 2125. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23016` → after: `L22726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22726) · [Before (L23016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23016)

```diff
-                         if (qE.set(CE, (null !== (LE = qE.get(CE)) && void 0 !== LE ? LE : 0) + 1), null !== UE && oE > UE.start && oE < UE.end && /^\s*\d+[.)]/.test(EE)) {
+                         if (dk.set(Zk, (null !== (nk = dk.get(Zk)) && void 0 !== nk ? nk : 0) + 1), null !== Hk && lk > Hk.start && lk < Hk.end && /^\s*\d+[.)]/.test(kk)) {
```

#### 2126. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23023-L23024` → after: `L22733-L22734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22733-L22734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22733-L22734) · [Before (L23023-L23024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23023-L23024)

```diff
-                           JE = null !== (ME = null !== pE && void 0 !== pE ? pE : AE) && void 0 !== ME ? ME : null === PE ? null : "drop",
-                           TE = null !== pE ? "drop" === pE ? "welcomeDropped" : "welcomeIdea" : null !== AE ? "drop" === AE ? "shopDropped" : "shopItem" : null !== PE && void 0 !== PE ? PE : "givenDropped";
+                           pk = null !== (ek = null !== ck && void 0 !== ck ? ck : Uk) && void 0 !== ek ? ek : null === gk ? null : "drop",
+                           qk = null !== ck ? "drop" === ck ? "welcomeDropped" : "welcomeIdea" : null !== Uk ? "drop" === Uk ? "shopDropped" : "shopItem" : null !== gk && void 0 !== gk ? gk : "givenDropped";
```

#### 2127. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23036` → after: `L22746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22746) · [Before (L23036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23036)

```diff
-                         if ("drop" === oE.to) AE.set(oE.section, (null !== (PE = AE.get(oE.section)) && void 0 !== PE ? PE : 0) + 1)
+                         if ("drop" === lk.to) Uk.set(lk.section, (null !== (gk = Uk.get(lk.section)) && void 0 !== gk ? gk : 0) + 1)
```

#### 2128. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23088-L23089` → after: `L22798-L22799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22798-L22799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22798-L22799) · [Before (L23088-L23089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23088-L23089)

```diff
-                       const XE = (0, rp.j)(mE);
-                       return new RegExp(`(?:^|[^\\p{L}\\p{N}])${XE}(?![\\p{L}\\p{N}])`, "iu").test(EE)
+                       const Gk = (0, Bc.h)(mk);
+                       return new RegExp(`(?:^|[^\\p{L}\\p{N}])${Gk}(?![\\p{L}\\p{N}])`, "iu").test(kk)
```

#### 2129. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23102-L23103` → after: `L22812-L22813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22812-L22813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22812-L22813) · [Before (L23102-L23103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23102-L23103)

```diff
-                           for (const [lE] of(0, Zp.e)(EE, /\/[a-z][\w-]*/gi, (0, Zp.l)("\\w/"))) uE.push(lE);
-                         const OE = (null !== (XE = mE.calls) && void 0 !== XE ? XE : []).flatMap((EE => /^createShopItem/.test(EE.name) && void 0 !== EE.strings[0] ? [EE.strings[0]] : [])),
+                           for (const [xk] of(0, Nc.g)(kk, /\/[a-z][\w-]*/gi, (0, Nc.m)("\\w/"))) Qk.push(xk);
+                         const hk = (null !== (Gk = mk.calls) && void 0 !== Gk ? Gk : []).flatMap((kk => /^createShopItem/.test(kk.name) && void 0 !== kk.strings[0] ? [kk.strings[0]] : [])),
```

#### 2130. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23117` → after: `L22827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22827) · [Before (L23117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23117)

```diff
-                       return EE.length > zW ? `${EE.slice(0,zW-1).trimEnd()}\u2026` : EE
+                       return kk.length > eY ? `${kk.slice(0,eY-1).trimEnd()}\u2026` : kk
```

#### 2131. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23121` → after: `L22831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22831) · [Before (L23121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23121)

```diff
-                       return /[.!?]$/.test(EE.trim()) ? EE.trim() : `${EE.trim()}.`
+                       return /[.!?]$/.test(kk.trim()) ? kk.trim() : `${kk.trim()}.`
```

#### 2132. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23134-L23136` → after: `L22844-L22846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22844-L22846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22844-L22846) · [Before (L23134-L23136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23134-L23136)

```diff
-                             lE = pE[1][0] === pE[1][0].toUpperCase() ? `${uE[0].toUpperCase()}${uE.slice(1)}` : uE,
-                             UE = `${null!==(XE=pE[2])&&void 0!==XE?XE:""}${pE[3]}`;
-                           return `${EE.slice(0,pE.index)}${lE} "${mE}" to your ${UE}${EE.slice(pE.index+pE[0].length)}`
+                             xk = ck[1][0] === ck[1][0].toUpperCase() ? `${Qk[0].toUpperCase()}${Qk.slice(1)}` : Qk,
+                             Hk = `${null!==(Gk=ck[2])&&void 0!==Gk?Gk:""}${ck[3]}`;
+                           return `${kk.slice(0,ck.index)}${xk} "${mk}" to your ${Hk}${kk.slice(ck.index+ck[0].length)}`
```

#### 2133. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23155-L23156` → after: `L22865-L22866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22865-L22866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22865-L22866) · [Before (L23155-L23156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23155-L23156)

```diff
-                       const CE = (0, zy.q)(UE[0], DE[0].length),
-                         IE = null === CE ? null : (0, zy.n)(UE[0], DE[0].length),
+                       const Zk = (0, XC.w)(Hk[0], Jk[0].length),
+                         jk = null === Zk ? null : (0, XC.q)(Hk[0], Jk[0].length),
```

#### 2134. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23158` → after: `L22868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22868) · [Before (L23158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23158)

```diff
-                         LE = null !== CE && /^\s*;?\s*(?:\/\/.*)?$/.test(cE) ? (0, zy.h)(CE[qE], new Map) : null,
+                         nk = null !== Zk && /^\s*;?\s*(?:\/\/.*)?$/.test(Mk) ? (0, XC.f)(Zk[dk], new Map) : null,
```

#### 2135. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23163` → after: `L22873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22873) · [Before (L23163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23163)

```diff
-                         const UE = (null !== (uE = mE.messages) && void 0 !== uE ? uE : []).filter((EE => void 0 !== EE.line && null !== KW(EE.line, EE.text) && !EE.text.includes("\u2026"))),
+                         const Hk = (null !== (Qk = mk.messages) && void 0 !== Qk ? Qk : []).filter((kk => void 0 !== kk.line && null !== oY(kk.line, kk.text) && !kk.text.includes("\u2026"))),
```

#### 2136. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23168` → after: `L22878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22878) · [Before (L23168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23168)

```diff
-                           return null !== (qE = UE.find((mE => mE.line.trim().replace(/;\s*$/, "").replace(/\s+/g, "") === EE))) && void 0 !== qE ? qE : null
+                           return null !== (dk = Hk.find((mk => mk.line.trim().replace(/;\s*$/, "").replace(/\s+/g, "") === kk))) && void 0 !== dk ? dk : null
```

#### 2137. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23172` → after: `L22882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22882) · [Before (L23172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23172)

```diff
-                         const IE = UE.filter((EE => (0, YI.f)(EE.where) === CE && new RegExp(`\\bapi\\.${XE}\\s*\\(`).test(EE.line))),
+                         const jk = Hk.filter((kk => (0, Dj.h)(kk.where) === Zk && new RegExp(`\\bapi\\.${Gk}\\s*\\(`).test(kk.line))),
```

#### 2138. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23180` → after: `L22890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22890) · [Before (L23180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23180)

```diff
-                       if (0 === JE.length || !SW.test(`${PE}\n${oE}`)) return null;
+                       if (0 === pk.length || !UY.test(`${gk}\n${lk}`)) return null;
```

#### 2139. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23182` → after: `L22892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22892) · [Before (L23182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23182)

```diff
-                       if ("" === TE || (0, zy.e)(TE, AE.text)) return null;
+                       if ("" === qk || (0, XC.c)(qk, Uk.text)) return null;
```

#### 2140. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23185` → after: `L22895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22895) · [Before (L23185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23185)

```diff
-                           if (null === XE) return `${NW(EE)} ${NW(mE)}`;
+                           if (null === Gk) return `${iY(kk)} ${iY(mk)}`;
```

#### 2141. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23187` → after: `L22897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22897) · [Before (L23187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23187)

```diff
-                           return "" === uE ? `${XE[1]} ${NW(mE)}` : `${XE[1]} ${NW(mE)} ${uE}`
+                           return "" === Qk ? `${Gk[1]} ${iY(mk)}` : `${Gk[1]} ${iY(mk)} ${Qk}`
```

#### 2142. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23191-L23192` → after: `L22901-L22902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22901-L22902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22901-L22902) · [Before (L23191-L23192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23191-L23192)

```diff
-                         hE = `${AE.line.slice(0,bE.start)}${(0,rp.S)(yE,bE.quote)}${AE.line.slice(bE.end)}`,
-                         jE = `Change your ${/\bwelcome\b/i.test(AE.text)?`welcome message ("${xW(AE.text)}")`:`"${xW(AE.text)}" message in ${(0,YI.f)(AE.where)}`} so it also says "${TE}".`,
+                         Lk = `${Uk.line.slice(0,Rk.start)}${(0,Bc.Q)(Ck,Rk.quote)}${Uk.line.slice(Rk.end)}`,
+                         ik = `Change your ${/\bwelcome\b/i.test(Uk.text)?`welcome message ("${LY(Uk.text)}")`:`"${LY(Uk.text)}" message in ${(0,Dj.h)(Uk.where)}`} so it also says "${qk}".`,
```

#### 2143. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23201` → after: `L22911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22911) · [Before (L23201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23201)

```diff
-                         newCode: [`${HE}${hE}`],
+                         newCode: [`${Pk}${Lk}`],
```

#### 2144. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23209` → after: `L22919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22919) · [Before (L23209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23209)

```diff
-                         null !== mE && null !== uE && (EE[SE] = `${mE[0]}${uE[1]}${jE}`)
+                         null !== mk && null !== Qk && (kk[vk] = `${mk[0]}${Qk[1]}${ik}`)
```

#### 2145. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23227` → after: `L22937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22937) · [Before (L23227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23227)

```diff
-                       const [, OE, pE, lE, UE, DE] = uE, qE = (null !== (XE = mE.messages) && void 0 !== XE ? XE : []).find((EE => fW(EE.text) === fW(UE)));
+                       const [, hk, ck, xk, Hk, Jk] = Qk, dk = (null !== (Gk = mk.messages) && void 0 !== Gk ? Gk : []).find((kk => CY(kk.text) === CY(Hk)));
```

#### 2146. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23230` → after: `L22940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22940) · [Before (L23230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23230)

```diff
-                       if (0 === CE.length || (0, zy.e)(lE, qE.text)) return null;
+                       if (0 === Zk.length || (0, XC.c)(xk, dk.text)) return null;
```

#### 2147. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23232` → after: `L22942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22942) · [Before (L23232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23232)

```diff
-                         to: `${OE}${pE}hange your "${UE}" message in ${(0,YI.f)(qE.where)} so it also says "${lE}"${DE}`,
+                         to: `${hk}${ck}hange your "${Hk}" message in ${(0,Dj.h)(dk.where)} so it also says "${xk}"${Jk}`,
```

#### 2148. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23238` → after: `L22948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22948) · [Before (L23238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23238)

```diff
-                       YW = new RegExp(`\\b(?:the|your)\\s+(${[...nW,...VW].join("|")})\\s+(?:(?:\`[^\`\\n]+\`|[A-Za-z-]+)\\s+){0,2}?(?:message|line)\\b`, "gi"),
+                       aY = new RegExp(`\\b(?:the|your)\\s+(${[...uY,...DY].join("|")})\\s+(?:(?:\`[^\`\\n]+\`|[A-Za-z-]+)\\s+){0,2}?(?:message|line)\\b`, "gi"),
```

#### 2149. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23267` → after: `L22977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L22977) · [Before (L23267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23267)

```diff
-                       const uE = null !== (XE = null === mE || void 0 === mE ? void 0 : mE.messageOrders) && void 0 !== XE ? XE : [];
+                       const Qk = null !== (Gk = null === mk || void 0 === mk ? void 0 : mk.messageOrders) && void 0 !== Gk ? Gk : [];
```

#### 2150. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23335` → after: `L23045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23045) · [Before (L23335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23335)

```diff
-                       return `(?:\\b${EE}s?(?:_start)?[\\s:#]*\\d+\\b|\\b\\d+\\s+${EE}s?\\b)`
+                       return `(?:\\b${kk}s?(?:_start)?[\\s:#]*\\d+\\b|\\b\\d+\\s+${kk}s?\\b)`
```

#### 2151. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23357` → after: `L23067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23067) · [Before (L23357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23357)

```diff
-                         for (const mE of (0, Zp.e)(EE[OE], XE, uE)) {
+                         for (const mk of (0, Nc.g)(kk[hk], Gk, Qk)) {
```

#### 2152. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23373` → after: `L23083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23083) · [Before (L23373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23373)

```diff
-                       return "final" === EE ? "final\\s+wave" : (0, rp.j)(EE)
+                       return "final" === kk ? "final\\s+wave" : (0, Bc.h)(kk)
```

#### 2153. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23380-L23382` → after: `L23090-L23092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23090-L23092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23090-L23092) · [Before (L23380-L23382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23380-L23382)

```diff
-                         lE = `[\\w'\u2019-]+${pE}`,
-                         UE = `(?:['\u2019]s)?${pE}(?:${lE}){0,${Ox}}?`,
-                         DE = new RegExp(`(?:^|[^\\w-])${uE}(?![\\w-])${UE}${OE}|${OE}${UE}(?:${lE})?${uE}(?![\\w-])`, "i");
+                         xk = `[\\w'\u2019-]+${ck}`,
+                         Hk = `(?:['\u2019]s)?${ck}(?:${xk}){0,${VY}}?`,
+                         Jk = new RegExp(`(?:^|[^\\w-])${Qk}(?![\\w-])${Hk}${hk}|${hk}${Hk}(?:${xk})?${Qk}(?![\\w-])`, "i");
```

#### 2154. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23387-L23388` → after: `L23097-L23098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23097-L23098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23097-L23098) · [Before (L23387-L23388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23387-L23388)

```diff
-                       const XE = new RegExp(`\\b(${mE})\\s+\\d+`, "i").exec(EE);
-                       return null === XE ? mE : XE[1]
+                       const Gk = new RegExp(`\\b(${mk})\\s+\\d+`, "i").exec(kk);
+                       return null === Gk ? mk : Gk[1]
```

#### 2155. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23393` → after: `L23103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23103) · [Before (L23393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23393)

```diff
-                       return (null !== (mE = null === EE || void 0 === EE ? void 0 : EE.ordinals) && void 0 !== mE ? mE : []).filter((EE => /^[a-z]{3,20}$/.test(EE.thing)))
+                       return (null !== (mk = null === kk || void 0 === kk ? void 0 : kk.ordinals) && void 0 !== mk ? mk : []).filter((kk => /^[a-z]{3,20}$/.test(kk.thing)))
```

#### 2156. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23411` → after: `L23121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23121) · [Before (L23411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23411)

```diff
-                         const mE = `${DE.unit}\n${DE.n}`;
+                         const mk = `${Jk.unit}\n${Jk.n}`;
```

#### 2157. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23414-L23416` → after: `L23124-L23126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23124-L23126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23124-L23126) · [Before (L23414-L23416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23414-L23416)

```diff
-                           qE = new RegExp(`(?:^|[^\\w-])${Xx}\\s+(?:the|your)\\s+${mx}$`, "i"),
-                           CE = new RegExp(`${uE}(?![\\w-])`, "gi"),
-                           IE = "final" === DE.thing ? ` (${Ix(EE,DE.unit)} ${DE.n})` : ` ${"round"===DE.unit?"in":"on"} ${Ix(EE,DE.unit)} ${DE.n}`,
+                           dk = new RegExp(`(?:^|[^\\w-])${NY}\\s+(?:the|your)\\s+${BY}$`, "i"),
+                           Zk = new RegExp(`${Qk}(?![\\w-])`, "gi"),
+                           jk = "final" === Jk.thing ? ` (${sY(kk,Jk.unit)} ${Jk.n})` : ` ${"round"===Jk.unit?"in":"on"} ${sY(kk,Jk.unit)} ${Jk.n}`,
```

#### 2158. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23418-L23419` → after: `L23128-L23129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23128-L23129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23128-L23129) · [Before (L23418-L23419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23418-L23419)

```diff
-                           LE = new RegExp(`(?:^|[^\\d.,])${DE.n}(?!\\d|[.,]\\d)`),
-                           ME = Dx(OE, pE, CE, (0, Zp.l)("\\w-"));
+                           nk = new RegExp(`(?:^|[^\\d.,])${Jk.n}(?!\\d|[.,]\\d)`),
+                           ek = FY(hk, ck, Zk, (0, Nc.m)("\\w-"));
```

#### 2159. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23426` → after: `L23136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23136) · [Before (L23426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23426)

```diff
-                         XE.has(eE) || !qE.test(oE.slice(0, AE)) || /^(?:['\u2019]s\b|-)/.test(oE.slice(JE)) || LE.test(oE.slice(TE, yE)) || cE.test(oE.slice(JE, yE)) || !ux.test(oE.slice(JE)) || (OE[eE] = `${oE.slice(0,JE)}${IE}${oE.slice(JE)}`, lE.push({
+                         Gk.has(Xk) || !dk.test(lk.slice(0, Uk)) || /^(?:['\u2019]s\b|-)/.test(lk.slice(pk)) || nk.test(lk.slice(qk, Ck)) || Mk.test(lk.slice(pk, Ck)) || !WY.test(lk.slice(pk)) || (hk[Xk] = `${lk.slice(0,pk)}${jk}${lk.slice(pk)}`, xk.push({
```

#### 2160. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23428` → after: `L23138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23138) · [Before (L23428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23428)

```diff
-                           text: `${oE.slice(AE,JE)}${IE}`
+                           text: `${lk.slice(Uk,pk)}${jk}`
```

#### 2161. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23432` → after: `L23142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23142) · [Before (L23432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23432)

```diff
-                         markdown: 0 === lE.length ? EE : OE.join("\n"),
+                         markdown: 0 === xk.length ? kk : hk.join("\n"),
```

#### 2162. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23471` → after: `L23181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23181) · [Before (L23471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23471)

```diff
-                         sections: EE.sections.map(((EE, mE) => CE[mE + 1] === EE.markdown ? EE : {
+                         sections: kk.sections.map(((kk, mk) => Zk[mk + 1] === kk.markdown ? kk : {
```

#### 2163. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23481` → after: `L23191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23191) · [Before (L23481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23481)

```diff
-                         OE = null !== (XE = null === EE || void 0 === EE ? void 0 : EE.ordinals) && void 0 !== XE ? XE : [],
+                         hk = null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.ordinals) && void 0 !== Gk ? Gk : [],
```

#### 2164. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23487` → after: `L23197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23197) · [Before (L23487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23487)

```diff
-                           return `${mE}\n${XE}`
+                           return `${mk}\n${Gk}`
```

#### 2165. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23501` → after: `L23211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23211) · [Before (L23501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23501)

```diff
-                         })).filter((EE => "final" !== EE)), CE = qE.includes("boss") ? "boss" : null !== (lE = qE[0]) && void 0 !== lE ? lE : null;
+                         })).filter((kk => "final" !== kk)), Zk = dk.includes("boss") ? "boss" : null !== (xk = dk[0]) && void 0 !== xk ? xk : null;
```

#### 2166. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23510` → after: `L23220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23220) · [Before (L23510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23510)

```diff
-                           const XE = DE ? `${mE("your last")} ${EE}, ${mE("with the")} ${CE}` : `${mE("your")} ${CE} ${EE}`;
+                           const Gk = Jk ? `${mk("your last")} ${kk}, ${mk("with the")} ${Zk}` : `${mk("your")} ${Zk} ${kk}`;
```

#### 2167. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23516-L23517` → after: `L23226-L23227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23226-L23227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23226-L23227) · [Before (L23516-L23517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23516-L23517)

```diff
-                           paren: `${mE("your last")} ${EE}`,
-                           inline: `${mE("your last")} ${EE}`
+                           paren: `${mk("your last")} ${kk}`,
+                           inline: `${mk("your last")} ${kk}`
```

#### 2168. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23525-L23526` → after: `L23235-L23236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23235-L23236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23235-L23236) · [Before (L23525-L23526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23525-L23526)

```diff
-                       return 0 === mE.size ? [...EE] : EE.map((EE => "string" !== typeof EE ? EE : EE.replace(/\b(wave|level|round|stage)\s+(\d+)\b(?![\d.,]\d)(\s*\(|\s*\u2192)?/gi, ((EE, uE, OE, pE) => {
-                         const lE = `${uE.toLowerCase()}\n${OE}`,
+                       return 0 === mk.size ? [...kk] : kk.map((kk => "string" !== typeof kk ? kk : kk.replace(/\b(wave|level|round|stage)\s+(\d+)\b(?![\d.,]\d)(\s*\(|\s*\u2192)?/gi, ((kk, Qk, hk, ck) => {
+                         const xk = `${Qk.toLowerCase()}\n${hk}`,
```

#### 2169. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23528` → after: `L23238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23238) · [Before (L23528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23528)

```diff
-                         return void 0 === UE || XE.has(lE) || null !== pE && void 0 !== pE && pE.includes("\u2192") ? EE : (XE.add(lE), void 0 === pE ? `${uE} ${OE} (${UE.paren})` : `${uE} ${OE}, ${UE.inline}${pE}`)
+                         return void 0 === Hk || Gk.has(xk) || null !== ck && void 0 !== ck && ck.includes("\u2192") ? kk : (Gk.add(xk), void 0 === ck ? `${Qk} ${hk} (${Hk.paren})` : `${Qk} ${hk}, ${Hk.inline}${ck}`)
```

#### 2170. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23563` → after: `L23273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23273) · [Before (L23563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23563)

```diff
-                         keep: (0, Zp.i)(/\b(?:iron|items?|mobs?|blocks?|ores?|loot|chests?|resources?|gold)\s+$/i),
+                         keep: (0, Nc.j)(/\b(?:iron|items?|mobs?|blocks?|ores?|loot|chests?|resources?|gold)\s+$/i),
```

#### 2171. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23623-L23624` → after: `L23333-L23334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23333-L23334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23333-L23334) · [Before (L23623-L23624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23623-L23624)

```diff
-                       const XE = (0, rp.j)(mE);
-                       return new RegExp(`\\b(?:from|is|currently|now)\\s+${XE}(?![\\d.,]*\\d)|(?:^|[^\\d.,])${XE}(?:\\s*(?:seconds?|secs?|ms|milliseconds?|coins|gold))?\\s*(?:to|->|\u2192)\\s*\\d`, "i").test(EE.replace(/(\d),(?=\d{3}\b)/g, "$1"))
+                       const Gk = (0, Bc.h)(mk);
+                       return new RegExp(`\\b(?:from|is|currently|now)\\s+${Gk}(?![\\d.,]*\\d)|(?:^|[^\\d.,])${Gk}(?:\\s*(?:seconds?|secs?|ms|milliseconds?|coins|gold))?\\s*(?:to|->|\u2192)\\s*\\d`, "i").test(kk.replace(/(\d),(?=\d{3}\b)/g, "$1"))
```

#### 2172. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23629` → after: `L23339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23339) · [Before (L23629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23629)

```diff
-                       return new RegExp(`(?:^|\\W)${(0,rp.j)(mE)}(?![\\w])`).test(EE)
+                       return new RegExp(`(?:^|\\W)${(0,Bc.h)(mk)}(?![\\w])`).test(kk)
```

#### 2173. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23665` → after: `L23375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23375) · [Before (L23665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23665)

```diff
-                         } = qE[0], cE = CE.split(".").pop(), LE = /(?:ms|millis?)$/i.test(cE) || /\*\s*1000$/.test(IE) ? Qg(/ms$/i.test(cE) ? cE : `${cE}_MS`, IE.trim()) : null, ME = null === LE ? null : /^[\d.]+/.exec(LE)[0];
+                         } = dk[0], Mk = Zk.split(".").pop(), nk = /(?:ms|millis?)$/i.test(Mk) || /\*\s*1000$/.test(jk) ? XE(/ms$/i.test(Mk) ? Mk : `${Mk}_MS`, jk.trim()) : null, ek = null === nk ? null : /^[\d.]+/.exec(nk)[0];
```

#### 2174. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23676` → after: `L23386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23386) · [Before (L23676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23676)

```diff
-                             return `${EE} (\`${CE}${pE?"":` = ${IE.trim()}${null===LE?"":` // ${LE}`}`}\`)`
+                             return `${kk} (\`${Zk}${ck?"":` = ${jk.trim()}${null===nk?"":` // ${nk}`}`}\`)`
```

#### 2175. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23687` → after: `L23397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23397) · [Before (L23687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23687)

```diff
-                         const uE = null !== (XE = EE.calls) && void 0 !== XE ? XE : null;
+                         const Qk = null !== (Gk = kk.calls) && void 0 !== Gk ? Gk : null;
```

#### 2176. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23759` → after: `L23469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23469) · [Before (L23759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23759)

```diff
-                           phrase: new RegExp(`\\b(?:the|your|their|a|an)\\s+(?:(?:free|starter|starting)\\s+)?${EE}\\b(?!\\s*-)`, "i"),
+                           phrase: new RegExp(`\\b(?:the|your|their|a|an)\\s+(?:(?:free|starter|starting)\\s+)?${kk}\\b(?!\\s*-)`, "i"),
```

#### 2177. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23769` → after: `L23479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23479) · [Before (L23769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23769)

```diff
-                             return [/^[A-Z]/.test(uE) ? `${qE[0].toUpperCase()}${qE.slice(1)}` : qE, ...OE, pE].join(" ")
+                             return [/^[A-Z]/.test(Qk) ? `${dk[0].toUpperCase()}${dk.slice(1)}` : dk, ...hk, ck].join(" ")
```

#### 2178. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23791` → after: `L23501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23501) · [Before (L23791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23791)

```diff
-                           return [`\`${mE}\``, `${mE}:`, `"${mE}"`, `${mE} event`]
+                           return [`\`${mk}\``, `${mk}:`, `"${mk}"`, `${mk} event`]
```

#### 2179. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23799` → after: `L23509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23509) · [Before (L23799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23799)

```diff
-                         rewrite: EE => `${EE} (logged as \`${lE}\`)`
+                         rewrite: kk => `${kk} (logged as \`${xk}\`)`
```

#### 2180. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23807` → after: `L23517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23517) · [Before (L23807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23807)

```diff
-                         rewrite: EE => `${EE} (logged as \`${UE}\`)`
+                         rewrite: kk => `${kk} (logged as \`${Hk}\`)`
```

#### 2181. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23827` → after: `L23537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23537) · [Before (L23827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23827)

```diff
-                             return mE.includes(uE) ? `${XE} (logged as \`${EE}: ${uE}\`)` : null
+                             return mk.includes(Qk) ? `${Gk} (logged as \`${kk}: ${Qk}\`)` : null
```

#### 2182. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23836` → after: `L23546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23546) · [Before (L23836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23836)

```diff
-                       for (const uE of (0, Zp.e)(EE, new RegExp(mE.phrase.source, "gi"), mE.keep)) {
+                       for (const Qk of (0, Nc.g)(kk, new RegExp(mk.phrase.source, "gi"), mk.keep)) {
```

#### 2183. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23845` → after: `L23555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23555) · [Before (L23845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23845)

```diff
-                         if (null !== UE && UE !== uE[0]) return `${EE.slice(0,OE)}${UE}${EE.slice(pE)}`
+                         if (null !== Hk && Hk !== Qk[0]) return `${kk.slice(0,hk)}${Hk}${kk.slice(ck)}`
```

#### 2184. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23896-L23900` → after: `L23606-L23610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23606-L23610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23606-L23610) · [Before (L23896-L23900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23896-L23900)

```diff
-                       gx = new RegExp(String.raw`(${Kx})\s*,\s*(${Kx})\s*,\s*(${Kx})(?![\w.])`, "g"),
-                       Wx = (0, Zp.l)("\\w."),
-                       xx = new RegExp(String.raw`(\bapi\s*\.\s*setPosition\s*\(\s*[A-Za-z_$][\w$.[\]]*\s*,\s*)(\[\s*)?(${Kx}|x)(\s*,\s*)(${Kx}|y)(\s*,\s*)(${Kx}|z)(\s*\]?\s*\))`, "g"),
-                       Nx = new RegExp(String.raw`(\bapi\s*\.\s*setBlock\s*\(\s*)(\[\s*)?(${Kx}|x)(\s*,\s*)(${Kx}|y)(\s*,\s*)(${Kx}|z)(\s*\]?\s*,)`, "g"),
-                       Fx = new RegExp(String.raw`^(.*?)\breturn\s*\[\s*(${Kx})\s*,\s*(${Kx})\s*,\s*(${Kx})\s*\]`),
+                       RO = new RegExp(String.raw`(${oO})\s*,\s*(${oO})\s*,\s*(${oO})(?![\w.])`, "g"),
+                       PO = (0, Nc.m)("\\w."),
+                       LO = new RegExp(String.raw`(\bapi\s*\.\s*setPosition\s*\(\s*[A-Za-z_$][\w$.[\]]*\s*,\s*)(\[\s*)?(${oO}|x)(\s*,\s*)(${oO}|y)(\s*,\s*)(${oO}|z)(\s*\]?\s*\))`, "g"),
+                       iO = new RegExp(String.raw`(\bapi\s*\.\s*setBlock\s*\(\s*)(\[\s*)?(${oO}|x)(\s*,\s*)(${oO}|y)(\s*,\s*)(${oO}|z)(\s*\]?\s*,)`, "g"),
+                       IO = new RegExp(String.raw`^(.*?)\breturn\s*\[\s*(${oO})\s*,\s*(${oO})\s*,\s*(${oO})\s*\]`),
```

#### 2185. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23932` → after: `L23642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23642) · [Before (L23932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23932)

```diff
-                             const pE = null !== (OE = XE.get(EE)) && void 0 !== OE ? OE : new Map;
+                             const ck = null !== (hk = Gk.get(kk)) && void 0 !== hk ? hk : new Map;
```

#### 2186. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23947` → after: `L23657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23657) · [Before (L23947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23947)

```diff
-                           for (const pE of [...EE.callbacks, ...null !== (XE = EE.functions) && void 0 !== XE ? XE : []]) {
+                           for (const ck of [...kk.callbacks, ...null !== (Gk = kk.functions) && void 0 !== Gk ? Gk : []]) {
```

#### 2187. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23970` → after: `L23680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23680) · [Before (L23970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23970)

```diff
-                             of [...null !== (uE = EE.messages) && void 0 !== uE ? uE : [], ...null !== (OE = EE.calls) && void 0 !== OE ? OE : []]) {
+                             of [...null !== (Qk = kk.messages) && void 0 !== Qk ? Qk : [], ...null !== (hk = kk.calls) && void 0 !== hk ? hk : []]) {
```

#### 2188. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23979` → after: `L23689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23689) · [Before (L23979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23979)

```diff
-                             text: `${pE.name} = ${pE.value}`,
+                             text: `${ck.name} = ${ck.value}`,
```

#### 2189. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23989` → after: `L23699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23699) · [Before (L23989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23989)

```diff
-                         for (const uE of (0, Zp.e)(OE, gx, Wx)) mE.add(ax([uE[1], uE[2], uE[3]]));
+                         for (const Qk of (0, Nc.g)(hk, RO, PO)) mk.add(KO([Qk[1], Qk[2], Qk[3]]));
```

#### 2190. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23995` → after: `L23705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23705) · [Before (L23995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23995)

```diff
-                             test: `${null!==lE&&void 0!==lE?lE:""} ${OE.slice(0,EE.index)}`,
+                             test: `${null!==xk&&void 0!==xk?xk:""} ${hk.slice(0,kk.index)}`,
```

#### 2191. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23999` → after: `L23709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23709) · [Before (L23999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L23999)

```diff
-                             test: `${null!==lE&&void 0!==lE?lE:""} ${XE[1]}`,
+                             test: `${null!==xk&&void 0!==xk?xk:""} ${Gk[1]}`,
```

#### 2192. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24005` → after: `L23715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23715) · [Before (L24005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24005)

```diff
-                         uE(qE ? dx(DE.test, !1) : null !== CE && void 0 !== CE ? CE : dx(pE, !1), DE.position, pE)
+                         Qk(dk ? OO(Jk.test, !1) : null !== Zk && void 0 !== Zk ? Zk : OO(ck, !1), Jk.position, ck)
```

#### 2193. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24023-L24025` → after: `L23733-L23735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23733-L23735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23733-L23735) · [Before (L24023-L24025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24023-L24025)

```diff
-                             if (null === EE || "" === EE[1] || !new RegExp(`^${Kx}$`).test(lE)) continue;
-                             const UE = null !== (uE = mE.get(EE[1])) && void 0 !== uE ? uE : {};
-                             UE[EE[2].toLowerCase()] = lE, mE.set(EE[1], UE), XE.set(EE[1], [...null !== (OE = XE.get(EE[1])) && void 0 !== OE ? OE : [], pE])
+                             if (null === kk || "" === kk[1] || !new RegExp(`^${oO}$`).test(xk)) continue;
+                             const Hk = null !== (Qk = mk.get(kk[1])) && void 0 !== Qk ? Qk : {};
+                             Hk[kk[2].toLowerCase()] = xk, mk.set(kk[1], Hk), Gk.set(kk[1], [...null !== (hk = Gk.get(kk[1])) && void 0 !== hk ? hk : [], ck])
```

#### 2194. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24058-L24060` → after: `L23768-L23770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23768-L23770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23768-L23770) · [Before (L24058-L24060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24058-L24060)

```diff
-                       if (new RegExp(String.raw`\b(?:const|let|var)\s+(?:\[[^\]]*\b${EE}\b|\{[^}]*\b${EE}\b|${EE}\b)|\(([^()]*\b)?${EE}\b[^()]*\)\s*=>`).test(mE)) return !0;
-                       const DE = new Set(null !== (OE = XE.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== OE ? OE : []),
-                         qE = [...null !== (pE = uE.messages) && void 0 !== pE ? pE : [], ...null !== (lE = uE.calls) && void 0 !== lE ? lE : []].flatMap((EE => {
+                       if (new RegExp(String.raw`\b(?:const|let|var)\s+(?:\[[^\]]*\b${kk}\b|\{[^}]*\b${kk}\b|${kk}\b)|\(([^()]*\b)?${kk}\b[^()]*\)\s*=>`).test(mk)) return !0;
+                       const Jk = new Set(null !== (hk = Gk.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== hk ? hk : []),
+                         dk = [...null !== (ck = Qk.messages) && void 0 !== ck ? ck : [], ...null !== (xk = Qk.calls) && void 0 !== xk ? xk : []].flatMap((kk => {
```

#### 2195. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24067` → after: `L23777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23777) · [Before (L24067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24067)

```diff
-                       return [...uE.callbacks, ...null !== (UE = uE.functions) && void 0 !== UE ? UE : []].some((mE => {
+                       return [...Qk.callbacks, ...null !== (Hk = Qk.functions) && void 0 !== Hk ? Hk : []].some((mk => {
```

#### 2196. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24069` → after: `L23779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23779) · [Before (L24069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24069)

```diff
-                         return (DE.has(mE.name) || qE.includes(mE.name)) && ((null !== (XE = mE.params) && void 0 !== XE ? XE : []).includes(EE) || (null !== (uE = null === (OE = mE.body) || void 0 === OE ? void 0 : OE.locals) && void 0 !== uE ? uE : []).includes(EE))
+                         return (Jk.has(mk.name) || dk.includes(mk.name)) && ((null !== (Gk = mk.params) && void 0 !== Gk ? Gk : []).includes(kk) || (null !== (Qk = null === (hk = mk.body) || void 0 === hk ? void 0 : hk.locals) && void 0 !== Qk ? Qk : []).includes(kk))
```

#### 2197. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24097` → after: `L23807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23807) · [Before (L24097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24097)

```diff
-                         const XE = [...EE.matchAll(new RegExp(String.raw`\b${jK}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "gi"))].flatMap((EE => {
+                         const Gk = [...kk.matchAll(new RegExp(String.raw`\b${nw}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "gi"))].flatMap((kk => {
```

#### 2198. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24125` → after: `L23835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23835) · [Before (L24125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24125)

```diff
-                       for (const PE of null !== (ME = null === OE || void 0 === OE ? void 0 : OE.codeLines) && void 0 !== ME ? ME : []) {
+                       for (const gk of null !== (ek = null === hk || void 0 === hk ? void 0 : hk.codeLines) && void 0 !== ek ? ek : []) {
```

#### 2199. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24127` → after: `L23837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23837) · [Before (L24127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24127)

```diff
-                         for (const EE of (0, Zp.e)(PE, gx, Wx)) UE.add(ax([EE[1], EE[2], EE[3]]))
+                         for (const kk of (0, Nc.g)(gk, RO, PO)) Hk.add(KO([kk[1], kk[2], kk[3]]))
```

#### 2200. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24146-L24149` → after: `L23856-L23859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23856-L23859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23856-L23859) · [Before (L24146-L24149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24146-L24149)

```diff
-                       const OE = new RegExp(String.raw`\bthe\s+(?:${uE.join("|")})\b`, "gi");
-                       return EE.replace(mE ? Zx : rx, (EE => EE.replace(OE, (EE => {
-                         const mE = `the ${XE}`;
-                         return EE === EE.toUpperCase() ? mE.toUpperCase() : /^The/.test(EE) ? `T${mE.slice(1)}` : mE
+                       const hk = new RegExp(String.raw`\bthe\s+(?:${Qk.join("|")})\b`, "gi");
+                       return kk.replace(mk ? YO : EO, (kk => kk.replace(hk, (kk => {
+                         const mk = `the ${Gk}`;
+                         return kk === kk.toUpperCase() ? mk.toUpperCase() : /^The/.test(kk) ? `T${mk.slice(1)}` : mk
```

#### 2201. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24183` → after: `L23893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23893) · [Before (L24183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24183)

```diff
-                         eE = uN(cE.code, null !== (OE = cE.where) && void 0 !== OE ? OE : "", LE, mE, XE, uE, pE);
+                         Xk = WO(Mk.code, null !== (hk = Mk.where) && void 0 !== hk ? hk : "", nk, mk, Gk, Qk, ck);
```

#### 2202. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24189` → after: `L23899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23899) · [Before (L24189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24189)

```diff
-                           return `${arguments.length<=1?void 0:arguments[1]}${null!==(mE=arguments.length<=2?void 0:arguments[2])&&void 0!==mE?mE:""}${XE}${arguments.length<=4?void 0:arguments[4]}${uE}${arguments.length<=6?void 0:arguments[6]}${OE}${arguments.length<=8?void 0:arg … [truncated]
+                           return `${arguments.length<=1?void 0:arguments[1]}${null!==(mk=arguments.length<=2?void 0:arguments[2])&&void 0!==mk?mk:""}${Gk}${arguments.length<=4?void 0:arguments[4]}${Qk}${arguments.length<=6?void 0:arguments[6]}${hk}${arguments.length<=8?void 0:arg … [truncated]
```

#### 2203. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24210` → after: `L23920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23920) · [Before (L24210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24210)

```diff
-                         const EE = [...mE.playerText, ...(null !== (PE = mE.messages) && void 0 !== PE ? PE : []).map((EE => {
+                         const kk = [...mk.playerText, ...(null !== (gk = mk.messages) && void 0 !== gk ? gk : []).map((kk => {
```

#### 2204. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24215-L24216` → after: `L23925-L23926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23925-L23926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23925-L23926) · [Before (L24215-L24216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24215-L24216)

```diff
-                           })), null !== (oE = null === XE || void 0 === XE ? void 0 : XE.gameText) && void 0 !== oE ? oE : ""].join("\n"),
-                           uE = ["exit", "finish line", "finish"].filter((mE => !new RegExp(`\\b${mE.split(" ")[0]}`, "i").test(EE)));
+                           })), null !== (lk = null === Gk || void 0 === Gk ? void 0 : Gk.gameText) && void 0 !== lk ? lk : ""].join("\n"),
+                           Qk = ["exit", "finish line", "finish"].filter((mk => !new RegExp(`\\b${mk.split(" ")[0]}`, "i").test(kk)));
```

#### 2205. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24226` → after: `L23936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23936) · [Before (L24226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24226)

```diff
-                       return 0 === ME.length ? lE : {
+                       return 0 === ek.length ? xk : {
```

#### 2206. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24231` → after: `L23941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23941) · [Before (L24231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24231)

```diff
-                     const lN = (0, Zp.l)("\\w");
+                     const AO = (0, Nc.m)("\\w");
```

#### 2207. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24247-L24251` → after: `L23957-L23961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23957-L23961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23957-L23961) · [Before (L24247-L24251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24247-L24251)

```diff
-                         UE = null !== lE && lE.length >= 3 && !/^-?\d+$/.test(lE) ? lE : null,
-                         DE = [...new Set([EE, OE, ...null === UE ? [] : [UE, UE.replace(/_/g, " ")]])].sort(((EE, mE) => mE.length - EE.length)).map(rp.j),
-                         qE = null !== (mE = null === (XE = /(?:^|\s|:)(-?\d+)$/.exec(EE)) || void 0 === XE ? void 0 : XE[1]) && void 0 !== mE ? mE : null,
-                         CE = null === qE ? "" : `|([A-Za-z][\\w-]*)\\s+${(0,rp.j)(qE)}(?![\\w]|\\.\\d)`,
-                         IE = `(${DE.join("|")})(?![\\w])${CE}`,
+                         Hk = null !== xk && xk.length >= 3 && !/^-?\d+$/.test(xk) ? xk : null,
+                         Jk = [...new Set([kk, hk, ...null === Hk ? [] : [Hk, Hk.replace(/_/g, " ")]])].sort(((kk, mk) => mk.length - kk.length)).map(Bc.h),
+                         dk = null !== (mk = null === (Gk = /(?:^|\s|:)(-?\d+)$/.exec(kk)) || void 0 === Gk ? void 0 : Gk[1]) && void 0 !== mk ? mk : null,
+                         Zk = null === dk ? "" : `|([A-Za-z][\\w-]*)\\s+${(0,Bc.h)(dk)}(?![\\w]|\\.\\d)`,
+                         jk = `(${Jk.join("|")})(?![\\w])${Zk}`,
```

#### 2208. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24256-L24258` → after: `L23966-L23968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23966-L23968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L23966-L23968) · [Before (L24256-L24258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24256-L24258)

```diff
-                           parts: (0, rp.C)(EE),
-                           atStart: new RegExp(`^(?:${IE})`, "i"),
-                           anywhere: new RegExp(`(?:${IE})`, "gi")
+                           parts: (0, Bc.y)(kk),
+                           atStart: new RegExp(`^(?:${jk})`, "i"),
+                           anywhere: new RegExp(`(?:${jk})`, "gi")
```

#### 2209. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24291` → after: `L24001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24001) · [Before (L24291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24291)

```diff
-                       for (const XE of (0, Zp.e)(EE, mE.anywhere, lN)) {
+                       for (const Gk of (0, Nc.g)(kk, mk.anywhere, AO)) {
```

#### 2210. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24312` → after: `L24022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24022) · [Before (L24312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24312)

```diff
-                       return [EE, ...mE.flowSteps].some((mE => mE.from === EE.from && (0, rp.C)(mE.to).some((EE => qN.test(EE)))))
+                       return [kk, ...mk.flowSteps].some((mk => mk.from === kk.from && (0, Bc.y)(mk.to).some((kk => fO.test(kk)))))
```

#### 2211. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24321` → after: `L24031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24031) · [Before (L24321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24321)

```diff
-                       for (const XE of (0, Zp.e)(EE, oN, (0, Zp.l)("\\w.,"))) {
+                       for (const Gk of (0, Nc.g)(kk, xK, (0, Nc.m)("\\w.,"))) {
```

#### 2212. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24358` → after: `L24068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24068) · [Before (L24358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24358)

```diff
-                       }(mE, EE)))))) && void 0 !== OE ? OE : null : 1 === XE.length && jN.test(mE) ? XE[0] : null
+                       }(mk, kk)))))) && void 0 !== hk ? hk : null : 1 === Gk.length && nK.test(mk) ? Gk[0] : null
```

#### 2213. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24391` → after: `L24101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24101) · [Before (L24391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24391)

```diff
-                       return null !== mE.word && null !== EE.number && cN(mE.word, EE) ? `${mE.word} ${EE.number}` : mE.isValue && null !== EE.value ? EE.value : EE.plain
+                       return null !== mk.word && null !== kk.number && kK(mk.word, kk) ? `${mk.word} ${kk.number}` : mk.isValue && null !== kk.value ? kk.value : kk.plain
```

#### 2214. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24404` → after: `L24114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24114) · [Before (L24404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24404)

```diff
-                       const lE = null === mE.to.number ? null : new RegExp(`^${(0,rp.j)(mE.to.number)}(?![\\w]|\\.\\d)`).exec(OE);
+                       const xk = null === mk.to.number ? null : new RegExp(`^${(0,Bc.h)(mk.to.number)}(?![\\w]|\\.\\d)`).exec(hk);
```

#### 2215. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24458` → after: `L24168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24168) · [Before (L24458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24458)

```diff
-                           RE = null !== (DE = null !== (qE = zN(sE, TE, iE)) && void 0 !== qE ? qE : zN(sE, TE, wN(iE, zE))) && void 0 !== DE ? DE : QE && 1 === iE.length && 0 === bN(sE).length ? iE[0] : null;
+                           Dk = null !== (Jk = null !== (dk = eK(uk, qk, Sk)) && void 0 !== dk ? dk : eK(uk, qk, TK(Sk, Ik))) && void 0 !== Jk ? Jk : Tk && 1 === Sk.length && 0 === ZK(uk).length ? Sk[0] : null;
```

#### 2216. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24468-L24469` → after: `L24178-L24179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24178-L24179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24178-L24179) · [Before (L24468-L24469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24468-L24469)

```diff
-                         })), KE = WN(gN(null === ME || void 0 === ME ? void 0 : ME.toLowerCase(), eE, AE), uE), gE = oE + LE.indexOf(AE) - (null !== (CE = null === bE || void 0 === bE || null === (IE = bE[1]) || void 0 === IE ? void 0 : IE.length) && void 0 !== CE ? CE : 0);
-                         let WE = `${KE} `,
+                         })), Ek = PK(RK(null === ek || void 0 === ek ? void 0 : ek.toLowerCase(), Xk, Uk), Qk), Yk = lk + nk.indexOf(Uk) - (null !== (Zk = null === Rk || void 0 === Rk || null === (jk = Rk[1]) || void 0 === jk ? void 0 : jk.length) && void 0 !== Zk ? Zk : 0);
+                         let Ok = `${Ek} `,
```

#### 2217. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24472` → after: `L24182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24182) · [Before (L24472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24472)

```diff
-                         if (null !== fE) WE = `${KE} ${fE.text} after ${jE.slice(0,BE.length)}`, xE = JE + hE.length + BE.length + fE.length, NE = xE;
+                         if (null !== wk) Ok = `${Ek} ${wk.text} after ${ik.slice(0,ak.length)}`, Kk = pk + Lk.length + ak.length + wk.length, bk = Kk;
```

#### 2218. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24479` → after: `L24189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24189) · [Before (L24479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24479)

```diff
-                             WE = `${KE} ${mE.slice(XE[0].length,XE[0].length+uE.length)} after ${EE}`, xE = JE + EE.length + XE[0].length + uE.length, NE = xE
+                             Ok = `${Ek} ${mk.slice(Gk[0].length,Gk[0].length+Qk.length)} after ${kk}`, Kk = pk + kk.length + Gk[0].length + Qk.length, bk = Kk
```

#### 2219. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24482` → after: `L24192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24192) · [Before (L24482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24482)

```diff
-                             WE = `${KE} ${/^[a-z][a-z_]*$/.test(EE)&&new RegExp(`\\bthe\\s+${(0,rp.j)(EE)}\\b`,"i").test(sE)?"the ":""}${EE} after `, xE = JE
+                             Ok = `${Ek} ${/^[a-z][a-z_]*$/.test(kk)&&new RegExp(`\\bthe\\s+${(0,Bc.h)(kk)}\\b`,"i").test(uk)?"the ":""}${kk} after `, Kk = pk
```

#### 2220. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24508` → after: `L24218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24218) · [Before (L24508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24508)

```diff
-                             bE = null === JE ? zN(AE, oE, TE) : null !== (DE = mE.find((EE => yE.some((mE => hN(mE, EE)))))) && void 0 !== DE ? DE : null;
+                             Rk = null === pk ? eK(Uk, lk, qk) : null !== (Jk = mk.find((kk => Ck.some((mk => MK(mk, kk)))))) && void 0 !== Jk ? Jk : null;
```

#### 2221. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24511-L24513` → after: `L24221-L24223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24221-L24223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24221-L24223) · [Before (L24511-L24513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24511-L24513)

```diff
-                             hE = /[_:]/.test(bE.to.plain) ? `\`${bE.step.to}\`` : bE.to.plain,
-                             jE = `${WN(gN(void 0,void 0,LE),uE)} ${null===HE?hE:xN(bE.to,HE)}`,
-                             zE = ME - (null !== (qE = null === JE || void 0 === JE || null === (CE = JE[1]) || void 0 === CE ? void 0 : CE.length) && void 0 !== qE ? qE : 0);
+                             Lk = /[_:]/.test(Rk.to.plain) ? `\`${Rk.step.to}\`` : Rk.to.plain,
+                             ik = `${PK(RK(void 0,void 0,nk),Qk)} ${null===Pk?Lk:LK(Rk.to,Pk)}`,
+                             Ik = ek - (null !== (dk = null === pk || void 0 === pk || null === (Zk = pk[1]) || void 0 === Zk ? void 0 : Zk.length) && void 0 !== dk ? dk : 0);
```

#### 2222. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24525` → after: `L24235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24235) · [Before (L24525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24525)

```diff
-                         const XE = (0, Zp.e)(EE, mE.from.anywhere, lN).at(-1);
+                         const Gk = (0, Nc.g)(kk, mk.from.anywhere, AO).at(-1);
```

#### 2223. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24550` → after: `L24260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24260) · [Before (L24550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24550)

```diff
-                             IE = VN.test((0, Zp.A)((0, Zp.A)(DE, OE.to.anywhere, lN, UN), OE.from.anywhere, lN, UN));
+                             jk = DK.test((0, Nc.s)((0, Nc.s)(Jk, hk.to.anywhere, AO, yO), hk.from.anywhere, AO, yO));
```

#### 2224. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24577` → after: `L24287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24287) · [Before (L24577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24577)

```diff
-                       return `${(XE>ZN/2?mE.slice(0,XE):mE).replace(/[\s,.;:!?-]+$/,"")}\u2026`
+                       return `${(Gk>YK/2?mk.slice(0,Gk):mk).replace(/[\s,.;:!?-]+$/,"")}\u2026`
```

#### 2225. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24601` → after: `L24311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24311) · [Before (L24601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24601)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:(?:at|on|for|in|during)\s+(?:the\s+(?:start|beginning)\s+of\s+)?|(?:when|as)\s+)wave(?:_start)?\s*:?\s*(\d{1,3})${tN}(?:\s+(?:starts|begins|start|begin))?|(?:when|as)\s+(?:a|each|every|the)\s+(?:new\s+)?wa … [truncated]
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:(?:at|on|for|in|during)\s+(?:the\s+(?:start|beginning)\s+of\s+)?|(?:when|as)\s+)wave(?:_start)?\s*:?\s*(\d{1,3})${bK}(?:\s+(?:starts|begins|start|begin))?|(?:when|as)\s+(?:a|each|every|the)\s+(?:new\s+)?wa … [truncated]
```

#### 2226. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24613` → after: `L24323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24323) · [Before (L24613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24613)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:at|on|after|upon)\s+(?:reaching\s+|saving\s+)?|when\s+${aN}?(?:reach(?:es)?|saves?|gets?\s+to)\s+)(?:the\s+)?checkpoint\s*:?\s*(\d{1,3})${tN}(?!\w)\s*`, "i"),
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:at|on|after|upon)\s+(?:reaching\s+|saving\s+)?|when\s+${KK}?(?:reach(?:es)?|saves?|gets?\s+to)\s+)(?:the\s+)?checkpoint\s*:?\s*(\d{1,3})${bK}(?!\w)\s*`, "i"),
```

#### 2227. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24625` → after: `L24335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24335) · [Before (L24625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24625)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${aN}(?:dies|die)|(?:on|after|upon)\s+(?:each\s+|every\s+|a\s+|their\s+)?death|after\s+(?:they\s+)?(?:die|dying)|each\s+time\s+${aN}dies?)(?!\w)\s*`, "i"),
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${KK}(?:dies|die)|(?:on|after|upon)\s+(?:each\s+|every\s+|a\s+|their\s+)?death|after\s+(?:they\s+)?(?:die|dying)|each\s+time\s+${KK}dies?)(?!\w)\s*`, "i"),
```

#### 2228. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24638` → after: `L24348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24348) · [Before (L24638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24638)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:on|after|for)\s+(?:each|every|a)\s+kill|when\s+${aN}(?:gets?\s+a\s+kill|kills?\s+(?:someone|another\s+player|a\s+player)))(?!\w)\s*`, "i"),
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:on|after|for)\s+(?:each|every|a)\s+kill|when\s+${KK}(?:gets?\s+a\s+kill|kills?\s+(?:someone|another\s+player|a\s+player)))(?!\w)\s*`, "i"),
```

#### 2229. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24650` → after: `L24360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24360) · [Before (L24650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24650)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${aN}(?:wins?|finish(?:es)?|escapes?)|(?:on|after|at)\s+(?:the\s+)?(?:win|finish(?:\s+line)?|victory))(?!\w)\s*`, "i"),
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${KK}(?:wins?|finish(?:es)?|escapes?)|(?:on|after|at)\s+(?:the\s+)?(?:win|finish(?:\s+line)?|victory))(?!\w)\s*`, "i"),
```

#### 2230. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24662` → after: `L24372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24372) · [Before (L24662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24662)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${aN}(?:buys?|purchases?)\s+(?:something|anything|an\s+item)|(?:on|after)\s+(?:each\s+|every\s+|a\s+)?(?:purchase|buying))(?!\w)\s*`, "i"),
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${KK}(?:buys?|purchases?)\s+(?:something|anything|an\s+item)|(?:on|after)\s+(?:each\s+|every\s+|a\s+)?(?:purchase|buying))(?!\w)\s*`, "i"),
```

#### 2231. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24671-L24672` → after: `L24381-L24382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24381-L24382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24381-L24382) · [Before (L24671-L24672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24671-L24672)

```diff
-                       const mE = (0, YI.i)(EE);
-                       return /[|&?=<>!,]/.test(mE) ? `(${mE})` : mE
+                       const mk = (0, Dj.p)(kk);
+                       return /[|&?=<>!,]/.test(mk) ? `(${mk})` : mk
```

#### 2232. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24677-L24678` → after: `L24387-L24388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24387-L24388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24387-L24388) · [Before (L24677-L24678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24677-L24678)

```diff
-                       const pE = (0, YI.i)(EE);
-                       return null !== (mE = null !== (XE = null === (uE = /^(.+)\.toString\(\)$/.exec(pE)) || void 0 === uE ? void 0 : uE[1]) && void 0 !== XE ? XE : null === (OE = /^String\((.+)\)$/.exec(pE)) || void 0 === OE ? void 0 : OE[1]) && void 0 !== mE ? mE : EE
+                       const ck = (0, Dj.p)(kk);
+                       return null !== (mk = null !== (Gk = null === (Qk = /^(.+)\.toString\(\)$/.exec(ck)) || void 0 === Qk ? void 0 : Qk[1]) && void 0 !== Gk ? Gk : null === (hk = /^String\((.+)\)$/.exec(ck)) || void 0 === hk ? void 0 : hk[1]) && void 0 !== mk ? mk : kk
```

#### 2233. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24682` → after: `L24392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24392) · [Before (L24682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24682)

```diff
-                       return (0, YI.i)(EE).replace(/\s+/g, "")
+                       return (0, Dj.p)(kk).replace(/\s+/g, "")
```

#### 2234. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24688` → after: `L24398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24398) · [Before (L24688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24688)

```diff
-                         return "literal" in XE && new RegExp(String.raw`\b${mE}\s*[:#]?\s*$`, "i").test(XE.literal) && void 0 !== OE && "code" in OE
+                         return "literal" in Gk && new RegExp(String.raw`\b${mk}\s*[:#]?\s*$`, "i").test(Gk.literal) && void 0 !== hk && "code" in hk
```

#### 2235. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24713` → after: `L24423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24423) · [Before (L24713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24713)

```diff
-                       if (Cg(OE) && /\p{L}{2}/u.test(OE)) return `"${EF(OE)}"`;
+                       if (rw(hk) && /\p{L}{2}/u.test(hk)) return `"${tK(hk)}"`;
```

#### 2236. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24717` → after: `L24427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24427) · [Before (L24717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24717)

```diff
-                       }(pE) ? `\`${pE}\`` : null
+                       }(ck) ? `\`${ck}\`` : null
```

#### 2237. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24722` → after: `L24432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24432) · [Before (L24722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24722)

```diff
-                       const OE = (null !== (uE = EE.messages) && void 0 !== uE ? uE : []).filter((EE => mE.isMessage(EE) && (null === XE || mF(EE.where).includes(XE)))),
+                       const hk = (null !== (Qk = kk.messages) && void 0 !== Qk ? Qk : []).filter((kk => mk.isMessage(kk) && (null === Gk || BK(kk.where).includes(Gk)))),
```

#### 2238. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24727` → after: `L24437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24437) · [Before (L24727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24727)

```diff
-                             pE = null === OE ? null : (0, zy.q)(uE, OE[0].length);
+                             ck = null === hk ? null : (0, XC.w)(Qk, hk[0].length);
```

#### 2239. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24744` → after: `L24454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24454) · [Before (L24744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24744)

```diff
-                                       '"' === lE || "'" === lE ? uE = lE : "([{".includes(lE) ? XE++ : ")]}".includes(lE) ? XE-- : "+" === lE && 0 === XE && (mE.push(EE.slice(OE, pE).trim()), OE = pE + 1)
+                                       '"' === xk || "'" === xk ? Qk = xk : "([{".includes(xk) ? Gk++ : ")]}".includes(xk) ? Gk-- : "+" === xk && 0 === Gk && (mk.push(kk.slice(hk, ck).trim()), hk = ck + 1)
```

#### 2240. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24747` → after: `L24457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24457) · [Before (L24747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24747)

```diff
-                                   return mE.push(EE.slice(OE).trim()), mE.every((EE => "" !== EE)) ? mE : null
+                                   return mk.push(kk.slice(hk).trim()), mk.every((kk => "" !== kk)) ? mk : null
```

#### 2241. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24755-L24756` → after: `L24465-L24466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24465-L24466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24465-L24466) · [Before (L24755-L24756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24755-L24756)

```diff
-                                 }))) && void 0 !== mE ? mE : null
-                               }(null !== (XE = null === uE || void 0 === uE ? void 0 : uE[1]) && void 0 !== XE ? XE : mE);
+                                 }))) && void 0 !== mk ? mk : null
+                               }(null !== (Gk = null === Qk || void 0 === Qk ? void 0 : Qk[1]) && void 0 !== Gk ? Gk : mk);
```

#### 2242. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24768` → after: `L24478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24478) · [Before (L24768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24768)

```diff
-                           } = lE[0], CE = uE.indexOf(UE, OE[0].length), IE = null !== (mE = null === (XE = /["']/.exec(UE)) || void 0 === XE ? void 0 : XE[0]) && void 0 !== mE ? mE : '"';
+                           } = xk[0], Zk = Qk.indexOf(Hk, hk[0].length), jk = null !== (mk = null === (Gk = /["']/.exec(Hk)) || void 0 === Gk ? void 0 : Gk[0]) && void 0 !== mk ? mk : '"';
```

#### 2243. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24787` → after: `L24497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24497) · [Before (L24787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24787)

```diff
-                       return new Set([...EE.callbacks, ...null !== (mE = EE.functions) && void 0 !== mE ? mE : []].map((EE => {
+                       return new Set([...kk.callbacks, ...null !== (mk = kk.functions) && void 0 !== mk ? mk : []].map((kk => {
```

#### 2244. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24802` → after: `L24512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24512) · [Before (L24802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24802)

```diff
-                       if (null === uE || null === OE || EW.test(null !== (XE = OE[1]) && void 0 !== XE ? XE : "") || MF.test(uE.text)) return null;
+                       if (null === Qk || null === hk || tE.test(null !== (Gk = hk[1]) && void 0 !== Gk ? Gk : "") || Gb.test(Qk.text)) return null;
```

#### 2245. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24817` → after: `L24527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24527) · [Before (L24817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24817)

```diff
-                           const OE = null !== (mE = null === (XE = EE.ideaPlace) || void 0 === XE ? void 0 : XE.exec(lE)) && void 0 !== mE ? mE : null;
+                           const hk = null !== (mk = null === (Gk = kk.ideaPlace) || void 0 === Gk ? void 0 : Gk.exec(xk)) && void 0 !== mk ? mk : null;
```

#### 2246. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24820` → after: `L24530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24530) · [Before (L24820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24820)

```diff
-                             number: null !== (uE = OE[1]) && void 0 !== uE ? uE : null,
+                             number: null !== (Qk = hk[1]) && void 0 !== Qk ? Qk : null,
```

#### 2247. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24838-L24840` → after: `L24548-L24550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24548-L24550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24548-L24550) · [Before (L24838-L24840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24838-L24840)

```diff
-                       const eE = null === cE ? "" : `at ${IE.numberWord} ${cE} `,
-                         AE = `hange your ${IE.noun} message (${ME}) so ${eE}it also ${qE.verb} ${qE.after}`;
-                       return `${uE.head}${/^[A-Z]/.test(uE.text)?"C":"c"}${AE}`
+                       const Xk = null === Mk ? "" : `at ${jk.numberWord} ${Mk} `,
+                         Uk = `hange your ${jk.noun} message (${ek}) so ${Xk}it also ${dk.verb} ${dk.after}`;
+                       return `${Qk.head}${/^[A-Z]/.test(Qk.text)?"C":"c"}${Uk}`
```

#### 2248. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24875` → after: `L24585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24585) · [Before (L24875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24875)

```diff
-                             lE = null === pE ? null : (0, zy.q)(OE, pE[0].length),
+                             xk = null === ck ? null : (0, XC.w)(hk, ck[0].length),
```

#### 2249. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24893` → after: `L24603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24603) · [Before (L24893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24893)

```diff
-                             qE = (0, zy.h)(lE[AF[pE[3]]], new Map),
+                             dk = (0, XC.f)(xk[hb[ck[3]]], new Map),
```

#### 2250. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24900` → after: `L24610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24610) · [Before (L24900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24900)

```diff
-                             player: "broadcastMessage" === pE[3] ? null : null !== (mE = lE[0]) && void 0 !== mE ? mE : null,
+                             player: "broadcastMessage" === ck[3] ? null : null !== (mk = xk[0]) && void 0 !== mk ? mk : null,
```

#### 2251. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24902` → after: `L24612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24612) · [Before (L24902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24902)

```diff
-                             condition: null !== (XE = pE[2]) && void 0 !== XE ? XE : null,
+                             condition: null !== (Gk = ck[2]) && void 0 !== Gk ? Gk : null,
```

#### 2252. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24911-L24912` → after: `L24621-L24622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24621-L24622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24621-L24622) · [Before (L24911-L24912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24911-L24912)

```diff
-                           const uE = null === EE.mention ? "join" === EE.kind && "onPlayerJoin" === eE : EE.mention.test(AE),
-                             OE = (null !== (XE = mE.messages) && void 0 !== XE ? XE : []).filter((mE => EE.isMessage(mE) && mF(mE.where).includes(eE)));
+                           const Qk = null === kk.mention ? "join" === kk.kind && "onPlayerJoin" === Xk : kk.mention.test(Uk),
+                             hk = (null !== (Gk = mk.messages) && void 0 !== Gk ? Gk : []).filter((mk => kk.isMessage(mk) && BK(mk.where).includes(Xk)));
```

#### 2253. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24930-L24931` → after: `L24640-L24641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24640-L24641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24640-L24641) · [Before (L24930-L24931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24930-L24931)

```diff
-                           return void 0 === pE || "broadcastMessage" === pE === (null === EE.player) && (null === EE.player || (0, zy.o)(EE.player, mE.line, XE, uE))
-                         }(ME, TE.read, mF(TE.message.where)[0], mE) || (0, zy.e)(ME.words, TE.message.text)) return null;
+                           return void 0 === ck || "broadcastMessage" === ck === (null === kk.player) && (null === kk.player || (0, XC.s)(kk.player, mk.line, Gk, Qk))
+                         }(ek, qk.read, BK(qk.message.where)[0], mk) || (0, XC.c)(ek.words, qk.message.text)) return null;
```

#### 2254. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24936-L24937` → after: `L24646-L24647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24646-L24647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24646-L24647) · [Before (L24936-L24937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24936-L24937)

```diff
-                         jE = null !== JE.numberWord && new RegExp(String.raw`\b(?:each|every|all)\s+(?:new\s+)?${JE.numberWord}s?\b`, "i").test(AE),
-                         zE = null === JE.numberWord || jE ? new Set : new Set((0, rp.p)(AE).filter((EE => !/\d\s*%/.test(EE))).flatMap((EE => [...EE.matchAll(new RegExp(String.raw`\b${JE.numberWord}\s*:?\s*(\d{1,3})\b${tN}`, "gi"))].map((EE => EE[1])))));
+                         ik = null !== pk.numberWord && new RegExp(String.raw`\b(?:each|every|all)\s+(?:new\s+)?${pk.numberWord}s?\b`, "i").test(Uk),
+                         Ik = null === pk.numberWord || ik ? new Set : new Set((0, Bc.p)(Uk).filter((kk => !/\d\s*%/.test(kk))).flatMap((kk => [...kk.matchAll(new RegExp(String.raw`\b${pk.numberWord}\s*:?\s*(\d{1,3})\b${bK}`, "gi"))].map((kk => kk[1])))));
```

#### 2255. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24939` → after: `L24649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24649) · [Before (L24939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24939)

```diff
-                       const QE = null !== (XE = null === hE || void 0 === hE ? void 0 : hE[2]) && void 0 !== XE ? XE : 1 === zE.size ? [...zE][0] : null;
+                       const Tk = null !== (Gk = null === Lk || void 0 === Lk ? void 0 : Lk[2]) && void 0 !== Gk ? Gk : 1 === Ik.size ? [...Ik][0] : null;
```

#### 2256. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24948` → after: `L24658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24658) · [Before (L24948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24948)

```diff
-                       })) && JF.test(EE), BE = null !== (uE = JE.mention) && void 0 !== uE ? uE : /\bjoin(?:s|ed|ing)?\b|\bonPlayerJoin\b/i;
+                       })) && Hb.test(kk), ak = null !== (Qk = pk.mention) && void 0 !== Qk ? Qk : /\bjoin(?:s|ed|ing)?\b|\bonPlayerJoin\b/i;
```

#### 2257. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24952-L24954` → after: `L24662-L24664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24662-L24664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24662-L24664) · [Before (L24952-L24954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24952-L24954)

```diff
-                             XE = null === mE ? EE : EE.slice(mE[0].length),
-                             uE = (null === mE ? (0, Zp.D)(XE, /\s+(?=[A-Z`"])/g, (0, Zp.w)(".!?")) : [XE]).some((EE => {
-                               const mE = /^(?:at|in|inside)\s+(?:that|this|the\s+same)\b/i.test(EE) ? `${fE} ${EE}` : EE;
+                             Gk = null === mk ? kk : kk.slice(mk[0].length),
+                             Qk = (null === mk ? (0, Nc.t)(Gk, /\s+(?=[A-Z`"])/g, (0, Nc.r)(".!?")) : [Gk]).some((kk => {
+                               const mk = /^(?:at|in|inside)\s+(?:that|this|the\s+same)\b/i.test(kk) ? `${wk} ${kk}` : kk;
```

#### 2258. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24968` → after: `L24678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24678) · [Before (L24968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24968)

```diff
-                               literal: `${uE}${/[.!?]$/.test(uE)||""===uE?" ":". "}${mE}`
+                               literal: `${Qk}${/[.!?]$/.test(Qk)||""===Qk?" ":". "}${mk}`
```

#### 2259. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24972` → after: `L24682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24682) · [Before (L24972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24972)

```diff
-                             literal: `. ${mE}`
+                             literal: `. ${mk}`
```

#### 2260. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24983` → after: `L24693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24693) · [Before (L24983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24983)

```diff
-                           return XE.map((EE => "literal" in EE ? (0, rp.S)(EE.literal, mE) : EE.code)).join(" + ")
+                           return Gk.map((kk => "literal" in kk ? (0, Bc.Q)(kk.literal, mk) : kk.code)).join(" + ")
```

#### 2261. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24985-L24986` → after: `L24695-L24696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24695-L24696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24695-L24696) · [Before (L24985-L24986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24985-L24986)

```diff
-                         NE = `${iE.line.slice(0,iE.start)}${iE.isList?`[${xE}]`:xE}${iE.line.slice(iE.end)}`,
-                         FE = null === QE ? LE.map((EE => EE === ME.line ? `${ME.indent}${NE}` : EE)) : [`${ME.indent}if (${null!==(OE=null===(pE=ME.condition)||void 0===pE?void 0:pE.trim())&&void 0!==OE?OE:`${OF(pF(HE))} === ${QE}`}) ${NE}`, `${ME.indent}else ${iE.line}`],
+                         bk = `${Sk.line.slice(0,Sk.start)}${Sk.isList?`[${Kk}]`:Kk}${Sk.line.slice(Sk.end)}`,
+                         tk = null === Tk ? nk.map((kk => kk === ek.line ? `${ek.indent}${bk}` : kk)) : [`${ek.indent}if (${null!==(hk=null===(ck=ek.condition)||void 0===ck?void 0:ck.trim())&&void 0!==hk?hk:`${VK(zK(Pk))} === ${Tk}`}) ${bk}`, `${ek.indent}else ${Sk.line}`],
```

#### 2262. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24988` → after: `L24698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24698) · [Before (L24988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L24988)

```diff
-                         GE = KE ? `Change your ${JE.noun} message (${SE}) to "${ME.words}"${wE}` : `Change your ${JE.noun} message (${SE}) so ${null===QE?"":`at ${JE.numberWord} ${QE} `}it also says "${ME.words}"${wE}`,
+                         Nk = Ek ? `Change your ${pk.noun} message (${vk}) to "${ek.words}"${Bk}` : `Change your ${pk.noun} message (${vk}) so ${null===Tk?"":`at ${pk.numberWord} ${Tk} `}it also says "${ek.words}"${Bk}`,
```

#### 2263. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25007` → after: `L24717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24717) · [Before (L25007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25007)

```diff
-                       const uE = null !== (XE = null === mE || void 0 === mE ? void 0 : mE.messages) && void 0 !== XE ? XE : [];
+                       const Qk = null !== (Gk = null === mk || void 0 === mk ? void 0 : mk.messages) && void 0 !== Gk ? Gk : [];
```

#### 2264. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25032` → after: `L24742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24742) · [Before (L25032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25032)

```diff
-                         return jF(null !== OE && void 0 !== OE ? OE : pE, void 0 === lE ? DE ? "players coming back" : "keeping players" : DE ? "how many players come back" : "how many players stay")
+                         return nb(null !== hk && void 0 !== hk ? hk : ck, void 0 === xk ? Jk ? "players coming back" : "keeping players" : Jk ? "how many players come back" : "how many players stay")
```

#### 2265. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25046-L25047` → after: `L24756-L24757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24756-L24757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24756-L24757) · [Before (L25046-L25047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25046-L25047)

```diff
-                           const OE = null !== (XE = EE.match(iF)) && void 0 !== XE ? XE : [],
-                             pE = null !== (uE = mE.match(iF)) && void 0 !== uE ? uE : [],
+                           const hk = null !== (Gk = kk.match(gb)) && void 0 !== Gk ? Gk : [],
+                             ck = null !== (Qk = mk.match(gb)) && void 0 !== Qk ? Qk : [],
```

#### 2266. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25060` → after: `L24770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24770) · [Before (L25060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25060)

```diff
-                           return "" === DE ? UE : [...UE, DE]
+                           return "" === Jk ? Hk : [...Hk, Jk]
```

#### 2267. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25081` → after: `L24791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24791) · [Before (L25081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25081)

```diff
-                           uE = (0, iq.c)(EE.constants),
+                           Qk = (0, qd.b)(kk.constants),
```

#### 2268. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25085` → after: `L24795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24795) · [Before (L25085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25085)

```diff
-                           OE.set(CE.name, (null !== (pE = OE.get(CE.name)) && void 0 !== pE ? pE : 0) + 1)
+                           hk.set(Zk.name, (null !== (ck = hk.get(Zk.name)) && void 0 !== ck ? ck : 0) + 1)
```

#### 2269. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25090` → after: `L24800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24800) · [Before (L25090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25090)

```diff
-                           const EE = (0, iq.p)(CE.value),
+                           const kk = (0, qd.t)(Zk.value),
```

#### 2270. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25093-L25094` → after: `L24803-L24804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24803-L24804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24803-L24804) · [Before (L25093-L25094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25093-L25094)

```diff
-                             cE = null !== (lE = CE.usedIn) && void 0 !== lE ? lE : "",
-                             LE = void 0 === pE ? null : null !== (UE = lC(pE)) && void 0 !== UE ? UE : null;
+                             Mk = null !== (xk = Zk.usedIn) && void 0 !== xk ? xk : "",
+                             nk = void 0 === ck ? null : null !== (Hk = sd(ck)) && void 0 !== Hk ? Hk : null;
```

#### 2271. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25101` → after: `L24811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24811) · [Before (L25101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25101)

```diff
-                             value: null !== (DE = null === pE || void 0 === pE ? void 0 : pE.value) && void 0 !== DE ? DE : EE,
+                             value: null !== (Jk = null === ck || void 0 === ck ? void 0 : ck.value) && void 0 !== Jk ? Jk : kk,
```

#### 2272. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25103` → after: `L24813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24813) · [Before (L25103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25103)

```diff
-                             codeKind: null === eE ? LE : null,
+                             codeKind: null === Xk ? nk : null,
```

#### 2273. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25105` → after: `L24815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24815) · [Before (L25105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25105)

```diff
-                             hazard: null !== (qE = null === eE || void 0 === eE ? void 0 : eE.hazard) && void 0 !== qE ? qE : null,
+                             hazard: null !== (dk = null === Xk || void 0 === Xk ? void 0 : Xk.hazard) && void 0 !== dk ? dk : null,
```

#### 2274. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25109` → after: `L24819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24819) · [Before (L25109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25109)

```diff
-                           const PE = (0, iq.u)(CE.name, uE);
+                           const gk = (0, qd.y)(Zk.name, Qk);
```

#### 2275. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25113` → after: `L24823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24823) · [Before (L25113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25113)

```diff
-                       }(pE), eE), oE = WC(Sj(pE), eE), JE = null !== (XE = null === lE || void 0 === lE ? void 0 : lE.places) && void 0 !== XE ? XE : SF, TE = null !== (uE = null === DE || void 0 === DE ? void 0 : DE.grounds) && void 0 !== uE ? uE : null, yE = (() => {
+                       }(ck), Xk), lk = vZ(pL(ck), Xk), pk = null !== (Gk = null === xk || void 0 === xk ? void 0 : xk.places) && void 0 !== Gk ? Gk : Ub, qk = null !== (Qk = null === Jk || void 0 === Jk ? void 0 : Jk.grounds) && void 0 !== Qk ? Qk : null, Ck = (() => {
```

#### 2276. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25134` → after: `L24844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24844) · [Before (L25134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25134)

```diff
-                                 const mE = (null !== (OE = uE.get(EE.name)) && void 0 !== OE ? OE : []).filter((EE => JSON.stringify(EE.selection) !== JSON.stringify(AE.selection)));
+                                 const mk = (null !== (hk = Qk.get(kk.name)) && void 0 !== hk ? hk : []).filter((kk => JSON.stringify(kk.selection) !== JSON.stringify(Uk.selection)));
```

#### 2277. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25146` → after: `L24856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24856) · [Before (L25146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25146)

```diff
-                             const [lE, [UE]] = pE[0], DE = new RegExp(`${(0,rp.j)(lE)}(?![\\w$])`);
+                             const [xk, [Hk]] = ck[0], Jk = new RegExp(`${(0,Bc.h)(xk)}(?![\\w$])`);
```

#### 2278. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25160` → after: `L24870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24870) · [Before (L25160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25160)

```diff
-                               if (qE || !CE || /^\s*[#|]/.test(PE) || cA.test(PE) || 0 === (0, Zp.e)(PE.replace(/\[\[[^\]\n]+\]\]/g, " "), DE, Zp.p).length) continue;
+                               if (dk || !Zk || /^\s*[#|]/.test(gk) || GU.test(gk) || 0 === (0, Nc.g)(gk.replace(/\[\[[^\]\n]+\]\]/g, " "), Jk, Nc.o).length) continue;
```

#### 2279. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25165` → after: `L24875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24875) · [Before (L25165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25165)

```diff
-                               const mE = null !== (cE = null === (LE = IA.exec(PE)) || void 0 === LE ? void 0 : LE[0].length) && void 0 !== cE ? cE : 0,
+                               const mk = null !== (Mk = null === (nk = mU.exec(gk)) || void 0 === nk ? void 0 : nk[0].length) && void 0 !== Mk ? Mk : 0,
```

#### 2280. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25173` → after: `L24883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24883) · [Before (L25173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25173)

```diff
-                                 pE = OE + (null !== (ME = null === (eE = Vh.exec(PE.slice(OE))) || void 0 === eE ? void 0 : eE[0].length) && void 0 !== ME ? ME : 0),
+                                 ck = hk + (null !== (ek = null === (Xk = EP.exec(gk.slice(hk))) || void 0 === Xk ? void 0 : Xk[0].length) && void 0 !== ek ? ek : 0),
```

#### 2281. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25175-L25176` → after: `L24885-L24886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24885-L24886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24885-L24886) · [Before (L25175-L25176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25175-L25176)

```diff
-                                 oE = `${Yh(UE)} [[Heatmap]].`;
-                               return IE[AE] = `${PE.slice(0,pE)}${lE} ${oE}${PE.slice(pE)}`, {
+                                 lk = `${YP(Hk)} [[Heatmap]].`;
+                               return jk[Uk] = `${gk.slice(0,ck)}${xk} ${lk}${gk.slice(ck)}`, {
```

#### 2282. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25192` → after: `L24902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24902) · [Before (L25192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25192)

```diff
-                           }(DE.markdown, [...null !== cE && void 0 !== cE ? cE : [], ...null !== LE && void 0 !== LE ? LE : []], pE);
+                           }(Jk.markdown, [...null !== Mk && void 0 !== Mk ? Mk : [], ...null !== nk && void 0 !== nk ? nk : []], ck);
```

#### 2283. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25200-L25202` → after: `L24910-L24912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24910-L24912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24910-L24912) · [Before (L25200-L25202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25200-L25202)

```diff
-                         const EE = [...(null !== IE && void 0 !== IE ? IE : []).flatMap((EE => [EE.reason, EE.typical])), ...yE.repairs.map((EE => EE.to))];
-                         return se(qE, null === CE ? EE : [CE.change, ...EE])
-                       })(), HE = new Set((null !== IE && void 0 !== IE ? IE : []).flatMap((EE => "good" === EE.verdict ? [EE.key] : []))), hE = CM(UE), jE = function(EE, mE) {
+                         const kk = [...(null !== jk && void 0 !== jk ? jk : []).flatMap((kk => [kk.reason, kk.typical])), ...Ck.repairs.map((kk => kk.to))];
+                         return qX(dk, null === Zk ? kk : [Zk.change, ...kk])
+                       })(), Pk = new Set((null !== jk && void 0 !== jk ? jk : []).flatMap((kk => "good" === kk.verdict ? [kk.key] : []))), Lk = ke(Hk), ik = function(kk, mk) {
```

#### 2284. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25210-L25211` → after: `L24920-L24921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24920-L24921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24920-L24921) · [Before (L25210-L25211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25210-L25211)

```diff
-                             return `${mE} ${XE}`
-                           })), ...(null !== (XE = mE.calls) && void 0 !== XE ? XE : []).flatMap((EE => {
+                             return `${mk} ${Gk}`
+                           })), ...(null !== (Gk = mk.calls) && void 0 !== Gk ? Gk : []).flatMap((kk => {
```

#### 2285. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25216` → after: `L24926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24926) · [Before (L25216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25216)

```diff
-                           })), ...(null !== (uE = mE.messages) && void 0 !== uE ? uE : []).map((EE => {
+                           })), ...(null !== (Qk = mk.messages) && void 0 !== Qk ? Qk : []).map((kk => {
```

#### 2286. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25227-L25228` → after: `L24937-L24938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24937-L24938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24937-L24938) · [Before (L25227-L25228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25227-L25228)

```diff
-                             return [mE, ...XE, null !== uE && void 0 !== uE ? uE : ""]
-                           })), ...(null !== (OE = mE.functions) && void 0 !== OE ? OE : []).map((EE => {
+                             return [mk, ...Gk, null !== Qk && void 0 !== Qk ? Qk : ""]
+                           })), ...(null !== (hk = mk.functions) && void 0 !== hk ? hk : []).map((kk => {
```

#### 2287. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25236` → after: `L24946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24946) · [Before (L25236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25236)

```diff
-                           text: `${EE.gameText}\n${pE.toLowerCase()}${lE===pE?"":`\n${lE.toLowerCase()}`}`.replace(/([a-z\d])[\u2019'](?=[a-z])/g, "$1"),
+                           text: `${kk.gameText}\n${ck.toLowerCase()}${xk===ck?"":`\n${xk.toLowerCase()}`}`.replace(/([a-z\d])[\u2019'](?=[a-z])/g, "$1"),
```

#### 2288. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25239` → after: `L24949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24949) · [Before (L25239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25239)

```diff
-                       }(TE, pE), zE = yE.markdown, QE = null === DE ? zE : mf(zE, DE, HE, "young" === UE, bE).markdown, SE = hE ? Ah(QE, (iE = lE, null === iE ? [] : [...iE.flowSteps, ...iE.progressSteps].flatMap((EE => {
+                       }(qk, ck), Ik = Ck.markdown, Tk = null === Jk ? Ik : ND(Ik, Jk, Pk, "young" === Hk, Rk).markdown, vk = Lk ? HP(Tk, (Sk = xk, null === Sk ? [] : [...Sk.flowSteps, ...Sk.progressSteps].flatMap((kk => {
```

#### 2289. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25258` → after: `L24968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24968) · [Before (L25258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25258)

```diff
-                             markdown: 0 === OE.length ? EE : pE,
+                             markdown: 0 === hk.length ? kk : ck,
```

#### 2290. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25287` → after: `L24997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L24997) · [Before (L25287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25287)

```diff
-                             return `${EE.slice(0,OE.end)}${lE}${EE.slice(pE)}`
+                             return `${kk.slice(0,hk.end)}${xk}${kk.slice(ck)}`
```

#### 2291. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25325` → after: `L25035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R25035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L25035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L25035) · [Before (L25325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25325)

```diff
-                             markdown: 0 === mE.length ? EE : XE,
+                             markdown: 0 === mk.length ? kk : Gk,
```

#### 2292. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25342` → after: `L25052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R25052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L25052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L25052) · [Before (L25342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25342)

```diff
-                               const mE = `the ${EE}`;
+                               const mk = `the ${kk}`;
```

#### 2293. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25353` → after: `L25063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R25063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L25063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L25063) · [Before (L25353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25353)

```diff
-                             of XE) OE = (0, Zp.A)(OE, new RegExp(`(${(0,rp.j)(pE)})(?![\\w-])`, "gi"), (0, Zp.l)("\\w-"), (EE => {
+                             of Gk) hk = (0, Nc.s)(hk, new RegExp(`(${(0,Bc.h)(ck)})(?![\\w-])`, "gi"), (0, Nc.m)("\\w-"), (kk => {
```

#### 2294. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25355` → after: `L25065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R25065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L25065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L25065) · [Before (L25355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25355)

```diff
-                             return /^T/.test(mE) ? `T${lE.slice(1)}` : lE
+                             return /^T/.test(mk) ? `T${xk.slice(1)}` : xk
```

#### 2295. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25362` → after: `L25072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R25072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L25072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L25072) · [Before (L25362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25362)

```diff
-                         gE = [...null !== cE && void 0 !== cE ? cE : [], ...null !== LE && void 0 !== LE ? LE : []].flatMap((EE => "deaths" === EE.kind ? [EE.square] : [])),
+                         Yk = [...null !== Mk && void 0 !== Mk ? Mk : [], ...null !== nk && void 0 !== nk ? nk : []].flatMap((kk => "deaths" === kk.kind ? [kk.square] : [])),
```

#### 2296. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25365` → after: `L25075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R25075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L25075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L25075) · [Before (L25365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25365)

```diff
-                           if (null === mE || void 0 === mE || EE.length > rp.s) return {
+                           if (null === mk || void 0 === mk || kk.length > Bc.r) return {
```

#### 2297. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25367` → after: `L25077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R25077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L25077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L25077) · [Before (L25367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25367)

```diff
-                             II: []
+                             Sj: []
```

#### 2298. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25393` → after: `L25103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R25103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L25103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L25103) · [Before (L25393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25393)

```diff
-                             II: []
+                             Sj: []
```

#### 2299. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25396` → after: `L25106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R25106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L25106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L25106) · [Before (L25396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25396)

```diff
-                             II: uE
+                             Sj: Qk
```

#### 2300. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25409` → after: `L25119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R25119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L25119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L25119) · [Before (L25409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25409)

```diff
-                           if (null === mE || void 0 === mE || EE.length > rp.s) return {
+                           if (null === mk || void 0 === mk || kk.length > Bc.r) return {
```

#### 2301. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25420` → after: `L25130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R25130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L25130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L25130) · [Before (L25420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25420)

```diff
-                             UE = `${null!==XE&&void 0!==XE?XE:""}\n${lE}\n${lE.replace(/([a-z])([A-Z])/g,"$1 $2")}`,
+                             Hk = `${null!==Gk&&void 0!==Gk?Gk:""}\n${xk}\n${xk.replace(/([a-z])([A-Z])/g,"$1 $2")}`,
```

#### 2302. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25429` → after: `L25139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R25139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L25139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L25139) · [Before (L25429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25429)

```diff
-                         }(xE, pE, null !== (OE = null === jE || void 0 === jE ? void 0 : jE.text) && void 0 !== OE ? OE : null, NE).markdown,
+                         }(Kk, ck, null !== (hk = null === ik || void 0 === ik ? void 0 : ik.text) && void 0 !== hk ? hk : null, bk).markdown,
```

#### 2303. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25433` → after: `L25143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R25143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L25143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L25143) · [Before (L25433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25433)

```diff
-                               if (null === mE || void 0 === mE || EE.length > rp.s || 0 === (null !== (XE = mE.messages) && void 0 !== XE ? XE : []).length) return {
+                               if (null === mk || void 0 === mk || kk.length > Bc.r || 0 === (null !== (Gk = mk.messages) && void 0 !== Gk ? Gk : []).length) return {
```

#### 2304. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25483` → after: `L25193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R25193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L25193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L25193) · [Before (L25483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25483)

```diff
-                                 if (null !== EE && DD(EE.text)) OE = null !== (DE = XE.get("fixFirst")) && void 0 !== DE ? DE : [], XE.set("fixFirst", OE), OE.push(IE);
+                                 if (null !== kk && GJ(kk.text)) hk = null !== (Jk = Gk.get("fixFirst")) && void 0 !== Jk ? Jk : [], Gk.set("fixFirst", hk), hk.push(jk);
```

#### 2305. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25486` → after: `L25196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R25196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L25196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L25196) · [Before (L25486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25486)

```diff
-                                   pE ??= EE.style, AD(EE.text) === qD(LE, !0).toLowerCase() && uE.add(LE), OE = null !== (qE = XE.get(LE)) && void 0 !== qE ? qE : [], XE.set(LE, OE), OE.length > 0 && OE.push(JD)
+                                   ck ??= kk.style, ZJ(kk.text) === QJ(nk, !0).toLowerCase() && Qk.add(nk), hk = null !== (dk = Gk.get(nk)) && void 0 !== dk ? dk : [], Gk.set(nk, hk), hk.length > 0 && hk.push(nJ)
```

#### 2306. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25505` → after: `L25215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R25215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L25215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L25215) · [Before (L25505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25505)

```diff
-                             OE = null === uE || null === pE ? uE : {
+                             hk = null === Qk || null === ck ? Qk : {
```

#### 2307. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25568` → after: `L25278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R25278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L25278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/116.js#L25278) · [Before (L25568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/116.js#L25568)

```diff
-                               return null === EE || 0 === XE.length ? EE : {
+                               return null === kk || 0 === Gk.length ? kk : {
```
