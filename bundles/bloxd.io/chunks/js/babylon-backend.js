export const id = 0;
export const ids = [0];
export const modules = {
  44491: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      CapeMaterialPlugin: () => tF,
      HueTintMaterialPlugin: () => RF,
      LifeformMaterialPlugin: () => pF,
      OverlayMaterialPlugin: () => fF
    });
    var KF = IF(44494),
      sF = IF(40990);
    class AF extends((0, KF.h)(sF.b)) {}(0, KF.i)(sF.b, AF);
    var uF = IF(40321);
    class iF extends((0, KF.h)(uF.h)) {}(0, KF.i)(uF.h, iF);
    var bF = IF(40833);
    class oF extends((0, KF.h)(bF.i)) {}(0, KF.i)(bF.i, oF);
    var rF = IF(40341),
      GF = IF(43718),
      kF = IF(40337);
    class QF extends((0, KF.h)(kF.e)) {
      constructor(FF, cF, IF) {
        super(FF, cF, IF), (0, rF.l)(FF)
      }
      dispose(FF) {
        (0, rF.p)(this._material), super.dispose(FF)
      }
    }(0, KF.i)(kF.e, QF), (0, kF.h)({
      disableUnusedSpecularTerm: KF.d,
      isLightingDisabled: FF => FF instanceof GF.StandardMaterial && FF.disableLighting
    });
    var YF = IF(41728);
    class zF extends((0, KF.h)(YF.f)) {}(0, KF.i)(YF.f, zF);
    var BF = IF(41839),
      JF = IF(40188),
      SF = IF(41114),
      VF = IF(40333);
    class tF extends((0, KF.h)(BF.d)) {}(0, KF.i)(BF.d, tF);
    class RF extends((0, KF.h)(JF.c)) {}(0, KF.i)(JF.c, RF);
    class pF extends((0, KF.h)(SF.n)) {}(0, KF.i)(SF.n, pF);
    class fF extends((0, KF.h)(VF.d)) {}(0, KF.i)(VF.d, fF)
  },
  56379: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      addBabylonLights: () => Lc,
      createSceneParticleSystem: () => qc,
      default: () => Tc
    });
    var KF = IF(56385),
      sF = (IF(43441), IF(44488), IF(43935), IF(56393)),
      AF = IF(40175),
      uF = IF(40068),
      iF = IF(56410),
      bF = IF(56419),
      oF = IF(40253),
      rF = (IF(44494), IF(56429)),
      GF = IF(56427),
      kF = IF(41758),
      QF = IF(56433),
      YF = IF(43316),
      zF = IF(41739);
    const BF = "gpuParticles",
      JF = "gpuParticlesSummed",
      SF = zF.s,
      VF = FF => FF / 4,
      tF = (FF, cF, IF, KF) => Array.from({
        length: cF
      }, ((sF, AF) => `(${((FF,cF,IF)=>0===cF?`${FF} < 1`:cF===IF-1?`${FF} >= ${cF}`:`${FF} == ${cF}`)(FF,AF,cF)} ? ${IF(AF)} : ${KF})`)).join("\n\t\t+ "),
      RF = (FF, cF, IF) => `vec4 ${FF}(int i) {\n\treturn ${tF("i",IF,(FF=>`gpuParticleSystem[${cF+FF}]`),"vec4(0.0)")};\n}\n`,
      pF = `\n${RF("colorPositionsAt",VF(SF.colorPositions),zF.c/4)}\n${RF("color1At",VF(SF.color1),zF.c)}\n${RF("color2At",VF(SF.color2),zF.c)}\n${RF("velocityAt",VF(SF.TB),zF.c)}\n${RF("remapStopAt",VF(SF.remap),zF.c)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${tF("j",4,(FF=>`v[${FF}]`),"0.0")};\n}\n`,
      fF = (FF, cF, IF, KF) => FF ? `${IF}(${KF})` : `gpuParticleSystem[${cF} + ${KF}]`,
      MF = FF => `gpuParticleSystem[${FF>>2}].${"xyzw"[3&FF]}`,
      eF = FF => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${zF.c}\n#define COLOR_POSITIONS ${VF(SF.colorPositions)}\n#define COLOR1 ${VF(SF.color1)}\n#define COLOR2 ${VF(SF.color2)}\n#define VELOCITY ${VF(SF.TB)}\n#define REMAP ${VF(SF.remap)}\n#define RECORDS_PER_ROW ${zF.n}\n\nuniform mat4 gpuParticleView;\nuniform mat4 gpuParticleProjection;\nuniform vec4 gpuParticleSystem[${zF.p/4}];\n// The records' frame offset and the system's clock; the slot drawn first (the oldest) and the slots in use.\nuniform vec4 gpuParticleFrame;\nuniform vec2 gpuParticleRange;\nuniform usampler2D gpuParticleRecords;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvec3 gravity() { return vec3(${MF(SF.gravity)}, ${MF(SF.gravity+1)}, ${MF(SF.gravity+2)}); }\nint colorCount() { return int(${MF(SF.colorCount)}); }\nvec4 colorDead() { return gpuParticleSystem[${VF(SF.colorDead)}]; }\nint velocityCount() { return int(${MF(SF.velocityCount)}); }\nint remapCount() { return int(${MF(SF.remapCount)}); }\n${FF?pF:""}\nuint hash(uint v) {\n\tuint state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tuint top = state >> 28u;\n\tuint bits0 = state >> 4u;\n\tuint bits1 = (top & 1u) != 0u ? bits0 >> 1u : bits0;\n\tuint bits2 = (top & 2u) != 0u ? bits1 >> 2u : bits1;\n\tuint bits3 = (top & 4u) != 0u ? bits2 >> 4u : bits2;\n\tuint word = (((top & 8u) != 0u ? bits3 >> 8u : bits3) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfloat random(uint seed, int stop) {\n\treturn float(hash(seed ^ (uint(stop) * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfloat colourPosition(int i) {\n\treturn ${FF?"componentAt(colorPositionsAt(i / 4), i % 4)":"gpuParticleSystem[COLOR_POSITIONS + i / 4][i % 4]"};\n}\n\nvec4 stopColour(int i, uint seed) {\n\treturn mix(${fF(FF,"COLOR1","color1At","i")}, ${fF(FF,"COLOR2","color2At","i")}, random(seed, i));\n}\n\nfloat velocityFactor(int i, uint seed) {\n\tvec4 stop = ${fF(FF,"VELOCITY","velocityAt","i")};\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\nvec4 colourAt(vec4 colour0, float age, float ratio, uint seed) {\n\tint n = colorCount();\n\tvec4 colour;\n\tif (n == 0) {\n\t\tcolour = mix(colour0, colorDead(), ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0, seed);\n\t} else if (ratio < colourPosition(0)) {\n\t\tcolour = stopColour(min(1, n - 1), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1, seed);\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tfloat a = colourPosition(i);\n\t\t\tfloat b = colourPosition(i + 1);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tfloat scale = b > a ? (ratio - a) / (b - a) : 0.0;\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\nvec3 travel(float alpha, float beta, vec3 d, vec3 g, float s0, float s1) {\n\tfloat ds = s1 - s0;\n\tfloat ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tfloat ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\nvec3 displacement(vec3 d, float age, float life, uint seed) {\n\tvec3 g = gravity();\n\tint n = velocityCount();\n\tif (n == 0) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvec3 total = vec3(0.0);\n\tfloat beforeFirst = min(age, gpuParticleSystem[VELOCITY].x * life);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1, n - 1), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (int i = 0; i + 1 < n; i++) {\n\t\tfloat a = ${fF(FF,"VELOCITY","velocityAt","i")}.x * life;\n\t\tfloat b = ${fF(FF,"VELOCITY","velocityAt","i + 1")}.x * life;\n\t\tfloat lo = max(a, 0.0);\n\t\tfloat hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tfloat fa = velocityFactor(i, seed);\n\t\t\tfloat beta = (velocityFactor(i + 1, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tfloat afterLast = max(${fF(FF,"VELOCITY","velocityAt","n - 1")}.x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\nvec4 remapAt(float age, float ratio) {\n\tint n = remapCount();\n\tif (n == 0 || age == 0.0) {\n\t\treturn vec4(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvec2 stop = ${fF(FF,"REMAP","remapStopAt","n - 1")}.yz;\n\tif (ratio < gpuParticleSystem[REMAP].x) {\n\t\tstop = gpuParticleSystem[REMAP].yz;\n\t} else {\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tvec4 a = ${fF(FF,"REMAP","remapStopAt","i")};\n\t\t\tvec4 b = ${fF(FF,"REMAP","remapStopAt","i + 1")};\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, b.x > a.x ? (ratio - a.x) / (b.x - a.x) : 0.0);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\nvoid main(void) {\n\t// No division by a variable: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 is suspected of dividing by a uniform wrongly\n\tint count = int(gpuParticleRange.y);\n\tint unwrapped = int(gpuParticleRange.x) + gl_InstanceID;\n\t// One wrap, as start < count and the draw's instances are count (gpuParticleRing.ts)\n\tint slot = unwrapped >= count ? unwrapped - count : unwrapped;\n\tivec2 at = ivec2((slot % RECORDS_PER_ROW) * 4, slot / RECORDS_PER_ROW);\n\tvec4 spawn = uintBitsToFloat(texelFetch(gpuParticleRecords, at, 0));\n\tvec4 velocity = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(1, 0), 0));\n\tuvec4 sizeSeed = texelFetch(gpuParticleRecords, at + ivec2(2, 0), 0);\n\tvec4 colour0 = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(3, 0), 0));\n\tfloat age = gpuParticleFrame.w - spawn.w;\n\tfloat life = velocity.w;\n\t// The strip's corners: (0, 0), (1, 0), (0, 1), (1, 1).\n\tvec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));\n\tvUV = corner;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tgl_Position = vec4(0.0, 0.0, 2.0, 1.0);\n\t\tvColor = vec4(0.0);\n\t\tvRemap = vec4(0.0, 1.0, 0.0, 1.0);\n\t\treturn;\n\t}\n\tfloat ratio = age / life;\n\tuint seed = sizeSeed.y;\n\tvec3 centre = gpuParticleFrame.xyz + spawn.xyz + displacement(velocity.xyz, age, life, seed);\n\t// particles.vertex's billboard: the corner offset in view space.\n\tvec3 viewPos = (gpuParticleView * vec4(centre, 1.0)).xyz + vec3((corner - 0.5) * uintBitsToFloat(sizeSeed.x), 0.0);\n\tgl_Position = gpuParticleProjection * vec4(viewPos, 1.0);\n\tvColor = colourAt(colour0, age, ratio, seed);\n\tvRemap = remapAt(age, ratio);\n}\n`,
      DF = "\nprecision highp float;\n\nuniform sampler2D gpuParticleTexture;\nuniform sampler2D gpuParticleRampTexture;\nuniform float gpuParticleRamp;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvoid main(void) {\n\tvec4 textureColour = texture2D(gpuParticleTexture, vUV);\n\tvec4 colour = textureColour * vColor;\n\tif (gpuParticleRamp != 0.0) {\n\t\tfloat alpha = colour.a;\n\t\tfloat index = clamp((alpha - vRemap.x) / vRemap.y, 0.0, 1.0);\n\t\tvec4 rampColour = texture2D(gpuParticleRampTexture, vec2(1.0 - index, 0.0));\n\t\tcolour = vec4(colour.rgb * rampColour.rgb, clamp((alpha * rampColour.a - vRemap.z) / vRemap.w, 0.0, 1.0));\n\t}\n#ifdef MULTIPLY_PASS\n\t// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\n\tfloat sourceAlpha = vColor.a * textureColour.a;\n\tcolour.rgb = colour.rgb * sourceAlpha + vec3(1.0 - sourceAlpha);\n#endif\n\tgl_FragColor = colour;\n}\n";
    YF.e.ShadersStore[`${BF}VertexShader`] = eF(!1), YF.e.ShadersStore[`${BF}PixelShader`] = DF, YF.e.ShadersStore[`${JF}VertexShader`] = eF(!0), YF.e.ShadersStore[`${JF}PixelShader`] = DF;
    const LF = ["gpuParticleView", "gpuParticleProjection", "gpuParticleSystem", "gpuParticleFrame", "gpuParticleRange", "gpuParticleRamp"],
      CF = ["gpuParticleTexture", "gpuParticleRampTexture", "gpuParticleRecords"];
    var xF = IF(41737),
      aF = IF(56438);
    class qF extends xF.e {
      constructor(FF, cF, IF, KF) {
        super(FF, cF, IF), this.renderer = IF, this.bB = KF, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(zF.p), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.rampTexels = (0, aF.g)(), this.engine = void 0, this.animatedFrame = -1, this.uploadSlots = (FF, cF) => {
          const {
            engine: IF
          } = this, KF = IF._gl;
          IF._bindTextureDirectly(KF.TEXTURE_2D, this.records, !0), IF._unpackFlipY(!1);
          const sF = this.ring.recordBits;
          for (let AF = FF; AF < cF;) {
            const FF = Math.floor(AF / zF.n),
              IF = Math.min(cF, (FF + 1) * zF.n);
            KF.texSubImage2D(KF.TEXTURE_2D, 0, AF % zF.n * 4, FF, 4 * (IF - AF), 1, KF.RGBA_INTEGER, KF.UNSIGNED_INT, sF, AF * zF.f), AF = IF
          }
          IF._bindTextureDirectly(KF.TEXTURE_2D, null)
        }, this.id = FF;
        const sF = KF.gY();
        this.engine = sF;
        const AF = Math.max(1, cF),
          uF = Math.min(AF, zF.n);
        this.records = sF.createRawTexture(null, 4 * uF, Math.ceil(AF / uF), rF.c.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, rF.c.TEXTURE_NEAREST_SAMPLINGMODE, null, rF.c.TEXTURETYPE_UNSIGNED_INTEGER)
      }
      animate() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.bB.getAnimationRatio() || 1;
        const cF = this.bB.getFrameId();
        if (cF === this.animatedFrame) return !1;
        const IF = super.animate(FF);
        return IF && (this.animatedFrame = cF, this.ring.takeUploads(this.uploadSlots)), IF
      }
      render() {
        return this.renderer.render(this)
      }
      rebuild() {}
      clone() {
        return null
      }
      prepareDraw(FF) {
        (0, aF.i)(this, this.uniforms, this.uniformBits, FF);
        for (const IF of zF.r) this.uniforms[IF] = this.uniformBits[IF];
        var cF;
        (0, aF.l)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (cF = this.ramp) || void 0 === cF || cF.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = GF.d.CreateRGBATexture(this.rampTexels.texels, zF.j, 1, this.bB, !1, !1, rF.c.TEXTURE_NEAREST_SAMPLINGMODE))
      }
      releaseGl() {
        var FF;
        this.records.dispose(), null === (FF = this.ramp) || void 0 === FF || FF.dispose(), this.ramp = null
      }
    }
    const PF = "the context was lost before the programs linked";
    class TF {
      constructor(FF, cF) {
        this.bB = FF, this.reportFailure = cF, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = BF, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32Array(4), this.warnOnce = (0, QF.b)(), this.engine = FF.gY(), this.whiteRamp = GF.d.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, FF, !1, !1, rF.c.TEXTURE_NEAREST_SAMPLINGMODE);
        const IF = this.linkPair(BF),
          KF = null !== IF && IF !== PF ? this.linkPair(JF) : IF;
        null === KF && null !== IF ? (console.warn(`GPU particles link their fallback here: ${IF}`), this.reportFailure(IF, !0)) : null !== KF && this.fail(KF === PF ? PF : null !== IF && void 0 !== IF ? IF : KF)
      }
      OE(FF, cF) {
        const IF = zF.n * this.engine.getCaps().maxTextureSize;
        cF > IF && this.warnOnce(`capacity:${FF}`, `particle system ${FF} holds ${IF} particles, not ${cF}: its records texture's limit`);
        const KF = new qF(FF, Math.min(cF, IF), this, this.bB);
        return this.bB.addParticleSystem(KF), KF
      }
      canDraw(FF) {
        var cF, IF;
        if (this.failed || null === (cF = FF.texture) || void 0 === cF || null === (IF = cF.mirror) || void 0 === IF || !IF.isReady()) return !1;
        for (const KF of (0, kF.j)(FF.blendMode))
          if (!this.effectFor(KF).isReady()) return !1;
        return !0
      }
      disposeStopped(FF) {
        this.bB._toBeDisposed.push(FF)
      }
      remove(FF) {
        this.bB.removeParticleSystem(FF), FF.releaseGl()
      }
      render(FF) {
        var cF;
        if (!FF.isReady() || !FF.hasLiveParticles()) return 0;
        const {
          engine: IF,
          bB: KF,
          frame: sF
        } = this;
        FF.prepareDraw(this.warnOnce), FF.drawOffset(sF, 0), sF[3] = FF.drawTime();
        const AF = FF.ring.drawStart(),
          uF = FF.ring.drawCount(),
          iF = null !== (cF = FF.ramp) && void 0 !== cF ? cF : this.whiteRamp;
        IF.setState(!1);
        for (const bF of (0, kF.j)(FF.blendMode)) {
          const cF = this.effectFor(bF);
          IF.enableEffect(cF), cF.setTexture("gpuParticleTexture", FF.texture.mirror), cF.setTexture("gpuParticleRampTexture", iF), cF._bindTexture("gpuParticleRecords", FF.records), cF.setMatrix("gpuParticleView", KF.getViewMatrix()), cF.setMatrix("gpuParticleProjection", KF.getProjectionMatrix()), cF.setFloatArray4("gpuParticleSystem", FF.uniforms), cF.setFloat4("gpuParticleFrame", sF[0], sF[1], sF[2], sF[3]), cF.setFloat2("gpuParticleRange", AF, uF), cF.setFloat("gpuParticleRamp", FF.uniforms[zF.s.ramp]), IF.bindBuffers(this.vertexBuffers, null, cF), IF.setAlphaMode((0, kF.g)(bF)), IF.drawArraysType(rF.c.MATERIAL_TriangleStripDrawMode, 0, 4, uF), cF._bindTexture("gpuParticleRecords", null)
        }
        return IF.setAlphaMode(rF.c.ALPHA_DISABLE), uF
      }
      linkPair(FF) {
        this.shader = FF, this.pairFailure = null, this.linkingPair = !0;
        try {
          return this.effect = this.createEffect(FF, ""), this.multiplyEffect = this.createEffect(FF, "#define MULTIPLY_PASS"), this.awaitLink(this.effect), this.awaitLink(this.multiplyEffect), this.pairFailure
        } finally {
          this.linkingPair = !1
        }
      }
      awaitLink(FF) {
        const cF = FF.getPipelineContext(),
          IF = this.gl();
        IF && null === this.pairFailure && (!cF || cF.isParallelCompiled && !cF.program ? this.warnOnce("asyncProgram", "GPU particles: Babylon made a particle program asynchronously, so a failed link shows only after the first systems are made") : cF.isParallelCompiled && cF.program && (IF.getProgramParameter(cF.program, IF.LINK_STATUS) || this.programFailed(function(FF, cF, IF) {
          if (FF.isContextLost()) return PF;
          for (const [KF, sF] of [
              ["VERTEX SHADER", cF.vertexShader],
              ["FRAGMENT SHADER", cF.fragmentShader]
            ]) {
            const cF = sF && !FF.getShaderParameter(sF, FF.COMPILE_STATUS) ? FF.getShaderInfoLog(sF) : null;
            if (cF) return `${KF} ${cF}`
          }
          return FF.getProgramInfoLog(IF) || "a program did not link"
        }(IF, cF, cF.program))))
      }
      gl() {
        return this.engine._gl
      }
      effectFor(FF) {
        return FF === kF.c ? this.multiplyEffect : this.effect
      }
      createEffect(FF, cF) {
        return this.engine.createEffect(FF, [], LF, CF, cF, void 0, void 0, ((cF, IF) => {
          var KF;
          FF === this.shader && this.programFailed(null !== (KF = this.gl()) && void 0 !== KF && KF.isContextLost() ? PF : function(FF) {
            const cF = FF.split("\n    at ")[0];
            return /^\S*@\S*:\d+:\d+/.test(cF) ? "a program failed, its log not in this browser's stack" : cF.replace(/^Error: /, "")
          }(IF))
        }))
      }
      programFailed(FF) {
        this.linkingPair ? this.pairFailure ??= FF : this.fail(FF)
      }
      fail(FF) {
        if (!this.failed) {
          this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${FF}`), this.reportFailure(FF, !1);
          for (const FF of this.bB.uC.slice()) FF instanceof qF && FF.disposeOnStop && FF.dispose()
        }
      }
    }
    var dF = IF(43286);
    class XF extends dF.d {
      createEffect() {
        const FF = super.createEffect(...arguments);
        return lF(FF), yF.has(FF) || (yF.add(FF), FF.onCompileObservable.add((() => {
          lF(FF)
        }))), FF
      }
    }
    const yF = new WeakSet;

    function lF(FF) {
      FF._vertexSourceCodeBeforeMigration = "", FF._fragmentSourceCodeBeforeMigration = ""
    }
    var HF = IF(43655),
      OF = IF(44479),
      UF = IF(43413),
      hF = IF(43614),
      mF = IF(43608),
      nF = IF(43543),
      ZF = IF(44545),
      jF = IF(40513),
      NF = IF(56440),
      wF = IF(56447),
      EF = IF(56451),
      gF = IF(43571),
      WF = IF(4547),
      vF = IF(40395),
      Fc = IF(43782),
      cc = IF(40470),
      Ic = IF(40413);

    function Kc(FF) {
      if (FF.visibility < 1 || !FF.isVisible || !FF.isEnabled() || FF.metadata[Ic.h] || !FF.isReady()) return !0;
      const cF = FF.dL;
      if (!cF || 0 === cF.length) return !0;
      for (let IF = 0; IF < cF.length; IF++) {
        const KF = cF[IF],
          sF = KF.Kz();
        if (!sF || !sF.isReadyForSubMesh(FF, KF, !1)) return !0
      }
      return !1
    }
    class sc {
      constructor(FF, cF) {
        this.Nk = FF, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, cF.onBeforeActiveMeshesEvaluationObservable.add((() => {
          this.armed = !0
        }))
      }
      TG(FF) {
        var cF;
        const IF = this.armed;
        if (this.armed = !1, this.vis = null, !IF) return !1;
        this.culled = 0;
        const {
          Nk: KF
        } = this, sF = null === (cF = KF.sL) || void 0 === cF ? void 0 : cF.visibility;
        if (!sF || !FF || KF.UG.tz) return !1;
        if (!(KF.NG.boF[0] >= cc.f)) return !1;
        const AF = FF.getProjectionMatrix().m;
        if (0 !== AF[15]) return !1;
        const uF = KF.rQ,
          iF = FF.globalPosition,
          bF = this.eye;
        return bF[0] = iF.x + uF[0], bF[1] = iF.y + uF[1], bF[2] = iF.z + uF[2], !!sF.eyeClear(bF[0], bF[1], bF[2], FF.minZ, AF, KF.NG) && (this.vis = sF, this.passable.clear(), this.count = 0, !0)
      }
      see(FF, cF) {
        const IF = this.count++;
        if (IF === this.cellSlots.length) {
          const FF = new Int32Array(2 * IF);
          FF.set(this.cellSlots), this.cellSlots = FF
        }
        this.cellSlots[IF] = cF, this.meshes[IF] = FF
      }
      seeThrough(FF) {
        this.passable.add(FF)
      }
      finish(FF, cF) {
        const {
          vis: IF,
          eye: KF,
          meshes: sF,
          count: AF,
          cellSlots: uF
        } = this, {
          NG: iF
        } = this.Nk, [bF, oF] = iF.boF, rF = null !== IF && IF.update(KF[0], KF[1], KF[2], iF.PG, bF, oF, this.passable);
        let GF = 0;
        for (let kF = 0; kF < AF; kF++) {
          const KF = sF[kF];
          if (rF) {
            const FF = 3 * uF[kF];
            if (FF >= 0 && !IF.isDrawn(cF[FF], cF[FF + 1], cF[FF + 2])) {
              GF++;
              continue
            }
          }
          gF.f.prototype.push.call(FF, KF)
        }
        sF.fill(null, 0, AF), this.count = 0, this.vis = null, this.culled = GF
      }
    }
    var Ac = IF(40450),
      uc = IF(40401),
      ic = IF(43757),
      bc = IF(56454),
      oc = IF(43762),
      rc = IF(43675);
    let Gc = 1;
    const kc = new WeakSet;

    function Qc() {
      return Gc
    }

    function Yc() {
      Gc = Gc >= 1073741823 ? 1 : Gc + 1
    }

    function zc(FF) {
      const cF = FF.metadata;
      if (!cF || !0 !== cF[vF.o]) return;
      const IF = cF[vF.v],
        KF = null === IF || void 0 === IF ? void 0 : IF._noaStamps;
      if (!IF || !KF) return;
      const sF = IF.entries.indexOf(FF);
      sF >= 0 && (KF[sF] = 0)
    }

    function Bc(FF) {
      const cF = FF.dL;
      for (let IF = 0; IF < cF.length; IF++) {
        const FF = cF[IF].Kz();
        if (FF && !FF.isFrozen) return !1
      }
      for (let IF = 0; IF < cF.length; IF++) {
        const FF = cF[IF].Kz();
        FF && kc.add(FF)
      }
      return !0
    }
    let Jc = !1;
    const Sc = new WeakSet;

    function Vc(FF, cF) {
      const IF = FF[cF];
      if ("function" !== typeof IF) throw new Error(`terrainDrawState: Babylon has no ${cF} to hook`);
      return IF
    }

    function tc(FF, cF, IF, KF, sF) {
      const AF = IF.NG.PG,
        uF = new Map;
      let iF = 0;
      const bF = new sc(IF, FF),
        oF = new Ac.d(AF, FF.gY());
      ! function(FF) {
        if (Sc.has(FF) || (Sc.add(FF), FF.onContextLostObservable.add(Yc), FF.EY.add(Yc)), Jc) return;
        Jc = !0;
        const cF = bc.b.prototype,
          IF = Vc(cF, "_markSubMeshesAsDirty");
        Object.assign(cF, {
          _markSubMeshesAsDirty(FF) {
            IF.call(this, FF), zc(this)
          }
        });
        const KF = Vc(rc.c.prototype, "_syncParentEnabledState");
        Object.assign(rc.c.prototype, {
          _syncParentEnabledState() {
            KF.call(this), zc(this)
          }
        });
        const sF = Vc(oc.e.prototype, "resetDrawCache");
        oc.e.prototype.resetDrawCache = function(FF, cF) {
          sF.call(this, FF, cF), zc(this.getMesh())
        };
        const AF = ic.c.prototype,
          uF = Vc(AF, "markDirty");
        AF.markDirty = function(FF) {
          uF.call(this, FF), kc.has(this) && Yc()
        };
        const iF = Vc(AF, "_markAllSubMeshesAsDirty");
        Object.assign(AF, {
          _markAllSubMeshesAsDirty(FF) {
            iF.call(this, FF), kc.has(this) && Yc()
          }
        })
      }(FF.gY());
      let rF = new Float64Array(384),
        GF = new Int32Array(64),
        kF = new Uint8Array(64),
        QF = new Float64Array(64),
        YF = new Int32Array(192),
        zF = 0;
      const BF = [],
        JF = new Float64Array(24),
        SF = () => {
          const FF = BF.pop();
          return void 0 !== FF ? (GF[FF] = 0, FF) : (zF === GF.length && (rF = Rc(rF, new Float64Array(2 * rF.length)), GF = Rc(GF, new Int32Array(2 * GF.length)), kF = Rc(kF, new Uint8Array(2 * kF.length)), QF = Rc(QF, new Float64Array(2 * QF.length)), YF = Rc(YF, new Int32Array(2 * YF.length))), zF++)
        },
        VF = FF => {
          const cF = 6 * FF._noaSlot,
            IF = FF.zoF[0],
            KF = FF.zoF[1];
          rF[cF] = IF.x, rF[cF + 1] = IF.y, rF[cF + 2] = IF.z, rF[cF + 3] = KF.x, rF[cF + 4] = KF.y, rF[cF + 5] = KF.z
        },
        tF = (FF, cF, IF) => {
          if (!IF) return bF.see(FF, -1), !1;
          const KF = Kc(FF);
          return KF && bF.seeThrough(QF[cF]), bF.see(FF, cF), !KF
        };
      let RF = -1;
      return FF.getActiveMeshCandidates = () => {
        const IF = FF.frustumPlanes,
          KF = cF._selectionContent;
        KF.reset(), (IF => {
          const KF = FF.frustumPlanes;
          iF = iF + 1 | 0 || 1;
          const sF = cF.blocks,
            AF = bF.TG(FF.activeCamera),
            uF = AF && !0;
          if (uF) {
            const cF = FF.gY().currentRenderPassId;
            cF !== RF && (RF = cF, Yc())
          }
          const oF = Qc(),
            QF = uF && !1;
          sF.length > 0 && function(FF, cF) {
            for (let IF = 0; IF < 6; IF++) {
              const KF = FF[IF],
                sF = KF.normal;
              cF[4 * IF] = sF.x, cF[4 * IF + 1] = sF.y, cF[4 * IF + 2] = sF.z, cF[4 * IF + 3] = KF.d
            }
          }(KF, JF);
          const zF = rF,
            BF = GF,
            SF = kF;
          for (let FF = 0; FF < sF.length; FF++) {
            const cF = sF[FF];
            if (!Fc.d.IsInFrustum(cF.zoF, KF)) continue;
            const rF = cF.entries;
            {
              const FF = cF._noaSlots,
                KF = cF._noaStamps,
                sF = cF._noaTerrain;
              for (let cF = 0; cF < rF.length; cF++) {
                const GF = FF[cF];
                if (BF[GF] !== iF && (BF[GF] = iF, SF[GF] = pc(zF, 6 * GF, JF) ? 1 : 0), 0 === SF[GF]) continue;
                const kF = rF[cF];
                if (uF && KF[cF] === oF) QF && 1 === sF[cF] && Kc(kF) && 0, bF.see(kF, 1 === sF[cF] ? GF : -1);
                else if (uF) {
                  KF[cF] = oF;
                  const FF = !0 === kF.metadata[uc.j];
                  sF[cF] = FF ? 1 : 0;
                  const IF = tF(kF, GF, FF);
                  !FF || IF && Bc(kF) || (KF[cF] = 0)
                } else AF ? tF(kF, GF, !0 === kF.metadata[uc.j]) : gF.f.prototype.push.call(IF, kF)
              }
              continue
            }
          }
          AF && bF.finish(IF, YF)
        })(KF), oF.apply(KF, FF.activeCamera);
        const AF = cF.YoF;
        for (let FF = 0; FF < AF.length; FF++) {
          const cF = AF[FF];
          cF.isEnabled() && gF.f.prototype.push.call(KF, cF)
        }
        return sF(KF, IF), KF
      }, {
        BoF: () => bF.culled,
        tuF: (FF, cF) => {
          const sF = Math.floor(cF[0] / AF),
            iF = Math.floor(cF[1] / AF),
            bF = Math.floor(cF[2] / AF),
            oF = `${sF}|${iF}|${bF}`;
          let rF = uF.get(oF);
          if (!rF) {
            const FF = [0, 0, 0];
            IF.ksF([sF * AF - 1, iF * AF - 1, bF * AF - 1], null, FF), rF = Object.assign(KF(FF, AF + 2), {
              JoF: oF,
              SoF: 0,
              _selectionId: 0,
              _inFrustum: !1,
              _noaSlot: SF()
            }), VF(rF), QF[rF._noaSlot] = (0, WF.j)(sF, iF, bF), YF[3 * rF._noaSlot] = sF, YF[3 * rF._noaSlot + 1] = iF, YF[3 * rF._noaSlot + 2] = bF, uF.set(oF, rF)
          }
          rF.SoF++, FF.metadata[vF.y] = rF
        },
        uE: FF => {
          const cF = FF.metadata[vF.y];
          cF && (cF.SoF--, cF.SoF <= 0 && (uF.delete(cF.JoF), BF.push(cF._noaSlot)), FF.metadata[vF.y] = null)
        },
        QoF: (FF, cF) => {
          const IF = FF,
            KF = cF.metadata[vF.y];
          (IF._noaSlots ??= []).push(KF._noaSlot), (IF._noaStamps ??= []).push(0), (IF._noaTerrain ??= []).push(0), IF.entries.push(cF)
        },
        removeEntry: (FF, cF) => {
          const IF = FF,
            KF = IF.entries,
            sF = KF.indexOf(cF);
          if (sF < 0) return;
          const AF = IF._noaSlots,
            uF = IF._noaStamps,
            iF = IF._noaTerrain,
            bF = KF.length - 1;
          KF[sF] = KF[bF], AF[sF] = AF[bF], uF[sF] = uF[bF], iF[sF] = iF[bF], KF.pop(), AF.pop(), uF.pop(), iF.pop()
        },
        EIF: FF => {
          for (const cF of uF.values()) {
            cF.ioF.VoF(FF), cF.uoF.VoF(FF);
            for (const IF of cF.zoF) IF.VoF(FF);
            VF(cF)
          }
        }
      }
    }

    function Rc(FF, cF) {
      return cF.set(FF), cF
    }

    function pc(FF, cF, IF) {
      const KF = FF[cF],
        sF = FF[cF + 1],
        AF = FF[cF + 2],
        uF = FF[cF + 3],
        iF = FF[cF + 4],
        bF = FF[cF + 5];
      for (let oF = 0; oF < 24; oF += 4) {
        const FF = IF[oF],
          cF = IF[oF + 1],
          rF = IF[oF + 2];
        if (!(FF * (FF >= 0 ? uF : KF) + cF * (cF >= 0 ? iF : sF) + rF * (rF >= 0 ? bF : AF) + IF[oF + 3] >= 0)) return !1
      }
      return !0
    }
    var fc = IF(40767);
    class Mc {
      constructor(FF, cF) {
        var IF = FF.bB;
        IF.cuF(new EF.b(IF));
        var KF = new NF.e(bF);
        IF.RoF = KF, KF.blocks = [];
        var sF, AF = {},
          iF = [];
        this.textPlanes = iF, this.BoF = () => sF.BoF(), this.EIF = FF => {
          rF(KF, FF), sF.EIF(FF)
        }, this.tuF = (cF, IF, uF) => {
          if (!cF.metadata) throw new Error("Mesh should have mesh.metadata property");
          if (!cF.metadata[vF.v] && !cF.metadata[vF.m]) {
            if (!IF) {
              var bF = KF.YoF;
              if (cF.metadata[vF.D] && !cF.parent) {
                bF = iF;
                var rF = cF.iW().foF;
                cF.metadata[vF.H] = rF.center.length() + rF.radius, cF.WY = !0
              }
              return bF.push(cF), cF.metadata[vF.g] = bF, void(cF.metadata[vF.m] = !0)
            }
            var kF = Math.floor(uF[0] / oF),
              QF = Math.floor(uF[1] / oF),
              YF = Math.floor(uF[2] / oF),
              zF = kF + "|" + QF + "|" + YF,
              BF = AF[zF];
            if (!BF) {
              var JF = [kF * oF, QF * oF, YF * oF],
                SF = [0, 0, 0];
              FF.Nk.ksF(JF, null, SF), BF = GF(SF, oF), KF.blocks.push(BF), AF[zF] = BF, BF.JoF = zF
            }
            sF.tuF(cF, uF), sF.QoF(BF, cF), BF.SoF = (BF.SoF || 0) + 1, cF.metadata[vF.v] = BF, cF.metadata[vF.o] = !0, cF.WY = !0
          }
        }, this.uE = FF => {
          if (FF.metadata) {
            FF.metadata[vF.m] && ((0, WF.q)(FF.metadata[vF.g], FF), FF.metadata[vF.m] = !1), FF.metadata[vF.g] === iF && (FF.WY = !1), FF.metadata[vF.g] = void 0, FF.metadata[vF.H] = void 0;
            var cF = FF.metadata[vF.v];
            cF && cF.entries && (FF.metadata[vF.o] && sF.removeEntry(cF, FF), cF.SoF--, cF.SoF <= 0 && (delete AF[cF.JoF], (0, WF.q)(KF.blocks, cF))), sF.uE(FF), FF.metadata[vF.v] = null, FF.metadata[vF.o] = !1
          }
        }, this.xIF = function(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (FF.metadata[vF.v]) {
            if (FF.metadata[vF.o] === cF) return;
            var IF = FF.metadata[vF.v];
            IF && IF.entries && (cF ? sF.QoF(IF, FF) : sF.removeEntry(IF, FF)), FF.metadata[vF.o] = cF
          } else {
            if (FF.metadata[vF.m] === cF) return;
            var AF = FF.metadata[vF.g] || KF.YoF;
            cF ? AF.push(FF) : (0, WF.q)(AF, FF), FF.metadata[vF.m] = cF
          }
        };
        var bF = () => {},
          oF = cF * FF.Nk.NG.PG,
          rF = (FF, cF) => {
            FF.blocks.forEach((FF => {
              FF.ioF.VoF(cF), FF.uoF.VoF(cF), FF.zoF.forEach((FF => FF.VoF(cF))), FF.blocks && rF(FF, cF)
            }))
          },
          GF = (FF, cF) => {
            var IF = new uF.vY(FF[0], FF[1], FF[2]),
              KF = new uF.vY(FF[0] + cF, FF[1] + cF, FF[2] + cF);
            return new wF.e(IF, KF, void 0, void 0, void 0, bF)
          };
        sF = tc(IF, KF, FF.Nk, GF, ((FF, cF) => {
          for (var IF = 0; IF < iF.length; IF++) {
            var KF = iF[IF];
            KF.isEnabled(!1) && ((0, fc.c)(KF, cF) && gF.f.prototype.push.call(FF, KF))
          }
        }))
      }
    }

    function ec(FF) {
      const {
        holderPosition: cF,
        holderRotation: IF,
        GcF: KF,
        fov: sF,
        near: AF,
        far: uF
      } = FF.model.rcF, iF = FF.aoF;
      iF.position.gIF(cF[0], cF[1], cF[2]), iF.rotation.gIF(IF[0], IF[1], IF[2]);
      const bF = FF.camera;
      bF.position.gIF(KF[0], KF[1], KF[2]), bF.fov = sF, bF.minZ = AF, bF.maxZ = uF
    }

    function Dc(FF) {
      const cF = FF.gY(),
        IF = cF,
        KF = IF._gl;
      if (!KF || IF.Lz < 2 || cF.RuF || KF.getParameter(KF.DEPTH_BITS) < 24) return !1;
      const sF = FF._renderingManager,
        AF = sF.getRenderingGroup(-1),
        uF = sF.getRenderingGroup(0),
        iF = hF.c.prototype.render;
      return AF.render = function(FF, cF, IF, KF, sF, AF, bF, oF, rF) {
        (FF || uF._empty) && iF.call(this, FF, cF, IF, KF, sF, AF, bF, oF, rF)
      }, uF.render = function(FF, IF, sF, uF) {
        let bF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          oF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          GF = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          kF = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          QF = arguments.length > 8 ? arguments[8] : void 0;
        FF ? iF.call(this, FF, IF, sF, uF, bF, oF, GF, kF, QF) : (cF.setAlphaMode(rF.c.ALPHA_DISABLE), iF.call(this, null, !1, !1, uF, bF, oF, GF, !1), AF._empty || (KF.depthRange(1, 1), iF.call(AF, null, IF, sF, uF, bF, oF, GF, kF, QF), KF.depthRange(0, 1)), iF.call(this, null, IF, sF, uF, !1, !1, !1, kF, QF))
      }, !0
    }

    function Lc(FF, cF) {
      return [cF, jF.h].map(((cF, IF) => {
        const KF = new sF.e("light", uF.vY.FromArray(cF), FF);
        return KF.diffuse = AF.Color3.FromArray([1, 1, 1]), KF.specular = AF.Color3.FromArray([1, 1, 1]), KF.intensity = jF.e[IF], KF
      }))
    }
    class Cc extends bF.b {
      constructor() {
        super(...arguments), this.heldTexture = null
      }
      get texture() {
        return this.heldTexture
      }
      set texture(FF) {
        var cF;
        this.heldTexture = FF, this.particleTexture = null !== (cF = null === FF || void 0 === FF ? void 0 : FF.mirror) && void 0 !== cF ? cF : null
      }
      isEmitting() {
        return this.isStarted() && !this._stopped
      }
      dispose() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        FF && (this.particleTexture = null, (0, oF.F)(this.heldTexture), this.heldTexture = null), super.dispose(FF, cF, IF)
      }
    }

    function xc(FF, cF, IF, KF) {
      return cF && !cF.failed ? cF.OE(IF, KF) : new Cc(IF, KF, FF)
    }
    const ac = new WeakMap;

    function qc(FF, cF, IF) {
      var KF;
      let sF = null !== (KF = ac.get(FF)) && void 0 !== KF ? KF : null;
      return !sF && FF.gY().Lz >= 2 && (sF = new TF(FF, (cF => {
        console.error(`Particle programs failed in scene ${FF.uid}: ${cF}`)
      })), ac.set(FF, sF)), xc(FF, sF, cF, IF)
    }
    const Pc = KF.e.Zero();
    const Tc = {
      MAF: function(FF, cF) {
        return new XF(FF, cF.eZ, {
          preserveDrawingBuffer: cF.preserveDrawingBuffer,
          powerPreference: "high-performance",
          alpha: !1,
          stencil: !1
        })
      },
      ToF: function(FF, cF) {
        ! function(FF, cF, IF) {
          const KF = new nF.c(FF.engine);
          FF.bB = KF, KF.detachControl(), KF.autoClear = !1, mF.e.MIN_RENDERINGGROUPS = -1;
          for (let AF = mF.e.MIN_RENDERINGGROUPS; AF <= 1; AF++) KF.setRenderingOrder(AF, hF.c.PainterSortCompare, hF.c.PainterSortCompare, hF.c.PainterSortCompare);
          KF.setRenderingAutoClearDepthStencil(0, !1), UF.c.Enabled = !1, FF.LoF = new Mc(FF, Math.round(cF.CoF)), FF.aoF = new OF.d("camHolder", KF), FF.camera = new HF.c("camera", new uF.vY(0, 0, 0), KF), FF.camera.parent = FF.aoF, ec(FF), (0, jF.k)(FF, ((FF, cF, IF) => (0, ZF.j)(cF, IF, FF.bB))), KF.clearColor = AF.c.FromArray(cF.clearColor), KF.ambientColor = AF.Color3.FromArray(cF.ambientColor);
          const sF = IF(KF, cF.PoF);
          KF.onNewLightAddedObservable.add((FF => {
            sF.some((cF => cF === FF)) || console.error(`Light "${FF.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
          })), KF.skipPointerMovePicking = !0
        }(FF, cF, Lc), Dc(FF.bB)
      },
      xoF: ec,
      setBabylonFog: function(FF, cF, IF, KF) {
        const sF = FF.bB;
        sF.fogMode = 3, sF.fogStart = cF, sF.fogEnd = IF, sF.fogColor.set(KF[0], KF[1], KF[2])
      },
      XoF: function(FF, cF, IF) {
        return FF.engine.Lz >= 2 && !FF.yoF && (FF.yoF = new TF(FF.bB, FF.loF)), xc(FF.bB, FF.yoF, cF, IF)
      },
      UoF: function(FF, cF) {
        FF.bB.uC.forEach((IF => {
          if (IF instanceof qF) return void IF.EIF(cF, FF.Nk.rQ);
          const KF = IF;
          if (KF.emitter.getConnectedParticleSystems)
            for (const FF of KF._particles) FF.position.set(FF.position.x - cF[0], FF.position.y - cF[1], FF.position.z - cF[2]);
          else {
            if (!KF.worldOffset) throw new Error("Particle system has no world offset");
            KF.worldOffset.x = -FF.Nk.rQ[0], KF.worldOffset.y = -FF.Nk.rQ[1], KF.worldOffset.z = -FF.Nk.rQ[2]
          }
        }))
      },
      linesFromArrays: function(FF, cF, IF) {
        const KF = new iF.d(cF, FF.bB, null, void 0, void 0, !1);
        return (0, ZF.f)(cF, IF, FF.bB, KF), KF
      },
      oB: zc,
      HoF: function(FF, cF) {
        return Pc.origin.vy(cF.origin), Pc.direction.vy(cF.direction), Pc.length = cF.length, Pc.epsilon = cF.epsilon, Pc.HoF(FF, !1, void 0, !1, void 0, !0).pickedPoint
      }
    }
  },
  44494: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => hF,
      h: () => VF,
      i: () => EF
    });
    var KF = IF(43718),
      sF = IF(44499),
      AF = IF(44553),
      uF = IF(44508),
      iF = IF(40813),
      bF = IF(40816),
      oF = IF(40821),
      rF = IF(40825),
      GF = IF(40298),
      kF = IF(40249),
      QF = IF(40253),
      YF = IF(44512),
      zF = IF(40220),
      BF = IF(40239),
      JF = IF(40205);

    function SF(FF, cF) {
      return Object.assign((function(FF, IF, KF, sF) {
        return cF(this.featureState, FF, IF, KF, sF)
      }), {
        fG: FF
      })
    }

    function VF(FF) {
      const cF = class extends YF.c {
          constructor(cF, IF) {
            const KF = (0, BF.gb)(cF),
              sF = KF && (0, BF.C)(KF, FF.name);
            for (var AF = arguments.length, uF = new Array(AF > 2 ? AF - 2 : 0), iF = 2; iF < AF; iF++) uF[iF - 2] = arguments[iF];
            super(cF, FF.name, FF.priority, sF ? sF.defines : FF.defines(...uF), !1), this.featureState = void 0, this.featureState = IF, this._pluginManager._addPlugin(this), this._enable(!0), (0, BF.D)(this._material, FF, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return FF.className
          }
          isCompatible(FF) {
            return FF === JF.e.GLSL || FF === JF.e.WGSL
          }
        },
        IF = (0, zF.j)(FF);
      for (const [KF, sF] of Object.entries(zF.e)) {
        const AF = FF[KF];
        if (AF) {
          const FF = IF[KF];
          Object.defineProperty(cF.prototype, sF, {
            value: SF(AF, FF),
            writable: !0,
            configurable: !0
          })
        }
      }
      return cF
    }
    class tF extends(VF(iF.c)) {}
    var RF = IF(43286),
      pF = IF(44520),
      fF = IF(44522);

    function MF(FF, cF, IF) {
      return (0, fF.h)(IF, cF.urls, (() => async function(FF, cF, IF) {
        const {
          width: KF
        } = FF[0].getSize(), sF = FF.map(((FF, IF) => {
          var sF;
          const AF = Math.round(FF.getSize().height / KF),
            uF = null === cF || void 0 === cF ? void 0 : cF[IF];
          return {
            pixels: uF && uF.byteLength === KF * KF * AF * 4 ? uF : null !== (sF = eF.get(FF.getInternalTexture())) && void 0 !== sF ? sF : FF._readPixelsSync(),
            layers: AF
          }
        })), AF = Math.min(IF.gY().getCaps().texture2DArrayMaxLayerCount, 256), iF = (0, fF.e)(sF, KF, AF).map((FF => {
          let {
            pixels: cF,
            layers: sF
          } = FF;
          return {
            atlas: new pF.e(cF, KF, KF, sF, RF.d.TEXTUREFORMAT_RGBA, IF, !0, !1, uF.b.NEAREST_NEAREST_MIPLINEAR),
            layers: sF
          }
        }));
        return FF.forEach(((FF, cF) => {
          const KF = FF.getInternalTexture();
          eF.has(KF) || (! function(FF, cF) {
            const IF = cF.createRawTexture(new Uint8Array(4), 1, 1, RF.d.TEXTUREFORMAT_RGBA, !1, !1, uF.b.NEAREST_SAMPLINGMODE);
            FF._hardwareTexture.release(), cF.unbindAllTextures(), IF._swapAndDie(FF, !1)
          }(KF, IF.gY()), eF.set(KF, sF[cF].pixels))
        })), iF
      }(FF, cF.pixels, IF)))
    }
    const eF = new WeakMap;
    var DF = IF(40827);
    class LF extends(VF(bF.h)) {
      constructor(FF, cF) {
        super(FF, cF), this.loaded = new Set, this.mirrors = void 0, this.mirrors = cF.textures.map((FF => FF.mirror)), cF.useWebGL2 && !cF.imagesPerAtlas.length && cF.textureAtlases.splice(0, cF.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((FF, cF) => {
          FF.onLoadObservable.add((FF => {
            this.setTextureArrayData(FF, cF).catch((FF => {
              console.error(`Failed to build the texture arrays, at atlas ${cF}`, FF)
            }))
          }))
        })), (0, DF.h)(cF, FF.shaderLanguage)
      }
      async setTextureArrayData(FF, cF) {
        const IF = this.featureState,
          {
            width: KF,
            height: sF
          } = FF.getSize(),
          AF = this._material.shaderLanguage;
        if (!IF.useWebGL2) return void(0, DF.f)(this._material, IF, cF, KF, Math.round(sF / KF), AF);
        if (this.loaded.add(cF), this.loaded.size < this.mirrors.length) return;
        const uF = await MF(this.mirrors, IF.sources, this._material.vN());
        (0, DF.b)(this._material, IF, uF, KF, AF)
      }
    }
    var CF = IF(44528),
      xF = IF(43773),
      aF = IF(40068),
      qF = IF(44536),
      PF = IF(43880),
      TF = IF(43762),
      dF = IF(44479),
      XF = IF(40491),
      yF = IF(44545);
    class lF extends CF.c {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const HF = {
      Mesh: qF.e,
      TransformNode: dF.d,
      zG: CF.c,
      VertexBuffer: CF.f,
      BoundingInfo: xF.d,
      vY: aF.vY,
      ArenaBuffer: lF,
      SubMesh: TF.e,
      VertexData: PF.d,
      MirroredGeometry: yF.e,
      meshFromArrays: yF.f,
      plainMeshFromArrays: yF.j
    };
    (0, XF.f)(HF);
    var OF = IF(40341);
    class UF extends(VF(rF.i)) {
      constructor(FF, cF) {
        if (super(FF, cF), FF instanceof KF.StandardMaterial && cF.dirLightCount > 0) {
          const cF = FF,
            IF = cF._blockDirtyMechanism;
          cF._blockDirtyMechanism = !0, FF.disableLighting = !0, cF._blockDirtyMechanism = IF;
          const KF = (0, BF.gb)(FF);
          KF && (KF.disableLighting = !0, (0, BF.fb)(KF))
        }(0, OF.l)(FF)
      }
      dispose(FF) {
        (0, OF.p)(this._material), super.dispose(FF)
      }
    }

    function hF(FF, cF) {
      if (!(cF instanceof KF.StandardMaterial) || cF.specularTexture) return;
      const {
        r: IF,
        g: sF,
        b: AF
      } = cF.specularColor;
      0 === IF && 0 === sF && 0 === AF && (FF.SPECULARTERM = !1)
    }(0, rF.f)({
      disableUnusedSpecularTerm: hF
    });
    var mF = IF(40261),
      nF = IF(40503);
    const ZF = new RegExp(`^#define ${oF.d}\\s*$`, "m");
    class jF extends(VF(oF.j)) {
      constructor(FF, cF) {
        super(FF, cF), this.lY = !1, cF.ditherOnlyWhileFading && (nF.d.add(FF), this.prewarmDitherTwins(FF))
      }
      prewarmDitherTwins(FF) {
        const cF = new WeakSet;
        FF.onEffectCreatedObservable.add((IF => {
          let {
            effect: KF,
            subMesh: sF
          } = IF;
          if (this.featureState.prewarmingDither || cF.has(KF)) return;
          cF.add(KF);
          const AF = null === sF || void 0 === sF ? void 0 : sF.getMesh();
          AF && !ZF.test(KF.defines) && FF.vN().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(AF) || cF.delete(KF)
          }))
        }))
      }
      prewarmDither(FF) {
        if (this.lY || FF.Ix()) return !1;
        const cF = new TF.e(0, 0, 0, 0, 0, FF, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(FF, cF)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== cF.effect
      }
      dispose(FF) {
        this.lY = !0, super.dispose(FF)
      }
    }
    class NF extends(VF(GF.e)) {}
    const wF = new Map;

    function EF(FF, cF) {
      wF.set(FF, cF)
    }
    EF(iF.c, tF), EF(bF.h, LF), EF(oF.j, jF), EF(rF.i, UF), EF(GF.e, NF), (0, kF.e)({
      create: (FF, cF) => {
        const IF = new KF.StandardMaterial(FF.name, cF);
        return (0, mF.v)(FF, IF), IF.detailMap._pluginDefineNames
      },
      write: (FF, cF, IF) => {
        (0, mF.Y)(FF.mirror, cF, IF)
      },
      addFeature: (FF, cF, IF) => {
        const KF = wF.get(cF.feature);
        if (!KF) throw new Error(`${cF.feature.name} has no plugin class (registerPluginClass)`);
        new KF(FF.mirror, cF.state, ...IF)
      },
      texture: (FF, cF, IF) => {
        let {
          url: KF,
          noMipmap: sF,
          invertY: AF,
          samplingMode: iF,
          data: bF,
          sets: oF
        } = IF;
        if (!bF) {
          const IF = new uF.b(KF, cF, sF, AF, iF);
          return Object.assign(IF, oF), void(0, QF.J)(FF, IF)
        }
        const rF = {},
          GF = new Promise(((FF, cF) => {
            rF.onLoad = FF, rF.onError = (FF, IF) => {
              cF(new Error(`${bF.context}: ${(null===IF||void 0===IF?void 0:IF.message)||FF||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: kF,
            bytes: YF,
            label: zF
          } = bF,
          BF = {
            noMipmap: sF,
            invertY: !1,
            samplingMode: iF,
            ...rF,
            mimeType: kF,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          JF = new uF.b(null, cF, BF);
        mF.y.set(JF, GF), Object.assign(JF, oF), JF.updateURL(KF, YF);
        const SF = JF.getInternalTexture();
        SF && (SF.label = zF), FF.uvSet = JF.coordinatesIndex, FF.matrix.set((0, mF.S)(JF)), (0, QF.J)(FF, JF)
      },
      cube: (FF, cF, IF) => {
        let {
          rootUrl: KF,
          files: AF,
          noMipmap: iF,
          luminance: bF
        } = IF;
        const {
          samplingMode: oF
        } = FF.sampler, rF = oF === (0, QF.C)(iF) ? null : () => {
          (0, mF.R)(GF, oF)
        }, GF = new sF.e(KF, cF, null, iF, AF, rF, null, (0, QF.A)(bF));
        GF.coordinatesMode = uF.b.SKYBOX_MODE, (0, QF.J)(FF, GF)
      },
      canvas: (FF, cF, IF) => {
        let {
          width: KF,
          height: sF,
          mipmaps: iF,
          samplingMode: bF,
          hasAlpha: oF = !1,
          wrap: rF = uF.b.CLAMP_ADDRESSMODE
        } = IF;
        const GF = new AF.b(cF, {
          width: KF,
          height: sF
        }, FF, iF, bF);
        GF.hasAlpha = oF, GF.wrapU = rF, GF.wrapV = rF;
        const kF = (0, mF.G)(GF);
        return (0, mF.I)(kF, GF), kF
      }
    })
  },
  44545: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => rF,
      f: () => GF,
      j: () => kF
    });
    var KF = IF(44528),
      sF = IF(43527),
      AF = IF(43773),
      uF = IF(43884),
      iF = IF(44536),
      bF = IF(43880),
      oF = IF(40381);
    class rF extends uF.d {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (FF, cF) => {
          this.releaseUnlessInstanced(cF)
        }, this.onLinked = null
      }
      link(FF) {
        var cF;
        (0, oF.k)(FF), this.model = FF, null === (cF = this.onLinked) || void 0 === cF || cF.call(this, FF)
      }
      relink() {
        this.release();
        const FF = [];
        for (const sF of Object.values(this._vertexBuffers))
          if (!sF.getIsInstanced()) {
            const {
              byteOffset: cF,
              byteStride: IF,
              type: KF,
              normalized: AF
            } = sF;
            FF.push({
              kind: sF.getKind(),
              data: sF.getData(),
              offset: cF,
              stride: IF,
              components: sF.getSize(),
              glType: KF,
              isNormalized: AF
            })
          } const cF = this._indices.length ? this._indices : null,
          {
            minimum: IF,
            maximum: KF
          } = this.extend;
        this.link(new oF.d(FF, cF, this.getTotalVertices(), new Float64Array(IF.fuF()), new Float64Array(KF.fuF())))
      }
      copy(FF) {
        if (!this.model) return super.copy(FF);
        const cF = new rF(FF, this.vN()),
          IF = this.MuF(void 0, !0);
        IF && cF.setIndices(IF);
        let uF = !1;
        for (const AF in this._vertexBuffers) {
          const FF = this._vertexBuffers[AF],
            IF = FF.getData();
          if (!IF) continue;
          const iF = FF.getSize(),
            {
              type: bF,
              byteOffset: oF,
              byteStride: rF,
              normalized: GF
            } = FF;
          uF ||= FF.isUpdatable();
          const kF = FF.getIsInstanced() ? (IF instanceof Array ? 4 * IF.length : IF.byteLength) / rF : this.getTotalVertices(),
            QF = (0, sF.o)(IF, iF, bF, oF, rF, kF, !0),
            YF = {
              updatable: FF.isUpdatable(),
              stride: iF,
              type: bF,
              normalized: GF,
              takeBufferOwnership: !0,
              instanced: FF.getIsInstanced()
            };
          cF.setVerticesBuffer(new KF.f(this.gY(), QF, AF, YF), kF)
        }
        return cF._updatable = uF, cF._boundingInfo = new AF.d(this.extend.minimum, this.extend.maximum), cF.relink(), cF
      }
      static mergeMeshes(FF, cF, IF, KF, sF, AF) {
        const bF = FF[0].vN(),
          oF = new iF.e(FF[0].name + "_merged", bF),
          GF = new rF(uF.d.RandomId(), bF, void 0, !1, oF);
        try {
          if (!iF.e.MergeMeshes(FF, cF, IF, oF, sF, AF)) return oF.dispose(), null
        } catch (kF) {
          throw oF.dispose(), kF
        }
        return GF.relink(), oF
      }
      removeVerticesData(FF) {
        this.releaseUnlessInstanced(FF), super.removeVerticesData(FF)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(FF) {
        var cF;
        FF && null !== (cF = this.getVertexBuffer(FF)) && void 0 !== cF && cF.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, oF.q)(this.model), this.model = null)
      }
    }

    function GF(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new iF.e(FF, IF);
      const sF = (0, oF.i)(cF),
        {
          positions: AF,
          normals: GF,
          uvs: kF,
          indices: QF,
          named: YF = {}
        } = cF,
        zF = new bF.d;
      zF.positions = AF, zF.normals = null !== GF && void 0 !== GF ? GF : null, zF.uvs = null !== kF && void 0 !== kF ? kF : null, zF.indices = QF;
      const BF = new rF(uF.d.RandomId(), IF, zF, !1, KF);
      for (const {
          kind: uF,
          components: iF
        }
        of sF.vertexAttributes) uF in YF && KF.setVerticesData(uF, YF[uF], !1, iF);
      return BF.link(sF), KF
    }

    function kF(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const sF = new iF.e(FF, IF),
        {
          positions: AF,
          normals: uF,
          uvs: oF,
          indices: rF
        } = cF;
      return Object.assign(new bF.d, {
        positions: AF,
        normals: uF,
        uvs: oF,
        indices: rF
      }).applyToMesh(sF, KF), sF
    }
  },
  41739: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => KF,
      f: () => uF,
      h: () => AF,
      j: () => sF,
      n: () => iF,
      p: () => oF,
      r: () => rF,
      s: () => bF
    });
    const KF = 16,
      sF = 256,
      AF = {
        position: 0,
        time: 3,
        direction: 4,
        lifeTime: 7,
        size: 8,
        seed: 9,
        colour: 12
      },
      uF = 16,
      iF = 256,
      bF = {
        gravity: 0,
        colorCount: 3,
        colorDead: 4,
        velocityCount: 8,
        remapCount: 9,
        ramp: 10,
        colorPositions: 12,
        color1: 12 + KF,
        color2: 12 + 5 * KF,
        TB: 12 + 9 * KF,
        remap: 12 + 13 * KF
      },
      oF = 12 + 17 * KF,
      rF = [bF.colorCount, bF.velocityCount, bF.remapCount, bF.ramp]
  },
  41737: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => BF,
      f: () => VF
    });
    var KF = IF(40104),
      sF = IF(40068),
      AF = IF(40253),
      uF = IF(41739);
    class iF {
      constructor(FF) {
        this.capacity = FF, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
        const cF = Math.max(1, FF);
        this.records = new Float32Array(cF * uF.f), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(cF).fill(-1 / 0)
      }
      restart() {
        this.cursor = 0, this.highWater = 0
      }
      clear() {
        this.deaths.fill(-1 / 0), this.restart(), this.uploadFrom = -1, this.wrapTo = 0
      }
      freeSlot(FF) {
        const cF = this.capacity;
        for (let IF = 0; IF < cF; IF++) {
          const IF = this.cursor;
          if (this.cursor = IF + 1 === cF ? 0 : IF + 1, this.deaths[IF] <= FF) return IF
        }
        return -1
      }
      written(FF, cF) {
        this.deaths[FF] = cF, FF >= this.highWater && (this.highWater = FF + 1), this.uploadFrom < 0 ? (this.uploadFrom = FF, this.uploadTo = FF + 1) : FF >= this.uploadFrom && 0 === this.wrapTo ? this.uploadTo = Math.max(this.uploadTo, FF + 1) : this.wrapTo = Math.max(this.wrapTo, FF + 1)
      }
      shiftTimes(FF) {
        const cF = this.records,
          IF = this.highWater * uF.f;
        for (let KF = uF.h.time; KF < IF; KF += uF.f) cF[KF] -= FF;
        this.highWater > 0 && (this.uploadFrom = 0, this.uploadTo = this.highWater, this.wrapTo = 0)
      }
      takeUploads(FF) {
        this.uploadFrom >= 0 && (FF(this.uploadFrom, this.uploadTo), this.wrapTo > 0 && FF(0, this.wrapTo)), this.uploadFrom = -1, this.wrapTo = 0
      }
      liveCount(FF) {
        let cF = 0;
        for (let IF = 0; IF < this.highWater; IF++) this.deaths[IF] > FF && cF++;
        return cF
      }
      drawCount() {
        return this.highWater
      }
      drawStart() {
        return this.cursor < this.highWater ? this.cursor : 0
      }
    }
    var bF = IF(40175),
      oF = IF(41742),
      rF = IF(41749),
      GF = IF(41758);
    class kF {
      constructor() {
        this.particleEmitterType = new rF.d, this.texture = null, this.blendMode = GF.d, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = .01, this.gravity = sF.vY.Zero(), this.worldOffset = new sF.vY(0, 0, 0), this.color1 = new bF.c(1, 1, 1, 1), this.color2 = new bF.c(1, 1, 1, 1), this.colorDead = new bF.c(0, 0, 0, 1), this.useRampGradients = !1, this.disposeOnStop = !1, this.colorGradients = null, this.velocityGradients = null, this.colorRemapGradients = null, this.rampGradients = null
      }
      get direction1() {
        var FF;
        return null !== (FF = QF(this).direction1) && void 0 !== FF ? FF : sF.vY.Zero()
      }
      set direction1(FF) {
        const cF = QF(this);
        cF.direction1 && (cF.direction1 = FF)
      }
      get direction2() {
        var FF;
        return null !== (FF = QF(this).direction2) && void 0 !== FF ? FF : sF.vY.Zero()
      }
      set direction2(FF) {
        const cF = QF(this);
        cF.direction2 && (cF.direction2 = FF)
      }
      get minEmitBox() {
        var FF;
        return null !== (FF = QF(this).minEmitBox) && void 0 !== FF ? FF : sF.vY.Zero()
      }
      set minEmitBox(FF) {
        const cF = QF(this);
        cF.minEmitBox && (cF.minEmitBox = FF)
      }
      get maxEmitBox() {
        var FF;
        return null !== (FF = QF(this).maxEmitBox) && void 0 !== FF ? FF : sF.vY.Zero()
      }
      set maxEmitBox(FF) {
        const cF = QF(this);
        cF.maxEmitBox && (cF.maxEmitBox = FF)
      }
      createBoxEmitter(FF, cF, IF, KF) {
        const sF = new rF.d;
        return this.particleEmitterType = sF, sF.direction1 = FF, sF.direction2 = cF, sF.minEmitBox = IF, sF.maxEmitBox = KF, sF
      }
      addColorGradient(FF, cF, IF) {
        return this.colorGradients ??= [], this.colorGradients.push(new oF.d(FF, cF, IF)), this.colorGradients.sort(YF), this
      }
      removeColorGradient(FF) {
        return zF(this.colorGradients, FF), this
      }
      getColorGradients() {
        return this.colorGradients
      }
      addVelocityGradient(FF, cF, IF) {
        return this.velocityGradients ??= [], this.velocityGradients.push(new oF.j(FF, cF, IF)), this.velocityGradients.sort(YF), this
      }
      getVelocityGradients() {
        return this.velocityGradients
      }
      addColorRemapGradient(FF, cF, IF) {
        return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new oF.j(FF, cF, IF)), this.colorRemapGradients.sort(YF), this
      }
      getColorRemapGradients() {
        return this.colorRemapGradients
      }
      addRampGradient(FF, cF) {
        return this.rampGradients ??= [], this.rampGradients.push(new oF.g(FF, cF)), this.rampGradients.sort(YF), this
      }
      removeRampGradient(FF) {
        return zF(this.rampGradients, FF), this
      }
      getRampGradients() {
        return this.rampGradients
      }
    }

    function QF(FF) {
      return FF.particleEmitterType
    }

    function YF(FF, cF) {
      return FF.gradient < cF.gradient ? -1 : FF.gradient > cF.gradient ? 1 : 0
    }

    function zF(FF, cF) {
      const IF = FF ? FF.findIndex((FF => FF.gradient === cF)) : -1;
      IF >= 0 && FF.splice(IF, 1)
    }
    class BF extends kF {
      constructor(FF, cF, IF) {
        super(), this.name = FF, this.host = IF, this.onDispose = JF, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = sF.vY.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 / 0, this.newPartsExcess = 0, this.started = !1, this.stopped = !1, this.alive = !1, this.lY = !1, this.emitterMatrix = new sF.Matrix, this.inverseEmitterMatrix = new sF.Matrix, this.spawned = {
          position: new sF.vY,
          direction: new sF.vY
        }, this.ring = new iF(cF)
      }
      get emitter() {
        return this.emitterValue
      }
      set emitter(FF) {
        var cF;
        null === (cF = this.emitterDisposed) || void 0 === cF || cF.remove(), this.emitterDisposed = null, this.emitterValue = FF, FF && tF(FF) && (this.emitterDisposed = FF.Iw.add((() => {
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
        return !this.lY && null !== this.emitterValue && this.host.canDraw(this)
      }
      dispose() {
        var FF;
        let cF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this.lY || (this.lY = !0, null === (FF = this.emitterDisposed) || void 0 === FF || FF.remove(), this.emitterDisposed = null, cF && ((0, AF.F)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
      }
      reset() {
        this.liveUntil = -1 / 0, this.alive = !1, this.ring.clear()
      }
      getActiveCount() {
        return this.ring.liveCount(this.time)
      }
      animateIfActive(FF) {
        const cF = this.emitter;
        return !!cF && !(tF(cF) && !cF.isEnabled()) && this.animate(FF)
      }
      animate(FF) {
        if (!this.started) return !1;
        if (!this.isReady()) return this.endIfSpent(), !1;
        const cF = this.updateSpeed * FF;
        let IF;
        return this.manualEmitCount > -1 ? (IF = this.manualEmitCount, this.newPartsExcess = 0, this.manualEmitCount = 0) : (IF = this.emitRate * cF | 0, this.newPartsExcess += this.emitRate * cF - IF), this.newPartsExcess > 1 && (IF += this.newPartsExcess | 0, this.newPartsExcess -= this.newPartsExcess | 0), this.stopped && (IF = 0), this.alive = this.liveUntil > this.time, this.time += cF, this.time - this.epoch > 4096 && (this.ring.shiftTimes(this.time - this.epoch), this.epoch = this.time), IF > 0 && this.spawn(IF), !(this.stopped && !this.alive && this.end()) && (0 === this.manualEmitCount && this.disposeOnStop && (this.stopped = !0), !0)
      }
      endIfSpent() {
        this.started && this.stopped && !this.lY && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
      }
      end() {
        var FF;
        return this.started = !1, null === (FF = this.onAnimationEnd) || void 0 === FF || FF.call(this), !!this.lY || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
      }
      hasLiveParticles() {
        return this.liveUntil > this.time
      }
      drawOffset(FF, cF) {
        FF[cF] = this.anchor[0] + this.shift[0] + this.worldOffset.x, FF[cF + 1] = this.anchor[1] + this.shift[1] + this.worldOffset.y, FF[cF + 2] = this.anchor[2] + this.shift[2] + this.worldOffset.z
      }
      drawTime() {
        return this.time - this.epoch
      }
      EIF(FF, cF) {
        this.emitterValue && tF(this.emitterValue) ? (this.shift[0] -= FF[0], this.shift[1] -= FF[1], this.shift[2] -= FF[2]) : this.worldOffset.set(-cF[0], -cF[1], -cF[2])
      }
      spawn(FF) {
        var cF, IF;
        const AF = this.emitterValue,
          iF = tF(AF) ? AF.getWorldMatrix() : sF.Matrix.TranslationToRef(AF.x, AF.y, AF.z, this.emitterMatrix);
        iF.invertToRef(this.inverseEmitterMatrix);
        const {
          position: bF,
          direction: oF
        } = this.spawned, rF = this.spawned, GF = this.ring, kF = this.liveUntil <= this.time;
        kF && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, GF.restart());
        const {
          records: QF,
          recordBits: YF
        } = GF, zF = uF.h, BF = null === (cF = this.getColorGradients()) || void 0 === cF ? void 0 : cF[0], JF = BF ? BF.color1 : this.color1, SF = BF ? null !== (IF = BF.color2) && void 0 !== IF ? IF : BF.color1 : this.color2;
        for (let sF = 0; sF < FF; sF++) {
          const FF = GF.freeSlot(this.time);
          if (FF < 0) break;
          const cF = (0, KF.RandomRange)(this.minLifeTime, this.maxLifeTime),
            IF = (0, KF.RandomRange)(this.minEmitPower, this.maxEmitPower);
          this.particleEmitterType.startPositionFunction(iF, bF, rF, !1), this.particleEmitterType.startDirectionFunction(iF, oF, rF, !1, this.inverseEmitterMatrix), 0 === IF ? oF.set(0, 0, 0) : oF.scaleInPlace(IF);
          const AF = (0, KF.RandomRange)(this.minSize, this.maxSize);
          kF && 0 === sF && (this.anchor[0] = bF.x, this.anchor[1] = bF.y, this.anchor[2] = bF.z);
          const BF = FF * uF.f;
          QF[BF + zF.position] = bF.x - this.anchor[0] - this.shift[0], QF[BF + zF.position + 1] = bF.y - this.anchor[1] - this.shift[1], QF[BF + zF.position + 2] = bF.z - this.anchor[2] - this.shift[2], QF[BF + zF.time] = this.time - this.epoch, QF[BF + zF.direction] = oF.x, QF[BF + zF.direction + 1] = oF.y, QF[BF + zF.direction + 2] = oF.z, QF[BF + zF.lifeTime] = cF, QF[BF + zF.size] = AF, YF[BF + zF.seed] = 4294967296 * Math.random() >>> 0;
          const VF = Math.random();
          QF[BF + zF.colour] = JF.r + (SF.r - JF.r) * VF, QF[BF + zF.colour + 1] = JF.g + (SF.g - JF.g) * VF, QF[BF + zF.colour + 2] = JF.b + (SF.b - JF.b) * VF, QF[BF + zF.colour + 3] = JF.a + (SF.a - JF.a) * VF;
          const tF = this.time + cF;
          tF > this.liveUntil && (this.liveUntil = tF), GF.written(FF, tF)
        }
      }
    }

    function JF() {}
    const SF = 5;

    function VF(FF, cF) {
      const IF = [];
      let KF = 0;
      for (const sF of FF) sF.isReady() || (KF++, IF.length < SF && IF.push(`${cF} particle system ${sF.name}`));
      return KF > IF.length && IF.push(`${KF-IF.length} more ${cF} particle systems`), IF
    }

    function tF(FF) {
      return void 0 !== FF.position
    }
  },
  56438: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => BF,
      g: () => iF,
      i: () => uF,
      l: () => oF
    });
    var KF = IF(40175),
      sF = IF(41742),
      AF = IF(41739);

    function uF(FF, cF, IF, KF) {
      const sF = AF.s;
      cF.fill(0), FF.gravity.toArray(cF, sF.gravity), FF.colorDead.toArray(cF, sF.colorDead), IF[sF.ramp] = FF.useRampGradients ? 1 : 0;
      const uF = FF.getColorGradients(),
        iF = kF(FF, uF, "colour", KF);
      IF[sF.colorCount] = iF;
      for (let AF = 0; AF < iF; AF++) {
        var bF;
        const FF = uF[QF(uF, AF)];
        cF[sF.colorPositions + AF] = FF.gradient, FF.color1.toArray(cF, sF.color1 + 4 * AF), (null !== (bF = FF.color2) && void 0 !== bF ? bF : FF.color1).toArray(cF, sF.color2 + 4 * AF)
      }
      const oF = FF.getVelocityGradients(),
        rF = kF(FF, oF, "TB", KF);
      IF[sF.velocityCount] = rF;
      for (let AF = 0; AF < rF; AF++) SF(cF, sF.TB + 4 * AF, oF[QF(oF, AF)]);
      const GF = FF.useRampGradients ? FF.getColorRemapGradients() : null,
        YF = kF(FF, GF, "colour remap", KF);
      IF[sF.remapCount] = YF;
      for (let AF = 0; AF < YF; AF++) SF(cF, sF.remap + 4 * AF, GF[QF(GF, AF)])
    }

    function iF() {
      return {
        key: [],
        texels: new Uint8Array(4 * AF.j)
      }
    }
    const bF = [];

    function oF(FF, cF) {
      return rF(FF, bF), !JF(bF, cF.key) && (cF.key.length = 0, cF.key.push(...bF), cF.key.length > 0 && function(FF, cF) {
        for (let IF = 0; IF < AF.j; IF++) sF.m.GetCurrentGradient(IF / AF.j, FF, ((FF, cF, IF) => {
          KF.Color3.LerpToRef(FF.color, cF.color, IF, GF)
        })), cF[4 * IF] = 255 * GF.r, cF[4 * IF + 1] = 255 * GF.g, cF[4 * IF + 2] = 255 * GF.b, cF[4 * IF + 3] = 255
      }(FF.getRampGradients(), cF.texels), !0)
    }

    function rF(FF, cF) {
      cF.length = 0;
      const IF = FF.useRampGradients ? FF.getRampGradients() : null;
      if (null !== IF && void 0 !== IF && IF.length) {
        cF.push(IF.length);
        for (const FF of IF) cF.push(FF.gradient, FF.color.r, FF.color.g, FF.color.b)
      }
    }
    const GF = new KF.Color3;

    function kF(FF, cF, IF, KF) {
      return cF ? cF.length > AF.c ? (KF(`particleStops:${IF}`, `GPU particles use the first 2 and last ${AF.c-2} of more than ${AF.c} ${IF} gradient stops (${FF.name})`), AF.c) : cF.length : 0
    }

    function QF(FF, cF) {
      return cF < 2 || FF.length <= AF.c ? cF : FF.length - AF.c + cF
    }
    const YF = new Float32Array(AF.p),
      zF = new Uint32Array(YF.buffer);

    function BF(FF, cF, IF) {
      return uF(FF, YF, zF, IF), cF && JF(zF, cF) ? null : zF.slice()
    }

    function JF(FF, cF) {
      if (FF.length !== cF.length) return !1;
      for (let IF = 0; IF < FF.length; IF++)
        if (FF[IF] !== cF[IF]) return !1;
      return !0
    }

    function SF(FF, cF, IF) {
      var KF;
      FF[cF] = IF.gradient, FF[cF + 1] = IF.factor1, FF[cF + 2] = null !== (KF = IF.factor2) && void 0 !== KF ? KF : IF.factor1
    }
  },
  44522: (FF, cF, IF) => {
    function KF(FF, cF, IF) {
      const KF = cF * cF * 4,
        sF = FF[0].layers,
        AF = sF * (FF.length - 1) + FF[FF.length - 1].layers,
        uF = new Uint8Array(AF * KF);
      FF.forEach(((cF, IF) => {
        const AF = IF + 1 < FF.length ? Math.min(cF.layers, sF) : cF.layers;
        uF.set(new Uint8Array(cF.pixels.buffer, cF.pixels.byteOffset, AF * KF), IF * sF * KF)
      }));
      const iF = Math.max(1, Math.min(AF, IF || AF));
      if (iF === AF) return [{
        pixels: uF,
        layers: AF
      }];
      const bF = [];
      for (let oF = 0; oF < AF; oF += iF) {
        const FF = Math.min(AF, oF + iF);
        bF.push({
          pixels: uF.slice(oF * KF, FF * KF),
          layers: FF - oF
        })
      }
      return bF
    }
    IF.d(cF, {
      e: () => KF,
      h: () => AF
    });
    const sF = new WeakMap;

    function AF(FF, cF, IF) {
      var KF, AF;
      const uF = null !== (KF = sF.get(FF)) && void 0 !== KF ? KF : new Map;
      sF.set(FF, uF);
      const iF = null !== (AF = uF.get(cF[0])) && void 0 !== AF ? AF : [];
      uF.set(cF[0], iF);
      const bF = iF.find((FF => FF.urls.length === cF.length && FF.urls.every(((FF, IF) => FF === cF[IF]))));
      if (bF) return bF.built;
      const oF = {
        urls: [...cF],
        built: IF()
      };
      return iF.push(oF), oF.built.catch((() => {
        iF.splice(iF.indexOf(oF), 1)
      })), oF.built
    }
  },
  41758: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => AF,
      d: () => sF,
      g: () => bF,
      j: () => GF
    });
    var KF = IF(40173);
    const sF = 0,
      AF = 3,
      uF = 4,
      iF = new Map([
        [sF, KF.e.ALPHA_ONEONE],
        [1, KF.e.ALPHA_COMBINE],
        [2, KF.e.ALPHA_ADD],
        [AF, KF.e.ALPHA_MULTIPLY],
        [-1, KF.e.ALPHA_SUBTRACT]
      ]);

    function bF(FF) {
      var cF;
      return null !== (cF = iF.get(FF)) && void 0 !== cF ? cF : FF
    }
    const oF = [AF, 2],
      rF = new Map;

    function GF(FF) {
      if (FF === uF) return oF;
      let cF = rF.get(FF);
      return cF || (cF = [FF], rF.set(FF, cF)), cF
    }
  },
  56433: (FF, cF, IF) => {
    function KF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const cF = new Set;
      return (IF, KF) => {
        cF.has(IF) || (cF.add(IF), console.warn(FF + KF))
      }
    }
    IF.d(cF, {
      b: () => KF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);