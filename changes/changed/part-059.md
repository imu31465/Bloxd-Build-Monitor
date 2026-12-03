# Changed — Bundle Modifications Report (Part 059 / 173)

- **Updated at**: `2026-12-04T02:09 JST`
- **Part**: `59 / 173` (**406** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 058](part-058.md) · [Part 060 →](part-060.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/261.js` (gn1nl.b9ab5dee → 0vgmun.d6cc5321 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/261.js` (442 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa)

#### 269. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L4803-L4804` → after: `L4803-L4804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR4803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L4803-L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L4803-L4804) · [Before (L4803-L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L4803-L4804)

```diff
-               const FU = (0, nU.ic)(UU.compositionTimeOffsetTable);
-               (0, nU.P)(FU), FU.sampleCompositionTimeOffset === aU ? FU.sampleCount++ : UU.compositionTimeOffsetTable.push({
+               const sI = (0, gI.pc)(II.compositionTimeOffsetTable);
+               (0, gI.M)(sI), sI.sampleCompositionTimeOffset === QI ? sI.sampleCount++ : II.compositionTimeOffsetTable.push({
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L4818-L4819` → after: `L4818-L4819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR4818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L4818-L4819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L4818-L4819) · [Before (L4818-L4819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L4818-L4819)

```diff
-         if (UU.timestampProcessingQueue.length = 0, (0, nU.P)(UU.lastSample), (0, nU.P)(null !== UU.lastTimescaleUnits), void 0 !== uU && 0 === UU.lastSample.timescaleUnitsToNextSample) {
-           (0, nU.P)("key" === uU.type);
+         if (II.timestampProcessingQueue.length = 0, (0, gI.M)(II.lastSample), (0, gI.M)(null !== II.lastTimescaleUnits), void 0 !== RI && 0 === II.lastSample.timescaleUnitsToNextSample) {
+           (0, gI.M)("key" === RI.type);
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L4831` → after: `L4831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR4831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L4831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L4831) · [Before (L4831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L4831)

```diff
-           if ((0, nU.P)(void 0 !== uU), UU.samples.length > uU) throw new Error(`Track #${UU.track.id} has already reached the maximum packet count (${uU}). Either add less packets or increase the maximum packet count.`)
+           if ((0, gI.M)(void 0 !== RI), II.samples.length > RI) throw new Error(`Track #${II.track.id} has already reached the maximum packet count (${RI}). Either add less packets or increase the maximum packet count.`)
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L4852` → after: `L4852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR4852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L4852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L4852) · [Before (L4852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L4852)

```diff
-         }), (0, nU.P)(UU.currentChunk), UU.currentChunk.samples.push(uU), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, uU.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, uU.timestamp + uU.duration), this.minWr … [truncated]
+         }), (0, gI.M)(II.currentChunk), II.currentChunk.samples.push(RI), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, RI.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, RI.timestamp + RI.duration), this.minWr … [truncated]
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L4855` → after: `L4855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR4855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L4855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L4855) · [Before (L4855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L4855)

```diff
-         if ((0, nU.P)(!this.isFragmented), (0, nU.P)(this.writer), !UU.currentChunk) return;
+         if ((0, gI.M)(!this.isFragmented), (0, gI.M)(this.writer), !II.currentChunk) return;
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L4858` → after: `L4858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR4858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L4858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L4858) · [Before (L4858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L4858)

```diff
-         if ("audio" === UU.type && UU.info.requiresPcmTransformation && (uU = UU.currentChunk.samples.reduce(((uU, FU) => uU + WF(FU.duration, UU.timescale)), 0)), 0 !== UU.compactlyCodedChunkTable.length && (0, nU.ic)(UU.compactlyCodedChunkTable).samplesPerChunk === uU || UU.com … [truncated]
+         if ("audio" === II.type && II.info.requiresPcmTransformation && (RI = II.currentChunk.samples.reduce(((RI, sI) => RI + cs(sI.duration, II.timescale)), 0)), 0 !== II.compactlyCodedChunkTable.length && (0, gI.pc)(II.compactlyCodedChunkTable).samplesPerChunk === RI || II.com … [truncated]
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L4863` → after: `L4863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR4863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L4863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L4863) · [Before (L4863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L4863)

```diff
-           for (const uU of UU.currentChunk.samples)(0, nU.P)(uU.data), this.writer.write(uU.data), uU.data = null;
+           for (const RI of II.currentChunk.samples)(0, gI.M)(RI.data), this.writer.write(RI.data), RI.data = null;
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L4869` → after: `L4869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR4869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L4869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L4869) · [Before (L4869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L4869)

```diff
-         if ((0, nU.P)(this.isFragmented), UU || this.allTracksAreKnown()) UU: for (;;) {
+         if ((0, gI.M)(this.isFragmented), II || this.allTracksAreKnown()) II: for (;;) {
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L4883` → after: `L4883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR4883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L4883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L4883) · [Before (L4883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L4883)

```diff
-         if ((0, nU.P)(this.isFragmented), !this.wroteFragmentedHeader) {
+         if ((0, gI.M)(this.isFragmented), !this.wroteFragmentedHeader) {
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L4886` → after: `L4886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR4886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L4886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L4886) · [Before (L4886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L4886)

```diff
-           (0, nU.P)(UU), this.formatOptions.onMoov && UU.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
+           (0, gI.M)(II), this.formatOptions.onMoov && II.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L4896` → after: `L4896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR4896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L4896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L4896) · [Before (L4896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L4896)

```diff
-             (0, nU.P)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new CU(this.writer);
+             (0, gI.M)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new kI(this.writer);
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L4901` → after: `L4901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR4901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L4901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L4901) · [Before (L4901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L4901)

```diff
-         }(0, nU.P)(this.writer), (0, nU.P)(this.boxWriter);
+         }(0, gI.M)(this.writer), (0, gI.M)(this.boxWriter);
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L4912` → after: `L4912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR4912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L4912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L4912) · [Before (L4912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L4912)

```diff
-           (0, nU.P)(UU.currentChunk), (0, nU.P)(null !== UU.startTimestampOffset), UU.currentChunk.offset = pU, UU.currentChunk.moofOffset = aU, UU.currentChunk.trafIndex = KU, UU.currentChunk.startTimestamp -= UU.startTimestampOffset;
+           (0, gI.M)(II.currentChunk), (0, gI.M)(null !== II.startTimestampOffset), II.currentChunk.offset = eI, II.currentChunk.moofOffset = QI, II.currentChunk.trafIndex = zI, II.currentChunk.startTimestamp -= II.startTimestampOffset;
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L4928` → after: `L4928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR4928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L4928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L4928) · [Before (L4928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L4928)

```diff
-         }(0, nU.P)(this.writer.getPos() === gU), this.formatOptions.onMdat && this.writer.startTrackingWrites();
+         }(0, gI.M)(this.writer.getPos() === TI), this.formatOptions.onMdat && this.writer.startTrackingWrites();
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L4947` → after: `L4947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR4947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L4947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L4947) · [Before (L4947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L4947)

```diff
-         (0, nU.P)(this.writer), (0, nU.P)(this.boxWriter), this.ensureOneEnabledTrack();
+         (0, gI.M)(this.writer), (0, gI.M)(this.boxWriter), this.ensureOneEnabledTrack();
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L4950` → after: `L4950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR4950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L4950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L4950) · [Before (L4950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L4950)

```diff
-         (0, nU.P)(null !== this.ftypSize), this.writer.seek(this.ftypSize + uU), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = XU(!0), this.boxWriter.writeBox(this.mdat);
+         (0, gI.M)(null !== this.ftypSize), this.writer.seek(this.ftypSize + RI), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = tI(!0), this.boxWriter.writeBox(this.mdat);
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L4957` → after: `L4957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR4957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L4957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L4957) · [Before (L4957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L4957)

```diff
-         (0, nU.P)("reserve" === this.fastStart);
+         (0, gI.M)("reserve" === this.fastStart);
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L4961` → after: `L4961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR4961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L4961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L4961) · [Before (L4961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L4961)

```diff
-           (0, nU.P)(void 0 !== FU), UU += 8 * Math.ceil(2 / 3 * FU), UU += 4 * FU, UU += 8 * Math.ceil(2 / 3 * FU), UU += 12 * Math.ceil(2 / 3 * FU), UU += 4 * FU, UU += 8 * FU
+           (0, gI.M)(void 0 !== sI), II += 8 * Math.ceil(2 / 3 * sI), II += 4 * sI, II += 8 * Math.ceil(2 / 3 * sI), II += 12 * Math.ceil(2 / 3 * sI), II += 4 * sI, II += 8 * sI
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L4984` → after: `L4984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR4984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L4984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L4984) · [Before (L4984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L4984)

```diff
-         (0, nU.P)(this.isFragmented);
+         (0, gI.M)(this.isFragmented);
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5021` → after: `L5021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5021) · [Before (L5021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5021)

```diff
-         if ((0, nU.P)(this.writer), (0, nU.P)(this.boxWriter), "in-memory" === this.fastStart) {
+         if ((0, gI.M)(this.writer), (0, gI.M)(this.boxWriter), "in-memory" === this.fastStart) {
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5034` → after: `L5034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5034) · [Before (L5034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5034)

```diff
-                 of aU.samples)(0, nU.P)(uU), tU += uU.byteLength, UU += uU.byteLength
+                 of QI.samples)(0, gI.M)(RI), WI += RI.byteLength, II += RI.byteLength
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5050` → after: `L5050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5050) · [Before (L5050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5050)

```diff
-             for (const UU of FU.samples)(0, nU.P)(UU.data), this.writer.write(UU.data), UU.data = null;
+             for (const II of sI.samples)(0, gI.M)(II.data), this.writer.write(II.data), II.data = null;
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5070` → after: `L5070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5070) · [Before (L5070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5070)

```diff
-           (0, nU.P)(this.mdat);
+           (0, gI.M)(this.mdat);
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5072` → after: `L5072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5072) · [Before (L5072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5072)

```diff
-           (0, nU.P)(void 0 !== UU);
+           (0, gI.M)(void 0 !== II);
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5083` → after: `L5083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5083) · [Before (L5083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5083)

```diff
-             (0, nU.P)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(FU);
+             (0, gI.M)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(sI);
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5240` → after: `L5240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5240) · [Before (L5240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5240)

```diff
-           const uU = nU.ld.encode(UU.data.value);
+           const RI = gI.od.encode(II.data.value);
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5242` → after: `L5242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5242) · [Before (L5242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5242)

```diff
-         } else(0, nU.N)(UU.data)
+         } else(0, gI.I)(II.data)
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5278` → after: `L5278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5278) · [Before (L5278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5278)

```diff
-         super(UU), this.trackDatas = [], this.allTracksKnown = (0, nU.Cc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this … [truncated]
+         super(II), this.trackDatas = [], this.allTracksKnown = (0, gI.Hc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this … [truncated]
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5417` → after: `L5417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5417) · [Before (L5417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5417)

```diff
-           (0, nU.P)(FU), "audio" === uU.type && "dts" === uU.track.source._codec && ("dtse" === uU.info.decoderConfig.codec ? FU = "A_DTS/EXPRESS" : "dtsl" === uU.info.decoderConfig.codec && (FU = "A_DTS/LOSSLESS"));
+           (0, gI.M)(sI), "audio" === RI.type && "dts" === RI.track.source._codec && ("dtse" === RI.info.decoderConfig.codec ? sI = "A_DTS/EXPRESS" : "dtsl" === RI.info.decoderConfig.codec && (sI = "A_DTS/LOSSLESS"));
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5424-L5425` → after: `L5424-L5425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5424-L5425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5424-L5425) · [Before (L5424-L5425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5424-L5425)

```diff
-                 FU = (0, LU.gb)(uU);
-               tU = Math.round(FU.preSkip / aU.m * 1e9)
+                 sI = (0, qI.hb)(RI);
+               WI = Math.round(sI.preSkip / QI.q * 1e9)
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5462` → after: `L5462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5462) · [Before (L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5462)

```diff
-               data: uU.track.metadata.languageCode ?? nU.F
+               data: RI.track.metadata.languageCode ?? gI.B
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5490-L5491` → after: `L5490-L5491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5490-L5491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5490-L5491) · [Before (L5490-L5491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5490-L5491)

```diff
-           const UU = (0, nU.tc)((0, nU.Nc)(-aU), FU);
-           gU = Math.sign(UU[0]), pU = Math.sign(UU[4]), -1 === pU && (pU = 1, gU = -gU, aU = (0, nU.wc)(aU + 180))
+           const II = (0, gI.wc)((0, gI.Oc)(-QI), sI);
+           TI = Math.sign(II[0]), eI = Math.sign(II[4]), -1 === eI && (eI = 1, TI = -TI, QI = (0, gI.Ac)(QI + 180))
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5493-L5495` → after: `L5493-L5495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5493-L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5493-L5495) · [Before (L5493-L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5493-L5495)

```diff
-         const NU = aU ? (0, nU.wc)(-1 === gU ? aU : -aU) : 0,
-           dU = Math.round(Math.acos(gU) * nU.s),
-           AU = Math.round(Math.acos(pU) * nU.s),
+         const MI = QI ? (0, gI.Ac)(-1 === TI ? QI : -QI) : 0,
+           OI = Math.round(Math.acos(TI) * gI.v),
+           lI = Math.round(Math.acos(eI) * gI.v),
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5518` → after: `L5518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5518) · [Before (L5518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5518)

```diff
-             } : null, (0, nU.kb)(WU) ? null : {
+             } : null, (0, gI.hb)(cI) ? null : {
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5522` → after: `L5522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5522) · [Before (L5522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5522)

```diff
-                 data: null != WU?.matrix ? nU.r[WU.matrix] : 2
+                 data: null != cI?.matrix ? gI.s[cI.matrix] : 2
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5525` → after: `L5525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5525) · [Before (L5525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5525)

```diff
-                 data: null != WU?.transfer ? nU.y[WU.transfer] : 2
+                 data: null != cI?.transfer ? gI.x[cI.transfer] : 2
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5528` → after: `L5528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5528) · [Before (L5528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5528)

```diff
-                 data: null != WU?.primaries ? nU.h[WU.primaries] : 2
+                 data: null != cI?.primaries ? gI.f[cI.primaries] : 2
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5553` → after: `L5553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5553) · [Before (L5553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5553)

```diff
-         const uU = aU.n.includes(UU.track.source._codec) ? (0, aU.S)(UU.track.source._codec) : null;
+         const RI = QI.t.includes(II.track.source._codec) ? (0, QI.V)(II.track.source._codec) : null;
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5594` → after: `L5594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5594) · [Before (L5594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5594)

```diff
-           of(0, nU.fc)(FU)) switch (aU) {
+           of(0, gI.lc)(sI)) switch (QI) {
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5626` → after: `L5626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5626) · [Before (L5626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5626)

```diff
-             uU("PART_NUMBER", void 0 !== FU.tracksTotal ? `${gU}/${FU.tracksTotal}` : gU.toString()), tU.add("PART_NUMBER");
+             RI("PART_NUMBER", void 0 !== sI.tracksTotal ? `${TI}/${sI.tracksTotal}` : TI.toString()), WI.add("PART_NUMBER");
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5629` → after: `L5629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5629) · [Before (L5629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5629)

```diff
-             uU("DISC", void 0 !== FU.discsTotal ? `${gU}/${FU.discsTotal}` : gU.toString()), tU.add("DISC");
+             RI("DISC", void 0 !== sI.discsTotal ? `${TI}/${sI.discsTotal}` : TI.toString()), WI.add("DISC");
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5637` → after: `L5637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5637) · [Before (L5637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5637)

```diff
-             (0, nU.N)(aU)
+             (0, gI.I)(QI)
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5669` → after: `L5669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5669) · [Before (L5669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5669)

```diff
-             tU = ("coverFront" === aU.kind ? "cover" : "coverBack" === aU.kind ? "back" : "image") + ((0, nU.Ab)(aU.mimeType) ?? "")
+             WI = ("coverFront" === QI.kind ? "cover" : "coverBack" === QI.kind ? "back" : "image") + ((0, gI.Cb)(QI.mimeType) ?? "")
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5745` → after: `L5745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5745) · [Before (L5745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5745)

```diff
-         return (0, nU.P)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
+         return (0, gI.M)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5763` → after: `L5763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5763) · [Before (L5763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5763)

```diff
-           UU.codecStrings.length > 0 && (uU += `; codecs="${[...new Set(UU.codecStrings.filter(Boolean))].join(", ")}"`);
+           II.codecStrings.length > 0 && (RI += `; codecs="${[...new Set(II.codecStrings.filter(Boolean))].join(", ")}"`);
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5775` → after: `L5775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5775) · [Before (L5775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5775)

```diff
-         (0, aU._)(FU, UU.source._codec), (0, nU.P)(FU), (0, nU.P)(FU.decoderConfig), (0, nU.P)(void 0 !== FU.decoderConfig.codedWidth), (0, nU.P)(void 0 !== FU.decoderConfig.codedHeight);
+         (0, QI.cb)(sI, II.source._codec), (0, gI.M)(sI), (0, gI.M)(sI.decoderConfig), (0, gI.M)(void 0 !== sI.decoderConfig.codedWidth), (0, gI.M)(void 0 !== sI.decoderConfig.codedHeight);
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5778` → after: `L5778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5778) · [Before (L5778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5778)

```diff
-           NU = void 0 === gU || void 0 === pU ? null : (0, nU.gd)({
+           MI = void 0 === TI || void 0 === eI ? null : (0, gI.hd)({
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5797` → after: `L5797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5797) · [Before (L5797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5797)

```diff
-         return "vp9" === UU.source._codec ? dU.codecPrivate = new Uint8Array((0, aU.I)(dU.info.decoderConfig.codec)) : "av1" === UU.source._codec ? dU.codecPrivate = new Uint8Array((0, aU.F)(dU.info.decoderConfig.codec)) : "prores" === UU.source._codec && (dU.codecPrivate = nU.ld … [truncated]
+         return "vp9" === II.source._codec ? OI.codecPrivate = new Uint8Array((0, QI.K)(OI.info.decoderConfig.codec)) : "av1" === II.source._codec ? OI.codecPrivate = new Uint8Array((0, QI.I)(OI.info.decoderConfig.codec)) : "prores" === II.source._codec && (OI.codecPrivate = gI.od … [truncated]
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5802` → after: `L5802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5802) · [Before (L5802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5802)

```diff
-         (0, aU.T)(FU, UU.source._codec), (0, nU.P)(FU), (0, nU.P)(FU.decoderConfig);
+         (0, QI.Z)(sI, II.source._codec), (0, gI.M)(sI), (0, gI.M)(sI.decoderConfig);
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5811-L5812` → after: `L5811-L5812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5811-L5812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5811-L5812) · [Before (L5811-L5812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5811-L5812)

```diff
-           const FU = tU.e[UU.samplingFrequencyIndex],
-             aU = tU.d[UU.channelConfiguration];
+           const sI = WI.c[II.samplingFrequencyIndex],
+             QI = WI.b[II.channelConfiguration];
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5814` → after: `L5814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5814) · [Before (L5814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5814)

```diff
-           pU.description = (0, tU.h)({
+           eI.description = (0, WI.d)({
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5839` → after: `L5839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5839) · [Before (L5839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5839)

```diff
-         (0, aU.W)(uU), (0, nU.P)(uU), (0, nU.P)(uU.config);
+         (0, QI.ab)(RI), (0, gI.M)(RI), (0, gI.M)(RI.config);
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5848` → after: `L5848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5848) · [Before (L5848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5848)

```diff
-           codecPrivate: nU.ld.encode(uU.config.description),
+           codecPrivate: gI.od.encode(RI.config.description),
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5867` → after: `L5867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5867) · [Before (L5867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5867)

```diff
-           void 0 !== UU.metadata.frameRate && (pU = (0, nU.Oc)(pU, UU.metadata.frameRate), NU = (0, nU.Oc)(NU, UU.metadata.frameRate));
+           void 0 !== II.metadata.frameRate && (eI = (0, gI.Pc)(eI, II.metadata.frameRate), MI = (0, gI.Pc)(MI, II.metadata.frameRate));
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5901-L5903` → after: `L5901-L5903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5901-L5903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5901-L5903) · [Before (L5901-L5903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5901-L5903)

```diff
-           bU.e.lastIndex = 0, aU = aU.replace(bU.e, (UU => {
-             const uU = (0, bU.i)(UU.slice(1, -1)) - gU;
-             return `<${(0,bU.c)(uU)}>`
+           wI.j.lastIndex = 0, QI = QI.replace(wI.j, (II => {
+             const RI = (0, wI.n)(II.slice(1, -1)) - TI;
+             return `<${(0,wI.f)(RI)}>`
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5905-L5907` → after: `L5905-L5907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5905-L5907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5905-L5907) · [Before (L5905-L5907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5905-L5907)

```diff
-           const pU = nU.ld.encode(aU),
-             NU = `${uU.settings??""}\n${uU.identifier??""}\n${uU.notes??""}`,
-             dU = this.createInternalChunk(pU, uU.timestamp, uU.duration, "key", NU.trim() ? nU.ld.encode(NU) : null);
+           const eI = gI.od.encode(QI),
+             MI = `${RI.settings??""}\n${RI.identifier??""}\n${RI.notes??""}`,
+             OI = this.createInternalChunk(eI, RI.timestamp, RI.duration, "key", MI.trim() ? gI.od.encode(MI) : null);
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5916` → after: `L5916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5916) · [Before (L5916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5916)

```diff
-           UU: for (;;) {
+           II: for (;;) {
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5949` → after: `L5949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5949) · [Before (L5949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5949)

```diff
-         (0, nU.yd)(uU.data, FU.pos, FU.pos + 3, gU)
+         (0, gI.Dd)(RI.data, sI.pos, sI.pos + 3, TI)
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5970` → after: `L5970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5970) · [Before (L5970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5970)

```diff
-           (0, nU.P)(null !== this.currentClusterStartMsTimestamp), (0, nU.P)(null !== this.currentClusterMaxMsTimestamp);
+           (0, gI.M)(null !== this.currentClusterStartMsTimestamp), (0, gI.M)(null !== this.currentClusterMaxMsTimestamp);
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L5979` → after: `L5979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR5979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L5979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L5979) · [Before (L5979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L5979)

```diff
-             pU.b._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${UU}.`), this.warnedAboutTooNegativeTimestamp = !0
+             eI.e._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${II}.`), this.warnedAboutTooNegativeTimestamp = !0
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6037` → after: `L6037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6037) · [Before (L6037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6037)

```diff
-         if ((0, nU.P)(this.currentCluster), !this.format._options.appendOnly) {
+         if ((0, gI.M)(this.currentCluster), !this.format._options.appendOnly) {
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6043` → after: `L6043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6043) · [Before (L6043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6043)

```diff
-           (0, nU.P)(null !== this.currentClusterStartMsTimestamp);
+           (0, gI.M)(null !== this.currentClusterStartMsTimestamp);
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6056` → after: `L6056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6056) · [Before (L6056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6056)

```diff
-         for (const [tU, aU] of FU)(0, nU.P)(this.cues), this.cues.data.push({
+         for (const [WI, QI] of sI)(0, gI.M)(this.cues), this.cues.data.push({
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6082` → after: `L6082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6082) · [Before (L6082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6082)

```diff
-         if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, nU.P)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
+         if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, gI.M)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6086` → after: `L6086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6086) · [Before (L6086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6086)

```diff
-           this.segmentDuration.data = new eF(uU), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, nU.P)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead … [truncated]
+           this.segmentDuration.data = new ws(RI), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, gI.M)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead … [truncated]
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6118` → after: `L6118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6118) · [Before (L6118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6118)

```diff
-     FU(43425);
+     sI(43261);
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6122` → after: `L6122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6122) · [Before (L6122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6122)

```diff
-     FU(43429), FU(43438), FU(43348);
+     sI(43268), sI(43274), sI(43194);
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6128` → after: `L6128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6128) · [Before (L6128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6128)

```diff
-         return this.getSupportedCodecs().filter((UU => aU.v.includes(UU)))
+         return this.getSupportedCodecs().filter((II => QI.w.includes(II)))
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6131` → after: `L6131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6131) · [Before (L6131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6131)

```diff
-         return this.getSupportedCodecs().filter((UU => aU.d.includes(UU)))
+         return this.getSupportedCodecs().filter((II => QI.e.includes(II)))
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6134` → after: `L6134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6134) · [Before (L6134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6134)

```diff
-         return this.getSupportedCodecs().filter((UU => aU.r.includes(UU)))
+         return this.getSupportedCodecs().filter((II => QI.u.includes(II)))
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6148` → after: `L6148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6148) · [Before (L6148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6148)

```diff
-         if (void 0 !== UU.minimumFragmentDuration && (!(0, nU.Tb)(UU.minimumFragmentDuration) || UU.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
+         if (void 0 !== II.minimumFragmentDuration && (!(0, gI.Sb)(II.minimumFragmentDuration) || II.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6207` → after: `L6207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6207) · [Before (L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6207)

```diff
-         return [...aU.v, ...aU.j, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...aU.r]
+         return [...QI.w, ...QI.m, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...QI.u]
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6227` → after: `L6227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6227) · [Before (L6227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6227)

```diff
-         return [...aU.v, ...aU.j, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...aU.r]
+         return [...QI.w, ...QI.m, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...QI.u]
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6244` → after: `L6244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6244) · [Before (L6244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6244)

```diff
-         return [...aU.v, ...aU.d]
+         return [...QI.w, ...QI.e]
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6255` → after: `L6255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6255) · [Before (L6255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6255)

```diff
-         if (void 0 !== UU.minimumClusterDuration && (!(0, nU.Tb)(UU.minimumClusterDuration) || UU.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
+         if (void 0 !== II.minimumClusterDuration && (!(0, gI.Sb)(II.minimumClusterDuration) || II.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6295` → after: `L6295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6295) · [Before (L6295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6295)

```diff
-         return [...aU.v, ...aU.j, ...aU.n.filter((UU => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(UU))), ...aU.r]
+         return [...QI.w, ...QI.m, ...QI.t.filter((II => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(II))), ...QI.u]
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6312` → after: `L6312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6312) · [Before (L6312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6312)

```diff
-         return [...aU.v.filter((UU => ["vp8", "vp9", "av1"].includes(UU))), ...aU.d.filter((UU => ["opus", "vorbis"].includes(UU))), ...aU.r]
+         return [...QI.w.filter((II => ["vp8", "vp9", "av1"].includes(II))), ...QI.e.filter((II => ["opus", "vorbis"].includes(II))), ...QI.u]
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6328` → after: `L6328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6328) · [Before (L6328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6328)

```diff
-   43348: (UU, uU, FU) => {
+   43194: (II, RI, sI) => {
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6330` → after: `L6330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6330) · [Before (L6330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6330)

```diff
-       e: () => CU
+       c: () => kI
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6332-L6340` → after: `L6332-L6340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6332-L6340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6332-L6340) · [Before (L6332-L6340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6332-L6340)

```diff
-     var tU = FU(43354),
-       aU = FU(43361),
-       gU = FU(43365),
-       pU = FU(43438),
-       nU = FU(43414),
-       NU = FU(43406),
-       dU = FU(43392),
-       AU = FU(43425),
-       oU = FU(43382);
+     var WI = sI(43200),
+       QI = sI(43204),
+       TI = sI(43206),
+       eI = sI(43274),
+       gI = sI(43253),
+       MI = sI(43244),
+       OI = sI(43227),
+       lI = sI(43261),
+       AI = sI(43215);
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6358-L6359` → after: `L6358-L6359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6358-L6359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6358-L6359) · [Before (L6358-L6359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6358-L6359)

```diff
-         const uU = (0, tU.md)(this.metadata.group),
-           FU = (0, tU.md)(UU.metadata.group);
+         const RI = (0, WI.pd)(this.metadata.group),
+           sI = (0, WI.pd)(II.metadata.group);
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6394` → after: `L6394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6394) · [Before (L6394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6394)

```diff
-       if (void 0 !== UU.languageCode && !(0, tU.Mb)(UU.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
+       if (void 0 !== II.languageCode && !(0, WI.Lb)(II.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6396` → after: `L6396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6396) · [Before (L6396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6396)

```diff
-       if (void 0 !== UU.disposition && (0, aU.q)(UU.disposition), void 0 !== UU.maximumPacketCount && (!Number.isInteger(UU.maximumPacketCount) || UU.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
+       if (void 0 !== II.disposition && (0, QI.l)(II.disposition), void 0 !== II.maximumPacketCount && (!Number.isInteger(II.maximumPacketCount) || II.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6410` → after: `L6410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6410) · [Before (L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6410)

```diff
-         if (super(), this.state = "pending", this.defaultTrackGroup = new bU, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._ … [truncated]
+         if (super(), this.state = "pending", this.defaultTrackGroup = new wI, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._ … [truncated]
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6412-L6413` → after: `L6412-L6413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6412-L6413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6412-L6413) · [Before (L6412-L6413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6412-L6413)

```diff
-         if (!(UU.target instanceof nU.g || UU.target instanceof nU.f)) throw new TypeError("options.target must be a Target or a PathedTarget.");
-         if (UU.target instanceof nU.g && this._rememberTarget(UU.target), void 0 !== UU.initTarget && !(UU.initTarget instanceof nU.g) && "function" !== typeof UU.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolv … [truncated]
+         if (!(II.target instanceof gI.h || II.target instanceof gI.g)) throw new TypeError("options.target must be a Target or a PathedTarget.");
+         if (II.target instanceof gI.h && this._rememberTarget(II.target), void 0 !== II.initTarget && !(II.initTarget instanceof gI.h) && "function" !== typeof II.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolv … [truncated]
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6415` → after: `L6415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6415) · [Before (L6415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6415)

```diff
-         this.format = UU.format, this.Mo = UU.target, this._onFinalize = UU.onFinalize ?? null, this._initTarget = UU.initTarget ?? null, this._initTarget instanceof nU.g && this._rememberTarget(this._initTarget), this._muxer = UU.format._createMuxer(this)
+         this.format = II.format, this.ZA = II.target, this._onFinalize = II.onFinalize ?? null, this._initTarget = II.initTarget ?? null, this._initTarget instanceof gI.h && this._rememberTarget(this._initTarget), this._muxer = II.format._createMuxer(this)
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6418-L6419` → after: `L6418-L6419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6418-L6419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6418-L6419) · [Before (L6418-L6419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6418-L6419)

```diff
-         (0, tU.P)(this.Mo instanceof nU.f);
-         const uU = this.Mo.getTarget(UU),
+         (0, WI.M)(this.ZA instanceof gI.g);
+         const RI = this.ZA.getTarget(II),
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6421` → after: `L6421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6421) · [Before (L6421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6421)

```diff
-             if (!(UU instanceof nU.g)) throw new TypeError("getTarget must return a Target.");
+             if (!(II instanceof gI.h)) throw new TypeError("getTarget must return a Target.");
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6427` → after: `L6427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6427) · [Before (L6427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6427)

```diff
-         (0, tU.P)(this.Mo instanceof nU.f);
+         (0, WI.M)(this.ZA instanceof gI.g);
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6441` → after: `L6441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6441) · [Before (L6441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6441)

```diff
-         if ((0, tU.P)(null !== this._initTarget), this._initTarget instanceof nU.g) return this._initTarget;
+         if ((0, WI.M)(null !== this._initTarget), this._initTarget instanceof gI.h) return this._initTarget;
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6451-L6452` → after: `L6451-L6452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6451-L6452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6451-L6452) · [Before (L6451-L6452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6451-L6452)

```diff
-         if (this.Mo instanceof nU.g) return this._emit("target", {
-           target: this.Mo,
+         if (this.ZA instanceof gI.h) return this._emit("target", {
+           target: this.ZA,
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6455` → after: `L6455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6455) · [Before (L6455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6455)

```diff
-         }), this._rootTarget = this.Mo, this.Mo;
+         }), this._rootTarget = this.ZA, this.ZA;
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6457` → after: `L6457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6457) · [Before (L6457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6457)

```diff
-             path: this.Mo.rootPath,
+             path: this.ZA.rootPath,
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6472` → after: `L6472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6472) · [Before (L6472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6472)

```diff
-             FU = new NU.d(uU, "boolean" === typeof UU ? UU : UU(uU));
+             sI = new MI.c(RI, "boolean" === typeof II ? II : II(RI));
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6478-L6479` → after: `L6478-L6479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6478-L6479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6478-L6479) · [Before (L6478-L6479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6478-L6479)

```diff
-         if (!(UU instanceof pU.q)) throw new TypeError("source must be a VideoSource.");
-         if (qU(uU), void 0 !== uU.rotation && ![0, 90, 180, 270].includes(uU.rotation)) throw new TypeError(`Invalid video rotation: ${uU.rotation}. Has to be 0, 90, 180 or 270.`);
+         if (!(II instanceof eI.l)) throw new TypeError("source must be a VideoSource.");
+         if (EI(RI), void 0 !== RI.rotation && ![0, 90, 180, 270].includes(RI.rotation)) throw new TypeError(`Invalid video rotation: ${RI.rotation}. Has to be 0, 90, 180 or 270.`);
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6482` → after: `L6482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6482) · [Before (L6482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6482)

```diff
-         if (void 0 !== uU.frameRate && (!Number.isFinite(uU.frameRate) || uU.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${uU.frameRate}. Must be a positive number.`);
+         if (void 0 !== RI.frameRate && (!Number.isFinite(RI.frameRate) || RI.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${RI.frameRate}. Must be a positive number.`);
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6485` → after: `L6485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6485) · [Before (L6485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6485)

```diff
-         if (void 0 !== uU.decoderConfig && (0, oU._)({
+         if (void 0 !== RI.decoderConfig && (0, AI.cb)({
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6488` → after: `L6488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6488) · [Before (L6488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6488)

```diff
-           if (!(uU.primingPacket instanceof AU.c)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
+           if (!(RI.primingPacket instanceof lI.d)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6498-L6499` → after: `L6498-L6499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6498-L6499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6498-L6499) · [Before (L6498-L6499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6498-L6499)

```diff
-         if (!(UU instanceof pU.c)) throw new TypeError("source must be an AudioSource.");
-         if (qU(uU), void 0 !== uU.decoderConfig && (0, oU.T)({
+         if (!(II instanceof eI.b)) throw new TypeError("source must be an AudioSource.");
+         if (EI(RI), void 0 !== RI.decoderConfig && (0, AI.Z)({
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6502` → after: `L6502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6502) · [Before (L6502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6502)

```diff
-           if (!(uU.primingPacket instanceof AU.c)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
+           if (!(RI.primingPacket instanceof lI.d)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6512` → after: `L6512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6512) · [Before (L6512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6512)

```diff
-         if (!(UU instanceof pU.m)) throw new TypeError("source must be a SubtitleSource.");
+         if (!(II instanceof eI.k)) throw new TypeError("source must be a SubtitleSource.");
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6520` → after: `L6520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6520) · [Before (L6520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6520)

```diff
-         if ((0, aU.n)(UU), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
+         if ((0, QI.k)(II), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6529` → after: `L6529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6529) · [Before (L6529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6529)

```diff
-         if (FU === tU) throw new Error(0 === tU ? `${this.format._name} does not support ${UU.type} tracks.` : `${this.format._name} does not support more than ${tU} ${UU.type} track` + (1 === tU ? "" : "s") + ".");
+         if (sI === WI) throw new Error(0 === WI ? `${this.format._name} does not support ${II.type} tracks.` : `${this.format._name} does not support more than ${WI} ${II.type} track` + (1 === WI ? "" : "s") + ".");
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6531` → after: `L6531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6531) · [Before (L6531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6531)

```diff
-         if (this.tracks.length === aU) throw new Error(`${this.format._name} does not support more than ${aU} tracks` + (1 === aU ? "" : "s") + " in total.");
+         if (this.tracks.length === QI) throw new Error(`${this.format._name} does not support more than ${QI} tracks` + (1 === QI ? "" : "s") + " in total.");
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6535` → after: `L6535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6535) · [Before (L6535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6535)

```diff
-           if (!uU.includes(UU.source._codec)) throw new Error(`Codec '${UU.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${uU.map((UU=>`'${UU}'`)).join(", ")}.` + this.format._codecUnsupportedHint(UU.source._codec))
+           if (!RI.includes(II.source._codec)) throw new Error(`Codec '${II.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${RI.map((II=>`'${II}'`)).join(", ")}.` + this.format._codecUnsupportedHint(II.source._codec))
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6539` → after: `L6539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6539) · [Before (L6539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6539)

```diff
-           if (!uU.includes(UU.source._codec)) throw new Error(`Codec '${UU.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${uU.map((UU=>`'${UU}'`)).join(", ")}.` + this.format._codecUnsupportedHint(UU.source._codec))
+           if (!RI.includes(II.source._codec)) throw new Error(`Codec '${II.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${RI.map((II=>`'${II}'`)).join(", ")}.` + this.format._codecUnsupportedHint(II.source._codec))
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6543` → after: `L6543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6543) · [Before (L6543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6543)

```diff
-           if (!uU.includes(UU.source._codec)) throw new Error(`Codec '${UU.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${uU.map((UU=>`'${UU}'`)).join(", ")}.` + this.format._codecUnsupportedHint(UU.source._codec))
+           if (!RI.includes(II.source._codec)) throw new Error(`Codec '${II.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${RI.map((II=>`'${II}'`)).join(", ")}.` + this.format._codecUnsupportedHint(II.source._codec))
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6560` → after: `L6560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6560) · [Before (L6560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6560)

```diff
-           if (uU < tU) throw new Error(tU === UU[FU].max ? `${this.format._name} requires exactly ${tU} ${FU} track${1===tU?"":"s"}.` : `${this.format._name} requires at least ${tU} ${FU} track${1===tU?"":"s"}.`)
+           if (RI < WI) throw new Error(WI === II[sI].max ? `${this.format._name} requires exactly ${WI} ${sI} track${1===WI?"":"s"}.` : `${this.format._name} requires at least ${WI} ${sI} track${1===WI?"":"s"}.`)
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6563` → after: `L6563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6563) · [Before (L6563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6563)

```diff
-         if (this.tracks.length < uU) throw new Error(uU === UU.total.max ? `${this.format._name} requires exactly ${uU} track` + (1 === uU ? "" : "s") + "." : `${this.format._name} requires at least ${uU} track` + (1 === uU ? "" : "s") + ".");
+         if (this.tracks.length < RI) throw new Error(RI === II.total.max ? `${this.format._name} requires exactly ${RI} track` + (1 === RI ? "" : "s") + "." : `${this.format._name} requires at least ${RI} track` + (1 === RI ? "" : "s") + ".");
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6565` → after: `L6565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6565) · [Before (L6565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6565)

```diff
-         return this._startPromise ? (dU.b._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
+         return this._startPromise ? (OI.e._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6590` → after: `L6590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6590) · [Before (L6590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6590)

```diff
-         })() : void("finalized" === this.state && dU.b._warn("Output has already been finalized."))
+         })() : void("finalized" === this.state && OI.e._warn("Output has already been finalized."))
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6595` → after: `L6595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6595) · [Before (L6595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6595)

```diff
-         return this._finalizePromise ? (dU.b._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
+         return this._finalizePromise ? (OI.e._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6614` → after: `L6614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6614) · [Before (L6614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6614)

```diff
-   43425: (UU, uU, FU) => {
+   43261: (II, RI, sI) => {
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6616-L6617` → after: `L6616-L6617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6616-L6617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6616-L6617) · [Before (L6616-L6617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6616-L6617)

```diff
-       c: () => gU,
-       g: () => aU
+       d: () => TI,
+       f: () => QI
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6619` → after: `L6619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6619) · [Before (L6619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6619)

```diff
-     var tU = FU(43354);
+     var WI = sI(43200);
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6642` → after: `L6642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6642) · [Before (L6642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6642)

```diff
-         return Math.trunc(tU.v * this.timestamp)
+         return Math.trunc(WI.w * this.timestamp)
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6645` → after: `L6645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6645) · [Before (L6645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6645)

```diff
-         return Math.trunc(tU.v * this.duration)
+         return Math.trunc(WI.w * this.duration)
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6696` → after: `L6696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6696) · [Before (L6696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6696)

```diff
-   43432: (UU, uU, FU) => {
+   43270: (II, RI, sI) => {
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6698-L6702` → after: `L6698-L6702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6698-L6702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6698-L6702) · [Before (L6698-L6702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6698-L6702)

```diff
-       d: () => SU,
-       h: () => KU,
-       j: () => MU,
-       l: () => kU,
-       n: () => iU
+       e: () => ZI,
+       i: () => zI,
+       m: () => BI,
+       q: () => VI,
+       s: () => xI
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6704-L6705` → after: `L6704-L6705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6704-L6705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6704-L6705) · [Before (L6704-L6705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6704-L6705)

```diff
-     var tU = FU(43354),
-       aU = FU(43392),
+     var WI = sI(43200),
+       QI = sI(43227),
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6761` → after: `L6761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6761) · [Before (L6761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6761)

```diff
-     (0, tU.yc)();
+     (0, WI.Dc)();
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6767` → after: `L6767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6767) · [Before (L6767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6767)

```diff
-       "video" === UU.type ? (uU - nU >= 1e3 && (aU.b._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), nU = uU), "undefined" !== typeof V … [truncated]
+       "video" === II.type ? (RI - gI >= 1e3 && (QI.e._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), gI = RI), "undefined" !== typeof V … [truncated]
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6790` → after: `L6790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6790) · [Before (L6790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6790)

```diff
-         return Math.trunc(tU.v * this.timestamp)
+         return Math.trunc(WI.w * this.timestamp)
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6793` → after: `L6793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6793) · [Before (L6793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6793)

```diff
-         return Math.trunc(tU.v * this.duration)
+         return Math.trunc(WI.w * this.duration)
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6816` → after: `L6816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6816) · [Before (L6816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6816)

```diff
-           if (void 0 !== uU.visibleRect && (0, tU.wd)(uU.visibleRect, "init.visibleRect"), void 0 !== uU.displayWidth && (!Number.isInteger(uU.displayWidth) || uU.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
+           if (void 0 !== RI.visibleRect && (0, WI.yd)(RI.visibleRect, "init.visibleRect"), void 0 !== RI.displayWidth && (!Number.isInteger(RI.displayWidth) || RI.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6843` → after: `L6843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6843) · [Before (L6843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6843)

```diff
-           void 0 !== uU?.visibleRect && (0, tU.wd)(uU.visibleRect, "init.visibleRect"), this._data = UU, this._layout = null, this.format = UU.format, this.visibleRect = {
+           void 0 !== RI?.visibleRect && (0, WI.yd)(RI.visibleRect, "init.visibleRect"), this._data = II, this._layout = null, this.format = II.format, this.visibleRect = {
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6855-L6857` → after: `L6855-L6857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6855-L6857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6855-L6857) · [Before (L6855-L6857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6855-L6857)

```diff
-           if (void 0 !== uU.visibleRect && (0, tU.wd)(uU.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new KU(new VideoFrame(UU, {
-             timestamp: Math.trunc(uU.timestamp * tU.v),
-             duration: Math.trunc((uU.duration ?? 0) * tU.v) || void 0,
+           if (void 0 !== RI.visibleRect && (0, WI.yd)(RI.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new zI(new VideoFrame(II, {
+             timestamp: Math.trunc(RI.timestamp * WI.w),
+             duration: Math.trunc((RI.duration ?? 0) * WI.w) || void 0,
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6876` → after: `L6876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6876) · [Before (L6876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6876)

```diff
-               alpha: (0, tU.Jb)(),
+               alpha: (0, WI.Ib)(),
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6910` → after: `L6910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6910) · [Before (L6910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6910)

```diff
-         this.encodeOptions = uU?.encodeOptions ?? {}, this.pixelAspectRatio = (0, tU.gd)({
+         this.encodeOptions = RI?.encodeOptions ?? {}, this.pixelAspectRatio = (0, WI.hd)({
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6920` → after: `L6920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6920) · [Before (L6920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6920)

```diff
-         return (0, tU.P)(null !== this._data), this._data instanceof AU ? new KU(this._data, {
+         return (0, WI.M)(null !== this._data), this._data instanceof lI ? new zI(this._data, {
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6932` → after: `L6932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6932) · [Before (L6932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6932)

```diff
-         }) : this._data instanceof Uint8Array ? ((0, tU.P)(this._layout), new KU(this._data, {
+         }) : this._data instanceof Uint8Array ? ((0, WI.M)(this._layout), new zI(this._data, {
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6977` → after: `L6977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6977) · [Before (L6977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6977)

```diff
-         if ((0, tU.P)(null !== this._data), CU(this._data)) return this._data.copyTo(UU, uU);
+         if ((0, WI.M)(null !== this._data), kI(this._data)) return this._data.copyTo(II, RI);
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L6998` → after: `L6998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L6998) · [Before (L6998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L6998)

```diff
-               if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(tU.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${tU.format}' instead.`);
+               if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(WI.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${WI.format}' instead.`);
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7008` → after: `L7008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR7008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L7008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L7008) · [Before (L7008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L7008)

```diff
-         (0, tU.P)(this.format);
+         (0, WI.M)(this.format);
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7010` → after: `L7010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR7010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L7010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L7010) · [Before (L7010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L7010)

```diff
-         if (aU.byteLength < FU.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${FU.allocationSize}, Available: ${aU.byteLength}`);
+         if (QI.byteLength < sI.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${sI.allocationSize}, Available: ${QI.byteLength}`);
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7017` → after: `L7017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR7017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L7017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L7017) · [Before (L7017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L7017)

```diff
-         } else if (this._data instanceof Uint8Array)(0, tU.P)(this._layout), (0, tU.P)(this._layout.length === nU.length), NU = this._layout.map(((UU, uU) => {
+         } else if (this._data instanceof Uint8Array)(0, WI.M)(this._layout), (0, WI.M)(this._layout.length === gI.length), MI = this._layout.map(((II, RI) => {
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7026` → after: `L7026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR7026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L7026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L7026) · [Before (L7026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L7026)

```diff
-           (0, tU.P)(UU);
+           (0, WI.M)(II);
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7072` → after: `L7072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR7072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L7072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L7072) · [Before (L7072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L7072)

```diff
-         if ((0, tU.P)(null !== this._data), this._data instanceof AU) {
+         if ((0, WI.M)(null !== this._data), this._data instanceof lI) {
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7100` → after: `L7100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR7100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L7100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L7100) · [Before (L7100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L7100)

```diff
-         }) : this._data instanceof Uint8Array ? ((0, tU.P)(this._layout), new VideoFrame(this._data, {
+         }) : this._data instanceof Uint8Array ? ((0, WI.M)(this._layout), new VideoFrame(this._data, {
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7223` → after: `L7223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR7223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L7223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L7223) · [Before (L7223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L7223)

```diff
-         if ((0, tU.P)(null !== this._data), this._data instanceof AU || this._data instanceof Uint8Array) {
+         if ((0, WI.M)(null !== this._data), this._data instanceof lI || this._data instanceof Uint8Array) {
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7242` → after: `L7242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR7242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L7242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L7242) · [Before (L7242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L7242)

```diff
-         } = (0, tU.nb)(this.rotation, this.flip, UU.rotate ?? 0, UU.flip ?? !1), [aU, gU] = uU % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
+         } = (0, WI.lb)(this.rotation, this.flip, II.rotate ?? 0, II.flip ?? !1), [QI, TI] = RI % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7331` → after: `L7331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR7331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L7331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L7331) · [Before (L7331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L7331)

```diff
-       return LU.length >= 3 && LU.splice((0, tU.K)(LU, (UU => UU.age)), 1), LU.push({
+       return qI.length >= 3 && qI.splice((0, WI.G)(qI, (II => II.age)), 1), qI.push({
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7345-L7350` → after: `L7345-L7350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR7345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L7345-L7350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L7345-L7350) · [Before (L7345-L7350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L7345-L7350)

```diff
-           const uU = Object.keys(tU.h);
-           if (null != UU.primaries && !uU.includes(UU.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${uU.join(", ")}.`);
-           const FU = Object.keys(tU.y);
-           if (null != UU.transfer && !FU.includes(UU.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${FU.join(", ")}.`);
-           const aU = Object.keys(tU.r);
-           if (null != UU.matrix && !aU.includes(UU.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${aU.join(", ")}.`);
+           const RI = Object.keys(WI.f);
+           if (null != II.primaries && !RI.includes(II.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${RI.join(", ")}.`);
+           const sI = Object.keys(WI.x);
+           if (null != II.transfer && !sI.includes(II.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${sI.join(", ")}.`);
+           const QI = Object.keys(WI.s);
+           if (null != II.matrix && !QI.includes(II.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${QI.join(", ")}.`);
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7370` → after: `L7370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR7370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L7370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L7370) · [Before (L7370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L7370)

```diff
-         return (0, tU.P)(pU >= 0), (0, tU.P)(nU >= 0), {
+         return (0, WI.M)(eI >= 0), (0, WI.M)(gI >= 0), {
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7492` → after: `L7492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR7492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L7492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L7492) · [Before (L7492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L7492)

```diff
-             (0, tU.N)(UU), (0, tU.P)(!1)
+             (0, WI.I)(II), (0, WI.M)(!1)
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7540` → after: `L7540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR7540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L7540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L7540) · [Before (L7540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L7540)

```diff
-         if (void 0 !== FU && FU.length !== aU) throw new TypeError(`Layout must have ${aU} planes.`);
+         if (void 0 !== sI && sI.length !== QI) throw new TypeError(`Layout must have ${QI} planes.`);
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7559` → after: `L7559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR7559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L7559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L7559) · [Before (L7559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L7559)

```diff
-             if (UU.stride < oU.sourceWidthBytes) throw new TypeError(`Stride for plane ${NU} is too small.`);
+             if (II.stride < AI.sourceWidthBytes) throw new TypeError(`Stride for plane ${MI} is too small.`);
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7584` → after: `L7584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR7584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L7584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L7584) · [Before (L7584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L7584)

```diff
-         return Math.trunc(tU.v * this.timestamp)
+         return Math.trunc(WI.w * this.timestamp)
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7587` → after: `L7587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR7587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L7587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L7587) · [Before (L7587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L7587)

```diff
-         return Math.trunc(tU.v * this.duration)
+         return Math.trunc(WI.w * this.duration)
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7639` → after: `L7639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR7639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L7639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L7639) · [Before (L7639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L7639)

```diff
-         return (gU ? tU : tU * this.numberOfChannels) * aU
+         return (TI ? WI : WI * this.numberOfChannels) * QI
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7663` → after: `L7663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR7663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L7663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L7663) · [Before (L7663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L7663)

```diff
-         const WU = void 0 !== aU ? aU : dU - oU;
+         const cI = void 0 !== QI ? QI : OI - AI;
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7669` → after: `L7669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR7669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L7669) · [Before (L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L7669)

```diff
-         const LU = (xU ? WU : WU * AU) * KU;
+         const qI = (JI ? cI : cI * lI) * zI;
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7674` → after: `L7674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR7674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L7674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L7674) · [Before (L7674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L7674)

```diff
-           if ((0, tU.cc)() && AU > 2 && NU !== nU) return void BU(this._data, eU, nU, NU, AU, pU, oU, WU);
+           if ((0, WI.dc)() && lI > 2 && MI !== gI) return void DI(this._data, XI, gI, MI, lI, eI, AI, cI);
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7696` → after: `L7696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR7696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L7696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L7696) · [Before (L7696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L7696)

```diff
-             if (uU.byteLength !== FU) throw new TypeError(`Data plane ${UU} has invalid size. Expected exactly ${FU} bytes, got ${uU.byteLength} bytes.`);
+             if (RI.byteLength !== sI) throw new TypeError(`Data plane ${II} has invalid size. Expected exactly ${sI} bytes, got ${RI.byteLength} bytes.`);
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7710` → after: `L7710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR7710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L7710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L7710) · [Before (L7710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L7710)

```diff
-         else if ((0, tU.P)("f32-planar" === nU), xU) iU = new Uint8Array(this._data.allocationSize({
+         else if ((0, WI.M)("f32-planar" === gI), JI) xI = new Uint8Array(this._data.allocationSize({
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7731` → after: `L7731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR7731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L7731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L7731) · [Before (L7731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L7731)

```diff
-             UU = vU ? (pU * dU + (tU + oU)) * CU : ((tU + oU) * AU + pU) * CU;
+             II = bI ? (eI * OI + (WI + AI)) * kI : ((WI + AI) * lI + eI) * kI;
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7736` → after: `L7736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR7736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L7736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L7736) · [Before (L7736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L7736)

```diff
-               uU = vU ? (UU * dU + (tU + oU)) * CU : ((tU + oU) * AU + UU) * CU;
+               RI = bI ? (II * OI + (WI + AI)) * kI : ((WI + AI) * lI + II) * kI;
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7963` → after: `L7963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR7963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L7963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L7963) · [Before (L7963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L7963)

```diff
-             return (UU, uU, FU) => UU.setUint8(uU, (0, tU.cb)(Math.round(128 * FU) + 128, 0, 255));
+             return (II, RI, sI) => II.setUint8(RI, (0, WI.ab)(Math.round(128 * sI) + 128, 0, 255));
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7966` → after: `L7966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR7966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L7966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L7966) · [Before (L7966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L7966)

```diff
-             return (UU, uU, FU) => UU.setInt16(uU, (0, tU.cb)(Math.round(32768 * FU), -32768, 32767), !0);
+             return (II, RI, sI) => II.setInt16(RI, (0, WI.ab)(Math.round(32768 * sI), -32768, 32767), !0);
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L7969` → after: `L7969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR7969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L7969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L7969) · [Before (L7969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L7969)

```diff
-             return (UU, uU, FU) => UU.setInt32(uU, (0, tU.cb)(Math.round(2147483648 * FU), -2147483648, 2147483647), !0);
+             return (II, RI, sI) => II.setInt32(RI, (0, WI.ab)(Math.round(2147483648 * sI), -2147483648, 2147483647), !0);
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L8071` → after: `L8071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR8071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L8071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L8071) · [Before (L8071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L8071)

```diff
-   43401: (UU, uU, FU) => {
+   43240: (II, RI, sI) => {
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L8074-L8076` → after: `L8074-L8076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR8074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L8074-L8076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L8074-L8076) · [Before (L8074-L8076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L8074-L8076)

```diff
-       c: () => dU,
-       e: () => gU,
-       i: () => NU
+       f: () => OI,
+       j: () => TI,
+       n: () => MI
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L8134` → after: `L8134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR8134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L8134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L8134) · [Before (L8134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L8134)

```diff
-   43414: (UU, uU, FU) => {
+   43253: (II, RI, sI) => {
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L8137-L8138` → after: `L8137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR8137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L8137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L8137) · [Before (L8137-L8138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L8137-L8138)

```diff
-       c: () => dU,
-       e: () => AU,
+       d: () => OI,
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L8140` → after: `L8139-L8140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR8139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L8139-L8140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L8139-L8140) · [Before (L8140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L8140)

```diff
-       g: () => pU
+       g: () => cI,
+       h: () => eI
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L8142-L8143` → after: `L8142-L8143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR8142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L8142-L8143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L8142-L8143) · [Before (L8142-L8143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L8142-L8143)

```diff
-     var aU = FU(43422),
-       gU = FU(43354);
+     var QI = sI(43256),
+       TI = sI(43200);
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L8242` → after: `L8242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR8242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L8242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L8242) · [Before (L8242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L8242)

```diff
-   43394: (UU, uU, FU) => {
+   43232: (II, RI, sI) => {
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L8248` → after: `L8248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR8248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L8248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L8248) · [Before (L8248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L8248)

```diff
-   43406: (UU, uU, FU) => {
+   43244: (II, RI, sI) => {
```

#### 437. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L8250` → after: `L8250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR8250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L8250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L8250) · [Before (L8250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L8250)

```diff
-       d: () => aU
+       c: () => QI
```

#### 438. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L8252` → after: `L8252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR8252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L8252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L8252) · [Before (L8252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L8252)

```diff
-     var tU = FU(43354);
+     var WI = sI(43200);
```

#### 439. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L8259` → after: `L8259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR8259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L8259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L8259) · [Before (L8259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L8259)

```diff
-         (0, tU.P)(!this.started), this.target._start(), this.started = !0
+         (0, WI.M)(!this.started), this.target._start(), this.started = !0
```

#### 440. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L8262` → after: `L8262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR8262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L8262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L8262) · [Before (L8262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L8262)

```diff
-         (0, tU.P)(this.started && !this.finalized), this.maybeTrackWrites(UU), this.target._write(UU, this.pos), this.pos += UU.byteLength
+         (0, WI.M)(this.started && !this.finalized), this.maybeTrackWrites(II), this.target._write(II, this.pos), this.pos += II.byteLength
```

#### 441. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L8271` → after: `L8271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR8271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L8271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L8271) · [Before (L8271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L8271)

```diff
-         return (0, tU.P)(this.started && !this.finalized), this.target._flush()
+         return (0, WI.M)(this.started && !this.finalized), this.target._flush()
```

#### 442. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L8274` → after: `L8274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR8274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L8274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/261.js#L8274) · [Before (L8274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/261.js#L8274)

```diff
-         (0, tU.P)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
+         (0, WI.M)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/262.js` (gn1nl.b9ab5dee → 0vgmun.d6cc5321)

- **File**: `bundles/preprod.bloxd.io/chunks/js/262.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/262.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/262.js#L4)

```diff
-   44941: (UU, uU, FU) => {
+   44801: (II, RI, sI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/262.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/262.js#L8)

```diff
-     var tU = FU(39003),
+     var WI = sI(38866),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/262.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/262.js#L12)

```diff
-       return aU()('/*! For license information please see replayMoments.worker.8942d4c0.worker.js.LICENSE.txt */\n(()=>{var UU={3:(UU,uU,FU)=>{var tU=FU(9),aU=FU(24);UU.exports={Protocol:tU.Service,assemble:tU.assembleProtocol},aU.copyOwnProperties(tU,UU.exports)},9:(UU,uU,FU)=>{ … [truncated]
+       return QI()('/*! For license information please see replayMoments.worker.f9ce6de1.worker.js.LICENSE.txt */\n(()=>{var II={12:(II,RI,sI)=>{var WI=sI(18),QI=sI(32);II.exports={Protocol:WI.Service,assemble:WI.assembleProtocol},QI.copyOwnProperties(WI,II.exports)},18:(II,RI,sI) … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/262.js#L15) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/262.js#L15)

```diff
-   39003: UU => {
+   38866: II => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/263.js` (gn1nl.b9ab5dee → 0vgmun.d6cc5321)

- **File**: `bundles/preprod.bloxd.io/chunks/js/263.js` (110 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696)

#### 1. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L4)

```diff
-   56602: (UU, uU, FU) => {
+   56415: (II, RI, sI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L9-L11` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L9-L11) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L9-L11)

```diff
-     var tU = FU(41232),
-       aU = FU(147),
-       gU = FU(1444);
+     var WI = sI(41089),
+       QI = sI(157),
+       TI = sI(1483);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L14) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L14)

```diff
-       return (0, aU.isDiscordClient)() ? `https://${gU.c.discordDomain}/${UU.href}` : UU.href
+       return (0, QI.isDiscordClient)() ? `https://${TI.e.discordDomain}/${II.href}` : II.href
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L17-L18` → after: `L17-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L17-L18) · [Before (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L17-L18)

```diff
-       scriptUrl: pU(new FU.U(FU(56609))),
-       wasmBinaryUrl: pU(new FU.U(FU(56616)))
+       scriptUrl: eI(new sI.U(sI(56421))),
+       wasmBinaryUrl: eI(new sI.U(sI(56426)))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L20-L21` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L20-L21) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L20-L21)

```diff
-     var NU = FU(2869),
-       dU = FU(39003),
+     var MI = sI(2872),
+       OI = sI(38866),
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L25` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L25) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L25)

```diff
-       return AU()('(()=>{class UU extends Error{}function uU(uU,FU){const tU=uU._malloc(FU);if(0===tU)throw new UU(`Draco: the decoder\'s heap refused ${FU} bytes`);return tU}function FU(FU,tU,aU,gU){let pU=null,nU=null,NU=null;try{pU=new FU.Decoder,nU=new FU.DecoderBuffer,nU.Ini … [truncated]
+       return lI()('(()=>{class II extends Error{}function RI(RI,sI){const WI=RI._malloc(sI);if(0===WI)throw new II(`Draco: the decoder\'s heap refused ${sI} bytes`);return WI}function sI(sI,WI,QI,TI){let eI=null,gI=null,MI=null;try{eI=new sI.Decoder,gI=new sI.DecoderBuffer,gI.Ini … [truncated]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L27-L29` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L27-L29) · [Before (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L27-L29)

```diff
-     var WU = FU(101),
-       KU = FU(5891),
-       xU = FU(349);
+     var cI = sI(117),
+       zI = sI(5847),
+       JI = sI(389);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L50)

```diff
-       return qU ??= (0, NU.K)(uU), qU.catch((() => {
+       return EI ??= (0, MI.O)(RI), EI.catch((() => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L52) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L52)

```diff
-       })), sU.workersStarted++, Promise.all([qU, (0, xU.n)()]).then((uU => {
+       })), SI.workersStarted++, Promise.all([EI, (0, JI.o)()]).then((RI => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L57` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L57) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L57)

```diff
-             aU.onmessage = null, aU.onerror = null, aU.terminate(), tU(new Error("Draco: the decode worker failed to start" + (UU.message ? `: ${UU.message}` : " (its script did not load)")))
+             QI.onmessage = null, QI.onerror = null, QI.terminate(), WI(new Error("Draco: the decode worker failed to start" + (II.message ? `: ${II.message}` : " (its script did not load)")))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L62)

```diff
-             aU.onmessage = null, aU.onerror = null, "initDone" === FU.id ? uU(aU) : (aU.terminate(), tU(new Error(`Draco: ${"initError"===FU.id?FU.message:"the worker did not start"}`)))
+             QI.onmessage = null, QI.onerror = null, "initDone" === sI.id ? RI(QI) : (QI.terminate(), WI(new Error(`Draco: ${"initError"===sI.id?sI.message:"the worker did not start"}`)))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L105` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L105) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L105)

```diff
-           FU.onmessage = null, FU.onerror = null, FU.terminate(), uU.reject(new Error(`Draco: the decode worker failed: ${tU.message}`)), hU(UU)
+           sI.onmessage = null, sI.onerror = null, sI.terminate(), RI.reject(new Error(`Draco: the decode worker failed: ${WI.message}`)), vI(II)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L116) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L116)

```diff
-         uU.reject(FU instanceof Error ? FU : new Error(String(FU))), hU(UU)
+         RI.reject(sI instanceof Error ? sI : new Error(String(sI))), vI(II)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L124` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L124) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L124)

```diff
-         if (GU ??= (0, KU.e)() ? 1 : function(UU, uU) {
+         if (HI ??= (0, zI.f)() ? 1 : function(II, RI) {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L150-L153` → after: `L150-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L150-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L150-L153) · [Before (L150-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L150-L153)

```diff
-     var zU = FU(40699),
-       JU = FU(40704),
-       SU = FU(36975),
-       ZU = FU(36972);
+     var jI = sI(40539),
+       nI = sI(40550),
+       ZI = sI(36815),
+       LI = sI(36812);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L163-L164` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L163-L164) · [Before (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L163-L164)

```diff
-       const uU = (0, ZU.j)(UU.byteLength);
-       if (uU) throw new SU.j(uU);
+       const RI = (0, LI.l)(II.byteLength);
+       if (RI) throw new ZI.p(RI);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L168-L169` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L168-L169) · [Before (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L168-L169)

```diff
-       } = (0, SU.u)(UU), aU = (0, ZU.g)(FU, tU);
-       if (aU) throw new SU.j(aU);
+       } = (0, ZI.A)(II), QI = (0, LI.i)(sI, WI);
+       if (QI) throw new ZI.p(QI);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L179) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L179)

```diff
-                   pU = null !== (aU = gU.byteOffset) && void 0 !== aU ? aU : 0;
+                   eI = null !== (QI = TI.byteOffset) && void 0 !== QI ? QI : 0;
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L198` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L198) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L198)

```diff
-                   numComponents: SU.k[aU.type],
+                   numComponents: ZI.t[QI.type],
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L210` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L210) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L210)

```diff
-             sU = (null !== (aU = UU.meshes) && void 0 !== aU ? aU : []).map(((uU, FU) => {
+             SI = (null !== (QI = II.meshes) && void 0 !== QI ? QI : []).map(((RI, sI) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L228` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L228) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L228)

```diff
-                   for (const [tU, aU] of SU.f) {
+                   for (const [WI, QI] of ZI.i) {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L234` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L234) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L234)

```diff
-                     if (void 0 !== NU) nU.normalized[aU] = null !== (dU = UU.accessors[NU].normalized) && void 0 !== dU && dU, FU.components[aU] = SU.k[UU.accessors[NU].type]
+                     if (void 0 !== MI) gI.normalized[QI] = null !== (OI = II.accessors[MI].normalized) && void 0 !== OI && OI, sI.components[QI] = ZI.t[II.accessors[MI].type]
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L237` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L237) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L237)

```diff
-                   for (const [UU, AU] of SU.f) {
+                   for (const [II, lI] of ZI.i) {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L247` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L247) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L247)

```diff
-                   mode: null !== (aU = uU.mode) && void 0 !== aU ? aU : 4,
+                   mode: null !== (QI = RI.mode) && void 0 !== QI ? QI : 4,
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L251` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L251) · [Before (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L251)

```diff
-                   material: null !== (gU = uU.material) && void 0 !== gU ? gU : null,
+                   material: null !== (TI = RI.material) && void 0 !== TI ? TI : null,
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L262` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L262) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L262)

```diff
-             GU = (null !== (gU = UU.nodes) && void 0 !== gU ? gU : []).map(((UU, uU) => {
+             HI = (null !== (TI = II.nodes) && void 0 !== TI ? TI : []).map(((II, RI) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L267-L268` → after: `L267-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L267-L268) · [Before (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L267-L268)

```diff
-                 children: null !== (FU = UU.children) && void 0 !== FU ? FU : [],
-                 mesh: null !== (tU = UU.mesh) && void 0 !== tU ? tU : null,
+                 children: null !== (sI = II.children) && void 0 !== sI ? sI : [],
+                 mesh: null !== (WI = II.mesh) && void 0 !== WI ? WI : null,
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L278` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L278) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L278)

```diff
-             EU = (null !== (AU = UU.materials) && void 0 !== AU ? AU : []).map(((UU, uU) => {
+             KI = (null !== (lI = II.materials) && void 0 !== lI ? lI : []).map(((II, RI) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L297` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L297) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L297)

```diff
-                 alphaMode: null !== (aU = UU.alphaMode) && void 0 !== aU ? aU : "OPAQUE",
+                 alphaMode: null !== (QI = II.alphaMode) && void 0 !== QI ? QI : "OPAQUE",
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L302) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L302)

```diff
-             yU = (null !== (oU = UU.textures) && void 0 !== oU ? oU : []).map(((uU, FU) => {
+             rI = (null !== (AI = II.textures) && void 0 !== AI ? AI : []).map(((RI, sI) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L304` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L304) · [Before (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L304)

```diff
-               const gU = void 0 === uU.sampler ? jU : {
+               const TI = void 0 === RI.sampler ? CI : {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L317) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L317)

```diff
-                 image: null !== (aU = uU.source) && void 0 !== aU ? aU : -1
+                 image: null !== (QI = RI.source) && void 0 !== QI ? QI : -1
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L320` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L320) · [Before (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L320)

```diff
-             cU = (null !== (WU = UU.images) && void 0 !== WU ? WU : []).map(((UU, uU) => ({
+             dI = (null !== (cI = II.images) && void 0 !== cI ? cI : []).map(((II, RI) => ({
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L326` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L326) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L326)

```diff
-             zU = null !== (KU = (0, SU.s)(UU)) && void 0 !== KU ? KU : 0;
+             jI = null !== (zI = (0, ZI.z)(II)) && void 0 !== zI ? zI : 0;
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L329` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L329) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L329)

```diff
-             rootNodes: null !== (xU = null === (LU = UU.scenes) || void 0 === LU || null === (eU = LU[zU]) || void 0 === eU ? void 0 : eU.nodes) && void 0 !== xU ? xU : [],
+             rootNodes: null !== (JI = null === (qI = II.scenes) || void 0 === qI || null === (XI = qI[jI]) || void 0 === XI ? void 0 : XI.nodes) && void 0 !== JI ? JI : [],
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L338` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L338) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L338)

```diff
-         throw gU instanceof SU.h ? gU : new SU.h(`reading the GLB failed: ${gU instanceof Error?gU.message:String(gU)}`)
+         throw TI instanceof ZI.l ? TI : new ZI.l(`reading the GLB failed: ${TI instanceof Error?TI.message:String(TI)}`)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L344` → after: `L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L344) · [Before (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L344)

```diff
-       if (!aU) throw new SU.h("not a Draco primitive");
+       if (!QI) throw new ZI.l("not a Draco primitive");
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L349` → after: `L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L349) · [Before (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L349)

```diff
-         throw new SU.h(`Draco decoding failed: ${dU instanceof Error?dU.message:String(dU)}`)
+         throw new ZI.l(`Draco decoding failed: ${OI instanceof Error?OI.message:String(OI)}`)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L356` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L356) · [Before (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L356)

```diff
-       if (gU.totalVertices !== pU || (null !== (FU = null === (tU = gU.indices) || void 0 === tU ? void 0 : tU.length) && void 0 !== FU ? FU : 0) !== nU || gU.attributes.some((UU => UU.size !== NU[UU.kind] || UU.data.length !== pU * UU.size))) throw new SU.h("Draco decoding gave  … [truncated]
+       if (TI.totalVertices !== eI || (null !== (sI = null === (WI = TI.indices) || void 0 === WI ? void 0 : WI.length) && void 0 !== sI ? sI : 0) !== gI || TI.attributes.some((II => II.size !== MI[II.kind] || II.data.length !== eI * II.size))) throw new ZI.l("Draco decoding gave  … [truncated]
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L367` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L367) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L367)

```diff
-       const tU = null !== (FU = IU.get(UU)) && void 0 !== FU ? FU : uU(UU);
+       const WI = null !== (sI = mI.get(II)) && void 0 !== sI ? sI : RI(II);
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L387-L388` → after: `L387-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L387-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L387-L388) · [Before (L387-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L387-L388)

```diff
-         tU = FU ? (0, JU.j)(FU, UU.count) : new Float32Array(0);
-       return (0, JU.r)(tU.length / 3, ((UU, uU) => tU[3 * UU + uU]))
+         WI = sI ? (0, nI.g)(sI, II.count) : new Float32Array(0);
+       return (0, nI.m)(WI.length / 3, ((II, RI) => WI[3 * II + RI]))
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L413` → after: `L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L413) · [Before (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L413)

```diff
-           const nU = null !== (uU = gU.byteStride) && void 0 !== uU ? uU : pU * SU.d[aU.componentType];
+           const gI = null !== (RI = TI.byteStride) && void 0 !== RI ? RI : eI * ZI.d[QI.componentType];
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L417` → after: `L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L417) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L417)

```diff
-             offset: null !== (FU = aU.byteOffset) && void 0 !== FU ? FU : 0,
+             offset: null !== (sI = QI.byteOffset) && void 0 !== sI ? sI : 0,
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L456` → after: `L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L456) · [Before (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L456)

```diff
-       return uU < 0 ? UU : UU.substring(uU + 1)
+       return RI < 0 ? II : II.substring(RI + 1)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L465` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L465) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L465)

```diff
-       return UU.name || `node${UU.index}`
+       return II.name || `node${II.index}`
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L489-L490` → after: `L489-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L489-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L489-L490) · [Before (L489-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L489-L490)

```diff
-       const gU = null !== (uU = UU.minFilter) && void 0 !== uU ? uU : 9987;
-       return 9729 === (null !== (FU = UU.magFilter) && void 0 !== FU ? FU : 9729) ? null !== (tU = mU[gU]) && void 0 !== tU ? tU : 3 : null !== (aU = wU[gU]) && void 0 !== aU ? aU : 4
+       const TI = null !== (RI = II.minFilter) && void 0 !== RI ? RI : 9987;
+       return 9729 === (null !== (sI = II.magFilter) && void 0 !== sI ? sI : 9729) ? null !== (WI = aI[TI]) && void 0 !== WI ? WI : 3 : null !== (QI = oI[TI]) && void 0 !== QI ? QI : 4
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L499` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L499) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L499)

```diff
-       return null !== (uU = VU[null !== UU && void 0 !== UU ? UU : 10497]) && void 0 !== uU ? uU : 1
+       return null !== (RI = yI[null !== II && void 0 !== II ? II : 10497]) && void 0 !== RI ? RI : 1
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L508` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L508) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L508)

```diff
-       const aU = Float64Array.from(null !== (uU = UU.scale) && void 0 !== uU ? uU : [1, 1, 1]);
+       const QI = Float64Array.from(null !== (RI = II.scale) && void 0 !== RI ? RI : [1, 1, 1]);
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L510-L511` → after: `L510-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L510-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L510-L511) · [Before (L510-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L510-L511)

```diff
-         translation: Float64Array.from(null !== (FU = UU.translation) && void 0 !== FU ? FU : [0, 0, 0]),
-         rotation: Float64Array.from(null !== (tU = UU.rotation) && void 0 !== tU ? tU : [0, 0, 0, 1]),
+         translation: Float64Array.from(null !== (sI = II.translation) && void 0 !== sI ? sI : [0, 0, 0]),
+         rotation: Float64Array.from(null !== (WI = II.rotation) && void 0 !== WI ? WI : [0, 0, 0, 1]),
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L523` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L523) · [Before (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L523)

```diff
-       return (0, zU.d)(aU, 0, tU, 0, FU, 0, gU), uU && (0, zU.q)(gU, uU, 0, gU), gU
+       return (0, jI.b)(QI, 0, WI, 0, sI, 0, TI), RI && (0, jI.k)(TI, RI, 0, TI), TI
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L531` → after: `L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L531) · [Before (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L531)

```diff
-             if (this.parents.has(tU)) throw new SU.h(`/nodes/${uU}: Invalid recursive node hierarchy`);
+             if (this.parents.has(WI)) throw new ZI.l(`/nodes/${RI}: Invalid recursive node hierarchy`);
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L537` → after: `L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L537) · [Before (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L537)

```diff
-                   name: uU ? `${TU(tU)}_primitive${UU.index}` : TU(tU),
+                   name: RI ? `${uI(WI)}_primitive${II.index}` : uI(WI),
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L552` → after: `L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L552) · [Before (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L552)

```diff
-           return null !== (uU = this.own.get(UU)) && void 0 !== uU ? uU : []
+           return null !== (RI = this.own.get(II)) && void 0 !== RI ? RI : []
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L567` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L567) · [Before (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L567)

```diff
-         return null !== (uU = this.parents.get(UU)) && void 0 !== uU ? uU : null
+         return null !== (RI = this.parents.get(II)) && void 0 !== RI ? RI : null
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L583` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L583) · [Before (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L583)

```diff
-         let tU = Fu(uu(uU ? HU : {}), null);
+         let WI = sR(RR(RI ? NI : {}), null);
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L595` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L595) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L595)

```diff
-         return new Map(uU.map((UU => [UU.kind, (0, JU.j)(UU, FU)])))
+         return new Map(RI.map((II => [II.kind, (0, nI.g)(II, sI)])))
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L602` → after: `L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L602) · [Before (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L602)

```diff
-           return `data:${UU}${tU}#image${FU}`
+           return `data:${II}${WI}#image${sI}`
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L642` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L642) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L642)

```diff
-             context: `/textures/${tU}`
+             context: `/textures/${WI}`
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L648` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L648) · [Before (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L648)

```diff
-             coordinatesIndex: null !== (FU = null === aU || void 0 === aU ? void 0 : aU.texCoord) && void 0 !== FU ? FU : 0,
+             coordinatesIndex: null !== (sI = null === QI || void 0 === QI ? void 0 : QI.texCoord) && void 0 !== sI ? sI : 0,
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L683` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L683) · [Before (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L683)

```diff
-             return "string" !== typeof uU ? uU : UU.url.startsWith("data:") ? (0, SU.l)(UU.url) : await (0, SU.p)(UU.url)
+             return "string" !== typeof RI ? RI : II.url.startsWith("data:") ? (0, ZI.w)(II.url) : await (0, ZI.y)(II.url)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L690` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L690) · [Before (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L690)

```diff
-             return !FU.startsWith("file:") && tU ? FU : `${FU}${uU()}/`
+             return !sI.startsWith("file:") && WI ? sI : `${sI}${RI()}/`
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L692` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L692) · [Before (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L692)

```diff
-         return await gU(NU), uU.importedMeshesFiles && (uU.loadingPluginName = "Km", pU && uU.importedMeshesFiles.push(nU.url)), NU
+         return await TI(MI), RI.importedMeshesFiles && (RI.loadingPluginName = "EY", eI && RI.importedMeshesFiles.push(gI.url)), MI
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L697-L699` → after: `L697-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L697-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L697-L699) · [Before (L697-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L697-L699)

```diff
-     var gu = FU(40824),
-       pu = FU(40676),
-       nu = FU(41211);
+     var TR = sI(40654),
+       eR = sI(40513),
+       gR = sI(41073);
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L705-L706` → after: `L705-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L705-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L705-L706) · [Before (L705-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L705-L706)

```diff
-         tL: NU
-       } = (0, gu.c)();
+         VJ: MI
+       } = (0, TR.d)();
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L715` → after: `L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L715) · [Before (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L715)

```diff
-         this.de = UU, this.decode = uU, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
+         this.Uq = II, this.decode = RI, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L723` → after: `L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L723) · [Before (L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L723)

```diff
-         return uU || (uU = this.viewBytes(UU).then((UU => new((0, gu.c)().po)(this.de.uL(), UU, !1))), this.viewBuffers.set(UU.index, uU)), uU
+         return RI || (RI = this.viewBytes(II).then((II => new((0, TR.d)().TA)(this.Uq.iJ(), II, !1))), this.viewBuffers.set(II.index, RI)), RI
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L729` → after: `L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L729) · [Before (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L729)

```diff
-         } = uU, aU = `${UU.index}:${FU}`;
+         } = RI, QI = `${II.index}:${sI}`;
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L733` → after: `L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L733) · [Before (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L733)

```diff
-           gU = pU ? this.viewBuffer(pU).then((UU => this.layoutVertexBuffer(UU, uU))) : Promise.resolve(tU).then((UU => new((0, gu.c)().VertexBuffer)(this.de.uL(), UU, FU, !1))), this.vertexBuffers.set(aU, gU)
+           TI = eI ? this.viewBuffer(eI).then((II => this.layoutVertexBuffer(II, RI))) : Promise.resolve(WI).then((II => new((0, TR.d)().VertexBuffer)(this.Uq.iJ(), II, sI, !1))), this.vertexBuffers.set(QI, TI)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L746-L747` → after: `L746-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L746-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L746-L747) · [Before (L746-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L746-L747)

```diff
-         const NU = this.de.uL();
-         return new((0, gu.c)().VertexBuffer)(NU, UU, FU, !1, void 0, aU, void 0, tU, gU, pU, nU, !0, void 0, !0)
+         const MI = this.Uq.iJ();
+         return new((0, TR.d)().VertexBuffer)(MI, II, sI, !1, void 0, QI, void 0, WI, TI, eI, gI, !0, void 0, !0)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L763` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L763) · [Before (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L763)

```diff
-               throw new SU.h(`${UU}: ${NU instanceof Error?NU.message:String(NU)}`)
+               throw new ZI.l(`${II}: ${MI instanceof Error?MI.message:String(MI)}`)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L768` → after: `L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L768) · [Before (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L768)

```diff
-               nU = new((0, gu.c)().MirroredGeometry)(FU.name, this.de);
+               gI = new((0, TR.d)().MirroredGeometry)(sI.name, this.Uq);
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L777` → after: `L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L777) · [Before (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L777)

```diff
-         const NU = new((0, gu.c)().MirroredGeometry)(FU.name, this.de),
+         const MI = new((0, TR.d)().MirroredGeometry)(sI.name, this.Uq),
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L797-L803` → after: `L797-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L797-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L797-L803) · [Before (L797-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L797-L803)

```diff
-     var ou, Wu = FU(40612),
-       Ku = FU(40392),
-       xu = FU(41226),
-       Lu = FU(40504),
-       eu = FU(40584),
-       bu = FU(2841),
-       qu = FU(40551);
+     var AR, cR = sI(40455),
+       zR = sI(40238),
+       JR = sI(41081),
+       qR = sI(40338),
+       XR = sI(40432),
+       wR = sI(2854),
+       ER = sI(40401);
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L808` → after: `L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L808) · [Before (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L808)

```diff
-         tU = FU.Km = FU.Km || {};
+         WI = sI.EY = sI.EY || {};
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L815` → after: `L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L815) · [Before (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L815)

```diff
-         (FU.Km = FU.Km || {}).extras = uU
+         (sI.EY = sI.EY || {}).extras = RI
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L820` → after: `L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L820) · [Before (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L820)

```diff
-       uU.position = UU.translation ? Ku.tL.FromArray(UU.translation) : Ku.tL.Zero(), uU.rotationQuaternion = UU.rotation ? Ku.Quaternion.FromArray(UU.rotation) : Ku.Quaternion.Identity(), uU.Qo = UU.scale ? Ku.tL.FromArray(UU.scale) : Ku.tL.One()
+       RI.position = II.translation ? zR.VJ.FromArray(II.translation) : zR.VJ.Zero(), RI.rotationQuaternion = II.rotation ? zR.Quaternion.FromArray(II.rotation) : zR.Quaternion.Identity(), RI.KA = II.scale ? zR.VJ.FromArray(II.scale) : zR.VJ.One()
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L824-L826` → after: `L824-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L824-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L824-L826) · [Before (L824-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L824-L826)

```diff
-         if (this.de = UU, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, uU) {
-           const uU = UU.uL(),
-             FU = UU.EY.add((() => {
+         if (this.Uq = II, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, RI) {
+           const RI = II.iJ(),
+             sI = II.aU.add((() => {
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L829` → after: `L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L829) · [Before (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L829)

```diff
-             tU = uU.UL.add((() => {
+             WI = RI.FJ.add((() => {
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L833` → after: `L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L833) · [Before (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L833)

```diff
-             UU.EY.remove(FU), uU.UL.remove(tU)
+             II.aU.remove(sI), RI.FJ.remove(WI)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L843-L847` → after: `L843-L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L843-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L843-L847) · [Before (L843-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L843-L847)

```diff
-           for (const UU of this.meshes) this.de.npU(UU);
-           for (const UU of this.materials) this.de.addMaterial(UU);
-           for (const UU of this.geometries) this.de.addGeometry(UU);
-           for (const UU of this.transformNodes) this.de.addTransformNode(UU);
-           for (const UU of this.textures) this.de.addTexture(UU)
+           for (const II of this.meshes) this.Uq.MeI(II);
+           for (const II of this.materials) this.Uq.addMaterial(II);
+           for (const II of this.geometries) this.Uq.addGeometry(II);
+           for (const II of this.transformNodes) this.Uq.addTransformNode(II);
+           for (const II of this.textures) this.Uq.addTexture(II)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L861` → after: `L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L861) · [Before (L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L861)

```diff
-         this.asset = UU, this.de = uU, this.tree = FU, this.geometryData = aU, this.materials = gU, this.lite = pU, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = tU ? FU : null
+         this.asset = II, this.Uq = RI, this.tree = sI, this.geometryData = QI, this.materials = TI, this.lite = eI, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = WI ? sI : null
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L865` → after: `L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L865) · [Before (L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L865)

```diff
-         const uU = this.de;
+         const RI = this.Uq;
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L875` → after: `L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L875) · [Before (L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L875)

```diff
-         return this.create((() => this.lite ? uU ? (0, xu.e)(this.lite, UU) : (0, xu.r)(this.lite, UU) : uU ? new((0, gu.c)().Mesh)(UU, this.de) : new((0, gu.c)().TransformNode)(UU, this.de)))
+         return this.create((() => this.lite ? RI ? (0, JR.g)(this.lite, II) : (0, JR.n)(this.lite, II) : RI ? new((0, TR.d)().Mesh)(II, this.Uq) : new((0, TR.d)().TransformNode)(II, this.Uq)))
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L880` → after: `L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L880) · [Before (L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L880)

```diff
-         const uU = this.lite ? null : this.de,
+         const RI = this.lite ? null : this.Uq,
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L894` → after: `L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L894) · [Before (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L894)

```diff
-         aU && (aU.QG(!0), gU.meshes.push(aU), gU.rootNodes.push(aU));
+         QI && (QI.lH(!0), TI.meshes.push(QI), TI.rootNodes.push(QI));
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L898` → after: `L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L898) · [Before (L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L898)

```diff
-           for (const uU of null !== (pU = this.nodePrimitives.get(nU.index)) && void 0 !== pU ? pU : []) {
+           for (const RI of null !== (eI = this.nodePrimitives.get(gI.index)) && void 0 !== eI ? eI : []) {
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L908` → after: `L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L908) · [Before (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L908)

```diff
-         this.root = UU, UU.QG(!1), this.de.useRightHandedSystem || iu(HU, UU)
+         this.root = II, II.lH(!1), this.Uq.useRightHandedSystem || xR(NI, II)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L918` → after: `L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L918) · [Before (L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L918)

```diff
-         const FU = `/nodes/${UU.index}`,
+         const sI = `/nodes/${II.index}`,
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L921` → after: `L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L921) · [Before (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L921)

```diff
-             if (Cu(aU, FU), iu(UU, aU), UU.hasCamera && !this.de.useRightHandedSystem) {
+             if (kR(QI, sI), xR(II, QI), II.hasCamera && !this.Uq.useRightHandedSystem) {
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L923` → after: `L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L923) · [Before (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L923)

```diff
-                 Qo: UU
+                 KA: II
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L939` → after: `L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L939) · [Before (L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L939)

```diff
-           tU.push(this.loadMesh(`/meshes/${uU.index}`, UU, uU, aU))
+           WI.push(this.loadMesh(`/meshes/${RI.index}`, II, RI, QI))
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L942` → after: `L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L942) · [Before (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L942)

```diff
-           for (const FU of null !== (uU = this.nodePrimitives.get(UU.index)) && void 0 !== uU ? uU : []) {
+           for (const sI of null !== (RI = this.nodePrimitives.get(II.index)) && void 0 !== RI ? RI : []) {
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L954` → after: `L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L954) · [Before (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L954)

```diff
-           aU.push(this.loadPrimitive(`${UU}/primitives/${tU.index}`, gU, tU, (UU => {
+           QI.push(this.loadPrimitive(`${II}/primitives/${WI.index}`, TI, WI, (II => {
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L962` → after: `L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L962) · [Before (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L962)

```diff
-           for (const uU of FU.primitives) aU.push(this.loadPrimitive(`${UU}/primitives/${uU.index}`, `${gU}_primitive${uU.index}`, uU, (UU => {
+           for (const RI of sI.primitives) QI.push(this.loadPrimitive(`${II}/primitives/${RI.index}`, `${TI}_primitive${RI.index}`, RI, (II => {
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L972` → after: `L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L972) · [Before (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L972)

```diff
-         if (gU.sideOrientation = this.de.useRightHandedSystem ? Lu.c.CounterClockWiseSideOrientation : Lu.c.ClockWiseSideOrientation, aU.push(this.geometryData.load(UU, FU, gU).then((UU => {
+         if (TI.sideOrientation = this.Uq.useRightHandedSystem ? qR.e.CounterClockWiseSideOrientation : qR.e.ClockWiseSideOrientation, QI.push(this.geometryData.load(II, sI, TI).then((II => {
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L976` → after: `L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L976) · [Before (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L976)

```diff
-               gU.replaceModel(tU, Int32Array.of(0, null !== (uU = null === (FU = tU.indexData) || void 0 === FU ? void 0 : FU.length) && void 0 !== uU ? uU : tU.vertexCount, 0, tU.vertexCount))
+               TI.replaceModel(WI, Int32Array.of(0, null !== (RI = null === (sI = WI.indexData) || void 0 === sI ? void 0 : sI.length) && void 0 !== RI ? RI : WI.vertexCount, 0, WI.vertexCount))
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L979` → after: `L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L979) · [Before (L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L979)

```diff
-           const UU = 0 === FU.mode ? Lu.c.PointListDrawMode : Lu.c.TriangleFillMode,
+           const II = 0 === sI.mode ? qR.e.PointListDrawMode : qR.e.TriangleFillMode,
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L989` → after: `L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L989) · [Before (L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L989)

```diff
-         const aU = `${null!==(tU=null===UU||void 0===UU?void 0:UU.index)&&void 0!==tU?tU:"default"}:${uU}`;
+         const QI = `${null!==(WI=null===II||void 0===II?void 0:II.index)&&void 0!==WI?WI:"default"}:${RI}`;
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L994` → after: `L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L994) · [Before (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L994)

```diff
-         const FU = UU ? UU.name || `material${UU.index}` : "__GLTFLoader._default",
+         const sI = II ? II.name || `material${II.index}` : "__GLTFLoader._default",
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L1001` → after: `L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L1001) · [Before (L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L1001)

```diff
-           const pU = (0, qu.d)({
+           const eI = (0, ER.e)({
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L1003` → after: `L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L1003) · [Before (L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L1003)

```diff
-             de: this.de,
+             Uq: this.Uq,
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L1014` → after: `L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L1014) · [Before (L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L1014)

```diff
-           const uU = `/materials/${UU.index}`,
+           const RI = `/materials/${II.index}`,
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L1019` → after: `L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L1019) · [Before (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L1019)

```diff
-             aU._parentContainer = this.container, aU.name = `${FU} (Base Color)`, Cu(aU, `${uU}${UU.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(aU), nU = (0, eu.p)(tU)
+             QI._parentContainer = this.container, QI.name = `${sI} (Base Color)`, kR(QI, `${RI}${II.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(QI), gI = (0, XR.p)(WI)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L1031` → after: `L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L1031) · [Before (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L1031)

```diff
-       Wu.e.dracoDecodes = sU.decodes, Wu.e.dracoWorkersStarted = sU.workersStarted, Wu.e.dracoMostWorkers = sU.mostWorkers
+       cR.d.dracoDecodes = SI.decodes, cR.d.dracoWorkersStarted = SI.workersStarted, cR.d.dracoMostWorkers = SI.mostWorkers
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L1038-L1039` → after: `L1038-L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L1038-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L1038-L1039) · [Before (L1038-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L1038-L1039)

```diff
-           const dU = null === (nU = (0, bu.i)()) || void 0 === nU ? void 0 : nU.Io,
-             AU = null !== dU && void 0 !== dU && dU.iL && uU === dU.vY() ? dU : null,
+           const OI = null === (gI = (0, wR.h)()) || void 0 === gI ? void 0 : gI.dA,
+             lI = null !== OI && void 0 !== OI && OI.Qq && RI === OI.rU() ? OI : null,
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L1041` → after: `L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L1041) · [Before (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L1041)

```diff
-           return await au(UU, uU, FU, aU, tU.d, (UU => (NU = new su(uU, oU), new Gu(UU, uU, NU, oU, new Au(uU, aU), pU, AU).load())), !gU), NU
+           return await QR(II, RI, sI, QI, WI.e, (II => (MI = new SR(RI, AI), new HR(II, RI, MI, AI, new lR(RI, QI), eI, lI).load())), !TI), MI
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L1049` → after: `L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L1049) · [Before (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L1049)

```diff
-         return await au(UU, uU, FU, cU, tU.d, (UU => aU(UU, new Au(uU, cU))))
+         return await QR(II, RI, sI, dI, WI.e, (II => QI(II, new lR(RI, dI))))
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L1059` → after: `L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L1059) · [Before (L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L1059)

```diff
-   39003: UU => {
+   38866: II => {
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L1083` → after: `L1083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L1083) · [Before (L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L1083)

```diff
-   56616: (UU, uU, FU) => {
+   56426: (II, RI, sI) => {
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L1086` → after: `L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/263.js#L1086) · [Before (L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/263.js#L1086)

```diff
-   56609: (UU, uU, FU) => {
+   56421: (II, RI, sI) => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/264.js` (gn1nl.b9ab5dee → 0vgmun.d6cc5321)

- **File**: `bundles/preprod.bloxd.io/chunks/js/264.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42)

#### 1. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/264.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/264.js#L4)

```diff
-   56623: (UU, uU, FU) => {
+   56433: (II, RI, sI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/264.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/264.js#L8)

```diff
-     var tU = FU(39003),
+     var WI = sI(38866),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/264.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/264.js#L12)

```diff
-       return aU()('/*! For license information please see gn1nl.procGen.worker.9372a32b.worker.js.LICENSE.txt */\n(()=>{var UU={61:UU=>{const uU="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,FU=()=>uU.now(),tU=UU=>UU===1/0||(UU=> … [truncated]
+       return QI()('/*! For license information please see 0vgmun.procGen.worker.a06994e4.worker.js.LICENSE.txt */\n(()=>{var II={63:II=>{const RI="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,sI=()=>RI.now(),WI=II=>II===1/0||(II= … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/264.js#L15) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/264.js#L15)

```diff
-   39003: UU => {
+   38866: II => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/265.js` (gn1nl.b9ab5dee → 0vgmun.d6cc5321)

- **File**: `bundles/preprod.bloxd.io/chunks/js/265.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250)

#### 1. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/265.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/265.js#L4)

```diff
-   56634: (UU, uU, FU) => {
+   56443: (II, RI, sI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/265.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/265.js#L8)

```diff
-     var tU = FU(39003),
+     var WI = sI(38866),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/265.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/265.js#L12)

```diff
-       return aU()('(()=>{var UU={16:(UU,uU,FU)=>{UU.exports=FU.p+"static/media/bloxd_wasm_bg.55006735ff757b4e7e83.wasm"},19:(UU,uU,FU)=>{UU.exports=FU.p+"static/media/bloxd_wasm_textures_bg.6a578ca724610693557d.wasm"},12:(UU,uU,FU)=>{UU.exports=FU.p+"static/media/zstdDecodeWorker … [truncated]
+       return QI()('(()=>{var II={21:(II,RI,sI)=>{II.exports=sI.p+"static/media/bloxd_wasm_bg.70a5d0613e9bc7c266bb.wasm"},30:(II,RI,sI)=>{II.exports=sI.p+"static/media/bloxd_wasm_textures_bg.861aae2a2bd43b9cbb42.wasm"},13:(II,RI,sI)=>{II.exports=sI.p+"static/media/zstdDecodeWorker … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/265.js#L15) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/265.js#L15)

```diff
-   39003: UU => {
+   38866: II => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/266.js` (gn1nl.b9ab5dee → 0vgmun.d6cc5321)

- **File**: `bundles/preprod.bloxd.io/chunks/js/266.js` (157 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927)

#### 1. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L4)

```diff
-   39118: (UU, uU, FU) => {
+   38984: (II, RI, sI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L15-L16)

```diff
-       b: () => aU,
-       d: () => tU
+       d: () => QI,
+       f: () => WI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L19)

```diff
-   39359: (UU, uU, FU) => {
+   39232: (II, RI, sI) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L21)

```diff
-       c: () => nU
+       d: () => gI
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L35)

```diff
-   39350: (UU, uU, FU) => {
+   39229: (II, RI, sI) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L39-L41` → after: `L38-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L38-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L38-L40) · [Before (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L39-L41)

```diff
-       h: () => aU,
-       i: () => gU,
-       l: () => AU,
+       f: () => eI,
+       g: () => QI,
+       k: () => TI,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L43-L44` → after: `L42-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L42-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L42-L44) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L43-L44)

```diff
-       q: () => NU,
-       t: () => nU
+       s: () => OI,
+       u: () => MI,
+       v: () => gI
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L46-L47` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L46-L47) · [Before (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L46-L47)

```diff
-     FU(4587);
-     FU(39359);
+     sI(4512);
+     sI(39232);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L65)

```diff
-   39340: (UU, uU, FU) => {
+   39217: (II, RI, sI) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L68-L70` → after: `L68-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L68-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L68-L70) · [Before (L68-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L68-L70)

```diff
-       h: () => eU,
-       j: () => wU,
-       l: () => zU,
+       g: () => XI,
+       k: () => oI,
+       m: () => jI,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L78-L81` → after: `L75-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L75-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L75-L77) · [Before (L78-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L78-L81)

```diff
-       A: () => fU,
-       E: () => PU,
-       G: () => BU,
-       I: () => mU,
+       z: () => EI,
+       D: () => kI,
+       H: () => dI,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L83` → after: `L79-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L79-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L79-L83) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L83)

```diff
-       N: () => IU
+       L: () => pI,
+       P: () => DI,
+       Q: () => aI,
+       S: () => FI,
+       T: () => mI
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L85-L87` → after: `L85-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L85-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L85-L87) · [Before (L85-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L85-L87)

```diff
-     var tU = FU(6432),
-       aU = FU(39343),
-       gU = (FU(39350), FU(10));
+     var WI = sI(6446),
+       QI = sI(39222),
+       TI = (sI(39229), sI(16));
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L90` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L90) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L90)

```diff
-         this.memory = UU, this.access = uU, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new gU.i(0), this.f32 = new gU.e(0), this.u8 = new gU.c(0), this.dataView = new gU.h(new ArrayBuffer(0)), this.refresh()
+         this.memory = II, this.access = RI, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new TI.k(0), this.f32 = new TI.f(0), this.u8 = new TI.e(0), this.dataView = new TI.g(new ArrayBuffer(0)), this.refresh()
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L93` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L93) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L93)

```diff
-         this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, gU.I)(this.memory()), this.u32 = new gU.i(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new gU.e(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new gU.c(this.buffer,  … [truncated]
+         this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, TI.M)(this.memory()), this.u32 = new TI.k(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new TI.f(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new TI.e(this.buffer,  … [truncated]
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L96` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L96) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L96)

```diff
-         (0, gU.I)(this.memory()) !== this.buffer && this.refresh()
+         (0, TI.M)(this.memory()) !== this.buffer && this.refresh()
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L108)

```diff
-         return FU <= this.capacity || FU <= tU.Gc && 0 !== this.access.reserve(FU) && (this.refresh(), FU <= this.capacity)
+         return sI <= this.capacity || sI <= WI.Wc && 0 !== this.access.reserve(sI) && (this.refresh(), sI <= this.capacity)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L112) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L112)

```diff
-         uU > 0 && UU > 0 && (this.ensureViews(), this.u8.copyWithin(0, UU, this.cursor)), this.cursor = uU > 0 ? uU : 0
+         RI > 0 && II > 0 && (this.ensureViews(), this.u8.copyWithin(0, II, this.cursor)), this.cursor = RI > 0 ? RI : 0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L115) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L115)

```diff
-         if (!this.room(tU.tb)) return !1;
+         if (!this.room(WI.ub)) return !1;
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L117` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L117) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L117)

```diff
-         return this.u32[pU] = 65535 & UU | (65535 & uU) << 16, this.f32[pU + 1] = FU, this.f32[pU + 2] = aU, this.u32[pU + 3] = gU >>> 0, this.cursor += tU.tb, !0
+         return this.u32[eI] = 65535 & II | (65535 & RI) << 16, this.f32[eI + 1] = sI, this.f32[eI + 2] = QI, this.u32[eI + 3] = TI >>> 0, this.cursor += WI.ub, !0
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L121` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L121) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L121)

```diff
-           aU = tU.tb + (0, tU.we)(FU);
+           QI = WI.ub + (0, WI.Ge)(sI);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L125-L126` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L125-L126) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L125-L126)

```diff
-         this.u32[pU] = tU.wb.Options, this.u32[pU + 1] = FU, this.u32[pU + 2] = 0, this.u32[pU + 3] = UU >>> 0;
-         const nU = gU + tU.tb;
+         this.u32[eI] = WI.xb.Options, this.u32[eI + 1] = sI, this.u32[eI + 2] = 0, this.u32[eI + 3] = II >>> 0;
+         const gI = TI + WI.ub;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L131-L132` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L131-L132) · [Before (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L131-L132)

```diff
-           NU = tU.Md + (0, tU.we)(nU);
-         if (nU > tU.Jd) return this.dropped++, !1;
+           MI = WI.de + (0, WI.Ge)(gI);
+         if (gI > WI.$d) return this.dropped++, !1;
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L137` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L137) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L137)

```diff
-         const oU = dU + tU.Md;
+         const AI = OI + WI.de;
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L144` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L144) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L144)

```diff
-         return this.writeNet(tU.bc.Frame, UU, uU)
+         return this.writeNet(WI.ic.Frame, II, RI)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L148) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L148)

```diff
-         return this.writeNet(tU.bc.Open, UU, NU(uU))
+         return this.writeNet(WI.ic.Open, II, MI(RI))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L152` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L152) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L152)

```diff
-         return this.writeNet(tU.bc.Close, UU, NU(uU))
+         return this.writeNet(WI.ic.Close, II, MI(RI))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L156-L157` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L156-L157) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L156-L157)

```diff
-           gU = tU.Zb + (0, tU.we)(aU);
-         if (aU > tU.Wb) return this.dropped++, !1;
+           TI = WI.ec + (0, WI.Ge)(QI);
+         if (QI > WI.Yb) return this.dropped++, !1;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L160-L161` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L160-L161) · [Before (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L160-L161)

```diff
-         this.u32[pU >>> 2] = aU, this.u32[1 + (pU >>> 2)] = (0, tU.qe)(UU, uU);
-         const nU = pU + tU.Zb;
+         this.u32[eI >>> 2] = QI, this.u32[1 + (eI >>> 2)] = (0, WI.Ae)(II, RI);
+         const gI = eI + WI.ec;
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L165` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L165) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L165)

```diff
-         const aU = tU.t + (0, tU.we)(FU);
+         const QI = WI.r + (0, WI.Ge)(sI);
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L169` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L169) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L169)

```diff
-         const pU = gU + tU.t;
+         const eI = TI + WI.r;
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L173` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L173) · [Before (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L173)

```diff
-         return this.fits(tU.t + (0, tU.we)(UU), 0)
+         return this.fits(WI.r + (0, WI.Ge)(II), 0)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L176) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L176)

```diff
-         const tU = this.co(UU, uU, FU.byteLength);
+         const WI = this.xA(II, RI, sI.byteLength);
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L183` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L183) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L183)

```diff
-     const nU = new gU.c(0);
+     const gI = new TI.e(0);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L187-L188` → after: `L187-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L187-L188) · [Before (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L187-L188)

```diff
-       const uU = new gU.c(tU.Yb);
-       for (let FU = 0; FU < tU.Yb; FU++) uU[FU] = UU >>> 8 * FU & 255;
+       const RI = new TI.e(WI.ac);
+       for (let sI = 0; sI < WI.ac; sI++) RI[sI] = II >>> 8 * sI & 255;
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L194-L196` → after: `L194-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L194-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L194-L196) · [Before (L194-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L194-L196)

```diff
-           ptr: () => UU.sW(),
-           capacity: () => UU.YpU(),
-           reserve: uU => UU.snU(uU)
+           ptr: () => II.Mc(),
+           capacity: () => II.yeI(),
+           reserve: RI => II.SgI(RI)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L198-L200` → after: `L198-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L198-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L198-L200) · [Before (L198-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L198-L200)

```diff
-           ptr: () => UU.nnU(),
-           capacity: () => UU.pnU(),
-           reserve: uU => UU.GnU(uU)
+           ptr: () => II.MgI(),
+           capacity: () => II.ggI(),
+           reserve: RI => II.HgI(RI)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L202-L204` → after: `L202-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L202-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L202-L204) · [Before (L202-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L202-L204)

```diff
-           ptr: () => UU.VnU(),
-           capacity: () => UU.YnU(),
-           reserve: uU => UU.PnU(uU)
+           ptr: () => II.PgI(),
+           capacity: () => II.ogI(),
+           reserve: RI => II.pgI(RI)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L206-L208` → after: `L206-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L206-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L206-L208) · [Before (L206-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L206-L208)

```diff
-           ptr: () => UU.ZpU(),
-           capacity: () => UU.JpU(),
-           reserve: uU => UU.SpU(uU)
+           ptr: () => II.CeI(),
+           capacity: () => II.ZeI(),
+           reserve: RI => II.LeI(RI)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L215-L219` → after: `L215-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L215-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L215-L219) · [Before (L215-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L215-L219)

```diff
-     var AU = FU(4791),
-       oU = FU(39028),
-       WU = FU(3855),
-       KU = FU(6425),
-       xU = FU(39362);
+     var lI = sI(4689),
+       AI = sI(38888),
+       cI = sI(3826),
+       zI = sI(6439),
+       JI = sI(39238);
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L242) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L242)

```diff
-         if ((0, tU.ke)(FU)) try {
+         if ((0, WI.te)(sI)) try {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L269` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L269) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L269)

```diff
-       return SU.has(UU.site) ? UU.error instanceof WebAssembly.RuntimeError || (0, aU.l)(UU.error) : !kU.has(UU.site) && UU.error instanceof Error
+       return ZI.has(II.site) ? II.error instanceof WebAssembly.RuntimeError || (0, QI.n)(II.error) : !VI.has(II.site) && II.error instanceof Error
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L289` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L289) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L289)

```diff
-       } = UU, pU = gU ? (0, tU.fe)(gU.lastError) : "noFrame", nU = `CORE-${FU===bU?pU:FU}`, NU = null === aU || void 0 === aU ? "" : ` ${(0,oU.m)(aU)}`, dU = {
+       } = II, eI = TI ? (0, WI.qe)(TI.lastError) : "noFrame", gI = `CORE-${sI===wI?eI:sI}`, MI = null === QI || void 0 === QI ? "" : ` ${(0,AI.k)(QI)}`, OI = {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L296)

```diff
-         message: `core ${FU}, last error ${pU};${NU}`,
+         message: `core ${sI}, last error ${eI};${MI}`,
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L323` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L323) · [Before (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L323)

```diff
-           return this.core.HpU(UU)
+           return this.core.aeI(II)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L329` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L329) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L329)

```diff
-         if (this.stopped || this.drawsHeld || !this.writePendingInput()) return tU.Rb.Refused;
+         if (this.stopped || this.drawsHeld || !this.writePendingInput()) return WI.Mb.Refused;
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L331` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L331) · [Before (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L331)

```diff
-           return this.core.xb(UU, this.rings.input.cursor)
+           return this.core.oX(II, this.rings.input.cursor)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L333` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L333) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L333)

```diff
-           return this.crash(eU, uU), tU.Rb.Refused
+           return this.crash(XI, RI), WI.Mb.Refused
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L337` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L337) · [Before (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L337)

```diff
-         if (this.stopped || this.drawsHeld || void 0 === this.core.gnU) return LU;
+         if (this.stopped || this.drawsHeld || void 0 === this.core.egI) return qI;
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L339` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L339) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L339)

```diff
-           return this.core.gnU(UU)
+           return this.core.egI(II)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L358` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L358) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L358)

```diff
-         let WU = tU.M.Fatal;
+         let cI = WI.I.Fatal;
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L365-L366` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L365-L366) · [Before (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L365-L366)

```diff
-           const uU = (oU ? tU.ab.Draws : 0) | (gU ? tU.ab.NetAll : 0) | (GU ? tU.ab.StopForSends : 0);
-           WU = (0, xU.e)((() => {
+           const RI = (AI ? WI.cb.Draws : 0) | (TI ? WI.cb.NetAll : 0) | (HI ? WI.cb.StopForSends : 0);
+           cI = (0, JI.f)((() => {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L368` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L368) · [Before (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L368)

```diff
-             for (; FU === tU.nd && GU;) {
+             for (; sI === WI.Bd && HI;) {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L370-L371` → after: `L370-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L370-L371) · [Before (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L370-L371)

```diff
-               if (iU ??= null === (aU = this.gameHost) || void 0 === aU ? void 0 : aU.takeFault(), void 0 === iU && !this.takeSends(GU)) return tU.M.Fatal;
-               FU = this.core.sb()
+               if (xI ??= null === (QI = this.gameHost) || void 0 === QI ? void 0 : QI.takeFault(), void 0 === xI && !this.takeSends(HI)) return WI.I.Fatal;
+               sI = this.core.Ww()
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L384` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L384) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L384)

```diff
-           cU = yU && !this.stopped && WU === tU.M.Fatal && 0 === this.core.TK(),
+           dI = rI && !this.stopped && cI === WI.I.Fatal && 0 === this.core.iz(),
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L387-L389` → after: `L387-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L387-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L387-L389) · [Before (L387-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L387-L389)

```diff
-             ...null !== (SU = this.lastHeader) && void 0 !== SU ? SU : (0, tU.Ae)(new Uint32Array(tU.gb)),
-             status: tU.M.Fatal,
-             lastError: tU.J.CoreBusy,
+             ...null !== (ZI = this.lastHeader) && void 0 !== ZI ? ZI : (0, WI.Ke)(new Uint32Array(WI.kb)),
+             status: WI.I.Fatal,
+             lastError: WI.G.CoreBusy,
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L391` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L391) · [Before (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L391)

```diff
-           } : null === zU ? null : (0, tU.Ae)(zU);
+           } : null === jI ? null : (0, WI.Ke)(jI);
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L394-L396` → after: `L394-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L394-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L394-L396) · [Before (L394-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L394-L396)

```diff
-         const ZU = null !== JU && WU !== tU.M.Fatal,
-           jU = ZU && null !== zU ? zU[tU.kb.NetInKept] : 0,
-           QU = ZU && jU <= AU && jU % 4 === 0 ? jU : null;
+         const LI = null !== nI && cI !== WI.I.Fatal,
+           CI = LI && null !== jI ? jI[WI.mb.NetInKept] : 0,
+           FI = LI && CI <= lI && CI % 4 === 0 ? CI : null;
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L398-L400` → after: `L398-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L398-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L398-L400) · [Before (L398-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L398-L400)

```diff
-         null !== JU && null !== QU && WU === tU.M.Errors && (null === (rU = (IU = this.handlers).onErrors) || void 0 === rU || rU.call(IU, JU));
-         const kU = null === QU ? XU : this.readEvents(AU);
-         if (nU.consume(AU - (null !== QU && void 0 !== QU ? QU : 0)), this.netKept = null !== QU && void 0 !== QU ? QU : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== sU) return this.crash(eU, void 0 === iU || iU instanceof aU.b ? sU.error : iU), !1;
+         null !== nI && null !== FI && cI === WI.I.Errors && (null === (iI = (mI = this.handlers).onErrors) || void 0 === iI || iI.call(mI, nI));
+         const VI = null === FI ? tI : this.readEvents(lI);
+         if (gI.consume(lI - (null !== FI && void 0 !== FI ? FI : 0)), this.netKept = null !== FI && void 0 !== FI ? FI : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== SI) return this.crash(XI, void 0 === xI || xI instanceof QI.b ? SI.error : xI), !1;
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L403-L405` → after: `L403-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L403-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L403-L405) · [Before (L403-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L403-L405)

```diff
-         const BU = this.headerView()[tU.kb.FrameDraw];
-         if (this.lastFrameKind = (0, KU.e)(oU, BU), WU === tU.M.Fatal) return this.crash(bU, null), !1;
-         if (null === QU) return this.crash(vU, `the core kept ${jU} of ${AU} net-in bytes`), !1;
+         const DI = this.headerView()[WI.mb.FrameDraw];
+         if (this.lastFrameKind = (0, zI.h)(AI, DI), cI === WI.I.Fatal) return this.crash(wI, null), !1;
+         if (null === FI) return this.crash(bI, `the core kept ${CI} of ${lI} net-in bytes`), !1;
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L410` → after: `L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L410) · [Before (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L410)

```diff
-           UU.ptr = uU[tU.kb.EventsPtr], UU.len = uU[tU.kb.EventsLen], UU.net = kU, UU.kind = this.lastFrameKind;
+           II.ptr = RI[WI.mb.EventsPtr], II.len = RI[WI.mb.EventsLen], II.net = VI, II.kind = this.lastFrameKind;
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L460` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L460) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L460)

```diff
-           uU && UU.writeRecord(tU.wb.UiPrefs, 0, uU.nametagCutDistance, 0, (0, tU.Ee)(uU)) && (this.unsentUiPrefs = null);
+           RI && II.writeRecord(WI.xb.UiPrefs, 0, RI.nametagCutDistance, 0, (0, WI.Le)(RI)) && (this.unsentUiPrefs = null);
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L462` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L462) · [Before (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L462)

```diff
-           FU && UU.writeRecord(tU.wb.EnvPrefs, (0, tU.je)(FU), FU.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
+           sI && II.writeRecord(WI.xb.EnvPrefs, (0, WI.se)(sI), sI.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L464` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L464) · [Before (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L464)

```diff
-           aU && UU.writeRecord(tU.wb.Sensitivity, 0, aU.mouse, aU.touch, (0, WU.l)(aU.fovPercent)) && (this.unsentLookPrefs = null);
+           QI && II.writeRecord(WI.xb.Sensitivity, 0, QI.mouse, QI.touch, (0, cI.n)(QI.fovPercent)) && (this.unsentLookPrefs = null);
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L502` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L502) · [Before (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L502)

```diff
-         return !this.isStopped && (uU.byteLength > tU.ec.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
+         return !this.isStopped && (RI.byteLength > WI.pc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L508` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L508) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L508)

```diff
-         return this.callCore("setChunkCap", null, (uU => uU.ZnU(UU)))
+         return this.callCore("setChunkCap", null, (RI => RI.LgI(II)))
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L511` → after: `L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L511) · [Before (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L511)

```diff
-         const uU = this.callCore("shedMemory", null, (uU => uU.fnU(UU)));
+         const RI = this.callCore("shedMemory", null, (RI => RI.YgI(II)));
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L516` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L516) · [Before (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L516)

```diff
-           UU.LnU()
+           II.qgI()
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L520` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L520) · [Before (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L520)

```diff
-         const UU = this.callCore("addDistanceInUse", null, (UU => UU.GpU()));
+         const II = this.callCore("addDistanceInUse", null, (II => II.HeI()));
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L524` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L524) · [Before (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L524)

```diff
-         return this.callCore("setChunkAddDistance", !1, (FU => FU.SnU(UU, uU)))
+         return this.callCore("setChunkAddDistance", !1, (sI => sI.ZgI(II, RI)))
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L527` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L527) · [Before (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L527)

```diff
-         return this.callCore("setGameHost", !1, (uU => (uU.TpU(UU), this.gameHost = UU, !0)))
+         return this.callCore("setGameHost", !1, (RI => (RI.NeI(II), this.gameHost = II, !0)))
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L530` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L530) · [Before (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L530)

```diff
-         return this.callCore("setAntiCheatProbes", !1, (uU => uU.znU(UU)))
+         return this.callCore("setAntiCheatProbes", !1, (RI => RI.jgI(II)))
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L534` → after: `L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L534) · [Before (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L534)

```diff
-           uU.cnU(UU)
+           RI.dgI(II)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L539` → after: `L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L539) · [Before (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L539)

```diff
-           uU.InU(UU)
+           RI.mgI(II)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L544` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L544) · [Before (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L544)

```diff
-           FU.eb(UU, uU)
+           sI.yX(II, RI)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L548` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L548) · [Before (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L548)

```diff
-         return this.callCore(RU, [], (uU => uU.bb(UU)))
+         return this.callCore(fI, [], (RI => RI.hX(II)))
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L551` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L551) · [Before (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L551)

```diff
-         return this.callCore("setTextureLayers", !1, (uU => uU.RnU(UU)))
+         return this.callCore("setTextureLayers", !1, (RI => RI.fgI(II)))
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L559` → after: `L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L559) · [Before (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L559)

```diff
-         return this.callCore("setBlockColours", !1, (UU => UU.fgU(uU, FU, tU)))
+         return this.callCore("setBlockColours", !1, (II => II.UTI(RI, sI, WI)))
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L562` → after: `L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L562) · [Before (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L562)

```diff
-         return this.callCore(fU, [], (UU => UU.wnU()))
+         return this.callCore(YI, [], (II => II.agI()))
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L565` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L565) · [Before (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L565)

```diff
-         return this.callCore(fU, !1, (aU => aU.XnU(UU, FU, uU, tU)))
+         return this.callCore(YI, !1, (QI => QI.tgI(II, sI, RI, WI)))
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L570` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L570) · [Before (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L570)

```diff
-           return null !== (nU = null === (NU = pU.BnU) || void 0 === NU ? void 0 : NU.call(pU, UU, uU, FU, tU, aU, gU)) && void 0 !== nU && nU
+           return null !== (gI = null === (MI = eI.DgI) || void 0 === MI ? void 0 : MI.call(eI, II, RI, sI, WI, QI, TI)) && void 0 !== gI && gI
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L574` → after: `L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L574) · [Before (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L574)

```diff
-         uU !== TU.Joined && (0, AU.e)(this.webGpu) || this.callCore(OU, void 0, (FU => {
+         RI !== uI.Joined && (0, lI.h)(this.webGpu) || this.callCore(GI, void 0, (sI => {
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L576` → after: `L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L576) · [Before (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L576)

```diff
-           null === (tU = FU.OpU) || void 0 === tU || tU.call(FU, UU, uU)
+           null === (WI = sI.ueI) || void 0 === WI || WI.call(sI, II, RI)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L582` → after: `L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L582) · [Before (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L582)

```diff
-           return null !== (uU = null === (FU = UU.OgU) || void 0 === FU ? void 0 : FU.call(UU)) && void 0 !== uU ? uU : null
+           return null !== (RI = null === (sI = II.uTI) || void 0 === sI ? void 0 : sI.call(II)) && void 0 !== RI ? RI : null
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L588` → after: `L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L588) · [Before (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L588)

```diff
-           return null !== (uU = null === (FU = UU.lnU) || void 0 === FU ? void 0 : FU.call(UU)) && void 0 !== uU ? uU : null
+           return null !== (RI = null === (sI = II.UgI) || void 0 === sI ? void 0 : sI.call(II)) && void 0 !== RI ? RI : null
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L594` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L594) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L594)

```diff
-           null === (pU = gU.MnU) || void 0 === pU || pU.call(gU, UU, uU, FU, tU, aU)
+           null === (eI = TI.BgI) || void 0 === eI || eI.call(TI, II, RI, sI, WI, QI)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L600` → after: `L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L600) · [Before (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L600)

```diff
-           return null !== (uU = null === (FU = UU.HnU) || void 0 === FU ? void 0 : FU.call(UU)) && void 0 !== uU ? uU : []
+           return null !== (RI = null === (sI = II.ugI) || void 0 === sI ? void 0 : sI.call(II)) && void 0 !== RI ? RI : []
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L606` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L606) · [Before (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L606)

```diff
-           return null !== (uU = null === (FU = UU.TnU) || void 0 === FU ? void 0 : FU.call(UU)) && void 0 !== uU ? uU : null
+           return null !== (RI = null === (sI = II.GgI) || void 0 === sI ? void 0 : sI.call(II)) && void 0 !== RI ? RI : null
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L620-L621` → after: `L620-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L620-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L620-L621) · [Before (L620-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L620-L621)

```diff
-           FU = uU[tU.kb.EventsPtr],
-           aU = uU[tU.kb.EventsLen];
+           sI = RI[WI.mb.EventsPtr],
+           QI = RI[WI.mb.EventsLen];
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L625` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L625) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L625)

```diff
-         if (FU % 4 !== 0 || FU + aU > pU.byteLength) return this.crash(MU, `events of ${aU} bytes at ${FU} outside ${pU.byteLength} bytes of memory`), XU;
+         if (sI % 4 !== 0 || sI + QI > eI.byteLength) return this.crash(BI, `events of ${QI} bytes at ${sI} outside ${eI.byteLength} bytes of memory`), tI;
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L631` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L631) · [Before (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L631)

```diff
-           const UU = AU + tU.W,
+           const II = lI + WI.V,
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L634` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L634) · [Before (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L634)

```diff
-           if (uU < 0 || NU > aU - UU) return this.crash(MU, `event record at ${AU} overruns its ${aU} bytes`), XU;
+           if (RI < 0 || MI > QI - II) return this.crash(BI, `event record at ${lI} overruns its ${QI} bytes`), tI;
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L637-L640` → after: `L637-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L637-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L637-L640) · [Before (L637-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L637-L640)

```diff
-           if (yU === tU.X.RawMessage) {
-             const UU = NU >= tU.Kc.BYTES ? 65535 & cU(1) : -1,
-               uU = UU === tU.Kc.STRING_TYPE,
-               FU = NU === (uU ? tU.Kc.STRING_TYPE_BYTES : tU.Kc.BYTES) ? dU(cU(2), cU(3)) : null,
+           if (rI === WI.W.RawMessage) {
+             const II = MI >= WI._c.BYTES ? 65535 & dI(1) : -1,
+               RI = II === WI._c.STRING_TYPE,
+               sI = MI === (RI ? WI._c.STRING_TYPE_BYTES : WI._c.BYTES) ? OI(dI(2), dI(3)) : null,
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L642` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L642) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L642)

```diff
-             if (!FU || uU && !aU) return this.crash(MU, `RawMessage at ${AU} of ${NU} bytes names bytes outside net-in`), XU;
+             if (!sI || RI && !QI) return this.crash(BI, `RawMessage at ${lI} of ${MI} bytes names bytes outside net-in`), tI;
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L646` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L646) · [Before (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L646)

```diff
-               QN: UU,
+               BM: II,
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L651` → after: `L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L651) · [Before (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L651)

```diff
-           } else if (yU === tU.X.CoreErrors) {
+           } else if (rI === WI.W.CoreErrors) {
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L654` → after: `L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L654) · [Before (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L654)

```diff
-             if (UU < 0 || UU > tU.G.PAIRS_MAX || NU !== 4 * (tU.G.FIXED_WORDS + tU.G.PAIR_WORDS * UU)) return this.crash(MU, `CoreErrors at ${AU} of ${NU} bytes`), XU;
+             if (II < 0 || II > WI.F.PAIRS_MAX || MI !== 4 * (WI.F.FIXED_WORDS + WI.F.PAIR_WORDS * II)) return this.crash(BI, `CoreErrors at ${lI} of ${MI} bytes`), tI;
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L661` → after: `L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L661) · [Before (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L661)

```diff
-           } else if (yU === tU.X.RenderReload) {
+           } else if (rI === WI.W.RenderReload) {
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L663` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L663) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L663)

```diff
-             if (NU !== tU._c.BYTES) return this.crash(MU, `RenderReload at ${AU} of ${NU} bytes`), XU;
+             if (MI !== WI.jd.BYTES) return this.crash(BI, `RenderReload at ${lI} of ${MI} bytes`), tI;
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L665` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L665) · [Before (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L665)

```diff
-           } else if (yU === tU.X.JoinPreloadEnded) {
+           } else if (rI === WI.W.JoinPreloadEnded) {
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L667` → after: `L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L667) · [Before (L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L667)

```diff
-             if (NU !== tU.Bb.BYTES) return this.crash(MU, `JoinPreloadEnded at ${AU} of ${NU} bytes`), XU;
+             if (MI !== WI.zb.BYTES) return this.crash(BI, `JoinPreloadEnded at ${lI} of ${MI} bytes`), tI;
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L669-L673` → after: `L669-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L669-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L669-L673) · [Before (L669-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L669-L673)

```diff
-               chunks: cU(tU.Bb.CHUNKS),
-               bytes: cU(tU.Bb.BYTES_HELD),
-               asked: cU(tU.Bb.ASKED),
-               replaced: cU(tU.Bb.REPLACED),
-               dropped: cU(tU.Bb.DROPPED)
+               chunks: dI(WI.zb.CHUNKS),
+               bytes: dI(WI.zb.BYTES_HELD),
+               asked: dI(WI.zb.ASKED),
+               replaced: dI(WI.zb.REPLACED),
+               dropped: dI(WI.zb.DROPPED)
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L675` → after: `L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L675) · [Before (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L675)

```diff
-           } else if (yU === tU.X.Images) {
+           } else if (rI === WI.W.Images) {
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L678` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L678) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L678)

```diff
-           } else if (yU === tU.X.ModelRequests)
+           } else if (rI === WI.W.ModelRequests)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L682` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L682) · [Before (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L682)

```diff
-             } else if (yU === tU.X.ModelTaken) {
+             } else if (rI === WI.W.ModelTaken) {
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L684` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L684) · [Before (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L684)

```diff
-               if (NU < 4) return this.crash(MU, `ModelTaken at ${AU} of ${NU} bytes`), XU;
+               if (MI < 4) return this.crash(BI, `ModelTaken at ${lI} of ${MI} bytes`), tI;
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L688` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L688) · [Before (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L688)

```diff
-             } else if (yU === tU.X.TerrainTexturesWanted) {
+             } else if (rI === WI.W.TerrainTexturesWanted) {
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L690` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L690) · [Before (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L690)

```diff
-             if (0 !== NU) return this.crash(MU, `TerrainTexturesWanted at ${AU} of ${NU} bytes`), XU;
+             if (0 !== MI) return this.crash(BI, `TerrainTexturesWanted at ${lI} of ${MI} bytes`), tI;
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L692` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L692) · [Before (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L692)

```diff
-           } else if (yU === tU.X.KeepAliveDue) {
+           } else if (rI === WI.W.KeepAliveDue) {
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L694` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/36262400732f5ad193687cb55737d9111310d2b9...build/preprod.bloxd.io/0vgmun.d6cc5321#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/0vgmun.d6cc5321/bundles/preprod.bloxd.io/chunks/js/266.js#L694) · [Before (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/36262400732f5ad193687cb55737d9111310d2b9/bundles/preprod.bloxd.io/chunks/js/266.js#L694)

```diff
-             if (NU > tU.Cb) return this.crash(MU, `KeepAliveDue at ${AU} of ${NU} bytes`), XU;
+             if (MI > WI.Ab) return this.crash(BI, `KeepAliveDue at ${lI} of ${MI} bytes`), tI;
```
