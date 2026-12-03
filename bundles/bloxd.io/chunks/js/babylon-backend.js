export const id = 0;
export const ids = [0];
export const modules = {
  44887: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      CapeMaterialPlugin: () => vU,
      HueTintMaterialPlugin: () => iU,
      LifeformMaterialPlugin: () => sU,
      OverlayMaterialPlugin: () => GU
    });
    var tU = FU(44891),
      aU = FU(41355);
    class gU extends((0, tU.e)(aU.e)) {}(0, tU.g)(aU.e, gU);
    var pU = FU(40637);
    class nU extends((0, tU.e)(pU.g)) {}(0, tU.g)(pU.g, nU);
    var NU = FU(41168);
    class dU extends((0, tU.e)(NU.d)) {}(0, tU.g)(NU.d, dU);
    var AU = FU(40655),
      oU = FU(44034),
      WU = FU(40652);
    class KU extends((0, tU.e)(WU.g)) {
      constructor(UU, uU, FU) {
        super(UU, uU, FU), (0, AU.f)(UU)
      }
      dispose(UU) {
        (0, AU.i)(this._material), super.dispose(UU)
      }
    }(0, tU.g)(WU.g, KU), (0, WU.k)({
      disableUnusedSpecularTerm: tU.d,
      isLightingDisabled: UU => UU instanceof oU.StandardMaterial && UU.disableLighting
    });
    var xU = FU(42059);
    class LU extends((0, tU.e)(xU.i)) {}(0, tU.g)(xU.i, LU);
    var eU = FU(42171),
      bU = FU(40520),
      qU = FU(41471),
      CU = FU(40646);
    class vU extends((0, tU.e)(eU.e)) {}(0, tU.g)(eU.e, vU);
    class iU extends((0, tU.e)(bU.c)) {}(0, tU.g)(bU.c, iU);
    class sU extends((0, tU.e)(qU.i)) {}(0, tU.g)(qU.i, sU);
    class GU extends((0, tU.e)(CU.b)) {}(0, tU.g)(CU.b, GU)
  },
  56642: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      addBabylonLights: () => yu,
      createSceneParticleSystem: () => Su,
      default: () => ju
    });
    var tU = FU(56645),
      aU = (FU(43746), FU(44883), FU(44266), FU(56659)),
      gU = FU(40512),
      pU = FU(40392),
      nU = FU(56664),
      NU = FU(56673),
      dU = FU(40577),
      AU = (FU(44891), FU(56683)),
      oU = FU(56678),
      WU = FU(42094),
      KU = FU(56686),
      xU = FU(43635),
      LU = FU(42078);
    const eU = "gpuParticles",
      bU = "gpuParticlesSummed",
      qU = LU.w,
      CU = UU => UU / 4,
      vU = (UU, uU, FU, tU) => Array.from({
        length: uU
      }, ((aU, gU) => `(${((UU,uU,FU)=>0===uU?`${UU} < 1`:uU===FU-1?`${UU} >= ${uU}`:`${UU} == ${uU}`)(UU,gU,uU)} ? ${FU(gU)} : ${tU})`)).join("\n\t\t+ "),
      iU = (UU, uU, FU) => `vec4 ${UU}(int i) {\n\treturn ${vU("i",FU,(UU=>`gpuParticleSystem[${uU+UU}]`),"vec4(0.0)")};\n}\n`,
      sU = `\n${iU("colorPositionsAt",CU(qU.colorPositions),LU.e/4)}\n${iU("color1At",CU(qU.color1),LU.e)}\n${iU("color2At",CU(qU.color2),LU.e)}\n${iU("velocityAt",CU(qU.Re),LU.e)}\n${iU("remapStopAt",CU(qU.remap),LU.e)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${vU("j",4,(UU=>`v[${UU}]`),"0.0")};\n}\n`,
      GU = (UU, uU, FU, tU) => UU ? `${FU}(${tU})` : `gpuParticleSystem[${uU} + ${tU}]`,
      PU = UU => `gpuParticleSystem[${UU>>2}].${"xyzw"[3&UU]}`,
      hU = UU => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${LU.e}\n#define COLOR_POSITIONS ${CU(qU.colorPositions)}\n#define COLOR1 ${CU(qU.color1)}\n#define COLOR2 ${CU(qU.color2)}\n#define VELOCITY ${CU(qU.Re)}\n#define REMAP ${CU(qU.remap)}\n#define RECORDS_PER_ROW ${LU.l}\n\nuniform mat4 gpuParticleView;\nuniform mat4 gpuParticleProjection;\nuniform vec4 gpuParticleSystem[${LU.o/4}];\n// The records' frame offset and the system's clock; the slot drawn first (the oldest) and the slots in use.\nuniform vec4 gpuParticleFrame;\nuniform vec2 gpuParticleRange;\nuniform usampler2D gpuParticleRecords;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvec3 gravity() { return vec3(${PU(qU.gravity)}, ${PU(qU.gravity+1)}, ${PU(qU.gravity+2)}); }\nint colorCount() { return int(${PU(qU.colorCount)}); }\nvec4 colorDead() { return gpuParticleSystem[${CU(qU.colorDead)}]; }\nint velocityCount() { return int(${PU(qU.velocityCount)}); }\nint remapCount() { return int(${PU(qU.remapCount)}); }\n${UU?sU:""}\nuint hash(uint v) {\n\tuint state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tuint top = state >> 28u;\n\tuint bits0 = state >> 4u;\n\tuint bits1 = (top & 1u) != 0u ? bits0 >> 1u : bits0;\n\tuint bits2 = (top & 2u) != 0u ? bits1 >> 2u : bits1;\n\tuint bits3 = (top & 4u) != 0u ? bits2 >> 4u : bits2;\n\tuint word = (((top & 8u) != 0u ? bits3 >> 8u : bits3) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfloat random(uint seed, int stop) {\n\treturn float(hash(seed ^ (uint(stop) * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfloat colourPosition(int i) {\n\treturn ${UU?"componentAt(colorPositionsAt(i / 4), i % 4)":"gpuParticleSystem[COLOR_POSITIONS + i / 4][i % 4]"};\n}\n\nvec4 stopColour(int i, uint seed) {\n\treturn mix(${GU(UU,"COLOR1","color1At","i")}, ${GU(UU,"COLOR2","color2At","i")}, random(seed, i));\n}\n\nfloat velocityFactor(int i, uint seed) {\n\tvec4 stop = ${GU(UU,"VELOCITY","velocityAt","i")};\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\nvec4 colourAt(vec4 colour0, float age, float ratio, uint seed) {\n\tint n = colorCount();\n\tvec4 colour;\n\tif (n == 0) {\n\t\tcolour = mix(colour0, colorDead(), ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0, seed);\n\t} else if (ratio < colourPosition(0)) {\n\t\tcolour = stopColour(min(1, n - 1), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1, seed);\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tfloat a = colourPosition(i);\n\t\t\tfloat b = colourPosition(i + 1);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tfloat scale = b > a ? (ratio - a) / (b - a) : 0.0;\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\nvec3 travel(float alpha, float beta, vec3 d, vec3 g, float s0, float s1) {\n\tfloat ds = s1 - s0;\n\tfloat ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tfloat ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\nvec3 displacement(vec3 d, float age, float life, uint seed) {\n\tvec3 g = gravity();\n\tint n = velocityCount();\n\tif (n == 0) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvec3 total = vec3(0.0);\n\tfloat beforeFirst = min(age, gpuParticleSystem[VELOCITY].x * life);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1, n - 1), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (int i = 0; i + 1 < n; i++) {\n\t\tfloat a = ${GU(UU,"VELOCITY","velocityAt","i")}.x * life;\n\t\tfloat b = ${GU(UU,"VELOCITY","velocityAt","i + 1")}.x * life;\n\t\tfloat lo = max(a, 0.0);\n\t\tfloat hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tfloat fa = velocityFactor(i, seed);\n\t\t\tfloat beta = (velocityFactor(i + 1, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tfloat afterLast = max(${GU(UU,"VELOCITY","velocityAt","n - 1")}.x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\nvec4 remapAt(float age, float ratio) {\n\tint n = remapCount();\n\tif (n == 0 || age == 0.0) {\n\t\treturn vec4(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvec2 stop = ${GU(UU,"REMAP","remapStopAt","n - 1")}.yz;\n\tif (ratio < gpuParticleSystem[REMAP].x) {\n\t\tstop = gpuParticleSystem[REMAP].yz;\n\t} else {\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tvec4 a = ${GU(UU,"REMAP","remapStopAt","i")};\n\t\t\tvec4 b = ${GU(UU,"REMAP","remapStopAt","i + 1")};\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, b.x > a.x ? (ratio - a.x) / (b.x - a.x) : 0.0);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\nvoid main(void) {\n\t// No division by a variable: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 is suspected of dividing by a uniform wrongly\n\tint count = int(gpuParticleRange.y);\n\tint unwrapped = int(gpuParticleRange.x) + gl_InstanceID;\n\t// One wrap, as start < count and the draw's instances are count (gpuParticleRing.ts)\n\tint slot = unwrapped >= count ? unwrapped - count : unwrapped;\n\tivec2 at = ivec2((slot % RECORDS_PER_ROW) * 4, slot / RECORDS_PER_ROW);\n\tvec4 spawn = uintBitsToFloat(texelFetch(gpuParticleRecords, at, 0));\n\tvec4 velocity = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(1, 0), 0));\n\tuvec4 sizeSeed = texelFetch(gpuParticleRecords, at + ivec2(2, 0), 0);\n\tvec4 colour0 = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(3, 0), 0));\n\tfloat age = gpuParticleFrame.w - spawn.w;\n\tfloat life = velocity.w;\n\t// The strip's corners: (0, 0), (1, 0), (0, 1), (1, 1).\n\tvec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));\n\tvUV = corner;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tgl_Position = vec4(0.0, 0.0, 2.0, 1.0);\n\t\tvColor = vec4(0.0);\n\t\tvRemap = vec4(0.0, 1.0, 0.0, 1.0);\n\t\treturn;\n\t}\n\tfloat ratio = age / life;\n\tuint seed = sizeSeed.y;\n\tvec3 centre = gpuParticleFrame.xyz + spawn.xyz + displacement(velocity.xyz, age, life, seed);\n\t// particles.vertex's billboard: the corner offset in view space.\n\tvec3 viewPos = (gpuParticleView * vec4(centre, 1.0)).xyz + vec3((corner - 0.5) * uintBitsToFloat(sizeSeed.x), 0.0);\n\tgl_Position = gpuParticleProjection * vec4(viewPos, 1.0);\n\tvColor = colourAt(colour0, age, ratio, seed);\n\tvRemap = remapAt(age, ratio);\n}\n`,
      EU = "\nprecision highp float;\n\nuniform sampler2D gpuParticleTexture;\nuniform sampler2D gpuParticleRampTexture;\nuniform float gpuParticleRamp;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvoid main(void) {\n\tvec4 textureColour = texture2D(gpuParticleTexture, vUV);\n\tvec4 colour = textureColour * vColor;\n\tif (gpuParticleRamp != 0.0) {\n\t\tfloat alpha = colour.a;\n\t\tfloat index = clamp((alpha - vRemap.x) / vRemap.y, 0.0, 1.0);\n\t\tvec4 rampColour = texture2D(gpuParticleRampTexture, vec2(1.0 - index, 0.0));\n\t\tcolour = vec4(colour.rgb * rampColour.rgb, clamp((alpha * rampColour.a - vRemap.z) / vRemap.w, 0.0, 1.0));\n\t}\n#ifdef MULTIPLY_PASS\n\t// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\n\tfloat sourceAlpha = vColor.a * textureColour.a;\n\tcolour.rgb = colour.rgb * sourceAlpha + vec3(1.0 - sourceAlpha);\n#endif\n\tgl_FragColor = colour;\n}\n";
    xU.b.ShadersStore[`${eU}VertexShader`] = hU(!1), xU.b.ShadersStore[`${eU}PixelShader`] = EU, xU.b.ShadersStore[`${bU}VertexShader`] = hU(!0), xU.b.ShadersStore[`${bU}PixelShader`] = EU;
    const yU = ["gpuParticleView", "gpuParticleProjection", "gpuParticleSystem", "gpuParticleFrame", "gpuParticleRange", "gpuParticleRamp"],
      cU = ["gpuParticleTexture", "gpuParticleRampTexture", "gpuParticleRecords"];
    var zU = FU(42070),
      JU = FU(56688);
    class SU extends zU.c {
      constructor(UU, uU, FU, tU) {
        super(UU, uU, FU), this.renderer = FU, this.de = tU, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(LU.o), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.rampTexels = (0, JU.f)(), this.engine = void 0, this.animatedFrame = -1, this.uploadSlots = (UU, uU) => {
          const {
            engine: FU
          } = this, tU = FU._gl;
          FU._bindTextureDirectly(tU.TEXTURE_2D, this.records, !0), FU._unpackFlipY(!1);
          const aU = this.ring.recordBits;
          for (let gU = UU; gU < uU;) {
            const UU = Math.floor(gU / LU.l),
              FU = Math.min(uU, (UU + 1) * LU.l);
            tU.texSubImage2D(tU.TEXTURE_2D, 0, gU % LU.l * 4, UU, 4 * (FU - gU), 1, tU.RGBA_INTEGER, tU.UNSIGNED_INT, aU, gU * LU.i), gU = FU
          }
          FU._bindTextureDirectly(tU.TEXTURE_2D, null)
        }, this.id = UU;
        const aU = tU.uL();
        this.engine = aU;
        const gU = Math.max(1, uU),
          pU = Math.min(gU, LU.l);
        this.records = aU.createRawTexture(null, 4 * pU, Math.ceil(gU / pU), AU.e.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, AU.e.TEXTURE_NEAREST_SAMPLINGMODE, null, AU.e.TEXTURETYPE_UNSIGNED_INTEGER)
      }
      animate() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.de.getAnimationRatio() || 1;
        const uU = this.de.getFrameId();
        if (uU === this.animatedFrame) return !1;
        const FU = super.animate(UU);
        return FU && (this.animatedFrame = uU, this.ring.takeUploads(this.uploadSlots)), FU
      }
      render() {
        return this.renderer.render(this)
      }
      rebuild() {}
      clone() {
        return null
      }
      prepareDraw(UU) {
        (0, JU.j)(this, this.uniforms, this.uniformBits, UU);
        for (const FU of LU.s) this.uniforms[FU] = this.uniformBits[FU];
        var uU;
        (0, JU.k)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (uU = this.ramp) || void 0 === uU || uU.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = oU.e.CreateRGBATexture(this.rampTexels.texels, LU.k, 1, this.de, !1, !1, AU.e.TEXTURE_NEAREST_SAMPLINGMODE))
      }
      releaseGl() {
        var UU;
        this.records.dispose(), null === (UU = this.ramp) || void 0 === UU || UU.dispose(), this.ramp = null
      }
    }
    const ZU = "the context was lost before the programs linked";
    class jU {
      constructor(UU, uU) {
        this.de = UU, this.reportFailure = uU, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = eU, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32Array(4), this.warnOnce = (0, KU.e)(), this.engine = UU.uL(), this.whiteRamp = oU.e.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, UU, !1, !1, AU.e.TEXTURE_NEAREST_SAMPLINGMODE);
        const FU = this.linkPair(eU),
          tU = null !== FU && FU !== ZU ? this.linkPair(bU) : FU;
        null === tU && null !== FU ? (console.warn(`GPU particles link their fallback here: ${FU}`), this.reportFailure(FU, !0)) : null !== tU && this.fail(tU === ZU ? ZU : null !== FU && void 0 !== FU ? FU : tU)
      }
      lV(UU, uU) {
        const FU = LU.l * this.engine.getCaps().maxTextureSize;
        uU > FU && this.warnOnce(`capacity:${UU}`, `particle system ${UU} holds ${FU} particles, not ${uU}: its records texture's limit`);
        const tU = new SU(UU, Math.min(uU, FU), this, this.de);
        return this.de.addParticleSystem(tU), tU
      }
      canDraw(UU) {
        var uU, FU;
        if (this.failed || null === (uU = UU.texture) || void 0 === uU || null === (FU = uU.mirror) || void 0 === FU || !FU.isReady()) return !1;
        for (const tU of (0, WU.h)(UU.blendMode))
          if (!this.effectFor(tU).isReady()) return !1;
        return !0
      }
      disposeStopped(UU) {
        this.de._toBeDisposed.push(UU)
      }
      remove(UU) {
        this.de.removeParticleSystem(UU), UU.releaseGl()
      }
      render(UU) {
        var uU;
        if (!UU.isReady() || !UU.hasLiveParticles()) return 0;
        const {
          engine: FU,
          de: tU,
          frame: aU
        } = this;
        UU.prepareDraw(this.warnOnce), UU.drawOffset(aU, 0), aU[3] = UU.drawTime();
        const gU = UU.ring.drawStart(),
          pU = UU.ring.drawCount(),
          nU = null !== (uU = UU.ramp) && void 0 !== uU ? uU : this.whiteRamp;
        FU.setState(!1);
        for (const NU of (0, WU.h)(UU.blendMode)) {
          const uU = this.effectFor(NU);
          FU.enableEffect(uU), uU.setTexture("gpuParticleTexture", UU.texture.mirror), uU.setTexture("gpuParticleRampTexture", nU), uU._bindTexture("gpuParticleRecords", UU.records), uU.setMatrix("gpuParticleView", tU.getViewMatrix()), uU.setMatrix("gpuParticleProjection", tU.getProjectionMatrix()), uU.setFloatArray4("gpuParticleSystem", UU.uniforms), uU.setFloat4("gpuParticleFrame", aU[0], aU[1], aU[2], aU[3]), uU.setFloat2("gpuParticleRange", gU, pU), uU.setFloat("gpuParticleRamp", UU.uniforms[LU.w.ramp]), FU.bindBuffers(this.vertexBuffers, null, uU), FU.setAlphaMode((0, WU.f)(NU)), FU.drawArraysType(AU.e.MATERIAL_TriangleStripDrawMode, 0, 4, pU), uU._bindTexture("gpuParticleRecords", null)
        }
        return FU.setAlphaMode(AU.e.ALPHA_DISABLE), pU
      }
      linkPair(UU) {
        this.shader = UU, this.pairFailure = null, this.linkingPair = !0;
        try {
          return this.effect = this.createEffect(UU, ""), this.multiplyEffect = this.createEffect(UU, "#define MULTIPLY_PASS"), this.awaitLink(this.effect), this.awaitLink(this.multiplyEffect), this.pairFailure
        } finally {
          this.linkingPair = !1
        }
      }
      awaitLink(UU) {
        const uU = UU.getPipelineContext(),
          FU = this.gl();
        FU && null === this.pairFailure && (!uU || uU.isParallelCompiled && !uU.program ? this.warnOnce("asyncProgram", "GPU particles: Babylon made a particle program asynchronously, so a failed link shows only after the first systems are made") : uU.isParallelCompiled && uU.program && (FU.getProgramParameter(uU.program, FU.LINK_STATUS) || this.programFailed(function(UU, uU, FU) {
          if (UU.isContextLost()) return ZU;
          for (const [tU, aU] of [
              ["VERTEX SHADER", uU.vertexShader],
              ["FRAGMENT SHADER", uU.fragmentShader]
            ]) {
            const uU = aU && !UU.getShaderParameter(aU, UU.COMPILE_STATUS) ? UU.getShaderInfoLog(aU) : null;
            if (uU) return `${tU} ${uU}`
          }
          return UU.getProgramInfoLog(FU) || "a program did not link"
        }(FU, uU, uU.program))))
      }
      gl() {
        return this.engine._gl
      }
      effectFor(UU) {
        return UU === WU.c ? this.multiplyEffect : this.effect
      }
      createEffect(UU, uU) {
        return this.engine.createEffect(UU, [], yU, cU, uU, void 0, void 0, ((uU, FU) => {
          var tU;
          UU === this.shader && this.programFailed(null !== (tU = this.gl()) && void 0 !== tU && tU.isContextLost() ? ZU : function(UU) {
            const uU = UU.split("\n    at ")[0];
            return /^\S*@\S*:\d+:\d+/.test(uU) ? "a program failed, its log not in this browser's stack" : uU.replace(/^Error: /, "")
          }(FU))
        }))
      }
      programFailed(UU) {
        this.linkingPair ? this.pairFailure ??= UU : this.fail(UU)
      }
      fail(UU) {
        if (!this.failed) {
          this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${UU}`), this.reportFailure(UU, !1);
          for (const UU of this.de.bJ.slice()) UU instanceof SU && UU.disposeOnStop && UU.dispose()
        }
      }
    }
    var QU = FU(43605);
    class rU extends QU.d {
      createEffect() {
        const UU = super.createEffect(...arguments);
        return kU(UU), IU.has(UU) || (IU.add(UU), UU.onCompileObservable.add((() => {
          kU(UU)
        }))), UU
      }
    }
    const IU = new WeakSet;

    function kU(UU) {
      UU._vertexSourceCodeBeforeMigration = "", UU._fragmentSourceCodeBeforeMigration = ""
    }
    var BU = FU(43964),
      MU = FU(44877),
      XU = FU(43721),
      RU = FU(43922),
      fU = FU(43918),
      lU = FU(43845),
      OU = FU(44923),
      TU = FU(40837),
      HU = FU(56697),
      mU = FU(56706),
      wU = FU(56708),
      YU = FU(43867),
      VU = FU(4703),
      DU = FU(40713),
      Uu = FU(44081),
      uu = FU(40795),
      Fu = FU(40734);

    function tu(UU) {
      if (UU.visibility < 1 || !UU.isVisible || !UU.isEnabled() || UU.metadata[Fu.f] || !UU.isReady()) return !0;
      const uU = UU.LJ;
      if (!uU || 0 === uU.length) return !0;
      for (let FU = 0; FU < uU.length; FU++) {
        const tU = uU[FU],
          aU = tU.pL();
        if (!aU || !aU.isReadyForSubMesh(UU, tU, !1)) return !0
      }
      return !1
    }
    class au {
      constructor(UU, uU) {
        this.XW = UU, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, uU.onBeforeActiveMeshesEvaluationObservable.add((() => {
          this.armed = !0
        }))
      }
      co(UU) {
        var uU;
        const FU = this.armed;
        if (this.armed = !1, this.vis = null, !FU) return !1;
        this.culled = 0;
        const {
          XW: tU
        } = this, aU = null === (uU = tU.dJ) || void 0 === uU ? void 0 : uU.visibility;
        if (!aU || !UU || tU.Io.iL) return !1;
        if (!(tU.fo.VNU[0] >= uu.f)) return !1;
        const gU = UU.getProjectionMatrix().m;
        if (0 !== gU[15]) return !1;
        const pU = tU.aK,
          nU = UU.globalPosition,
          NU = this.eye;
        return NU[0] = nU.x + pU[0], NU[1] = nU.y + pU[1], NU[2] = nU.z + pU[2], !!aU.eyeClear(NU[0], NU[1], NU[2], UU.minZ, gU, tU.fo) && (this.vis = aU, this.passable.clear(), this.count = 0, !0)
      }
      see(UU, uU) {
        const FU = this.count++;
        if (FU === this.cellSlots.length) {
          const UU = new Int32Array(2 * FU);
          UU.set(this.cellSlots), this.cellSlots = UU
        }
        this.cellSlots[FU] = uU, this.meshes[FU] = UU
      }
      seeThrough(UU) {
        this.passable.add(UU)
      }
      finish(UU, uU) {
        const {
          vis: FU,
          eye: tU,
          meshes: aU,
          count: gU,
          cellSlots: pU
        } = this, {
          fo: nU
        } = this.XW, [NU, dU] = nU.VNU, AU = null !== FU && FU.update(tU[0], tU[1], tU[2], nU.yo, NU, dU, this.passable);
        let oU = 0;
        for (let WU = 0; WU < gU; WU++) {
          const tU = aU[WU];
          if (AU) {
            const UU = 3 * pU[WU];
            if (UU >= 0 && !FU.isDrawn(uU[UU], uU[UU + 1], uU[UU + 2])) {
              oU++;
              continue
            }
          }
          YU.g.prototype.push.call(UU, tU)
        }
        aU.fill(null, 0, gU), this.count = 0, this.vis = null, this.culled = oU
      }
    }
    var gu = FU(40775),
      pu = FU(40729),
      nu = FU(44063),
      Nu = FU(56714),
      du = FU(44068),
      Au = FU(43979);
    let ou = 1;
    const Wu = new WeakSet;

    function Ku() {
      return ou
    }

    function xu() {
      ou = ou >= 1073741823 ? 1 : ou + 1
    }

    function Lu(UU) {
      const uU = UU.metadata;
      if (!uU || !0 !== uU[DU.p]) return;
      const FU = uU[DU.w],
        tU = null === FU || void 0 === FU ? void 0 : FU._noaStamps;
      if (!FU || !tU) return;
      const aU = FU.entries.indexOf(UU);
      aU >= 0 && (tU[aU] = 0)
    }

    function eu(UU) {
      const uU = UU.LJ;
      for (let FU = 0; FU < uU.length; FU++) {
        const UU = uU[FU].pL();
        if (UU && !UU.isFrozen) return !1
      }
      for (let FU = 0; FU < uU.length; FU++) {
        const UU = uU[FU].pL();
        UU && Wu.add(UU)
      }
      return !0
    }
    let bu = !1;
    const qu = new WeakSet;

    function Cu(UU, uU) {
      const FU = UU[uU];
      if ("function" !== typeof FU) throw new Error(`terrainDrawState: Babylon has no ${uU} to hook`);
      return FU
    }

    function vu(UU, uU, FU, tU, aU) {
      const gU = FU.fo.yo,
        pU = new Map;
      let nU = 0;
      const NU = new au(FU, UU),
        dU = new gu.e(gU, UU.uL());
      ! function(UU) {
        if (qu.has(UU) || (qu.add(UU), UU.onContextLostObservable.add(xu), UU.UL.add(xu)), bu) return;
        bu = !0;
        const uU = Nu.b.prototype,
          FU = Cu(uU, "_markSubMeshesAsDirty");
        Object.assign(uU, {
          _markSubMeshesAsDirty(UU) {
            FU.call(this, UU), Lu(this)
          }
        });
        const tU = Cu(Au.b.prototype, "_syncParentEnabledState");
        Object.assign(Au.b.prototype, {
          _syncParentEnabledState() {
            tU.call(this), Lu(this)
          }
        });
        const aU = Cu(du.e.prototype, "resetDrawCache");
        du.e.prototype.resetDrawCache = function(UU, uU) {
          aU.call(this, UU, uU), Lu(this.getMesh())
        };
        const gU = nu.c.prototype,
          pU = Cu(gU, "markDirty");
        gU.markDirty = function(UU) {
          pU.call(this, UU), Wu.has(this) && xu()
        };
        const nU = Cu(gU, "_markAllSubMeshesAsDirty");
        Object.assign(gU, {
          _markAllSubMeshesAsDirty(UU) {
            nU.call(this, UU), Wu.has(this) && xu()
          }
        })
      }(UU.uL());
      let AU = new Float64Array(384),
        oU = new Int32Array(64),
        WU = new Uint8Array(64),
        KU = new Float64Array(64),
        xU = new Int32Array(192),
        LU = 0;
      const eU = [],
        bU = new Float64Array(24),
        qU = () => {
          const UU = eU.pop();
          return void 0 !== UU ? (oU[UU] = 0, UU) : (LU === oU.length && (AU = iu(AU, new Float64Array(2 * AU.length)), oU = iu(oU, new Int32Array(2 * oU.length)), WU = iu(WU, new Uint8Array(2 * WU.length)), KU = iu(KU, new Float64Array(2 * KU.length)), xU = iu(xU, new Int32Array(2 * xU.length))), LU++)
        },
        CU = UU => {
          const uU = 6 * UU._noaSlot,
            FU = UU.gdU[0],
            tU = UU.gdU[1];
          AU[uU] = FU.x, AU[uU + 1] = FU.y, AU[uU + 2] = FU.z, AU[uU + 3] = tU.x, AU[uU + 4] = tU.y, AU[uU + 5] = tU.z
        },
        vU = (UU, uU, FU) => {
          if (!FU) return NU.see(UU, -1), !1;
          const tU = tu(UU);
          return tU && NU.seeThrough(KU[uU]), NU.see(UU, uU), !tU
        };
      let iU = -1;
      return UU.getActiveMeshCandidates = () => {
        const FU = UU.frustumPlanes,
          tU = uU._selectionContent;
        tU.reset(), (FU => {
          const tU = UU.frustumPlanes;
          nU = nU + 1 | 0 || 1;
          const aU = uU.blocks,
            gU = NU.co(UU.activeCamera),
            pU = gU && !0;
          if (pU) {
            const uU = UU.uL().currentRenderPassId;
            uU !== iU && (iU = uU, xu())
          }
          const dU = Ku(),
            KU = pU && !1;
          aU.length > 0 && function(UU, uU) {
            for (let FU = 0; FU < 6; FU++) {
              const tU = UU[FU],
                aU = tU.normal;
              uU[4 * FU] = aU.x, uU[4 * FU + 1] = aU.y, uU[4 * FU + 2] = aU.z, uU[4 * FU + 3] = tU.d
            }
          }(tU, bU);
          const LU = AU,
            eU = oU,
            qU = WU;
          for (let UU = 0; UU < aU.length; UU++) {
            const uU = aU[UU];
            if (!Uu.b.IsInFrustum(uU.gdU, tU)) continue;
            const AU = uU.entries;
            {
              const UU = uU._noaSlots,
                tU = uU._noaStamps,
                aU = uU._noaTerrain;
              for (let uU = 0; uU < AU.length; uU++) {
                const oU = UU[uU];
                if (eU[oU] !== nU && (eU[oU] = nU, qU[oU] = su(LU, 6 * oU, bU) ? 1 : 0), 0 === qU[oU]) continue;
                const WU = AU[uU];
                if (pU && tU[uU] === dU) KU && 1 === aU[uU] && tu(WU) && 0, NU.see(WU, 1 === aU[uU] ? oU : -1);
                else if (pU) {
                  tU[uU] = dU;
                  const UU = !0 === WU.metadata[pu.f];
                  aU[uU] = UU ? 1 : 0;
                  const FU = vU(WU, oU, UU);
                  !UU || FU && eu(WU) || (tU[uU] = 0)
                } else gU ? vU(WU, oU, !0 === WU.metadata[pu.f]) : YU.g.prototype.push.call(FU, WU)
              }
              continue
            }
          }
          gU && NU.finish(FU, xU)
        })(tU), dU.apply(tU, UU.activeCamera);
        const gU = uU.adU;
        for (let UU = 0; UU < gU.length; UU++) {
          const uU = gU[UU];
          uU.isEnabled() && YU.g.prototype.push.call(tU, uU)
        }
        return aU(tU, FU), tU
      }, {
        pdU: () => NU.culled,
        npU: (UU, uU) => {
          const aU = Math.floor(uU[0] / gU),
            nU = Math.floor(uU[1] / gU),
            NU = Math.floor(uU[2] / gU),
            dU = `${aU}|${nU}|${NU}`;
          let AU = pU.get(dU);
          if (!AU) {
            const UU = [0, 0, 0];
            FU.naU([aU * gU - 1, nU * gU - 1, NU * gU - 1], null, UU), AU = Object.assign(tU(UU, gU + 2), {
              ndU: dU,
              NdU: 0,
              _selectionId: 0,
              _inFrustum: !1,
              _noaSlot: qU()
            }), CU(AU), KU[AU._noaSlot] = (0, VU.k)(aU, nU, NU), xU[3 * AU._noaSlot] = aU, xU[3 * AU._noaSlot + 1] = nU, xU[3 * AU._noaSlot + 2] = NU, pU.set(dU, AU)
          }
          AU.NdU++, UU.metadata[DU.x] = AU
        },
        VY: UU => {
          const uU = UU.metadata[DU.x];
          uU && (uU.NdU--, uU.NdU <= 0 && (pU.delete(uU.ndU), eU.push(uU._noaSlot)), UU.metadata[DU.x] = null)
        },
        tdU: (UU, uU) => {
          const FU = UU,
            tU = uU.metadata[DU.x];
          (FU._noaSlots ??= []).push(tU._noaSlot), (FU._noaStamps ??= []).push(0), (FU._noaTerrain ??= []).push(0), FU.entries.push(uU)
        },
        removeEntry: (UU, uU) => {
          const FU = UU,
            tU = FU.entries,
            aU = tU.indexOf(uU);
          if (aU < 0) return;
          const gU = FU._noaSlots,
            pU = FU._noaStamps,
            nU = FU._noaTerrain,
            NU = tU.length - 1;
          tU[aU] = tU[NU], gU[aU] = gU[NU], pU[aU] = pU[NU], nU[aU] = nU[NU], tU.pop(), gU.pop(), pU.pop(), nU.pop()
        },
        fFU: UU => {
          for (const uU of pU.values()) {
            uU.YNU.ddU(UU), uU.wNU.ddU(UU);
            for (const FU of uU.gdU) FU.ddU(UU);
            CU(uU)
          }
        }
      }
    }

    function iu(UU, uU) {
      return uU.set(UU), uU
    }

    function su(UU, uU, FU) {
      const tU = UU[uU],
        aU = UU[uU + 1],
        gU = UU[uU + 2],
        pU = UU[uU + 3],
        nU = UU[uU + 4],
        NU = UU[uU + 5];
      for (let dU = 0; dU < 24; dU += 4) {
        const UU = FU[dU],
          uU = FU[dU + 1],
          AU = FU[dU + 2];
        if (!(UU * (UU >= 0 ? pU : tU) + uU * (uU >= 0 ? nU : aU) + AU * (AU >= 0 ? NU : gU) + FU[dU + 3] >= 0)) return !1
      }
      return !0
    }
    var Gu = FU(41092);
    class Pu {
      constructor(UU, uU) {
        var FU = UU.de;
        FU.XgU(new wU.c(FU));
        var tU = new HU.b(NU);
        FU.odU = tU, tU.blocks = [];
        var aU, gU = {},
          nU = [];
        this.textPlanes = nU, this.pdU = () => aU.pdU(), this.fFU = UU => {
          AU(tU, UU), aU.fFU(UU)
        }, this.npU = (uU, FU, pU) => {
          if (!uU.metadata) throw new Error("Mesh should have mesh.metadata property");
          if (!uU.metadata[DU.w] && !uU.metadata[DU.m]) {
            if (!FU) {
              var NU = tU.adU;
              if (uU.metadata[DU.C] && !uU.parent) {
                NU = nU;
                var AU = uU.nD().KdU;
                uU.metadata[DU.G] = AU.center.length() + AU.radius, uU.FL = !0
              }
              return NU.push(uU), uU.metadata[DU.j] = NU, void(uU.metadata[DU.m] = !0)
            }
            var WU = Math.floor(pU[0] / dU),
              KU = Math.floor(pU[1] / dU),
              xU = Math.floor(pU[2] / dU),
              LU = WU + "|" + KU + "|" + xU,
              eU = gU[LU];
            if (!eU) {
              var bU = [WU * dU, KU * dU, xU * dU],
                qU = [0, 0, 0];
              UU.XW.naU(bU, null, qU), eU = oU(qU, dU), tU.blocks.push(eU), gU[LU] = eU, eU.ndU = LU
            }
            aU.npU(uU, pU), aU.tdU(eU, uU), eU.NdU = (eU.NdU || 0) + 1, uU.metadata[DU.w] = eU, uU.metadata[DU.p] = !0, uU.FL = !0
          }
        }, this.VY = UU => {
          if (UU.metadata) {
            UU.metadata[DU.m] && ((0, VU.q)(UU.metadata[DU.j], UU), UU.metadata[DU.m] = !1), UU.metadata[DU.j] === nU && (UU.FL = !1), UU.metadata[DU.j] = void 0, UU.metadata[DU.G] = void 0;
            var uU = UU.metadata[DU.w];
            uU && uU.entries && (UU.metadata[DU.p] && aU.removeEntry(uU, UU), uU.NdU--, uU.NdU <= 0 && (delete gU[uU.ndU], (0, VU.q)(tU.blocks, uU))), aU.VY(UU), UU.metadata[DU.w] = null, UU.metadata[DU.p] = !1
          }
        }, this.GFU = function(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (UU.metadata[DU.w]) {
            if (UU.metadata[DU.p] === uU) return;
            var FU = UU.metadata[DU.w];
            FU && FU.entries && (uU ? aU.tdU(FU, UU) : aU.removeEntry(FU, UU)), UU.metadata[DU.p] = uU
          } else {
            if (UU.metadata[DU.m] === uU) return;
            var gU = UU.metadata[DU.j] || tU.adU;
            uU ? gU.push(UU) : (0, VU.q)(gU, UU), UU.metadata[DU.m] = uU
          }
        };
        var NU = () => {},
          dU = uU * UU.XW.fo.yo,
          AU = (UU, uU) => {
            UU.blocks.forEach((UU => {
              UU.YNU.ddU(uU), UU.wNU.ddU(uU), UU.gdU.forEach((UU => UU.ddU(uU))), UU.blocks && AU(UU, uU)
            }))
          },
          oU = (UU, uU) => {
            var FU = new pU.tL(UU[0], UU[1], UU[2]),
              tU = new pU.tL(UU[0] + uU, UU[1] + uU, UU[2] + uU);
            return new mU.c(FU, tU, void 0, void 0, void 0, NU)
          };
        aU = vu(FU, tU, UU.XW, oU, ((UU, uU) => {
          for (var FU = 0; FU < nU.length; FU++) {
            var tU = nU[FU];
            tU.isEnabled(!1) && ((0, Gu.b)(tU, uU) && YU.g.prototype.push.call(UU, tU))
          }
        }))
      }
    }

    function hu(UU) {
      const {
        holderPosition: uU,
        holderRotation: FU,
        nuU: tU,
        fov: aU,
        near: gU,
        far: pU
      } = UU.model.puU, nU = UU.idU;
      nU.position.lFU(uU[0], uU[1], uU[2]), nU.rotation.lFU(FU[0], FU[1], FU[2]);
      const NU = UU.camera;
      NU.position.lFU(tU[0], tU[1], tU[2]), NU.fov = aU, NU.minZ = gU, NU.maxZ = pU
    }

    function Eu(UU) {
      const uU = UU.uL(),
        FU = uU,
        tU = FU._gl;
      if (!tU || FU.zL < 2 || uU.NpU || tU.getParameter(tU.DEPTH_BITS) < 24) return !1;
      const aU = UU._renderingManager,
        gU = aU.getRenderingGroup(-1),
        pU = aU.getRenderingGroup(0),
        nU = RU.e.prototype.render;
      return gU.render = function(UU, uU, FU, tU, aU, gU, NU, dU, AU) {
        (UU || pU._empty) && nU.call(this, UU, uU, FU, tU, aU, gU, NU, dU, AU)
      }, pU.render = function(UU, FU, aU, pU) {
        let NU = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          dU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          oU = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          WU = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          KU = arguments.length > 8 ? arguments[8] : void 0;
        UU ? nU.call(this, UU, FU, aU, pU, NU, dU, oU, WU, KU) : (uU.setAlphaMode(AU.e.ALPHA_DISABLE), nU.call(this, null, !1, !1, pU, NU, dU, oU, !1), gU._empty || (tU.depthRange(1, 1), nU.call(gU, null, FU, aU, pU, NU, dU, oU, WU, KU), tU.depthRange(0, 1)), nU.call(this, null, FU, aU, pU, !1, !1, !1, WU, KU))
      }, !0
    }

    function yu(UU, uU) {
      return [uU, TU.h].map(((uU, FU) => {
        const tU = new aU.c("light", pU.tL.FromArray(uU), UU);
        return tU.diffuse = gU.Color3.FromArray([1, 1, 1]), tU.specular = gU.Color3.FromArray([1, 1, 1]), tU.intensity = TU.d[FU], tU
      }))
    }
    class cu extends NU.c {
      constructor() {
        super(...arguments), this.heldTexture = null
      }
      get texture() {
        return this.heldTexture
      }
      set texture(UU) {
        var uU;
        this.heldTexture = UU, this.particleTexture = null !== (uU = null === UU || void 0 === UU ? void 0 : UU.mirror) && void 0 !== uU ? uU : null
      }
      isEmitting() {
        return this.isStarted() && !this._stopped
      }
      dispose() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        UU && (this.particleTexture = null, (0, dU.G)(this.heldTexture), this.heldTexture = null), super.dispose(UU, uU, FU)
      }
    }

    function zu(UU, uU, FU, tU) {
      return uU && !uU.failed ? uU.lV(FU, tU) : new cu(FU, tU, UU)
    }
    const Ju = new WeakMap;

    function Su(UU, uU, FU) {
      var tU;
      let aU = null !== (tU = Ju.get(UU)) && void 0 !== tU ? tU : null;
      return !aU && UU.uL().zL >= 2 && (aU = new jU(UU, (uU => {
        console.error(`Particle programs failed in scene ${UU.uid}: ${uU}`)
      })), Ju.set(UU, aU)), zu(UU, aU, uU, FU)
    }
    const Zu = tU.d.Zero();
    const ju = {
      egU: function(UU, uU) {
        return new rU(UU, uU.Qm, {
          preserveDrawingBuffer: uU.preserveDrawingBuffer,
          powerPreference: "high-performance",
          alpha: !1,
          stencil: !1
        })
      },
      PdU: function(UU, uU) {
        ! function(UU, uU, FU) {
          const tU = new lU.b(UU.engine);
          UU.de = tU, tU.detachControl(), tU.autoClear = !1, fU.c.MIN_RENDERINGGROUPS = -1;
          for (let gU = fU.c.MIN_RENDERINGGROUPS; gU <= 1; gU++) tU.setRenderingOrder(gU, RU.e.PainterSortCompare, RU.e.PainterSortCompare, RU.e.PainterSortCompare);
          tU.setRenderingAutoClearDepthStencil(0, !1), XU.d.Enabled = !1, UU.qdU = new Pu(UU, Math.round(uU.CdU)), UU.idU = new MU.c("camHolder", tU), UU.camera = new BU.b("camera", new pU.tL(0, 0, 0), tU), UU.camera.parent = UU.idU, hu(UU), (0, TU.j)(UU, ((UU, uU, FU) => (0, OU.i)(uU, FU, UU.de))), tU.clearColor = gU.d.FromArray(uU.clearColor), tU.ambientColor = gU.Color3.FromArray(uU.ambientColor);
          const aU = FU(tU, uU.GdU);
          tU.onNewLightAddedObservable.add((UU => {
            aU.some((uU => uU === UU)) || console.error(`Light "${UU.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
          })), tU.skipPointerMovePicking = !0
        }(UU, uU, yu), Eu(UU.de)
      },
      vdU: hu,
      setBabylonFog: function(UU, uU, FU, tU) {
        const aU = UU.de;
        aU.fogMode = 3, aU.fogStart = uU, aU.fogEnd = FU, aU.fogColor.set(tU[0], tU[1], tU[2])
      },
      EdU: function(UU, uU, FU) {
        return UU.engine.zL >= 2 && !UU.ydU && (UU.ydU = new jU(UU.de, UU.cdU)), zu(UU.de, UU.ydU, uU, FU)
      },
      SdU: function(UU, uU) {
        UU.de.bJ.forEach((FU => {
          if (FU instanceof SU) return void FU.fFU(uU, UU.XW.aK);
          const tU = FU;
          if (tU.emitter.getConnectedParticleSystems)
            for (const UU of tU._particles) UU.position.set(UU.position.x - uU[0], UU.position.y - uU[1], UU.position.z - uU[2]);
          else {
            if (!tU.worldOffset) throw new Error("Particle system has no world offset");
            tU.worldOffset.x = -UU.XW.aK[0], tU.worldOffset.y = -UU.XW.aK[1], tU.worldOffset.z = -UU.XW.aK[2]
          }
        }))
      },
      linesFromArrays: function(UU, uU, FU) {
        const tU = new nU.b(uU, UU.de, null, void 0, void 0, !1);
        return (0, OU.f)(uU, FU, UU.de, tU), tU
      },
      Ae: Lu,
      JdU: function(UU, uU) {
        return Zu.origin.XM(uU.origin), Zu.direction.XM(uU.direction), Zu.length = uU.length, Zu.epsilon = uU.epsilon, Zu.JdU(UU, !1, void 0, !1, void 0, !0).pickedPoint
      }
    }
  },
  44891: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => RU,
      e: () => CU,
      g: () => wU
    });
    var tU = FU(44034),
      aU = FU(44893),
      gU = FU(44929),
      pU = FU(44895),
      nU = FU(41143),
      NU = FU(41146),
      dU = FU(41151),
      AU = FU(41154),
      oU = FU(40618),
      WU = FU(40574),
      KU = FU(40577),
      xU = FU(44897),
      LU = FU(40546),
      eU = FU(40563),
      bU = FU(40530);

    function qU(UU, uU) {
      return Object.assign((function(UU, FU, tU, aU) {
        return uU(this.featureState, UU, FU, tU, aU)
      }), {
        eo: UU
      })
    }

    function CU(UU) {
      const uU = class extends xU.b {
          constructor(uU, FU) {
            const tU = (0, eU.jb)(uU),
              aU = tU && (0, eU.y)(tU, UU.name);
            for (var gU = arguments.length, pU = new Array(gU > 2 ? gU - 2 : 0), nU = 2; nU < gU; nU++) pU[nU - 2] = arguments[nU];
            super(uU, UU.name, UU.priority, aU ? aU.defines : UU.defines(...pU), !1), this.featureState = void 0, this.featureState = FU, this._pluginManager._addPlugin(this), this._enable(!0), (0, eU.B)(this._material, UU, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return UU.className
          }
          isCompatible(UU) {
            return UU === bU.c.GLSL || UU === bU.c.WGSL
          }
        },
        FU = (0, LU.f)(UU);
      for (const [tU, aU] of Object.entries(LU.b)) {
        const gU = UU[tU];
        if (gU) {
          const UU = FU[tU];
          Object.defineProperty(uU.prototype, aU, {
            value: qU(gU, UU),
            writable: !0,
            configurable: !0
          })
        }
      }
      return uU
    }
    class vU extends(CU(nU.c)) {}
    var iU = FU(43605),
      sU = FU(44903),
      GU = FU(44905);

    function PU(UU, uU, FU) {
      return (0, GU.d)(FU, uU.urls, (() => async function(UU, uU, FU) {
        const {
          width: tU
        } = UU[0].getSize(), aU = UU.map(((UU, FU) => {
          var aU;
          const gU = Math.round(UU.getSize().height / tU),
            pU = null === uU || void 0 === uU ? void 0 : uU[FU];
          return {
            pixels: pU && pU.byteLength === tU * tU * gU * 4 ? pU : null !== (aU = hU.get(UU.getInternalTexture())) && void 0 !== aU ? aU : UU._readPixelsSync(),
            layers: gU
          }
        })), gU = Math.min(FU.uL().getCaps().texture2DArrayMaxLayerCount, 256), nU = (0, GU.c)(aU, tU, gU).map((UU => {
          let {
            pixels: uU,
            layers: aU
          } = UU;
          return {
            atlas: new sU.b(uU, tU, tU, aU, iU.d.TEXTUREFORMAT_RGBA, FU, !0, !1, pU.b.NEAREST_NEAREST_MIPLINEAR),
            layers: aU
          }
        }));
        return UU.forEach(((UU, uU) => {
          const tU = UU.getInternalTexture();
          hU.has(tU) || (! function(UU, uU) {
            const FU = uU.createRawTexture(new Uint8Array(4), 1, 1, iU.d.TEXTUREFORMAT_RGBA, !1, !1, pU.b.NEAREST_SAMPLINGMODE);
            UU._hardwareTexture.release(), uU.unbindAllTextures(), FU._swapAndDie(UU, !1)
          }(tU, FU.uL()), hU.set(tU, aU[uU].pixels))
        })), nU
      }(UU, uU.pixels, FU)))
    }
    const hU = new WeakMap;
    var EU = FU(41163);
    class yU extends(CU(NU.j)) {
      constructor(UU, uU) {
        super(UU, uU), this.loaded = new Set, this.mirrors = void 0, this.mirrors = uU.textures.map((UU => UU.mirror)), uU.useWebGL2 && !uU.imagesPerAtlas.length && uU.textureAtlases.splice(0, uU.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((UU, uU) => {
          UU.onLoadObservable.add((UU => {
            this.setTextureArrayData(UU, uU).catch((UU => {
              console.error(`Failed to build the texture arrays, at atlas ${uU}`, UU)
            }))
          }))
        })), (0, EU.n)(uU, UU.shaderLanguage)
      }
      async setTextureArrayData(UU, uU) {
        const FU = this.featureState,
          {
            width: tU,
            height: aU
          } = UU.getSize(),
          gU = this._material.shaderLanguage;
        if (!FU.useWebGL2) return void(0, EU.i)(this._material, FU, uU, tU, Math.round(aU / tU), gU);
        if (this.loaded.add(uU), this.loaded.size < this.mirrors.length) return;
        const pU = await PU(this.mirrors, FU.sources, this._material.vY());
        (0, EU.e)(this._material, FU, pU, tU, gU)
      }
    }
    var cU = FU(44914),
      zU = FU(44078),
      JU = FU(40392),
      SU = FU(44921),
      ZU = FU(44188),
      jU = FU(44068),
      QU = FU(44877),
      rU = FU(40824),
      IU = FU(44923);
    class kU extends cU.e {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const BU = {
      Mesh: SU.b,
      TransformNode: QU.c,
      po: cU.e,
      VertexBuffer: cU.h,
      BoundingInfo: zU.e,
      tL: JU.tL,
      ArenaBuffer: kU,
      SubMesh: jU.e,
      VertexData: ZU.e,
      MirroredGeometry: IU.e,
      meshFromArrays: IU.f,
      plainMeshFromArrays: IU.i
    };
    (0, rU.f)(BU);
    var MU = FU(40655);
    class XU extends(CU(AU.f)) {
      constructor(UU, uU) {
        if (super(UU, uU), UU instanceof tU.StandardMaterial && uU.dirLightCount > 0) {
          const uU = UU,
            FU = uU._blockDirtyMechanism;
          uU._blockDirtyMechanism = !0, UU.disableLighting = !0, uU._blockDirtyMechanism = FU;
          const tU = (0, eU.jb)(UU);
          tU && (tU.disableLighting = !0, (0, eU.hb)(tU))
        }(0, MU.f)(UU)
      }
      dispose(UU) {
        (0, MU.i)(this._material), super.dispose(UU)
      }
    }

    function RU(UU, uU) {
      if (!(uU instanceof tU.StandardMaterial) || uU.specularTexture) return;
      const {
        r: FU,
        g: aU,
        b: gU
      } = uU.specularColor;
      0 === FU && 0 === aU && 0 === gU && (UU.SPECULARTERM = !1)
    }(0, AU.e)({
      disableUnusedSpecularTerm: RU
    });
    var fU = FU(40584),
      lU = FU(40830);
    const OU = new RegExp(`^#define ${dU.c}\\s*$`, "m");
    class TU extends(CU(dU.h)) {
      constructor(UU, uU) {
        super(UU, uU), this.Rx = !1, uU.ditherOnlyWhileFading && (lU.g.add(UU), this.prewarmDitherTwins(UU))
      }
      prewarmDitherTwins(UU) {
        const uU = new WeakSet;
        UU.onEffectCreatedObservable.add((FU => {
          let {
            effect: tU,
            subMesh: aU
          } = FU;
          if (this.featureState.prewarmingDither || uU.has(tU)) return;
          uU.add(tU);
          const gU = null === aU || void 0 === aU ? void 0 : aU.getMesh();
          gU && !OU.test(tU.defines) && UU.vY().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(gU) || uU.delete(tU)
          }))
        }))
      }
      prewarmDither(UU) {
        if (this.Rx || UU.uZ()) return !1;
        const uU = new jU.e(0, 0, 0, 0, 0, UU, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(UU, uU)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== uU.effect
      }
      dispose(UU) {
        this.Rx = !0, super.dispose(UU)
      }
    }
    class HU extends(CU(oU.c)) {}
    const mU = new Map;

    function wU(UU, uU) {
      mU.set(UU, uU)
    }
    wU(nU.c, vU), wU(NU.j, yU), wU(dU.h, TU), wU(AU.f, XU), wU(oU.c, HU), (0, WU.b)({
      create: (UU, uU) => {
        const FU = new tU.StandardMaterial(UU.name, uU);
        return (0, fU.n)(UU, FU), FU.detailMap._pluginDefineNames
      },
      write: (UU, uU, FU) => {
        (0, fU.O)(UU.mirror, uU, FU)
      },
      addFeature: (UU, uU, FU) => {
        const tU = mU.get(uU.feature);
        if (!tU) throw new Error(`${uU.feature.name} has no plugin class (registerPluginClass)`);
        new tU(UU.mirror, uU.state, ...FU)
      },
      texture: (UU, uU, FU) => {
        let {
          url: tU,
          noMipmap: aU,
          invertY: gU,
          samplingMode: nU,
          data: NU,
          sets: dU
        } = FU;
        if (!NU) {
          const FU = new pU.b(tU, uU, aU, gU, nU);
          return Object.assign(FU, dU), void(0, KU.N)(UU, FU)
        }
        const AU = {},
          oU = new Promise(((UU, uU) => {
            AU.onLoad = UU, AU.onError = (UU, FU) => {
              uU(new Error(`${NU.context}: ${(null===FU||void 0===FU?void 0:FU.message)||UU||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: WU,
            bytes: xU,
            label: LU
          } = NU,
          eU = {
            noMipmap: aU,
            invertY: !1,
            samplingMode: nU,
            ...AU,
            mimeType: WU,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          bU = new pU.b(null, uU, eU);
        fU.o.set(bU, oU), Object.assign(bU, dU), bU.updateURL(tU, xU);
        const qU = bU.getInternalTexture();
        qU && (qU.label = LU), UU.uvSet = bU.coordinatesIndex, UU.matrix.set((0, fU.L)(bU)), (0, KU.N)(UU, bU)
      },
      cube: (UU, uU, FU) => {
        let {
          rootUrl: tU,
          files: gU,
          noMipmap: nU,
          luminance: NU
        } = FU;
        const {
          samplingMode: dU
        } = UU.sampler, AU = dU === (0, KU.D)(nU) ? null : () => {
          (0, fU.I)(oU, dU)
        }, oU = new aU.b(tU, uU, null, nU, gU, AU, null, (0, KU.B)(NU));
        oU.coordinatesMode = pU.b.SKYBOX_MODE, (0, KU.N)(UU, oU)
      },
      canvas: (UU, uU, FU) => {
        let {
          width: tU,
          height: aU,
          mipmaps: nU,
          samplingMode: NU,
          hasAlpha: dU = !1,
          wrap: AU = pU.b.CLAMP_ADDRESSMODE
        } = FU;
        const oU = new gU.d(uU, {
          width: tU,
          height: aU
        }, UU, nU, NU);
        oU.hasAlpha = dU, oU.wrapU = AU, oU.wrapV = AU;
        const WU = (0, fU.v)(oU);
        return (0, fU.z)(WU, oU), WU
      }
    })
  },
  44923: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => AU,
      f: () => oU,
      i: () => WU
    });
    var tU = FU(44914),
      aU = FU(43825),
      gU = FU(44078),
      pU = FU(44194),
      nU = FU(44921),
      NU = FU(44188),
      dU = FU(40704);
    class AU extends pU.b {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (UU, uU) => {
          this.releaseUnlessInstanced(uU)
        }, this.onLinked = null
      }
      link(UU) {
        var uU;
        (0, dU.m)(UU), this.model = UU, null === (uU = this.onLinked) || void 0 === uU || uU.call(this, UU)
      }
      relink() {
        this.release();
        const UU = [];
        for (const aU of Object.values(this._vertexBuffers))
          if (!aU.getIsInstanced()) {
            const {
              byteOffset: uU,
              byteStride: FU,
              type: tU,
              normalized: gU
            } = aU;
            UU.push({
              kind: aU.getKind(),
              data: aU.getData(),
              offset: uU,
              stride: FU,
              components: aU.getSize(),
              glType: tU,
              isNormalized: gU
            })
          } const uU = this._indices.length ? this._indices : null,
          {
            minimum: FU,
            maximum: tU
          } = this.extend;
        this.link(new dU.f(UU, uU, this.getTotalVertices(), new Float64Array(FU.opU()), new Float64Array(tU.opU())))
      }
      copy(UU) {
        if (!this.model) return super.copy(UU);
        const uU = new AU(UU, this.vY()),
          FU = this.WpU(void 0, !0);
        FU && uU.setIndices(FU);
        let pU = !1;
        for (const gU in this._vertexBuffers) {
          const UU = this._vertexBuffers[gU],
            FU = UU.getData();
          if (!FU) continue;
          const nU = UU.getSize(),
            {
              type: NU,
              byteOffset: dU,
              byteStride: AU,
              normalized: oU
            } = UU;
          pU ||= UU.isUpdatable();
          const WU = UU.getIsInstanced() ? (FU instanceof Array ? 4 * FU.length : FU.byteLength) / AU : this.getTotalVertices(),
            KU = (0, aU.x)(FU, nU, NU, dU, AU, WU, !0),
            xU = {
              updatable: UU.isUpdatable(),
              stride: nU,
              type: NU,
              normalized: oU,
              takeBufferOwnership: !0,
              instanced: UU.getIsInstanced()
            };
          uU.setVerticesBuffer(new tU.h(this.uL(), KU, gU, xU), WU)
        }
        return uU._updatable = pU, uU._boundingInfo = new gU.e(this.extend.minimum, this.extend.maximum), uU.relink(), uU
      }
      static mergeMeshes(UU, uU, FU, tU, aU, gU) {
        const NU = UU[0].vY(),
          dU = new nU.b(UU[0].name + "_merged", NU),
          oU = new AU(pU.b.RandomId(), NU, void 0, !1, dU);
        try {
          if (!nU.b.MergeMeshes(UU, uU, FU, dU, aU, gU)) return dU.dispose(), null
        } catch (WU) {
          throw dU.dispose(), WU
        }
        return oU.relink(), dU
      }
      removeVerticesData(UU) {
        this.releaseUnlessInstanced(UU), super.removeVerticesData(UU)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(UU) {
        var uU;
        UU && null !== (uU = this.getVertexBuffer(UU)) && void 0 !== uU && uU.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, dU.v)(this.model), this.model = null)
      }
    }

    function oU(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new nU.b(UU, FU);
      const aU = (0, dU.l)(uU),
        {
          positions: gU,
          normals: oU,
          uvs: WU,
          indices: KU,
          named: xU = {}
        } = uU,
        LU = new NU.e;
      LU.positions = gU, LU.normals = null !== oU && void 0 !== oU ? oU : null, LU.uvs = null !== WU && void 0 !== WU ? WU : null, LU.indices = KU;
      const eU = new AU(pU.b.RandomId(), FU, LU, !1, tU);
      for (const {
          kind: pU,
          components: nU
        }
        of aU.vertexAttributes) pU in xU && tU.setVerticesData(pU, xU[pU], !1, nU);
      return eU.link(aU), tU
    }

    function WU(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const aU = new nU.b(UU, FU),
        {
          positions: gU,
          normals: pU,
          uvs: dU,
          indices: AU
        } = uU;
      return Object.assign(new NU.e, {
        positions: gU,
        normals: pU,
        uvs: dU,
        indices: AU
      }).applyToMesh(aU, tU), aU
    }
  },
  42078: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU,
      i: () => pU,
      j: () => gU,
      k: () => aU,
      l: () => nU,
      o: () => dU,
      s: () => AU,
      w: () => NU
    });
    const tU = 16,
      aU = 256,
      gU = {
        position: 0,
        time: 3,
        direction: 4,
        lifeTime: 7,
        size: 8,
        seed: 9,
        colour: 12
      },
      pU = 16,
      nU = 256,
      NU = {
        gravity: 0,
        colorCount: 3,
        colorDead: 4,
        velocityCount: 8,
        remapCount: 9,
        ramp: 10,
        colorPositions: 12,
        color1: 12 + tU,
        color2: 12 + 5 * tU,
        Re: 12 + 9 * tU,
        remap: 12 + 13 * tU
      },
      dU = 12 + 17 * tU,
      AU = [NU.colorCount, NU.velocityCount, NU.remapCount, NU.ramp]
  },
  42070: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => eU,
      f: () => CU
    });
    var tU = FU(40429),
      aU = FU(40392),
      gU = FU(40577),
      pU = FU(42078);
    class nU {
      constructor(UU) {
        this.capacity = UU, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
        const uU = Math.max(1, UU);
        this.records = new Float32Array(uU * pU.i), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(uU).fill(-1 / 0)
      }
      restart() {
        this.cursor = 0, this.highWater = 0
      }
      clear() {
        this.deaths.fill(-1 / 0), this.restart(), this.uploadFrom = -1, this.wrapTo = 0
      }
      freeSlot(UU) {
        const uU = this.capacity;
        for (let FU = 0; FU < uU; FU++) {
          const FU = this.cursor;
          if (this.cursor = FU + 1 === uU ? 0 : FU + 1, this.deaths[FU] <= UU) return FU
        }
        return -1
      }
      written(UU, uU) {
        this.deaths[UU] = uU, UU >= this.highWater && (this.highWater = UU + 1), this.uploadFrom < 0 ? (this.uploadFrom = UU, this.uploadTo = UU + 1) : UU >= this.uploadFrom && 0 === this.wrapTo ? this.uploadTo = Math.max(this.uploadTo, UU + 1) : this.wrapTo = Math.max(this.wrapTo, UU + 1)
      }
      shiftTimes(UU) {
        const uU = this.records,
          FU = this.highWater * pU.i;
        for (let tU = pU.j.time; tU < FU; tU += pU.i) uU[tU] -= UU;
        this.highWater > 0 && (this.uploadFrom = 0, this.uploadTo = this.highWater, this.wrapTo = 0)
      }
      takeUploads(UU) {
        this.uploadFrom >= 0 && (UU(this.uploadFrom, this.uploadTo), this.wrapTo > 0 && UU(0, this.wrapTo)), this.uploadFrom = -1, this.wrapTo = 0
      }
      liveCount(UU) {
        let uU = 0;
        for (let FU = 0; FU < this.highWater; FU++) this.deaths[FU] > UU && uU++;
        return uU
      }
      drawCount() {
        return this.highWater
      }
      drawStart() {
        return this.cursor < this.highWater ? this.cursor : 0
      }
    }
    var NU = FU(40512),
      dU = FU(42080),
      AU = FU(42088),
      oU = FU(42094);
    class WU {
      constructor() {
        this.particleEmitterType = new AU.b, this.texture = null, this.blendMode = oU.d, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = .01, this.gravity = aU.tL.Zero(), this.worldOffset = new aU.tL(0, 0, 0), this.color1 = new NU.d(1, 1, 1, 1), this.color2 = new NU.d(1, 1, 1, 1), this.colorDead = new NU.d(0, 0, 0, 1), this.useRampGradients = !1, this.disposeOnStop = !1, this.colorGradients = null, this.velocityGradients = null, this.colorRemapGradients = null, this.rampGradients = null
      }
      get direction1() {
        var UU;
        return null !== (UU = KU(this).direction1) && void 0 !== UU ? UU : aU.tL.Zero()
      }
      set direction1(UU) {
        const uU = KU(this);
        uU.direction1 && (uU.direction1 = UU)
      }
      get direction2() {
        var UU;
        return null !== (UU = KU(this).direction2) && void 0 !== UU ? UU : aU.tL.Zero()
      }
      set direction2(UU) {
        const uU = KU(this);
        uU.direction2 && (uU.direction2 = UU)
      }
      get minEmitBox() {
        var UU;
        return null !== (UU = KU(this).minEmitBox) && void 0 !== UU ? UU : aU.tL.Zero()
      }
      set minEmitBox(UU) {
        const uU = KU(this);
        uU.minEmitBox && (uU.minEmitBox = UU)
      }
      get maxEmitBox() {
        var UU;
        return null !== (UU = KU(this).maxEmitBox) && void 0 !== UU ? UU : aU.tL.Zero()
      }
      set maxEmitBox(UU) {
        const uU = KU(this);
        uU.maxEmitBox && (uU.maxEmitBox = UU)
      }
      createBoxEmitter(UU, uU, FU, tU) {
        const aU = new AU.b;
        return this.particleEmitterType = aU, aU.direction1 = UU, aU.direction2 = uU, aU.minEmitBox = FU, aU.maxEmitBox = tU, aU
      }
      addColorGradient(UU, uU, FU) {
        return this.colorGradients ??= [], this.colorGradients.push(new dU.c(UU, uU, FU)), this.colorGradients.sort(xU), this
      }
      removeColorGradient(UU) {
        return LU(this.colorGradients, UU), this
      }
      getColorGradients() {
        return this.colorGradients
      }
      addVelocityGradient(UU, uU, FU) {
        return this.velocityGradients ??= [], this.velocityGradients.push(new dU.k(UU, uU, FU)), this.velocityGradients.sort(xU), this
      }
      getVelocityGradients() {
        return this.velocityGradients
      }
      addColorRemapGradient(UU, uU, FU) {
        return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new dU.k(UU, uU, FU)), this.colorRemapGradients.sort(xU), this
      }
      getColorRemapGradients() {
        return this.colorRemapGradients
      }
      addRampGradient(UU, uU) {
        return this.rampGradients ??= [], this.rampGradients.push(new dU.g(UU, uU)), this.rampGradients.sort(xU), this
      }
      removeRampGradient(UU) {
        return LU(this.rampGradients, UU), this
      }
      getRampGradients() {
        return this.rampGradients
      }
    }

    function KU(UU) {
      return UU.particleEmitterType
    }

    function xU(UU, uU) {
      return UU.gradient < uU.gradient ? -1 : UU.gradient > uU.gradient ? 1 : 0
    }

    function LU(UU, uU) {
      const FU = UU ? UU.findIndex((UU => UU.gradient === uU)) : -1;
      FU >= 0 && UU.splice(FU, 1)
    }
    class eU extends WU {
      constructor(UU, uU, FU) {
        super(), this.name = UU, this.host = FU, this.onDispose = bU, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = aU.tL.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 / 0, this.newPartsExcess = 0, this.started = !1, this.stopped = !1, this.alive = !1, this.Rx = !1, this.emitterMatrix = new aU.Matrix, this.inverseEmitterMatrix = new aU.Matrix, this.spawned = {
          position: new aU.tL,
          direction: new aU.tL
        }, this.ring = new nU(uU)
      }
      get emitter() {
        return this.emitterValue
      }
      set emitter(UU) {
        var uU;
        null === (uU = this.emitterDisposed) || void 0 === uU || uU.remove(), this.emitterDisposed = null, this.emitterValue = UU, UU && vU(UU) && (this.emitterDisposed = UU.EY.add((() => {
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
        return !this.Rx && null !== this.emitterValue && this.host.canDraw(this)
      }
      dispose() {
        var UU;
        let uU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this.Rx || (this.Rx = !0, null === (UU = this.emitterDisposed) || void 0 === UU || UU.remove(), this.emitterDisposed = null, uU && ((0, gU.G)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
      }
      reset() {
        this.liveUntil = -1 / 0, this.alive = !1, this.ring.clear()
      }
      getActiveCount() {
        return this.ring.liveCount(this.time)
      }
      animateIfActive(UU) {
        const uU = this.emitter;
        return !!uU && !(vU(uU) && !uU.isEnabled()) && this.animate(UU)
      }
      animate(UU) {
        if (!this.started) return !1;
        if (!this.isReady()) return this.endIfSpent(), !1;
        const uU = this.updateSpeed * UU;
        let FU;
        return this.manualEmitCount > -1 ? (FU = this.manualEmitCount, this.newPartsExcess = 0, this.manualEmitCount = 0) : (FU = this.emitRate * uU | 0, this.newPartsExcess += this.emitRate * uU - FU), this.newPartsExcess > 1 && (FU += this.newPartsExcess | 0, this.newPartsExcess -= this.newPartsExcess | 0), this.stopped && (FU = 0), this.alive = this.liveUntil > this.time, this.time += uU, this.time - this.epoch > 4096 && (this.ring.shiftTimes(this.time - this.epoch), this.epoch = this.time), FU > 0 && this.spawn(FU), !(this.stopped && !this.alive && this.end()) && (0 === this.manualEmitCount && this.disposeOnStop && (this.stopped = !0), !0)
      }
      endIfSpent() {
        this.started && this.stopped && !this.Rx && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
      }
      end() {
        var UU;
        return this.started = !1, null === (UU = this.onAnimationEnd) || void 0 === UU || UU.call(this), !!this.Rx || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
      }
      hasLiveParticles() {
        return this.liveUntil > this.time
      }
      drawOffset(UU, uU) {
        UU[uU] = this.anchor[0] + this.shift[0] + this.worldOffset.x, UU[uU + 1] = this.anchor[1] + this.shift[1] + this.worldOffset.y, UU[uU + 2] = this.anchor[2] + this.shift[2] + this.worldOffset.z
      }
      drawTime() {
        return this.time - this.epoch
      }
      fFU(UU, uU) {
        this.emitterValue && vU(this.emitterValue) ? (this.shift[0] -= UU[0], this.shift[1] -= UU[1], this.shift[2] -= UU[2]) : this.worldOffset.set(-uU[0], -uU[1], -uU[2])
      }
      spawn(UU) {
        var uU, FU;
        const gU = this.emitterValue,
          nU = vU(gU) ? gU.getWorldMatrix() : aU.Matrix.TranslationToRef(gU.x, gU.y, gU.z, this.emitterMatrix);
        nU.invertToRef(this.inverseEmitterMatrix);
        const {
          position: NU,
          direction: dU
        } = this.spawned, AU = this.spawned, oU = this.ring, WU = this.liveUntil <= this.time;
        WU && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, oU.restart());
        const {
          records: KU,
          recordBits: xU
        } = oU, LU = pU.j, eU = null === (uU = this.getColorGradients()) || void 0 === uU ? void 0 : uU[0], bU = eU ? eU.color1 : this.color1, qU = eU ? null !== (FU = eU.color2) && void 0 !== FU ? FU : eU.color1 : this.color2;
        for (let aU = 0; aU < UU; aU++) {
          const UU = oU.freeSlot(this.time);
          if (UU < 0) break;
          const uU = (0, tU.RandomRange)(this.minLifeTime, this.maxLifeTime),
            FU = (0, tU.RandomRange)(this.minEmitPower, this.maxEmitPower);
          this.particleEmitterType.startPositionFunction(nU, NU, AU, !1), this.particleEmitterType.startDirectionFunction(nU, dU, AU, !1, this.inverseEmitterMatrix), 0 === FU ? dU.set(0, 0, 0) : dU.scaleInPlace(FU);
          const gU = (0, tU.RandomRange)(this.minSize, this.maxSize);
          WU && 0 === aU && (this.anchor[0] = NU.x, this.anchor[1] = NU.y, this.anchor[2] = NU.z);
          const eU = UU * pU.i;
          KU[eU + LU.position] = NU.x - this.anchor[0] - this.shift[0], KU[eU + LU.position + 1] = NU.y - this.anchor[1] - this.shift[1], KU[eU + LU.position + 2] = NU.z - this.anchor[2] - this.shift[2], KU[eU + LU.time] = this.time - this.epoch, KU[eU + LU.direction] = dU.x, KU[eU + LU.direction + 1] = dU.y, KU[eU + LU.direction + 2] = dU.z, KU[eU + LU.lifeTime] = uU, KU[eU + LU.size] = gU, xU[eU + LU.seed] = 4294967296 * Math.random() >>> 0;
          const CU = Math.random();
          KU[eU + LU.colour] = bU.r + (qU.r - bU.r) * CU, KU[eU + LU.colour + 1] = bU.g + (qU.g - bU.g) * CU, KU[eU + LU.colour + 2] = bU.b + (qU.b - bU.b) * CU, KU[eU + LU.colour + 3] = bU.a + (qU.a - bU.a) * CU;
          const vU = this.time + uU;
          vU > this.liveUntil && (this.liveUntil = vU), oU.written(UU, vU)
        }
      }
    }

    function bU() {}
    const qU = 5;

    function CU(UU, uU) {
      const FU = [];
      let tU = 0;
      for (const aU of UU) aU.isReady() || (tU++, FU.length < qU && FU.push(`${uU} particle system ${aU.name}`));
      return tU > FU.length && FU.push(`${tU-FU.length} more ${uU} particle systems`), FU
    }

    function vU(UU) {
      return void 0 !== UU.position
    }
  },
  56688: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => eU,
      f: () => nU,
      j: () => pU,
      k: () => dU
    });
    var tU = FU(40512),
      aU = FU(42080),
      gU = FU(42078);

    function pU(UU, uU, FU, tU) {
      const aU = gU.w;
      uU.fill(0), UU.gravity.toArray(uU, aU.gravity), UU.colorDead.toArray(uU, aU.colorDead), FU[aU.ramp] = UU.useRampGradients ? 1 : 0;
      const pU = UU.getColorGradients(),
        nU = WU(UU, pU, "colour", tU);
      FU[aU.colorCount] = nU;
      for (let gU = 0; gU < nU; gU++) {
        var NU;
        const UU = pU[KU(pU, gU)];
        uU[aU.colorPositions + gU] = UU.gradient, UU.color1.toArray(uU, aU.color1 + 4 * gU), (null !== (NU = UU.color2) && void 0 !== NU ? NU : UU.color1).toArray(uU, aU.color2 + 4 * gU)
      }
      const dU = UU.getVelocityGradients(),
        AU = WU(UU, dU, "Re", tU);
      FU[aU.velocityCount] = AU;
      for (let gU = 0; gU < AU; gU++) qU(uU, aU.Re + 4 * gU, dU[KU(dU, gU)]);
      const oU = UU.useRampGradients ? UU.getColorRemapGradients() : null,
        xU = WU(UU, oU, "colour remap", tU);
      FU[aU.remapCount] = xU;
      for (let gU = 0; gU < xU; gU++) qU(uU, aU.remap + 4 * gU, oU[KU(oU, gU)])
    }

    function nU() {
      return {
        key: [],
        texels: new Uint8Array(4 * gU.k)
      }
    }
    const NU = [];

    function dU(UU, uU) {
      return AU(UU, NU), !bU(NU, uU.key) && (uU.key.length = 0, uU.key.push(...NU), uU.key.length > 0 && function(UU, uU) {
        for (let FU = 0; FU < gU.k; FU++) aU.m.GetCurrentGradient(FU / gU.k, UU, ((UU, uU, FU) => {
          tU.Color3.LerpToRef(UU.color, uU.color, FU, oU)
        })), uU[4 * FU] = 255 * oU.r, uU[4 * FU + 1] = 255 * oU.g, uU[4 * FU + 2] = 255 * oU.b, uU[4 * FU + 3] = 255
      }(UU.getRampGradients(), uU.texels), !0)
    }

    function AU(UU, uU) {
      uU.length = 0;
      const FU = UU.useRampGradients ? UU.getRampGradients() : null;
      if (null !== FU && void 0 !== FU && FU.length) {
        uU.push(FU.length);
        for (const UU of FU) uU.push(UU.gradient, UU.color.r, UU.color.g, UU.color.b)
      }
    }
    const oU = new tU.Color3;

    function WU(UU, uU, FU, tU) {
      return uU ? uU.length > gU.e ? (tU(`particleStops:${FU}`, `GPU particles use the first 2 and last ${gU.e-2} of more than ${gU.e} ${FU} gradient stops (${UU.name})`), gU.e) : uU.length : 0
    }

    function KU(UU, uU) {
      return uU < 2 || UU.length <= gU.e ? uU : UU.length - gU.e + uU
    }
    const xU = new Float32Array(gU.o),
      LU = new Uint32Array(xU.buffer);

    function eU(UU, uU, FU) {
      return pU(UU, xU, LU, FU), uU && bU(LU, uU) ? null : LU.slice()
    }

    function bU(UU, uU) {
      if (UU.length !== uU.length) return !1;
      for (let FU = 0; FU < UU.length; FU++)
        if (UU[FU] !== uU[FU]) return !1;
      return !0
    }

    function qU(UU, uU, FU) {
      var tU;
      UU[uU] = FU.gradient, UU[uU + 1] = FU.factor1, UU[uU + 2] = null !== (tU = FU.factor2) && void 0 !== tU ? tU : FU.factor1
    }
  },
  44905: (UU, uU, FU) => {
    function tU(UU, uU, FU) {
      const tU = uU * uU * 4,
        aU = UU[0].layers,
        gU = aU * (UU.length - 1) + UU[UU.length - 1].layers,
        pU = new Uint8Array(gU * tU);
      UU.forEach(((uU, FU) => {
        const gU = FU + 1 < UU.length ? Math.min(uU.layers, aU) : uU.layers;
        pU.set(new Uint8Array(uU.pixels.buffer, uU.pixels.byteOffset, gU * tU), FU * aU * tU)
      }));
      const nU = Math.max(1, Math.min(gU, FU || gU));
      if (nU === gU) return [{
        pixels: pU,
        layers: gU
      }];
      const NU = [];
      for (let dU = 0; dU < gU; dU += nU) {
        const UU = Math.min(gU, dU + nU);
        NU.push({
          pixels: pU.slice(dU * tU, UU * tU),
          layers: UU - dU
        })
      }
      return NU
    }
    FU.d(uU, {
      c: () => tU,
      d: () => gU
    });
    const aU = new WeakMap;

    function gU(UU, uU, FU) {
      var tU, gU;
      const pU = null !== (tU = aU.get(UU)) && void 0 !== tU ? tU : new Map;
      aU.set(UU, pU);
      const nU = null !== (gU = pU.get(uU[0])) && void 0 !== gU ? gU : [];
      pU.set(uU[0], nU);
      const NU = nU.find((UU => UU.urls.length === uU.length && UU.urls.every(((UU, FU) => UU === uU[FU]))));
      if (NU) return NU.built;
      const dU = {
        urls: [...uU],
        built: FU()
      };
      return nU.push(dU), dU.built.catch((() => {
        nU.splice(nU.indexOf(dU), 1)
      })), dU.built
    }
  },
  42094: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => gU,
      d: () => aU,
      f: () => NU,
      h: () => oU
    });
    var tU = FU(40504);
    const aU = 0,
      gU = 3,
      pU = 4,
      nU = new Map([
        [aU, tU.c.ALPHA_ONEONE],
        [1, tU.c.ALPHA_COMBINE],
        [2, tU.c.ALPHA_ADD],
        [gU, tU.c.ALPHA_MULTIPLY],
        [-1, tU.c.ALPHA_SUBTRACT]
      ]);

    function NU(UU) {
      var uU;
      return null !== (uU = nU.get(UU)) && void 0 !== uU ? uU : UU
    }
    const dU = [gU, 2],
      AU = new Map;

    function oU(UU) {
      if (UU === pU) return dU;
      let uU = AU.get(UU);
      return uU || (uU = [UU], AU.set(UU, uU)), uU
    }
  },
  56686: (UU, uU, FU) => {
    function tU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const uU = new Set;
      return (FU, tU) => {
        uU.has(FU) || (uU.add(FU), console.warn(UU + tU))
      }
    }
    FU.d(uU, {
      e: () => tU
    })
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);