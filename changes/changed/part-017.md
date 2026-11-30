# Changed — Bundle Modifications Report (Part 017 / 073)

- **Updated at**: `2026-12-01T00:58 JST`
- **Part**: `17 / 73` (**309** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 016](part-016.md) · [Part 018 →](part-018.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/298.js` (rsoc6a.fa9d956b → u1vbvt.471173eb · continued)

- **File**: `bundles/bloxd.io/chunks/js/298.js` (173 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89)

#### 39. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L443-L444` → after: `L177-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L177-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L177-L178) · [Before (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L443-L444)

```diff
-         set opStencilFail(XX) {
-           this._opStencilFail = XX
+         set is3D(CC) {
+           this._texture && (this._texture.is3D = CC)
```

#### 40. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L446-L447` → after: `L180-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L180-L181) · [Before (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L446-L447)

```diff
-         get opDepthFail() {
-           return this._opDepthFail
+         get is2DArray() {
+           return !!this._texture && this._texture.is2DArray
```

#### 41. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L449-L450` → after: `L183-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L183-L184) · [Before (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L449-L450)

```diff
-         set opDepthFail(XX) {
-           this._opDepthFail = XX
+         set is2DArray(CC) {
+           this._texture && (this._texture.is2DArray = CC)
```

#### 42. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L452-L453` → after: `L186-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L186-L187) · [Before (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L452-L453)

```diff
-         get opStencilDepthPass() {
-           return this._opStencilDepthPass
+         get gammaSpace() {
+           return this._texture ? (null === this._texture._gammaSpace && (this._texture._gammaSpace = this._gammaSpace), this._texture._gammaSpace && !this._texture._useSRGBBuffer) : this._gammaSpace
```

#### 43. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L455-L456` → after: `L189-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L189-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L189-L206) · [Before (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L455-L456)

```diff
-         set opStencilDepthPass(XX) {
-           this._opStencilDepthPass = XX
+         set gammaSpace(CC) {
+           if (this._texture) {
+             if (this._texture._gammaSpace === CC) return;
+             this._texture._gammaSpace = CC
+           } else {
+             if (this._gammaSpace === CC) return;
+             this._gammaSpace = CC
+           }
+           this.YV()?.markAllMaterialsAsDirty(1, (CC => CC.hasTexture(this)))
+         }
+         get isRGBD() {
+           return null != this._texture && this._texture._isRGBD
+         }
+         set isRGBD(CC) {
+           CC !== this.isRGBD && (this._texture && (this._texture._isRGBD = CC), this.YV()?.markAllMaterialsAsDirty(1, (CC => CC.hasTexture(this))))
+         }
+ ... (2 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L458-L459` → after: `L208-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L208-L209) · [Before (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L458-L459)

```diff
-         get backOpStencilFail() {
-           return this._backOpStencilFail
+         get lodGenerationOffset() {
+           return this._texture ? this._texture._lodGenerationOffset : 0
```

#### 45. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L461-L462` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L211-L212) · [Before (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L461-L462)

```diff
-         set backOpStencilFail(XX) {
-           this._backOpStencilFail = XX
+         set lodGenerationOffset(CC) {
+           this._texture && (this._texture._lodGenerationOffset = CC)
```

#### 46. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L464-L465` → after: `L214-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L214-L215) · [Before (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L464-L465)

```diff
-         get backOpDepthFail() {
-           return this._backOpDepthFail
+         get lodGenerationScale() {
+           return this._texture ? this._texture._lodGenerationScale : 0
```

#### 47. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L467-L468` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L217-L218) · [Before (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L467-L468)

```diff
-         set backOpDepthFail(XX) {
-           this._backOpDepthFail = XX
+         set lodGenerationScale(CC) {
+           this._texture && (this._texture._lodGenerationScale = CC)
```

#### 48. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L470-L471` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L220-L221) · [Before (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L470-L471)

```diff
-         get backOpStencilDepthPass() {
-           return this._backOpStencilDepthPass
+         get linearSpecularLOD() {
+           return !!this._texture && this._texture._linearSpecularLOD
```

#### 49. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L473-L474` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L223-L224) · [Before (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L473-L474)

```diff
-         set backOpStencilDepthPass(XX) {
-           this._backOpStencilDepthPass = XX
+         set linearSpecularLOD(CC) {
+           this._texture && (this._texture._linearSpecularLOD = CC)
```

#### 50. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L476-L477` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L226-L227) · [Before (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L476-L477)

```diff
-         get mask() {
-           return this._mask
+         get irradianceTexture() {
+           return this._texture ? this._texture._irradianceTexture : null
```

#### 51. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L479-L480` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L229-L230) · [Before (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L479-L480)

```diff
-         set mask(XX) {
-           this._mask = XX
+         set irradianceTexture(CC) {
+           this._texture && (this._texture._irradianceTexture = CC)
```

#### 52. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L482-L483` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L232-L233) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L482-L483)

```diff
-         get enabled() {
-           return this._enabled
+         get uid() {
+           return this._uid || (this._uid = (0, LC.e)()), this._uid
```

#### 53. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L485-L486` → after: `L235-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L235-L236) · [Before (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L485-L486)

```diff
-         set enabled(XX) {
-           this._enabled = XX
+         toString() {
+           return this.name
```

#### 54. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L489` → after: `L239-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L239-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L239-L258) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L489)

```diff
-           return "MaterialStencilState"
+           return "BaseTexture"
+         }
+         set onDispose(CC) {
+           this._onDisposeObserver && this.DH.remove(this._onDisposeObserver), this._onDisposeObserver = this.DH.add(CC)
+         }
+         get isBlocking() {
+           return !0
+         }
+         get loadingError() {
+           return this._loadingError
+         }
+         get errorObject() {
+           return this._errorObject
+         }
+         constructor(DC) {
+           let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+ ... (4 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L491-L492` → after: `L260-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L260-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L260-L364) · [Before (L491-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L491-L492)

```diff
-         copyTo(XX) {
-           PX.d.Clone((() => XX), this)
+         _getEngine() {
+           return this._engine
+         }
+         getTextureMatrix() {
+           return AC.d.IdentityReadOnly
+         }
+         getReflectionTextureMatrix() {
+           return AC.d.IdentityReadOnly
+         }
+         getRefractionTextureMatrix() {
+           return this.getReflectionTextureMatrix()
+         }
+         isReadyOrNotBlocking() {
+           return !this.isBlocking || this.isReady() || this.loadingError
+         }
+         scale(CC) {}
+ ... (89 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L495` → after: `L367-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L367-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L367-L384) · [Before (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L495)

```diff
-           return PX.d.Serialize(this)
+           let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+           if (!this.name && !CC) return null;
+           const DC = hC.e.Serialize(this);
+           return hC.e.AppendSerializedAnimations(this, DC), DC
+         }
+         static WhenAllReady(CC, DC) {
+           let lC = CC.length;
+           if (0 !== lC)
+             for (let oC = 0; oC < CC.length; oC++) {
+               const aC = CC[oC];
+               if (aC.isReady()) 0 === --lC && DC();
+               else {
+                 const CC = aC.onLoadObservable;
+                 CC ? CC.addOnce((() => {
+                   0 === --lC && DC()
+                 })) : 0 === --lC && DC()
+ ... (2 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L497-L498` → after: `L386-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L386-L387) · [Before (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L497-L498)

```diff
-         parse(XX, RX, CX) {
-           PX.d.Parse((() => this), XX, RX, CX)
+         static _IsScene(CC) {
+           return "Scene" === CC.getClassName()
```

#### 58. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L501-L502` → after: `L390-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L390-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L390-L391) · [Before (L501-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L501-L502)

```diff
-         const PX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         RX = [(0, aX.H)()], CX = [(0, aX.H)()], nX = [(0, aX.H)()], AX = [(0, aX.H)()], oX = [(0, aX.H)()], iX = [(0, aX.H)()], LX = [(0, aX.H)()], cX = [(0, aX.H)()], dX = [(0, aX.H)()], hX = [(0, aX.H)()], GX = [(0, aX.H)()], NX = [(0, aX.H)()], (0, fX.j)(XX, null, RX, {
+         const PC = "function" === typeof Symbol && Symbol.metadata ? Object.create(IC[Symbol.metadata] ?? null) : void 0;
+         DC = [(0, aC.J)()], lC = [(0, aC.J)()], vC = [(0, aC.J)()], cC = [(0, aC.J)()], kC = [(0, aC.J)("hasAlpha")], QC = [(0, aC.J)("getAlphaFromRGB")], rC = [(0, aC.J)()], yC = [(0, aC.J)("coordinatesIndex")], iC = [(0, aC.J)()], XC = [(0, aC.J)("coordinatesMode")], RC = [(0,  … [truncated]
```

#### 59. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L504` → after: `L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L393) · [Before (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L504)

```diff
-           name: "func",
+           name: "wrapU",
```

#### 60. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L508-L509` → after: `L397-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L397-L398) · [Before (L508-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L508-L509)

```diff
-             has: XX => "func" in XX,
-             get: XX => XX.func
+             has: CC => "wrapU" in CC,
+             get: CC => CC.wrapU
```

#### 61. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L512` → after: `L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L401) · [Before (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L512)

```diff
-         }, null, eX), (0, fX.j)(XX, null, CX, {
+         }, null, eC), (0, oC.g)(CC, null, EC, {
```

#### 62. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L514` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L403) · [Before (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L514)

```diff
-           name: "backFunc",
+           name: "wrapV",
```

#### 63. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L518-L519` → after: `L407-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L407-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L407-L408) · [Before (L518-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L518-L519)

```diff
-             has: XX => "backFunc" in XX,
-             get: XX => XX.backFunc
+             has: CC => "wrapV" in CC,
+             get: CC => CC.wrapV
```

#### 64. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L522` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L411) · [Before (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L522)

```diff
-         }, null, eX), (0, fX.j)(XX, null, nX, {
+         }, null, eC), (0, oC.g)(CC, null, wC, {
```

#### 65. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L524` → after: `L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L413) · [Before (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L524)

```diff
-           name: "funcRef",
+           name: "isCube",
```

#### 66. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L528-L529` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L417-L418) · [Before (L528-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L528-L529)

```diff
-             has: XX => "funcRef" in XX,
-             get: XX => XX.funcRef
+             has: CC => "isCube" in CC,
+             get: CC => CC.isCube
```

#### 67. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L532` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L421) · [Before (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L532)

```diff
-         }, null, eX), (0, fX.j)(XX, null, AX, {
+         }, null, eC), (0, oC.g)(CC, null, uC, {
```

#### 68. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L534` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L423) · [Before (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L534)

```diff
-           name: "funcMask",
+           name: "is3D",
```

#### 69. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L538-L539` → after: `L427-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L427-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L427-L428) · [Before (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L538-L539)

```diff
-             has: XX => "funcMask" in XX,
-             get: XX => XX.funcMask
+             has: CC => "is3D" in CC,
+             get: CC => CC.is3D
```

#### 70. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L542` → after: `L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L431) · [Before (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L542)

```diff
-         }, null, eX), (0, fX.j)(XX, null, oX, {
+         }, null, eC), (0, oC.g)(CC, null, jC, {
```

#### 71. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L544` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L433) · [Before (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L544)

```diff
-           name: "opStencilFail",
+           name: "is2DArray",
```

#### 72. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L548-L549` → after: `L437-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L437-L438) · [Before (L548-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L548-L549)

```diff
-             has: XX => "opStencilFail" in XX,
-             get: XX => XX.opStencilFail
+             has: CC => "is2DArray" in CC,
+             get: CC => CC.is2DArray
```

#### 73. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L552` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L441) · [Before (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L552)

```diff
-         }, null, eX), (0, fX.j)(XX, null, iX, {
+         }, null, eC), (0, oC.g)(CC, null, SC, {
```

#### 74. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L554` → after: `L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L443) · [Before (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L554)

```diff
-           name: "opDepthFail",
+           name: "gammaSpace",
```

#### 75. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L558-L559` → after: `L447-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L447-L448) · [Before (L558-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L558-L559)

```diff
-             has: XX => "opDepthFail" in XX,
-             get: XX => XX.opDepthFail
+             has: CC => "gammaSpace" in CC,
+             get: CC => CC.gammaSpace
```

#### 76. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L562` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L451) · [Before (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L562)

```diff
-         }, null, eX), (0, fX.j)(XX, null, LX, {
+         }, null, eC), (0, oC.g)(CC, null, ZC, {
```

#### 77. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L564` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L453) · [Before (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L564)

```diff
-           name: "opStencilDepthPass",
+           name: "lodGenerationOffset",
```

#### 78. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L568-L569` → after: `L457-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L457-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L457-L458) · [Before (L568-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L568-L569)

```diff
-             has: XX => "opStencilDepthPass" in XX,
-             get: XX => XX.opStencilDepthPass
+             has: CC => "lodGenerationOffset" in CC,
+             get: CC => CC.lodGenerationOffset
```

#### 79. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L572` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L461) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L572)

```diff
-         }, null, eX), (0, fX.j)(XX, null, cX, {
+         }, null, eC), (0, oC.g)(CC, null, UC, {
```

#### 80. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L574` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L463) · [Before (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L574)

```diff
-           name: "backOpStencilFail",
+           name: "lodGenerationScale",
```

#### 81. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L578-L579` → after: `L467-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L467-L468) · [Before (L578-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L578-L579)

```diff
-             has: XX => "backOpStencilFail" in XX,
-             get: XX => XX.backOpStencilFail
+             has: CC => "lodGenerationScale" in CC,
+             get: CC => CC.lodGenerationScale
```

#### 82. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L582` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L471) · [Before (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L582)

```diff
-         }, null, eX), (0, fX.j)(XX, null, dX, {
+         }, null, eC), (0, oC.g)(CC, null, TC, {
```

#### 83. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L584` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L473) · [Before (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L584)

```diff
-           name: "backOpDepthFail",
+           name: "linearSpecularLOD",
```

#### 84. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L588-L589` → after: `L477-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L477-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L477-L478) · [Before (L588-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L588-L589)

```diff
-             has: XX => "backOpDepthFail" in XX,
-             get: XX => XX.backOpDepthFail
+             has: CC => "linearSpecularLOD" in CC,
+             get: CC => CC.linearSpecularLOD
```

#### 85. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L592` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L481) · [Before (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L592)

```diff
-         }, null, eX), (0, fX.j)(XX, null, hX, {
+         }, null, eC), (0, oC.g)(CC, null, dC, {
```

#### 86. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L594` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L483) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L594)

```diff
-           name: "backOpStencilDepthPass",
+           name: "irradianceTexture",
```

#### 87. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L598-L599` → after: `L487-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L487-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L487-L488) · [Before (L598-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L598-L599)

```diff
-             has: XX => "backOpStencilDepthPass" in XX,
-             get: XX => XX.backOpStencilDepthPass
+             has: CC => "irradianceTexture" in CC,
+             get: CC => CC.irradianceTexture
```

#### 88. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L602-L604` → after: `L491-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L491-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L491-L493) · [Before (L602-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L602-L604)

```diff
-         }, null, eX), (0, fX.j)(XX, null, GX, {
-           kind: "getter",
-           name: "mask",
+         }, null, eC), (0, oC.g)(null, null, DC, {
+           kind: "field",
+           name: "uniqueId",
```

#### 89. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L608-L609` → after: `L497-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L497-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L497-L501) · [Before (L608-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L608-L609)

```diff
-             has: XX => "mask" in XX,
-             get: XX => XX.mask
+             has: CC => "uniqueId" in CC,
+             get: CC => CC.uniqueId,
+             set: (CC, DC) => {
+               CC.uniqueId = DC
+             }
```

#### 90. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L612-L614` → after: `L504-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L504-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L504-L506) · [Before (L612-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L612-L614)

```diff
-         }, null, eX), (0, fX.j)(XX, null, NX, {
-           kind: "getter",
-           name: "enabled",
+         }, qC, tC), (0, oC.g)(null, null, lC, {
+           kind: "field",
+           name: "name",
```

#### 91. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L618-L619` → after: `L510-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L510-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L510-L514) · [Before (L618-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L618-L619)

```diff
-             has: XX => "enabled" in XX,
-             get: XX => XX.enabled
+             has: CC => "name" in CC,
+             get: CC => CC.name,
+             set: (CC, DC) => {
+               CC.name = DC
+             }
```

#### 92. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L622-L1244` → after: `L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L517) · [Before (L622-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L622-L1244)

```diff
-         }, null, eX), PX && Object.defineProperty(XX, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: PX
-         })
-       })(), XX
-     })();
-     var NX = CX(42297),
-       eX = CX(41894),
-       bX = CX(41861);
-     let QX = (() => {
-       var XX;
-       let RX, CX, bX, QX, TX, uX, jX, SX, zX, WX, ZX, JX, pX, BX, VX, MX, UX, FX, xX, yX, kX, mX, vX, KX, qX, lX, YX, DX, IX, wX = [],
-         HX = [],
-         sX = [],
- ... (607 more removed lines; see GitHub link above)
+         }, FC, JC), (0, oC.g)(null, null, vC, {
```

#### 93. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1246` → after: `L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L519) · [Before (L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1246)

```diff
-           name: "name",
+           name: "displayName",
```

#### 94. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1250-L1251` → after: `L523-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L523-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L523-L524) · [Before (L1250-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1250-L1251)

```diff
-             has: XX => "name" in XX,
-             get: XX => XX.name,
+             has: CC => "displayName" in CC,
+             get: CC => CC.displayName,
```

#### 95. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1253` → after: `L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L526) · [Before (L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1253)

```diff
-               XX.name = RX
+               CC.displayName = DC
```

#### 96. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1257` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L530) · [Before (L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1257)

```diff
-         }, EX, tX), (0, fX.j)(null, null, QX, {
+         }, OC, VC), (0, oC.g)(null, null, cC, {
```

#### 97. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1270-L1400` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L543) · [Before (L1270-L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1270-L1400)

```diff
-         }, rX, XR), (0, fX.j)(null, null, TX, {
-           kind: "field",
-           name: "checkReadyOnEveryCall",
-           static: !1,
-           private: !1,
-           access: {
-             has: XX => "checkReadyOnEveryCall" in XX,
-             get: XX => XX.checkReadyOnEveryCall,
-             set: (XX, RX) => {
-               XX.checkReadyOnEveryCall = RX
-             }
-           },
-           metadata: nX
-         }, RR, CR), (0, fX.j)(null, null, uX, {
-           kind: "field",
-           name: "checkReadyOnlyOnce",
- ... (115 more removed lines; see GitHub link above)
+         }, HC, WC), (0, oC.g)(null, null, kC, {
```

#### 98. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1402` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L545) · [Before (L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1402)

```diff
-           name: "_needDepthPrePass",
+           name: "_hasAlpha",
```

#### 99. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1406-L1407` → after: `L549-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L549-L550) · [Before (L1406-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1406-L1407)

```diff
-             has: XX => "_needDepthPrePass" in XX,
-             get: XX => XX._needDepthPrePass,
+             has: CC => "_hasAlpha" in CC,
+             get: CC => CC._hasAlpha,
```

#### 100. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1409` → after: `L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L552) · [Before (L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1409)

```diff
-               XX._needDepthPrePass = RX
+               CC._hasAlpha = DC
```

#### 101. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1413` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L556) · [Before (L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1413)

```diff
-         }, jR, SR), (0, fX.j)(null, null, MX, {
+         }, mC, fC), (0, oC.g)(null, null, QC, {
```

#### 102. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1415` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L558) · [Before (L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1415)

```diff
-           name: "disableDepthWrite",
+           name: "_getAlphaFromRGB",
```

#### 103. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1419-L1420` → after: `L562-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L562-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L562-L563) · [Before (L1419-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1419-L1420)

```diff
-             has: XX => "disableDepthWrite" in XX,
-             get: XX => XX.disableDepthWrite,
+             has: CC => "_getAlphaFromRGB" in CC,
+             get: CC => CC._getAlphaFromRGB,
```

#### 104. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1422` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L565) · [Before (L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1422)

```diff
-               XX.disableDepthWrite = RX
+               CC._getAlphaFromRGB = DC
```

#### 105. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1426` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L569) · [Before (L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1426)

```diff
-         }, zR, WR), (0, fX.j)(null, null, UX, {
+         }, GC, gC), (0, oC.g)(null, null, rC, {
```

#### 106. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1428` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L571) · [Before (L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1428)

```diff
-           name: "disableColorWrite",
+           name: "level",
```

#### 107. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1432-L1433` → after: `L575-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L575-L576) · [Before (L1432-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1432-L1433)

```diff
-             has: XX => "disableColorWrite" in XX,
-             get: XX => XX.disableColorWrite,
+             has: CC => "level" in CC,
+             get: CC => CC.level,
```

#### 108. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1435` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L578) · [Before (L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1435)

```diff
-               XX.disableColorWrite = RX
+               CC.level = DC
```

#### 109. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1439` → after: `L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L582) · [Before (L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1439)

```diff
-         }, ZR, JR), (0, fX.j)(null, null, FX, {
+         }, zC, YC), (0, oC.g)(null, null, yC, {
```

#### 110. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1441` → after: `L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L584) · [Before (L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1441)

```diff
-           name: "forceDepthWrite",
+           name: "_coordinatesIndex",
```

#### 111. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1445-L1446` → after: `L588-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L588-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L588-L589) · [Before (L1445-L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1445-L1446)

```diff
-             has: XX => "forceDepthWrite" in XX,
-             get: XX => XX.forceDepthWrite,
+             has: CC => "_coordinatesIndex" in CC,
+             get: CC => CC._coordinatesIndex,
```

#### 112. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1448` → after: `L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L591) · [Before (L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1448)

```diff
-               XX.forceDepthWrite = RX
+               CC._coordinatesIndex = DC
```

#### 113. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1452` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L595) · [Before (L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1452)

```diff
-         }, pR, BR), (0, fX.j)(null, null, xX, {
+         }, NC, pC), (0, oC.g)(null, null, iC, {
```

#### 114. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1454` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L597) · [Before (L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1454)

```diff
-           name: "depthFunction",
+           name: "optimizeUVAllocation",
```

#### 115. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1458-L1459` → after: `L601-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L601-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L601-L602) · [Before (L1458-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1458-L1459)

```diff
-             has: XX => "depthFunction" in XX,
-             get: XX => XX.depthFunction,
+             has: CC => "optimizeUVAllocation" in CC,
+             get: CC => CC.optimizeUVAllocation,
```

#### 116. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1461` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L604) · [Before (L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1461)

```diff
-               XX.depthFunction = RX
+               CC.optimizeUVAllocation = DC
```

#### 117. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1465` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L608) · [Before (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1465)

```diff
-         }, VR, MR), (0, fX.j)(null, null, yX, {
+         }, CD, DD), (0, oC.g)(null, null, XC, {
```

#### 118. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1467` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L610) · [Before (L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1467)

```diff
-           name: "separateCullingPass",
+           name: "_coordinatesMode",
```

#### 119. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1471-L1472` → after: `L614-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L614-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L614-L615) · [Before (L1471-L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1471-L1472)

```diff
-             has: XX => "separateCullingPass" in XX,
-             get: XX => XX.separateCullingPass,
+             has: CC => "_coordinatesMode" in CC,
+             get: CC => CC._coordinatesMode,
```

#### 120. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1474` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L617) · [Before (L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1474)

```diff
-               XX.separateCullingPass = RX
+               CC._coordinatesMode = DC
```

#### 121. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1478` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L621) · [Before (L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1478)

```diff
-         }, UR, FR), (0, fX.j)(null, null, kX, {
+         }, lD, oD), (0, oC.g)(null, null, xC, {
```

#### 122. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1480` → after: `L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L623) · [Before (L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1480)

```diff
-           name: "_fogEnabled",
+           name: "wrapR",
```

#### 123. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1484-L1485` → after: `L627-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L627-L628) · [Before (L1484-L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1484-L1485)

```diff
-             has: XX => "_fogEnabled" in XX,
-             get: XX => XX._fogEnabled,
+             has: CC => "wrapR" in CC,
+             get: CC => CC.wrapR,
```

#### 124. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1487` → after: `L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L630) · [Before (L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1487)

```diff
-               XX._fogEnabled = RX
+               CC.wrapR = DC
```

#### 125. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1491` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L634) · [Before (L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1491)

```diff
-         }, xR, yR), (0, fX.j)(null, null, mX, {
+         }, aD, PD), (0, oC.g)(null, null, nC, {
```

#### 126. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1493` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L636) · [Before (L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1493)

```diff
-           name: "pointSize",
+           name: "anisotropicFilteringLevel",
```

#### 127. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1497-L1498` → after: `L640-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L640-L641) · [Before (L1497-L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1497-L1498)

```diff
-             has: XX => "pointSize" in XX,
-             get: XX => XX.pointSize,
+             has: CC => "anisotropicFilteringLevel" in CC,
+             get: CC => CC.anisotropicFilteringLevel,
```

#### 128. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1500` → after: `L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L643) · [Before (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1500)

```diff
-               XX.pointSize = RX
+               CC.anisotropicFilteringLevel = DC
```

#### 129. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1504` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L647) · [Before (L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1504)

```diff
-         }, kR, mR), (0, fX.j)(null, null, vX, {
+         }, AD, KD), (0, oC.g)(null, null, BC, {
```

#### 130. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1506` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L649) · [Before (L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1506)

```diff
-           name: "zOffset",
+           name: "invertZ",
```

#### 131. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1510-L1511` → after: `L653-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L653-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L653-L654) · [Before (L1510-L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1510-L1511)

```diff
-             has: XX => "zOffset" in XX,
-             get: XX => XX.zOffset,
+             has: CC => "invertZ" in CC,
+             get: CC => CC.invertZ,
```

#### 132. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1513` → after: `L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L656) · [Before (L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1513)

```diff
-               XX.zOffset = RX
+               CC.invertZ = DC
```

#### 133. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1517` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L660) · [Before (L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1517)

```diff
-         }, vR, KR), (0, fX.j)(null, null, KX, {
+         }, LD, vD), (0, oC.g)(null, null, sC, {
```

#### 134. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1519` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L662) · [Before (L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1519)

```diff
-           name: "zOffsetUnits",
+           name: "lodLevelInAlpha",
```

#### 135. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1523-L1524` → after: `L666-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L666-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L666-L667) · [Before (L1523-L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1523-L1524)

```diff
-             has: XX => "zOffsetUnits" in XX,
-             get: XX => XX.zOffsetUnits,
+             has: CC => "lodLevelInAlpha" in CC,
+             get: CC => CC.lodLevelInAlpha,
```

#### 136. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1526` → after: `L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L669) · [Before (L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1526)

```diff
-               XX.zOffsetUnits = RX
+               CC.lodLevelInAlpha = DC
```

#### 137. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1530` → after: `L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L673) · [Before (L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1530)

```diff
-         }, qR, lR), (0, fX.j)(null, null, DX, {
+         }, bD, cD), (0, oC.g)(null, null, MC, {
```

#### 138. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1532` → after: `L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L675) · [Before (L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1532)

```diff
-           name: "_isVertexOutputInvariant",
+           name: "isRenderTarget",
```

#### 139. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1536-L1537` → after: `L679-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L679-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L679-L680) · [Before (L1536-L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1536-L1537)

```diff
-             has: XX => "_isVertexOutputInvariant" in XX,
-             get: XX => XX._isVertexOutputInvariant,
+             has: CC => "isRenderTarget" in CC,
+             get: CC => CC.isRenderTarget,
```

#### 140. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1539` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L682) · [Before (L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1539)

```diff
-               XX._isVertexOutputInvariant = RX
+               CC.isRenderTarget = DC
```

#### 141. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1549-L1555` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L692) · [Before (L1549-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1549-L1555)

```diff
-       })(), XX.TriangleFillMode = 0, XX.WireFrameFillMode = 1, XX.PointFillMode = 2, XX.PointListDrawMode = 3, XX.LineListDrawMode = 4, XX.LineLoopDrawMode = 5, XX.LineStripDrawMode = 6, XX.TriangleStripDrawMode = 7, XX.TriangleFanDrawMode = 8, XX.ClockWiseSideOrientation = 0, XX … [truncated]
-         XX._FresnelDirtyCallBack(RX), XX._MiscDirtyCallBack(RX)
-       }, XX._TextureAndMiscDirtyCallBack = RX => {
-         XX._TextureDirtyCallBack(RX), XX._MiscDirtyCallBack(RX)
-       }, XX._DirtyCallbackArray = [], XX._RunDirtyCallBacks = RX => {
-         for (const CX of XX._DirtyCallbackArray) CX(RX)
-       }, XX
+       })(), CC.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, CC
```

#### 142. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1557` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L694) · [Before (L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1557)

```diff
-     Object.getOwnPropertyDescriptor(QX.prototype, "pluginManager") || Object.defineProperty(QX.prototype, "pluginManager", (0, bX.d)("Material", "pluginManager"))
+     (cC = QC.prototype).forceSphericalPolynomialsRecompute ?? (cC.forceSphericalPolynomialsRecompute = (0, kC.i)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(QC.prototype, "sphericalPolynomial") || Object.defineProperty(QC.prototype, "sph … [truncated]
```

#### 143. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1559` → after: `L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L696) · [Before (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1559)

```diff
-   42308: (XX, RX, CX) => {
+   43006: (CC, DC, lC) => {
```

#### 144. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1561` → after: `L698-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L698-L699) · [Before (L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1561)

```diff
-       d: () => aX
+       b: () => xC,
+       c: () => RC
```

#### 145. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1563-L1806` → after: `L701-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L701-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L701-L711) · [Before (L1563-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1563-L1806)

```diff
-     var fX = CX(41880);
-     class aX {
-       static get DiffuseTextureEnabled() {
-         return this._DiffuseTextureEnabled
-       }
-       static set DiffuseTextureEnabled(XX) {
-         this._DiffuseTextureEnabled !== XX && (this._DiffuseTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
-       }
-       static get BaseWeightTextureEnabled() {
-         return this._BaseWeightTextureEnabled
-       }
-       static set BaseWeightTextureEnabled(XX) {
-         this._BaseWeightTextureEnabled !== XX && (this._BaseWeightTextureEnabled = XX, fX.e.MarkAllMaterialsAsDirty(1))
-       }
-       static get BaseDiffuseRoughnessTextureEnabled() {
-         return this._BaseDiffuseRoughnessTextureEnabled
- ... (228 more removed lines; see GitHub link above)
+     var oC = lC(42530),
+       aC = lC(42534),
+       PC = lC(39174),
+       AC = lC(39144),
+       KC = lC(42521),
+       LC = lC(39182),
+       vC = lC(42405),
+       bC = lC(42417),
+       cC = lC(42660),
+       hC = lC(39854),
+       kC = lC(42605);
```

#### 146. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1809-L1973` → after: `L714-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L714-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L714-L737) · [Before (L1809-L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1809-L1973)

```diff
-       const CX = XX.morphTargetManager;
-       XX && CX && RX.setFloatArray("morphTargetInfluences", CX.influences)
-     }
- 
-     function eX(XX, RX) {
-       RX.bindToEffect(XX, "Scene")
-     }
- 
-     function bX(XX, RX, CX, fX) {
-       let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-         nX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         AX = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         iX = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         LX = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         cX = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
-         dX = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
- ... (149 more removed lines; see GitHub link above)
+       let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const oC = DC.width,
+         aC = DC.height;
+       if (CC instanceof Float32Array) {
+         let DC = CC.byteLength / CC.BYTES_PER_ELEMENT;
+         const lC = new Uint8Array(DC);
+         for (; --DC >= 0;) {
+           let oC = CC[DC];
+           oC < 0 ? oC = 0 : oC > 1 && (oC = 1), lC[DC] = 255 * oC
+         }
+         CC = lC
+       }
+       const PC = document.createElement("canvas");
+       PC.width = oC, PC.height = aC;
+       const AC = PC.getContext("2d");
+       if (!AC) return null;
+ ... (8 more added lines; see GitHub link above)
```

#### 147. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1976-L2014` → after: `L740-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L740-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L740-L746) · [Before (L1976-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L1976-L2014)

```diff
-     function xX(XX, RX, CX) {
-       let fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-         aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 8,
-         nX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-       if (RX && oX.d.ReflectionTextureEnabled) {
-         if (!RX.isReadyOrNotBlocking()) return !1;
-         CX._needNormals = !0, CX.REFLECTION = !0, CX.GAMMAREFLECTION = RX.gammaSpace, CX.RGBDREFLECTION = RX.isRGBD, CX.LODINREFLECTIONALPHA = RX.lodLevelInAlpha, CX.LINEARSPECULARREFLECTION = RX.linearSpecularLOD, CX.USEIRRADIANCEMAP = !1, CX.LODBASEDMICROSFURACE = XX.gG().getCa … [truncated]
-         const AX = XX.gG();
-         switch (fX && aX > 0 ? (CX.NUM_SAMPLES = "" + aX, AX._features.needTypeSuffixInShaderConstants && (CX.NUM_SAMPLES = CX.NUM_SAMPLES + "u"), CX.REALTIME_FILTERING = !0, XX.iblCdfGenerator && (CX.IBL_CDF_FILTERING = !0)) : CX.REALTIME_FILTERING = !1, CX.INVERTCUBICMAP = 6 == … [truncated]
-           case 0:
-             CX.REFLECTIONMAP_EXPLICIT = !0;
-             break;
-           case 2:
-             CX.REFLECTIONMAP_PLANAR = !0;
-             break;
-           case 4:
- ... (23 more removed lines; see GitHub link above)
+     function rC(CC) {
+       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const oC = CC.getInternalTexture();
+       if (!oC) return null;
+       const aC = CC._readPixelsSync(DC, lC);
+       return aC ? QC(aC, CC.getSize(), oC.invertY) : null
```

#### 148. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2016-L2035` → after: `L748-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L748-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L748-L754) · [Before (L2016-L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L2016-L2035)

```diff
- 
-     function yX(XX, RX, CX, fX, aX, AX, oX) {
-       switch (oX.needNormals = !0, void 0 === aX["LIGHT" + fX] && (oX.needRebuild = !0), aX["LIGHT" + fX] = !0, aX["SPOTLIGHT" + fX] = !1, aX["HEMILIGHT" + fX] = !1, aX["POINTLIGHT" + fX] = !1, aX["DIRLIGHT" + fX] = !1, aX["AREALIGHT" + fX] = !1, aX["CLUSTLIGHT" + fX] = !1, CX.pr … [truncated]
-         case nX.d.FALLOFF_GLTF:
-           aX["LIGHT_FALLOFF_GLTF" + fX] = !0;
-           break;
-         case nX.d.FALLOFF_PHYSICAL:
-           aX["LIGHT_FALLOFF_PHYSICAL" + fX] = !0;
-           break;
-         case nX.d.FALLOFF_STANDARD:
-           aX["LIGHT_FALLOFF_STANDARD" + fX] = !0
-       }
-       if (AX && !CX.specular.equalsFloats(0, 0, 0) && (oX.specularEnabled = !0), aX["SHADOW" + fX] = !1, aX["SHADOWCSM" + fX] = !1, aX["SHADOWCSMDEBUG" + fX] = !1, aX["SHADOWCSMNUM_CASCADES" + fX] = !1, aX["SHADOWCSMUSESHADOWMAXZ" + fX] = !1, aX["SHADOWCSMNOBLEND" + fX] = !1, aX[ … [truncated]
-         const RX = CX.getShadowGenerator(XX.activeCamera) ?? CX.getShadowGenerator();
-         if (RX) {
-           const XX = RX.getShadowMap();
- ... (4 more removed lines; see GitHub link above)
+     async function yC(CC) {
+       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const oC = CC.getInternalTexture();
+       if (!oC) return null;
+       const aC = await CC.readPixels(DC, lC);
+       return aC ? QC(aC, CC.getSize(), oC.invertY) : null
```

#### 149. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2037-L2048` → after: `L756-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L756-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L756-L789) · [Before (L2037-L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L2037-L2048)

```diff
- 
-     function kX(XX, RX, CX, fX, aX) {
-       let nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-         oX = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         iX = function(XX, RX) {
-           let CX = !1;
-           if (XX.activeCamera) {
-             const fX = RX.CAMERA_ORTHOGRAPHIC ? 1 : 0,
-               aX = RX.CAMERA_PERSPECTIVE ? 1 : 0,
-               nX = 1 === XX.activeCamera.mode ? 1 : 0,
-               AX = 0 === XX.activeCamera.mode ? 1 : 0;
-             (fX ^ nX || aX ^ AX) && (RX.CAMERA_ORTHOGRAPHIC = 1 === nX, RX.CAMERA_PERSPECTIVE = 1 === AX, CX = !0)
+     var iC = lC(42964),
+       XC = lC(42557);
+     let RC = (() => {
+         var CC;
+         let DC, lC, QC, RC, EC, xC, nC, wC, uC, jC, SC, BC, sC, ZC = KC.b,
+           UC = [],
+           TC = [],
+           dC = [],
+           MC = [],
+           IC = [],
+           eC = [],
+           qC = [],
+           tC = [],
+           FC = [],
+           JC = [],
+           OC = [],
+ ... (18 more added lines; see GitHub link above)
```

#### 150. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2050-L2081` → after: `L791-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L791-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L791-L851) · [Before (L2050-L2081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L2050-L2081)

```diff
-           return CX
-         }(XX, fX);
-       !1 !== nX && (iX = (0, AX.g)(CX, XX, fX)), fX.DEPTHPREPASS !== !RX.getColorWrite() && (fX.DEPTHPREPASS = !fX.DEPTHPREPASS, iX = !0), fX.INSTANCES !== aX && (fX.INSTANCES = aX, iX = !0), fX.THIN_INSTANCES !== oX && (fX.THIN_INSTANCES = oX, iX = !0), iX && fX.markAsUnprocesse … [truncated]
-     }
-     const mX = 40,
-       vX = 64,
-       KX = new WeakMap,
-       qX = new WeakSet;
- 
-     function lX(XX, RX, CX, aX) {
-       let nX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-         AX = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-         oX = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
-       if (!RX._areAttributesDirty && RX._needNormals === RX._normals && RX._needUVs === RX._uvs) return !1;
-       RX._normals = RX._needNormals, RX._uvs = RX._needUVs, RX.NORMAL = RX._needNormals && XX.isVerticesDataPresent("normal"), RX._needNormals && XX.isVerticesDataPresent("tangent") && (RX.TANGENT = !0);
-       for (let fX = 1; fX <= 6; ++fX) RX["UV" + fX] = !!RX._needUVs && XX.isVerticesDataPresent(`uv${1===fX?"":fX}`);
- ... (16 more removed lines; see GitHub link above)
+           get noMipmap() {
+             return this._noMipmap
+           }
+           get mimeType() {
+             return this._mimeType
+           }
+           set isBlocking(CC) {
+             this._isBlocking = CC
+           }
+           get isBlocking() {
+             return this._isBlocking
+           }
+           get invertY() {
+             return this._invertY
+           }
+           constructor(DC, lC, aC, AC) {
+ ... (45 more added lines; see GitHub link above)
```

#### 151. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2083-L2092` → after: `L853-L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L853-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L853-L900) · [Before (L2083-L2092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L2083-L2092)

```diff
-             const AX = !0 === RX.MULTIVIEW,
-               oX = 2 * RX.BonesPerMesh + (AX ? 1 : 0);
-             if (KX.get(XX.skeleton) !== oX) {
-               KX.set(XX.skeleton, oX);
-               const CX = aX.gG().getCaps().maxVertexUniformVectors;
-               if (CX && !qX.has(XX.skeleton)) {
-                 const aX = 4 * RX.BonesPerMesh,
-                   nX = AX ? vX : mX,
-                   oX = Math.max(CX - nX, 0);
-                 (aX > oX || AX && 3 * aX > CX) && (qX.add(XX.skeleton), fX.e.Warn(`Skeleton "${XX.skeleton.name}": ${XX.skeleton.bones.length} bones stored as vertex uniforms use ${aX} of ~${oX} usable uniform vectors${AX?" (multiview)":""} on a device reporting ${CX}. This can e … [truncated]
+           }
+           updateURL(CC) {
+             let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+               lC = arguments.length > 2 ? arguments[2] : void 0,
+               oC = arguments.length > 3 ? arguments[3] : void 0;
+             this.url && (this.releaseInternalTexture(), this.YV().markAllMaterialsAsDirty(1, (CC => CC.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = CC), this.url = CC, this._buffer = DC, this._forcedExtension = oC, this.delayLoadState = 4;
+             const aC = this._delayedOnLoad;
+             this._delayedOnLoad = () => {
+               aC ? aC() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), lC && lC()
+             }, this.delayLoad()
+           }
+           delayLoad() {
+             if (4 !== this.delayLoadState) return;
+             const CC = this.YV();
+             if (!CC) return;
+             let DC = this.url;
+ ... (32 more added lines; see GitHub link above)
```

#### 152. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2096-L2325` → after: `L907-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L907-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L907-L922) · [Before (L2096-L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L2096-L2325)

```diff
-         } else RX.NUM_BONE_INFLUENCERS = 0, RX.BonesPerMesh = 0, void 0 !== RX.BONETEXTURE && (RX.BONETEXTURE = !1)
-       }(XX, RX), nX && function(XX, RX) {
-         const CX = XX.morphTargetManager;
-         CX ? (RX.MORPHTARGETS_UV = CX.supportsUVs && RX.UV1, RX.MORPHTARGETS_UV2 = CX.supportsUV2s && RX.UV2, RX.MORPHTARGETS_TANGENT = CX.supportsTangents && RX.TANGENT, RX.MORPHTARGETS_NORMAL = CX.supportsNormals && RX.NORMAL, RX.MORPHTARGETS_POSITION = CX.supportsPositions, RX … [truncated]
-       }(XX, RX), oX && function(XX, RX) {
-         const CX = XX.bakedVertexAnimationManager;
-         RX.BAKED_VERTEX_ANIMATION_TEXTURE = !(!CX || !CX.isEnabled)
-       }(XX, RX), !0
-     }
- 
-     function YX(XX, RX) {
-       if (XX.activeCamera) {
-         const CX = RX.MULTIVIEW;
-         RX.MULTIVIEW = null !== XX.activeCamera.outputRenderTarget && XX.activeCamera.outputRenderTarget.getViewCount() > 1, RX.MULTIVIEW != CX && RX.markAsUnprocessed()
-       }
-     }
- ... (214 more removed lines; see GitHub link above)
+           clone() {
+             const DC = {
+               noMipmap: this._noMipmap,
+               invertY: this._invertY,
+               samplingMode: this.samplingMode,
+               onLoad: void 0,
+               onError: void 0,
+               buffer: this._texture ? this._texture._buffer : void 0,
+               deleteBuffer: this._deleteBuffer,
+               format: this.textureFormat,
+               mimeType: this.mimeType,
+               loaderOptions: this._loaderOptions,
+               creationFlags: this._creationFlags,
+               useSRGBBuffer: this._useSRGBBuffer
+             };
+             return XC.e.Clone((() => new CC(this._texture ? this._texture.url : null, this.YV(), DC)), this)
```

#### 153. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2327-L2333` → after: `L924-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L924-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L924-L935) · [Before (L2327-L2333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L2327-L2333)

```diff
-         }
-         static extractMinAndMax(XX, RX, CX, fX, aX, nX) {
-           for (let AX = RX, oX = RX * fX; AX < RX + CX; AX++, oX += fX) {
-             const RX = XX[oX],
-               CX = XX[oX + 1],
-               fX = XX[oX + 2];
-             aX.minimizeInPlaceFromFloats(RX, CX, fX), nX.maximizeInPlaceFromFloats(RX, CX, fX)
+           serialize() {
+             const DC = this.name;
+             CC.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
+             const lC = super.serialize(CC._SerializeInternalTextureUniqueId);
+             if (!lC) return null;
+             if (CC.SerializeBuffers || CC.ForceSerializeBuffers)
+               if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) lC.base64String = this._buffer, lC.name = lC.name.replace("data:", "");
+               else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
+               const CC = this.mimeType || "image/png";
+               lC.base64String = `data:${CC};base64,${(0,kC.g)(this._buffer)}`
+             } else(CC.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (lC.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? rC(this) : yC(this));
+             return lC.invertY = this._invertY, lC.samplingMode = this.samplingMode, lC._creationFlags = this._creationFlags, lC._useSRGBBuffer = this._useSRGBBuffer, CC._SerializeInternalTextureUniqueId && (lC.internalTextureUniqueId = this._texture?.uniqueId), lC.internalTexture … [truncated]
```

#### 154. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2335-L2379` → after: `L937-L1228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L937-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L937-L1228) · [Before (L2335-L2379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L2335-L2379)

```diff
-         }
-       }, (() => {
-         const AX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         RX = [nX.g.filter((function() {
-           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 1 ? void 0 : arguments[1])
-         }))], CX = [nX.g.filter((function() {
-           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
-         }))], (0, fX.j)(XX, null, RX, {
-           kind: "method",
-           name: "extractMinAndMaxIndexed",
-           static: !0,
-           private: !1,
-           access: {
-             has: XX => "extractMinAndMaxIndexed" in XX,
-             get: XX => XX.extractMinAndMaxIndexed
-           },
- ... (29 more removed lines; see GitHub link above)
+           getClassName() {
+             return "Texture"
+           }
+           dispose() {
+             super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
+           }
+           static Parse(DC, lC, oC) {
+             if (DC.customType) {
+               const CC = cC.c.Instantiate(DC.customType).Parse(DC, lC, oC);
+               return DC.samplingMode && CC.updateSamplingMode && CC._samplingMode && CC._samplingMode !== DC.samplingMode && CC.updateSamplingMode(DC.samplingMode), CC
+             }
+             if (DC.isCube && !DC.isRenderTarget) return CC._CubeTextureParser(DC, lC, oC);
+             const aC = void 0 !== DC.internalTextureUniqueId;
+             if (!DC.name && !DC.isRenderTarget && !aC) return null;
+             let PC;
+             if (aC) {
+ ... (276 more added lines; see GitHub link above)
```

#### 155. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2381-L2389` → after: `L1230-L1231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1230-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L1230-L1231) · [Before (L2381-L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L2381-L2389)

```diff
-     function iX(XX, RX, CX) {
-       let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-         nX = arguments.length > 4 ? arguments[4] : void 0;
-       const oX = new aX.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
-         iX = new aX.r(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
-       return nX || (nX = 3), AX.extractMinAndMax(XX, RX, CX, nX, oX, iX), fX && (oX.x -= oX.x * fX.x + fX.y, oX.y -= oX.y * fX.x + fX.y, oX.z -= oX.z * fX.x + fX.y, iX.x += iX.x * fX.x + fX.y, iX.y += iX.y * fX.x + fX.y, iX.z += iX.z * fX.x + fX.y), {
-         minimum: oX,
-         maximum: iX
-       }
+     function xC() {
+       EC || (EC = !0, (0, LC.f)("BABYLON.Texture", RC), XC.e._TextureParser = RC.Parse)
```

#### 156. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2392` → after: `L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L1234) · [Before (L2392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L2392)

```diff
-   42265: (XX, RX, CX) => {
+   42552: (CC, DC, lC) => {
```

#### 157. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2403-L2506` → after: `L1239-L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1239-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L1239-L1240) · [Before (L2403-L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L2403-L2506)

```diff
-       get materialDefines() {
-         const XX = this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.defines : this._getDrawWrapper()?.defines;
-         return "string" === typeof XX ? null : XX
-       }
-       set materialDefines(XX) {
-         (this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)).defines = XX
-       }
-       _getDrawWrapper(XX) {
-         let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         XX = XX ?? this._engine.currentRenderPassId;
-         let CX = this._drawWrappers[XX];
-         return !CX && RX && (this._drawWrappers[XX] = CX = new iX.c(this._mesh.Bx().gG())), CX
-       }
-       _removeDrawWrapper(XX) {
-         let RX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._drawWrappers[XX]?.dispose(RX), this._drawWrappers[XX] = void 0
- ... (88 more removed lines; see GitHub link above)
+       constructor(CC, DC) {
+         this.width = CC, this.height = DC
```

#### 158. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2508-L2510` → after: `L1242-L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1242-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L1242-L1243) · [Before (L2508-L2510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L2508-L2510)

```diff
-       updateBoundingInfo(XX) {
-         let RX = this.Zk();
-         return RX || (this.refreshBoundingInfo(), RX = this.Zk()), RX && RX.update(XX), this
+       toString() {
+         return `{W: ${this.width}, H: ${this.height}}`
```

#### 159. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2512-L2514` → after: `L1245-L1246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1245-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L1245-L1246) · [Before (L2512-L2514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L2512-L2514)

```diff
-       isInFrustum(XX) {
-         const RX = this.Zk();
-         return !!RX && RX.isInFrustum(XX, this._mesh.cullingStrategy)
+       getClassName() {
+         return "Size"
```

#### 160. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2516-L2518` → after: `L1248-L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1248-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L1248-L1250) · [Before (L2516-L2518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L2516-L2518)

```diff
-       isCompletelyInFrustum(XX) {
-         const RX = this.Zk();
-         return !!RX && RX.isCompletelyInFrustum(XX)
+       getHashCode() {
+         let CC = 0 | this.width;
+         return CC = 397 * CC ^ this.height, CC
```

#### 161. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2520-L2521` → after: `L1252-L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1252-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L1252-L1253) · [Before (L2520-L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L2520-L2521)

```diff
-       render(XX) {
-         return this._renderingMesh.render(this, XX, this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : void 0), this
+       mF(CC) {
+         this.width = CC.width, this.height = CC.height
```

#### 162. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2523-L2534` → after: `L1255-L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1255-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L1255-L1256) · [Before (L2523-L2534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L2523-L2534)

```diff
-       _getLinesIndexBuffer(XX, RX) {
-         if (!this._linesIndexBuffer) {
-           const CX = 6 * Math.floor(this.indexCount / 3),
-             fX = this.verticesStart + this.verticesCount > 65535 ? new Uint32Array(CX) : new Uint16Array(CX);
-           let aX = 0;
-           if (0 === XX.length)
-             for (let XX = this.indexStart; XX < this.indexStart + this.indexCount; XX += 3) fX[aX++] = XX, fX[aX++] = XX + 1, fX[aX++] = XX + 1, fX[aX++] = XX + 2, fX[aX++] = XX + 2, fX[aX++] = XX;
-           else
-             for (let RX = this.indexStart; RX < this.indexStart + this.indexCount; RX += 3) fX[aX++] = XX[RX], fX[aX++] = XX[RX + 1], fX[aX++] = XX[RX + 1], fX[aX++] = XX[RX + 2], fX[aX++] = XX[RX + 2], fX[aX++] = XX[RX];
-           this._linesIndexBuffer = RX.createIndexBuffer(fX), this._linesIndexCount = fX.length
-         }
-         return this._linesIndexBuffer
+       ZDC(CC, DC) {
+         return this.width = CC, this.height = DC, this
```

#### 163. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2536-L2538` → after: `L1258-L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1258-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L1258-L1259) · [Before (L2536-L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L2536-L2538)

```diff
-       canIntersects(XX) {
-         const RX = this.Zk();
-         return !!RX && XX.intersectsBox(RX.boundingBox)
+       set(CC, DC) {
+         return this.ZDC(CC, DC)
```

#### 164. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2540-L2554` → after: `L1261-L1262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1261-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L1261-L1262) · [Before (L2540-L2554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L2540-L2554)

```diff
-       intersects(XX, RX, CX, fX, aX) {
-         const nX = this.RN();
-         if (!nX) return null;
-         let AX = 3,
-           oX = !1;
-         switch (nX.fillMode) {
-           case 3:
-           case 5:
-           case 6:
-           case 8:
-             return null;
-           case 7:
-             AX = 1, oX = !0
-         }
-         return 4 === nX.fillMode ? CX.length ? this._intersectLines(XX, RX, CX, this._mesh.intersectionThreshold, fX) : this._intersectUnIndexedLines(XX, RX, CX, this._mesh.intersectionThreshold, fX) : !CX.length && this._mesh._unIndexed ? this._intersectUnIndexedTriangles(XX, RX … [truncated]
+       multiplyByFloats(CC, DC) {
+         return new oC(this.width * CC, this.height * DC)
```

#### 165. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2556-L2564` → after: `L1264-L1265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1264-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L1264-L1265) · [Before (L2556-L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L2556-L2564)

```diff
-       _intersectLines(XX, RX, CX, fX, aX) {
-         let AX = null;
-         for (let oX = this.indexStart; oX < this.indexStart + this.indexCount; oX += 2) {
-           const iX = RX[CX[oX]],
-             LX = RX[CX[oX + 1]],
-             cX = XX.intersectionSegment(iX, LX, fX);
-           if (!(cX < 0) && ((aX || !AX || cX < AX.distance) && (AX = new nX.d(null, null, cX), AX.faceId = oX / 2, aX))) break
-         }
-         return AX
+       clone() {
+         return new oC(this.width, this.height)
```

#### 166. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2566-L2599` → after: `L1267-L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1267-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L1267-L1268) · [Before (L2566-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L2566-L2599)

```diff
-       _intersectUnIndexedLines(XX, RX, CX, fX, aX) {
-         let AX = null;
-         for (let oX = this.verticesStart; oX < this.verticesStart + this.verticesCount; oX += 2) {
-           const CX = RX[oX],
-             iX = RX[oX + 1],
-             LX = XX.intersectionSegment(CX, iX, fX);
-           if (!(LX < 0) && ((aX || !AX || LX < AX.distance) && (AX = new nX.d(null, null, LX), AX.faceId = oX / 2, aX))) break
-         }
-         return AX
-       }
-       _intersectTriangles(XX, RX, CX, fX, aX, nX, AX) {
-         let oX = null,
-           iX = -1;
-         for (let LX = this.indexStart; LX < this.indexStart + this.indexCount - (3 - fX); LX += fX) {
-           iX++;
-           const fX = CX[LX],
- ... (18 more removed lines; see GitHub link above)
+       equals(CC) {
+         return !!CC && (this.width === CC.width && this.height === CC.height)
```

#### 167. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2601-L2614` → after: `L1270-L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1270-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L1270-L1271) · [Before (L2601-L2614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L2601-L2614)

```diff
-       _intersectUnIndexedTriangles(XX, RX, CX, fX, aX) {
-         let nX = null;
-         for (let AX = this.verticesStart; AX < this.verticesStart + this.verticesCount; AX += 3) {
-           const CX = RX[AX],
-             oX = RX[AX + 1],
-             iX = RX[AX + 2];
-           if (aX && !aX(CX, oX, iX, XX, -1, -1, -1)) continue;
-           const LX = XX.intersectsTriangle(CX, oX, iX);
-           if (LX) {
-             if (LX.distance < 0) continue;
-             if ((fX || !nX || LX.distance < nX.distance) && (nX = LX, nX.faceId = AX / 3, fX)) break
-           }
-         }
-         return nX
+       get surface() {
+         return this.width * this.height
```

#### 168. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2616-L2617` → after: `L1273-L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1273-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L1273-L1274) · [Before (L2616-L2617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L2616-L2617)

```diff
-       _rebuild() {
-         this._linesIndexBuffer && (this._linesIndexBuffer = null)
+       static Zero() {
+         return new oC(0, 0)
```

#### 169. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2619-L2626` → after: `L1276-L1277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1276-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L1276-L1277) · [Before (L2619-L2626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L2619-L2626)

```diff
-       clone(XX, RX) {
-         const CX = new cX(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, XX, RX, !1);
-         if (!this.IsGlobal) {
-           const XX = this.Zk();
-           if (!XX) return CX;
-           CX._boundingInfo = new AX.b(XX.minimum, XX.maximum)
-         }
-         return CX
+       add(CC) {
+         return new oC(this.width + CC.width, this.height + CC.height)
```

#### 170. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2628-L2632` → after: `L1279-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1279-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L1279-L1280) · [Before (L2628-L2632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L2628-L2632)

```diff
-       dispose() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         this._linesIndexBuffer && (this._mesh.Bx().gG()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
-         const RX = this._mesh.yJ.indexOf(this);
-         this._mesh.yJ.splice(RX, 1), this.resetDrawCache(void 0, XX)
+       subtract(CC) {
+         return new oC(this.width - CC.width, this.height - CC.height)
```

#### 171. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2634-L2635` → after: `L1282-L1283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1282-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L1282-L1283) · [Before (L2634-L2635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L2634-L2635)

```diff
-       getClassName() {
-         return "SubMesh"
+       scale(CC) {
+         return new oC(this.width * CC, this.height * CC)
```

#### 172. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2637-L2646` → after: `L1285-L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1285-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L1285-L1288) · [Before (L2637-L2646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L2637-L2646)

```diff
-       static CreateFromIndices(XX, RX, CX, fX, aX) {
-         let nX = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-           AX = Number.MAX_VALUE,
-           oX = -Number.MAX_VALUE;
-         const iX = (aX || fX).laX();
-         for (let LX = RX; LX < RX + CX; LX++) {
-           const XX = iX[LX];
-           XX < AX && (AX = XX), XX > oX && (oX = XX)
-         }
-         return new cX(XX, AX, oX - AX + 1, RX, CX, fX, aX, nX)
+       static Lerp(CC, DC, lC) {
+         const aC = CC.width + (DC.width - CC.width) * lC,
+           PC = CC.height + (DC.height - CC.height) * lC;
+         return new oC(aC, PC)
```

#### 173. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2648` → after: `L1290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R1290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L1290) · [Before (L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L2648)

```diff
-     }(fX = cX.prototype).projectToRef ?? (fX.projectToRef = (0, LX.g)("SubMesh", "projectToRef"))
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/299.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/299.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8)

#### 1. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/299.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/299.js#L4)

```diff
-   53972: (XX, RX, CX) => {
+   42781: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L8-L188` → after: `L9-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/299.js#L9-L15) · [Before (L8-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/299.js#L8-L188)

```diff
-     class fX {}
-     fX.AUTOSAMPLERSUFFIX = "Sampler", fX.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", fX.ALPHA_DISABLE = 0, fX.ALPHA_ADD = 1, fX.ALPHA_COMBINE = 2, fX.ALPHA_SUBTRACT = 3, fX.ALPHA_MULTIPLY = 4, fX.ALPHA_MAXIMIZED = 5, fX.ALPHA_ONEONE = 6, fX.ALPHA_PREMULTIPLIED = 7, fX.ALPH … [truncated]
-   },
-   53947: (XX, RX, CX) => {
-     CX.d(RX, {
-       c: () => iX
-     });
-     var fX = CX(41969),
-       aX = CX(41975),
-       nX = CX(38547),
-       AX = CX(42222),
-       oX = CX(42190);
-     let iX = (() => {
-       var XX;
-       let RX, CX, iX, LX, cX = AX.b,
-         dX = [];
- ... (165 more removed lines; see GitHub link above)
+     var oC = lC(40814),
+       aC = lC(42557),
+       PC = lC(42756),
+       AC = {};
+     class KC {
+       constructor(CC) {
+         this.attachedToElement = !1, this.attached = {}, this.camera = CC, this.checkInputs = () => {}
```

#### 3. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L190-L191` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/299.js#L17-L19) · [Before (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/299.js#L190-L191)

```diff
-       updateMipLevel(XX, RX) {
-         this._getEngine().updateRawTexture(this._texture, XX, this._texture.format, this._texture.invertY, null, this._texture.type, this._texture._useSRGBBuffer, RX), this._waitingForData = !1
+       add(CC) {
+         const DC = CC.getSimpleName();
+         this.attached[DC] ? oC.c.Warn("camera input of type " + DC + " already exists on camera") : (this.attached[DC] = CC, CC.camera = this.camera, CC.checkInputs && (this.checkInputs = this._addCheckInputs(CC.checkInputs.bind(CC))), this.attachedToElement && CC.attachControl(t … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L193-L196` → after: `L21-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/299.js#L21-L25) · [Before (L193-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/299.js#L193-L196)

```diff
-       clone() {
-         if (!this._texture) return super.clone();
-         const XX = new aX(null, this.getSize().width, this.getSize().height, this.format, this.Bx(), this._texture.generateMipMaps, this._invertY, this.samplingMode, this._texture.type, this._texture._creationFlags, this._useSRGBBuffer);
-         return XX._texture = this._texture, this._texture.incrementReferences(), XX
+       remove(CC) {
+         for (const DC in this.attached) {
+           const lC = this.attached[DC];
+           if (lC === CC) return lC.detachControl(), lC.camera = null, delete this.attached[DC], void this.rebuildInputCheck()
+         }
```

#### 5. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L198-L199` → after: `L27-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/299.js#L27-L31) · [Before (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/299.js#L198-L199)

```diff
-       isReady() {
-         return super.isReady() && !this._waitingForData
+       removeByType(CC) {
+         for (const DC in this.attached) {
+           const lC = this.attached[DC];
+           lC.getClassName() === CC && (lC.detachControl(), lC.camera = null, delete this.attached[DC], this.rebuildInputCheck())
+         }
```

#### 6. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L201-L202` → after: `L33-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/299.js#L33-L37) · [Before (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/299.js#L201-L202)

```diff
-       static CreateLuminanceTexture(XX, RX, CX, fX) {
-         return new aX(XX, RX, CX, 1, fX, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
+       _addCheckInputs(CC) {
+         const DC = this.checkInputs;
+         return () => {
+           DC(), CC()
+         }
```

#### 7. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L204-L205` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/299.js#L39-L40) · [Before (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/299.js#L204-L205)

```diff
-       static CreateLuminanceAlphaTexture(XX, RX, CX, fX) {
-         return new aX(XX, RX, CX, 2, fX, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
+       attachInput(CC) {
+         this.attachedToElement && CC.attachControl(this.noPreventDefault)
```

#### 8. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L207-L208` → after: `L42-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L42-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/299.js#L42-L47) · [Before (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/299.js#L207-L208)

```diff
-       static CreateAlphaTexture(XX, RX, CX, fX) {
-         return new aX(XX, RX, CX, 0, fX, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
+       attachElement() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (!this.attachedToElement) {
+           CC = !PC.d.ForceAttachControlToAlwaysPreventDefault && CC, this.attachedToElement = !0, this.noPreventDefault = CC;
+           for (const DC in this.attached) this.attached[DC].attachControl(CC)
+         }
```

#### 9. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L210-L211` → after: `L49-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/299.js#L49-L52) · [Before (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/299.js#L210-L211)

```diff
-       static CreateRGBTexture(XX, RX, CX, fX) {
-         return new aX(XX, RX, CX, 4, fX, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arg … [truncated]
+       detachElement() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         for (const DC in this.attached) this.attached[DC].detachControl(), CC && (this.attached[DC].camera = null);
+         this.attachedToElement = !1
```

#### 10. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L213-L214` → after: `L54-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L54-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/299.js#L54-L59) · [Before (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/299.js#L213-L214)

```diff
-       static CreateRGBATexture(XX, RX, CX, fX) {
-         return new aX(XX, RX, CX, 5, fX, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arg … [truncated]
+       rebuildInputCheck() {
+         this.checkInputs = () => {};
+         for (const CC in this.attached) {
+           const DC = this.attached[CC];
+           DC.checkInputs && (this.checkInputs = this._addCheckInputs(DC.checkInputs.bind(DC)))
+         }
```

#### 11. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L216-L217` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/299.js#L61-L62) · [Before (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/299.js#L216-L217)

```diff
-       static CreateRGBAStorageTexture(XX, RX, CX, fX) {
-         return new aX(XX, RX, CX, 5, fX, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arg … [truncated]
+       clear() {
+         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
```

#### 12. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L219-L223` → after: `L64-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L64-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/299.js#L64-L71) · [Before (L219-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/299.js#L219-L223)

```diff
-       static CreateRTexture(XX, RX, CX, nX) {
-         let AX = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
-           oX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           iX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : fX.e.TRILINEAR_SAMPLINGMODE;
-         return new aX(XX, RX, CX, 6, nX, AX, oX, iX, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1)
+       serialize(CC) {
+         const DC = {};
+         for (const lC in this.attached) {
+           const CC = this.attached[lC],
+             oC = aC.e.Serialize(CC);
+           DC[CC.getClassName()] = oC
+         }
+         CC.inputsmgr = DC
```

#### 13. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L225-L229` → after: `L73-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L73-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/299.js#L73-L92) · [Before (L225-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/299.js#L225-L229)

```diff
-       static CreateRStorageTexture(XX, RX, CX, nX) {
-         let AX = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
-           oX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           iX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : fX.e.TRILINEAR_SAMPLINGMODE;
-         return new aX(XX, RX, CX, 6, nX, AX, oX, iX, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, 1)
+       parse(CC) {
+         const DC = CC.inputsmgr;
+         if (DC) {
+           this.clear();
+           for (const CC in DC) {
+             const lC = AC[CC];
+             if (lC) {
+               const oC = DC[CC],
+                 PC = aC.e.Parse((() => new lC), oC, null);
+               this.add(PC)
+             }
+           }
+         } else
+           for (const lC in this.attached) {
+             const DC = AC[this.attached[lC].getClassName()];
+             if (DC) {
+ ... (4 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L233` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/299.js#L96) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/299.js#L233)

```diff
-   54006: (XX, RX, CX) => {
+   43464: (CC, DC, lC) => {
```

#### 15. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L235-L242` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/299.js#L98) · [Before (L235-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/299.js#L235-L242)

```diff
-       b: () => fX.e
-     });
-     var fX = CX(42414);
-     (0, fX.g)()
-   },
-   53956: (XX, RX, CX) => {
-     CX.d(RX, {
-       d: () => fX.b
+       d: () => RC
```

#### 16. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L244-L245` → after: `L100-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L100-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/299.js#L100-L466) · [Before (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/299.js#L244-L245)

```diff
-     var fX = CX(42438);
-     (0, fX.e)()
+     var oC = lC(42530),
+       aC = lC(42534),
+       PC = lC(42417),
+       AC = lC(39144),
+       KC = lC(42521),
+       LC = lC(43006),
+       vC = lC(39182),
+       bC = lC(39174),
+       cC = lC(42557),
+       hC = lC(42360),
+       kC = lC(40814),
+       QC = lC(42585),
+       rC = lC(40003),
+       yC = lC(42633);
+     var iC = lC(42421);
+     let XC = !1;
+ ... (351 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L247` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/299.js#L468) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/299.js#L247)

```diff
-   42438: (XX, RX, CX) => {
+   43512: (CC, DC, lC) => {
```

#### 18. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L252-L277` → after: `L472-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L472-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/299.js#L472-L504) · [Before (L252-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/299.js#L252-L277)

```diff
-     var fX, aX, nX = CX(38664),
-       AX = CX(42111),
-       oX = CX(42381),
-       iX = CX(42441),
-       LX = CX(42258),
-       cX = CX(42445),
-       dX = CX(41861);
-     class hX extends oX.e {
-       _isShaderMaterial(XX) {
-         return !!XX && "ShaderMaterial" === XX.getClassName()
-       }
-       constructor(XX) {
-         let RX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-           fX = arguments.length > 5 ? arguments[5] : void 0,
-           aX = arguments.length > 6 ? arguments[6] : void 0,
-           oX = arguments.length > 7 ? arguments[7] : void 0;
- ... (10 more removed lines; see GitHub link above)
+     var oC = lC(40814),
+       aC = lC(43006),
+       PC = lC(42459),
+       AC = lC(42366),
+       KC = lC(42360);
+     let LC = !1;
+     class vC extends aC.c {
+       constructor(CC, DC, lC) {
+         let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+           vC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
+           bC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
+           cC = arguments.length > 6 ? arguments[6] : void 0;
+         const hC = !lC || lC._isScene;
+         super(null, hC ? lC : lC?.mr, hC ? !oC : lC, cC, vC, void 0, void 0, void 0, void 0, bC), LC || (LC = !0, AC.ThinEngine.prototype.createDynamicTexture = function(CC, DC, lC, oC) {
+           const aC = new KC.c(this, 4);
+           return aC.baseWidth = CC, aC.baseHeight = DC, lC && (CC = this.needPOTTextures ? (0, PC.i)(CC, this._caps.maxTextureSize) : CC, DC = this.needPOTTextures ? (0, PC.i)(DC, this._caps.maxTextureSize) : DC), aC.width = CC, aC.height = DC, aC.isReady = !1, aC.generateMipMaps … [truncated]
+ ... (17 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L279-L283` → after: `L506-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L506-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/299.js#L506-L508) · [Before (L279-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/299.js#L279-L283)

```diff
-           this.Bx().gG().isWebGPU && !hX.ForceGLSL && (this._shaderLanguage = 1), iX.shaderLanguage = this._shaderLanguage, iX.extraInitializationsAsync = async () => {
-             1 === this._shaderLanguage ? await Promise.all([CX.e(663).then((() => CX(54955))), CX.e(669).then((() => CX(54959)))]) : await Promise.all([CX.e(645).then((() => CX(54965))), CX.e(651).then((() => CX(54967)))])
-           };
-           const XX = new cX.r("colorShader", this.Bx(), "color", iX, !1);
-           XX.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(XX)
+           this._canvas = kC.createCanvas(1, 1), this._ownCanvas = !0;
+           const CC = DC;
+           CC.width || 0 === CC.width ? this._texture = kC.createDynamicTexture(CC.width, CC.height, oC, vC) : this._texture = kC.createDynamicTexture(DC, DC, oC, vC)
```

#### 20. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L287-L316` → after: `L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/299.js#L514) · [Before (L287-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/299.js#L287-L316)

```diff
-         return "LinesMesh"
-       }
-       get material() {
-         return this._internalAbstractMeshDataInfo._material
-       }
-       set material(XX) {
-         const RX = this.material;
-         if (RX === XX) return;
-         const CX = RX && this._ownsMaterial;
-         this._ownsMaterial = !1, this._setInternalMaterial(XX), CX && RX?.dispose()
-       }
-       _setInternalMaterial(XX) {
-         this._setMaterial(XX), this.material && (this.material.fillMode = LX.e.LineListDrawMode, this.material.disableLighting = !0)
-       }
-       get checkCollisions() {
-         return !1
- ... (14 more removed lines; see GitHub link above)
+         return "DynamicTexture"
```

#### 21. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L318-L321` → after: `L516-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/299.js#L516-L517) · [Before (L318-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/299.js#L318-L321)

```diff
-       _draw(XX, RX, CX) {
-         if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
-         const fX = this.Bx().gG();
-         return this._unIndexed ? fX.drawArraysType(LX.e.LineListDrawMode, XX.verticesStart, XX.verticesCount, CX) : fX.drawElementsType(LX.e.LineListDrawMode, XX.indexStart, XX.indexCount, CX), this
+       get canRescale() {
+         return !0
```

#### 22. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L323-L325` → after: `L519-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L519-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/299.js#L519-L520) · [Before (L323-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/299.js#L323-L325)

```diff
-       dispose(XX) {
-         let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || RX) && this.material?.dispose(!1, !1, !0), super.dispose(XX)
+       _recreate(CC) {
+         this._canvas.width = CC.width, this._canvas.height = CC.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(CC.width, CC.height, this._generateMipMaps, this.samplingMode)
```

#### 23. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L327-L334` → after: `L522-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L522-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/299.js#L522-L524) · [Before (L327-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/299.js#L327-L334)

```diff
-       clone(XX) {
-         let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           CX = arguments.length > 2 ? arguments[2] : void 0;
-         if (RX && void 0 === RX._addToSceneRootNodes) {
-           const CX = RX;
-           return CX.source = this, new hX(XX, this.Bx(), CX.parent, CX.source, CX.doNotCloneChildren)
-         }
-         return new hX(XX, this.Bx(), RX, this, CX)
+       scale(CC) {
+         const DC = this.getSize();
+         DC.width *= CC, DC.height *= CC, this._recreate(DC)
```

#### 24. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L336-L342` → after: `L526-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L526-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/299.js#L526-L528) · [Before (L336-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/299.js#L336-L342)

```diff
-       createInstance(XX) {
-         const RX = new PX(XX, this);
-         if (this.zk) {
-           RX.zk = {};
-           for (const XX in this.zk) RX.zk[XX] = this.zk[XX]
-         }
-         return RX
+       scaleTo(CC, DC) {
+         const lC = this.getSize();
+         lC.width = CC, lC.height = DC, this._recreate(lC)
```

#### 25. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L344-L345` → after: `L530-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L530-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/299.js#L530-L553) · [Before (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/299.js#L344-L345)

```diff
-       serialize(XX) {
-         super.serialize(XX), XX.color = this.color.CaX(), XX.alpha = this.alpha
+       getContext() {
+         return this._context
+       }
+       clear(CC) {
+         const DC = this.getSize();
+         CC && (this._context.fillStyle = CC), this._context.clearRect(0, 0, DC.width, DC.height)
+       }
+       update(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === CC || CC, DC, this._format || void 0, void 0, lC)
+       }
+       drawText(CC, DC, lC, oC, aC, PC, AC) {
+         let KC = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
+         const LC = this.getSize();
+         if (PC && (this._context.fillStyle = PC, this._context.fillRect(0, 0, LC.width, LC.height)), this._context.font = oC, null === DC || void 0 === DC) {
+ ... (8 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L347-L349` → after: `L555-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L555-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/299.js#L555-L575) · [Before (L347-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/299.js#L347-L349)

```diff
-       static Parse(XX, RX) {
-         const CX = new hX(XX.name, RX);
-         return CX.color = nX.b.FromArray(XX.color), CX.alpha = XX.alpha, CX
+       dispose() {
+         super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
+       }
+       clone() {
+         const CC = this.YV();
+         if (!CC) return this;
+         const DC = this.getSize(),
+           lC = new vC(this.name, DC, CC, this._generateMipMaps);
+         return lC.hasAlpha = this.hasAlpha, lC.level = this.level, lC.wrapU = this.wrapU, lC.wrapV = this.wrapV, lC
+       }
+       serialize() {
+         const CC = this.YV();
+         CC && !CC.isReady() && oC.c.Warn("The scene must be ready before serializing the dynamic texture");
+         const DC = super.serialize();
+         return vC._IsCanvasElement(this._canvas) && (DC.base64String = this._canvas.toDataURL()), DC.invertY = this._invertY, DC.samplingMode = this.samplingMode, DC
+       }
+ ... (5 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L352-L355` → after: `L578-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L578-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/299.js#L578-L586) · [Before (L352-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/299.js#L352-L355)

```diff
-     hX.ForceGLSL = !1;
-     class PX extends iX.b {
-       constructor(XX, RX) {
-         super(XX, RX), this.intersectionThreshold = RX.intersectionThreshold
+   },
+   43485: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => aC
+     });
+     var oC = lC(43006);
+     class aC extends oC.c {
+       get depth() {
+         return this._depth
```

#### 28. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L357-L358` → after: `L588-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L588-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/299.js#L588-L604) · [Before (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/299.js#L357-L358)

```diff
-       getClassName() {
-         return "InstancedLinesMesh"
+       constructor(CC, DC, lC, aC, PC, AC) {
+         let KC = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
+           LC = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+           vC = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : oC.c.TRILINEAR_SAMPLINGMODE,
+           bC = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
+           cC = arguments.length > 10 ? arguments[10] : void 0,
+           hC = arguments.length > 11 ? arguments[11] : void 0;
+         super(null, AC, !KC, LC), this.format = PC, this._texture = AC.eQ().createRawTexture2DArray(CC, DC, lC, aC, PC, KC, LC, vC, null, bC, cC ?? 0, hC), this._depth = aC, this.is2DArray = !0
+       }
+       update(CC) {
+         this.updateMipLevel(CC, 0)
+       }
+       updateMipLevel(CC, DC) {
+         this._texture && this._getEngine().updateRawTexture2DArray(this._texture, CC, this._texture.format, this._texture.invertY, null, this._texture.type, DC)
+       }
+       static CreateRGBATexture(CC, DC, lC, oC, PC) {
+ ... (1 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L361-L365` → after: `L607-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L607-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/299.js#L607-L620) · [Before (L361-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/299.js#L361-L365)

```diff
-     let GX = !1;
- 
-     function NX() {
-       GX || (GX = !0, oX.e._LinesMeshParser = (XX, RX) => hX.Parse(XX, RX))
-     }(fX = hX.prototype).enableEdgesRendering ?? (fX.enableEdgesRendering = (0, dX.g)("LinesMesh", "enableEdgesRendering")), (aX = PX.prototype).enableEdgesRendering ?? (aX.enableEdgesRendering = (0, dX.g)("InstancedLinesMesh", "enableEdgesRendering"))
+   },
+   43476: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => oC.e
+     });
+     var oC = lC(42899);
+     (0, oC.g)()
+   },
+   42639: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => oC.e
+     });
+     var oC = lC(42644);
+     (0, oC.b)()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/300.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/300.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008)

#### 1. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/300.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/300.js#L4)

```diff
-   42445: (XX, RX, CX) => {
+   42747: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L6-L11` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/300.js#L6) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/300.js#L6-L11)

```diff
-       e: () => zX,
-       f: () => jX,
-       g: () => TX,
-       k: () => uX,
-       o: () => QX,
-       r: () => bX
+       c: () => SC
```

#### 3. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L13-L45` → after: `L8-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L8-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/300.js#L8-L41) · [Before (L13-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/300.js#L13-L45)

```diff
-     var fX = CX(41994),
-       aX = CX(42062),
-       nX = CX(38547),
-       AX = CX(42111),
-       oX = CX(42447),
-       iX = CX(42322),
-       LX = CX(42025),
-       cX = CX(42316),
-       dX = CX(38574),
-       hX = CX(42302),
-       PX = CX(42297),
-       GX = CX(42339),
-       NX = CX(38593);
-     const eX = {
-       effect: null,
-       subMesh: null
- ... (17 more removed lines; see GitHub link above)
+     var oC = lC(42530),
+       aC = lC(42534),
+       PC = lC(39144),
+       AC = lC(42752),
+       KC = lC(42781),
+       LC = lC(42726),
+       vC = lC(42651);
+     let bC = (() => {
+       var CC;
+       let DC, lC, AC, KC, bC, cC, hC, kC, QC, rC, yC, iC = [],
+         XC = [],
+         RC = [],
+         EC = [],
+         xC = [],
+         nC = [],
+         wC = [],
+ ... (18 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L47-L133` → after: `L43-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L43-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/300.js#L43-L57) · [Before (L47-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/300.js#L47-L133)

```diff
-       }
-       get shaderPath() {
-         return this._shaderPath
-       }
-       set shaderPath(XX) {
-         this._shaderPath = XX
-       }
-       get options() {
-         return this._options
-       }
-       get isMultiview() {
-         return this._multiview
-       }
-       getClassName() {
-         return "ShaderMaterial"
-       }
- ... (71 more removed lines; see GitHub link above)
+         attachControl(CC) {
+           CC = vC.j.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.YV(), this._engine = this._scene.eQ(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
+             this._keys.length = 0
+           })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((DC => {
+             const lC = DC.event;
+             if (!lC.metaKey)
+               if (DC.type === LC.b.KEYDOWN) {
+                 if (-1 !== this.keysUp.indexOf(lC.keyCode) || -1 !== this.keysDown.indexOf(lC.keyCode) || -1 !== this.keysLeft.indexOf(lC.keyCode) || -1 !== this.keysRight.indexOf(lC.keyCode) || -1 !== this.keysUpward.indexOf(lC.keyCode) || -1 !== this.keysDownward.indexOf(lC.key … [truncated]
+                   -1 === this._keys.indexOf(lC.keyCode) && this._keys.push(lC.keyCode), CC || lC.preventDefault()
+                 }
+               } else if (-1 !== this.keysUp.indexOf(lC.keyCode) || -1 !== this.keysDown.indexOf(lC.keyCode) || -1 !== this.keysLeft.indexOf(lC.keyCode) || -1 !== this.keysRight.indexOf(lC.keyCode) || -1 !== this.keysUpward.indexOf(lC.keyCode) || -1 !== this.keysDownward.indexOf(l … [truncated]
+               const DC = this._keys.indexOf(lC.keyCode);
+               DC >= 0 && this._keys.splice(DC, 1), CC || lC.preventDefault()
+             }
+           })))
```

#### 5. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L135-L239` → after: `L59-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L59-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/300.js#L59-L104) · [Before (L135-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/300.js#L135-L239)

```diff
-         return this._matrixArrays[XX] = CX, this
-       }
-       setMatrix3x3(XX, RX) {
-         return this._checkUniform(XX), this._matrices3x3[XX] = RX, this
-       }
-       setMatrix2x2(XX, RX) {
-         return this._checkUniform(XX), this._matrices2x2[XX] = RX, this
-       }
-       setArray2(XX, RX) {
-         return this._checkUniform(XX), this._vectors2Arrays[XX] = RX, this
-       }
-       setArray3(XX, RX) {
-         return this._checkUniform(XX), this._vectors3Arrays[XX] = RX, this
-       }
-       setArray4(XX, RX) {
-         return this._checkUniform(XX), this._vectors4Arrays[XX] = RX, this
- ... (89 more removed lines; see GitHub link above)
+         detachControl() {
+           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
+         }
+         checkInputs() {
+           if (this._onKeyboardObserver) {
+             const CC = this.camera,
+               DC = CC.movement.input,
+               lC = DC.getEntry("keyboard", "translate"),
+               oC = DC.getEntry("keyboard", "rotate"),
+               aC = oC?.sensitivity ?? 1,
+               AC = CC._localDirection.ZDC(0, 0, 0);
+             for (let PC = 0; PC < this._keys.length; PC++) {
+               const DC = this._keys[PC]; - 1 !== this.keysLeft.indexOf(DC) ? AC.x -= 1 : -1 !== this.keysUp.indexOf(DC) ? AC.z += 1 : -1 !== this.keysRight.indexOf(DC) ? AC.x += 1 : -1 !== this.keysDown.indexOf(DC) ? AC.z -= 1 : -1 !== this.keysUpward.indexOf(DC) ? AC.y += 1 : -1 … [truncated]
+             }
+             if (lC && (0 !== AC.x || 0 !== AC.y || 0 !== AC.z)) {
+               const DC = CC._computeLocalCameraSpeed() * (lC.sensitivity ?? 1);
+ ... (30 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L241-L398` → after: `L106-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L106-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/300.js#L106-L321) · [Before (L241-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/300.js#L241-L398)

```diff
-           shaderLanguage: this._options.shaderLanguage,
-           extraInitializationsAsync: this._options.extraInitializationsAsync
-         }, oX), fX ? CX.setEffect(pX, JX, this._materialContext) : zX && zX.setEffect(pX, JX), this._onEffectCreatedObservable && (eX.effect = pX, eX.subMesh = CX ?? XX?.yJ[0] ?? null, this._onEffectCreatedObservable.notifyObservers(eX))), zX._wasPreviouslyUsingInstances = !!RX,  … [truncated]
-       }
-       bindOnlyWorldMatrix(XX, RX) {
-         const CX = RX ?? this.getEffect();
-         if (!CX) return;
-         const fX = this._options.uniforms; - 1 !== fX.indexOf("world") && CX.setMatrix("world", XX);
-         const aX = this.Bx(); - 1 !== fX.indexOf("worldView") && (XX.multiplyToRef(aX.getViewMatrix(), this._cachedWorldViewMatrix), CX.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== fX.indexOf("worldViewProjection") && (XX.multiplyToRef(aX.getTransformMatrix(), thi … [truncated]
-       }
-       bindForSubMesh(XX, RX, CX) {
-         this.bind(XX, RX, CX._drawWrapperOverride?.effect, CX)
-       }
-       bind(XX, RX, CX, fX) {
-         const aX = fX && this._storeEffectOnSubMeshes,
-           nX = CX ?? (aX ? fX.effect : this.getEffect());
- ... (142 more removed lines; see GitHub link above)
+           metadata: PC
+         }, iC, XC), (0, oC.g)(null, null, lC, {
+           kind: "field",
+           name: "keysUpward",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "keysUpward" in CC,
+             get: CC => CC.keysUpward,
+             set: (CC, DC) => {
+               CC.keysUpward = DC
+             }
+           },
+           metadata: PC
+         }, RC, EC), (0, oC.g)(null, null, AC, {
+           kind: "field",
+ ... (200 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L401-L470` → after: `L325-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L325-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/300.js#L325-L450) · [Before (L401-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/300.js#L401-L470)

```diff
-         this._textures = {}, this._internalTextures = {}, super.dispose(XX, RX, CX)
-       }
-       serialize() {
-         const XX = fX.d.Serialize(this);
-         let RX;
-         for (RX in XX.customType = "BABYLON.ShaderMaterial", XX.uniqueId = this.uniqueId, XX.options = this._options, XX.shaderPath = this._shaderPath, XX.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, XX.stencil = this.stencil.serialize(), XX.textures = {}, this._texture … [truncated]
-         for (RX in XX.textureArrays = {}, this._textureArrays) {
-           XX.textureArrays[RX] = [];
-           const CX = this._textureArrays[RX];
-           for (let fX = 0; fX < CX.length; fX++) XX.textureArrays[RX].push(CX[fX].serialize())
-         }
-         for (RX in XX.ints = {}, this._ints) XX.ints[RX] = this._ints[RX];
-         for (RX in XX.uints = {}, this._uints) XX.uints[RX] = this._uints[RX];
-         for (RX in XX.floats = {}, this._floats) XX.floats[RX] = this._floats[RX];
-         for (RX in XX.floatsArrays = {}, this._floatsArrays) XX.floatsArrays[RX] = this._floatsArrays[RX];
-         for (RX in XX.colors3 = {}, this._colors3) {
- ... (54 more removed lines; see GitHub link above)
+         getClassName() {
+           return "FreeCameraMouseInput"
+         }
+         getSimpleName() {
+           return "mouse"
+         }
+       }, (() => {
+         const vC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         DC = [(0, aC.J)()], lC = [(0, aC.J)()], (0, oC.g)(null, null, DC, {
+           kind: "field",
+           name: "buttons",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "buttons" in CC,
+             get: CC => CC.buttons,
+ ... (110 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L473-L479` → after: `L797-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L797-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/300.js#L797-L798) · [Before (L473-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/300.js#L473-L479)

```diff
-       for (AX in XX.colors3Arrays) {
-         const RX = XX.colors3Arrays[AX].reduce(((XX, RX, CX) => (CX % 3 === 0 ? XX.push([RX]) : XX[XX.length - 1].push(RX), XX)), []).map((XX => ({
-           r: XX[0],
-           g: XX[1],
-           b: XX[2]
-         })));
-         aX.setColor3Array(AX, RX)
+       addKeyboard() {
+         return this.add(new bC), this
```

#### 9. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L481-L488` → after: `L800-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L800-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/300.js#L800-L802) · [Before (L481-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/300.js#L481-L488)

```diff
-       for (AX in XX.colors4) {
-         const RX = XX.colors4[AX];
-         aX.setColor4(AX, {
-           r: RX[0],
-           g: RX[1],
-           b: RX[2],
-           a: RX[3]
-         })
+       addMouse() {
+         let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         return this._mouseInput || (this._mouseInput = new kC(CC), this.add(this._mouseInput)), this
```

#### 10. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L490-L497` → after: `L804-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L804-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/300.js#L804-L805) · [Before (L490-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/300.js#L490-L497)

```diff
-       for (AX in XX.colors4Arrays) {
-         const RX = XX.colors4Arrays[AX].reduce(((XX, RX, CX) => (CX % 4 === 0 ? XX.push([RX]) : XX[XX.length - 1].push(RX), XX)), []).map((XX => ({
-           r: XX[0],
-           g: XX[1],
-           b: XX[2],
-           a: XX[3]
-         })));
-         aX.setColor4Array(AX, RX)
+       removeMouse() {
+         return this._mouseInput && this.remove(this._mouseInput), this
```

#### 11. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L499-L504` → after: `L807-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L807-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/300.js#L807-L808) · [Before (L499-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/300.js#L499-L504)

```diff
-       for (AX in XX.vectors2) {
-         const RX = XX.vectors2[AX];
-         aX.setVector2(AX, {
-           x: RX[0],
-           y: RX[1]
-         })
+       addMouseWheel() {
+         return this._mouseWheelInput || (this._mouseWheelInput = new iC, this.add(this._mouseWheelInput)), this
```

#### 12. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L506-L512` → after: `L810-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/300.js#L810-L811) · [Before (L506-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/300.js#L506-L512)

```diff
-       for (AX in XX.vectors3) {
-         const RX = XX.vectors3[AX];
-         aX.setVector3(AX, {
-           x: RX[0],
-           y: RX[1],
-           z: RX[2]
-         })
+       removeMouseWheel() {
+         return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
```

#### 13. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L514-L521` → after: `L813-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L813-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/300.js#L813-L817) · [Before (L514-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/300.js#L514-L521)

```diff
-       for (AX in XX.vectors4) {
-         const RX = XX.vectors4[AX];
-         aX.setVector4(AX, {
-           x: RX[0],
-           y: RX[1],
-           z: RX[2],
-           w: RX[3]
-         })
+       addTouch() {
+         return this.add(new XC), this
+       }
+       clear() {
+         super.clear(), this._mouseInput = null
```

#### 14. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L523-L569` → after: `L819-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L819-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/300.js#L819-L1033) · [Before (L523-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/300.js#L523-L569)

```diff
-       for (AX in XX.quaternions) aX.setQuaternion(AX, nX.f.FromArray(XX.quaternions[AX]));
-       for (AX in XX.matrices) aX.setMatrix(AX, nX.b.FromArray(XX.matrices[AX]));
-       const iX = aX;
-       for (AX in XX.matrixArray) iX._matrixArrays[AX] = new Float32Array(XX.matrixArray[AX]);
-       for (AX in XX.matrices3x3) aX.setMatrix3x3(AX, XX.matrices3x3[AX]);
-       for (AX in XX.matrices2x2) aX.setMatrix2x2(AX, XX.matrices2x2[AX]);
-       for (AX in XX.vectors2Arrays) aX.setArray2(AX, XX.vectors2Arrays[AX]);
-       for (AX in XX.vectors3Arrays) aX.setArray3(AX, XX.vectors3Arrays[AX]);
-       for (AX in XX.vectors4Arrays) aX.setArray4(AX, XX.vectors4Arrays[AX]);
-       for (AX in XX.quaternionsArrays) aX.setArray4(AX, XX.quaternionsArrays[AX]);
-       return aX
-     }
-     async function TX(XX, RX, CX) {
-       let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
-       return await new Promise(((aX, nX) => {
-         const AX = new LX.c;
- ... (31 more removed lines; see GitHub link above)
+     }(RC = wC.prototype).addDeviceOrientation ?? (RC.addDeviceOrientation = (0, nC.i)("FreeCameraInputsManager", "addDeviceOrientation")), (EC = wC.prototype).addVirtualJoystick ?? (EC.addVirtualJoystick = (0, nC.i)("FreeCameraInputsManager", "addVirtualJoystick")), (xC = wC.prot … [truncated]
+     var uC = lC(42421),
+       jC = lC(39182);
+     let SC = (() => {
+         var CC;
+         let DC, lC, KC, LC, bC = AC.f,
+           cC = [],
+           hC = [],
+           kC = [],
+           QC = [],
+           rC = [],
+           yC = [],
+           iC = [],
+           XC = [];
+         return CC = class extends bC {
+           get angularSensibility() {
+ ... (199 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/301.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/301.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad)

#### 1. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L4-L6)

```diff
-   42461: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       default: () => MC
+   42801: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => hC
```

#### 2. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L8-L154` → after: `L8-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L8-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L8-L121) · [Before (L8-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L8-L154)

```diff
-     var fX = CX(58),
-       aX = CX(1189),
-       nX = CX.n(aX);
-     const AX = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
-       oX = 3e3;
- 
-     function iX(XX) {
-       return XX.down && XX.inPlay && !XX.bound
-     }
- 
-     function LX(XX, RX) {
-       let CX = 0,
-         fX = XX.length;
-       for (; CX < fX;) {
-         const aX = CX + fX >> 1;
-         XX[aX].atMs <= RX ? CX = aX + 1 : fX = aX
- ... (131 more removed lines; see GitHub link above)
+     var oC = lC(42530),
+       aC = lC(42534),
+       PC = lC(39144),
+       AC = lC(39268),
+       KC = lC(42763),
+       LC = lC(42694),
+       vC = lC(39182),
+       bC = lC(42744),
+       cC = lC(42557);
+     let hC = (() => {
+       var CC, DC;
+       let lC, hC, kC, QC, rC, yC, iC, XC, RC, EC, xC, nC, wC, uC = KC.c,
+         jC = [],
+         SC = [],
+         BC = [],
+         sC = [],
+ ... (98 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L156-L173` → after: `L123-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L123-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L123-L125) · [Before (L156-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L156-L173)

```diff
-         }), [XX])
-       }(RX, pX, SX), (0, fX.useEffect)((() => {
-         const XX = SX.current,
-           RX = new ResizeObserver((() => {
-             WX(XX.clientWidth)
-           }));
-         return RX.observe(XX), () => {
-           RX.disconnect()
-         }
-       }), []);
-       const VX = (0, fX.useMemo)((() => 0 === zX ? null : function(XX, RX, CX) {
-           const fX = Math.max(1, Math.min(CX, Math.floor(RX.durationMs / GX))),
-             aX = RX.durationMs / fX,
-             nX = new Array(fX).fill(0);
-           for (const AX of XX) RX.contains(AX.atMs) && nX[Math.min(fX - 1, Math.floor(RX.toPosition(AX.atMs) / aX))]++;
-           return {
- ... (2 more removed lines; see GitHub link above)
+           if (this.transferTexturesToEffect(lC, PC), DC.shadowsEnabled && this.shadowEnabled && aC) {
+             const CC = this.getShadowGenerator(DC.activeCamera) ?? this.getShadowGenerator();
+             CC && (CC.bindShadowLight(PC, lC), KC = !0)
```

#### 4. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L175-L204` → after: `L127-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L127-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L127-L162) · [Before (L175-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L175-L204)

```diff
-         }(CX, hX, Math.round(zX))), [CX, hX, zX]),
-         MX = RX.lowFps,
-         UX = (0, fX.useMemo)((() => null === VX ? null : (XX, RX, CX, fX) => {
-           ! function(XX, RX, CX, fX, aX, nX) {
-             XX.clearRect(0, 0, CX, fX);
-             const AX = CX / RX.fps.length;
-             RX.fps.forEach(((RX, CX) => {
-               if (null === RX) return;
-               const oX = Math.max(1, Math.min(RX, NX) / NX * fX);
-               XX.fillStyle = RX < aX ? nX.lowFps : nX.fps, XX.fillRect(CX * AX, fX - oX, Math.max(1, AX), oX)
-             }))
-           }(XX, VX, RX, CX, MX, {
-             fps: TX(fX, "--brv-fps"),
-             lowFps: TX(fX, "--brv-low-fps")
-           })
-         }), [VX, MX]),
- ... (14 more removed lines; see GitHub link above)
+           KC ? this._uniformBuffer.update() : this._uniformBuffer.bindUniformBuffer()
+         }
+         getClassName() {
+           return "Light"
+         }
+         toString(CC) {
+           let DC = "Name: " + this.name;
+           if (DC += ", type: " + ["Point", "Directional", "Spot", "Hemispheric", "Clustered"][this.getTypeID()], this.animations)
+             for (let lC = 0; lC < this.animations.length; lC++) DC += ", animation[0]: " + this.animations[lC].toString(CC);
+           return DC
+         }
+         _syncParentEnabledState() {
+           super._syncParentEnabledState(), this.jT() || this._resyncMeshes()
+         }
+         fn(CC) {
+           super.fn(CC), this._resyncMeshes()
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L206-L219` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L164) · [Before (L206-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L206-L219)

```diff
-           }(aX.keys, hX, Math.max(1, Math.round(zX)));
-           return (RX, CX, fX, aX) => {
-             ! function(XX, RX, CX, fX, aX) {
-               XX.clearRect(0, 0, CX, fX);
-               const nX = CX / RX.presses.length;
-               RX.presses.forEach(((CX, AX) => {
-                 if (0 === CX) return;
-                 const oX = RX.unbound[AX] > 0;
-                 XX.globalAlpha = oX ? 1 : Math.min(1, .35 + .15 * CX), XX.fillStyle = oX ? aX.unbound : aX.presses, XX.fillRect(AX * nX, 0, Math.max(oX ? 2 : 1, nX), fX)
-               })), XX.globalAlpha = 1
-             }(RX, XX, CX, fX, {
-               presses: TX(aX, "--brv-key-press"),
-               unbound: TX(aX, "--brv-key-unbound")
-             })
+             this._shadowGenerators = null
```

#### 6. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L221-L232` → after: `L166-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L166-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L166-L190) · [Before (L221-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L221-L232)

```diff
-         }), [aX, hX, zX]),
-         xX = (0, fX.useMemo)((() => function(XX) {
-           const RX = [];
-           for (const fX of XX) {
-             var CX;
-             if (!iX(fX)) continue;
-             let XX = RX.at(-1);
-             (void 0 === XX || fX.atMs - XX.endMs > oX) && (XX = {
-               startMs: fX.atMs,
-               endMs: fX.atMs,
-               counts: new Map
-             }, RX.push(XX)), XX.endMs = fX.atMs, XX.counts.set(fX.code, (null !== (CX = XX.counts.get(fX.code)) && void 0 !== CX ? CX : 0) + 1)
+           if (this.YV().stopAnimation(this), this._parentContainer) {
+             const CC = this._parentContainer.lights.indexOf(this);
+             CC > -1 && this._parentContainer.lights.splice(CC, 1), this._parentContainer = null
+           }
+           for (const lC of this.YV().meshes) lC._removeLightSource(this, !0);
+           this._uniformBuffer.dispose(), this.YV().removeLight(this), super.dispose(CC, DC)
+         }
+         getTypeID() {
+           return 0
+         }
+         getScaledIntensity() {
+           return this._photometricScale * this.intensity
+         }
+         clone(DC) {
+           let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+           const oC = CC.GetConstructorFromName(this.getTypeID(), DC, this.YV());
+ ... (9 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L234-L243` → after: `L192-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L192-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L192-L211) · [Before (L234-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L234-L243)

```diff
-           return RX.map((XX => {
-             let {
-               startMs: RX,
-               endMs: CX,
-               counts: fX
-             } = XX;
-             return {
-               startMs: RX,
-               endMs: CX,
-               keys: [...fX].sort(dX)
+           if (this.includedOnlyMeshes.length > 0) {
+             CC.includedOnlyMeshesIds = [];
+             for (const DC of this.includedOnlyMeshes) CC.includedOnlyMeshesIds.push(DC.id)
+           }
+           return cC.e.AppendSerializedAnimations(this, CC), CC.Ey = this.serializeAnimationRanges(), CC.isEnabled = this.isEnabled(), CC
+         }
+         static GetConstructorFromName(CC, DC, lC) {
+           const oC = KC.c.Construct("Light_Type_" + CC, DC, lC);
+           return oC || null
+         }
+         static Parse(DC, lC) {
+           let oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
+           const aC = CC.GetConstructorFromName(DC.type, DC.name, lC);
+           if (!aC) return null;
+           const PC = cC.e.Parse(aC, DC, lC, oC);
+           if (DC.excludedMeshesIds && (PC._excludedMeshesIds = DC.excludedMeshesIds), DC.includedOnlyMeshesIds && (PC._includedOnlyMeshesIds = DC.includedOnlyMeshesIds), void 0 !== DC.parentId && (PC._waitingParentId = DC.parentId), void 0 !== DC.parentInstanceIndex && (PC._waiti … [truncated]
+ ... (4 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L245-L253` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L213) · [Before (L245-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L245-L253)

```diff
-           }))
-         }(aX.keys.filter((XX => hX.contains(XX.atMs))))), [aX.keys, hX]),
-         yX = XX => hX.toPosition(XX) / BX * 100,
-         kX = XX => yX(XX) / 100 * zX,
-         mX = XX => {
-           const RX = SX.current.getBoundingClientRect();
-           return {
-             px: XX - RX.left,
-             positionMs: Math.max(0, Math.min(RX.width, XX - RX.left)) / RX.width * BX
+             KC.c.ParseAnimationRanges(PC, DC, lC)
```

#### 9. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L255-L303` → after: `L215-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L215-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L215-L275) · [Before (L255-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L255-L303)

```diff
-         },
-         vX = null === ZX || 0 === zX ? null : {
-           px: ZX,
-           positionMs: Math.max(0, Math.min(zX, ZX)) / zX * BX
-         },
-         KX = null === vX || null === VX ? null : function(XX, RX) {
-           const CX = Math.max(0, Math.min(XX.fps.length - 1, Math.floor(RX / XX.bucketMs))),
-             fX = XX.fps[CX];
-           return null === fX ? null : Math.round(fX)
-         }(VX, vX.positionMs),
-         qX = null !== vX && LX.some((XX => vX.px >= kX(XX.startMs) && vX.px < kX(XX.endMs))),
-         lX = null === vX ? void 0 : nX.find((XX => {
-           var RX;
-           return vX.px >= kX(XX.atMs) - bX && vX.px <= kX(null !== (RX = XX.endMs) && void 0 !== RX ? RX : XX.atMs) + bX
-         })),
-         YX = null === vX ? void 0 : xX.find((XX => vX.px >= kX(XX.startMs) - bX && vX.px <= kX(XX.endMs) + bX));
- ... (33 more removed lines; see GitHub link above)
+           return DC.autoAnimate && lC.beginAnimation(PC, DC.autoAnimateFrom, DC.autoAnimateTo, DC.autoAnimateLoop, DC.autoAnimateSpeed || 1), void 0 !== DC.isEnabled && PC.fn(DC.isEnabled), PC._onParsed(DC, lC, oC), PC
+         }
+         _onParsed(CC, DC) {}
+         _hookArrayForExcluded(CC) {
+           var DC = this;
+           const lC = CC.push;
+           CC.push = function() {
+             for (var oC = arguments.length, aC = new Array(oC), PC = 0; PC < oC; PC++) aC[PC] = arguments[PC];
+             const AC = lC.apply(CC, aC);
+             if (DC._clusteredContainer) return AC;
+             for (const CC of aC) CC._resyncLightSource(DC);
+             return AC
+           };
+           const oC = CC.splice;
+           CC.splice = (DC, lC) => {
+             const aC = oC.call(CC, DC, lC ?? CC.length);
+ ... (45 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L305-L312` → after: `L277-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L277-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L277-L288) · [Before (L305-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L305-L312)

```diff
-             }, XX.startMs)
-           })), LX.map((XX => {
-             const RX = yX(XX.startMs);
-             return (0, eX.jsx)("div", {
-               className: "brv-seekbar-video-gap",
-               style: {
-                 left: `${RX}%`,
-                 width: yX(XX.endMs) - RX + "%"
+               break;
+             case CC.LIGHTTYPEID_DIRECTIONALLIGHT:
+               switch (oC) {
+                 case CC.INTENSITYMODE_ILLUMINANCE:
+                   DC = 1;
+                   break;
+                 case CC.INTENSITYMODE_LUMINANCE: {
+                   let CC = this.radius;
+                   CC = Math.max(CC, .001);
+                   DC = 2 * Math.PI * (1 - Math.cos(CC));
+                   break
+                 }
```

#### 11. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L314-L320` → after: `L290-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L290-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L290-L348) · [Before (L314-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L314-L320)

```diff
-             }, XX.startMs)
-           })), (0, eX.jsx)("div", {
-             className: "brv-seekbar-progress"
-           }), null !== vX && (0, eX.jsx)("div", {
-             className: "brv-seekbar-hover",
-             style: {
-               left: vX.px
+               break;
+             case CC.LIGHTTYPEID_HEMISPHERICLIGHT:
+             case CC.LIGHTTYPEID_RECT_AREALIGHT:
+               DC = 1
+           }
+           return DC
+         }
+         _reorderLightsInScene() {
+           const CC = this.YV();
+           0 != this._renderPriority && (CC.requireLightSorting = !0), this.YV().sortLightsByPriority()
+         }
+         areLightTexturesReady() {
+           return !0
+         }
+         _isReady() {
+           return !0
+ ... (43 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L347-L370` → after: `L351-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L351-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L351-L473) · [Before (L347-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L347-L370)

```diff
-           children: [QX(vX.positionMs), null !== KX && ` \xb7 ${cX.fps(KX)}`, void 0 !== lX && ` \xb7 ${uX(lX,cX)}`, qX && ` \xb7 ${cX.videoGap}`, void 0 !== YX && ` \xb7 ${cX.unboundKeys((DX=YX.keys,DX.map((XX=>{let[RX,CX]=XX;return CX>1?`${PX(RX)} \xd7${CX}`:PX(RX)})).join(", " … [truncated]
-         })]
-       });
-       var DX
-     }
-     var zX = CX(5379),
-       WX = CX(1275),
-       ZX = CX(5251),
-       JX = CX(1479),
-       pX = CX(1590),
-       BX = CX(1482),
-       VX = CX(7446),
-       MX = CX(5970),
-       UX = CX(5964);
-     const FX = [.5, 1, 2, 4, 8, 16];
-     var xX = CX(42465);
- ... (8 more removed lines; see GitHub link above)
+           metadata: DC
+         }, qC, tC), (0, oC.g)(null, null, lC, {
+           kind: "field",
+           name: "diffuse",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "diffuse" in CC,
+             get: CC => CC.diffuse,
+             set: (CC, DC) => {
+               CC.diffuse = DC
+             }
+           },
+           metadata: DC
+         }, SC, BC), (0, oC.g)(null, null, hC, {
+           kind: "field",
+ ... (107 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L372-L374` → after: `L475-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L475-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L475-L488) · [Before (L372-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L372-L374)

```diff
-       }
-       return CX
-     }
+       })(), CC.FALLOFF_DEFAULT = bC.e.FALLOFF_DEFAULT, CC.FALLOFF_PHYSICAL = bC.e.FALLOFF_PHYSICAL, CC.FALLOFF_GLTF = bC.e.FALLOFF_GLTF, CC.FALLOFF_STANDARD = bC.e.FALLOFF_STANDARD, CC.LIGHTMAP_DEFAULT = bC.e.LIGHTMAP_DEFAULT, CC.LIGHTMAP_SPECULAR = bC.e.LIGHTMAP_SPECULAR, CC.LIG … [truncated]
+     })()
+   },
+   42763: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => cC
+     });
+     var oC = lC(42530),
+       aC = lC(39144),
+       PC = lC(42534),
+       AC = lC(39174),
+       KC = lC(39165),
+       LC = lC(42405),
+       vC = lC(42557);
```

#### 14. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L376-L388` → after: `L490-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L490-L491) · [Before (L376-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L376-L388)

```diff
-       constructor(XX) {
-         this.Je = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.Je = yX(XX), this.positionStarts = [];
-         let RX = 0;
-         for (const CX of this.Je) this.positionStarts.push(RX), RX += CX.endMs - CX.startMs;
-         this.durationMs = RX
-       }
-       get startMs() {
-         var XX, RX;
-         return null !== (XX = null === (RX = this.Je[0]) || void 0 === RX ? void 0 : RX.startMs) && void 0 !== XX ? XX : 0
-       }
-       get endMs() {
-         var XX, RX;
-         return null !== (XX = null === (RX = this.Je.at(-1)) || void 0 === RX ? void 0 : RX.endMs) && void 0 !== XX ? XX : 0
+       constructor() {
+         this._doNotSerialize = !1, this._isDisposed = !1, this._sceneRootNodesIndex = -1, this._isEnabled = !0, this._isParentEnabled = !0, this._isReady = !0, this._onEnabledStateChangedObservable = new AC.c, this._onEffectiveEnabledStateChangedObservable = null, this._onClonedO … [truncated]
```

#### 15. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L390-L393` → after: `L493-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L493-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L493-L508) · [Before (L390-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L390-L393)

```diff
-       toPosition(XX) {
-         for (let RX = 0; RX < this.Je.length; RX++) {
-           const CX = this.Je[RX];
-           if (XX < CX.endMs) return this.positionStarts[RX] + Math.max(0, XX - CX.startMs)
+     }
+     let cC = (() => {
+       var CC;
+       let DC, lC, cC, hC, kC, QC = [],
+         rC = [],
+         yC = [],
+         iC = [],
+         XC = [],
+         RC = [],
+         EC = [],
+         xC = [],
+         nC = [],
+         wC = [];
+       return CC = class {
+         static AddNodeConstructor(CC, DC) {
+           this._NodeConstructors[CC] = DC
```

#### 16. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L395-L409` → after: `L510-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L510-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L510-L512) · [Before (L395-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L395-L409)

```diff
-         return this.durationMs
-       }
-       toTime(XX) {
-         const RX = Math.max(0, Math.min(this.durationMs, XX));
-         for (let CX = this.Je.length - 1; CX >= 0; CX--)
-           if (RX >= this.positionStarts[CX]) return this.Je[CX].startMs + (RX - this.positionStarts[CX]);
-         return this.startMs
-       }
-       contains(XX) {
-         return this.Je.some((RX => XX >= RX.startMs && XX < RX.endMs))
-       }
-       nextPlayableTime(XX) {
-         for (const RX of this.Je) {
-           if (XX < RX.startMs) return RX.startMs;
-           if (XX < RX.endMs) return XX
+         static Construct(CC, DC, lC, oC) {
+           const aC = this._NodeConstructors[CC];
+           return aC ? aC(DC, lC, oC) : null
```

#### 17. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L411-L478` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L514-L515) · [Before (L411-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L411-L478)

```diff
-         return null
-       }
-     }
- 
-     function mX(XX) {
-       return [...XX].sort(((XX, RX) => XX.startMs - RX.startMs))
-     }
- 
-     function vX(XX, RX) {
-       let CX = 1 / 0,
-         fX = -1 / 0;
-       const aX = XX => {
-         CX = Math.min(CX, XX), fX = Math.max(fX, XX)
-       };
-       for (const nX of [...XX.videoSegments, ...XX.telemetryChunks]) aX(nX.startMs), aX(nX.endMs);
-       for (const nX of XX.domEvents) aX(RX.toEpoch(nX.timestamp));
- ... (52 more removed lines; see GitHub link above)
+         set accessibilityTag(CC) {
+           this._accessibilityTag = CC, this.onAccessibilityTagChangedObservable.notifyObservers(CC)
```

#### 18. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L480-L689` → after: `L517-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L517-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L517-L518) · [Before (L480-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L480-L689)

```diff
-         this.samples.sort(((XX, RX) => XX.domMs - RX.domMs))
-       }
-       toEpoch(XX) {
-         return XX + this.offsetAtDom(XX)
-       }
-       toDom(XX) {
-         return XX - this.offsetAtDom(XX)
-       }
-       offsetAtDom(XX) {
-         var RX, CX;
-         let fX = 0,
-           aX = this.samples.length - 1;
-         for (; fX < aX;) {
-           const RX = Math.ceil((fX + aX) / 2);
-           this.samples[RX].domMs <= XX ? fX = RX : aX = RX - 1
-         }
- ... (194 more removed lines; see GitHub link above)
+         get accessibilityTag() {
+           return this._accessibilityTag
```

#### 19. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L691-L696` → after: `L520-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L520-L521) · [Before (L691-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L691-L696)

```diff
-       }
-       replaceUrls(XX) {
-         this.urls.reset(fR(XX));
-         for (const RX of this.chunks) {
-           const CX = XX.find((XX => XX.startMs === RX.chunk.startMs && XX.endMs === RX.chunk.endMs));
-           void 0 !== CX && (RX.chunk = CX, "failed" === RX.status && (RX.status = "idle"))
+         get doNotSerialize() {
+           return !!this._nodeDataStorage._doNotSerialize || !!this._parentNode && this._parentNode.doNotSerialize
```

#### 20. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L698-L740` → after: `L523-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L523-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L523-L533) · [Before (L698-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L698-L740)

```diff
-       }
-       destroy() {
-         this.destroyed = !0, this.urls.destroy()
-       }
-       getUrl(XX) {
-         var RX;
-         if (void 0 === XX.sequence) return null !== (RX = XX.url) && void 0 !== RX ? RX : null;
-         const CX = this.urls.get(XX.sequence);
-         return "string" === typeof CX ? null : CX.url
-       }
-       startLoad(XX, RX, CX) {
-         XX.status = "loading", XX.attempts++, this.loading++, CX(RX).then((RX => {
-           this.destroyed || (XX.status = "loaded", XX.telemetry = RX, this.merge(), this.onLoaded())
-         })).catch((RX => {
-           this.destroyed || (console.error(`Failed to load replay telemetry for ${XX.chunk.startMs}-${XX.chunk.endMs}.`, RX), XX.status = XX.attempts < 2 ? "idle" : "failed", this.onFailed())
-         })).finally((() => {
- ... (27 more removed lines; see GitHub link above)
+         set doNotSerialize(CC) {
+           this._nodeDataStorage._doNotSerialize = CC
+         }
+         jT() {
+           return this._nodeDataStorage._isDisposed
+         }
+         set parent(CC) {
+           if (this._parentNode === CC) return;
+           const DC = this._parentNode;
+           if (this._parentNode && void 0 !== this._parentNode._children && null !== this._parentNode._children) {
+             const DC = this._parentNode._children.indexOf(this); - 1 !== DC && this._parentNode._children.splice(DC, 1), CC || this._nodeDataStorage._isDisposed || this._addToSceneRootNodes()
```

#### 21. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L742-L857` → after: `L535-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L535-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L535-L562) · [Before (L742-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L742-L857)

```diff
-         }(RR(XX.telemetry), XX.endMs)));
-         this.merged = RR(CX), this.hidden = CX.flatMap(((RX, CX) => function(XX, RX) {
-           const CX = [];
-           let fX = null;
-           for (const {
-               atMs: aX,
-               event: nX
-             }
-             of XX.events) "hidden" === nX && null === fX ? fX = aX : "visible" === nX && null !== fX && (CX.push({
-             startMs: fX,
-             endMs: aX
-           }), fX = null);
-           return null !== fX && CX.push({
-             startMs: fX,
-             endMs: RX
-           }), yX(CX)
- ... (100 more removed lines; see GitHub link above)
+           this._parentNode = CC, this._isDirty = !0, this._parentNode && (void 0 !== this._parentNode._children && null !== this._parentNode._children || (this._parentNode._children = new Array), this._parentNode._children.push(this), DC || this._removeFromSceneRootNodes()), this … [truncated]
+         }
+         get parent() {
+           return this._parentNode
+         }
+         get inheritVisibility() {
+           return this._nodeDataStorage._inheritVisibility
+         }
+         set inheritVisibility(CC) {
+           this._nodeDataStorage._inheritVisibility = CC
+         }
+         get isVisible() {
+           return !(this.inheritVisibility && this._parentNode && !this._parentNode.isVisible) && this._nodeDataStorage._isVisible
+         }
+         set isVisible(CC) {
+           this._nodeDataStorage._isVisible = CC
+ ... (12 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L859-L905` → after: `L564-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L564-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L564-L667) · [Before (L859-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L859-L905)

```diff
-           return yX(aX).filter((XX => XX.endMs - XX.startMs >= fX))
-         }(this.activityTimes, RX, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(XX) {
-           const {
-             timeline: RX
-           } = XX;
-           return [...gX(XX.domEvents, XX.domClock), ...XX.telemetry.events.filter((XX => {
-             let {
-               event: RX
-             } = XX;
-             return "contextLost" === RX
-           })).map((XX => {
-             let {
-               atMs: RX
-             } = XX;
-             return {
-               kind: "graphicsCrash",
- ... (31 more removed lines; see GitHub link above)
+         }
+         get animationPropertiesOverride() {
+           return this._animationPropertiesOverride ? this._animationPropertiesOverride : this._scene.animationPropertiesOverride
+         }
+         set animationPropertiesOverride(CC) {
+           this._animationPropertiesOverride = CC
+         }
+         getClassName() {
+           return "Node"
+         }
+         set onDispose(CC) {
+           this._onDisposeObserver && this.DH.remove(this._onDisposeObserver), this._onDisposeObserver = this.DH.add(CC)
+         }
+         get onEnabledStateChangedObservable() {
+           return this._nodeDataStorage._onEnabledStateChangedObservable
+         }
+ ... (88 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L908-L919` → after: `L670-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L670-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L670-L676) · [Before (L908-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L908-L919)

```diff
-       }
-       settle(XX) {
-         const RX = XX.iframe.contentDocument;
-         if (null === RX || void 0 === RX || !RX.documentElement.classList.contains("rrweb-paused")) return;
-         const CX = XX.getMetaData().startTime + XX.getCurrentTime();
-         ! function(XX, RX, CX, fX) {
-           for (const aX of XX) {
-             const XX = aX.effect,
-               nX = CX.get(RX.getId(XX.target)),
-               AX = void 0 === nX ? 1 / 0 : fX - nX,
-               oX = Math.min(Math.max(AX, Number(aX.currentTime)), Number(XX.getComputedTiming().endTime));
-             Number.isFinite(oX) && (aX.currentTime = oX)
+         fn(CC) {
+           if (this._nodeDataStorage._isEnabled === CC) return;
+           const DC = this._hasEffectiveEnabledStateObservers(),
+             lC = DC ? this.isEnabled() : null;
+           if (this._nodeDataStorage._isEnabled = CC, this._syncParentEnabledState(), this._nodeDataStorage._onEnabledStateChangedObservable.notifyObservers(CC), DC) {
+             const CC = this.isEnabled();
+             CC !== lC && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(CC)
```

#### 24. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L921-L931` → after: `L678-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L678-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L678-L688) · [Before (L921-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L921-L931)

```diff
-         }(RX.getAnimations(), XX.getMirror(), this.addedAt, CX)
-       }
-       record(XX) {
-         if (XX.type === xX.c.FullSnapshot) this.addedAt.clear();
-         else if (XX.type === xX.c.IncrementalSnapshot && XX.data.source === xX.d.Mutation) {
-           for (const {
-               id: RX
-             }
-             of XX.data.removes) this.addedAt.delete(RX);
-           for (const {
-               node: RX
+         }
+         isDescendantOf(CC) {
+           return !!this.parent && (this.parent === CC || this.parent.isDescendantOf(CC))
+         }
+         _getDescendants(CC) {
+           let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+             lC = arguments.length > 2 ? arguments[2] : void 0;
+           if (this._children)
+             for (let oC = 0; oC < this._children.length; oC++) {
+               const aC = this._children[oC];
+               lC && !lC(aC) || CC.push(aC), DC || aC._getDescendants(CC, !1, lC)
```

#### 25. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L935-L1161` → after: `L691-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L691-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L691-L709) · [Before (L935-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L935-L1161)

```diff
-       }
-     }
-     const iR = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
-       LR = new Set(["srcset", "imagesrcset"]),
-       cR = new Set(["to", "from", "by", "values"]),
-       dR = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
-       hR = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
-       PR = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
-       GR = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
-       NR = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
-       eR = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
-       bR = /^data:image\/(?!svg)/i,
-       QR = "about:invalid";
- 
-     function TR(XX, RX) {
-       let {
- ... (211 more removed lines; see GitHub link above)
+         getDescendants(CC, DC) {
+           const lC = [];
+           return this._getDescendants(lC, CC, DC), lC
+         }
+         getChildMeshes(CC, DC) {
+           const lC = [];
+           return this._getDescendants(lC, CC, (CC => (!DC || DC(CC)) && void 0 !== CC.cullingStrategy)), lC
+         }
+         getChildren(CC) {
+           let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+           return this.getDescendants(DC, CC)
+         }
+         _setReady(CC) {
+           CC !== this._nodeDataStorage._isReady && (CC ? (this.onReady && this.onReady(this), this._nodeDataStorage._isReady = !0) : this._nodeDataStorage._isReady = !1)
+         }
+         getAnimationByName(CC) {
+ ... (3 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1164-L1352` → after: `L713-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L713-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L713-L716) · [Before (L1164-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L1164-L1352)

```diff
-       }(XX, CX);
-       let nX = null;
-       for (const [oX, iX] of Object.entries(aX)) {
-         const XX = KR(iX, oX, CX);
-         XX !== iX && (nX ??= {
-           ...aX
-         }, nX[oX] = XX)
-       }
-       const {
-         id: AX
-       } = aX;
-       if (null !== CX.pointer && "number" === typeof AX && CX.styleTextIds.has(AX))
-         for (const oX of ["textContent", "value"]) {
-           const XX = aX[oX],
-             RX = "string" === typeof XX ? kR(XX, CX.pointer) : XX;
-           RX !== XX && (nX ??= {
- ... (173 more removed lines; see GitHub link above)
+         createAnimationRange(DC, lC, oC) {
+           if (!this._ranges[DC]) {
+             this._ranges[DC] = CC._AnimationRangeFactory(DC, lC, oC);
+             for (let CC = 0, aC = this.animations.length; CC < aC; CC++) this.animations[CC] && this.animations[CC].createRange(DC, lC, oC)
```

#### 27. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1355-L1453` → after: `L719-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L719-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L719-L722) · [Before (L1355-L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L1355-L1453)

```diff
-       })()))), fX.slice(0, aX)
-     }
- 
-     function OR(XX) {
-       const RX = [];
-       let CX = 0;
-       for (const cX of XX) RX.push(CX), CX += cX.byteLength;
-       let fX = 0;
-       const aX = CX => {
-           for (; RX[fX] > CX;) fX--;
-           for (; fX + 1 < RX.length && RX[fX + 1] <= CX;) fX++;
-           return XX[fX][CX - RX[fX]]
-         },
-         nX = XX => aX(XX) * 2 ** 24 + 65536 * aX(XX + 1) + 256 * aX(XX + 2) + aX(XX + 3);
-       let AX = 0,
-         oX = !1,
- ... (83 more removed lines; see GitHub link above)
+         deleteAnimationRange(CC) {
+           let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+           for (let lC = 0, oC = this.animations.length; lC < oC; lC++) this.animations[lC] && this.animations[lC].deleteRange(CC, DC);
+           this._ranges[CC] = null
```

#### 28. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1455-L1490` → after: `L724-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L724-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L724-L725) · [Before (L1455-L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L1455-L1490)

```diff
-       }
-       return null
-     }
- 
-     function RC(XX, RX) {
-       return (RX - XX.startMs) / 1e3
-     }
- 
-     function CC(XX) {
-       return Math.max(.4, .1 * XX)
-     }
- 
-     function fC(XX) {
-       return Math.max(.0625, Math.min(16, XX))
-     }
-     class aC {
- ... (20 more removed lines; see GitHub link above)
+         getAnimationRange(CC) {
+           return this._ranges[CC] || null
```

#### 29. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1492-L1520` → after: `L727-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L727-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L727-L736) · [Before (L1492-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L1492-L1520)

```diff
-       }
-       failedAt(XX) {
-         const RX = XC(this.segments, XX);
-         return null !== RX && this.failed.has(RX.sequence)
-       }
-       replaceSegments(XX, RX) {
-         for (const CX of this.slots.values()) this.release(CX);
-         this.slots.clear(), this.failed.clear(), this.segments = rR(XX), this.segmentUrls.reset(this.segments), this.still = RX
-       }
-       update(XX) {
-         var RX, CX;
-         this.segmentUrls.update(this.segments, XX, this.clock.speed);
-         const fX = XC(this.segments, XX),
-           aX = function(XX, RX) {
-             const CX = XX.find((XX => XX.startMs > RX));
-             return void 0 === CX ? null : CX.startMs - RX <= ("parts" in CX ? 15e3 : 8e3) ? CX : null
- ... (13 more removed lines; see GitHub link above)
+         clone(DC, lC, oC) {
+           const aC = vC.e.Clone((() => new CC(DC, this.YV())), this);
+           if (lC && (aC.parent = lC), !oC) {
+             const CC = this.getDescendants(!0);
+             for (let lC = 0; lC < CC.length; lC++) {
+               const oC = CC[lC];
+               oC.clone(DC + "." + oC.name, aC)
+             }
+           }
+           return aC
```

#### 30. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1522-L1536` → after: `L738-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L738-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L738-L742) · [Before (L1522-L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L1522-L1536)

```diff
-       }
-       getSyncStats() {
-         const {
-           frames: XX,
-           sumAbsDriftMs: RX,
-           maxAbsDriftMs: CX,
-           withinOneFrame: fX,
-           seeks: aX
-         } = this.stats;
-         return {
-           frames: XX,
-           meanAbsDriftMs: 0 === XX ? 0 : RX / XX,
-           maxAbsDriftMs: CX,
-           withinOneFrame: 0 === XX ? 1 : fX / XX,
-           seeks: aX
+         getAnimationRanges() {
+           const CC = [];
+           let DC;
+           for (DC in this._ranges) CC.push(this._ranges[DC]);
+           return CC
```

#### 31. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1538-L1545` → after: `L744-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L744-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L744-L746) · [Before (L1538-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L1538-L1545)

```diff
-       }
-       resetSyncStats() {
-         this.stats = {
-           frames: 0,
-           sumAbsDriftMs: 0,
-           maxAbsDriftMs: 0,
-           withinOneFrame: 0,
-           seeks: 0
+         beginAnimation(CC, DC, lC, oC) {
+           const aC = this.getAnimationRange(CC);
+           return aC ? this._scene.beginAnimation(this, aC.from, aC.to, DC, lC, oC) : null
```

#### 32. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1547-L1589` → after: `L748-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L748-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L748-L754) · [Before (L1547-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L1547-L1589)

```diff
-       }
-       noteClockJump() {
-         this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null
-       }
-       destroy() {
-         for (const XX of this.slots.values()) this.release(XX);
-         this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
-       }
-       sync(XX, RX) {
-         const {
-           video: CX
-         } = XX;
-         if (CX.seeking) return;
-         const {
-           playing: fX,
-           speed: aX
- ... (27 more removed lines; see GitHub link above)
+         serializeAnimationRanges() {
+           const CC = [];
+           for (const DC in this._ranges) {
+             const lC = this._ranges[DC];
+             if (!lC) continue;
+             const oC = {};
+             oC.name = DC, oC.from = lC.from, oC.to = lC.to, CC.push(oC)
```

#### 33. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1591-L1626` → after: `L756-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L756-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L756-L765) · [Before (L1591-L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L1591-L1626)

```diff
-         }({
-           targetS: RX,
-           currentS: CX.currentTime,
-           playing: nX,
-           speed: aX,
-           frameDurationS: this.frameDurationS
-         });
-         if ("seek" === AX.kind) {
-           const RX = this.seekLatencyS * aX,
-             oX = fX ? nX ? Math.min(RX, CC(aX) / 2) : RX : 0;
-           XX.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, nX && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), CX.currentTime = Math.max(0, AX.mediaTimeS + oX)
-         } else "rate" === AX.kind && Math.abs(CX.playbackRate - AX.playbackRate) > .001 && (CX.playbackRate = AX.playbackRate);
-         nX && CX.paused && CX.currentTime < CX.duration ? (CX.playbackRate = fC(aX), CX.play().catch((XX => {
-           console.warn("Replay video refused to play.", XX)
-         }))) : nX || CX.paused || CX.pause()
-       }
- ... (20 more removed lines; see GitHub link above)
+           return CC
+         }
+         computeWorldMatrix(CC) {
+           return this._worldMatrix || (this._worldMatrix = aC.d.Identity()), this._worldMatrix
+         }
+         dispose(CC) {
+           let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           if (this._nodeDataStorage._isDisposed = !0, !CC) {
+             const lC = this.getDescendants(!0);
+             for (const oC of lC) oC.dispose(CC, DC)
```

#### 34. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1628-L1679` → after: `L767-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L767-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L767-L797) · [Before (L1628-L1679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L1628-L1679)

```diff
-         })), aX.addEventListener("loadeddata", (() => {
-           this.slots.get(XX.sequence) === nX && this.failed.delete(XX.sequence)
-         })), aX.addEventListener("error", (() => {
-           this.slots.get(XX.sequence) === nX && (console.error(`Replay video segment ${XX.sequence} failed to load.`, aX.error), this.markFailed(XX))
-         })), this.watchFrames(nX), this.element.appendChild(aX), this.slots.set(XX.sequence, nX), nX
-       }
-       loadParts(XX, RX) {
-         this.blobs.load(XX.segment.sequence, RX, XX.abort.signal).then((RX => {
-           if (this.slots.get(XX.segment.sequence) === XX) return null === RX ? (console.error(`Replay video segment ${XX.segment.sequence} has no playable parts.`), void this.markFailed(XX.segment)) : void this.playBlob(XX, RX)
-         }), (RX => {
-           this.slots.get(XX.segment.sequence) === XX && (console.error(`Replay video segment ${XX.segment.sequence} failed to load.`, RX), this.markFailed(XX.segment))
-         }))
-       }
-       playBlob(XX, RX) {
-         XX.objectUrl = URL.createObjectURL(RX), XX.video.src = XX.objectUrl
-       }
- ... (36 more removed lines; see GitHub link above)
+           this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.DH.notifyObservers(this), this.DH.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
+           for (const lC of this._behaviors) lC.detach();
+           this._behaviors.length = 0, this.metadata = null
+         }
+         static ParseAnimationRanges(CC, DC, lC) {
+           if (DC.Ey)
+             for (let oC = 0; oC < DC.Ey.length; oC++) {
+               const lC = DC.Ey[oC];
+               CC.createAnimationRange(lC.name, lC.from, lC.to)
+             }
+         }
+         getHierarchyBoundingVectors() {
+           let CC, DC, lC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+             oC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+           this.YV().incrementRenderId(), this.computeWorldMatrix(!0);
+           const PC = this;
+ ... (15 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1681-L1715` → after: `L799-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L799-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L799-L801) · [Before (L1681-L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L1681-L1715)

```diff
-           this.lastPresented = {
-             slot: XX,
-             mediaTimeS: aX.mediaTime,
-             clockMediaTimeS: oX
-           }, RX.requestVideoFrameCallback(CX)
-         };
-         RX.requestVideoFrameCallback(CX)
-       }
-     }
-     const nC = 1 / 30,
-       AC = ["#noa-canvas", "#noa-container"];
-     class oC {
-       constructor(XX, RX) {
-         var CX, fX, aX, nX, AX, oX, iX, LX;
-         let cX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
- ... (19 more removed lines; see GitHub link above)
+           return {
+             min: CC,
+             max: DC
```

#### 36. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L1760-L2152` → after: `L804-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L804-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L804-L815) · [Before (L1760-L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L1760-L2152)

```diff
-       }
-       getPositionMs() {
-         return this.timeline.toPosition(this.clock.timeMs())
-       }
-       getSyncStats() {
-         return this.videoLayer.getSyncStats()
-       }
-       resetSyncStats() {
-         this.videoLayer.resetSyncStats()
-       }
-       play() {
-         this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
-       }
-       pause() {
-         this.clock.pause(), this.syncDom(), this.emit()
-       }
- ... (377 more removed lines; see GitHub link above)
+       }, (() => {
+         const aC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         DC = [(0, PC.J)()], lC = [(0, PC.J)()], cC = [(0, PC.J)()], hC = [(0, PC.J)()], kC = [(0, PC.J)()], (0, oC.g)(null, null, DC, {
+           kind: "field",
+           name: "name",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "name" in CC,
+             get: CC => CC.name,
+             set: (CC, DC) => {
+               CC.name = DC
```

#### 37. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2154-L2179` → after: `L817-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L817-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L817-L828) · [Before (L2154-L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L2154-L2179)

```diff
-           }(XX);
-           null !== RX && null !== PX && null !== NX && (XX.preventDefault(), function(XX, RX, CX, fX) {
-             switch (RX.type) {
-               case "togglePlay":
-                 XX.togglePlay();
-                 break;
-               case "seekBy":
-                 XX.seekBy(RX.deltaMs);
-                 break;
-               case "stepFrame":
-                 XX.stepFrame(RX.direction);
-                 break;
-               case "setSpeed":
-                 XX.setSpeed(RX.speed);
-                 break;
-               case "chapter":
- ... (10 more removed lines; see GitHub link above)
+           },
+           metadata: aC
+         }, QC, rC), (0, oC.g)(null, null, lC, {
+           kind: "field",
+           name: "id",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "id" in CC,
+             get: CC => CC.id,
+             set: (CC, DC) => {
+               CC.id = DC
```

#### 38. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2192-L2342` → after: `L831-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L831-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L831-L842) · [Before (L2192-L2342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L2192-L2342)

```diff
-           children: [null !== NX && null !== NX.notice && (0, eX.jsx)("div", {
-             className: "brv-overlay",
-             children: AX[NX.notice]
-           }), null !== PX && TX && zX && (0, eX.jsx)(PC, {
-             controller: PX,
-             labels: AX
-           })]
-         }), null !== PX && null !== NX && (0, eX.jsxs)(eX.Fragment, {
-           children: [(0, eX.jsx)(SX, {
-             controller: PX,
-             frames: PX.frames,
-             input: PX.input,
-             markers: PX.markers,
-             inactiveRanges: PX.inactiveRanges,
-             videoGaps: PX.videoGaps,
-             labels: AX
- ... (135 more removed lines; see GitHub link above)
+           metadata: aC
+         }, yC, iC), (0, oC.g)(null, null, cC, {
+           kind: "field",
+           name: "uniqueId",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "uniqueId" in CC,
+             get: CC => CC.uniqueId,
+             set: (CC, DC) => {
+               CC.uniqueId = DC
+             }
```

#### 39. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2344-L2376` → after: `L844-L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L844-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L844-L855) · [Before (L2344-L2376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L2344-L2376)

```diff
-           wait: XX => new Promise((RX => {
-             setTimeout(RX, XX)
-           })),
-           isCancelled: () => XX
-         }).then((RX => {
-           if (!XX && null !== RX) {
-             const XX = (0, VX.t)(RX.replay, RX.domEvents, (XX => AX("studio:replayVisit", {
-               number: XX
-             })));
-             iX({
-               status: "loaded",
-               value: XX
-             })
-           }
-         })).catch((RX => {
-           console.error("Failed to load studio replay", RX), XX || iX({
- ... (17 more removed lines; see GitHub link above)
+           metadata: aC
+         }, XC, RC), (0, oC.g)(null, null, hC, {
+           kind: "field",
+           name: "state",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "state" in CC,
+             get: CC => CC.state,
+             set: (CC, DC) => {
+               CC.state = DC
+             }
```

#### 40. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2378-L2487` → after: `L857-L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L857-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L857-L868) · [Before (L2378-L2487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L2378-L2487)

```diff
-           children: AX("general:tryAgain")
-         })]
-       }) : (0, eX.jsx)(TC, {
-         className: "StudioReplayPlayer",
-         data: oX.value,
-         labels: dX,
-         options: hX,
-         autoPlay: nX || LX > 0
-       })
-     }
- 
-     function zC(XX) {
-       let {
-         onPlay: RX
-       } = XX;
-       const {
- ... (94 more removed lines; see GitHub link above)
+           metadata: aC
+         }, EC, xC), (0, oC.g)(null, null, kC, {
+           kind: "field",
+           name: "metadata",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "metadata" in CC,
+             get: CC => CC.metadata,
+             set: (CC, DC) => {
+               CC.metadata = DC
+             }
```

#### 41. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L2489-L2639` → after: `L870-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L870-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/301.js#L870-L880) · [Before (L2489-L2639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/301.js#L2489-L2639)

```diff
-           children: aX("general:tryAgain")
-         })]
-       }) : (0, eX.jsx)("div", {
-         className: "StudioReplaysTab StudioReplaysMessage",
-         children: (0, eX.jsx)(JX.c, {})
-       })
-     }
- 
-     function UC(XX) {
-       var RX, CX;
-       let {
-         gameAnalyticsId: aX,
-         userContext: AX
-       } = XX;
-       const {
-         t: oX
- ... (135 more removed lines; see GitHub link above)
+           metadata: aC
+         }, nC, wC), aC && Object.defineProperty(CC, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+           writable: !0,
+           value: aC
+         })
+       })(), CC._AnimationRangeFactory = (CC, DC, lC) => {
+         throw (0, LC.l)("AnimationRange")
+       }, CC._NodeConstructors = {}, CC
+     })()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/302.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/302.js` (106 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a)

#### 1. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L5)

```diff
-   42465: (XX, RX, CX) => {
+   43429: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L6) · [Before (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L7-L9)

```diff
-       c: () => FA,
-       d: () => xA,
-       f: () => Ni
+       d: () => JC
```

#### 3. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L11-L66` → after: `L8-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L8-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L8-L94) · [Before (L11-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L11-L66)

```diff
-     var fX, aX = Object.defineProperty,
-       nX = (XX, RX, CX) => ((XX, RX, CX) => RX in XX ? aX(XX, RX, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: CX
-       }) : XX[RX] = CX)(XX, "symbol" !== typeof RX ? RX + "" : RX, CX),
-       AX = Object.defineProperty,
-       oX = (XX, RX, CX) => ((XX, RX, CX) => RX in XX ? AX(XX, RX, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: CX
-       }) : XX[RX] = CX)(XX, "symbol" !== typeof RX ? RX + "" : RX, CX),
-       iX = (XX => (XX[XX.Document = 0] = "Document", XX[XX.DocumentType = 1] = "DocumentType", XX[XX.Element = 2] = "Element", XX[XX.Text = 3] = "Text", XX[XX.CDATA = 4] = "CDATA", XX[XX.Comment = 5] = "Comment", XX))(iX || {});
-     const LX = {
- ... (40 more removed lines; see GitHub link above)
+     var oC = lC(42530),
+       aC = lC(42534),
+       PC = lC(39174),
+       AC = lC(39144),
+       KC = lC(39177),
+       LC = lC(42763),
+       vC = lC(42942),
+       bC = lC(42724),
+       cC = lC(42430),
+       hC = lC(39147);
+     class kC {
+       constructor() {
+         this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / … [truncated]
+       }
+       get name() {
+         return "AutoRotation"
+ ... (71 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L69-L156` → after: `L97-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L97-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L97-L117) · [Before (L69-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L69-L156)

```diff
-     const GX = {};
- 
-     function NX(XX, RX, CX) {
-       var fX, aX;
-       const nX = null == (fX = GX[XX]) ? void 0 : fX[CX];
-       if (nX) return nX.call(RX);
-       const AX = PX(XX),
-         oX = null == (aX = Object.getOwnPropertyDescriptor(AX, CX)) ? void 0 : aX.get;
-       return oX ? ((GX[XX] || (GX[XX] = {}))[CX] = oX, oX.call(RX)) : RX[CX]
-     }
-     const eX = {};
- 
-     function bX(XX, RX, CX) {
-       const fX = `${XX}.${String(CX)}`;
-       if (eX[fX]) return eX[fX].bind(RX);
-       const aX = PX(XX)[CX];
- ... (72 more removed lines; see GitHub link above)
+     lC(43431);
+     class QC {
+       constructor() {
+         this._easingMode = QC.EASINGMODE_EASEIN
+       }
+       setEasingMode(CC) {
+         const DC = Math.min(Math.max(CC, 0), 2);
+         this._easingMode = DC
+       }
+       getEasingMode() {
+         return this._easingMode
+       }
+       easeInCore(CC) {
+         throw new Error("You must implement this method")
+       }
+       ease(CC) {
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L173-L183` → after: `L122-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L122-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L122-L126) · [Before (L173-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L173-L183)

```diff
- 
-     function zX(XX) {
-       try {
-         const CX = XX.rules || XX.cssRules;
-         if (!CX) return null;
-         let fX = XX.href;
-         !fX && XX.ownerNode && (fX = XX.ownerNode.baseURI);
-         const aX = Array.from(CX, (XX => WX(XX, fX))).join("");
-         return (RX = aX).includes(" background-clip: text;") && !RX.includes(" -webkit-background-clip: text;") && (RX = RX.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), RX
-       } catch (CX) {
-         return null
+     QC.EASINGMODE_EASEIN = 0, QC.EASINGMODE_EASEOUT = 1, QC.EASINGMODE_EASEINOUT = 2;
+     var rC = lC(43433);
+     class yC {
+       constructor() {
+         this.transitionDuration = 450, this.lowerRadiusTransitionRange = 2, this.upperRadiusTransitionRange = -2, this._autoTransitionRange = !1, this._attachedCamera = null, this._radiusIsAnimating = !1, this._radiusBounceTransition = null, this._animatables = new Array
```

#### 6. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L185-L213` → after: `L128-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L128-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L128-L170) · [Before (L185-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L185-L213)

```diff
-       var RX
-     }
- 
-     function WX(XX, RX) {
-       if (function(XX) {
-           return "styleSheet" in XX
-         }(XX)) {
-         let RX;
-         try {
-           RX = zX(XX.styleSheet) || function(XX) {
-             const {
-               cssText: RX
-             } = XX;
-             if (RX.split('"').length < 3) return RX;
-             const CX = ["@import", `url(${JSON.stringify(XX.href)})`];
-             return "" === XX.layerName ? CX.push("layer") : XX.layerName && CX.push(`layer(${XX.layerName})`), XX.supportsText && CX.push(`supports(${XX.supportsText})`), XX.media.length && CX.push(XX.media.mediaText), CX.join(" ") + ";"
- ... (13 more removed lines; see GitHub link above)
+       get name() {
+         return "Bouncing"
+       }
+       get autoTransitionRange() {
+         return this._autoTransitionRange
+       }
+       set autoTransitionRange(CC) {
+         if (this._autoTransitionRange === CC) return;
+         this._autoTransitionRange = CC;
+         const DC = this._attachedCamera;
+         DC && (CC ? this._onMeshTargetChangedObserver = DC.onMeshTargetChangedObservable.add((CC => {
+           if (CC && (CC.computeWorldMatrix(!0), CC.cW)) {
+             const DC = CC.cW().diagonalLength;
+             this.lowerRadiusTransitionRange = .05 * DC, this.upperRadiusTransitionRange = .05 * DC
+           }
+         })) : this._onMeshTargetChangedObserver && DC.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
+ ... (27 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L218` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L185) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L218)

```diff
-         oX(this, "idNodeMap", new Map), oX(this, "nodeMetaMap", new WeakMap)
+         this.onTargetFramingAnimationEndObservable = new PC.c, this._mode = iC.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1,  … [truncated]
```

#### 8. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L220-L223` → after: `L187-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L187-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L187-L209) · [Before (L220-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L220-L223)

```diff
-       getId(XX) {
-         var RX;
-         if (!XX) return -1;
-         return (null == (RX = this.getMeta(XX)) ? void 0 : RX.id) ?? -1
+       get name() {
+         return "Framing"
+       }
+       set mode(CC) {
+         this._mode = CC
+       }
+       get mode() {
+         return this._mode
+       }
+       set radiusScale(CC) {
+         this._radiusScale = CC
+       }
+       get radiusScale() {
+         return this._radiusScale
+       }
+       set positionScale(CC) {
+ ... (7 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L225-L226` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L211-L212) · [Before (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L225-L226)

```diff
-       CfX(XX) {
-         return this.idNodeMap.get(XX) || null
+       get defaultElevation() {
+         return this._defaultElevation
```

#### 10. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L228-L229` → after: `L214-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L214-L215) · [Before (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L228-L229)

```diff
-       getIds() {
-         return Array.from(this.idNodeMap.keys())
+       set elevationReturnTime(CC) {
+         this._elevationReturnTime = CC
```

#### 11. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L231-L232` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L217-L218) · [Before (L231-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L231-L232)

```diff
-       getMeta(XX) {
-         return this.nodeMetaMap.get(XX) || null
+       get elevationReturnTime() {
+         return this._elevationReturnTime
```

#### 12. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L234-L236` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L220-L221) · [Before (L234-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L234-L236)

```diff
-       removeNodeFromMap(XX) {
-         const RX = this.getId(XX);
-         this.idNodeMap.delete(RX), XX.childNodes && XX.childNodes.forEach((XX => this.removeNodeFromMap(XX)))
+       set elevationReturnWaitTime(CC) {
+         this._elevationReturnWaitTime = CC
```

#### 13. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L238-L239` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L223-L224) · [Before (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L238-L239)

```diff
-       has(XX) {
-         return this.idNodeMap.has(XX)
+       get elevationReturnWaitTime() {
+         return this._elevationReturnWaitTime
```

#### 14. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L241-L242` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L226-L227) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L241-L242)

```diff
-       hasNode(XX) {
-         return this.nodeMetaMap.has(XX)
+       set zoomStopsAnimation(CC) {
+         this._zoomStopsAnimation = CC
```

#### 15. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L244-L246` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L229-L230) · [Before (L244-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L244-L246)

```diff
-       add(XX, RX) {
-         const CX = RX.id;
-         this.idNodeMap.set(CX, XX), this.nodeMetaMap.set(XX, RX)
+       get zoomStopsAnimation() {
+         return this._zoomStopsAnimation
```

#### 16. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L248-L252` → after: `L232-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L232-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L232-L330) · [Before (L248-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L248-L252)

```diff
-       replace(XX, RX) {
-         const CX = this.CfX(XX);
-         if (CX) {
-           const XX = this.nodeMetaMap.get(CX);
-           XX && this.nodeMetaMap.set(RX, XX)
+       set framingTime(CC) {
+         this._framingTime = CC
+       }
+       get framingTime() {
+         return this._framingTime
+       }
+       get attachedNode() {
+         return this._attachedCamera
+       }
+       init() {}
+       attach(CC) {
+         this._attachedCamera = CC;
+         const DC = this._attachedCamera.YV();
+         iC.EasingFunction.setEasingMode(iC.EasingMode), this._onPrePointerObservableObserver = DC.onPrePointerObservable.add((CC => {
+           CC.type !== bC.c.POINTERDOWN ? CC.type === bC.c.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
+         })), this._onMeshTargetChangedObserver = CC.onMeshTargetChangedObservable.add((CC => {
+ ... (83 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L256-L257` → after: `L333-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L333-L334) · [Before (L256-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L256-L257)

```diff
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
+       _clearAnimationLocks() {
+         this._betaIsAnimating = !1
```

#### 18. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L259-L293` → after: `L336-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L336-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L336-L343) · [Before (L259-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L259-L293)

```diff
-     }
- 
-     function JX() {
-       return new ZX
-     }
- 
-     function pX(XX) {
-       let {
-         element: RX,
-         maskInputOptions: CX,
-         tagName: fX,
-         type: aX,
-         value: nX,
-         maskInputFn: AX
-       } = XX, oX = nX || "";
-       const iX = aX && BX(aX);
- ... (19 more removed lines; see GitHub link above)
+       _applyUserInteraction() {
+         this.isUserIsMoving && (this._lastInteractionTime = cC.c.Now, this.stopAllAnimations(), this._clearAnimationLocks())
+       }
+       stopAllAnimations() {
+         for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
+       }
+       get isUserIsMoving() {
+         return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPannin … [truncated]
```

#### 19. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L327-L331` → after: `L346-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L346-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L346-L361) · [Before (L327-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L327-L331)

```diff
- 
-     function YX(XX, RX) {
-       return function(XX, RX) {
-         let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const fX = Array.from(RX.childNodes),
+     iC.EasingFunction = new class extends QC {
+       constructor() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
+         super(), this.exponent = CC
+       }
+       easeInCore(CC) {
+         return this.exponent <= 0 ? CC : (Math.exp(this.exponent * CC) - 1) / (Math.exp(this.exponent) - 1)
+       }
+     }, iC.EasingMode = QC.EASINGMODE_EASEINOUT, iC.IgnoreBoundsSizeMode = 0, iC.FitFrustumSidesMode = 1;
+     var XC = lC(42756),
+       RC = lC(42752),
+       EC = lC(42781),
+       xC = lC(42651);
+     let nC = (() => {
+         var CC;
+         let DC, lC = [],
```

#### 20. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L333-L369` → after: `L363-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L363-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L363-L404) · [Before (L333-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L333-L369)

```diff
-         let nX = 0;
-         if (fX.length > 1 && XX && "string" === typeof XX) {
-           let RX = lX(XX, CX);
-           const AX = RX.length / XX.length;
-           for (let oX = 1; oX < fX.length; oX++)
-             if (fX[oX].textContent && "string" === typeof fX[oX].textContent) {
-               const iX = lX(fX[oX].textContent, CX),
-                 LX = 100;
-               let cX = 3;
-               for (; cX < iX.length && (iX[cX].match(/[a-zA-Z0-9]/) || -1 !== iX.indexOf(iX.substring(0, cX), 1)); cX++);
-               for (; cX < iX.length; cX++) {
-                 let dX = iX.substring(0, cX),
-                   hX = RX.split(dX),
-                   PX = -1;
-                 if (2 === hX.length) PX = hX[0].length;
-                 else if (hX.length > 2 && "" === hX[0] && "" !== fX[oX - 1].textContent) PX = RX.indexOf(dX, 1);
- ... (21 more removed lines; see GitHub link above)
+         return CC = class {
+           constructor() {
+             this._currentMousePointerIdDown = -1, this.buttons = (0, oC.k)(this, lC, [0, 1, 2]), this._pointerInput = (0, oC.k)(this, PC)
+           }
+           attachControl(CC) {
+             CC = xC.j.BackCompatCameraNoPreventDefault(arguments);
+             const DC = this.camera.eQ(),
+               lC = DC.getInputElement();
+             let oC = 0,
+               aC = null;
+             this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = PC => {
+               const AC = PC.event,
+                 KC = "touch" === AC.pointerType;
+               if (PC.type !== bC.c.POINTERMOVE && -1 === this.buttons.indexOf(AC.button)) return;
+               const LC = AC.target;
+               if (this._altKey = AC.altKey, this._ctrlKey = AC.ctrlKey, this._metaKey = AC.metaKey, this._shiftKey = AC.shiftKey, this._buttonsPressed = AC.buttons, DC.isPointerLock) {
+ ... (26 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L371` → after: `L406-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L406-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L406-L431) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L371)

```diff
-                   break
+                 } else {
+                   try {
+                     LC?.releasePointerCapture(AC.pointerId)
+                   } catch (vC) {}
+                   KC || (this._pointB = null), DC._badOS ? this._pointA = this._pointB = null : this._pointB && this._pointA && this._pointA.pointerId == AC.pointerId ? (this._pointA = this._pointB, this._pointB = null) : this._pointA && this._pointB && this._pointB.pointerId ==  … [truncated]
+                 } else {
+                   try {
+                     LC?.setPointerCapture(AC.pointerId)
+                   } catch (vC) {}
+                   if (null === this._pointA) this._pointA = {
+                     x: AC.clientX,
+                     y: AC.clientY,
+                     pointerId: AC.pointerId,
+                     type: AC.pointerType,
+                     button: AC.button
+                   };
+ ... (10 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L374-L428` → after: `L434-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L434-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L434-L486) · [Before (L374-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L374-L428)

```diff
-             }
-         }
-         return aX.push(XX), aX
-       }(XX, RX).join("/* rr_split */")
-     }
-     let DX = 1;
-     const IX = new RegExp("[^a-z0-9-_:]");
- 
-     function wX() {
-       return DX++
-     }
-     let HX, sX;
-     const OX = /^[^ \t\n\r\u000c]+/,
-       gX = /^[, \t\n\r\u000c]+/;
-     const EX = new WeakMap;
- 
- ... (39 more removed lines; see GitHub link above)
+             }, this._observer = this.camera.YV()._inputManager._addCameraPointerObserver(this._pointerInput, bC.c.POINTERDOWN | bC.c.POINTERUP | bC.c.POINTERMOVE | bC.c.POINTERDOUBLETAP), this._onLostFocus = () => {
+               this._pointA = this._pointB = null, oC = 0, aC = null, this.onLostFocus()
+             }, this._contextMenuBind = CC => this.onContextMenu(CC), lC && lC.addEventListener("contextmenu", this._contextMenuBind, !1);
+             const PC = this.camera.YV().eQ().getHostWindow();
+             PC && xC.j.RegisterTopRootEvents(PC, [{
+               name: "blur",
+               handler: this._onLostFocus
+             }])
+           }
+           detachControl() {
+             if (this._onLostFocus) {
+               const CC = this.camera.YV().eQ().getHostWindow();
+               CC && xC.j.UnregisterTopRootEvents(CC, [{
+                 name: "blur",
+                 handler: this._onLostFocus
+               }])
+ ... (37 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L430-L436` → after: `L488-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L488-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L488-L797) · [Before (L430-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L430-L436)

```diff
-               if (AX) ")" === XX && (AX = !1);
-               else {
-                 if ("," === XX) {
-                   CX += 1, aX.push((nX + fX).trim());
-                   break
-                 }
-                 "(" === XX && (AX = !0)
+             },
+             metadata: AC
+           }, lC, PC), AC && Object.defineProperty(CC, Symbol.metadata, {
+             enumerable: !0,
+             configurable: !0,
+             writable: !0,
+             value: AC
+           })
+         })(), CC
+       })(),
+       wC = (() => {
+         var CC;
+         let DC, lC, PC, AC = nC,
+           KC = [],
+           LC = [],
+           vC = [],
+ ... (294 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L438` → after: `L799-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L799-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L799-L820) · [Before (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L438)

```diff
-               fX += XX, CX += 1
+             });
+           !this._useAltToZoom && DC ? CC.inputMap.splice(CC.inputMap.indexOf(DC), 1) : this._useAltToZoom && !DC && CC.addEntry({
+             source: "keyboard",
+             modifiers: {
+               alt: !0
+             },
+             interaction: "zoom"
+           })
+         }
+         attachControl(CC) {
+           CC = xC.j.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.YV(), this._engine = this._scene.eQ(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
+             this._keys.length = 0
+           })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((DC => {
+             const lC = DC.event;
+             if (!lC.metaKey)
+               if (DC.type === jC.b.KEYDOWN) {
+ ... (6 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L440` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L822) · [Before (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L440)

```diff
-           }
+           })))
```

#### 26. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L442-L554` → after: `L824-L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L824-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L824-L877) · [Before (L442-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L442-L554)

```diff
-         return aX.join(", ")
-       }(XX, fX) : "style" === CX ? mX(fX, XR(XX)) : "object" === RX && "data" === CX ? tX(XX, fX) : fX : fX
-     }
- 
-     function CR(XX, RX, CX) {
-       return ["video", "audio"].includes(XX) && "autoplay" === BX(RX)
-     }
- 
-     function fR(XX, RX, CX) {
-       if (!XX) return !1;
-       if (XX.nodeType !== XX.ELEMENT_NODE) return !!CX && fR(TX.parentNode(XX), RX, CX);
-       for (let fX = XX.classList.length; fX--;) {
-         const CX = XX.classList[fX];
-         if (RX.test(CX)) return !0
-       }
-       return !!CX && fR(TX.parentNode(XX), RX, CX)
- ... (97 more removed lines; see GitHub link above)
+         detachControl() {
+           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
+         }
+         checkInputs() {
+           if (this._onKeyboardObserver) {
+             const CC = this.camera,
+               DC = CC.movement.input;
+             this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
+             const lC = this._rotateDirection.set(0, 0),
+               oC = this._panDirection.set(0, 0);
+             let aC = 0,
+               PC = 0;
+             for (let AC = 0; AC < this._keys.length; AC++) {
+               const KC = this._keys[AC];
+               if (this._keyboardConditions.key = KC, -1 === this.keysReset.indexOf(KC)) {
+                 const CC = DC.resolveInteraction("keyboard", this._keyboardConditions);
+ ... (38 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L556-L559` → after: `L879-L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L879-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L879-L890) · [Before (L556-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L556-L559)

```diff
-             if ("link" === eX && nX) {
-               const RX = Array.from(CX.styleSheets).find((RX => RX.href === XX.href));
-               let fX = null;
-               RX && (fX = zX(RX)), fX && (delete bX.rel, delete bX.href, bX._cssText = fX)
+           },
+           metadata: AC
+         }, yC, iC), (0, oC.g)(null, null, lC, {
+           kind: "field",
+           name: "keysDown",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "keysDown" in CC,
+             get: CC => CC.keysDown,
+             set: (CC, DC) => {
+               CC.keysDown = DC
```

#### 28. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L561-L563` → after: `L892-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L892-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L892-L903) · [Before (L561-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L561-L563)

```diff
-             if ("style" === eX && XX.sheet) {
-               let RX = zX(XX.sheet);
-               RX && (XX.childNodes.length > 1 && (RX = YX(RX, XX)), bX._cssText = RX)
+           },
+           metadata: AC
+         }, XC, RC), (0, oC.g)(null, null, PC, {
+           kind: "field",
+           name: "keysLeft",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "keysLeft" in CC,
+             get: CC => CC.keysLeft,
+             set: (CC, DC) => {
+               CC.keysLeft = DC
```

#### 29. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L565-L575` → after: `L905-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L905-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L905-L916) · [Before (L565-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L565-L575)

```diff
-             if (["input", "textarea", "select"].includes(eX)) {
-               const RX = XX.value,
-                 CX = XX.checked;
-               "radio" !== bX.type && "checkbox" !== bX.type && "submit" !== bX.type && "button" !== bX.type && RX ? bX.value = pX({
-                 element: XX,
-                 type: MX(XX),
-                 tagName: eX,
-                 value: RX,
-                 maskInputOptions: AX,
-                 maskInputFn: oX
-               }) : CX && (bX.checked = CX)
+           },
+           metadata: AC
+         }, EC, nC), (0, oC.g)(null, null, KC, {
+           kind: "field",
+           name: "keysRight",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "keysRight" in CC,
+             get: CC => CC.keysRight,
+             set: (CC, DC) => {
+               CC.keysRight = DC
```

#### 30. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L577-L595` → after: `L918-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L918-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L918-L929) · [Before (L577-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L577-L595)

```diff
-             "option" === eX && (XX.selected && !AX.select ? bX.selected = !0 : delete bX.selected);
-             "dialog" === eX && XX.open && (bX.rr_open_mode = XX.matches("dialog:modal") ? "modal" : "non-modal");
-             if ("canvas" === eX && dX)
-               if ("2d" === XX.__context)(function(XX) {
-                 const RX = XX.getContext("2d");
-                 if (!RX) return !0;
-                 for (let CX = 0; CX < XX.width; CX += 50)
-                   for (let fX = 0; fX < XX.height; fX += 50) {
-                     const aX = RX.getImageData,
-                       nX = VX in aX ? aX[VX] : aX;
-                     if (new Uint32Array(nX.call(RX, CX, fX, Math.min(50, XX.width - CX), Math.min(50, XX.height - fX)).data.buffer).some((XX => 0 !== XX))) return !1
-                   }
-                 return !0
-               })(XX) || (bX.rr_dataURL = XX.toDataURL(LX.type, LX.quality));
-               else if (!("__context" in XX)) {
-               const RX = XX.toDataURL(LX.type, LX.quality),
- ... (3 more removed lines; see GitHub link above)
+           },
+           metadata: AC
+         }, wC, uC), (0, oC.g)(null, null, LC, {
+           kind: "field",
+           name: "keysReset",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "keysReset" in CC,
+             get: CC => CC.keysReset,
+             set: (CC, DC) => {
+               CC.keysReset = DC
```

#### 31. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L597-L612` → after: `L931-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L931-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L931-L942) · [Before (L597-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L597-L612)

```diff
-             if ("img" === eX && cX) {
-               HX || (HX = CX.createElement("canvas"), sX = HX.getContext("2d"));
-               const RX = XX,
-                 fX = RX.currentSrc || RX.getAttribute("src") || "<unknown-src>",
-                 aX = RX.crossOrigin,
-                 nX = () => {
-                   RX.removeEventListener("load", nX);
-                   try {
-                     HX.width = RX.naturalWidth, HX.height = RX.naturalHeight, sX.drawImage(RX, 0, 0), bX.rr_dataURL = HX.toDataURL(LX.type, LX.quality)
-                   } catch (XX) {
-                     if ("anonymous" !== RX.crossOrigin) return RX.crossOrigin = "anonymous", void(RX.complete && 0 !== RX.naturalWidth ? nX() : RX.addEventListener("load", nX));
-                     console.warn(`Cannot inline img src=${fX}! Error: ${XX}`)
-                   }
-                   "anonymous" === RX.crossOrigin && (aX ? bX.crossOrigin = aX : RX.removeAttribute("crossorigin"))
-                 };
-               RX.complete && 0 !== RX.naturalWidth ? nX() : RX.addEventListener("load", nX)
+           },
+           metadata: AC
+         }, SC, BC), (0, oC.g)(null, null, vC, {
+           kind: "field",
+           name: "keysZoomIn",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "keysZoomIn" in CC,
+             get: CC => CC.keysZoomIn,
+             set: (CC, DC) => {
+               CC.keysZoomIn = DC
```

#### 32. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L614-L616` → after: `L944-L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L944-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L944-L955) · [Before (L614-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L614-L616)

```diff
-             if (["audio", "video"].includes(eX)) {
-               const RX = bX;
-               RX.rr_mediaState = XX.paused ? "paused" : "played", RX.rr_mediaCurrentTime = XX.currentTime, RX.rr_mediaPlaybackRate = XX.playbackRate, RX.rr_mediaMuted = XX.muted, RX.rr_mediaLoop = XX.loop, RX.rr_mediaVolume = XX.volume
+           },
+           metadata: AC
+         }, sC, ZC), (0, oC.g)(null, null, bC, {
+           kind: "field",
+           name: "keysZoomOut",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "keysZoomOut" in CC,
+             get: CC => CC.keysZoomOut,
+             set: (CC, DC) => {
+               CC.keysZoomOut = DC
```

#### 33. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L618-L628` → after: `L957-L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L957-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L957-L968) · [Before (L618-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L618-L628)

```diff
-             PX || (XX.scrollLeft && (bX.rr_scrollLeft = XX.scrollLeft), XX.scrollTop && (bX.rr_scrollTop = XX.scrollTop));
-             if (NX) {
-               const {
-                 width: RX,
-                 height: CX
-               } = XX.getBoundingClientRect();
-               bX = {
-                 class: bX.class,
-                 rr_width: `${RX}px`,
-                 rr_height: `${CX}px`
-               }
+           },
+           metadata: AC
+         }, UC, TC), (0, oC.g)(null, null, cC, {
+           kind: "field",
+           name: "panningSensibility",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "panningSensibility" in CC,
+             get: CC => CC.panningSensibility,
+             set: (CC, DC) => {
+               CC.panningSensibility = DC
```

#### 34. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L630-L643` → after: `L970-L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L970-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L970-L981) · [Before (L630-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L630-L643)

```diff
-             "iframe" !== eX || hX(bX.src) || (XX.contentDocument || (bX.rr_src = bX.src), delete bX.src);
-             let TX;
-             try {
-               customElements.get(eX) && (TX = !0)
-             } catch (uX) {}
-             return {
-               type: iX.Element,
-               tagName: eX,
-               attributes: bX,
-               childNodes: [],
-               isSVG: rX(XX) || void 0,
-               needBlock: NX,
-               rootId: GX,
-               isCustom: TX
+           },
+           metadata: AC
+         }, dC, MC), (0, oC.g)(null, null, hC, {
+           kind: "field",
+           name: "zoomingSensibility",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "zoomingSensibility" in CC,
+             get: CC => CC.zoomingSensibility,
+             set: (CC, DC) => {
+               CC.zoomingSensibility = DC
```

#### 35. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L645-L675` → after: `L983-L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L983-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L983-L994) · [Before (L645-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L645-L675)

```diff
-           }(XX, {
-             doc: CX,
-             blockClass: aX,
-             blockSelector: nX,
-             inlineStylesheet: oX,
-             maskInputOptions: LX,
-             maskInputFn: dX,
-             dataURLOptions: hX,
-             inlineImages: PX,
-             recordCanvas: GX,
-             keepIframeSrcFn: NX,
-             newlyAddedElement: eX,
-             rootId: QX
-           });
-         case XX.TEXT_NODE:
-           return function(XX, RX) {
- ... (15 more removed lines; see GitHub link above)
+           },
+           metadata: AC
+         }, IC, eC), (0, oC.g)(null, null, kC, {
+           kind: "field",
+           name: "angularSpeed",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "angularSpeed" in CC,
+             get: CC => CC.angularSpeed,
+             set: (CC, DC) => {
+               CC.angularSpeed = DC
```

#### 36. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L677-L782` → after: `L996-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L996-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L996-L1019) · [Before (L677-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L677-L782)

```diff
-           }(XX, {
-             doc: CX,
-             needsMask: AX,
-             maskTextFn: cX,
-             rootId: QX,
-             cssCaptured: bX
-           });
-         case XX.CDATA_SECTION_NODE:
-           return {
-             type: iX.CDATA, textContent: "", rootId: QX
-           };
-         case XX.COMMENT_NODE:
-           return {
-             type: iX.Comment, textContent: TX.textContent(XX) || "", rootId: QX
-           };
-         default:
- ... (90 more removed lines; see GitHub link above)
+           },
+           metadata: AC
+         }, qC, tC), AC && Object.defineProperty(CC, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+           writable: !0,
+           value: AC
+         })
+       })(), CC
+     })();
+     EC.b.ArcRotateCameraKeyboardMoveInput = SC;
+     var BC = lC(39854),
+       sC = lC(42730);
+     let ZC = (() => {
+       var CC;
+       let DC, lC, PC, LC = [],
+ ... (8 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L784-L831` → after: `L1021-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1021-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1021-L1024) · [Before (L784-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L784-L831)

```diff
-         return !1
-       }(xX, GX) || !FX && xX.type === iX.Text && !xX.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : wX();
-       const kX = Object.assign(xX, {
-         id: yX
-       });
-       if (fX.add(XX, kX), -2 === yX) return null;
-       QX && QX(XX);
-       let mX = !LX;
-       if (kX.type === iX.Element) {
-         mX = mX && !kX.needBlock, delete kX.needBlock;
-         const RX = TX.shadowRoot(XX);
-         RX && SX(RX) && (kX.isShadowHost = !0)
-       }
-       if ((kX.type === iX.Document || kX.type === iX.Element) && mX) {
-         GX.headWhitespace && kX.type === iX.Element && "head" === kX.tagName && (FX = !1);
-         const RX = {
- ... (32 more removed lines; see GitHub link above)
+         _computeDeltaFromMouseWheelLegacyEvent(CC, DC) {
+           let lC;
+           const oC = .01 * CC * this.wheelDeltaPercentage * DC;
+           return lC = CC > 0 ? oC / (1 + this.wheelDeltaPercentage) : oC * (1 + this.wheelDeltaPercentage), lC
```

#### 38. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L833-L848` → after: `L1026-L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1026-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1026-L1047) · [Before (L833-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L833-L848)

```diff
-         let jX = null;
-         if (uX(XX) && (jX = TX.shadowRoot(XX)))
-           for (const XX of Array.from(TX.childNodes(jX))) {
-             const CX = iR(XX, RX);
-             CX && (SX(jX) && (CX.isShadow = !0), kX.childNodes.push(CX))
-           }
-       }
-       const vX = TX.parentNode(XX);
-       return vX && jX(vX) && SX(vX) && (kX.isShadow = !0), kX.type === iX.Element && "iframe" === kX.tagName && function(XX, RX, CX) {
-         const fX = XX.contentWindow;
-         if (!fX) return;
-         let aX, nX = !1;
-         try {
-           aX = fX.document.readyState
-         } catch (oX) {
-           return
+         attachControl(CC) {
+           CC = xC.j.BackCompatCameraNoPreventDefault(arguments), this._wheel = DC => {
+             if (DC.type !== bC.c.POINTERWHEEL) return;
+             const lC = DC.event;
+             let oC;
+             const aC = lC.deltaMode === sC.d.DOM_DELTA_LINE ? 40 : 1,
+               PC = -lC.deltaY * aC;
+             if (this.customComputeDeltaFromMouseWheel) oC = this.customComputeDeltaFromMouseWheel(PC, this, lC);
+             else if (this.wheelDeltaPercentage) {
+               if (oC = this._computeDeltaFromMouseWheelLegacyEvent(PC, this.camera.radius), oC > 0) {
+                 const CC = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
+                 let DC = this.camera.radius,
+                   lC = CC + oC;
+                 for (let oC = 0; oC < 20 && !(DC <= lC) && !(Math.abs(lC * this.camera.inertia) < .001); oC++) DC -= lC, lC *= this.camera.inertia;
+                 DC = (0, KC.Clamp)(DC, 0, Number.MAX_VALUE), oC = this._computeDeltaFromMouseWheelLegacyEvent(PC, DC)
+               }
+ ... (6 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L850-L856` → after: `L1049-L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1049-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1049-L1050) · [Before (L850-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L850-L856)

```diff
-         if ("complete" !== aX) {
-           const fX = setTimeout((() => {
-             nX || (RX(), nX = !0)
-           }), CX);
-           return void XX.addEventListener("load", (() => {
-             clearTimeout(fX), nX = !0, RX()
-           }))
+         detachControl() {
+           this._observer && (this.camera.YV()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
```

#### 40. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L858-L889` → after: `L1052-L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1052-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1052-L1059) · [Before (L858-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L858-L889)

```diff
-         const AX = "about:blank";
-         if (fX.location.href !== AX || XX.src === AX || "" === XX.src) return setTimeout(RX, 0), XX.addEventListener("load", RX);
-         XX.addEventListener("load", RX)
-       }(XX, (() => {
-         const RX = XX.contentDocument;
-         if (RX && zX) {
-           const CX = iR(RX, {
-             doc: RX,
-             mirror: fX,
-             blockClass: aX,
-             blockSelector: nX,
-             needsMask: MX,
-             maskTextClass: AX,
-             maskTextSelector: oX,
-             skipChild: !1,
-             inlineStylesheet: cX,
- ... (16 more removed lines; see GitHub link above)
+         checkInputs() {
+           if (!this.zoomToMouseLocation) return;
+           const CC = this.camera;
+           if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(CC.inertialAlphaOffset) + Math.abs(CC.inertialBetaOffset) + Math.abs(CC.inertialRadiusOffset)) {
+             this._updateHitPlane(), CC.target.addInPlace(this._inertialPanning), CC.radius -= this._zoomToMouseRadiusOffset;
+             const DC = CC.movement.getFrameIndependentDecay(CC.inertia);
+             this._inertialPanning.scaleInPlace(DC), this._zoomToMouseRadiusOffset *= DC, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < hC.c && (this._zoomToMouseRadiusOffset = 0)
+           }
```

#### 41. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L891-L896` → after: `L1061-L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1061-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1061-L1062) · [Before (L891-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L891-L896)

```diff
-       }), WX), kX.type === iX.Element && "link" === kX.tagName && "string" === typeof kX.attributes.rel && ("stylesheet" === kX.attributes.rel || "preload" === kX.attributes.rel && "string" === typeof kX.attributes.href && "css" === UX(kX.attributes.href)) && function(XX, RX, CX) … [truncated]
-         let fX, aX = !1;
-         try {
-           fX = XX.sheet
-         } catch (AX) {
-           return
+         getClassName() {
+           return "ArcRotateCameraMouseWheelInput"
```

#### 42. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L898-L932` → after: `L1064-L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1064-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1064-L1065) · [Before (L898-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L898-L932)

```diff
-         if (fX) return;
-         const nX = setTimeout((() => {
-           aX || (RX(), aX = !0)
-         }), CX);
-         XX.addEventListener("load", (() => {
-           clearTimeout(nX), aX = !0, RX()
-         }))
-       }(XX, (() => {
-         if (ZX) {
-           const RX = iR(XX, {
-             doc: CX,
-             mirror: fX,
-             blockClass: aX,
-             blockSelector: nX,
-             needsMask: MX,
-             maskTextClass: AX,
- ... (19 more removed lines; see GitHub link above)
+         getSimpleName() {
+           return "mousewheel"
```

#### 43. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L934-L956` → after: `L1067-L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1067-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1067-L1070) · [Before (L934-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L934-L956)

```diff
-       }), JX), kX
-     }
-     const LR = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
-       cR = {
-         postcssPlugin: "postcss-custom-selectors",
-         prepare: () => ({
-           postcssPlugin: "postcss-custom-selectors",
-           AtRule: function(XX) {
-             XX.params.match(LR) && (XX.params = XX.params.replace(LR, "$1-$2"))
-           }
-         })
-       },
-       dR = {
-         postcssPlugin: "postcss-hover-classes",
-         prepare: function() {
-           const XX = [];
- ... (7 more removed lines; see GitHub link above)
+         _updateHitPlane() {
+           const CC = this.camera,
+             DC = CC.target.subtract(CC.position);
+           this._hitPlane = BC.c.FromPositionAndNormal(CC.target, DC)
```

#### 44. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L958-L977` → after: `L1072-L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1072-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1072-L1141) · [Before (L958-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L958-L977)

```diff
-       };
- 
-     function hR(XX) {
-       return XX && XX.__esModule && Object.prototype.hasOwnProperty.call(XX, "default") ? XX.default : XX
-     }
- 
-     function PR(XX) {
-       if (XX.__esModule) return XX;
-       var RX = XX.default;
-       if ("function" == typeof RX) {
-         var CX = function XX() {
-           return this instanceof XX ? Reflect.construct(RX, arguments, this.constructor) : RX.apply(this, arguments)
-         };
-         CX.prototype = RX.prototype
-       } else CX = {};
-       return Object.defineProperty(CX, "__esModule", {
- ... (4 more removed lines; see GitHub link above)
+         _getPosition() {
+           const CC = this.camera,
+             DC = CC.YV(),
+             lC = DC.createPickingRay(DC.pointerX, DC.pointerY, AC.d.Identity(), CC, !1);
+           0 === CC.targetScreenOffset.x && 0 === CC.targetScreenOffset.y || (this._viewOffset.set(CC.targetScreenOffset.x, CC.targetScreenOffset.y, 0), CC.getViewMatrix().invertToRef(CC._cameraTransformMatrix), this._globalOffset = AC.k.TransformNormal(this._viewOffset, CC._camer … [truncated]
+           let oC = 0;
+           return this._hitPlane && (oC = lC.intersectsPlane(this._hitPlane) ?? 0), lC.origin.addInPlace(lC.direction.scaleInPlace(oC))
+         }
+         _zoomToMouse(CC) {
+           const DC = this.camera,
+             lC = 1 - DC.inertia,
+             oC = DC.movement.getFrameIndependentInputScale(DC.inertia);
+           if (DC.lowerRadiusLimit) {
+             const aC = DC.lowerRadiusLimit ?? 0;
+             DC.radius - (this._zoomToMouseRadiusOffset + CC * oC) / lC < aC && (CC = ((DC.radius - aC) * lC - this._zoomToMouseRadiusOffset) / oC)
+           }
+ ... (54 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L979-L981` → after: `L1143-L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1143-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1143-L1145) · [Before (L979-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L979-L981)

```diff
-           get: function() {
-             return XX[RX]
-           }
+           configurable: !0,
+           writable: !0,
+           value: AC
```

#### 46. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L983-L1020` → after: `L1147-L1178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1147-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1147-L1178) · [Before (L983-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L983-L1020)

```diff
-       })), CX
-     }
-     var GR, NR = {
-       exports: {}
-     };
- 
-     function eR() {
-       if (GR) return NR.exports;
-       GR = 1;
-       var XX = String,
-         RX = function() {
-           return {
-             isColorSupported: !1,
-             reset: XX,
-             bold: XX,
-             dim: XX,
- ... (22 more removed lines; see GitHub link above)
+       })(), CC
+     })();
+     EC.b.ArcRotateCameraMouseWheelInput = ZC;
+     var UC, TC, dC = lC(42405);
+     class MC extends EC.d {
+       constructor(CC) {
+         super(CC)
+       }
+       addMouseWheel() {
+         return this.add(new ZC), this
+       }
+       addPointers() {
+         return this.add(new uC), this
+       }
+       addKeyboard() {
+         return this.add(new SC), this
+ ... (16 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1022-L1074` → after: `L1180-L1220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1180-L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1180-L1220) · [Before (L1022-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L1022-L1074)

```diff
-         };
-       return NR.exports = RX(), NR.exports.createColors = RX, NR.exports
-     }
-     const bR = PR(Object.freeze(Object.defineProperty({
-       __proto__: null,
-       default: {}
-     }, Symbol.toStringTag, {
-       value: "Module"
-     })));
-     var QR, TR;
- 
-     function uR() {
-       if (TR) return QR;
-       TR = 1;
-       let XX = eR(),
-         RX = bR;
- ... (37 more removed lines; see GitHub link above)
+         }, (() => this._createDefaultInputMap()))
+       }
+       _createDefaultInputMap() {
+         return [{
+           source: "pointer",
+           button: 0,
+           modifiers: {
+             ctrl: !0
+           },
+           interaction: "pan"
+         }, {
+           source: "pointer",
+           button: 0,
+           interaction: "rotate"
+         }, {
+           source: "pointer",
+ ... (25 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1080-L1081` → after: `L1224-L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1224-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1224-L1225) · [Before (L1080-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L1080-L1081)

```diff
-     function zC() {
-       return jR || (jR = 1, SC.isClean = Symbol("isClean"), SC.my = Symbol("my")), SC
+     function FC(CC, DC) {
+       return isNaN(CC) ? DC : CC
```

#### 49. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1083-L1111` → after: `L1227-L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1227-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1227-L1279) · [Before (L1083-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L1083-L1111)

```diff
- 
-     function WC() {
-       if (zR) return SR;
-       zR = 1;
-       const XX = {
-         after: "\n",
-         beforeClose: "\n",
-         beforeComment: "\n",
-         beforeDecl: "\n",
-         beforeOpen: " ",
-         beforeRule: "\n",
-         colon: ": ",
-         commentLeft: " ",
-         commentRight: " ",
-         emptyBody: "",
-         indent: "    ",
- ... (13 more removed lines; see GitHub link above)
+     let JC = (() => {
+         var CC;
+         let DC, lC, LC, bC, cC, QC, rC, EC, nC, wC, uC, jC, SC, BC, sC, ZC, UC, TC, dC, IC, eC, qC, JC, OC, VC, HC, WC, mC, fC = RC.f,
+           GC = [],
+           gC = [],
+           zC = [],
+           YC = [],
+           NC = [],
+           pC = [],
+           CD = [],
+           DD = [],
+           lD = [],
+           oD = [],
+           aD = [],
+           PD = [],
+           AD = [],
+ ... (37 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1113-L1123` → after: `L1281-L1282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1281-L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1281-L1282) · [Before (L1113-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L1113-L1123)

```diff
-         }
-         beforeAfter(XX, RX) {
-           let CX;
-           CX = "decl" === XX.type ? this.raw(XX, null, "beforeDecl") : "comment" === XX.type ? this.raw(XX, null, "beforeComment") : "before" === RX ? this.raw(XX, null, "beforeRule") : this.raw(XX, null, "beforeClose");
-           let fX = XX.parent,
-             aX = 0;
-           for (; fX && "root" !== fX.type;) aX += 1, fX = fX.parent;
-           if (CX.includes("\n")) {
-             let RX = this.raw(XX, null, "indent");
-             if (RX.length)
-               for (let XX = 0; XX < aX; XX++) CX += RX
+           set target(CC) {
+             this.setTarget(CC)
```

#### 51. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1125-L1138` → after: `L1284-L1285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1284-L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1284-L1285) · [Before (L1125-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L1125-L1138)

```diff
-           return CX
-         }
-         block(XX, RX) {
-           let CX, fX = this.raw(XX, "between", "beforeOpen");
-           this.builder(RX + fX + "{", XX, "start"), XX.nodes && XX.nodes.length ? (this.body(XX), CX = this.raw(XX, "after")) : CX = this.raw(XX, "after", "emptyBody"), CX && this.builder(CX), this.builder("}", XX, "end")
-         }
-         body(XX) {
-           let RX = XX.nodes.length - 1;
-           for (; RX > 0 && "comment" === XX.nodes[RX].type;) RX -= 1;
-           let CX = this.raw(XX, "semicolon");
-           for (let fX = 0; fX < XX.nodes.length; fX++) {
-             let aX = XX.nodes[fX],
-               nX = this.raw(aX, "before");
-             nX && this.builder(nX), this.stringify(aX, RX !== fX || CX)
+           get targetHost() {
+             return this._targetHost
```

#### 52. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1140-L1160` → after: `L1287-L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1287-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1287-L1288) · [Before (L1140-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L1140-L1160)

```diff
-         }
-         comment(XX) {
-           let RX = this.raw(XX, "left", "commentLeft"),
-             CX = this.raw(XX, "right", "commentRight");
-           this.builder("/*" + RX + XX.text + CX + "*/", XX)
-         }
-         decl(XX, RX) {
-           let CX = this.raw(XX, "between", "colon"),
-             fX = XX.prop + CX + this.rawValue(XX, "value");
-           XX.important && (fX += XX.raws.important || " !important"), RX && (fX += ";"), this.builder(fX, XX)
-         }
-         document(XX) {
-           this.body(XX)
-         }
-         raw(RX, CX, fX) {
-           let aX;
- ... (5 more removed lines; see GitHub link above)
+           set targetHost(CC) {
+             CC && this.setTarget(CC)
```

#### 53. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1162-L1170` → after: `L1290-L1291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1290-L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1290-L1291) · [Before (L1162-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L1162-L1170)

```diff
-           if (!nX) return XX[fX];
-           let AX = RX.root();
-           if (AX.rawCache || (AX.rawCache = {}), "undefined" !== typeof AX.rawCache[fX]) return AX.rawCache[fX];
-           if ("before" === fX || "after" === fX) return this.beforeAfter(RX, fX);
-           {
-             let XX = "raw" + ((oX = fX)[0].toUpperCase() + oX.slice(1));
-             this[XX] ? aX = this[XX](AX, RX) : AX.walk((XX => {
-               if (aX = XX.raws[CX], "undefined" !== typeof aX) return !1
-             }))
+           getTarget() {
+             return this.target
```

#### 54. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1172-L1296` → after: `L1293-L1294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1293-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1293-L1294) · [Before (L1172-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L1172-L1296)

```diff
-           var oX;
-           return "undefined" === typeof aX && (aX = XX[fX]), AX.rawCache[fX] = aX, aX
-         }
-         rawBeforeClose(XX) {
-           let RX;
-           return XX.walk((XX => {
-             if (XX.nodes && XX.nodes.length > 0 && "undefined" !== typeof XX.raws.after) return RX = XX.raws.after, RX.includes("\n") && (RX = RX.replace(/[^\n]+$/, "")), !1
-           })), RX && (RX = RX.replace(/\S/g, "")), RX
-         }
-         rawBeforeComment(XX, RX) {
-           let CX;
-           return XX.walkComments((XX => {
-             if ("undefined" !== typeof XX.raws.before) return CX = XX.raws.before, CX.includes("\n") && (CX = CX.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof CX ? CX = this.raw(RX, null, "beforeDecl") : CX && (CX = CX.replace(/\S/g, "")), CX
-         }
-         rawBeforeDecl(XX, RX) {
- ... (109 more removed lines; see GitHub link above)
+           get position() {
+             return this._position
```

#### 55. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1298-L1343` → after: `L1296-L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1296-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1296-L1297) · [Before (L1298-L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L1298-L1343)

```diff
-           return XX
-         }
-         after(XX) {
-           return this.parent.insertAfter(this, XX), this
-         }
-         assign() {
-           let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           for (let RX in XX) this[RX] = XX[RX];
-           return this
-         }
-         before(XX) {
-           return this.parent.insertBefore(this, XX), this
-         }
-         cleanRaws(XX) {
-           delete this.raws.before, delete this.raws.after, XX || delete this.raws.between
-         }
- ... (30 more removed lines; see GitHub link above)
+           set position(CC) {
+             this.setPosition(CC)
```

#### 56. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1345-L1350` → after: `L1299-L1300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1299-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1299-L1300) · [Before (L1345-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L1345-L1350)

```diff
-           return new CX(XX)
-         }
-         getProxyProcessor() {
-           return {
-             get: (XX, RX) => "proxyOf" === RX ? XX : "root" === RX ? () => XX.root().toProxy() : XX[RX],
-             set: (XX, RX, CX) => (XX[RX] === CX || (XX[RX] = CX, "prop" !== RX && "value" !== RX && "name" !== RX && "params" !== RX && "important" !== RX && "text" !== RX || XX.markDirty()), !0)
+           set upVector(CC) {
+             this._upToYMatrix || (this._yToUpMatrix = new AC.d, this._upToYMatrix = new AC.d, this._upVector = AC.k.Zero()), CC.normalize(), this._upVector.mF(CC), this.setMatUp()
```

#### 57. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1352-L1357` → after: `L1302-L1303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1302-L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1302-L1303) · [Before (L1352-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L1352-L1357)

```diff
-         }
-         markDirty() {
-           if (this[XX]) {
-             this[XX] = !1;
-             let RX = this;
-             for (; RX = RX.parent;) RX[XX] = !1
+           get upVector() {
+             return this._upVector
```

#### 58. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1359-L1369` → after: `L1305-L1306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1305-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1305-L1306) · [Before (L1359-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L1359-L1369)

```diff
-         }
-         next() {
-           if (!this.parent) return;
-           let XX = this.parent.index(this);
-           return this.parent.nodes[XX + 1]
-         }
-         positionBy(XX, RX) {
-           let CX = this.source.start;
-           if (XX.index) CX = this.positionInside(XX.index, RX);
-           else if (XX.word) {
-             let fX = (RX = this.toString()).indexOf(XX.word); - 1 !== fX && (CX = this.positionInside(fX, RX))
+           setMatUp() {
+             AC.d.RotationAlignToRef(AC.k.UpReadOnly, this._upVector, this._yToUpMatrix), AC.d.RotationAlignToRef(this._upVector, AC.k.UpReadOnly, this._upToYMatrix)
```

#### 59. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1371-L1380` → after: `L1308-L1312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1308-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1308-L1312) · [Before (L1371-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L1371-L1380)

```diff
-           return CX
-         }
-         positionInside(XX, RX) {
-           let CX = RX || this.toString(),
-             fX = this.source.start.column,
-             aX = this.source.start.line;
-           for (let nX = 0; nX < XX; nX++) "\n" === CX[nX] ? (fX = 1, aX += 1) : fX += 1;
-           return {
-             column: fX,
-             line: aX
+           get inertialAlphaOffset() {
+             if (0 !== this._inertialAlphaOffset) return this._inertialAlphaOffset;
+             if (0 !== this.movement.rotationAccumulatedPixels.x) return this.movement.rotationAccumulatedPixels.x;
+             const CC = this.movement.rotationDeltaCurrentFrame.x;
+             return Math.abs(CC) < this._rotationEpsilon ? 0 : CC
```

#### 60. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1382-L1415` → after: `L1314-L1315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1314-L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1314-L1315) · [Before (L1382-L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L1382-L1415)

```diff
-         }
-         prev() {
-           if (!this.parent) return;
-           let XX = this.parent.index(this);
-           return this.parent.nodes[XX - 1]
-         }
-         rangeBy(XX) {
-           let RX = {
-               column: this.source.start.column,
-               line: this.source.start.line
-             },
-             CX = this.source.end ? {
-               column: this.source.end.column + 1,
-               line: this.source.end.line
-             } : {
-               column: RX.column + 1,
- ... (18 more removed lines; see GitHub link above)
+           set inertialAlphaOffset(CC) {
+             this._inertialAlphaOffset = CC, 0 === CC && this.movement.resetRotationVelocity()
```

#### 61. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1417-L1430` → after: `L1317-L1321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1317-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1317-L1321) · [Before (L1417-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L1417-L1430)

```diff
-         }
-         raw(XX, RX) {
-           return (new fX).raw(this, XX, RX)
-         }
-         remove() {
-           return this.parent && this.parent.removeChild(this), this.parent = void 0, this
-         }
-         replaceWith() {
-           if (this.parent) {
-             let fX = this,
-               aX = !1;
-             for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
-             for (let XX of RX) XX === this ? aX = !0 : aX ? (this.parent.insertAfter(fX, XX), fX = XX) : this.parent.insertBefore(fX, XX);
-             aX || this.remove()
+           get inertialBetaOffset() {
+             if (0 !== this._inertialBetaOffset) return this._inertialBetaOffset;
+             if (0 !== this.movement.rotationAccumulatedPixels.y) return this.movement.rotationAccumulatedPixels.y;
+             const CC = this.movement.rotationDeltaCurrentFrame.y;
+             return Math.abs(CC) < this._rotationEpsilon ? 0 : CC
```

#### 62. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1432-L1457` → after: `L1323-L1324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1323-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1323-L1324) · [Before (L1432-L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L1432-L1457)

```diff
-           return this
-         }
-         root() {
-           let XX = this;
-           for (; XX.parent && "document" !== XX.parent.type;) XX = XX.parent;
-           return XX
-         }
-         toJSON(XX, RX) {
-           let CX = {},
-             fX = null == RX;
-           RX = RX || new Map;
-           let aX = 0;
-           for (let nX in this) {
-             if (!Object.prototype.hasOwnProperty.call(this, nX)) continue;
-             if ("parent" === nX || "proxyCache" === nX) continue;
-             let XX = this[nX];
- ... (10 more removed lines; see GitHub link above)
+           set inertialBetaOffset(CC) {
+             this._inertialBetaOffset = CC, 0 === CC && this.movement.resetRotationVelocity()
```

#### 63. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1459-L1520` → after: `L1326-L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1326-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1326-L1330) · [Before (L1459-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L1459-L1520)

```diff
-           return fX && (CX.inputs = [...RX.keys()].map((XX => XX.toJSON()))), CX
-         }
-         toProxy() {
-           return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
-         }
-         toString() {
-           let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aX;
-           XX.stringify && (XX = XX.stringify);
-           let RX = "";
-           return XX(this, (XX => {
-             RX += XX
-           })), RX
-         }
-         warn(XX, RX, CX) {
-           let fX = {
-             node: this
- ... (46 more removed lines; see GitHub link above)
+           get inertialRadiusOffset() {
+             if (0 !== this._inertialRadiusOffset) return this._inertialRadiusOffset;
+             if (0 !== this.movement.zoomAccumulatedPixels) return this.movement.zoomAccumulatedPixels;
+             const CC = this.movement.zoomDeltaCurrentFrame;
+             return Math.abs(CC) < this._rotationEpsilon ? 0 : CC
```

#### 64. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1522-L1595` → after: `L1332-L1333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1332-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1332-L1333) · [Before (L1522-L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L1522-L1595)

```diff
-         }
-       }, MR
-     }
- 
-     function VC() {
-       if (xR) return FR;
-       xR = 1;
-       let {
-         SourceMapConsumer: XX,
-         SourceMapGenerator: RX
-       } = bR, {
-         existsSync: CX,
-         readFileSync: fX
-       } = bR, {
-         dirname: aX,
-         join: nX
- ... (58 more removed lines; see GitHub link above)
+           set inertialRadiusOffset(CC) {
+             this._inertialRadiusOffset = CC, 0 === CC && this.movement.resetZoomVelocity()
```

#### 65. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1597-L1633` → after: `L1335-L1336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1335-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1335-L1336) · [Before (L1597-L1633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L1597-L1633)

```diff
-         }
-         startWith(XX, RX) {
-           return !!XX && XX.substr(0, RX.length) === RX
-         }
-         withContent() {
-           return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
-         }
-       }
-       return FR = AX, AX.default = AX, FR
-     }
- 
-     function MC() {
-       if (kR) return yR;
-       kR = 1;
-       let {
-         SourceMapConsumer: XX,
- ... (21 more removed lines; see GitHub link above)
+           get panningInertia() {
+             return this._panningInertia
```

#### 66. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1635-L1652` → after: `L1338-L1339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1338-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1338-L1339) · [Before (L1635-L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L1635-L1652)

```diff
-           this.file || (this.id = "<input css " + AX(6) + ">"), this.map && (this.map.file = this.from)
-         }
-         error(XX, RX, CX) {
-           let aX, nX, AX, oX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-           if (RX && "object" === typeof RX) {
-             let XX = RX,
-               fX = CX;
-             if ("number" === typeof XX.offset) {
-               let fX = this.fromOffset(XX.offset);
-               RX = fX.line, CX = fX.col
-             } else RX = XX.line, CX = XX.column;
-             if ("number" === typeof fX.offset) {
-               let XX = this.fromOffset(fX.offset);
-               nX = XX.line, AX = XX.col
-             } else nX = fX.line, AX = fX.column
-           } else if (!CX) {
- ... (2 more removed lines; see GitHub link above)
+           set panningInertia(CC) {
+             this._panningInertia = CC, this.movement && (this.movement.panInertia = CC)
```

#### 67. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1654-L1683` → after: `L1341-L1342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1341-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1341-L1342) · [Before (L1654-L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L1654-L1683)

```diff
-           let LX = this.origin(RX, CX, nX, AX);
-           return aX = LX ? new iX(XX, void 0 === LX.endLine ? LX.line : {
-             column: LX.column,
-             line: LX.line
-           }, void 0 === LX.endLine ? LX.column : {
-             column: LX.endColumn,
-             line: LX.endLine
-           }, LX.source, LX.file, oX.plugin) : new iX(XX, void 0 === nX ? RX : {
-             column: CX,
-             line: RX
-           }, void 0 === nX ? CX : {
-             column: AX,
-             line: nX
-           }, this.css, this.file, oX.plugin), aX.input = {
-             column: CX,
-             endColumn: AX,
- ... (14 more removed lines; see GitHub link above)
+           get inertia() {
+             return this._inertia
```

#### 68. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1685-L1698` → after: `L1344-L1345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1344-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1344-L1345) · [Before (L1685-L1698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L1685-L1698)

```diff
-           RX = CX[CX.length - 1];
-           let fX = 0;
-           if (XX >= RX) fX = CX.length - 1;
-           else {
-             let RX, aX = CX.length - 2;
-             for (; fX < aX;)
-               if (RX = fX + (aX - fX >> 1), XX < CX[RX]) aX = RX - 1;
-               else {
-                 if (!(XX >= CX[RX + 1])) {
-                   fX = RX;
-                   break
-                 }
-                 fX = RX + 1
-               }
+           set inertia(CC) {
+             this._inertia = CC, this.movement && (this.movement.rotationInertia = CC, this.movement.zoomInertia = CC)
```

#### 69. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1700-L1702` → after: `L1347-L1349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1347-L1349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1347-L1349) · [Before (L1700-L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L1700-L1702)

```diff
-           return {
-             col: XX - CX[fX] + 1,
-             line: fX + 1
+           get angularSensibilityX() {
+             const CC = this.inputs.attached.pointers;
+             return CC ? CC.angularSensibilityX : 0
```

#### 70. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1704-L1729` → after: `L1351-L1353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1351-L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1351-L1353) · [Before (L1704-L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L1704-L1729)

```diff
-         }
-         mapResolve(XX) {
-           return /^\w+:\/\//.test(XX) ? XX : nX(this.map.consumer().sourceRoot || this.map.root || ".", XX)
-         }
-         origin(XX, RX, nX, AX) {
-           if (!this.map) return !1;
-           let oX, iX, LX = this.map.consumer(),
-             cX = LX.originalPositionFor({
-               column: RX,
-               line: XX
-             });
-           if (!cX.source) return !1;
-           "number" === typeof nX && (oX = LX.originalPositionFor({
-             column: AX,
-             line: nX
-           })), iX = aX(cX.source) ? fX(cX.source) : new URL(cX.source, this.map.consumer().sourceRoot || fX(this.map.mapFile));
- ... (10 more removed lines; see GitHub link above)
+           set angularSensibilityX(CC) {
+             const DC = this.inputs.attached.pointers;
+             DC && (DC.angularSensibilityX = CC)
```

#### 71. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1731-L1776` → after: `L1355-L1357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1355-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1355-L1357) · [Before (L1731-L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L1731-L1776)

```diff
-           let hX = LX.sourceContentFor(cX.source);
-           return hX && (dX.source = hX), dX
-         }
-         toJSON() {
-           let XX = {};
-           for (let RX of ["hasBOM", "css", "file", "id"]) null != this[RX] && (XX[RX] = this[RX]);
-           return this.map && (XX.map = {
-             ...this.map
-           }, XX.map.consumerCache && (XX.map.consumerCache = void 0)), XX
-         }
-         get from() {
-           return this.file || this.id
-         }
-       }
-       return yR = PX, PX.default = PX, oX && oX.registerInput && oX.registerInput(PX), yR
-     }
- ... (30 more removed lines; see GitHub link above)
+           get angularSensibilityY() {
+             const CC = this.inputs.attached.pointers;
+             return CC ? CC.angularSensibilityY : 0
```

#### 72. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1778-L1792` → after: `L1359-L1361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1359-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1359-L1361) · [Before (L1778-L1792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L1778-L1792)

```diff
-         }
-         clearAnnotation() {
-           if (!1 !== this.mapOpts.annotation)
-             if (this.root) {
-               let XX;
-               for (let RX = this.root.nodes.length - 1; RX >= 0; RX--) XX = this.root.nodes[RX], "comment" === XX.type && 0 === XX.text.indexOf("# sourceMappingURL=") && this.root.removeChild(RX)
-             } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
-         }
-         generate() {
-           if (this.clearAnnotation(), LX && iX && this.isMap()) return this.generateMap();
-           {
-             let XX = "";
-             return this.stringify(this.root, (RX => {
-               XX += RX
-             })), [XX]
+           set angularSensibilityY(CC) {
+             const DC = this.inputs.attached.pointers;
+             DC && (DC.angularSensibilityY = CC)
```

#### 73. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1794-L1901` → after: `L1363-L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1363-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1363-L1365) · [Before (L1794-L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L1794-L1901)

```diff
-         }
-         generateMap() {
-           if (this.root) this.generateString();
-           else if (1 === this.previous().length) {
-             let XX = this.previous()[0].consumer();
-             XX.file = this.outputFile(), this.map = RX.fromSourceMap(XX, {
-               ignoreInvalidMapping: !0
-             })
-           } else this.map = new RX({
-             file: this.outputFile(),
-             ignoreInvalidMapping: !0
-           }), this.map.addMapping({
-             generated: {
-               column: 0,
-               line: 1
-             },
- ... (92 more removed lines; see GitHub link above)
+           get pinchPrecision() {
+             const CC = this.inputs.attached.pointers;
+             return CC ? CC.pinchPrecision : 0
```

#### 74. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1903-L1915` → after: `L1367-L1369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1367-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1367-L1369) · [Before (L1903-L1915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L1903-L1915)

```diff
-         }
-         sourcePath(XX) {
-           return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(XX.source.input.from) : this.toUrl(this.path(XX.source.input.from))
-         }
-         toBase64(XX) {
-           return Buffer ? Buffer.from(XX).toString("base64") : window.btoa(unescape(encodeURIComponent(XX)))
-         }
-         toFileUrl(XX) {
-           let RX = this.memoizedFileURLs.get(XX);
-           if (RX) return RX;
-           if (AX) {
-             let RX = AX(XX).toString();
-             return this.memoizedFileURLs.set(XX, RX), RX
+           set pinchPrecision(CC) {
+             const DC = this.inputs.attached.pointers;
+             DC && (DC.pinchPrecision = CC)
```

#### 75. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L1917-L9929` → after: `L1371-L1373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1371-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1371-L1373) · [Before (L1917-L9929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L1917-L9929)

```diff
-           throw new Error("`map.absolute` option is not available in this PostCSS build")
-         }
-         toUrl(XX) {
-           let RX = this.memoizedURLs.get(XX);
-           if (RX) return RX;
-           "\\" === nX && (XX = XX.replace(/\\/g, "/"));
-           let CX = encodeURI(XX).replace(/[#?]/g, encodeURIComponent);
-           return this.memoizedURLs.set(XX, CX), CX
-         }
-       }
-     }
- 
-     function FC() {
-       if (qR) return KR;
-       qR = 1;
-       let XX = JC();
- ... (7997 more removed lines; see GitHub link above)
+           get pinchDeltaPercentage() {
+             const CC = this.inputs.attached.pointers;
+             return CC ? CC.pinchDeltaPercentage : 0
```

#### 76. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L9931-L10142` → after: `L1375-L1377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1375-L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1375-L1377) · [Before (L9931-L10142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L9931-L10142)

```diff
-           return
-         }
-         await async function(XX) {
-           let {
-             event: RX,
-             mutations: CX,
-             target: fX,
-             imageMap: aX,
-             errorHandler: nX
-           } = XX;
-           const AX = fX.getContext("2d");
-           if (!AX) return void nX(CX[0], new Error("Canvas context is null"));
-           const oX = CX.map((async XX => Promise.all(XX.args.map(fi(aX, AX)))));
-           (await Promise.all(oX)).forEach(((XX, fX) => {
-             const oX = CX[fX];
-             try {
- ... (196 more removed lines; see GitHub link above)
+           set pinchDeltaPercentage(CC) {
+             const DC = this.inputs.attached.pointers;
+             DC && (DC.pinchDeltaPercentage = CC)
```

#### 77. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L10144-L10230` → after: `L1379-L1459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1379-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1379-L1459) · [Before (L10144-L10230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L10144-L10230)

```diff
-         }
-       },
-       di = "[replayer]",
-       Pi = {
-         duration: 500,
-         lineCap: "round",
-         lineWidth: 3,
-         strokeStyle: "red"
-       };
- 
-     function Gi(XX) {
-       return XX.type == FA.IncrementalSnapshot && (XX.data.source == xA.TouchMove || XX.data.source == xA.MouseInteraction && XX.data.type == yA.TouchStart)
-     }
-     class Ni {
-       constructor(XX, RX) {
-         var CX = this;
- ... (71 more removed lines; see GitHub link above)
+           get useNaturalPinchZoom() {
+             const CC = this.inputs.attached.pointers;
+             return !!CC && CC.useNaturalPinchZoom
+           }
+           set useNaturalPinchZoom(CC) {
+             const DC = this.inputs.attached.pointers;
+             DC && (DC.useNaturalPinchZoom = CC)
+           }
+           get panningSensibility() {
+             const CC = this.inputs.attached.pointers;
+             return CC ? CC.panningSensibility : 0
+           }
+           set panningSensibility(CC) {
+             const DC = this.inputs.attached.pointers;
+             DC && (DC.panningSensibility = CC)
+           }
+ ... (65 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L10233-L10279` → after: `L1462-L1465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1462-L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1462-L1465) · [Before (L10233-L10279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L10233-L10279)

```diff
-               const aX = CX.service.state.context.events.length - 1;
-               if (!CX.config.liveMode && XX === CX.service.state.context.events[aX]) {
-                 const RX = () => {
-                   aX < CX.service.state.context.events.length - 1 || (CX.backToNormal(), CX.service.send("END"), CX.emitter.emit(KA.Finish))
-                 };
-                 let fX = 50;
-                 XX.type === FA.IncrementalSnapshot && XX.data.source === xA.MouseMove && XX.data.positions.length && (fX += Math.max(0, -XX.data.positions[0].timeOffset)), setTimeout(RX, fX)
-               }
-               CX.emitter.emit(KA.EventCast, XX)
-             }
-           })), !(null == RX ? void 0 : RX.liveMode) && XX.length < 2) throw new Error("Replayer need at least 2 events.");
-         const fX = {
-           speed: 1,
-           maxSpeed: 360,
-           root: document.body,
-           loadTimeout: 0,
- ... (31 more removed lines; see GitHub link above)
+             !CC && lC ? DC.inputMap.splice(DC.inputMap.indexOf(lC), 1) : CC && !lC && DC.addEntry({
+               source: "keyboard",
+               modifiers: {
+                 ctrl: !0
```

#### 79. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L10281-L10304` → after: `L1467-L1471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1467-L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1467-L1471) · [Before (L10281-L10304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L10281-L10304)

```diff
-               applyInput: this.applyInput.bind(this),
-               applyScroll: this.applyScroll.bind(this),
-               applyStyleSheetMutation: (XX, RX) => {
-                 XX.source === xA.StyleSheetRule ? this.applyStyleSheetRule(XX, RX) : XX.source === xA.StyleDeclaration && this.applyStyleDeclaration(XX, RX)
-               },
-               afterAppend: (XX, RX) => {
-                 for (const CX of this.config.plugins || []) CX.onBuild && CX.onBuild(XX, {
-                   id: RX,
-                   replayer: this
-                 })
-               }
-             };
-             if (this.iframe.contentDocument) try {
-               jn(this.iframe.contentDocument, this.virtualDom, CX, this.virtualDom.mirror)
-             } catch (XX) {
-               this.warn(XX)
- ... (8 more removed lines; see GitHub link above)
+               interaction: "pan"
+             });
+             const oC = DC.getEntry("pointer", "pan", {
+               modifiers: {
+                 ctrl: !0
```

#### 80. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L10306-L10310` → after: `L1473-L1481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1473-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1473-L1481) · [Before (L10306-L10310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L10306-L10310)

```diff
-             this.constructedStyleMutations.forEach((XX => {
-               this.applyStyleSheetMutation(XX)
-             })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((XX => {
-               this.applyAdoptedStyleSheet(XX)
-             })), this.adoptedStyleSheets = []
+             });
+             !CC && oC ? DC.inputMap.splice(DC.inputMap.indexOf(oC), 1) : CC && !oC && DC.addEntry({
+               source: "pointer",
+               button: 0,
+               modifiers: {
+                 ctrl: !0
+               },
+               interaction: "pan"
+             })
```

#### 81. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L10312-L10314` → after: `L1483-L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1483-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1483-L1484) · [Before (L10312-L10314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L10312-L10314)

```diff
-           if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove(" … [truncated]
-             const [XX, RX] = this.lastMouseDownEvent;
-             XX.dispatchEvent(RX)
+           get _panningMouseButton() {
+             return this._panningMouseButtonInternal
```

#### 82. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L10316-L10368` → after: `L1486-L1491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1486-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1486-L1491) · [Before (L10316-L10368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L10316-L10368)

```diff
-           this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
-         })), this.emitter.on(KA.PlayBack, (() => {
-           this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
-         }));
-         const aX = new ko([], {
-           speed: this.config.speed
-         });
-         this.service = Xi({
-           events: XX.map((XX => RX && RX.unpackFn ? RX.unpackFn(XX) : XX)).sort(((XX, RX) => XX.timestamp - RX.timestamp)),
-           timer: aX,
-           timeOffset: 0,
-           baselineTime: 0,
-           lastPlayedEvent: null
-         }, {
-           getCastFn: this.getCastFn,
-           applyEventsSynchronously: this.applyEventsSynchronously,
- ... (37 more removed lines; see GitHub link above)
+           set _panningMouseButton(CC) {
+             this._panningMouseButtonInternal = CC;
+             const DC = this.movement.input.getEntry("pointer", "pan", {
+               modifiers: {}
+             });
+             DC && (DC.button = CC)
```

#### 83. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L10370-L10380` → after: `L1493-L1494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1493-L1494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1493-L1494) · [Before (L10370-L10380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L10370-L10380)

```diff
-         }, {
-           actions: {
-             setSpeed: (XX, RX) => {
-               "payload" in RX && XX.timer.setSpeed(RX.payload.speed)
-             },
-             recordSpeed: Io({
-               normalSpeed: XX => XX.timer.speed
-             }),
-             restoreSpeed: XX => {
-               XX.timer.setSpeed(XX.normalSpeed)
-             }
+           get isInterpolating() {
+             return this._isInterpolating
```

#### 84. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L10382-L10427` → after: `L1496-L1497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1496-L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1496-L1497) · [Before (L10382-L10427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L10382-L10427)

```diff
-         })), this.speedService.start(), this.speedService.subscribe((XX => {
-           this.emitter.emit(KA.StateChange, {
-             speed: XX
-           })
-         })), this.mediaManager = new oi({
-           warn: this.warn.bind(this),
-           service: this.service,
-           speedService: this.speedService,
-           emitter: this.emitter,
-           getCurrentTime: this.getCurrentTime.bind(this)
-         });
-         const AX = this.service.state.context.events.find((XX => XX.type === FA.Meta)),
-           oX = this.service.state.context.events.find((XX => XX.type === FA.FullSnapshot));
-         if (AX) {
-           const {
-             width: XX,
- ... (30 more removed lines; see GitHub link above)
+           get bouncingBehavior() {
+             return this._bouncingBehavior
```

#### 85. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L10429-L10461` → after: `L1499-L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1499-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1499-L1500) · [Before (L10429-L10461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L10429-L10461)

```diff
-         }), "undefined" !== typeof XX.mouseTail && (!1 === XX.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail … [truncated]
-       }
-       getMetaData() {
-         const XX = this.service.state.context.events[0],
-           RX = this.service.state.context.events[this.service.state.context.events.length - 1];
-         return {
-           startTime: XX.timestamp,
-           endTime: RX.timestamp,
-           totalTime: RX.timestamp - XX.timestamp
-         }
-       }
-       getCurrentTime() {
-         return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
-       }
-       getTimeOffset() {
-         const {
- ... (17 more removed lines; see GitHub link above)
+           get useBouncingBehavior() {
+             return null != this._bouncingBehavior
```

#### 86. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L10463-L10484` → after: `L1502-L1503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1502-L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1502-L1503) · [Before (L10463-L10484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L10463-L10484)

```diff
-         }), null == (CX = null == (RX = this.iframe.contentDocument) ? void 0 : RX.getElementsByTagName("html")[0]) || CX.classList.remove("rrweb-paused"), this.emitter.emit(KA.Start)
-       }
-       pause(XX) {
-         var RX, CX;
-         void 0 === XX && this.service.state.matches("playing") && this.service.send({
-           type: "PAUSE"
-         }), "number" === typeof XX && (this.play(XX), this.service.send({
-           type: "PAUSE"
-         })), null == (CX = null == (RX = this.iframe.contentDocument) ? void 0 : RX.getElementsByTagName("html")[0]) || CX.classList.add("rrweb-paused"), this.emitter.emit(KA.Pause)
-       }
-       resume() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(XX), this.emitter.emit(KA.Resume)
-       }
-       destroy() {
-         this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(KA.Destroy)
- ... (6 more removed lines; see GitHub link above)
+           set useBouncingBehavior(CC) {
+             CC !== this.useBouncingBehavior && (CC ? (this._bouncingBehavior = new yC, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
```

#### 87. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L10486-L10493` → after: `L1505-L1506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1505-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1505-L1506) · [Before (L10486-L10493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L10486-L10493)

```diff
-         })
-       }
-       addEvent(XX) {
-         const RX = this.config.unpackFn ? this.config.unpackFn(XX) : XX;
-         Gi(RX) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
-           type: "ADD_EVENT",
-           payload: {
-             event: RX
+           get framingBehavior() {
+             return this._framingBehavior
```

#### 88. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L10495-L10547` → after: `L1508-L1509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1508-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1508-L1509) · [Before (L10495-L10547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L10495-L10547)

```diff
-         })))
-       }
-       enableInteract() {
-         this.iframe.setAttribute("scrolling", "auto"), this.iframe.style.pointerEvents = "auto"
-       }
-       disableInteract() {
-         this.iframe.setAttribute("scrolling", "no"), this.iframe.style.pointerEvents = "none"
-       }
-       resetCache() {
-         this.cache = EC()
-       }
-       setupDom() {
-         this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== t … [truncated]
-           var RX;
-           if (!XX.root.isConnected) throw new Error(tC);
-           const CX = XX.root.ownerDocument.createElement("iframe");
- ... (37 more removed lines; see GitHub link above)
+           get useFramingBehavior() {
+             return null != this._framingBehavior
```

#### 89. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L10549-L10573` → after: `L1511-L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1511-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1511-L1512) · [Before (L10549-L10573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L10549-L10573)

```diff
-           of CX) this.attachDocumentToIframe(oX, iX), this.newDocumentQueue = this.newDocumentQueue.filter((XX => XX !== oX));
-         const {
-           documentElement: nX,
-           head: AX
-         } = this.iframe.contentDocument;
-         this.insertStyleRules(nX, AX), fX.forEach((XX => ii(XX))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(KA.FullsnapshotRebuilded, XX), RX || this.waitForStylesheetLoad … [truncated]
-       }
-       insertStyleRules(XX, RX) {
-         var CX;
-         const fX = (aX = this.config.blockClass, [`.${aX} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
-         var aX;
-         if (this.config.pauseAnimation && fX.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), fX.length)
-           if (this.usingVirtualDom) {
-             const CX = this.virtualDom.createElement("style");
-             this.virtualDom.mirror.add(CX, Yn(CX, this.virtualDom.unserializedId)), XX.insertBefore(CX, RX), CX.rules.push({
-               source: xA.StyleSheetRule,
- ... (9 more removed lines; see GitHub link above)
+           set useFramingBehavior(CC) {
+             CC !== this.useFramingBehavior && (CC ? (this._framingBehavior = new iC, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
```

#### 90. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L10575-L10606` → after: `L1514-L1515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1514-L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1514-L1515) · [Before (L10575-L10606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L10575-L10606)

```diff
-       }
-       attachDocumentToIframe(XX, RX) {
-         const CX = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
-           fX = [],
-           aX = new Set,
-           nX = (XX, nX) => {
-             "DIALOG" === XX.nodeName && aX.add(XX), this.collectIframeAndAttachDocument(fX, XX);
-             const AX = CX.getMeta(XX);
-             if ((null == AX ? void 0 : AX.type) === qA.Element && "HTML" === (null == AX ? void 0 : AX.tagName.toUpperCase())) {
-               const {
-                 documentElement: XX,
-                 head: CX
-               } = RX.contentDocument;
-               this.insertStyleRules(XX, CX)
-             }
-             if (!this.usingVirtualDom)
- ... (16 more removed lines; see GitHub link above)
+           get autoRotationBehavior() {
+             return this._autoRotationBehavior
```
