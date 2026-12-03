export const id = 0;
export const ids = [0];
export const modules = {
  44734: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      CapeMaterialPlugin: () => bI,
      HueTintMaterialPlugin: () => xI,
      LifeformMaterialPlugin: () => SI,
      OverlayMaterialPlugin: () => HI
    });
    var WI = sI(44741),
      QI = sI(41184);
    class TI extends((0, WI.c)(QI.d)) {}(0, WI.d)(QI.d, TI);
    var eI = sI(40474);
    class gI extends((0, WI.c)(eI.h)) {}(0, WI.d)(eI.h, gI);
    var MI = sI(41020);
    class OI extends((0, WI.c)(MI.i)) {}(0, WI.d)(MI.i, OI);
    var lI = sI(40496),
      AI = sI(43904),
      cI = sI(40494);
    class zI extends((0, WI.c)(cI.e)) {
      constructor(II, RI, sI) {
        super(II, RI, sI), (0, lI.f)(II)
      }
      dispose(II) {
        (0, lI.i)(this._material), super.dispose(II)
      }
    }(0, WI.d)(cI.e, zI), (0, cI.h)({
      disableUnusedSpecularTerm: WI.b,
      isLightingDisabled: II => II instanceof AI.StandardMaterial && II.disableLighting
    });
    var JI = sI(41921);
    class qI extends((0, WI.c)(JI.i)) {}(0, WI.d)(JI.i, qI);
    var XI = sI(42014),
      wI = sI(40363),
      EI = sI(41311),
      kI = sI(40490);
    class bI extends((0, WI.c)(XI.e)) {}(0, WI.d)(XI.e, bI);
    class xI extends((0, WI.c)(wI.d)) {}(0, WI.d)(wI.d, xI);
    class SI extends((0, WI.c)(EI.l)) {}(0, WI.d)(EI.l, SI);
    class HI extends((0, WI.c)(kI.d)) {}(0, WI.d)(kI.d, HI)
  },
  56450: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      addBabylonLights: () => rR,
      createSceneParticleSystem: () => ZR,
      default: () => CR
    });
    var WI = sI(56458),
      QI = (sI(43599), sI(44729), sI(44127), sI(56465)),
      TI = sI(40346),
      eI = sI(40238),
      gI = sI(56470),
      MI = sI(56474),
      OI = sI(40430),
      lI = (sI(44741), sI(56486)),
      AI = sI(56480),
      cI = sI(41945),
      zI = sI(56492),
      JI = sI(43483),
      qI = sI(41934);
    const XI = "gpuParticles",
      wI = "gpuParticlesSummed",
      EI = qI.s,
      kI = II => II / 4,
      bI = (II, RI, sI, WI) => Array.from({
        length: RI
      }, ((QI, TI) => `(${((II,RI,sI)=>0===RI?`${II} < 1`:RI===sI-1?`${II} >= ${RI}`:`${II} == ${RI}`)(II,TI,RI)} ? ${sI(TI)} : ${WI})`)).join("\n\t\t+ "),
      xI = (II, RI, sI) => `vec4 ${II}(int i) {\n\treturn ${bI("i",sI,(II=>`gpuParticleSystem[${RI+II}]`),"vec4(0.0)")};\n}\n`,
      SI = `\n${xI("colorPositionsAt",kI(EI.colorPositions),qI.c/4)}\n${xI("color1At",kI(EI.color1),qI.c)}\n${xI("color2At",kI(EI.color2),qI.c)}\n${xI("velocityAt",kI(EI.qX),qI.c)}\n${xI("remapStopAt",kI(EI.remap),qI.c)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${bI("j",4,(II=>`v[${II}]`),"0.0")};\n}\n`,
      HI = (II, RI, sI, WI) => II ? `${sI}(${WI})` : `gpuParticleSystem[${RI} + ${WI}]`,
      pI = II => `gpuParticleSystem[${II>>2}].${"xyzw"[3&II]}`,
      vI = II => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${qI.c}\n#define COLOR_POSITIONS ${kI(EI.colorPositions)}\n#define COLOR1 ${kI(EI.color1)}\n#define COLOR2 ${kI(EI.color2)}\n#define VELOCITY ${kI(EI.qX)}\n#define REMAP ${kI(EI.remap)}\n#define RECORDS_PER_ROW ${qI.m}\n\nuniform mat4 gpuParticleView;\nuniform mat4 gpuParticleProjection;\nuniform vec4 gpuParticleSystem[${qI.o/4}];\n// The records' frame offset and the system's clock; the slot drawn first (the oldest) and the slots in use.\nuniform vec4 gpuParticleFrame;\nuniform vec2 gpuParticleRange;\nuniform usampler2D gpuParticleRecords;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvec3 gravity() { return vec3(${pI(EI.gravity)}, ${pI(EI.gravity+1)}, ${pI(EI.gravity+2)}); }\nint colorCount() { return int(${pI(EI.colorCount)}); }\nvec4 colorDead() { return gpuParticleSystem[${kI(EI.colorDead)}]; }\nint velocityCount() { return int(${pI(EI.velocityCount)}); }\nint remapCount() { return int(${pI(EI.remapCount)}); }\n${II?SI:""}\nuint hash(uint v) {\n\tuint state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tuint top = state >> 28u;\n\tuint bits0 = state >> 4u;\n\tuint bits1 = (top & 1u) != 0u ? bits0 >> 1u : bits0;\n\tuint bits2 = (top & 2u) != 0u ? bits1 >> 2u : bits1;\n\tuint bits3 = (top & 4u) != 0u ? bits2 >> 4u : bits2;\n\tuint word = (((top & 8u) != 0u ? bits3 >> 8u : bits3) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfloat random(uint seed, int stop) {\n\treturn float(hash(seed ^ (uint(stop) * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfloat colourPosition(int i) {\n\treturn ${II?"componentAt(colorPositionsAt(i / 4), i % 4)":"gpuParticleSystem[COLOR_POSITIONS + i / 4][i % 4]"};\n}\n\nvec4 stopColour(int i, uint seed) {\n\treturn mix(${HI(II,"COLOR1","color1At","i")}, ${HI(II,"COLOR2","color2At","i")}, random(seed, i));\n}\n\nfloat velocityFactor(int i, uint seed) {\n\tvec4 stop = ${HI(II,"VELOCITY","velocityAt","i")};\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\nvec4 colourAt(vec4 colour0, float age, float ratio, uint seed) {\n\tint n = colorCount();\n\tvec4 colour;\n\tif (n == 0) {\n\t\tcolour = mix(colour0, colorDead(), ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0, seed);\n\t} else if (ratio < colourPosition(0)) {\n\t\tcolour = stopColour(min(1, n - 1), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1, seed);\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tfloat a = colourPosition(i);\n\t\t\tfloat b = colourPosition(i + 1);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tfloat scale = b > a ? (ratio - a) / (b - a) : 0.0;\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\nvec3 travel(float alpha, float beta, vec3 d, vec3 g, float s0, float s1) {\n\tfloat ds = s1 - s0;\n\tfloat ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tfloat ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\nvec3 displacement(vec3 d, float age, float life, uint seed) {\n\tvec3 g = gravity();\n\tint n = velocityCount();\n\tif (n == 0) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvec3 total = vec3(0.0);\n\tfloat beforeFirst = min(age, gpuParticleSystem[VELOCITY].x * life);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1, n - 1), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (int i = 0; i + 1 < n; i++) {\n\t\tfloat a = ${HI(II,"VELOCITY","velocityAt","i")}.x * life;\n\t\tfloat b = ${HI(II,"VELOCITY","velocityAt","i + 1")}.x * life;\n\t\tfloat lo = max(a, 0.0);\n\t\tfloat hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tfloat fa = velocityFactor(i, seed);\n\t\t\tfloat beta = (velocityFactor(i + 1, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tfloat afterLast = max(${HI(II,"VELOCITY","velocityAt","n - 1")}.x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\nvec4 remapAt(float age, float ratio) {\n\tint n = remapCount();\n\tif (n == 0 || age == 0.0) {\n\t\treturn vec4(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvec2 stop = ${HI(II,"REMAP","remapStopAt","n - 1")}.yz;\n\tif (ratio < gpuParticleSystem[REMAP].x) {\n\t\tstop = gpuParticleSystem[REMAP].yz;\n\t} else {\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tvec4 a = ${HI(II,"REMAP","remapStopAt","i")};\n\t\t\tvec4 b = ${HI(II,"REMAP","remapStopAt","i + 1")};\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, b.x > a.x ? (ratio - a.x) / (b.x - a.x) : 0.0);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\nvoid main(void) {\n\t// No division by a variable: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 is suspected of dividing by a uniform wrongly\n\tint count = int(gpuParticleRange.y);\n\tint unwrapped = int(gpuParticleRange.x) + gl_InstanceID;\n\t// One wrap, as start < count and the draw's instances are count (gpuParticleRing.ts)\n\tint slot = unwrapped >= count ? unwrapped - count : unwrapped;\n\tivec2 at = ivec2((slot % RECORDS_PER_ROW) * 4, slot / RECORDS_PER_ROW);\n\tvec4 spawn = uintBitsToFloat(texelFetch(gpuParticleRecords, at, 0));\n\tvec4 velocity = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(1, 0), 0));\n\tuvec4 sizeSeed = texelFetch(gpuParticleRecords, at + ivec2(2, 0), 0);\n\tvec4 colour0 = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(3, 0), 0));\n\tfloat age = gpuParticleFrame.w - spawn.w;\n\tfloat life = velocity.w;\n\t// The strip's corners: (0, 0), (1, 0), (0, 1), (1, 1).\n\tvec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));\n\tvUV = corner;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tgl_Position = vec4(0.0, 0.0, 2.0, 1.0);\n\t\tvColor = vec4(0.0);\n\t\tvRemap = vec4(0.0, 1.0, 0.0, 1.0);\n\t\treturn;\n\t}\n\tfloat ratio = age / life;\n\tuint seed = sizeSeed.y;\n\tvec3 centre = gpuParticleFrame.xyz + spawn.xyz + displacement(velocity.xyz, age, life, seed);\n\t// particles.vertex's billboard: the corner offset in view space.\n\tvec3 viewPos = (gpuParticleView * vec4(centre, 1.0)).xyz + vec3((corner - 0.5) * uintBitsToFloat(sizeSeed.x), 0.0);\n\tgl_Position = gpuParticleProjection * vec4(viewPos, 1.0);\n\tvColor = colourAt(colour0, age, ratio, seed);\n\tvRemap = remapAt(age, ratio);\n}\n`,
      KI = "\nprecision highp float;\n\nuniform sampler2D gpuParticleTexture;\nuniform sampler2D gpuParticleRampTexture;\nuniform float gpuParticleRamp;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvoid main(void) {\n\tvec4 textureColour = texture2D(gpuParticleTexture, vUV);\n\tvec4 colour = textureColour * vColor;\n\tif (gpuParticleRamp != 0.0) {\n\t\tfloat alpha = colour.a;\n\t\tfloat index = clamp((alpha - vRemap.x) / vRemap.y, 0.0, 1.0);\n\t\tvec4 rampColour = texture2D(gpuParticleRampTexture, vec2(1.0 - index, 0.0));\n\t\tcolour = vec4(colour.rgb * rampColour.rgb, clamp((alpha * rampColour.a - vRemap.z) / vRemap.w, 0.0, 1.0));\n\t}\n#ifdef MULTIPLY_PASS\n\t// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\n\tfloat sourceAlpha = vColor.a * textureColour.a;\n\tcolour.rgb = colour.rgb * sourceAlpha + vec3(1.0 - sourceAlpha);\n#endif\n\tgl_FragColor = colour;\n}\n";
    JI.d.ShadersStore[`${XI}VertexShader`] = vI(!1), JI.d.ShadersStore[`${XI}PixelShader`] = KI, JI.d.ShadersStore[`${wI}VertexShader`] = vI(!0), JI.d.ShadersStore[`${wI}PixelShader`] = KI;
    const rI = ["gpuParticleView", "gpuParticleProjection", "gpuParticleSystem", "gpuParticleFrame", "gpuParticleRange", "gpuParticleRamp"],
      dI = ["gpuParticleTexture", "gpuParticleRampTexture", "gpuParticleRecords"];
    var jI = sI(41929),
      nI = sI(56501);
    class ZI extends jI.d {
      constructor(II, RI, sI, WI) {
        super(II, RI, sI), this.renderer = sI, this.Uq = WI, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(qI.o), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.rampTexels = (0, nI.g)(), this.engine = void 0, this.animatedFrame = -1, this.uploadSlots = (II, RI) => {
          const {
            engine: sI
          } = this, WI = sI._gl;
          sI._bindTextureDirectly(WI.TEXTURE_2D, this.records, !0), sI._unpackFlipY(!1);
          const QI = this.ring.recordBits;
          for (let TI = II; TI < RI;) {
            const II = Math.floor(TI / qI.m),
              sI = Math.min(RI, (II + 1) * qI.m);
            WI.texSubImage2D(WI.TEXTURE_2D, 0, TI % qI.m * 4, II, 4 * (sI - TI), 1, WI.RGBA_INTEGER, WI.UNSIGNED_INT, QI, TI * qI.d), TI = sI
          }
          sI._bindTextureDirectly(WI.TEXTURE_2D, null)
        }, this.id = II;
        const QI = WI.iJ();
        this.engine = QI;
        const TI = Math.max(1, RI),
          eI = Math.min(TI, qI.m);
        this.records = QI.createRawTexture(null, 4 * eI, Math.ceil(TI / eI), lI.b.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, lI.b.TEXTURE_NEAREST_SAMPLINGMODE, null, lI.b.TEXTURETYPE_UNSIGNED_INTEGER)
      }
      animate() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.Uq.getAnimationRatio() || 1;
        const RI = this.Uq.getFrameId();
        if (RI === this.animatedFrame) return !1;
        const sI = super.animate(II);
        return sI && (this.animatedFrame = RI, this.ring.takeUploads(this.uploadSlots)), sI
      }
      render() {
        return this.renderer.render(this)
      }
      rebuild() {}
      clone() {
        return null
      }
      prepareDraw(II) {
        (0, nI.i)(this, this.uniforms, this.uniformBits, II);
        for (const sI of qI.q) this.uniforms[sI] = this.uniformBits[sI];
        var RI;
        (0, nI.k)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (RI = this.ramp) || void 0 === RI || RI.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = AI.b.CreateRGBATexture(this.rampTexels.texels, qI.k, 1, this.Uq, !1, !1, lI.b.TEXTURE_NEAREST_SAMPLINGMODE))
      }
      releaseGl() {
        var II;
        this.records.dispose(), null === (II = this.ramp) || void 0 === II || II.dispose(), this.ramp = null
      }
    }
    const LI = "the context was lost before the programs linked";
    class CI {
      constructor(II, RI) {
        this.Uq = II, this.reportFailure = RI, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = XI, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32Array(4), this.warnOnce = (0, zI.d)(), this.engine = II.iJ(), this.whiteRamp = AI.b.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, II, !1, !1, lI.b.TEXTURE_NEAREST_SAMPLINGMODE);
        const sI = this.linkPair(XI),
          WI = null !== sI && sI !== LI ? this.linkPair(wI) : sI;
        null === WI && null !== sI ? (console.warn(`GPU particles link their fallback here: ${sI}`), this.reportFailure(sI, !0)) : null !== WI && this.fail(WI === LI ? LI : null !== sI && void 0 !== sI ? sI : WI)
      }
      iG(II, RI) {
        const sI = qI.m * this.engine.getCaps().maxTextureSize;
        RI > sI && this.warnOnce(`capacity:${II}`, `particle system ${II} holds ${sI} particles, not ${RI}: its records texture's limit`);
        const WI = new ZI(II, Math.min(RI, sI), this, this.Uq);
        return this.Uq.addParticleSystem(WI), WI
      }
      canDraw(II) {
        var RI, sI;
        if (this.failed || null === (RI = II.texture) || void 0 === RI || null === (sI = RI.mirror) || void 0 === sI || !sI.isReady()) return !1;
        for (const WI of (0, cI.j)(II.blendMode))
          if (!this.effectFor(WI).isReady()) return !1;
        return !0
      }
      disposeStopped(II) {
        this.Uq._toBeDisposed.push(II)
      }
      remove(II) {
        this.Uq.removeParticleSystem(II), II.releaseGl()
      }
      render(II) {
        var RI;
        if (!II.isReady() || !II.hasLiveParticles()) return 0;
        const {
          engine: sI,
          Uq: WI,
          frame: QI
        } = this;
        II.prepareDraw(this.warnOnce), II.drawOffset(QI, 0), QI[3] = II.drawTime();
        const TI = II.ring.drawStart(),
          eI = II.ring.drawCount(),
          gI = null !== (RI = II.ramp) && void 0 !== RI ? RI : this.whiteRamp;
        sI.setState(!1);
        for (const MI of (0, cI.j)(II.blendMode)) {
          const RI = this.effectFor(MI);
          sI.enableEffect(RI), RI.setTexture("gpuParticleTexture", II.texture.mirror), RI.setTexture("gpuParticleRampTexture", gI), RI._bindTexture("gpuParticleRecords", II.records), RI.setMatrix("gpuParticleView", WI.getViewMatrix()), RI.setMatrix("gpuParticleProjection", WI.getProjectionMatrix()), RI.setFloatArray4("gpuParticleSystem", II.uniforms), RI.setFloat4("gpuParticleFrame", QI[0], QI[1], QI[2], QI[3]), RI.setFloat2("gpuParticleRange", TI, eI), RI.setFloat("gpuParticleRamp", II.uniforms[qI.s.ramp]), sI.bindBuffers(this.vertexBuffers, null, RI), sI.setAlphaMode((0, cI.f)(MI)), sI.drawArraysType(lI.b.MATERIAL_TriangleStripDrawMode, 0, 4, eI), RI._bindTexture("gpuParticleRecords", null)
        }
        return sI.setAlphaMode(lI.b.ALPHA_DISABLE), eI
      }
      linkPair(II) {
        this.shader = II, this.pairFailure = null, this.linkingPair = !0;
        try {
          return this.effect = this.createEffect(II, ""), this.multiplyEffect = this.createEffect(II, "#define MULTIPLY_PASS"), this.awaitLink(this.effect), this.awaitLink(this.multiplyEffect), this.pairFailure
        } finally {
          this.linkingPair = !1
        }
      }
      awaitLink(II) {
        const RI = II.getPipelineContext(),
          sI = this.gl();
        sI && null === this.pairFailure && (!RI || RI.isParallelCompiled && !RI.program ? this.warnOnce("asyncProgram", "GPU particles: Babylon made a particle program asynchronously, so a failed link shows only after the first systems are made") : RI.isParallelCompiled && RI.program && (sI.getProgramParameter(RI.program, sI.LINK_STATUS) || this.programFailed(function(II, RI, sI) {
          if (II.isContextLost()) return LI;
          for (const [WI, QI] of [
              ["VERTEX SHADER", RI.vertexShader],
              ["FRAGMENT SHADER", RI.fragmentShader]
            ]) {
            const RI = QI && !II.getShaderParameter(QI, II.COMPILE_STATUS) ? II.getShaderInfoLog(QI) : null;
            if (RI) return `${WI} ${RI}`
          }
          return II.getProgramInfoLog(sI) || "a program did not link"
        }(sI, RI, RI.program))))
      }
      gl() {
        return this.engine._gl
      }
      effectFor(II) {
        return II === cI.b ? this.multiplyEffect : this.effect
      }
      createEffect(II, RI) {
        return this.engine.createEffect(II, [], rI, dI, RI, void 0, void 0, ((RI, sI) => {
          var WI;
          II === this.shader && this.programFailed(null !== (WI = this.gl()) && void 0 !== WI && WI.isContextLost() ? LI : function(II) {
            const RI = II.split("\n    at ")[0];
            return /^\S*@\S*:\d+:\d+/.test(RI) ? "a program failed, its log not in this browser's stack" : RI.replace(/^Error: /, "")
          }(sI))
        }))
      }
      programFailed(II) {
        this.linkingPair ? this.pairFailure ??= II : this.fail(II)
      }
      fail(II) {
        if (!this.failed) {
          this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${II}`), this.reportFailure(II, !1);
          for (const II of this.Uq.uZ.slice()) II instanceof ZI && II.disposeOnStop && II.dispose()
        }
      }
    }
    var FI = sI(43448);
    class iI extends FI.b {
      createEffect() {
        const II = super.createEffect(...arguments);
        return VI(II), mI.has(II) || (mI.add(II), II.onCompileObservable.add((() => {
          VI(II)
        }))), II
      }
    }
    const mI = new WeakSet;

    function VI(II) {
      II._vertexSourceCodeBeforeMigration = "", II._fragmentSourceCodeBeforeMigration = ""
    }
    var DI = sI(43839),
      BI = sI(44713),
      tI = sI(43569),
      fI = sI(43798),
      YI = sI(43791),
      UI = sI(43707),
      GI = sI(44789),
      uI = sI(40673),
      NI = sI(56508),
      aI = sI(56512),
      oI = sI(56521),
      PI = sI(43738),
      yI = sI(4613),
      hI = sI(40560),
      IR = sI(43954),
      RR = sI(40634),
      sR = sI(40580);

    function WR(II) {
      if (II.visibility < 1 || !II.isVisible || !II.isEnabled() || II.metadata[sR.f] || !II.isReady()) return !0;
      const RI = II.HZ;
      if (!RI || 0 === RI.length) return !0;
      for (let sI = 0; sI < RI.length; sI++) {
        const WI = RI[sI],
          QI = WI.tJ();
        if (!QI || !QI.isReadyForSubMesh(II, WI, !1)) return !0
      }
      return !1
    }
    class QR {
      constructor(II, RI) {
        this.dc = II, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, RI.onBeforeActiveMeshesEvaluationObservable.add((() => {
          this.armed = !0
        }))
      }
      xA(II) {
        var RI;
        const sI = this.armed;
        if (this.armed = !1, this.vis = null, !sI) return !1;
        this.culled = 0;
        const {
          dc: WI
        } = this, QI = null === (RI = WI.NK) || void 0 === RI ? void 0 : RI.visibility;
        if (!QI || !II || WI.dA.Qq) return !1;
        if (!(WI.FA.oMI[0] >= RR.c)) return !1;
        const TI = II.getProjectionMatrix().m;
        if (0 !== TI[15]) return !1;
        const eI = WI.uc,
          gI = II.globalPosition,
          MI = this.eye;
        return MI[0] = gI.x + eI[0], MI[1] = gI.y + eI[1], MI[2] = gI.z + eI[2], !!QI.eyeClear(MI[0], MI[1], MI[2], II.minZ, TI, WI.FA) && (this.vis = QI, this.passable.clear(), this.count = 0, !0)
      }
      see(II, RI) {
        const sI = this.count++;
        if (sI === this.cellSlots.length) {
          const II = new Int32Array(2 * sI);
          II.set(this.cellSlots), this.cellSlots = II
        }
        this.cellSlots[sI] = RI, this.meshes[sI] = II
      }
      seeThrough(II) {
        this.passable.add(II)
      }
      finish(II, RI) {
        const {
          vis: sI,
          eye: WI,
          meshes: QI,
          count: TI,
          cellSlots: eI
        } = this, {
          FA: gI
        } = this.dc, [MI, OI] = gI.oMI, lI = null !== sI && sI.update(WI[0], WI[1], WI[2], gI.bA, MI, OI, this.passable);
        let AI = 0;
        for (let cI = 0; cI < TI; cI++) {
          const WI = QI[cI];
          if (lI) {
            const II = 3 * eI[cI];
            if (II >= 0 && !sI.isDrawn(RI[II], RI[II + 1], RI[II + 2])) {
              AI++;
              continue
            }
          }
          PI.g.prototype.push.call(II, WI)
        }
        QI.fill(null, 0, TI), this.count = 0, this.vis = null, this.culled = AI
      }
    }
    var TR = sI(40616),
      eR = sI(40573),
      gR = sI(43932),
      MR = sI(56528),
      OR = sI(43939),
      lR = sI(43859);
    let AR = 1;
    const cR = new WeakSet;

    function zR() {
      return AR
    }

    function JR() {
      AR = AR >= 1073741823 ? 1 : AR + 1
    }

    function qR(II) {
      const RI = II.metadata;
      if (!RI || !0 !== RI[hI.o]) return;
      const sI = RI[hI.s],
        WI = null === sI || void 0 === sI ? void 0 : sI._noaStamps;
      if (!sI || !WI) return;
      const QI = sI.entries.indexOf(II);
      QI >= 0 && (WI[QI] = 0)
    }

    function XR(II) {
      const RI = II.HZ;
      for (let sI = 0; sI < RI.length; sI++) {
        const II = RI[sI].tJ();
        if (II && !II.isFrozen) return !1
      }
      for (let sI = 0; sI < RI.length; sI++) {
        const II = RI[sI].tJ();
        II && cR.add(II)
      }
      return !0
    }
    let wR = !1;
    const ER = new WeakSet;

    function kR(II, RI) {
      const sI = II[RI];
      if ("function" !== typeof sI) throw new Error(`terrainDrawState: Babylon has no ${RI} to hook`);
      return sI
    }

    function bR(II, RI, sI, WI, QI) {
      const TI = sI.FA.bA,
        eI = new Map;
      let gI = 0;
      const MI = new QR(sI, II),
        OI = new TR.c(TI, II.iJ());
      ! function(II) {
        if (ER.has(II) || (ER.add(II), II.onContextLostObservable.add(JR), II.FJ.add(JR)), wR) return;
        wR = !0;
        const RI = MR.e.prototype,
          sI = kR(RI, "_markSubMeshesAsDirty");
        Object.assign(RI, {
          _markSubMeshesAsDirty(II) {
            sI.call(this, II), qR(this)
          }
        });
        const WI = kR(lR.d.prototype, "_syncParentEnabledState");
        Object.assign(lR.d.prototype, {
          _syncParentEnabledState() {
            WI.call(this), qR(this)
          }
        });
        const QI = kR(OR.b.prototype, "resetDrawCache");
        OR.b.prototype.resetDrawCache = function(II, RI) {
          QI.call(this, II, RI), qR(this.getMesh())
        };
        const TI = gR.d.prototype,
          eI = kR(TI, "markDirty");
        TI.markDirty = function(II) {
          eI.call(this, II), cR.has(this) && JR()
        };
        const gI = kR(TI, "_markAllSubMeshesAsDirty");
        Object.assign(TI, {
          _markAllSubMeshesAsDirty(II) {
            gI.call(this, II), cR.has(this) && JR()
          }
        })
      }(II.iJ());
      let lI = new Float64Array(384),
        AI = new Int32Array(64),
        cI = new Uint8Array(64),
        zI = new Float64Array(64),
        JI = new Int32Array(192),
        qI = 0;
      const XI = [],
        wI = new Float64Array(24),
        EI = () => {
          const II = XI.pop();
          return void 0 !== II ? (AI[II] = 0, II) : (qI === AI.length && (lI = xR(lI, new Float64Array(2 * lI.length)), AI = xR(AI, new Int32Array(2 * AI.length)), cI = xR(cI, new Uint8Array(2 * cI.length)), zI = xR(zI, new Float64Array(2 * zI.length)), JI = xR(JI, new Int32Array(2 * JI.length))), qI++)
        },
        kI = II => {
          const RI = 6 * II._noaSlot,
            sI = II.QOI[0],
            WI = II.QOI[1];
          lI[RI] = sI.x, lI[RI + 1] = sI.y, lI[RI + 2] = sI.z, lI[RI + 3] = WI.x, lI[RI + 4] = WI.y, lI[RI + 5] = WI.z
        },
        bI = (II, RI, sI) => {
          if (!sI) return MI.see(II, -1), !1;
          const WI = WR(II);
          return WI && MI.seeThrough(zI[RI]), MI.see(II, RI), !WI
        };
      let xI = -1;
      return II.getActiveMeshCandidates = () => {
        const sI = II.frustumPlanes,
          WI = RI._selectionContent;
        WI.reset(), (sI => {
          const WI = II.frustumPlanes;
          gI = gI + 1 | 0 || 1;
          const QI = RI.blocks,
            TI = MI.xA(II.activeCamera),
            eI = TI && !0;
          if (eI) {
            const RI = II.iJ().currentRenderPassId;
            RI !== xI && (xI = RI, JR())
          }
          const OI = zR(),
            zI = eI && !1;
          QI.length > 0 && function(II, RI) {
            for (let sI = 0; sI < 6; sI++) {
              const WI = II[sI],
                QI = WI.normal;
              RI[4 * sI] = QI.x, RI[4 * sI + 1] = QI.y, RI[4 * sI + 2] = QI.z, RI[4 * sI + 3] = WI.d
            }
          }(WI, wI);
          const qI = lI,
            XI = AI,
            EI = cI;
          for (let II = 0; II < QI.length; II++) {
            const RI = QI[II];
            if (!IR.d.IsInFrustum(RI.QOI, WI)) continue;
            const lI = RI.entries;
            {
              const II = RI._noaSlots,
                WI = RI._noaStamps,
                QI = RI._noaTerrain;
              for (let RI = 0; RI < lI.length; RI++) {
                const AI = II[RI];
                if (XI[AI] !== gI && (XI[AI] = gI, EI[AI] = SR(qI, 6 * AI, wI) ? 1 : 0), 0 === EI[AI]) continue;
                const cI = lI[RI];
                if (eI && WI[RI] === OI) zI && 1 === QI[RI] && WR(cI) && 0, MI.see(cI, 1 === QI[RI] ? AI : -1);
                else if (eI) {
                  WI[RI] = OI;
                  const II = !0 === cI.metadata[eR.o];
                  QI[RI] = II ? 1 : 0;
                  const sI = bI(cI, AI, II);
                  !II || sI && XR(cI) || (WI[RI] = 0)
                } else TI ? bI(cI, AI, !0 === cI.metadata[eR.o]) : PI.g.prototype.push.call(sI, cI)
              }
              continue
            }
          }
          TI && MI.finish(sI, JI)
        })(WI), OI.apply(WI, II.activeCamera);
        const TI = RI.WOI;
        for (let II = 0; II < TI.length; II++) {
          const RI = TI[II];
          RI.isEnabled() && PI.g.prototype.push.call(WI, RI)
        }
        return QI(WI, sI), WI
      }, {
        TOI: () => MI.culled,
        MeI: (II, RI) => {
          const QI = Math.floor(RI[0] / TI),
            gI = Math.floor(RI[1] / TI),
            MI = Math.floor(RI[2] / TI),
            OI = `${QI}|${gI}|${MI}`;
          let lI = eI.get(OI);
          if (!lI) {
            const II = [0, 0, 0];
            sI.eQI([QI * TI - 1, gI * TI - 1, MI * TI - 1], null, II), lI = Object.assign(WI(II, TI + 2), {
              eOI: OI,
              gOI: 0,
              _selectionId: 0,
              _inFrustum: !1,
              _noaSlot: EI()
            }), kI(lI), zI[lI._noaSlot] = (0, yI.k)(QI, gI, MI), JI[3 * lI._noaSlot] = QI, JI[3 * lI._noaSlot + 1] = gI, JI[3 * lI._noaSlot + 2] = MI, eI.set(OI, lI)
          }
          lI.gOI++, II.metadata[hI.w] = lI
        },
        lG: II => {
          const RI = II.metadata[hI.w];
          RI && (RI.gOI--, RI.gOI <= 0 && (eI.delete(RI.eOI), XI.push(RI._noaSlot)), II.metadata[hI.w] = null)
        },
        ROI: (II, RI) => {
          const sI = II,
            WI = RI.metadata[hI.w];
          (sI._noaSlots ??= []).push(WI._noaSlot), (sI._noaStamps ??= []).push(0), (sI._noaTerrain ??= []).push(0), sI.entries.push(RI)
        },
        removeEntry: (II, RI) => {
          const sI = II,
            WI = sI.entries,
            QI = WI.indexOf(RI);
          if (QI < 0) return;
          const TI = sI._noaSlots,
            eI = sI._noaStamps,
            gI = sI._noaTerrain,
            MI = WI.length - 1;
          WI[QI] = WI[MI], TI[QI] = TI[MI], eI[QI] = eI[MI], gI[QI] = gI[MI], WI.pop(), TI.pop(), eI.pop(), gI.pop()
        },
        UsI: II => {
          for (const RI of eI.values()) {
            RI.aMI.MOI(II), RI.NMI.MOI(II);
            for (const sI of RI.QOI) sI.MOI(II);
            kI(RI)
          }
        }
      }
    }

    function xR(II, RI) {
      return RI.set(II), RI
    }

    function SR(II, RI, sI) {
      const WI = II[RI],
        QI = II[RI + 1],
        TI = II[RI + 2],
        eI = II[RI + 3],
        gI = II[RI + 4],
        MI = II[RI + 5];
      for (let OI = 0; OI < 24; OI += 4) {
        const II = sI[OI],
          RI = sI[OI + 1],
          lI = sI[OI + 2];
        if (!(II * (II >= 0 ? eI : WI) + RI * (RI >= 0 ? gI : QI) + lI * (lI >= 0 ? MI : TI) + sI[OI + 3] >= 0)) return !1
      }
      return !0
    }
    var HR = sI(40942);
    class pR {
      constructor(II, RI) {
        var sI = II.Uq;
        sI.fTI(new oI.e(sI));
        var WI = new NI.d(MI);
        sI.lOI = WI, WI.blocks = [];
        var QI, TI = {},
          gI = [];
        this.textPlanes = gI, this.TOI = () => QI.TOI(), this.UsI = II => {
          lI(WI, II), QI.UsI(II)
        }, this.MeI = (RI, sI, eI) => {
          if (!RI.metadata) throw new Error("Mesh should have mesh.metadata property");
          if (!RI.metadata[hI.s] && !RI.metadata[hI.l]) {
            if (!sI) {
              var MI = WI.WOI;
              if (RI.metadata[hI.z] && !RI.parent) {
                MI = gI;
                var lI = RI.kN().zOI;
                RI.metadata[hI.A] = lI.center.length() + lI.radius, RI.mJ = !0
              }
              return MI.push(RI), RI.metadata[hI.i] = MI, void(RI.metadata[hI.l] = !0)
            }
            var cI = Math.floor(eI[0] / OI),
              zI = Math.floor(eI[1] / OI),
              JI = Math.floor(eI[2] / OI),
              qI = cI + "|" + zI + "|" + JI,
              XI = TI[qI];
            if (!XI) {
              var wI = [cI * OI, zI * OI, JI * OI],
                EI = [0, 0, 0];
              II.dc.eQI(wI, null, EI), XI = AI(EI, OI), WI.blocks.push(XI), TI[qI] = XI, XI.eOI = qI
            }
            QI.MeI(RI, eI), QI.ROI(XI, RI), XI.gOI = (XI.gOI || 0) + 1, RI.metadata[hI.s] = XI, RI.metadata[hI.o] = !0, RI.mJ = !0
          }
        }, this.lG = II => {
          if (II.metadata) {
            II.metadata[hI.l] && ((0, yI.n)(II.metadata[hI.i], II), II.metadata[hI.l] = !1), II.metadata[hI.i] === gI && (II.mJ = !1), II.metadata[hI.i] = void 0, II.metadata[hI.A] = void 0;
            var RI = II.metadata[hI.s];
            RI && RI.entries && (II.metadata[hI.o] && QI.removeEntry(RI, II), RI.gOI--, RI.gOI <= 0 && (delete TI[RI.eOI], (0, yI.n)(WI.blocks, RI))), QI.lG(II), II.metadata[hI.s] = null, II.metadata[hI.o] = !1
          }
        }, this.psI = function(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (II.metadata[hI.s]) {
            if (II.metadata[hI.o] === RI) return;
            var sI = II.metadata[hI.s];
            sI && sI.entries && (RI ? QI.ROI(sI, II) : QI.removeEntry(sI, II)), II.metadata[hI.o] = RI
          } else {
            if (II.metadata[hI.l] === RI) return;
            var TI = II.metadata[hI.i] || WI.WOI;
            RI ? TI.push(II) : (0, yI.n)(TI, II), II.metadata[hI.l] = RI
          }
        };
        var MI = () => {},
          OI = RI * II.dc.FA.bA,
          lI = (II, RI) => {
            II.blocks.forEach((II => {
              II.aMI.MOI(RI), II.NMI.MOI(RI), II.QOI.forEach((II => II.MOI(RI))), II.blocks && lI(II, RI)
            }))
          },
          AI = (II, RI) => {
            var sI = new eI.VJ(II[0], II[1], II[2]),
              WI = new eI.VJ(II[0] + RI, II[1] + RI, II[2] + RI);
            return new aI.b(sI, WI, void 0, void 0, void 0, MI)
          };
        QI = bR(sI, WI, II.dc, AI, ((II, RI) => {
          for (var sI = 0; sI < gI.length; sI++) {
            var WI = gI[sI];
            WI.isEnabled(!1) && ((0, HR.e)(WI, RI) && PI.g.prototype.push.call(II, WI))
          }
        }))
      }
    }

    function vR(II) {
      const {
        holderPosition: RI,
        holderRotation: sI,
        eRI: WI,
        fov: QI,
        near: TI,
        far: eI
      } = II.model.TRI, gI = II.xOI;
      gI.position.GsI(RI[0], RI[1], RI[2]), gI.rotation.GsI(sI[0], sI[1], sI[2]);
      const MI = II.camera;
      MI.position.GsI(WI[0], WI[1], WI[2]), MI.fov = QI, MI.minZ = TI, MI.maxZ = eI
    }

    function KR(II) {
      const RI = II.iJ(),
        sI = RI,
        WI = sI._gl;
      if (!WI || sI.cq < 2 || RI.OeI || WI.getParameter(WI.DEPTH_BITS) < 24) return !1;
      const QI = II._renderingManager,
        TI = QI.getRenderingGroup(-1),
        eI = QI.getRenderingGroup(0),
        gI = fI.c.prototype.render;
      return TI.render = function(II, RI, sI, WI, QI, TI, MI, OI, lI) {
        (II || eI._empty) && gI.call(this, II, RI, sI, WI, QI, TI, MI, OI, lI)
      }, eI.render = function(II, sI, QI, eI) {
        let MI = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          OI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          AI = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          cI = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          zI = arguments.length > 8 ? arguments[8] : void 0;
        II ? gI.call(this, II, sI, QI, eI, MI, OI, AI, cI, zI) : (RI.setAlphaMode(lI.b.ALPHA_DISABLE), gI.call(this, null, !1, !1, eI, MI, OI, AI, !1), TI._empty || (WI.depthRange(1, 1), gI.call(TI, null, sI, QI, eI, MI, OI, AI, cI, zI), WI.depthRange(0, 1)), gI.call(this, null, sI, QI, eI, !1, !1, !1, cI, zI))
      }, !0
    }

    function rR(II, RI) {
      return [RI, uI.g].map(((RI, sI) => {
        const WI = new QI.d("light", eI.VJ.FromArray(RI), II);
        return WI.diffuse = TI.Color3.FromArray([1, 1, 1]), WI.specular = TI.Color3.FromArray([1, 1, 1]), WI.intensity = uI.e[sI], WI
      }))
    }
    class dR extends MI.d {
      constructor() {
        super(...arguments), this.heldTexture = null
      }
      get texture() {
        return this.heldTexture
      }
      set texture(II) {
        var RI;
        this.heldTexture = II, this.particleTexture = null !== (RI = null === II || void 0 === II ? void 0 : II.mirror) && void 0 !== RI ? RI : null
      }
      isEmitting() {
        return this.isStarted() && !this._stopped
      }
      dispose() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        II && (this.particleTexture = null, (0, OI.C)(this.heldTexture), this.heldTexture = null), super.dispose(II, RI, sI)
      }
    }

    function jR(II, RI, sI, WI) {
      return RI && !RI.failed ? RI.iG(sI, WI) : new dR(sI, WI, II)
    }
    const nR = new WeakMap;

    function ZR(II, RI, sI) {
      var WI;
      let QI = null !== (WI = nR.get(II)) && void 0 !== WI ? WI : null;
      return !QI && II.iJ().cq >= 2 && (QI = new CI(II, (RI => {
        console.error(`Particle programs failed in scene ${II.uid}: ${RI}`)
      })), nR.set(II, QI)), jR(II, QI, RI, sI)
    }
    const LR = WI.b.Zero();
    const CR = {
      XTI: function(II, RI) {
        return new iI(II, RI.xY, {
          preserveDrawingBuffer: RI.preserveDrawingBuffer,
          powerPreference: "high-performance",
          alpha: !1,
          stencil: !1
        })
      },
      pOI: function(II, RI) {
        ! function(II, RI, sI) {
          const WI = new UI.c(II.engine);
          II.Uq = WI, WI.detachControl(), WI.autoClear = !1, YI.b.MIN_RENDERINGGROUPS = -1;
          for (let TI = YI.b.MIN_RENDERINGGROUPS; TI <= 1; TI++) WI.setRenderingOrder(TI, fI.c.PainterSortCompare, fI.c.PainterSortCompare, fI.c.PainterSortCompare);
          WI.setRenderingAutoClearDepthStencil(0, !1), tI.d.Enabled = !1, II.wOI = new pR(II, Math.round(RI.EOI)), II.xOI = new BI.c("camHolder", WI), II.camera = new DI.d("camera", new eI.VJ(0, 0, 0), WI), II.camera.parent = II.xOI, vR(II), (0, uI.i)(II, ((II, RI, sI) => (0, GI.m)(RI, sI, II.Uq))), WI.clearColor = TI.e.FromArray(RI.clearColor), WI.ambientColor = TI.Color3.FromArray(RI.ambientColor);
          const QI = sI(WI, RI.HOI);
          WI.onNewLightAddedObservable.add((II => {
            QI.some((RI => RI === II)) || console.error(`Light "${II.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
          })), WI.skipPointerMovePicking = !0
        }(II, RI, rR), KR(II.Uq)
      },
      bOI: vR,
      setBabylonFog: function(II, RI, sI, WI) {
        const QI = II.Uq;
        QI.fogMode = 3, QI.fogStart = RI, QI.fogEnd = sI, QI.fogColor.set(WI[0], WI[1], WI[2])
      },
      KOI: function(II, RI, sI) {
        return II.engine.cq >= 2 && !II.rOI && (II.rOI = new CI(II.Uq, II.dOI)), jR(II.Uq, II.rOI, RI, sI)
      },
      nOI: function(II, RI) {
        II.Uq.uZ.forEach((sI => {
          if (sI instanceof ZI) return void sI.UsI(RI, II.dc.uc);
          const WI = sI;
          if (WI.emitter.getConnectedParticleSystems)
            for (const II of WI._particles) II.position.set(II.position.x - RI[0], II.position.y - RI[1], II.position.z - RI[2]);
          else {
            if (!WI.worldOffset) throw new Error("Particle system has no world offset");
            WI.worldOffset.x = -II.dc.uc[0], WI.worldOffset.y = -II.dc.uc[1], WI.worldOffset.z = -II.dc.uc[2]
          }
        }))
      },
      linesFromArrays: function(II, RI, sI) {
        const WI = new gI.d(RI, II.Uq, null, void 0, void 0, !1);
        return (0, GI.i)(RI, sI, II.Uq, WI), WI
      },
      Gq: qR,
      jOI: function(II, RI) {
        return LR.origin.VV(RI.origin), LR.direction.VV(RI.direction), LR.length = RI.length, LR.epsilon = RI.epsilon, LR.jOI(II, !1, void 0, !1, void 0, !0).pickedPoint
      }
    }
  },
  44741: (II, RI, sI) => {
    sI.d(RI, {
      b: () => fI,
      c: () => kI,
      d: () => oI
    });
    var WI = sI(43904),
      QI = sI(44746),
      TI = sI(44792),
      eI = sI(44751),
      gI = sI(40989),
      MI = sI(40998),
      OI = sI(41005),
      lI = sI(41008),
      AI = sI(40459),
      cI = sI(40422),
      zI = sI(40430),
      JI = sI(44759),
      qI = sI(40394),
      XI = sI(40412),
      wI = sI(40378);

    function EI(II, RI) {
      return Object.assign((function(II, sI, WI, QI) {
        return RI(this.featureState, II, sI, WI, QI)
      }), {
        AA: II
      })
    }

    function kI(II) {
      const RI = class extends JI.b {
          constructor(RI, sI) {
            const WI = (0, XI.Y)(RI),
              QI = WI && (0, XI.r)(WI, II.name);
            for (var TI = arguments.length, eI = new Array(TI > 2 ? TI - 2 : 0), gI = 2; gI < TI; gI++) eI[gI - 2] = arguments[gI];
            super(RI, II.name, II.priority, QI ? QI.defines : II.defines(...eI), !1), this.featureState = void 0, this.featureState = sI, this._pluginManager._addPlugin(this), this._enable(!0), (0, XI.s)(this._material, II, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return II.className
          }
          isCompatible(II) {
            return II === wI.d.GLSL || II === wI.d.WGSL
          }
        },
        sI = (0, qI.f)(II);
      for (const [WI, QI] of Object.entries(qI.c)) {
        const TI = II[WI];
        if (TI) {
          const II = sI[WI];
          Object.defineProperty(RI.prototype, QI, {
            value: EI(TI, II),
            writable: !0,
            configurable: !0
          })
        }
      }
      return RI
    }
    class bI extends(kI(gI.d)) {}
    var xI = sI(43448),
      SI = sI(44766),
      HI = sI(44775);

    function pI(II, RI, sI) {
      return (0, HI.h)(sI, RI.urls, (() => async function(II, RI, sI) {
        const {
          width: WI
        } = II[0].getSize(), QI = II.map(((II, sI) => {
          var QI;
          const TI = Math.round(II.getSize().height / WI),
            eI = null === RI || void 0 === RI ? void 0 : RI[sI];
          return {
            pixels: eI && eI.byteLength === WI * WI * TI * 4 ? eI : null !== (QI = vI.get(II.getInternalTexture())) && void 0 !== QI ? QI : II._readPixelsSync(),
            layers: TI
          }
        })), TI = Math.min(sI.iJ().getCaps().texture2DArrayMaxLayerCount, 256), gI = (0, HI.d)(QI, WI, TI).map((II => {
          let {
            pixels: RI,
            layers: QI
          } = II;
          return {
            atlas: new SI.e(RI, WI, WI, QI, xI.b.TEXTUREFORMAT_RGBA, sI, !0, !1, eI.c.NEAREST_NEAREST_MIPLINEAR),
            layers: QI
          }
        }));
        return II.forEach(((II, RI) => {
          const WI = II.getInternalTexture();
          vI.has(WI) || (! function(II, RI) {
            const sI = RI.createRawTexture(new Uint8Array(4), 1, 1, xI.b.TEXTUREFORMAT_RGBA, !1, !1, eI.c.NEAREST_SAMPLINGMODE);
            II._hardwareTexture.release(), RI.unbindAllTextures(), sI._swapAndDie(II, !1)
          }(WI, sI.iJ()), vI.set(WI, QI[RI].pixels))
        })), gI
      }(II, RI.pixels, sI)))
    }
    const vI = new WeakMap;
    var KI = sI(41011);
    class rI extends(kI(MI.k)) {
      constructor(II, RI) {
        super(II, RI), this.loaded = new Set, this.mirrors = void 0, this.mirrors = RI.textures.map((II => II.mirror)), RI.useWebGL2 && !RI.imagesPerAtlas.length && RI.textureAtlases.splice(0, RI.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((II, RI) => {
          II.onLoadObservable.add((II => {
            this.setTextureArrayData(II, RI).catch((II => {
              console.error(`Failed to build the texture arrays, at atlas ${RI}`, II)
            }))
          }))
        })), (0, KI.n)(RI, II.shaderLanguage)
      }
      async setTextureArrayData(II, RI) {
        const sI = this.featureState,
          {
            width: WI,
            height: QI
          } = II.getSize(),
          TI = this._material.shaderLanguage;
        if (!sI.useWebGL2) return void(0, KI.g)(this._material, sI, RI, WI, Math.round(QI / WI), TI);
        if (this.loaded.add(RI), this.loaded.size < this.mirrors.length) return;
        const eI = await pI(this.mirrors, sI.sources, this._material.rU());
        (0, KI.e)(this._material, sI, eI, WI, TI)
      }
    }
    var dI = sI(44778),
      jI = sI(43951),
      nI = sI(40238),
      ZI = sI(44786),
      LI = sI(44057),
      CI = sI(43939),
      FI = sI(44713),
      iI = sI(40654),
      mI = sI(44789);
    class VI extends dI.c {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const DI = {
      Mesh: ZI.c,
      TransformNode: FI.c,
      TA: dI.c,
      VertexBuffer: dI.g,
      BoundingInfo: jI.e,
      VJ: nI.VJ,
      ArenaBuffer: VI,
      SubMesh: CI.b,
      VertexData: LI.e,
      MirroredGeometry: mI.e,
      meshFromArrays: mI.i,
      plainMeshFromArrays: mI.m
    };
    (0, iI.e)(DI);
    var BI = sI(40496);
    class tI extends(kI(lI.f)) {
      constructor(II, RI) {
        if (super(II, RI), II instanceof WI.StandardMaterial && RI.dirLightCount > 0) {
          const RI = II,
            sI = RI._blockDirtyMechanism;
          RI._blockDirtyMechanism = !0, II.disableLighting = !0, RI._blockDirtyMechanism = sI;
          const WI = (0, XI.Y)(II);
          WI && (WI.disableLighting = !0, (0, XI.W)(WI))
        }(0, BI.f)(II)
      }
      dispose(II) {
        (0, BI.i)(this._material), super.dispose(II)
      }
    }

    function fI(II, RI) {
      if (!(RI instanceof WI.StandardMaterial) || RI.specularTexture) return;
      const {
        r: sI,
        g: QI,
        b: TI
      } = RI.specularColor;
      0 === sI && 0 === QI && 0 === TI && (II.SPECULARTERM = !1)
    }(0, lI.e)({
      disableUnusedSpecularTerm: fI
    });
    var YI = sI(40432),
      UI = sI(40663);
    const GI = new RegExp(`^#define ${OI.e}\\s*$`, "m");
    class uI extends(kI(OI.i)) {
      constructor(II, RI) {
        super(II, RI), this.pJ = !1, RI.ditherOnlyWhileFading && (UI.h.add(II), this.prewarmDitherTwins(II))
      }
      prewarmDitherTwins(II) {
        const RI = new WeakSet;
        II.onEffectCreatedObservable.add((sI => {
          let {
            effect: WI,
            subMesh: QI
          } = sI;
          if (this.featureState.prewarmingDither || RI.has(WI)) return;
          RI.add(WI);
          const TI = null === QI || void 0 === QI ? void 0 : QI.getMesh();
          TI && !GI.test(WI.defines) && II.rU().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(TI) || RI.delete(WI)
          }))
        }))
      }
      prewarmDither(II) {
        if (this.pJ || II.rC()) return !1;
        const RI = new CI.b(0, 0, 0, 0, 0, II, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(II, RI)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== RI.effect
      }
      dispose(II) {
        this.pJ = !0, super.dispose(II)
      }
    }
    class NI extends(kI(AI.e)) {}
    const aI = new Map;

    function oI(II, RI) {
      aI.set(II, RI)
    }
    oI(gI.d, bI), oI(MI.k, rI), oI(OI.i, uI), oI(lI.f, tI), oI(AI.e, NI), (0, cI.b)({
      create: (II, RI) => {
        const sI = new WI.StandardMaterial(II.name, RI);
        return (0, YI.k)(II, sI), sI.detailMap._pluginDefineNames
      },
      write: (II, RI, sI) => {
        (0, YI.N)(II.mirror, RI, sI)
      },
      addFeature: (II, RI, sI) => {
        const WI = aI.get(RI.feature);
        if (!WI) throw new Error(`${RI.feature.name} has no plugin class (registerPluginClass)`);
        new WI(II.mirror, RI.state, ...sI)
      },
      texture: (II, RI, sI) => {
        let {
          url: WI,
          noMipmap: QI,
          invertY: TI,
          samplingMode: gI,
          data: MI,
          sets: OI
        } = sI;
        if (!MI) {
          const sI = new eI.c(WI, RI, QI, TI, gI);
          return Object.assign(sI, OI), void(0, zI.N)(II, sI)
        }
        const lI = {},
          AI = new Promise(((II, RI) => {
            lI.onLoad = II, lI.onError = (II, sI) => {
              RI(new Error(`${MI.context}: ${(null===sI||void 0===sI?void 0:sI.message)||II||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: cI,
            bytes: JI,
            label: qI
          } = MI,
          XI = {
            noMipmap: QI,
            invertY: !1,
            samplingMode: gI,
            ...lI,
            mimeType: cI,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          wI = new eI.c(null, RI, XI);
        YI.m.set(wI, AI), Object.assign(wI, OI), wI.updateURL(WI, JI);
        const EI = wI.getInternalTexture();
        EI && (EI.label = qI), II.uvSet = wI.coordinatesIndex, II.matrix.set((0, YI.G)(wI)), (0, zI.N)(II, wI)
      },
      cube: (II, RI, sI) => {
        let {
          rootUrl: WI,
          files: TI,
          noMipmap: gI,
          luminance: MI
        } = sI;
        const {
          samplingMode: OI
        } = II.sampler, lI = OI === (0, zI.z)(gI) ? null : () => {
          (0, YI.C)(AI, OI)
        }, AI = new QI.d(WI, RI, null, gI, TI, lI, null, (0, zI.y)(MI));
        AI.coordinatesMode = eI.c.SKYBOX_MODE, (0, zI.N)(II, AI)
      },
      canvas: (II, RI, sI) => {
        let {
          width: WI,
          height: QI,
          mipmaps: gI,
          samplingMode: MI,
          hasAlpha: OI = !1,
          wrap: lI = eI.c.CLAMP_ADDRESSMODE
        } = sI;
        const AI = new TI.d(RI, {
          width: WI,
          height: QI
        }, II, gI, MI);
        AI.hasAlpha = OI, AI.wrapU = lI, AI.wrapV = lI;
        const cI = (0, YI.r)(AI);
        return (0, YI.v)(cI, AI), cI
      }
    })
  },
  44789: (II, RI, sI) => {
    sI.d(RI, {
      e: () => lI,
      i: () => AI,
      m: () => cI
    });
    var WI = sI(44778),
      QI = sI(43690),
      TI = sI(43951),
      eI = sI(44061),
      gI = sI(44786),
      MI = sI(44057),
      OI = sI(40550);
    class lI extends eI.d {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (II, RI) => {
          this.releaseUnlessInstanced(RI)
        }, this.onLinked = null
      }
      link(II) {
        var RI;
        (0, OI.i)(II), this.model = II, null === (RI = this.onLinked) || void 0 === RI || RI.call(this, II)
      }
      relink() {
        this.release();
        const II = [];
        for (const QI of Object.values(this._vertexBuffers))
          if (!QI.getIsInstanced()) {
            const {
              byteOffset: RI,
              byteStride: sI,
              type: WI,
              normalized: TI
            } = QI;
            II.push({
              kind: QI.getKind(),
              data: QI.getData(),
              offset: RI,
              stride: sI,
              components: QI.getSize(),
              glType: WI,
              isNormalized: TI
            })
          } const RI = this._indices.length ? this._indices : null,
          {
            minimum: sI,
            maximum: WI
          } = this.extend;
        this.link(new OI.f(II, RI, this.getTotalVertices(), new Float64Array(sI.AeI()), new Float64Array(WI.AeI())))
      }
      copy(II) {
        if (!this.model) return super.copy(II);
        const RI = new lI(II, this.rU()),
          sI = this.ceI(void 0, !0);
        sI && RI.setIndices(sI);
        let eI = !1;
        for (const TI in this._vertexBuffers) {
          const II = this._vertexBuffers[TI],
            sI = II.getData();
          if (!sI) continue;
          const gI = II.getSize(),
            {
              type: MI,
              byteOffset: OI,
              byteStride: lI,
              normalized: AI
            } = II;
          eI ||= II.isUpdatable();
          const cI = II.getIsInstanced() ? (sI instanceof Array ? 4 * sI.length : sI.byteLength) / lI : this.getTotalVertices(),
            zI = (0, QI.p)(sI, gI, MI, OI, lI, cI, !0),
            JI = {
              updatable: II.isUpdatable(),
              stride: gI,
              type: MI,
              normalized: AI,
              takeBufferOwnership: !0,
              instanced: II.getIsInstanced()
            };
          RI.setVerticesBuffer(new WI.g(this.iJ(), zI, TI, JI), cI)
        }
        return RI._updatable = eI, RI._boundingInfo = new TI.e(this.extend.minimum, this.extend.maximum), RI.relink(), RI
      }
      static mergeMeshes(II, RI, sI, WI, QI, TI) {
        const MI = II[0].rU(),
          OI = new gI.c(II[0].name + "_merged", MI),
          AI = new lI(eI.d.RandomId(), MI, void 0, !1, OI);
        try {
          if (!gI.c.MergeMeshes(II, RI, sI, OI, QI, TI)) return OI.dispose(), null
        } catch (cI) {
          throw OI.dispose(), cI
        }
        return AI.relink(), OI
      }
      removeVerticesData(II) {
        this.releaseUnlessInstanced(II), super.removeVerticesData(II)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(II) {
        var RI;
        II && null !== (RI = this.getVertexBuffer(II)) && void 0 !== RI && RI.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, OI.o)(this.model), this.model = null)
      }
    }

    function AI(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new gI.c(II, sI);
      const QI = (0, OI.h)(RI),
        {
          positions: TI,
          normals: AI,
          uvs: cI,
          indices: zI,
          named: JI = {}
        } = RI,
        qI = new MI.e;
      qI.positions = TI, qI.normals = null !== AI && void 0 !== AI ? AI : null, qI.uvs = null !== cI && void 0 !== cI ? cI : null, qI.indices = zI;
      const XI = new lI(eI.d.RandomId(), sI, qI, !1, WI);
      for (const {
          kind: eI,
          components: gI
        }
        of QI.vertexAttributes) eI in JI && WI.setVerticesData(eI, JI[eI], !1, gI);
      return XI.link(QI), WI
    }

    function cI(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const QI = new gI.c(II, sI),
        {
          positions: TI,
          normals: eI,
          uvs: OI,
          indices: lI
        } = RI;
      return Object.assign(new MI.e, {
        positions: TI,
        normals: eI,
        uvs: OI,
        indices: lI
      }).applyToMesh(QI, WI), QI
    }
  },
  41934: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI,
      d: () => eI,
      g: () => TI,
      k: () => QI,
      m: () => gI,
      o: () => OI,
      q: () => lI,
      s: () => MI
    });
    const WI = 16,
      QI = 256,
      TI = {
        position: 0,
        time: 3,
        direction: 4,
        lifeTime: 7,
        size: 8,
        seed: 9,
        colour: 12
      },
      eI = 16,
      gI = 256,
      MI = {
        gravity: 0,
        colorCount: 3,
        colorDead: 4,
        velocityCount: 8,
        remapCount: 9,
        ramp: 10,
        colorPositions: 12,
        color1: 12 + WI,
        color2: 12 + 5 * WI,
        qX: 12 + 9 * WI,
        remap: 12 + 13 * WI
      },
      OI = 12 + 17 * WI,
      lI = [MI.colorCount, MI.velocityCount, MI.remapCount, MI.ramp]
  },
  41929: (II, RI, sI) => {
    sI.d(RI, {
      d: () => XI,
      e: () => kI
    });
    var WI = sI(40271),
      QI = sI(40238),
      TI = sI(40430),
      eI = sI(41934);
    class gI {
      constructor(II) {
        this.capacity = II, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
        const RI = Math.max(1, II);
        this.records = new Float32Array(RI * eI.d), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(RI).fill(-1 / 0)
      }
      restart() {
        this.cursor = 0, this.highWater = 0
      }
      clear() {
        this.deaths.fill(-1 / 0), this.restart(), this.uploadFrom = -1, this.wrapTo = 0
      }
      freeSlot(II) {
        const RI = this.capacity;
        for (let sI = 0; sI < RI; sI++) {
          const sI = this.cursor;
          if (this.cursor = sI + 1 === RI ? 0 : sI + 1, this.deaths[sI] <= II) return sI
        }
        return -1
      }
      written(II, RI) {
        this.deaths[II] = RI, II >= this.highWater && (this.highWater = II + 1), this.uploadFrom < 0 ? (this.uploadFrom = II, this.uploadTo = II + 1) : II >= this.uploadFrom && 0 === this.wrapTo ? this.uploadTo = Math.max(this.uploadTo, II + 1) : this.wrapTo = Math.max(this.wrapTo, II + 1)
      }
      shiftTimes(II) {
        const RI = this.records,
          sI = this.highWater * eI.d;
        for (let WI = eI.g.time; WI < sI; WI += eI.d) RI[WI] -= II;
        this.highWater > 0 && (this.uploadFrom = 0, this.uploadTo = this.highWater, this.wrapTo = 0)
      }
      takeUploads(II) {
        this.uploadFrom >= 0 && (II(this.uploadFrom, this.uploadTo), this.wrapTo > 0 && II(0, this.wrapTo)), this.uploadFrom = -1, this.wrapTo = 0
      }
      liveCount(II) {
        let RI = 0;
        for (let sI = 0; sI < this.highWater; sI++) this.deaths[sI] > II && RI++;
        return RI
      }
      drawCount() {
        return this.highWater
      }
      drawStart() {
        return this.cursor < this.highWater ? this.cursor : 0
      }
    }
    var MI = sI(40346),
      OI = sI(41938),
      lI = sI(41942),
      AI = sI(41945);
    class cI {
      constructor() {
        this.particleEmitterType = new lI.e, this.texture = null, this.blendMode = AI.e, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = .01, this.gravity = QI.VJ.Zero(), this.worldOffset = new QI.VJ(0, 0, 0), this.color1 = new MI.e(1, 1, 1, 1), this.color2 = new MI.e(1, 1, 1, 1), this.colorDead = new MI.e(0, 0, 0, 1), this.useRampGradients = !1, this.disposeOnStop = !1, this.colorGradients = null, this.velocityGradients = null, this.colorRemapGradients = null, this.rampGradients = null
      }
      get direction1() {
        var II;
        return null !== (II = zI(this).direction1) && void 0 !== II ? II : QI.VJ.Zero()
      }
      set direction1(II) {
        const RI = zI(this);
        RI.direction1 && (RI.direction1 = II)
      }
      get direction2() {
        var II;
        return null !== (II = zI(this).direction2) && void 0 !== II ? II : QI.VJ.Zero()
      }
      set direction2(II) {
        const RI = zI(this);
        RI.direction2 && (RI.direction2 = II)
      }
      get minEmitBox() {
        var II;
        return null !== (II = zI(this).minEmitBox) && void 0 !== II ? II : QI.VJ.Zero()
      }
      set minEmitBox(II) {
        const RI = zI(this);
        RI.minEmitBox && (RI.minEmitBox = II)
      }
      get maxEmitBox() {
        var II;
        return null !== (II = zI(this).maxEmitBox) && void 0 !== II ? II : QI.VJ.Zero()
      }
      set maxEmitBox(II) {
        const RI = zI(this);
        RI.maxEmitBox && (RI.maxEmitBox = II)
      }
      createBoxEmitter(II, RI, sI, WI) {
        const QI = new lI.e;
        return this.particleEmitterType = QI, QI.direction1 = II, QI.direction2 = RI, QI.minEmitBox = sI, QI.maxEmitBox = WI, QI
      }
      addColorGradient(II, RI, sI) {
        return this.colorGradients ??= [], this.colorGradients.push(new OI.d(II, RI, sI)), this.colorGradients.sort(JI), this
      }
      removeColorGradient(II) {
        return qI(this.colorGradients, II), this
      }
      getColorGradients() {
        return this.colorGradients
      }
      addVelocityGradient(II, RI, sI) {
        return this.velocityGradients ??= [], this.velocityGradients.push(new OI.g(II, RI, sI)), this.velocityGradients.sort(JI), this
      }
      getVelocityGradients() {
        return this.velocityGradients
      }
      addColorRemapGradient(II, RI, sI) {
        return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new OI.g(II, RI, sI)), this.colorRemapGradients.sort(JI), this
      }
      getColorRemapGradients() {
        return this.colorRemapGradients
      }
      addRampGradient(II, RI) {
        return this.rampGradients ??= [], this.rampGradients.push(new OI.f(II, RI)), this.rampGradients.sort(JI), this
      }
      removeRampGradient(II) {
        return qI(this.rampGradients, II), this
      }
      getRampGradients() {
        return this.rampGradients
      }
    }

    function zI(II) {
      return II.particleEmitterType
    }

    function JI(II, RI) {
      return II.gradient < RI.gradient ? -1 : II.gradient > RI.gradient ? 1 : 0
    }

    function qI(II, RI) {
      const sI = II ? II.findIndex((II => II.gradient === RI)) : -1;
      sI >= 0 && II.splice(sI, 1)
    }
    class XI extends cI {
      constructor(II, RI, sI) {
        super(), this.name = II, this.host = sI, this.onDispose = wI, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = QI.VJ.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 / 0, this.newPartsExcess = 0, this.started = !1, this.stopped = !1, this.alive = !1, this.pJ = !1, this.emitterMatrix = new QI.Matrix, this.inverseEmitterMatrix = new QI.Matrix, this.spawned = {
          position: new QI.VJ,
          direction: new QI.VJ
        }, this.ring = new gI(RI)
      }
      get emitter() {
        return this.emitterValue
      }
      set emitter(II) {
        var RI;
        null === (RI = this.emitterDisposed) || void 0 === RI || RI.remove(), this.emitterDisposed = null, this.emitterValue = II, II && bI(II) && (this.emitterDisposed = II.aU.add((() => {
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
        return !this.pJ && null !== this.emitterValue && this.host.canDraw(this)
      }
      dispose() {
        var II;
        let RI = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this.pJ || (this.pJ = !0, null === (II = this.emitterDisposed) || void 0 === II || II.remove(), this.emitterDisposed = null, RI && ((0, TI.C)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
      }
      reset() {
        this.liveUntil = -1 / 0, this.alive = !1, this.ring.clear()
      }
      getActiveCount() {
        return this.ring.liveCount(this.time)
      }
      animateIfActive(II) {
        const RI = this.emitter;
        return !!RI && !(bI(RI) && !RI.isEnabled()) && this.animate(II)
      }
      animate(II) {
        if (!this.started) return !1;
        if (!this.isReady()) return this.endIfSpent(), !1;
        const RI = this.updateSpeed * II;
        let sI;
        return this.manualEmitCount > -1 ? (sI = this.manualEmitCount, this.newPartsExcess = 0, this.manualEmitCount = 0) : (sI = this.emitRate * RI | 0, this.newPartsExcess += this.emitRate * RI - sI), this.newPartsExcess > 1 && (sI += this.newPartsExcess | 0, this.newPartsExcess -= this.newPartsExcess | 0), this.stopped && (sI = 0), this.alive = this.liveUntil > this.time, this.time += RI, this.time - this.epoch > 4096 && (this.ring.shiftTimes(this.time - this.epoch), this.epoch = this.time), sI > 0 && this.spawn(sI), !(this.stopped && !this.alive && this.end()) && (0 === this.manualEmitCount && this.disposeOnStop && (this.stopped = !0), !0)
      }
      endIfSpent() {
        this.started && this.stopped && !this.pJ && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
      }
      end() {
        var II;
        return this.started = !1, null === (II = this.onAnimationEnd) || void 0 === II || II.call(this), !!this.pJ || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
      }
      hasLiveParticles() {
        return this.liveUntil > this.time
      }
      drawOffset(II, RI) {
        II[RI] = this.anchor[0] + this.shift[0] + this.worldOffset.x, II[RI + 1] = this.anchor[1] + this.shift[1] + this.worldOffset.y, II[RI + 2] = this.anchor[2] + this.shift[2] + this.worldOffset.z
      }
      drawTime() {
        return this.time - this.epoch
      }
      UsI(II, RI) {
        this.emitterValue && bI(this.emitterValue) ? (this.shift[0] -= II[0], this.shift[1] -= II[1], this.shift[2] -= II[2]) : this.worldOffset.set(-RI[0], -RI[1], -RI[2])
      }
      spawn(II) {
        var RI, sI;
        const TI = this.emitterValue,
          gI = bI(TI) ? TI.getWorldMatrix() : QI.Matrix.TranslationToRef(TI.x, TI.y, TI.z, this.emitterMatrix);
        gI.invertToRef(this.inverseEmitterMatrix);
        const {
          position: MI,
          direction: OI
        } = this.spawned, lI = this.spawned, AI = this.ring, cI = this.liveUntil <= this.time;
        cI && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, AI.restart());
        const {
          records: zI,
          recordBits: JI
        } = AI, qI = eI.g, XI = null === (RI = this.getColorGradients()) || void 0 === RI ? void 0 : RI[0], wI = XI ? XI.color1 : this.color1, EI = XI ? null !== (sI = XI.color2) && void 0 !== sI ? sI : XI.color1 : this.color2;
        for (let QI = 0; QI < II; QI++) {
          const II = AI.freeSlot(this.time);
          if (II < 0) break;
          const RI = (0, WI.RandomRange)(this.minLifeTime, this.maxLifeTime),
            sI = (0, WI.RandomRange)(this.minEmitPower, this.maxEmitPower);
          this.particleEmitterType.startPositionFunction(gI, MI, lI, !1), this.particleEmitterType.startDirectionFunction(gI, OI, lI, !1, this.inverseEmitterMatrix), 0 === sI ? OI.set(0, 0, 0) : OI.scaleInPlace(sI);
          const TI = (0, WI.RandomRange)(this.minSize, this.maxSize);
          cI && 0 === QI && (this.anchor[0] = MI.x, this.anchor[1] = MI.y, this.anchor[2] = MI.z);
          const XI = II * eI.d;
          zI[XI + qI.position] = MI.x - this.anchor[0] - this.shift[0], zI[XI + qI.position + 1] = MI.y - this.anchor[1] - this.shift[1], zI[XI + qI.position + 2] = MI.z - this.anchor[2] - this.shift[2], zI[XI + qI.time] = this.time - this.epoch, zI[XI + qI.direction] = OI.x, zI[XI + qI.direction + 1] = OI.y, zI[XI + qI.direction + 2] = OI.z, zI[XI + qI.lifeTime] = RI, zI[XI + qI.size] = TI, JI[XI + qI.seed] = 4294967296 * Math.random() >>> 0;
          const kI = Math.random();
          zI[XI + qI.colour] = wI.r + (EI.r - wI.r) * kI, zI[XI + qI.colour + 1] = wI.g + (EI.g - wI.g) * kI, zI[XI + qI.colour + 2] = wI.b + (EI.b - wI.b) * kI, zI[XI + qI.colour + 3] = wI.a + (EI.a - wI.a) * kI;
          const bI = this.time + RI;
          bI > this.liveUntil && (this.liveUntil = bI), AI.written(II, bI)
        }
      }
    }

    function wI() {}
    const EI = 5;

    function kI(II, RI) {
      const sI = [];
      let WI = 0;
      for (const QI of II) QI.isReady() || (WI++, sI.length < EI && sI.push(`${RI} particle system ${QI.name}`));
      return WI > sI.length && sI.push(`${WI-sI.length} more ${RI} particle systems`), sI
    }

    function bI(II) {
      return void 0 !== II.position
    }
  },
  56501: (II, RI, sI) => {
    sI.d(RI, {
      e: () => XI,
      g: () => gI,
      i: () => eI,
      k: () => OI
    });
    var WI = sI(40346),
      QI = sI(41938),
      TI = sI(41934);

    function eI(II, RI, sI, WI) {
      const QI = TI.s;
      RI.fill(0), II.gravity.toArray(RI, QI.gravity), II.colorDead.toArray(RI, QI.colorDead), sI[QI.ramp] = II.useRampGradients ? 1 : 0;
      const eI = II.getColorGradients(),
        gI = cI(II, eI, "colour", WI);
      sI[QI.colorCount] = gI;
      for (let TI = 0; TI < gI; TI++) {
        var MI;
        const II = eI[zI(eI, TI)];
        RI[QI.colorPositions + TI] = II.gradient, II.color1.toArray(RI, QI.color1 + 4 * TI), (null !== (MI = II.color2) && void 0 !== MI ? MI : II.color1).toArray(RI, QI.color2 + 4 * TI)
      }
      const OI = II.getVelocityGradients(),
        lI = cI(II, OI, "qX", WI);
      sI[QI.velocityCount] = lI;
      for (let TI = 0; TI < lI; TI++) EI(RI, QI.qX + 4 * TI, OI[zI(OI, TI)]);
      const AI = II.useRampGradients ? II.getColorRemapGradients() : null,
        JI = cI(II, AI, "colour remap", WI);
      sI[QI.remapCount] = JI;
      for (let TI = 0; TI < JI; TI++) EI(RI, QI.remap + 4 * TI, AI[zI(AI, TI)])
    }

    function gI() {
      return {
        key: [],
        texels: new Uint8Array(4 * TI.k)
      }
    }
    const MI = [];

    function OI(II, RI) {
      return lI(II, MI), !wI(MI, RI.key) && (RI.key.length = 0, RI.key.push(...MI), RI.key.length > 0 && function(II, RI) {
        for (let sI = 0; sI < TI.k; sI++) QI.k.GetCurrentGradient(sI / TI.k, II, ((II, RI, sI) => {
          WI.Color3.LerpToRef(II.color, RI.color, sI, AI)
        })), RI[4 * sI] = 255 * AI.r, RI[4 * sI + 1] = 255 * AI.g, RI[4 * sI + 2] = 255 * AI.b, RI[4 * sI + 3] = 255
      }(II.getRampGradients(), RI.texels), !0)
    }

    function lI(II, RI) {
      RI.length = 0;
      const sI = II.useRampGradients ? II.getRampGradients() : null;
      if (null !== sI && void 0 !== sI && sI.length) {
        RI.push(sI.length);
        for (const II of sI) RI.push(II.gradient, II.color.r, II.color.g, II.color.b)
      }
    }
    const AI = new WI.Color3;

    function cI(II, RI, sI, WI) {
      return RI ? RI.length > TI.c ? (WI(`particleStops:${sI}`, `GPU particles use the first 2 and last ${TI.c-2} of more than ${TI.c} ${sI} gradient stops (${II.name})`), TI.c) : RI.length : 0
    }

    function zI(II, RI) {
      return RI < 2 || II.length <= TI.c ? RI : II.length - TI.c + RI
    }
    const JI = new Float32Array(TI.o),
      qI = new Uint32Array(JI.buffer);

    function XI(II, RI, sI) {
      return eI(II, JI, qI, sI), RI && wI(qI, RI) ? null : qI.slice()
    }

    function wI(II, RI) {
      if (II.length !== RI.length) return !1;
      for (let sI = 0; sI < II.length; sI++)
        if (II[sI] !== RI[sI]) return !1;
      return !0
    }

    function EI(II, RI, sI) {
      var WI;
      II[RI] = sI.gradient, II[RI + 1] = sI.factor1, II[RI + 2] = null !== (WI = sI.factor2) && void 0 !== WI ? WI : sI.factor1
    }
  },
  44775: (II, RI, sI) => {
    function WI(II, RI, sI) {
      const WI = RI * RI * 4,
        QI = II[0].layers,
        TI = QI * (II.length - 1) + II[II.length - 1].layers,
        eI = new Uint8Array(TI * WI);
      II.forEach(((RI, sI) => {
        const TI = sI + 1 < II.length ? Math.min(RI.layers, QI) : RI.layers;
        eI.set(new Uint8Array(RI.pixels.buffer, RI.pixels.byteOffset, TI * WI), sI * QI * WI)
      }));
      const gI = Math.max(1, Math.min(TI, sI || TI));
      if (gI === TI) return [{
        pixels: eI,
        layers: TI
      }];
      const MI = [];
      for (let OI = 0; OI < TI; OI += gI) {
        const II = Math.min(TI, OI + gI);
        MI.push({
          pixels: eI.slice(OI * WI, II * WI),
          layers: II - OI
        })
      }
      return MI
    }
    sI.d(RI, {
      d: () => WI,
      h: () => TI
    });
    const QI = new WeakMap;

    function TI(II, RI, sI) {
      var WI, TI;
      const eI = null !== (WI = QI.get(II)) && void 0 !== WI ? WI : new Map;
      QI.set(II, eI);
      const gI = null !== (TI = eI.get(RI[0])) && void 0 !== TI ? TI : [];
      eI.set(RI[0], gI);
      const MI = gI.find((II => II.urls.length === RI.length && II.urls.every(((II, sI) => II === RI[sI]))));
      if (MI) return MI.built;
      const OI = {
        urls: [...RI],
        built: sI()
      };
      return gI.push(OI), OI.built.catch((() => {
        gI.splice(gI.indexOf(OI), 1)
      })), OI.built
    }
  },
  41945: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI,
      e: () => QI,
      f: () => MI,
      j: () => AI
    });
    var WI = sI(40338);
    const QI = 0,
      TI = 3,
      eI = 4,
      gI = new Map([
        [QI, WI.e.ALPHA_ONEONE],
        [1, WI.e.ALPHA_COMBINE],
        [2, WI.e.ALPHA_ADD],
        [TI, WI.e.ALPHA_MULTIPLY],
        [-1, WI.e.ALPHA_SUBTRACT]
      ]);

    function MI(II) {
      var RI;
      return null !== (RI = gI.get(II)) && void 0 !== RI ? RI : II
    }
    const OI = [TI, 2],
      lI = new Map;

    function AI(II) {
      if (II === eI) return OI;
      let RI = lI.get(II);
      return RI || (RI = [II], lI.set(II, RI)), RI
    }
  },
  56492: (II, RI, sI) => {
    function WI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const RI = new Set;
      return (sI, WI) => {
        RI.has(sI) || (RI.add(sI), console.warn(II + WI))
      }
    }
    sI.d(RI, {
      d: () => WI
    })
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);