export const id = 0;
export const ids = [0];
export const modules = {
  43089: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      CapeMaterialPlugin: () => IJ,
      HueTintMaterialPlugin: () => wJ,
      LifeformMaterialPlugin: () => LJ,
      OverlayMaterialPlugin: () => AJ
    });
    var eJ = cJ(43095),
      sJ = cJ(39494);
    class nJ extends((0, eJ.g)(sJ.c)) {}(0, eJ.i)(sJ.c, nJ);
    var WJ = cJ(38818);
    class PJ extends((0, eJ.g)(WJ.g)) {}(0, eJ.i)(WJ.g, PJ);
    var xJ = cJ(39354);
    class FJ extends((0, eJ.g)(xJ.d)) {}(0, eJ.i)(xJ.d, FJ);
    var iJ = cJ(38840),
      hJ = cJ(42221),
      SJ = cJ(38831);
    class RJ extends((0, eJ.g)(SJ.c)) {
      constructor(JJ, ZJ, cJ) {
        super(JJ, ZJ, cJ), (0, iJ.g)(JJ)
      }
      dispose(JJ) {
        (0, iJ.h)(this._material), super.dispose(JJ)
      }
    }(0, eJ.i)(SJ.c, RJ), (0, SJ.e)({
      disableUnusedSpecularTerm: eJ.e,
      isLightingDisabled: JJ => JJ instanceof hJ.StandardMaterial && JJ.disableLighting
    });
    var CJ = cJ(40265);
    class tJ extends((0, eJ.g)(CJ.e)) {}(0, eJ.i)(CJ.e, tJ);
    var gJ = cJ(40387),
      pJ = cJ(38708),
      qJ = cJ(39625),
      jJ = cJ(38828);
    class IJ extends((0, eJ.g)(gJ.b)) {}(0, eJ.i)(gJ.b, IJ);
    class wJ extends((0, eJ.g)(pJ.b)) {}(0, eJ.i)(pJ.b, wJ);
    class LJ extends((0, eJ.g)(qJ.o)) {}(0, eJ.i)(qJ.o, LJ);
    class AJ extends((0, eJ.g)(jJ.e)) {}(0, eJ.i)(jJ.e, AJ)
  },
  54126: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      addBabylonLights: () => aZ,
      createSceneParticleSystem: () => VZ,
      default: () => kZ
    });
    var eJ = cJ(54133),
      sJ = (cJ(41931), cJ(43084), cJ(42458), cJ(54147)),
      nJ = cJ(38699),
      WJ = cJ(38576),
      PJ = cJ(54157),
      xJ = cJ(54160),
      FJ = cJ(38763),
      iJ = (cJ(43095), cJ(54177)),
      hJ = cJ(54168),
      SJ = cJ(40302),
      RJ = cJ(54186),
      CJ = cJ(41811),
      tJ = cJ(40280);
    const gJ = "gpuParticles",
      pJ = "gpuParticlesSummed",
      qJ = tJ.v,
      jJ = JJ => JJ / 4,
      IJ = (JJ, ZJ, cJ, eJ) => Array.from({
        length: ZJ
      }, ((sJ, nJ) => `(${((JJ,ZJ,cJ)=>0===ZJ?`${JJ} < 1`:ZJ===cJ-1?`${JJ} >= ${ZJ}`:`${JJ} == ${ZJ}`)(JJ,nJ,ZJ)} ? ${cJ(nJ)} : ${eJ})`)).join("\n\t\t+ "),
      wJ = (JJ, ZJ, cJ) => `vec4 ${JJ}(int i) {\n\treturn ${IJ("i",cJ,(JJ=>`gpuParticleSystem[${ZJ+JJ}]`),"vec4(0.0)")};\n}\n`,
      LJ = `\n${wJ("colorPositionsAt",jJ(qJ.colorPositions),tJ.d/4)}\n${wJ("color1At",jJ(qJ.color1),tJ.d)}\n${wJ("color2At",jJ(qJ.color2),tJ.d)}\n${wJ("velocityAt",jJ(qJ.Kg),tJ.d)}\n${wJ("remapStopAt",jJ(qJ.remap),tJ.d)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${IJ("j",4,(JJ=>`v[${JJ}]`),"0.0")};\n}\n`,
      AJ = (JJ, ZJ, cJ, eJ) => JJ ? `${cJ}(${eJ})` : `gpuParticleSystem[${ZJ} + ${eJ}]`,
      bJ = JJ => `gpuParticleSystem[${JJ>>2}].${"xyzw"[3&JJ]}`,
      EJ = JJ => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${tJ.d}\n#define COLOR_POSITIONS ${jJ(qJ.colorPositions)}\n#define COLOR1 ${jJ(qJ.color1)}\n#define COLOR2 ${jJ(qJ.color2)}\n#define VELOCITY ${jJ(qJ.Kg)}\n#define REMAP ${jJ(qJ.remap)}\n#define RECORDS_PER_ROW ${tJ.n}\n\nuniform mat4 gpuParticleView;\nuniform mat4 gpuParticleProjection;\nuniform vec4 gpuParticleSystem[${tJ.o/4}];\n// The records' frame offset and the system's clock; the slot drawn first (the oldest) and the slots in use.\nuniform vec4 gpuParticleFrame;\nuniform vec2 gpuParticleRange;\nuniform usampler2D gpuParticleRecords;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvec3 gravity() { return vec3(${bJ(qJ.gravity)}, ${bJ(qJ.gravity+1)}, ${bJ(qJ.gravity+2)}); }\nint colorCount() { return int(${bJ(qJ.colorCount)}); }\nvec4 colorDead() { return gpuParticleSystem[${jJ(qJ.colorDead)}]; }\nint velocityCount() { return int(${bJ(qJ.velocityCount)}); }\nint remapCount() { return int(${bJ(qJ.remapCount)}); }\n${JJ?LJ:""}\nuint hash(uint v) {\n\tuint state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tuint top = state >> 28u;\n\tuint bits0 = state >> 4u;\n\tuint bits1 = (top & 1u) != 0u ? bits0 >> 1u : bits0;\n\tuint bits2 = (top & 2u) != 0u ? bits1 >> 2u : bits1;\n\tuint bits3 = (top & 4u) != 0u ? bits2 >> 4u : bits2;\n\tuint word = (((top & 8u) != 0u ? bits3 >> 8u : bits3) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfloat random(uint seed, int stop) {\n\treturn float(hash(seed ^ (uint(stop) * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfloat colourPosition(int i) {\n\treturn ${JJ?"componentAt(colorPositionsAt(i / 4), i % 4)":"gpuParticleSystem[COLOR_POSITIONS + i / 4][i % 4]"};\n}\n\nvec4 stopColour(int i, uint seed) {\n\treturn mix(${AJ(JJ,"COLOR1","color1At","i")}, ${AJ(JJ,"COLOR2","color2At","i")}, random(seed, i));\n}\n\nfloat velocityFactor(int i, uint seed) {\n\tvec4 stop = ${AJ(JJ,"VELOCITY","velocityAt","i")};\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\nvec4 colourAt(vec4 colour0, float age, float ratio, uint seed) {\n\tint n = colorCount();\n\tvec4 colour;\n\tif (n == 0) {\n\t\tcolour = mix(colour0, colorDead(), ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0, seed);\n\t} else if (ratio < colourPosition(0)) {\n\t\tcolour = stopColour(min(1, n - 1), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1, seed);\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tfloat a = colourPosition(i);\n\t\t\tfloat b = colourPosition(i + 1);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tfloat scale = b > a ? (ratio - a) / (b - a) : 0.0;\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\nvec3 travel(float alpha, float beta, vec3 d, vec3 g, float s0, float s1) {\n\tfloat ds = s1 - s0;\n\tfloat ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tfloat ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\nvec3 displacement(vec3 d, float age, float life, uint seed) {\n\tvec3 g = gravity();\n\tint n = velocityCount();\n\tif (n == 0) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvec3 total = vec3(0.0);\n\tfloat beforeFirst = min(age, gpuParticleSystem[VELOCITY].x * life);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1, n - 1), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (int i = 0; i + 1 < n; i++) {\n\t\tfloat a = ${AJ(JJ,"VELOCITY","velocityAt","i")}.x * life;\n\t\tfloat b = ${AJ(JJ,"VELOCITY","velocityAt","i + 1")}.x * life;\n\t\tfloat lo = max(a, 0.0);\n\t\tfloat hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tfloat fa = velocityFactor(i, seed);\n\t\t\tfloat beta = (velocityFactor(i + 1, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tfloat afterLast = max(${AJ(JJ,"VELOCITY","velocityAt","n - 1")}.x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\nvec4 remapAt(float age, float ratio) {\n\tint n = remapCount();\n\tif (n == 0 || age == 0.0) {\n\t\treturn vec4(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvec2 stop = ${AJ(JJ,"REMAP","remapStopAt","n - 1")}.yz;\n\tif (ratio < gpuParticleSystem[REMAP].x) {\n\t\tstop = gpuParticleSystem[REMAP].yz;\n\t} else {\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tvec4 a = ${AJ(JJ,"REMAP","remapStopAt","i")};\n\t\t\tvec4 b = ${AJ(JJ,"REMAP","remapStopAt","i + 1")};\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, b.x > a.x ? (ratio - a.x) / (b.x - a.x) : 0.0);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\nvoid main(void) {\n\t// No division by a variable: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 is suspected of dividing by a uniform wrongly\n\tint count = int(gpuParticleRange.y);\n\tint unwrapped = int(gpuParticleRange.x) + gl_InstanceID;\n\t// One wrap, as start < count and the draw's instances are count (gpuParticleRing.ts)\n\tint slot = unwrapped >= count ? unwrapped - count : unwrapped;\n\tivec2 at = ivec2((slot % RECORDS_PER_ROW) * 4, slot / RECORDS_PER_ROW);\n\tvec4 spawn = uintBitsToFloat(texelFetch(gpuParticleRecords, at, 0));\n\tvec4 velocity = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(1, 0), 0));\n\tuvec4 sizeSeed = texelFetch(gpuParticleRecords, at + ivec2(2, 0), 0);\n\tvec4 colour0 = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(3, 0), 0));\n\tfloat age = gpuParticleFrame.w - spawn.w;\n\tfloat life = velocity.w;\n\t// The strip's corners: (0, 0), (1, 0), (0, 1), (1, 1).\n\tvec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));\n\tvUV = corner;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tgl_Position = vec4(0.0, 0.0, 2.0, 1.0);\n\t\tvColor = vec4(0.0);\n\t\tvRemap = vec4(0.0, 1.0, 0.0, 1.0);\n\t\treturn;\n\t}\n\tfloat ratio = age / life;\n\tuint seed = sizeSeed.y;\n\tvec3 centre = gpuParticleFrame.xyz + spawn.xyz + displacement(velocity.xyz, age, life, seed);\n\t// particles.vertex's billboard: the corner offset in view space.\n\tvec3 viewPos = (gpuParticleView * vec4(centre, 1.0)).xyz + vec3((corner - 0.5) * uintBitsToFloat(sizeSeed.x), 0.0);\n\tgl_Position = gpuParticleProjection * vec4(viewPos, 1.0);\n\tvColor = colourAt(colour0, age, ratio, seed);\n\tvRemap = remapAt(age, ratio);\n}\n`,
      HJ = "\nprecision highp float;\n\nuniform sampler2D gpuParticleTexture;\nuniform sampler2D gpuParticleRampTexture;\nuniform float gpuParticleRamp;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvoid main(void) {\n\tvec4 textureColour = texture2D(gpuParticleTexture, vUV);\n\tvec4 colour = textureColour * vColor;\n\tif (gpuParticleRamp != 0.0) {\n\t\tfloat alpha = colour.a;\n\t\tfloat index = clamp((alpha - vRemap.x) / vRemap.y, 0.0, 1.0);\n\t\tvec4 rampColour = texture2D(gpuParticleRampTexture, vec2(1.0 - index, 0.0));\n\t\tcolour = vec4(colour.rgb * rampColour.rgb, clamp((alpha * rampColour.a - vRemap.z) / vRemap.w, 0.0, 1.0));\n\t}\n#ifdef MULTIPLY_PASS\n\t// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\n\tfloat sourceAlpha = vColor.a * textureColour.a;\n\tcolour.rgb = colour.rgb * sourceAlpha + vec3(1.0 - sourceAlpha);\n#endif\n\tgl_FragColor = colour;\n}\n";
    CJ.c.ShadersStore[`${gJ}VertexShader`] = EJ(!1), CJ.c.ShadersStore[`${gJ}PixelShader`] = HJ, CJ.c.ShadersStore[`${pJ}VertexShader`] = EJ(!0), CJ.c.ShadersStore[`${pJ}PixelShader`] = HJ;
    const aJ = ["gpuParticleView", "gpuParticleProjection", "gpuParticleSystem", "gpuParticleFrame", "gpuParticleRange", "gpuParticleRamp"],
      vJ = ["gpuParticleTexture", "gpuParticleRampTexture", "gpuParticleRecords"];
    var zJ = cJ(40277),
      QJ = cJ(54189);
    class VJ extends zJ.c {
      constructor(JJ, ZJ, cJ, eJ) {
        super(JJ, ZJ, cJ), this.renderer = cJ, this.hg = eJ, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(tJ.o), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.rampTexels = (0, QJ.f)(), this.engine = void 0, this.animatedFrame = -1, this.uploadSlots = (JJ, ZJ) => {
          const {
            engine: cJ
          } = this, eJ = cJ._gl;
          cJ._bindTextureDirectly(eJ.TEXTURE_2D, this.records, !0), cJ._unpackFlipY(!1);
          const sJ = this.ring.recordBits;
          for (let nJ = JJ; nJ < ZJ;) {
            const JJ = Math.floor(nJ / tJ.n),
              cJ = Math.min(ZJ, (JJ + 1) * tJ.n);
            eJ.texSubImage2D(eJ.TEXTURE_2D, 0, nJ % tJ.n * 4, JJ, 4 * (cJ - nJ), 1, eJ.RGBA_INTEGER, eJ.UNSIGNED_INT, sJ, nJ * tJ.g), nJ = cJ
          }
          cJ._bindTextureDirectly(eJ.TEXTURE_2D, null)
        }, this.id = JJ;
        const sJ = eJ.TC();
        this.engine = sJ;
        const nJ = Math.max(1, ZJ),
          WJ = Math.min(nJ, tJ.n);
        this.records = sJ.createRawTexture(null, 4 * WJ, Math.ceil(nJ / WJ), iJ.e.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, iJ.e.TEXTURE_NEAREST_SAMPLINGMODE, null, iJ.e.TEXTURETYPE_UNSIGNED_INTEGER)
      }
      animate() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.hg.getAnimationRatio() || 1;
        const ZJ = this.hg.getFrameId();
        if (ZJ === this.animatedFrame) return !1;
        const cJ = super.animate(JJ);
        return cJ && (this.animatedFrame = ZJ, this.ring.takeUploads(this.uploadSlots)), cJ
      }
      render() {
        return this.renderer.render(this)
      }
      rebuild() {}
      clone() {
        return null
      }
      prepareDraw(JJ) {
        (0, QJ.g)(this, this.uniforms, this.uniformBits, JJ);
        for (const cJ of tJ.s) this.uniforms[cJ] = this.uniformBits[cJ];
        var ZJ;
        (0, QJ.j)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (ZJ = this.ramp) || void 0 === ZJ || ZJ.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = hJ.e.CreateRGBATexture(this.rampTexels.texels, tJ.m, 1, this.hg, !1, !1, iJ.e.TEXTURE_NEAREST_SAMPLINGMODE))
      }
      releaseGl() {
        var JJ;
        this.records.dispose(), null === (JJ = this.ramp) || void 0 === JJ || JJ.dispose(), this.ramp = null
      }
    }
    const GJ = "the context was lost before the programs linked";
    class kJ {
      constructor(JJ, ZJ) {
        this.hg = JJ, this.reportFailure = ZJ, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = gJ, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32Array(4), this.warnOnce = (0, RJ.c)(), this.engine = JJ.TC(), this.whiteRamp = hJ.e.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, JJ, !1, !1, iJ.e.TEXTURE_NEAREST_SAMPLINGMODE);
        const cJ = this.linkPair(gJ),
          eJ = null !== cJ && cJ !== GJ ? this.linkPair(pJ) : cJ;
        null === eJ && null !== cJ ? (console.warn(`GPU particles link their fallback here: ${cJ}`), this.reportFailure(cJ, !0)) : null !== eJ && this.fail(eJ === GJ ? GJ : null !== cJ && void 0 !== cJ ? cJ : eJ)
      }
      kY(JJ, ZJ) {
        const cJ = tJ.n * this.engine.getCaps().maxTextureSize;
        ZJ > cJ && this.warnOnce(`capacity:${JJ}`, `particle system ${JJ} holds ${cJ} particles, not ${ZJ}: its records texture's limit`);
        const eJ = new VJ(JJ, Math.min(ZJ, cJ), this, this.hg);
        return this.hg.addParticleSystem(eJ), eJ
      }
      canDraw(JJ) {
        var ZJ, cJ;
        if (this.failed || null === (ZJ = JJ.texture) || void 0 === ZJ || null === (cJ = ZJ.mirror) || void 0 === cJ || !cJ.isReady()) return !1;
        for (const eJ of (0, SJ.l)(JJ.blendMode))
          if (!this.effectFor(eJ).isReady()) return !1;
        return !0
      }
      disposeStopped(JJ) {
        this.hg._toBeDisposed.push(JJ)
      }
      remove(JJ) {
        this.hg.removeParticleSystem(JJ), JJ.releaseGl()
      }
      render(JJ) {
        var ZJ;
        if (!JJ.isReady() || !JJ.hasLiveParticles()) return 0;
        const {
          engine: cJ,
          hg: eJ,
          frame: sJ
        } = this;
        JJ.prepareDraw(this.warnOnce), JJ.drawOffset(sJ, 0), sJ[3] = JJ.drawTime();
        const nJ = JJ.ring.drawStart(),
          WJ = JJ.ring.drawCount(),
          PJ = null !== (ZJ = JJ.ramp) && void 0 !== ZJ ? ZJ : this.whiteRamp;
        cJ.setState(!1);
        for (const xJ of (0, SJ.l)(JJ.blendMode)) {
          const ZJ = this.effectFor(xJ);
          cJ.enableEffect(ZJ), ZJ.setTexture("gpuParticleTexture", JJ.texture.mirror), ZJ.setTexture("gpuParticleRampTexture", PJ), ZJ._bindTexture("gpuParticleRecords", JJ.records), ZJ.setMatrix("gpuParticleView", eJ.getViewMatrix()), ZJ.setMatrix("gpuParticleProjection", eJ.getProjectionMatrix()), ZJ.setFloatArray4("gpuParticleSystem", JJ.uniforms), ZJ.setFloat4("gpuParticleFrame", sJ[0], sJ[1], sJ[2], sJ[3]), ZJ.setFloat2("gpuParticleRange", nJ, WJ), ZJ.setFloat("gpuParticleRamp", JJ.uniforms[tJ.v.ramp]), cJ.bindBuffers(this.vertexBuffers, null, ZJ), cJ.setAlphaMode((0, SJ.j)(xJ)), cJ.drawArraysType(iJ.e.MATERIAL_TriangleStripDrawMode, 0, 4, WJ), ZJ._bindTexture("gpuParticleRecords", null)
        }
        return cJ.setAlphaMode(iJ.e.ALPHA_DISABLE), WJ
      }
      linkPair(JJ) {
        this.shader = JJ, this.pairFailure = null, this.linkingPair = !0;
        try {
          return this.effect = this.createEffect(JJ, ""), this.multiplyEffect = this.createEffect(JJ, "#define MULTIPLY_PASS"), this.awaitLink(this.effect), this.awaitLink(this.multiplyEffect), this.pairFailure
        } finally {
          this.linkingPair = !1
        }
      }
      awaitLink(JJ) {
        const ZJ = JJ.getPipelineContext(),
          cJ = this.gl();
        cJ && null === this.pairFailure && (!ZJ || ZJ.isParallelCompiled && !ZJ.program ? this.warnOnce("asyncProgram", "GPU particles: Babylon made a particle program asynchronously, so a failed link shows only after the first systems are made") : ZJ.isParallelCompiled && ZJ.program && (cJ.getProgramParameter(ZJ.program, cJ.LINK_STATUS) || this.programFailed(function(JJ, ZJ, cJ) {
          if (JJ.isContextLost()) return GJ;
          for (const [eJ, sJ] of [
              ["VERTEX SHADER", ZJ.vertexShader],
              ["FRAGMENT SHADER", ZJ.fragmentShader]
            ]) {
            const ZJ = sJ && !JJ.getShaderParameter(sJ, JJ.COMPILE_STATUS) ? JJ.getShaderInfoLog(sJ) : null;
            if (ZJ) return `${eJ} ${ZJ}`
          }
          return JJ.getProgramInfoLog(cJ) || "a program did not link"
        }(cJ, ZJ, ZJ.program))))
      }
      gl() {
        return this.engine._gl
      }
      effectFor(JJ) {
        return JJ === SJ.e ? this.multiplyEffect : this.effect
      }
      createEffect(JJ, ZJ) {
        return this.engine.createEffect(JJ, [], aJ, vJ, ZJ, void 0, void 0, ((ZJ, cJ) => {
          var eJ;
          JJ === this.shader && this.programFailed(null !== (eJ = this.gl()) && void 0 !== eJ && eJ.isContextLost() ? GJ : function(JJ) {
            const ZJ = JJ.split("\n    at ")[0];
            return /^\S*@\S*:\d+:\d+/.test(ZJ) ? "a program failed, its log not in this browser's stack" : ZJ.replace(/^Error: /, "")
          }(cJ))
        }))
      }
      programFailed(JJ) {
        this.linkingPair ? this.pairFailure ??= JJ : this.fail(JJ)
      }
      fail(JJ) {
        if (!this.failed) {
          this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${JJ}`), this.reportFailure(JJ, !1);
          for (const JJ of this.hg.ZH.slice()) JJ instanceof VJ && JJ.disposeOnStop && JJ.dispose()
        }
      }
    }
    var dJ = cJ(41786);
    class MJ extends dJ.d {
      createEffect() {
        const JJ = super.createEffect(...arguments);
        return uJ(JJ), YJ.has(JJ) || (YJ.add(JJ), JJ.onCompileObservable.add((() => {
          uJ(JJ)
        }))), JJ
      }
    }
    const YJ = new WeakSet;

    function uJ(JJ) {
      JJ._vertexSourceCodeBeforeMigration = "", JJ._fragmentSourceCodeBeforeMigration = ""
    }
    var OJ = cJ(42150),
      KJ = cJ(43073),
      lJ = cJ(41908),
      NJ = cJ(42114),
      yJ = cJ(42106),
      DJ = cJ(42033),
      BJ = cJ(43152),
      rJ = cJ(39020),
      mJ = cJ(54194),
      fJ = cJ(54198),
      XJ = cJ(54204),
      UJ = cJ(42058),
      TJ = cJ(4055),
      oJ = cJ(38904),
      JZ = cJ(42270),
      ZZ = cJ(38983),
      cZ = cJ(38926);

    function eZ(JJ) {
      if (JJ.visibility < 1 || !JJ.isVisible || !JJ.isEnabled() || JJ.metadata[cZ.h] || !JJ.isReady()) return !0;
      const ZJ = JJ.TE;
      if (!ZJ || 0 === ZJ.length) return !0;
      for (let cJ = 0; cJ < ZJ.length; cJ++) {
        const eJ = ZJ[cJ],
          sJ = eJ.et();
        if (!sJ || !sJ.isReadyForSubMesh(JJ, eJ, !1)) return !0
      }
      return !1
    }
    class sZ {
      constructor(JJ, ZJ) {
        this.mS = JJ, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, ZJ.onBeforeActiveMeshesEvaluationObservable.add((() => {
          this.armed = !0
        }))
      }
      Mh(JJ) {
        var ZJ;
        const cJ = this.armed;
        if (this.armed = !1, this.vis = null, !cJ) return !1;
        this.culled = 0;
        const {
          mS: eJ
        } = this, sJ = null === (ZJ = eJ.OE) || void 0 === ZJ ? void 0 : ZJ.visibility;
        if (!sJ || !JJ || eJ.Dh.Lt) return !1;
        if (!(eJ.Uh.IsJ[0] >= ZZ.f)) return !1;
        const nJ = JJ.getProjectionMatrix().m;
        if (0 !== nJ[15]) return !1;
        const WJ = eJ.hR,
          PJ = JJ.globalPosition,
          xJ = this.eye;
        return xJ[0] = PJ.x + WJ[0], xJ[1] = PJ.y + WJ[1], xJ[2] = PJ.z + WJ[2], !!sJ.eyeClear(xJ[0], xJ[1], xJ[2], JJ.minZ, nJ, eJ.Uh) && (this.vis = sJ, this.passable.clear(), this.count = 0, !0)
      }
      see(JJ, ZJ) {
        const cJ = this.count++;
        if (cJ === this.cellSlots.length) {
          const JJ = new Int32Array(2 * cJ);
          JJ.set(this.cellSlots), this.cellSlots = JJ
        }
        this.cellSlots[cJ] = ZJ, this.meshes[cJ] = JJ
      }
      seeThrough(JJ) {
        this.passable.add(JJ)
      }
      finish(JJ, ZJ) {
        const {
          vis: cJ,
          eye: eJ,
          meshes: sJ,
          count: nJ,
          cellSlots: WJ
        } = this, {
          Uh: PJ
        } = this.mS, [xJ, FJ] = PJ.IsJ, iJ = null !== cJ && cJ.update(eJ[0], eJ[1], eJ[2], PJ.dh, xJ, FJ, this.passable);
        let hJ = 0;
        for (let SJ = 0; SJ < nJ; SJ++) {
          const eJ = sJ[SJ];
          if (iJ) {
            const JJ = 3 * WJ[SJ];
            if (JJ >= 0 && !cJ.isDrawn(ZJ[JJ], ZJ[JJ + 1], ZJ[JJ + 2])) {
              hJ++;
              continue
            }
          }
          UJ.e.prototype.push.call(JJ, eJ)
        }
        sJ.fill(null, 0, nJ), this.count = 0, this.vis = null, this.culled = hJ
      }
    }
    var nZ = cJ(38970),
      WZ = cJ(38917),
      PZ = cJ(42243),
      xZ = cJ(54212),
      FZ = cJ(42248),
      iZ = cJ(42162);
    let hZ = 1;
    const SZ = new WeakSet;

    function RZ() {
      return hZ
    }

    function CZ() {
      hZ = hZ >= 1073741823 ? 1 : hZ + 1
    }

    function tZ(JJ) {
      const ZJ = JJ.metadata;
      if (!ZJ || !0 !== ZJ[oJ.p]) return;
      const cJ = ZJ[oJ.x],
        eJ = null === cJ || void 0 === cJ ? void 0 : cJ._noaStamps;
      if (!cJ || !eJ) return;
      const sJ = cJ.entries.indexOf(JJ);
      sJ >= 0 && (eJ[sJ] = 0)
    }

    function gZ(JJ) {
      const ZJ = JJ.TE;
      for (let cJ = 0; cJ < ZJ.length; cJ++) {
        const JJ = ZJ[cJ].et();
        if (JJ && !JJ.isFrozen) return !1
      }
      for (let cJ = 0; cJ < ZJ.length; cJ++) {
        const JJ = ZJ[cJ].et();
        JJ && SZ.add(JJ)
      }
      return !0
    }
    let pZ = !1;
    const qZ = new WeakSet;

    function jZ(JJ, ZJ) {
      const cJ = JJ[ZJ];
      if ("function" !== typeof cJ) throw new Error(`terrainDrawState: Babylon has no ${ZJ} to hook`);
      return cJ
    }

    function IZ(JJ, ZJ, cJ, eJ, sJ) {
      const nJ = cJ.Uh.dh,
        WJ = new Map;
      let PJ = 0;
      const xJ = new sZ(cJ, JJ),
        FJ = new nZ.d(nJ, JJ.TC());
      ! function(JJ) {
        if (qZ.has(JJ) || (qZ.add(JJ), JJ.onContextLostObservable.add(CZ), JJ.UC.add(CZ)), pZ) return;
        pZ = !0;
        const ZJ = xZ.e.prototype,
          cJ = jZ(ZJ, "_markSubMeshesAsDirty");
        Object.assign(ZJ, {
          _markSubMeshesAsDirty(JJ) {
            cJ.call(this, JJ), tZ(this)
          }
        });
        const eJ = jZ(iZ.c.prototype, "_syncParentEnabledState");
        Object.assign(iZ.c.prototype, {
          _syncParentEnabledState() {
            eJ.call(this), tZ(this)
          }
        });
        const sJ = jZ(FZ.d.prototype, "resetDrawCache");
        FZ.d.prototype.resetDrawCache = function(JJ, ZJ) {
          sJ.call(this, JJ, ZJ), tZ(this.getMesh())
        };
        const nJ = PZ.b.prototype,
          WJ = jZ(nJ, "markDirty");
        nJ.markDirty = function(JJ) {
          WJ.call(this, JJ), SZ.has(this) && CZ()
        };
        const PJ = jZ(nJ, "_markAllSubMeshesAsDirty");
        Object.assign(nJ, {
          _markAllSubMeshesAsDirty(JJ) {
            PJ.call(this, JJ), SZ.has(this) && CZ()
          }
        })
      }(JJ.TC());
      let iJ = new Float64Array(384),
        hJ = new Int32Array(64),
        SJ = new Uint8Array(64),
        RJ = new Float64Array(64),
        CJ = new Int32Array(192),
        tJ = 0;
      const gJ = [],
        pJ = new Float64Array(24),
        qJ = () => {
          const JJ = gJ.pop();
          return void 0 !== JJ ? (hJ[JJ] = 0, JJ) : (tJ === hJ.length && (iJ = wZ(iJ, new Float64Array(2 * iJ.length)), hJ = wZ(hJ, new Int32Array(2 * hJ.length)), SJ = wZ(SJ, new Uint8Array(2 * SJ.length)), RJ = wZ(RJ, new Float64Array(2 * RJ.length)), CJ = wZ(CJ, new Int32Array(2 * CJ.length))), tJ++)
        },
        jJ = JJ => {
          const ZJ = 6 * JJ._noaSlot,
            cJ = JJ.asJ[0],
            eJ = JJ.asJ[1];
          iJ[ZJ] = cJ.x, iJ[ZJ + 1] = cJ.y, iJ[ZJ + 2] = cJ.z, iJ[ZJ + 3] = eJ.x, iJ[ZJ + 4] = eJ.y, iJ[ZJ + 5] = eJ.z
        },
        IJ = (JJ, ZJ, cJ) => {
          if (!cJ) return xJ.see(JJ, -1), !1;
          const eJ = eZ(JJ);
          return eJ && xJ.seeThrough(RJ[ZJ]), xJ.see(JJ, ZJ), !eJ
        };
      let wJ = -1;
      return JJ.getActiveMeshCandidates = () => {
        const cJ = JJ.frustumPlanes,
          eJ = ZJ._selectionContent;
        eJ.reset(), (cJ => {
          const eJ = JJ.frustumPlanes;
          PJ = PJ + 1 | 0 || 1;
          const sJ = ZJ.blocks,
            nJ = xJ.Mh(JJ.activeCamera),
            WJ = nJ && !0;
          if (WJ) {
            const ZJ = JJ.TC().currentRenderPassId;
            ZJ !== wJ && (wJ = ZJ, CZ())
          }
          const FJ = RZ(),
            RJ = WJ && !1;
          sJ.length > 0 && function(JJ, ZJ) {
            for (let cJ = 0; cJ < 6; cJ++) {
              const eJ = JJ[cJ],
                sJ = eJ.normal;
              ZJ[4 * cJ] = sJ.x, ZJ[4 * cJ + 1] = sJ.y, ZJ[4 * cJ + 2] = sJ.z, ZJ[4 * cJ + 3] = eJ.d
            }
          }(eJ, pJ);
          const tJ = iJ,
            gJ = hJ,
            qJ = SJ;
          for (let JJ = 0; JJ < sJ.length; JJ++) {
            const ZJ = sJ[JJ];
            if (!JZ.d.IsInFrustum(ZJ.asJ, eJ)) continue;
            const iJ = ZJ.entries;
            {
              const JJ = ZJ._noaSlots,
                eJ = ZJ._noaStamps,
                sJ = ZJ._noaTerrain;
              for (let ZJ = 0; ZJ < iJ.length; ZJ++) {
                const hJ = JJ[ZJ];
                if (gJ[hJ] !== PJ && (gJ[hJ] = PJ, qJ[hJ] = LZ(tJ, 6 * hJ, pJ) ? 1 : 0), 0 === qJ[hJ]) continue;
                const SJ = iJ[ZJ];
                if (WJ && eJ[ZJ] === FJ) RJ && 1 === sJ[ZJ] && eZ(SJ) && 0, xJ.see(SJ, 1 === sJ[ZJ] ? hJ : -1);
                else if (WJ) {
                  eJ[ZJ] = FJ;
                  const JJ = !0 === SJ.metadata[WZ.i];
                  sJ[ZJ] = JJ ? 1 : 0;
                  const cJ = IJ(SJ, hJ, JJ);
                  !JJ || cJ && gZ(SJ) || (eJ[ZJ] = 0)
                } else nJ ? IJ(SJ, hJ, !0 === SJ.metadata[WZ.i]) : UJ.e.prototype.push.call(cJ, SJ)
              }
              continue
            }
          }
          nJ && xJ.finish(cJ, CJ)
        })(eJ), FJ.apply(eJ, JJ.activeCamera);
        const nJ = ZJ.HsJ;
        for (let JJ = 0; JJ < nJ.length; JJ++) {
          const ZJ = nJ[JJ];
          ZJ.isEnabled() && UJ.e.prototype.push.call(eJ, ZJ)
        }
        return sJ(eJ, cJ), eJ
      }, {
        vsJ: () => xJ.culled,
        jsJ: (JJ, ZJ) => {
          const sJ = Math.floor(ZJ[0] / nJ),
            PJ = Math.floor(ZJ[1] / nJ),
            xJ = Math.floor(ZJ[2] / nJ),
            FJ = `${sJ}|${PJ}|${xJ}`;
          let iJ = WJ.get(FJ);
          if (!iJ) {
            const JJ = [0, 0, 0];
            cJ.fZJ([sJ * nJ - 1, PJ * nJ - 1, xJ * nJ - 1], null, JJ), iJ = Object.assign(eJ(JJ, nJ + 2), {
              zsJ: FJ,
              QsJ: 0,
              _selectionId: 0,
              _inFrustum: !1,
              _noaSlot: qJ()
            }), jJ(iJ), RJ[iJ._noaSlot] = (0, TJ.i)(sJ, PJ, xJ), CJ[3 * iJ._noaSlot] = sJ, CJ[3 * iJ._noaSlot + 1] = PJ, CJ[3 * iJ._noaSlot + 2] = xJ, WJ.set(FJ, iJ)
          }
          iJ.QsJ++, JJ.metadata[oJ.B] = iJ
        },
        pY: JJ => {
          const ZJ = JJ.metadata[oJ.B];
          ZJ && (ZJ.QsJ--, ZJ.QsJ <= 0 && (WJ.delete(ZJ.zsJ), gJ.push(ZJ._noaSlot)), JJ.metadata[oJ.B] = null)
        },
        EsJ: (JJ, ZJ) => {
          const cJ = JJ,
            eJ = ZJ.metadata[oJ.B];
          (cJ._noaSlots ??= []).push(eJ._noaSlot), (cJ._noaStamps ??= []).push(0), (cJ._noaTerrain ??= []).push(0), cJ.entries.push(ZJ)
        },
        removeEntry: (JJ, ZJ) => {
          const cJ = JJ,
            eJ = cJ.entries,
            sJ = eJ.indexOf(ZJ);
          if (sJ < 0) return;
          const nJ = cJ._noaSlots,
            WJ = cJ._noaStamps,
            PJ = cJ._noaTerrain,
            xJ = eJ.length - 1;
          eJ[sJ] = eJ[xJ], nJ[sJ] = nJ[xJ], WJ[sJ] = WJ[xJ], PJ[sJ] = PJ[xJ], eJ.pop(), nJ.pop(), WJ.pop(), PJ.pop()
        },
        QJJ: JJ => {
          for (const ZJ of WJ.values()) {
            ZJ.qsJ.VsJ(JJ), ZJ.psJ.VsJ(JJ);
            for (const cJ of ZJ.asJ) cJ.VsJ(JJ);
            jJ(ZJ)
          }
        }
      }
    }

    function wZ(JJ, ZJ) {
      return ZJ.set(JJ), ZJ
    }

    function LZ(JJ, ZJ, cJ) {
      const eJ = JJ[ZJ],
        sJ = JJ[ZJ + 1],
        nJ = JJ[ZJ + 2],
        WJ = JJ[ZJ + 3],
        PJ = JJ[ZJ + 4],
        xJ = JJ[ZJ + 5];
      for (let FJ = 0; FJ < 24; FJ += 4) {
        const JJ = cJ[FJ],
          ZJ = cJ[FJ + 1],
          iJ = cJ[FJ + 2];
        if (!(JJ * (JJ >= 0 ? WJ : eJ) + ZJ * (ZJ >= 0 ? PJ : sJ) + iJ * (iJ >= 0 ? xJ : nJ) + cJ[FJ + 3] >= 0)) return !1
      }
      return !0
    }
    var AZ = cJ(39273);
    class bZ {
      constructor(JJ, ZJ) {
        var cJ = JJ.hg;
        cJ.aeJ(new XJ.c(cJ));
        var eJ = new mJ.b(xJ);
        cJ.ksJ = eJ, eJ.blocks = [];
        var sJ, nJ = {},
          PJ = [];
        this.textPlanes = PJ, this.vsJ = () => sJ.vsJ(), this.QJJ = JJ => {
          iJ(eJ, JJ), sJ.QJJ(JJ)
        }, this.jsJ = (ZJ, cJ, WJ) => {
          if (!ZJ.metadata) throw new Error("Mesh should have mesh.metadata property");
          if (!ZJ.metadata[oJ.x] && !ZJ.metadata[oJ.n]) {
            if (!cJ) {
              var xJ = eJ.HsJ;
              if (ZJ.metadata[oJ.F] && !ZJ.parent) {
                xJ = PJ;
                var iJ = ZJ.TY().MsJ;
                ZJ.metadata[oJ.I] = iJ.center.length() + iJ.radius, ZJ.oC = !0
              }
              return xJ.push(ZJ), ZJ.metadata[oJ.j] = xJ, void(ZJ.metadata[oJ.n] = !0)
            }
            var SJ = Math.floor(WJ[0] / FJ),
              RJ = Math.floor(WJ[1] / FJ),
              CJ = Math.floor(WJ[2] / FJ),
              tJ = SJ + "|" + RJ + "|" + CJ,
              gJ = nJ[tJ];
            if (!gJ) {
              var pJ = [SJ * FJ, RJ * FJ, CJ * FJ],
                qJ = [0, 0, 0];
              JJ.mS.fZJ(pJ, null, qJ), gJ = hJ(qJ, FJ), eJ.blocks.push(gJ), nJ[tJ] = gJ, gJ.zsJ = tJ
            }
            sJ.jsJ(ZJ, WJ), sJ.EsJ(gJ, ZJ), gJ.QsJ = (gJ.QsJ || 0) + 1, ZJ.metadata[oJ.x] = gJ, ZJ.metadata[oJ.p] = !0, ZJ.oC = !0
          }
        }, this.pY = JJ => {
          if (JJ.metadata) {
            JJ.metadata[oJ.n] && ((0, TJ.n)(JJ.metadata[oJ.j], JJ), JJ.metadata[oJ.n] = !1), JJ.metadata[oJ.j] === PJ && (JJ.oC = !1), JJ.metadata[oJ.j] = void 0, JJ.metadata[oJ.I] = void 0;
            var ZJ = JJ.metadata[oJ.x];
            ZJ && ZJ.entries && (JJ.metadata[oJ.p] && sJ.removeEntry(ZJ, JJ), ZJ.QsJ--, ZJ.QsJ <= 0 && (delete nJ[ZJ.zsJ], (0, TJ.n)(eJ.blocks, ZJ))), sJ.pY(JJ), JJ.metadata[oJ.x] = null, JJ.metadata[oJ.p] = !1
          }
        }, this.SJJ = function(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (JJ.metadata[oJ.x]) {
            if (JJ.metadata[oJ.p] === ZJ) return;
            var cJ = JJ.metadata[oJ.x];
            cJ && cJ.entries && (ZJ ? sJ.EsJ(cJ, JJ) : sJ.removeEntry(cJ, JJ)), JJ.metadata[oJ.p] = ZJ
          } else {
            if (JJ.metadata[oJ.n] === ZJ) return;
            var nJ = JJ.metadata[oJ.j] || eJ.HsJ;
            ZJ ? nJ.push(JJ) : (0, TJ.n)(nJ, JJ), JJ.metadata[oJ.n] = ZJ
          }
        };
        var xJ = () => {},
          FJ = ZJ * JJ.mS.Uh.dh,
          iJ = (JJ, ZJ) => {
            JJ.blocks.forEach((JJ => {
              JJ.qsJ.VsJ(ZJ), JJ.psJ.VsJ(ZJ), JJ.asJ.forEach((JJ => JJ.VsJ(ZJ))), JJ.blocks && iJ(JJ, ZJ)
            }))
          },
          hJ = (JJ, ZJ) => {
            var cJ = new WJ.Jt(JJ[0], JJ[1], JJ[2]),
              eJ = new WJ.Jt(JJ[0] + ZJ, JJ[1] + ZJ, JJ[2] + ZJ);
            return new fJ.d(cJ, eJ, void 0, void 0, void 0, xJ)
          };
        sJ = IZ(cJ, eJ, JJ.mS, hJ, ((JJ, ZJ) => {
          for (var cJ = 0; cJ < PJ.length; cJ++) {
            var eJ = PJ[cJ];
            eJ.isEnabled(!1) && ((0, AZ.e)(eJ, ZJ) && UJ.e.prototype.push.call(JJ, eJ))
          }
        }))
      }
    }

    function EZ(JJ) {
      const {
        holderPosition: ZJ,
        holderRotation: cJ,
        K3: eJ,
        fov: sJ,
        near: nJ,
        far: WJ
      } = JJ.model.I3, PJ = JJ.DsJ;
      PJ.position.VJJ(ZJ[0], ZJ[1], ZJ[2]), PJ.rotation.VJJ(cJ[0], cJ[1], cJ[2]);
      const xJ = JJ.camera;
      xJ.position.VJJ(eJ[0], eJ[1], eJ[2]), xJ.fov = sJ, xJ.minZ = nJ, xJ.maxZ = WJ
    }

    function HZ(JJ) {
      const ZJ = JJ.TC(),
        cJ = ZJ,
        eJ = cJ._gl;
      if (!eJ || cJ.Vt < 2 || ZJ.YeJ || eJ.getParameter(eJ.DEPTH_BITS) < 24) return !1;
      const sJ = JJ._renderingManager,
        nJ = sJ.getRenderingGroup(-1),
        WJ = sJ.getRenderingGroup(0),
        PJ = NJ.c.prototype.render;
      return nJ.render = function(JJ, ZJ, cJ, eJ, sJ, nJ, xJ, FJ, iJ) {
        (JJ || WJ._empty) && PJ.call(this, JJ, ZJ, cJ, eJ, sJ, nJ, xJ, FJ, iJ)
      }, WJ.render = function(JJ, cJ, sJ, WJ) {
        let xJ = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          FJ = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          hJ = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          SJ = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          RJ = arguments.length > 8 ? arguments[8] : void 0;
        JJ ? PJ.call(this, JJ, cJ, sJ, WJ, xJ, FJ, hJ, SJ, RJ) : (ZJ.setAlphaMode(iJ.e.ALPHA_DISABLE), PJ.call(this, null, !1, !1, WJ, xJ, FJ, hJ, !1), nJ._empty || (eJ.depthRange(1, 1), PJ.call(nJ, null, cJ, sJ, WJ, xJ, FJ, hJ, SJ, RJ), eJ.depthRange(0, 1)), PJ.call(this, null, cJ, sJ, WJ, !1, !1, !1, SJ, RJ))
      }, !0
    }

    function aZ(JJ, ZJ) {
      return [ZJ, rJ.f].map(((ZJ, cJ) => {
        const eJ = new sJ.b("light", WJ.Jt.FromArray(ZJ), JJ);
        return eJ.diffuse = nJ.Color3.FromArray([1, 1, 1]), eJ.specular = nJ.Color3.FromArray([1, 1, 1]), eJ.intensity = rJ.b[cJ], eJ
      }))
    }
    class vZ extends xJ.d {
      constructor() {
        super(...arguments), this.heldTexture = null
      }
      get texture() {
        return this.heldTexture
      }
      set texture(JJ) {
        var ZJ;
        this.heldTexture = JJ, this.particleTexture = null !== (ZJ = null === JJ || void 0 === JJ ? void 0 : JJ.mirror) && void 0 !== ZJ ? ZJ : null
      }
      isEmitting() {
        return this.isStarted() && !this._stopped
      }
      dispose() {
        let JJ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        JJ && (this.particleTexture = null, (0, FJ.C)(this.heldTexture), this.heldTexture = null), super.dispose(JJ, ZJ, cJ)
      }
    }

    function zZ(JJ, ZJ, cJ, eJ) {
      return ZJ && !ZJ.failed ? ZJ.kY(cJ, eJ) : new vZ(cJ, eJ, JJ)
    }
    const QZ = new WeakMap;

    function VZ(JJ, ZJ, cJ) {
      var eJ;
      let sJ = null !== (eJ = QZ.get(JJ)) && void 0 !== eJ ? eJ : null;
      return !sJ && JJ.TC().Vt >= 2 && (sJ = new kJ(JJ, (ZJ => {
        console.error(`Particle programs failed in scene ${JJ.uid}: ${ZJ}`)
      })), QZ.set(JJ, sJ)), zZ(JJ, sJ, ZJ, cJ)
    }
    const GZ = eJ.b.Zero();
    const kZ = {
      eeJ: function(JJ, ZJ) {
        return new MJ(JJ, ZJ.ocJ, {
          preserveDrawingBuffer: ZJ.preserveDrawingBuffer,
          powerPreference: "high-performance",
          alpha: !1,
          stencil: !1
        })
      },
      msJ: function(JJ, ZJ) {
        ! function(JJ, ZJ, cJ) {
          const eJ = new DJ.c(JJ.engine);
          JJ.hg = eJ, eJ.detachControl(), eJ.autoClear = !1, yJ.e.MIN_RENDERINGGROUPS = -1;
          for (let nJ = yJ.e.MIN_RENDERINGGROUPS; nJ <= 1; nJ++) eJ.setRenderingOrder(nJ, NJ.c.PainterSortCompare, NJ.c.PainterSortCompare, NJ.c.PainterSortCompare);
          eJ.setRenderingAutoClearDepthStencil(0, !1), lJ.c.Enabled = !1, JJ.lsJ = new bZ(JJ, Math.round(ZJ.NsJ)), JJ.DsJ = new KJ.c("camHolder", eJ), JJ.camera = new OJ.d("camera", new WJ.Jt(0, 0, 0), eJ), JJ.camera.parent = JJ.DsJ, EZ(JJ), (0, rJ.i)(JJ, ((JJ, ZJ, cJ) => (0, BJ.j)(ZJ, cJ, JJ.hg))), eJ.clearColor = nJ.b.FromArray(ZJ.clearColor), eJ.ambientColor = nJ.Color3.FromArray(ZJ.ambientColor);
          const sJ = cJ(eJ, ZJ.rsJ);
          eJ.onNewLightAddedObservable.add((JJ => {
            sJ.some((ZJ => ZJ === JJ)) || console.error(`Light "${JJ.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
          })), eJ.skipPointerMovePicking = !0
        }(JJ, ZJ, aZ), HZ(JJ.hg)
      },
      ysJ: EZ,
      setBabylonFog: function(JJ, ZJ, cJ, eJ) {
        const sJ = JJ.hg;
        sJ.fogMode = 3, sJ.fogStart = ZJ, sJ.fogEnd = cJ, sJ.fogColor.set(eJ[0], eJ[1], eJ[2])
      },
      XsJ: function(JJ, ZJ, cJ) {
        return JJ.engine.Vt >= 2 && !JJ.UsJ && (JJ.UsJ = new kJ(JJ.hg, JJ.TsJ)), zZ(JJ.hg, JJ.UsJ, ZJ, cJ)
      },
      JnJ: function(JJ, ZJ) {
        JJ.hg.ZH.forEach((cJ => {
          if (cJ instanceof VJ) return void cJ.QJJ(ZJ, JJ.mS.hR);
          const eJ = cJ;
          if (eJ.emitter.getConnectedParticleSystems)
            for (const JJ of eJ._particles) JJ.position.set(JJ.position.x - ZJ[0], JJ.position.y - ZJ[1], JJ.position.z - ZJ[2]);
          else {
            if (!eJ.worldOffset) throw new Error("Particle system has no world offset");
            eJ.worldOffset.x = -JJ.mS.hR[0], eJ.worldOffset.y = -JJ.mS.hR[1], eJ.worldOffset.z = -JJ.mS.hR[2]
          }
        }))
      },
      linesFromArrays: function(JJ, ZJ, cJ) {
        const eJ = new PJ.c(ZJ, JJ.hg, null, void 0, void 0, !1);
        return (0, BJ.g)(ZJ, cJ, JJ.hg, eJ), eJ
      },
      Sg: tZ,
      osJ: function(JJ, ZJ) {
        return GZ.origin.yV(ZJ.origin), GZ.direction.yV(ZJ.direction), GZ.length = ZJ.length, GZ.epsilon = ZJ.epsilon, GZ.osJ(JJ, !1, void 0, !1, void 0, !0).pickedPoint
      }
    }
  },
  43095: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => NJ,
      g: () => jJ,
      i: () => XJ
    });
    var eJ = cJ(42221),
      sJ = cJ(43100),
      nJ = cJ(43158),
      WJ = cJ(43109),
      PJ = cJ(39324),
      xJ = cJ(39333),
      FJ = cJ(39335),
      iJ = cJ(39343),
      hJ = cJ(38795),
      SJ = cJ(38755),
      RJ = cJ(38763),
      CJ = cJ(43116),
      tJ = cJ(38732),
      gJ = cJ(38741),
      pJ = cJ(38721);

    function qJ(JJ, ZJ) {
      return Object.assign((function(JJ, cJ, eJ, sJ) {
        return ZJ(this.featureState, JJ, cJ, eJ, sJ)
      }), {
        bh: JJ
      })
    }

    function jJ(JJ) {
      const ZJ = class extends CJ.d {
          constructor(ZJ, cJ) {
            const eJ = (0, gJ._)(ZJ),
              sJ = eJ && (0, gJ.u)(eJ, JJ.name);
            for (var nJ = arguments.length, WJ = new Array(nJ > 2 ? nJ - 2 : 0), PJ = 2; PJ < nJ; PJ++) WJ[PJ - 2] = arguments[PJ];
            super(ZJ, JJ.name, JJ.priority, sJ ? sJ.defines : JJ.defines(...WJ), !1), this.featureState = void 0, this.featureState = cJ, this._pluginManager._addPlugin(this), this._enable(!0), (0, gJ.x)(this._material, JJ, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return JJ.className
          }
          isCompatible(JJ) {
            return JJ === pJ.d.GLSL || JJ === pJ.d.WGSL
          }
        },
        cJ = (0, tJ.i)(JJ);
      for (const [eJ, sJ] of Object.entries(tJ.d)) {
        const nJ = JJ[eJ];
        if (nJ) {
          const JJ = cJ[eJ];
          Object.defineProperty(ZJ.prototype, sJ, {
            value: qJ(nJ, JJ),
            writable: !0,
            configurable: !0
          })
        }
      }
      return ZJ
    }
    class IJ extends(jJ(PJ.b)) {}
    var wJ = cJ(41786),
      LJ = cJ(43125),
      AJ = cJ(43133);

    function bJ(JJ, ZJ, cJ) {
      return (0, AJ.e)(cJ, ZJ.urls, (() => async function(JJ, ZJ, cJ) {
        const {
          width: eJ
        } = JJ[0].getSize(), sJ = JJ.map(((JJ, cJ) => {
          var sJ;
          const nJ = Math.round(JJ.getSize().height / eJ),
            WJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ[cJ];
          return {
            pixels: WJ && WJ.byteLength === eJ * eJ * nJ * 4 ? WJ : null !== (sJ = EJ.get(JJ.getInternalTexture())) && void 0 !== sJ ? sJ : JJ._readPixelsSync(),
            layers: nJ
          }
        })), nJ = Math.min(cJ.TC().getCaps().texture2DArrayMaxLayerCount, 256), PJ = (0, AJ.c)(sJ, eJ, nJ).map((JJ => {
          let {
            pixels: ZJ,
            layers: sJ
          } = JJ;
          return {
            atlas: new LJ.d(ZJ, eJ, eJ, sJ, wJ.d.TEXTUREFORMAT_RGBA, cJ, !0, !1, WJ.d.NEAREST_NEAREST_MIPLINEAR),
            layers: sJ
          }
        }));
        return JJ.forEach(((JJ, ZJ) => {
          const eJ = JJ.getInternalTexture();
          EJ.has(eJ) || (! function(JJ, ZJ) {
            const cJ = ZJ.createRawTexture(new Uint8Array(4), 1, 1, wJ.d.TEXTUREFORMAT_RGBA, !1, !1, WJ.d.NEAREST_SAMPLINGMODE);
            JJ._hardwareTexture.release(), ZJ.unbindAllTextures(), cJ._swapAndDie(JJ, !1)
          }(eJ, cJ.TC()), EJ.set(eJ, sJ[ZJ].pixels))
        })), PJ
      }(JJ, ZJ.pixels, cJ)))
    }
    const EJ = new WeakMap;
    var HJ = cJ(39345);
    class aJ extends(jJ(xJ.g)) {
      constructor(JJ, ZJ) {
        super(JJ, ZJ), this.loaded = new Set, this.mirrors = void 0, this.mirrors = ZJ.textures.map((JJ => JJ.mirror)), ZJ.useWebGL2 && !ZJ.imagesPerAtlas.length && ZJ.textureAtlases.splice(0, ZJ.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((JJ, ZJ) => {
          JJ.onLoadObservable.add((JJ => {
            this.setTextureArrayData(JJ, ZJ).catch((JJ => {
              console.error(`Failed to build the texture arrays, at atlas ${ZJ}`, JJ)
            }))
          }))
        })), (0, HJ.k)(ZJ, JJ.shaderLanguage)
      }
      async setTextureArrayData(JJ, ZJ) {
        const cJ = this.featureState,
          {
            width: eJ,
            height: sJ
          } = JJ.getSize(),
          nJ = this._material.shaderLanguage;
        if (!cJ.useWebGL2) return void(0, HJ.f)(this._material, cJ, ZJ, eJ, Math.round(sJ / eJ), nJ);
        if (this.loaded.add(ZJ), this.loaded.size < this.mirrors.length) return;
        const WJ = await bJ(this.mirrors, cJ.sources, this._material.rM());
        (0, HJ.b)(this._material, cJ, WJ, eJ, nJ)
      }
    }
    var vJ = cJ(43141),
      zJ = cJ(42261),
      QJ = cJ(38576),
      VJ = cJ(43146),
      GJ = cJ(42377),
      kJ = cJ(42248),
      dJ = cJ(43073),
      MJ = cJ(39004),
      YJ = cJ(43152);
    class uJ extends vJ.b {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const OJ = {
      Mesh: VJ.e,
      TransformNode: dJ.c,
      qh: vJ.b,
      VertexBuffer: vJ.c,
      BoundingInfo: zJ.b,
      Jt: QJ.Jt,
      ArenaBuffer: uJ,
      SubMesh: kJ.d,
      VertexData: GJ.b,
      MirroredGeometry: YJ.c,
      meshFromArrays: YJ.g,
      plainMeshFromArrays: YJ.j
    };
    (0, MJ.f)(OJ);
    var KJ = cJ(38840);
    class lJ extends(jJ(iJ.k)) {
      constructor(JJ, ZJ) {
        if (super(JJ, ZJ), JJ instanceof eJ.StandardMaterial && ZJ.dirLightCount > 0) {
          const ZJ = JJ,
            cJ = ZJ._blockDirtyMechanism;
          ZJ._blockDirtyMechanism = !0, JJ.disableLighting = !0, ZJ._blockDirtyMechanism = cJ;
          const eJ = (0, gJ._)(JJ);
          eJ && (eJ.disableLighting = !0, (0, gJ.Y)(eJ))
        }(0, KJ.g)(JJ)
      }
      dispose(JJ) {
        (0, KJ.h)(this._material), super.dispose(JJ)
      }
    }

    function NJ(JJ, ZJ) {
      if (!(ZJ instanceof eJ.StandardMaterial) || ZJ.specularTexture) return;
      const {
        r: cJ,
        g: sJ,
        b: nJ
      } = ZJ.specularColor;
      0 === cJ && 0 === sJ && 0 === nJ && (JJ.SPECULARTERM = !1)
    }(0, iJ.g)({
      disableUnusedSpecularTerm: NJ
    });
    var yJ = cJ(38766),
      DJ = cJ(39011);
    const BJ = new RegExp(`^#define ${FJ.b}\\s*$`, "m");
    class rJ extends(jJ(FJ.h)) {
      constructor(JJ, ZJ) {
        super(JJ, ZJ), this.KC = !1, ZJ.ditherOnlyWhileFading && (DJ.h.add(JJ), this.prewarmDitherTwins(JJ))
      }
      prewarmDitherTwins(JJ) {
        const ZJ = new WeakSet;
        JJ.onEffectCreatedObservable.add((cJ => {
          let {
            effect: eJ,
            subMesh: sJ
          } = cJ;
          if (this.featureState.prewarmingDither || ZJ.has(eJ)) return;
          ZJ.add(eJ);
          const nJ = null === sJ || void 0 === sJ ? void 0 : sJ.getMesh();
          nJ && !BJ.test(eJ.defines) && JJ.rM().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(nJ) || ZJ.delete(eJ)
          }))
        }))
      }
      prewarmDither(JJ) {
        if (this.KC || JJ.uH()) return !1;
        const ZJ = new kJ.d(0, 0, 0, 0, 0, JJ, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(JJ, ZJ)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== ZJ.effect
      }
      dispose(JJ) {
        this.KC = !0, super.dispose(JJ)
      }
    }
    class mJ extends(jJ(hJ.b)) {}
    const fJ = new Map;

    function XJ(JJ, ZJ) {
      fJ.set(JJ, ZJ)
    }
    XJ(PJ.b, IJ), XJ(xJ.g, aJ), XJ(FJ.h, rJ), XJ(iJ.k, lJ), XJ(hJ.b, mJ), (0, SJ.e)({
      create: (JJ, ZJ) => {
        const cJ = new eJ.StandardMaterial(JJ.name, ZJ);
        return (0, yJ.n)(JJ, cJ), cJ.detailMap._pluginDefineNames
      },
      write: (JJ, ZJ, cJ) => {
        (0, yJ.P)(JJ.mirror, ZJ, cJ)
      },
      addFeature: (JJ, ZJ, cJ) => {
        const eJ = fJ.get(ZJ.feature);
        if (!eJ) throw new Error(`${ZJ.feature.name} has no plugin class (registerPluginClass)`);
        new eJ(JJ.mirror, ZJ.state, ...cJ)
      },
      texture: (JJ, ZJ, cJ) => {
        let {
          url: eJ,
          noMipmap: sJ,
          invertY: nJ,
          samplingMode: PJ,
          data: xJ,
          sets: FJ
        } = cJ;
        if (!xJ) {
          const cJ = new WJ.d(eJ, ZJ, sJ, nJ, PJ);
          return Object.assign(cJ, FJ), void(0, RJ.H)(JJ, cJ)
        }
        const iJ = {},
          hJ = new Promise(((JJ, ZJ) => {
            iJ.onLoad = JJ, iJ.onError = (JJ, cJ) => {
              ZJ(new Error(`${xJ.context}: ${(null===cJ||void 0===cJ?void 0:cJ.message)||JJ||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: SJ,
            bytes: CJ,
            label: tJ
          } = xJ,
          gJ = {
            noMipmap: sJ,
            invertY: !1,
            samplingMode: PJ,
            ...iJ,
            mimeType: SJ,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          pJ = new WJ.d(null, ZJ, gJ);
        yJ.r.set(pJ, hJ), Object.assign(pJ, FJ), pJ.updateURL(eJ, CJ);
        const qJ = pJ.getInternalTexture();
        qJ && (qJ.label = tJ), JJ.uvSet = pJ.coordinatesIndex, JJ.matrix.set((0, yJ.L)(pJ)), (0, RJ.H)(JJ, pJ)
      },
      cube: (JJ, ZJ, cJ) => {
        let {
          rootUrl: eJ,
          files: nJ,
          noMipmap: PJ,
          luminance: xJ
        } = cJ;
        const {
          samplingMode: FJ
        } = JJ.sampler, iJ = FJ === (0, RJ.z)(PJ) ? null : () => {
          (0, yJ.J)(hJ, FJ)
        }, hJ = new sJ.b(eJ, ZJ, null, PJ, nJ, iJ, null, (0, RJ.x)(xJ));
        hJ.coordinatesMode = WJ.d.SKYBOX_MODE, (0, RJ.H)(JJ, hJ)
      },
      canvas: (JJ, ZJ, cJ) => {
        let {
          width: eJ,
          height: sJ,
          mipmaps: PJ,
          samplingMode: xJ,
          hasAlpha: FJ = !1,
          wrap: iJ = WJ.d.CLAMP_ADDRESSMODE
        } = cJ;
        const hJ = new nJ.d(ZJ, {
          width: eJ,
          height: sJ
        }, JJ, PJ, xJ);
        hJ.hasAlpha = FJ, hJ.wrapU = iJ, hJ.wrapV = iJ;
        const SJ = (0, yJ.x)(hJ);
        return (0, yJ.A)(SJ, hJ), SJ
      }
    })
  },
  43152: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => iJ,
      g: () => hJ,
      j: () => SJ
    });
    var eJ = cJ(43141),
      sJ = cJ(42014),
      nJ = cJ(42261),
      WJ = cJ(42381),
      PJ = cJ(43146),
      xJ = cJ(42377),
      FJ = cJ(38889);
    class iJ extends WJ.e {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (JJ, ZJ) => {
          this.releaseUnlessInstanced(ZJ)
        }, this.onLinked = null
      }
      link(JJ) {
        var ZJ;
        (0, FJ.l)(JJ), this.model = JJ, null === (ZJ = this.onLinked) || void 0 === ZJ || ZJ.call(this, JJ)
      }
      relink() {
        this.release();
        const JJ = [];
        for (const sJ of Object.values(this._vertexBuffers))
          if (!sJ.getIsInstanced()) {
            const {
              byteOffset: ZJ,
              byteStride: cJ,
              type: eJ,
              normalized: nJ
            } = sJ;
            JJ.push({
              kind: sJ.getKind(),
              data: sJ.getData(),
              offset: ZJ,
              stride: cJ,
              components: sJ.getSize(),
              glType: eJ,
              isNormalized: nJ
            })
          } const ZJ = this._indices.length ? this._indices : null,
          {
            minimum: cJ,
            maximum: eJ
          } = this.extend;
        this.link(new FJ.h(JJ, ZJ, this.getTotalVertices(), new Float64Array(cJ.gsJ()), new Float64Array(eJ.gsJ())))
      }
      copy(JJ) {
        if (!this.model) return super.copy(JJ);
        const ZJ = new iJ(JJ, this.rM()),
          cJ = this.cnJ(void 0, !0);
        cJ && ZJ.setIndices(cJ);
        let WJ = !1;
        for (const nJ in this._vertexBuffers) {
          const JJ = this._vertexBuffers[nJ],
            cJ = JJ.getData();
          if (!cJ) continue;
          const PJ = JJ.getSize(),
            {
              type: xJ,
              byteOffset: FJ,
              byteStride: iJ,
              normalized: hJ
            } = JJ;
          WJ ||= JJ.isUpdatable();
          const SJ = JJ.getIsInstanced() ? (cJ instanceof Array ? 4 * cJ.length : cJ.byteLength) / iJ : this.getTotalVertices(),
            RJ = (0, sJ.n)(cJ, PJ, xJ, FJ, iJ, SJ, !0),
            CJ = {
              updatable: JJ.isUpdatable(),
              stride: PJ,
              type: xJ,
              normalized: hJ,
              takeBufferOwnership: !0,
              instanced: JJ.getIsInstanced()
            };
          ZJ.setVerticesBuffer(new eJ.c(this.TC(), RJ, nJ, CJ), SJ)
        }
        return ZJ._updatable = WJ, ZJ._boundingInfo = new nJ.b(this.extend.minimum, this.extend.maximum), ZJ.relink(), ZJ
      }
      static mergeMeshes(JJ, ZJ, cJ, eJ, sJ, nJ) {
        const xJ = JJ[0].rM(),
          FJ = new PJ.e(JJ[0].name + "_merged", xJ),
          hJ = new iJ(WJ.e.RandomId(), xJ, void 0, !1, FJ);
        try {
          if (!PJ.e.MergeMeshes(JJ, ZJ, cJ, FJ, sJ, nJ)) return FJ.dispose(), null
        } catch (SJ) {
          throw FJ.dispose(), SJ
        }
        return hJ.relink(), FJ
      }
      removeVerticesData(JJ) {
        this.releaseUnlessInstanced(JJ), super.removeVerticesData(JJ)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(JJ) {
        var ZJ;
        JJ && null !== (ZJ = this.getVertexBuffer(JJ)) && void 0 !== ZJ && ZJ.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, FJ.t)(this.model), this.model = null)
      }
    }

    function hJ(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new PJ.e(JJ, cJ);
      const sJ = (0, FJ.k)(ZJ),
        {
          positions: nJ,
          normals: hJ,
          uvs: SJ,
          indices: RJ,
          named: CJ = {}
        } = ZJ,
        tJ = new xJ.b;
      tJ.positions = nJ, tJ.normals = null !== hJ && void 0 !== hJ ? hJ : null, tJ.uvs = null !== SJ && void 0 !== SJ ? SJ : null, tJ.indices = RJ;
      const gJ = new iJ(WJ.e.RandomId(), cJ, tJ, !1, eJ);
      for (const {
          kind: WJ,
          components: PJ
        }
        of sJ.vertexAttributes) WJ in CJ && eJ.setVerticesData(WJ, CJ[WJ], !1, PJ);
      return gJ.link(sJ), eJ
    }

    function SJ(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const sJ = new PJ.e(JJ, cJ),
        {
          positions: nJ,
          normals: WJ,
          uvs: FJ,
          indices: iJ
        } = ZJ;
      return Object.assign(new xJ.b, {
        positions: nJ,
        normals: WJ,
        uvs: FJ,
        indices: iJ
      }).applyToMesh(sJ, eJ), sJ
    }
  },
  40280: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => eJ,
      g: () => WJ,
      k: () => nJ,
      m: () => sJ,
      n: () => PJ,
      o: () => FJ,
      s: () => iJ,
      v: () => xJ
    });
    const eJ = 16,
      sJ = 256,
      nJ = {
        position: 0,
        time: 3,
        direction: 4,
        lifeTime: 7,
        size: 8,
        seed: 9,
        colour: 12
      },
      WJ = 16,
      PJ = 256,
      xJ = {
        gravity: 0,
        colorCount: 3,
        colorDead: 4,
        velocityCount: 8,
        remapCount: 9,
        ramp: 10,
        colorPositions: 12,
        color1: 12 + eJ,
        color2: 12 + 5 * eJ,
        Kg: 12 + 9 * eJ,
        remap: 12 + 13 * eJ
      },
      FJ = 12 + 17 * eJ,
      iJ = [xJ.colorCount, xJ.velocityCount, xJ.remapCount, xJ.ramp]
  },
  40277: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => gJ,
      e: () => jJ
    });
    var eJ = cJ(38615),
      sJ = cJ(38576),
      nJ = cJ(38763),
      WJ = cJ(40280);
    class PJ {
      constructor(JJ) {
        this.tS = JJ, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
        const ZJ = Math.max(1, JJ);
        this.records = new Float32Array(ZJ * WJ.g), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(ZJ).fill(-1 / 0)
      }
      restart() {
        this.cursor = 0, this.highWater = 0
      }
      clear() {
        this.deaths.fill(-1 / 0), this.restart(), this.uploadFrom = -1, this.wrapTo = 0
      }
      freeSlot(JJ) {
        const ZJ = this.tS;
        for (let cJ = 0; cJ < ZJ; cJ++) {
          const cJ = this.cursor;
          if (this.cursor = cJ + 1 === ZJ ? 0 : cJ + 1, this.deaths[cJ] <= JJ) return cJ
        }
        return -1
      }
      written(JJ, ZJ) {
        this.deaths[JJ] = ZJ, JJ >= this.highWater && (this.highWater = JJ + 1), this.uploadFrom < 0 ? (this.uploadFrom = JJ, this.uploadTo = JJ + 1) : JJ >= this.uploadFrom && 0 === this.wrapTo ? this.uploadTo = Math.max(this.uploadTo, JJ + 1) : this.wrapTo = Math.max(this.wrapTo, JJ + 1)
      }
      shiftTimes(JJ) {
        const ZJ = this.records,
          cJ = this.highWater * WJ.g;
        for (let eJ = WJ.k.time; eJ < cJ; eJ += WJ.g) ZJ[eJ] -= JJ;
        this.highWater > 0 && (this.uploadFrom = 0, this.uploadTo = this.highWater, this.wrapTo = 0)
      }
      takeUploads(JJ) {
        this.uploadFrom >= 0 && (JJ(this.uploadFrom, this.uploadTo), this.wrapTo > 0 && JJ(0, this.wrapTo)), this.uploadFrom = -1, this.wrapTo = 0
      }
      liveCount(JJ) {
        let ZJ = 0;
        for (let cJ = 0; cJ < this.highWater; cJ++) this.deaths[cJ] > JJ && ZJ++;
        return ZJ
      }
      drawCount() {
        return this.highWater
      }
      drawStart() {
        return this.cursor < this.highWater ? this.cursor : 0
      }
    }
    var xJ = cJ(38699),
      FJ = cJ(40286),
      iJ = cJ(40294),
      hJ = cJ(40302);
    class SJ {
      constructor() {
        this.particleEmitterType = new iJ.b, this.texture = null, this.blendMode = hJ.f, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = .01, this.gravity = sJ.Jt.Zero(), this.worldOffset = new sJ.Jt(0, 0, 0), this.color1 = new xJ.b(1, 1, 1, 1), this.color2 = new xJ.b(1, 1, 1, 1), this.colorDead = new xJ.b(0, 0, 0, 1), this.useRampGradients = !1, this.disposeOnStop = !1, this.colorGradients = null, this.velocityGradients = null, this.colorRemapGradients = null, this.rampGradients = null
      }
      get direction1() {
        var JJ;
        return null !== (JJ = RJ(this).direction1) && void 0 !== JJ ? JJ : sJ.Jt.Zero()
      }
      set direction1(JJ) {
        const ZJ = RJ(this);
        ZJ.direction1 && (ZJ.direction1 = JJ)
      }
      get direction2() {
        var JJ;
        return null !== (JJ = RJ(this).direction2) && void 0 !== JJ ? JJ : sJ.Jt.Zero()
      }
      set direction2(JJ) {
        const ZJ = RJ(this);
        ZJ.direction2 && (ZJ.direction2 = JJ)
      }
      get minEmitBox() {
        var JJ;
        return null !== (JJ = RJ(this).minEmitBox) && void 0 !== JJ ? JJ : sJ.Jt.Zero()
      }
      set minEmitBox(JJ) {
        const ZJ = RJ(this);
        ZJ.minEmitBox && (ZJ.minEmitBox = JJ)
      }
      get maxEmitBox() {
        var JJ;
        return null !== (JJ = RJ(this).maxEmitBox) && void 0 !== JJ ? JJ : sJ.Jt.Zero()
      }
      set maxEmitBox(JJ) {
        const ZJ = RJ(this);
        ZJ.maxEmitBox && (ZJ.maxEmitBox = JJ)
      }
      createBoxEmitter(JJ, ZJ, cJ, eJ) {
        const sJ = new iJ.b;
        return this.particleEmitterType = sJ, sJ.direction1 = JJ, sJ.direction2 = ZJ, sJ.minEmitBox = cJ, sJ.maxEmitBox = eJ, sJ
      }
      addColorGradient(JJ, ZJ, cJ) {
        return this.colorGradients ??= [], this.colorGradients.push(new FJ.e(JJ, ZJ, cJ)), this.colorGradients.sort(CJ), this
      }
      removeColorGradient(JJ) {
        return tJ(this.colorGradients, JJ), this
      }
      getColorGradients() {
        return this.colorGradients
      }
      addVelocityGradient(JJ, ZJ, cJ) {
        return this.velocityGradients ??= [], this.velocityGradients.push(new FJ.m(JJ, ZJ, cJ)), this.velocityGradients.sort(CJ), this
      }
      getVelocityGradients() {
        return this.velocityGradients
      }
      addColorRemapGradient(JJ, ZJ, cJ) {
        return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new FJ.m(JJ, ZJ, cJ)), this.colorRemapGradients.sort(CJ), this
      }
      getColorRemapGradients() {
        return this.colorRemapGradients
      }
      addRampGradient(JJ, ZJ) {
        return this.rampGradients ??= [], this.rampGradients.push(new FJ.i(JJ, ZJ)), this.rampGradients.sort(CJ), this
      }
      removeRampGradient(JJ) {
        return tJ(this.rampGradients, JJ), this
      }
      getRampGradients() {
        return this.rampGradients
      }
    }

    function RJ(JJ) {
      return JJ.particleEmitterType
    }

    function CJ(JJ, ZJ) {
      return JJ.gradient < ZJ.gradient ? -1 : JJ.gradient > ZJ.gradient ? 1 : 0
    }

    function tJ(JJ, ZJ) {
      const cJ = JJ ? JJ.findIndex((JJ => JJ.gradient === ZJ)) : -1;
      cJ >= 0 && JJ.splice(cJ, 1)
    }
    class gJ extends SJ {
      constructor(JJ, ZJ, cJ) {
        super(), this.name = JJ, this.host = cJ, this.onDispose = pJ, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = sJ.Jt.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 / 0, this.newPartsExcess = 0, this.started = !1, this.stopped = !1, this.alive = !1, this.KC = !1, this.emitterMatrix = new sJ.Matrix, this.inverseEmitterMatrix = new sJ.Matrix, this.spawned = {
          position: new sJ.Jt,
          direction: new sJ.Jt
        }, this.ring = new PJ(ZJ)
      }
      get emitter() {
        return this.emitterValue
      }
      set emitter(JJ) {
        var ZJ;
        null === (ZJ = this.emitterDisposed) || void 0 === ZJ || ZJ.remove(), this.emitterDisposed = null, this.emitterValue = JJ, JJ && IJ(JJ) && (this.emitterDisposed = JJ.XM.add((() => {
          this.emitterDisposed = null, this.dispose()
        })))
      }
      start() {
        this.started = !0, this.stopped = !1
      }
      stop() {
        this.stopped = !0, this.endIfSpent()
      }
      isStarted() {
        return this.started
      }
      isStopping() {
        return this.stopped && this.alive
      }
      isEmitting() {
        return this.started && !this.stopped
      }
      isReady() {
        return !this.KC && null !== this.emitterValue && this.host.canDraw(this)
      }
      dispose() {
        var JJ;
        let ZJ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this.KC || (this.KC = !0, null === (JJ = this.emitterDisposed) || void 0 === JJ || JJ.remove(), this.emitterDisposed = null, ZJ && ((0, nJ.C)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
      }
      reset() {
        this.liveUntil = -1 / 0, this.alive = !1, this.ring.clear()
      }
      getActiveCount() {
        return this.ring.liveCount(this.time)
      }
      animateIfActive(JJ) {
        const ZJ = this.emitter;
        return !!ZJ && !(IJ(ZJ) && !ZJ.isEnabled()) && this.animate(JJ)
      }
      animate(JJ) {
        if (!this.started) return !1;
        if (!this.isReady()) return this.endIfSpent(), !1;
        const ZJ = this.updateSpeed * JJ;
        let cJ;
        return this.manualEmitCount > -1 ? (cJ = this.manualEmitCount, this.newPartsExcess = 0, this.manualEmitCount = 0) : (cJ = this.emitRate * ZJ | 0, this.newPartsExcess += this.emitRate * ZJ - cJ), this.newPartsExcess > 1 && (cJ += this.newPartsExcess | 0, this.newPartsExcess -= this.newPartsExcess | 0), this.stopped && (cJ = 0), this.alive = this.liveUntil > this.time, this.time += ZJ, this.time - this.epoch > 4096 && (this.ring.shiftTimes(this.time - this.epoch), this.epoch = this.time), cJ > 0 && this.spawn(cJ), !(this.stopped && !this.alive && this.end()) && (0 === this.manualEmitCount && this.disposeOnStop && (this.stopped = !0), !0)
      }
      endIfSpent() {
        this.started && this.stopped && !this.KC && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
      }
      end() {
        var JJ;
        return this.started = !1, null === (JJ = this.onAnimationEnd) || void 0 === JJ || JJ.call(this), !!this.KC || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
      }
      hasLiveParticles() {
        return this.liveUntil > this.time
      }
      drawOffset(JJ, ZJ) {
        JJ[ZJ] = this.anchor[0] + this.shift[0] + this.worldOffset.x, JJ[ZJ + 1] = this.anchor[1] + this.shift[1] + this.worldOffset.y, JJ[ZJ + 2] = this.anchor[2] + this.shift[2] + this.worldOffset.z
      }
      drawTime() {
        return this.time - this.epoch
      }
      QJJ(JJ, ZJ) {
        this.emitterValue && IJ(this.emitterValue) ? (this.shift[0] -= JJ[0], this.shift[1] -= JJ[1], this.shift[2] -= JJ[2]) : this.worldOffset.set(-ZJ[0], -ZJ[1], -ZJ[2])
      }
      spawn(JJ) {
        var ZJ, cJ;
        const nJ = this.emitterValue,
          PJ = IJ(nJ) ? nJ.getWorldMatrix() : sJ.Matrix.TranslationToRef(nJ.x, nJ.y, nJ.z, this.emitterMatrix);
        PJ.invertToRef(this.inverseEmitterMatrix);
        const {
          position: xJ,
          direction: FJ
        } = this.spawned, iJ = this.spawned, hJ = this.ring, SJ = this.liveUntil <= this.time;
        SJ && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, hJ.restart());
        const {
          records: RJ,
          recordBits: CJ
        } = hJ, tJ = WJ.k, gJ = null === (ZJ = this.getColorGradients()) || void 0 === ZJ ? void 0 : ZJ[0], pJ = gJ ? gJ.color1 : this.color1, qJ = gJ ? null !== (cJ = gJ.color2) && void 0 !== cJ ? cJ : gJ.color1 : this.color2;
        for (let sJ = 0; sJ < JJ; sJ++) {
          const JJ = hJ.freeSlot(this.time);
          if (JJ < 0) break;
          const ZJ = (0, eJ.RandomRange)(this.minLifeTime, this.maxLifeTime),
            cJ = (0, eJ.RandomRange)(this.minEmitPower, this.maxEmitPower);
          this.particleEmitterType.startPositionFunction(PJ, xJ, iJ, !1), this.particleEmitterType.startDirectionFunction(PJ, FJ, iJ, !1, this.inverseEmitterMatrix), 0 === cJ ? FJ.set(0, 0, 0) : FJ.scaleInPlace(cJ);
          const nJ = (0, eJ.RandomRange)(this.minSize, this.maxSize);
          SJ && 0 === sJ && (this.anchor[0] = xJ.x, this.anchor[1] = xJ.y, this.anchor[2] = xJ.z);
          const gJ = JJ * WJ.g;
          RJ[gJ + tJ.position] = xJ.x - this.anchor[0] - this.shift[0], RJ[gJ + tJ.position + 1] = xJ.y - this.anchor[1] - this.shift[1], RJ[gJ + tJ.position + 2] = xJ.z - this.anchor[2] - this.shift[2], RJ[gJ + tJ.time] = this.time - this.epoch, RJ[gJ + tJ.direction] = FJ.x, RJ[gJ + tJ.direction + 1] = FJ.y, RJ[gJ + tJ.direction + 2] = FJ.z, RJ[gJ + tJ.lifeTime] = ZJ, RJ[gJ + tJ.size] = nJ, CJ[gJ + tJ.seed] = 4294967296 * Math.random() >>> 0;
          const jJ = Math.random();
          RJ[gJ + tJ.colour] = pJ.r + (qJ.r - pJ.r) * jJ, RJ[gJ + tJ.colour + 1] = pJ.g + (qJ.g - pJ.g) * jJ, RJ[gJ + tJ.colour + 2] = pJ.b + (qJ.b - pJ.b) * jJ, RJ[gJ + tJ.colour + 3] = pJ.a + (qJ.a - pJ.a) * jJ;
          const IJ = this.time + ZJ;
          IJ > this.liveUntil && (this.liveUntil = IJ), hJ.written(JJ, IJ)
        }
      }
    }

    function pJ() {}
    const qJ = 5;

    function jJ(JJ, ZJ) {
      const cJ = [];
      let eJ = 0;
      for (const sJ of JJ) sJ.isReady() || (eJ++, cJ.length < qJ && cJ.push(`${ZJ} particle system ${sJ.name}`));
      return eJ > cJ.length && cJ.push(`${eJ-cJ.length} more ${ZJ} particle systems`), cJ
    }

    function IJ(JJ) {
      return void 0 !== JJ.position
    }
  },
  54189: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => gJ,
      f: () => PJ,
      g: () => WJ,
      j: () => FJ
    });
    var eJ = cJ(38699),
      sJ = cJ(40286),
      nJ = cJ(40280);

    function WJ(JJ, ZJ, cJ, eJ) {
      const sJ = nJ.v;
      ZJ.fill(0), JJ.gravity.toArray(ZJ, sJ.gravity), JJ.colorDead.toArray(ZJ, sJ.colorDead), cJ[sJ.ramp] = JJ.useRampGradients ? 1 : 0;
      const WJ = JJ.getColorGradients(),
        PJ = SJ(JJ, WJ, "colour", eJ);
      cJ[sJ.colorCount] = PJ;
      for (let nJ = 0; nJ < PJ; nJ++) {
        var xJ;
        const JJ = WJ[RJ(WJ, nJ)];
        ZJ[sJ.colorPositions + nJ] = JJ.gradient, JJ.color1.toArray(ZJ, sJ.color1 + 4 * nJ), (null !== (xJ = JJ.color2) && void 0 !== xJ ? xJ : JJ.color1).toArray(ZJ, sJ.color2 + 4 * nJ)
      }
      const FJ = JJ.getVelocityGradients(),
        iJ = SJ(JJ, FJ, "Kg", eJ);
      cJ[sJ.velocityCount] = iJ;
      for (let nJ = 0; nJ < iJ; nJ++) qJ(ZJ, sJ.Kg + 4 * nJ, FJ[RJ(FJ, nJ)]);
      const hJ = JJ.useRampGradients ? JJ.getColorRemapGradients() : null,
        CJ = SJ(JJ, hJ, "colour remap", eJ);
      cJ[sJ.remapCount] = CJ;
      for (let nJ = 0; nJ < CJ; nJ++) qJ(ZJ, sJ.remap + 4 * nJ, hJ[RJ(hJ, nJ)])
    }

    function PJ() {
      return {
        key: [],
        texels: new Uint8Array(4 * nJ.m)
      }
    }
    const xJ = [];

    function FJ(JJ, ZJ) {
      return iJ(JJ, xJ), !pJ(xJ, ZJ.key) && (ZJ.key.length = 0, ZJ.key.push(...xJ), ZJ.key.length > 0 && function(JJ, ZJ) {
        for (let cJ = 0; cJ < nJ.m; cJ++) sJ.p.GetCurrentGradient(cJ / nJ.m, JJ, ((JJ, ZJ, cJ) => {
          eJ.Color3.LerpToRef(JJ.color, ZJ.color, cJ, hJ)
        })), ZJ[4 * cJ] = 255 * hJ.r, ZJ[4 * cJ + 1] = 255 * hJ.g, ZJ[4 * cJ + 2] = 255 * hJ.b, ZJ[4 * cJ + 3] = 255
      }(JJ.getRampGradients(), ZJ.texels), !0)
    }

    function iJ(JJ, ZJ) {
      ZJ.length = 0;
      const cJ = JJ.useRampGradients ? JJ.getRampGradients() : null;
      if (null !== cJ && void 0 !== cJ && cJ.length) {
        ZJ.push(cJ.length);
        for (const JJ of cJ) ZJ.push(JJ.gradient, JJ.color.r, JJ.color.g, JJ.color.b)
      }
    }
    const hJ = new eJ.Color3;

    function SJ(JJ, ZJ, cJ, eJ) {
      return ZJ ? ZJ.length > nJ.d ? (eJ(`particleStops:${cJ}`, `GPU particles use the first 2 and last ${nJ.d-2} of more than ${nJ.d} ${cJ} gradient stops (${JJ.name})`), nJ.d) : ZJ.length : 0
    }

    function RJ(JJ, ZJ) {
      return ZJ < 2 || JJ.length <= nJ.d ? ZJ : JJ.length - nJ.d + ZJ
    }
    const CJ = new Float32Array(nJ.o),
      tJ = new Uint32Array(CJ.buffer);

    function gJ(JJ, ZJ, cJ) {
      return WJ(JJ, CJ, tJ, cJ), ZJ && pJ(tJ, ZJ) ? null : tJ.slice()
    }

    function pJ(JJ, ZJ) {
      if (JJ.length !== ZJ.length) return !1;
      for (let cJ = 0; cJ < JJ.length; cJ++)
        if (JJ[cJ] !== ZJ[cJ]) return !1;
      return !0
    }

    function qJ(JJ, ZJ, cJ) {
      var eJ;
      JJ[ZJ] = cJ.gradient, JJ[ZJ + 1] = cJ.factor1, JJ[ZJ + 2] = null !== (eJ = cJ.factor2) && void 0 !== eJ ? eJ : cJ.factor1
    }
  },
  43133: (JJ, ZJ, cJ) => {
    function eJ(JJ, ZJ, cJ) {
      const eJ = ZJ * ZJ * 4,
        sJ = JJ[0].layers,
        nJ = sJ * (JJ.length - 1) + JJ[JJ.length - 1].layers,
        WJ = new Uint8Array(nJ * eJ);
      JJ.forEach(((ZJ, cJ) => {
        const nJ = cJ + 1 < JJ.length ? Math.min(ZJ.layers, sJ) : ZJ.layers;
        WJ.set(new Uint8Array(ZJ.pixels.buffer, ZJ.pixels.byteOffset, nJ * eJ), cJ * sJ * eJ)
      }));
      const PJ = Math.max(1, Math.min(nJ, cJ || nJ));
      if (PJ === nJ) return [{
        pixels: WJ,
        layers: nJ
      }];
      const xJ = [];
      for (let FJ = 0; FJ < nJ; FJ += PJ) {
        const JJ = Math.min(nJ, FJ + PJ);
        xJ.push({
          pixels: WJ.slice(FJ * eJ, JJ * eJ),
          layers: JJ - FJ
        })
      }
      return xJ
    }
    cJ.d(ZJ, {
      c: () => eJ,
      e: () => nJ
    });
    const sJ = new WeakMap;

    function nJ(JJ, ZJ, cJ) {
      var eJ, nJ;
      const WJ = null !== (eJ = sJ.get(JJ)) && void 0 !== eJ ? eJ : new Map;
      sJ.set(JJ, WJ);
      const PJ = null !== (nJ = WJ.get(ZJ[0])) && void 0 !== nJ ? nJ : [];
      WJ.set(ZJ[0], PJ);
      const xJ = PJ.find((JJ => JJ.urls.length === ZJ.length && JJ.urls.every(((JJ, cJ) => JJ === ZJ[cJ]))));
      if (xJ) return xJ.built;
      const FJ = {
        urls: [...ZJ],
        built: cJ()
      };
      return PJ.push(FJ), FJ.built.catch((() => {
        PJ.splice(PJ.indexOf(FJ), 1)
      })), FJ.built
    }
  },
  40302: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ,
      f: () => sJ,
      j: () => xJ,
      l: () => hJ
    });
    var eJ = cJ(38697);
    const sJ = 0,
      nJ = 3,
      WJ = 4,
      PJ = new Map([
        [sJ, eJ.e.ALPHA_ONEONE],
        [1, eJ.e.ALPHA_COMBINE],
        [2, eJ.e.ALPHA_ADD],
        [nJ, eJ.e.ALPHA_MULTIPLY],
        [-1, eJ.e.ALPHA_SUBTRACT]
      ]);

    function xJ(JJ) {
      var ZJ;
      return null !== (ZJ = PJ.get(JJ)) && void 0 !== ZJ ? ZJ : JJ
    }
    const FJ = [nJ, 2],
      iJ = new Map;

    function hJ(JJ) {
      if (JJ === WJ) return FJ;
      let ZJ = iJ.get(JJ);
      return ZJ || (ZJ = [JJ], iJ.set(JJ, ZJ)), ZJ
    }
  },
  54186: (JJ, ZJ, cJ) => {
    function eJ() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const ZJ = new Set;
      return (cJ, eJ) => {
        ZJ.has(cJ) || (ZJ.add(cJ), console.warn(JJ + eJ))
      }
    }
    cJ.d(ZJ, {
      c: () => eJ
    })
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);