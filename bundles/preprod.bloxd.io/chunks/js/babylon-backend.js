export const id = 0;
export const ids = [0];
export const modules = {
  43723: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      CapeMaterialPlugin: () => DF,
      HueTintMaterialPlugin: () => hF,
      LifeformMaterialPlugin: () => bF,
      OverlayMaterialPlugin: () => OF
    });
    var HF = pF(43732),
      oF = pF(40326);
    class vF extends((0, HF.f)(oF.d)) {}(0, HF.j)(oF.d, vF);
    var WF = pF(39619);
    class tF extends((0, HF.f)(WF.f)) {}(0, HF.j)(WF.f, tF);
    var KF = pF(40173);
    class zF extends((0, HF.f)(KF.h)) {}(0, HF.j)(KF.h, zF);
    var CF = pF(39642),
      qF = pF(43050),
      gF = pF(39638);
    class iF extends((0, HF.f)(gF.e)) {
      constructor(FF, jF, pF) {
        super(FF, jF, pF), (0, CF.e)(FF)
      }
      dispose(FF) {
        (0, CF.h)(this._material), super.dispose(FF)
      }
    }(0, HF.j)(gF.e, iF), (0, gF.f)({
      disableUnusedSpecularTerm: HF.d,
      isLightingDisabled: FF => FF instanceof qF.StandardMaterial && FF.disableLighting
    });
    var lF = pF(41103);
    class sF extends((0, HF.f)(lF.h)) {}(0, HF.j)(lF.h, sF);
    var ZF = pF(41210),
      yF = pF(39518),
      JF = pF(40451),
      RF = pF(39633);
    class DF extends((0, HF.f)(ZF.b)) {}(0, HF.j)(ZF.b, DF);
    class hF extends((0, HF.f)(yF.d)) {}(0, HF.j)(yF.d, hF);
    class bF extends((0, HF.f)(JF.n)) {}(0, HF.j)(JF.n, bF);
    class OF extends((0, HF.f)(RF.e)) {}(0, HF.j)(RF.e, OF)
  },
  54953: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      addBabylonLights: () => mj,
      createSceneParticleSystem: () => Lj,
      default: () => fj
    });
    var HF = pF(54957),
      oF = (pF(42792), pF(43720), pF(43255), pF(54967)),
      vF = pF(39503),
      WF = pF(39408),
      tF = pF(54971),
      KF = pF(54977),
      zF = pF(39566),
      CF = (pF(43732), pF(54988)),
      qF = pF(54981),
      gF = pF(41137),
      iF = pF(54996),
      lF = pF(42669),
      sF = pF(41121);
    const ZF = "gpuParticles",
      yF = "gpuParticlesSummed",
      JF = sF.w,
      RF = FF => FF / 4,
      DF = (FF, jF, pF, HF) => Array.from({
        length: jF
      }, ((oF, vF) => `(${((FF,jF,pF)=>0===jF?`${FF} < 1`:jF===pF-1?`${FF} >= ${jF}`:`${FF} == ${jF}`)(FF,vF,jF)} ? ${pF(vF)} : ${HF})`)).join("\n\t\t+ "),
      hF = (FF, jF, pF) => `vec4 ${FF}(int i) {\n\treturn ${DF("i",pF,(FF=>`gpuParticleSystem[${jF+FF}]`),"vec4(0.0)")};\n}\n`,
      bF = `\n${hF("colorPositionsAt",RF(JF.colorPositions),sF.b/4)}\n${hF("color1At",RF(JF.color1),sF.b)}\n${hF("color2At",RF(JF.color2),sF.b)}\n${hF("velocityAt",RF(JF.aZ),sF.b)}\n${hF("remapStopAt",RF(JF.remap),sF.b)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${DF("j",4,(FF=>`v[${FF}]`),"0.0")};\n}\n`,
      OF = (FF, jF, pF, HF) => FF ? `${pF}(${HF})` : `gpuParticleSystem[${jF} + ${HF}]`,
      YF = FF => `gpuParticleSystem[${FF>>2}].${"xyzw"[3&FF]}`,
      XF = FF => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${sF.b}\n#define COLOR_POSITIONS ${RF(JF.colorPositions)}\n#define COLOR1 ${RF(JF.color1)}\n#define COLOR2 ${RF(JF.color2)}\n#define VELOCITY ${RF(JF.aZ)}\n#define REMAP ${RF(JF.remap)}\n#define RECORDS_PER_ROW ${sF.n}\n\nuniform mat4 gpuParticleView;\nuniform mat4 gpuParticleProjection;\nuniform vec4 gpuParticleSystem[${sF.q/4}];\n// The records' frame offset and the system's clock; the slot drawn first (the oldest) and the slots in use.\nuniform vec4 gpuParticleFrame;\nuniform vec2 gpuParticleRange;\nuniform usampler2D gpuParticleRecords;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvec3 gravity() { return vec3(${YF(JF.gravity)}, ${YF(JF.gravity+1)}, ${YF(JF.gravity+2)}); }\nint colorCount() { return int(${YF(JF.colorCount)}); }\nvec4 colorDead() { return gpuParticleSystem[${RF(JF.colorDead)}]; }\nint velocityCount() { return int(${YF(JF.velocityCount)}); }\nint remapCount() { return int(${YF(JF.remapCount)}); }\n${FF?bF:""}\nuint hash(uint v) {\n\tuint state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tuint top = state >> 28u;\n\tuint bits0 = state >> 4u;\n\tuint bits1 = (top & 1u) != 0u ? bits0 >> 1u : bits0;\n\tuint bits2 = (top & 2u) != 0u ? bits1 >> 2u : bits1;\n\tuint bits3 = (top & 4u) != 0u ? bits2 >> 4u : bits2;\n\tuint word = (((top & 8u) != 0u ? bits3 >> 8u : bits3) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfloat random(uint seed, int stop) {\n\treturn float(hash(seed ^ (uint(stop) * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfloat colourPosition(int i) {\n\treturn ${FF?"componentAt(colorPositionsAt(i / 4), i % 4)":"gpuParticleSystem[COLOR_POSITIONS + i / 4][i % 4]"};\n}\n\nvec4 stopColour(int i, uint seed) {\n\treturn mix(${OF(FF,"COLOR1","color1At","i")}, ${OF(FF,"COLOR2","color2At","i")}, random(seed, i));\n}\n\nfloat velocityFactor(int i, uint seed) {\n\tvec4 stop = ${OF(FF,"VELOCITY","velocityAt","i")};\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\nvec4 colourAt(vec4 colour0, float age, float ratio, uint seed) {\n\tint n = colorCount();\n\tvec4 colour;\n\tif (n == 0) {\n\t\tcolour = mix(colour0, colorDead(), ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0, seed);\n\t} else if (ratio < colourPosition(0)) {\n\t\tcolour = stopColour(min(1, n - 1), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1, seed);\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tfloat a = colourPosition(i);\n\t\t\tfloat b = colourPosition(i + 1);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tfloat scale = b > a ? (ratio - a) / (b - a) : 0.0;\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\nvec3 travel(float alpha, float beta, vec3 d, vec3 g, float s0, float s1) {\n\tfloat ds = s1 - s0;\n\tfloat ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tfloat ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\nvec3 displacement(vec3 d, float age, float life, uint seed) {\n\tvec3 g = gravity();\n\tint n = velocityCount();\n\tif (n == 0) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvec3 total = vec3(0.0);\n\tfloat beforeFirst = min(age, gpuParticleSystem[VELOCITY].x * life);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1, n - 1), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (int i = 0; i + 1 < n; i++) {\n\t\tfloat a = ${OF(FF,"VELOCITY","velocityAt","i")}.x * life;\n\t\tfloat b = ${OF(FF,"VELOCITY","velocityAt","i + 1")}.x * life;\n\t\tfloat lo = max(a, 0.0);\n\t\tfloat hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tfloat fa = velocityFactor(i, seed);\n\t\t\tfloat beta = (velocityFactor(i + 1, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tfloat afterLast = max(${OF(FF,"VELOCITY","velocityAt","n - 1")}.x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\nvec4 remapAt(float age, float ratio) {\n\tint n = remapCount();\n\tif (n == 0 || age == 0.0) {\n\t\treturn vec4(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvec2 stop = ${OF(FF,"REMAP","remapStopAt","n - 1")}.yz;\n\tif (ratio < gpuParticleSystem[REMAP].x) {\n\t\tstop = gpuParticleSystem[REMAP].yz;\n\t} else {\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tvec4 a = ${OF(FF,"REMAP","remapStopAt","i")};\n\t\t\tvec4 b = ${OF(FF,"REMAP","remapStopAt","i + 1")};\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, b.x > a.x ? (ratio - a.x) / (b.x - a.x) : 0.0);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\nvoid main(void) {\n\t// No division by a variable: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 is suspected of dividing by a uniform wrongly\n\tint count = int(gpuParticleRange.y);\n\tint unwrapped = int(gpuParticleRange.x) + gl_InstanceID;\n\t// One wrap, as start < count and the draw's instances are count (gpuParticleRing.ts)\n\tint slot = unwrapped >= count ? unwrapped - count : unwrapped;\n\tivec2 at = ivec2((slot % RECORDS_PER_ROW) * 4, slot / RECORDS_PER_ROW);\n\tvec4 spawn = uintBitsToFloat(texelFetch(gpuParticleRecords, at, 0));\n\tvec4 velocity = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(1, 0), 0));\n\tuvec4 sizeSeed = texelFetch(gpuParticleRecords, at + ivec2(2, 0), 0);\n\tvec4 colour0 = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(3, 0), 0));\n\tfloat age = gpuParticleFrame.w - spawn.w;\n\tfloat life = velocity.w;\n\t// The strip's corners: (0, 0), (1, 0), (0, 1), (1, 1).\n\tvec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));\n\tvUV = corner;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tgl_Position = vec4(0.0, 0.0, 2.0, 1.0);\n\t\tvColor = vec4(0.0);\n\t\tvRemap = vec4(0.0, 1.0, 0.0, 1.0);\n\t\treturn;\n\t}\n\tfloat ratio = age / life;\n\tuint seed = sizeSeed.y;\n\tvec3 centre = gpuParticleFrame.xyz + spawn.xyz + displacement(velocity.xyz, age, life, seed);\n\t// particles.vertex's billboard: the corner offset in view space.\n\tvec3 viewPos = (gpuParticleView * vec4(centre, 1.0)).xyz + vec3((corner - 0.5) * uintBitsToFloat(sizeSeed.x), 0.0);\n\tgl_Position = gpuParticleProjection * vec4(viewPos, 1.0);\n\tvColor = colourAt(colour0, age, ratio, seed);\n\tvRemap = remapAt(age, ratio);\n}\n`,
      QF = "\nprecision highp float;\n\nuniform sampler2D gpuParticleTexture;\nuniform sampler2D gpuParticleRampTexture;\nuniform float gpuParticleRamp;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvoid main(void) {\n\tvec4 textureColour = texture2D(gpuParticleTexture, vUV);\n\tvec4 colour = textureColour * vColor;\n\tif (gpuParticleRamp != 0.0) {\n\t\tfloat alpha = colour.a;\n\t\tfloat index = clamp((alpha - vRemap.x) / vRemap.y, 0.0, 1.0);\n\t\tvec4 rampColour = texture2D(gpuParticleRampTexture, vec2(1.0 - index, 0.0));\n\t\tcolour = vec4(colour.rgb * rampColour.rgb, clamp((alpha * rampColour.a - vRemap.z) / vRemap.w, 0.0, 1.0));\n\t}\n#ifdef MULTIPLY_PASS\n\t// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\n\tfloat sourceAlpha = vColor.a * textureColour.a;\n\tcolour.rgb = colour.rgb * sourceAlpha + vec3(1.0 - sourceAlpha);\n#endif\n\tgl_FragColor = colour;\n}\n";
    lF.c.ShadersStore[`${ZF}VertexShader`] = XF(!1), lF.c.ShadersStore[`${ZF}PixelShader`] = QF, lF.c.ShadersStore[`${yF}VertexShader`] = XF(!0), lF.c.ShadersStore[`${yF}PixelShader`] = QF;
    const mF = ["gpuParticleView", "gpuParticleProjection", "gpuParticleSystem", "gpuParticleFrame", "gpuParticleRange", "gpuParticleRamp"],
      IF = ["gpuParticleTexture", "gpuParticleRampTexture", "gpuParticleRecords"];
    var MF = pF(41114),
      TF = pF(55003);
    class LF extends MF.e {
      constructor(FF, jF, pF, HF) {
        super(FF, jF, pF), this.renderer = pF, this.CZ = HF, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(sF.q), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.rampTexels = (0, TF.f)(), this.engine = void 0, this.animatedFrame = -1, this.uploadSlots = (FF, jF) => {
          const {
            engine: pF
          } = this, HF = pF._gl;
          pF._bindTextureDirectly(HF.TEXTURE_2D, this.records, !0), pF._unpackFlipY(!1);
          const oF = this.ring.recordBits;
          for (let vF = FF; vF < jF;) {
            const FF = Math.floor(vF / sF.n),
              pF = Math.min(jF, (FF + 1) * sF.n);
            HF.texSubImage2D(HF.TEXTURE_2D, 0, vF % sF.n * 4, FF, 4 * (pF - vF), 1, HF.RGBA_INTEGER, HF.UNSIGNED_INT, oF, vF * sF.e), vF = pF
          }
          pF._bindTextureDirectly(HF.TEXTURE_2D, null)
        }, this.id = FF;
        const oF = HF.Gl();
        this.engine = oF;
        const vF = Math.max(1, jF),
          WF = Math.min(vF, sF.n);
        this.records = oF.createRawTexture(null, 4 * WF, Math.ceil(vF / WF), CF.c.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, CF.c.TEXTURE_NEAREST_SAMPLINGMODE, null, CF.c.TEXTURETYPE_UNSIGNED_INTEGER)
      }
      animate() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.CZ.getAnimationRatio() || 1;
        const jF = this.CZ.getFrameId();
        if (jF === this.animatedFrame) return !1;
        const pF = super.animate(FF);
        return pF && (this.animatedFrame = jF, this.ring.takeUploads(this.uploadSlots)), pF
      }
      render() {
        return this.renderer.render(this)
      }
      rebuild() {}
      clone() {
        return null
      }
      prepareDraw(FF) {
        (0, TF.h)(this, this.uniforms, this.uniformBits, FF);
        for (const pF of sF.s) this.uniforms[pF] = this.uniformBits[pF];
        var jF;
        (0, TF.k)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (jF = this.ramp) || void 0 === jF || jF.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = qF.b.CreateRGBATexture(this.rampTexels.texels, sF.j, 1, this.CZ, !1, !1, CF.c.TEXTURE_NEAREST_SAMPLINGMODE))
      }
      releaseGl() {
        var FF;
        this.records.dispose(), null === (FF = this.ramp) || void 0 === FF || FF.dispose(), this.ramp = null
      }
    }
    const xF = "the context was lost before the programs linked";
    class fF {
      constructor(FF, jF) {
        this.CZ = FF, this.reportFailure = jF, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = ZF, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32Array(4), this.warnOnce = (0, iF.d)(), this.engine = FF.Gl(), this.whiteRamp = qF.b.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, FF, !1, !1, CF.c.TEXTURE_NEAREST_SAMPLINGMODE);
        const pF = this.linkPair(ZF),
          HF = null !== pF && pF !== xF ? this.linkPair(yF) : pF;
        null === HF && null !== pF ? (console.warn(`GPU particles link their fallback here: ${pF}`), this.reportFailure(pF, !0)) : null !== HF && this.fail(HF === xF ? xF : null !== pF && void 0 !== pF ? pF : HF)
      }
      JA(FF, jF) {
        const pF = sF.n * this.engine.getCaps().maxTextureSize;
        jF > pF && this.warnOnce(`capacity:${FF}`, `particle system ${FF} holds ${pF} particles, not ${jF}: its records texture's limit`);
        const HF = new LF(FF, Math.min(jF, pF), this, this.CZ);
        return this.CZ.addParticleSystem(HF), HF
      }
      canDraw(FF) {
        var jF, pF;
        if (this.failed || null === (jF = FF.texture) || void 0 === jF || null === (pF = jF.mirror) || void 0 === pF || !pF.isReady()) return !1;
        for (const HF of (0, gF.j)(FF.blendMode))
          if (!this.effectFor(HF).isReady()) return !1;
        return !0
      }
      disposeStopped(FF) {
        this.CZ._toBeDisposed.push(FF)
      }
      remove(FF) {
        this.CZ.removeParticleSystem(FF), FF.releaseGl()
      }
      render(FF) {
        var jF;
        if (!FF.isReady() || !FF.hasLiveParticles()) return 0;
        const {
          engine: pF,
          CZ: HF,
          frame: oF
        } = this;
        FF.prepareDraw(this.warnOnce), FF.drawOffset(oF, 0), oF[3] = FF.drawTime();
        const vF = FF.ring.drawStart(),
          WF = FF.ring.drawCount(),
          tF = null !== (jF = FF.ramp) && void 0 !== jF ? jF : this.whiteRamp;
        pF.setState(!1);
        for (const KF of (0, gF.j)(FF.blendMode)) {
          const jF = this.effectFor(KF);
          pF.enableEffect(jF), jF.setTexture("gpuParticleTexture", FF.texture.mirror), jF.setTexture("gpuParticleRampTexture", tF), jF._bindTexture("gpuParticleRecords", FF.records), jF.setMatrix("gpuParticleView", HF.getViewMatrix()), jF.setMatrix("gpuParticleProjection", HF.getProjectionMatrix()), jF.setFloatArray4("gpuParticleSystem", FF.uniforms), jF.setFloat4("gpuParticleFrame", oF[0], oF[1], oF[2], oF[3]), jF.setFloat2("gpuParticleRange", vF, WF), jF.setFloat("gpuParticleRamp", FF.uniforms[sF.w.ramp]), pF.bindBuffers(this.vertexBuffers, null, jF), pF.setAlphaMode((0, gF.f)(KF)), pF.drawArraysType(CF.c.MATERIAL_TriangleStripDrawMode, 0, 4, WF), jF._bindTexture("gpuParticleRecords", null)
        }
        return pF.setAlphaMode(CF.c.ALPHA_DISABLE), WF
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
        const jF = FF.getPipelineContext(),
          pF = this.gl();
        pF && null === this.pairFailure && (!jF || jF.isParallelCompiled && !jF.program ? this.warnOnce("asyncProgram", "GPU particles: Babylon made a particle program asynchronously, so a failed link shows only after the first systems are made") : jF.isParallelCompiled && jF.program && (pF.getProgramParameter(jF.program, pF.LINK_STATUS) || this.programFailed(function(FF, jF, pF) {
          if (FF.isContextLost()) return xF;
          for (const [HF, oF] of [
              ["VERTEX SHADER", jF.vertexShader],
              ["FRAGMENT SHADER", jF.fragmentShader]
            ]) {
            const jF = oF && !FF.getShaderParameter(oF, FF.COMPILE_STATUS) ? FF.getShaderInfoLog(oF) : null;
            if (jF) return `${HF} ${jF}`
          }
          return FF.getProgramInfoLog(pF) || "a program did not link"
        }(pF, jF, jF.program))))
      }
      gl() {
        return this.engine._gl
      }
      effectFor(FF) {
        return FF === gF.b ? this.multiplyEffect : this.effect
      }
      createEffect(FF, jF) {
        return this.engine.createEffect(FF, [], mF, IF, jF, void 0, void 0, ((jF, pF) => {
          var HF;
          FF === this.shader && this.programFailed(null !== (HF = this.gl()) && void 0 !== HF && HF.isContextLost() ? xF : function(FF) {
            const jF = FF.split("\n    at ")[0];
            return /^\S*@\S*:\d+:\d+/.test(jF) ? "a program failed, its log not in this browser's stack" : jF.replace(/^Error: /, "")
          }(pF))
        }))
      }
      programFailed(FF) {
        this.linkingPair ? this.pairFailure ??= FF : this.fail(FF)
      }
      fail(FF) {
        if (!this.failed) {
          this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${FF}`), this.reportFailure(FF, !1);
          for (const FF of this.CZ.bY.slice()) FF instanceof LF && FF.disposeOnStop && FF.dispose()
        }
      }
    }
    var aF = pF(42626);
    class VF extends aF.d {
      createEffect() {
        const FF = super.createEffect(...arguments);
        return dF(FF), EF.has(FF) || (EF.add(FF), FF.onCompileObservable.add((() => {
          dF(FF)
        }))), FF
      }
    }
    const EF = new WeakSet;

    function dF(FF) {
      FF._vertexSourceCodeBeforeMigration = "", FF._fragmentSourceCodeBeforeMigration = ""
    }
    var nF = pF(43001),
      BF = pF(43708),
      AF = pF(42759),
      UF = pF(42967),
      eF = pF(42961),
      GF = pF(42903),
      SF = pF(43775),
      wF = pF(39816),
      cF = pF(55010),
      uF = pF(55013),
      rF = pF(55017),
      kF = pF(42920),
      PF = pF(4197),
      NF = pF(39702),
      Fj = pF(43101),
      jj = pF(39774),
      pj = pF(39720);

    function Hj(FF) {
      if (FF.visibility < 1 || !FF.isVisible || !FF.isEnabled() || FF.metadata[pj.i] || !FF.isReady()) return !0;
      const jF = FF.hY;
      if (!jF || 0 === jF.length) return !0;
      for (let pF = 0; pF < jF.length; pF++) {
        const HF = jF[pF],
          oF = HF.rl();
        if (!oF || !oF.isReadyForSubMesh(FF, HF, !1)) return !0
      }
      return !1
    }
    class oj {
      constructor(FF, jF) {
        this.Lg = FF, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, jF.onBeforeActiveMeshesEvaluationObservable.add((() => {
          this.armed = !0
        }))
      }
      Dq(FF) {
        var jF;
        const pF = this.armed;
        if (this.armed = !1, this.vis = null, !pF) return !1;
        this.culled = 0;
        const {
          Lg: HF
        } = this, oF = null === (jF = HF.vY) || void 0 === jF ? void 0 : jF.visibility;
        if (!oF || !FF || HF.mq.Zs) return !1;
        if (!(HF.fq.oKF[0] >= jj.i)) return !1;
        const vF = FF.getProjectionMatrix().m;
        if (0 !== vF[15]) return !1;
        const WF = HF.rg,
          tF = FF.globalPosition,
          KF = this.eye;
        return KF[0] = tF.x + WF[0], KF[1] = tF.y + WF[1], KF[2] = tF.z + WF[2], !!oF.eyeClear(KF[0], KF[1], KF[2], FF.minZ, vF, HF.fq) && (this.vis = oF, this.passable.clear(), this.count = 0, !0)
      }
      see(FF, jF) {
        const pF = this.count++;
        if (pF === this.cellSlots.length) {
          const FF = new Int32Array(2 * pF);
          FF.set(this.cellSlots), this.cellSlots = FF
        }
        this.cellSlots[pF] = jF, this.meshes[pF] = FF
      }
      seeThrough(FF) {
        this.passable.add(FF)
      }
      finish(FF, jF) {
        const {
          vis: pF,
          eye: HF,
          meshes: oF,
          count: vF,
          cellSlots: WF
        } = this, {
          fq: tF
        } = this.Lg, [KF, zF] = tF.oKF, CF = null !== pF && pF.update(HF[0], HF[1], HF[2], tF.Rq, KF, zF, this.passable);
        let qF = 0;
        for (let gF = 0; gF < vF; gF++) {
          const HF = oF[gF];
          if (CF) {
            const FF = 3 * WF[gF];
            if (FF >= 0 && !pF.isDrawn(jF[FF], jF[FF + 1], jF[FF + 2])) {
              qF++;
              continue
            }
          }
          kF.e.prototype.push.call(FF, HF)
        }
        oF.fill(null, 0, vF), this.count = 0, this.vis = null, this.culled = qF
      }
    }
    var vj = pF(39757),
      Wj = pF(39708),
      tj = pF(43073),
      Kj = pF(55021),
      zj = pF(43078),
      Cj = pF(43015);
    let qj = 1;
    const gj = new WeakSet;

    function ij() {
      return qj
    }

    function lj() {
      qj = qj >= 1073741823 ? 1 : qj + 1
    }

    function sj(FF) {
      const jF = FF.metadata;
      if (!jF || !0 !== jF[NF.m]) return;
      const pF = jF[NF.r],
        HF = null === pF || void 0 === pF ? void 0 : pF._noaStamps;
      if (!pF || !HF) return;
      const oF = pF.entries.indexOf(FF);
      oF >= 0 && (HF[oF] = 0)
    }

    function Zj(FF) {
      const jF = FF.hY;
      for (let pF = 0; pF < jF.length; pF++) {
        const FF = jF[pF].rl();
        if (FF && !FF.isFrozen) return !1
      }
      for (let pF = 0; pF < jF.length; pF++) {
        const FF = jF[pF].rl();
        FF && gj.add(FF)
      }
      return !0
    }
    let yj = !1;
    const Jj = new WeakSet;

    function Rj(FF, jF) {
      const pF = FF[jF];
      if ("function" !== typeof pF) throw new Error(`terrainDrawState: Babylon has no ${jF} to hook`);
      return pF
    }

    function Dj(FF, jF, pF, HF, oF) {
      const vF = pF.fq.Rq,
        WF = new Map;
      let tF = 0;
      const KF = new oj(pF, FF),
        zF = new vj.c(vF, FF.Gl());
      ! function(FF) {
        if (Jj.has(FF) || (Jj.add(FF), FF.onContextLostObservable.add(lj), FF.el.add(lj)), yj) return;
        yj = !0;
        const jF = Kj.d.prototype,
          pF = Rj(jF, "_markSubMeshesAsDirty");
        Object.assign(jF, {
          _markSubMeshesAsDirty(FF) {
            pF.call(this, FF), sj(this)
          }
        });
        const HF = Rj(Cj.d.prototype, "_syncParentEnabledState");
        Object.assign(Cj.d.prototype, {
          _syncParentEnabledState() {
            HF.call(this), sj(this)
          }
        });
        const oF = Rj(zj.e.prototype, "resetDrawCache");
        zj.e.prototype.resetDrawCache = function(FF, jF) {
          oF.call(this, FF, jF), sj(this.getMesh())
        };
        const vF = tj.d.prototype,
          WF = Rj(vF, "markDirty");
        vF.markDirty = function(FF) {
          WF.call(this, FF), gj.has(this) && lj()
        };
        const tF = Rj(vF, "_markAllSubMeshesAsDirty");
        Object.assign(vF, {
          _markAllSubMeshesAsDirty(FF) {
            tF.call(this, FF), gj.has(this) && lj()
          }
        })
      }(FF.Gl());
      let CF = new Float64Array(384),
        qF = new Int32Array(64),
        gF = new Uint8Array(64),
        iF = new Float64Array(64),
        lF = new Int32Array(192),
        sF = 0;
      const ZF = [],
        yF = new Float64Array(24),
        JF = () => {
          const FF = ZF.pop();
          return void 0 !== FF ? (qF[FF] = 0, FF) : (sF === qF.length && (CF = hj(CF, new Float64Array(2 * CF.length)), qF = hj(qF, new Int32Array(2 * qF.length)), gF = hj(gF, new Uint8Array(2 * gF.length)), iF = hj(iF, new Float64Array(2 * iF.length)), lF = hj(lF, new Int32Array(2 * lF.length))), sF++)
        },
        RF = FF => {
          const jF = 6 * FF._noaSlot,
            pF = FF.gKF[0],
            HF = FF.gKF[1];
          CF[jF] = pF.x, CF[jF + 1] = pF.y, CF[jF + 2] = pF.z, CF[jF + 3] = HF.x, CF[jF + 4] = HF.y, CF[jF + 5] = HF.z
        },
        DF = (FF, jF, pF) => {
          if (!pF) return KF.see(FF, -1), !1;
          const HF = Hj(FF);
          return HF && KF.seeThrough(iF[jF]), KF.see(FF, jF), !HF
        };
      let hF = -1;
      return FF.getActiveMeshCandidates = () => {
        const pF = FF.frustumPlanes,
          HF = jF._selectionContent;
        HF.reset(), (pF => {
          const HF = FF.frustumPlanes;
          tF = tF + 1 | 0 || 1;
          const oF = jF.blocks,
            vF = KF.Dq(FF.activeCamera),
            WF = vF && !0;
          if (WF) {
            const jF = FF.Gl().currentRenderPassId;
            jF !== hF && (hF = jF, lj())
          }
          const zF = ij(),
            iF = WF && !1;
          oF.length > 0 && function(FF, jF) {
            for (let pF = 0; pF < 6; pF++) {
              const HF = FF[pF],
                oF = HF.normal;
              jF[4 * pF] = oF.x, jF[4 * pF + 1] = oF.y, jF[4 * pF + 2] = oF.z, jF[4 * pF + 3] = HF.d
            }
          }(HF, yF);
          const sF = CF,
            ZF = qF,
            JF = gF;
          for (let FF = 0; FF < oF.length; FF++) {
            const jF = oF[FF];
            if (!Fj.d.IsInFrustum(jF.gKF, HF)) continue;
            const CF = jF.entries;
            {
              const FF = jF._noaSlots,
                HF = jF._noaStamps,
                oF = jF._noaTerrain;
              for (let jF = 0; jF < CF.length; jF++) {
                const qF = FF[jF];
                if (ZF[qF] !== tF && (ZF[qF] = tF, JF[qF] = bj(sF, 6 * qF, yF) ? 1 : 0), 0 === JF[qF]) continue;
                const gF = CF[jF];
                if (WF && HF[jF] === zF) iF && 1 === oF[jF] && Hj(gF) && 0, KF.see(gF, 1 === oF[jF] ? qF : -1);
                else if (WF) {
                  HF[jF] = zF;
                  const FF = !0 === gF.metadata[Wj.h];
                  oF[jF] = FF ? 1 : 0;
                  const pF = DF(gF, qF, FF);
                  !FF || pF && Zj(gF) || (HF[jF] = 0)
                } else vF ? DF(gF, qF, !0 === gF.metadata[Wj.h]) : kF.e.prototype.push.call(pF, gF)
              }
              continue
            }
          }
          vF && KF.finish(pF, lF)
        })(HF), zF.apply(HF, FF.activeCamera);
        const vF = jF.qKF;
        for (let FF = 0; FF < vF.length; FF++) {
          const jF = vF[FF];
          jF.isEnabled() && kF.e.prototype.push.call(HF, jF)
        }
        return oF(HF, pF), HF
      }, {
        iKF: () => KF.culled,
        ZvF: (FF, jF) => {
          const oF = Math.floor(jF[0] / vF),
            tF = Math.floor(jF[1] / vF),
            KF = Math.floor(jF[2] / vF),
            zF = `${oF}|${tF}|${KF}`;
          let CF = WF.get(zF);
          if (!CF) {
            const FF = [0, 0, 0];
            pF.ZHF([oF * vF - 1, tF * vF - 1, KF * vF - 1], null, FF), CF = Object.assign(HF(FF, vF + 2), {
              lKF: zF,
              sKF: 0,
              _selectionId: 0,
              _inFrustum: !1,
              _noaSlot: JF()
            }), RF(CF), iF[CF._noaSlot] = (0, PF.i)(oF, tF, KF), lF[3 * CF._noaSlot] = oF, lF[3 * CF._noaSlot + 1] = tF, lF[3 * CF._noaSlot + 2] = KF, WF.set(zF, CF)
          }
          CF.sKF++, FF.metadata[NF.v] = CF
        },
        zB: FF => {
          const jF = FF.metadata[NF.v];
          jF && (jF.sKF--, jF.sKF <= 0 && (WF.delete(jF.lKF), ZF.push(jF._noaSlot)), FF.metadata[NF.v] = null)
        },
        CKF: (FF, jF) => {
          const pF = FF,
            HF = jF.metadata[NF.v];
          (pF._noaSlots ??= []).push(HF._noaSlot), (pF._noaStamps ??= []).push(0), (pF._noaTerrain ??= []).push(0), pF.entries.push(jF)
        },
        removeEntry: (FF, jF) => {
          const pF = FF,
            HF = pF.entries,
            oF = HF.indexOf(jF);
          if (oF < 0) return;
          const vF = pF._noaSlots,
            WF = pF._noaStamps,
            tF = pF._noaTerrain,
            KF = HF.length - 1;
          HF[oF] = HF[KF], vF[oF] = vF[KF], WF[oF] = WF[KF], tF[oF] = tF[KF], HF.pop(), vF.pop(), WF.pop(), tF.pop()
        },
        NjF: FF => {
          for (const jF of WF.values()) {
            jF.HKF.ZKF(FF), jF.pKF.ZKF(FF);
            for (const pF of jF.gKF) pF.ZKF(FF);
            RF(jF)
          }
        }
      }
    }

    function hj(FF, jF) {
      return jF.set(FF), jF
    }

    function bj(FF, jF, pF) {
      const HF = FF[jF],
        oF = FF[jF + 1],
        vF = FF[jF + 2],
        WF = FF[jF + 3],
        tF = FF[jF + 4],
        KF = FF[jF + 5];
      for (let zF = 0; zF < 24; zF += 4) {
        const FF = pF[zF],
          jF = pF[zF + 1],
          CF = pF[zF + 2];
        if (!(FF * (FF >= 0 ? WF : HF) + jF * (jF >= 0 ? tF : oF) + CF * (CF >= 0 ? KF : vF) + pF[zF + 3] >= 0)) return !1
      }
      return !0
    }
    var Oj = pF(40083);
    class Yj {
      constructor(FF, jF) {
        var pF = FF.CZ;
        pF.PoF(new rF.c(pF));
        var HF = new cF.e(KF);
        pF.JKF = HF, HF.blocks = [];
        var oF, vF = {},
          tF = [];
        this.textPlanes = tF, this.iKF = () => oF.iKF(), this.NjF = FF => {
          CF(HF, FF), oF.NjF(FF)
        }, this.ZvF = (jF, pF, WF) => {
          if (!jF.metadata) throw new Error("Mesh should have mesh.metadata property");
          if (!jF.metadata[NF.r] && !jF.metadata[NF.k]) {
            if (!pF) {
              var KF = HF.qKF;
              if (jF.metadata[NF.z] && !jF.parent) {
                KF = tF;
                var CF = jF.KU().DKF;
                jF.metadata[NF.A] = CF.center.length() + CF.radius, jF.Sl = !0
              }
              return KF.push(jF), jF.metadata[NF.h] = KF, void(jF.metadata[NF.k] = !0)
            }
            var gF = Math.floor(WF[0] / zF),
              iF = Math.floor(WF[1] / zF),
              lF = Math.floor(WF[2] / zF),
              sF = gF + "|" + iF + "|" + lF,
              ZF = vF[sF];
            if (!ZF) {
              var yF = [gF * zF, iF * zF, lF * zF],
                JF = [0, 0, 0];
              FF.Lg.ZHF(yF, null, JF), ZF = qF(JF, zF), HF.blocks.push(ZF), vF[sF] = ZF, ZF.lKF = sF
            }
            oF.ZvF(jF, WF), oF.CKF(ZF, jF), ZF.sKF = (ZF.sKF || 0) + 1, jF.metadata[NF.r] = ZF, jF.metadata[NF.m] = !0, jF.Sl = !0
          }
        }, this.zB = FF => {
          if (FF.metadata) {
            FF.metadata[NF.k] && ((0, PF.p)(FF.metadata[NF.h], FF), FF.metadata[NF.k] = !1), FF.metadata[NF.h] === tF && (FF.Sl = !1), FF.metadata[NF.h] = void 0, FF.metadata[NF.A] = void 0;
            var jF = FF.metadata[NF.r];
            jF && jF.entries && (FF.metadata[NF.m] && oF.removeEntry(jF, FF), jF.sKF--, jF.sKF <= 0 && (delete vF[jF.lKF], (0, PF.p)(HF.blocks, jF))), oF.zB(FF), FF.metadata[NF.r] = null, FF.metadata[NF.m] = !1
          }
        }, this.xjF = function(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (FF.metadata[NF.r]) {
            if (FF.metadata[NF.m] === jF) return;
            var pF = FF.metadata[NF.r];
            pF && pF.entries && (jF ? oF.CKF(pF, FF) : oF.removeEntry(pF, FF)), FF.metadata[NF.m] = jF
          } else {
            if (FF.metadata[NF.k] === jF) return;
            var vF = FF.metadata[NF.h] || HF.qKF;
            jF ? vF.push(FF) : (0, PF.p)(vF, FF), FF.metadata[NF.k] = jF
          }
        };
        var KF = () => {},
          zF = jF * FF.Lg.fq.Rq,
          CF = (FF, jF) => {
            FF.blocks.forEach((FF => {
              FF.HKF.ZKF(jF), FF.pKF.ZKF(jF), FF.gKF.forEach((FF => FF.ZKF(jF))), FF.blocks && CF(FF, jF)
            }))
          },
          qF = (FF, jF) => {
            var pF = new WF.wl(FF[0], FF[1], FF[2]),
              HF = new WF.wl(FF[0] + jF, FF[1] + jF, FF[2] + jF);
            return new uF.b(pF, HF, void 0, void 0, void 0, KF)
          };
        oF = Dj(pF, HF, FF.Lg, qF, ((FF, jF) => {
          for (var pF = 0; pF < tF.length; pF++) {
            var HF = tF[pF];
            HF.isEnabled(!1) && ((0, Oj.b)(HF, jF) && kF.e.prototype.push.call(FF, HF))
          }
        }))
      }
    }

    function Xj(FF) {
      const {
        holderPosition: jF,
        holderRotation: pF,
        gFF: HF,
        fov: oF,
        near: vF,
        far: WF
      } = FF.model.qFF, tF = FF.mKF;
      tF.position.FpF(jF[0], jF[1], jF[2]), tF.rotation.FpF(pF[0], pF[1], pF[2]);
      const KF = FF.camera;
      KF.position.FpF(HF[0], HF[1], HF[2]), KF.fov = oF, KF.minZ = vF, KF.maxZ = WF
    }

    function Qj(FF) {
      const jF = FF.Gl(),
        pF = jF,
        HF = pF._gl;
      if (!HF || pF.Ys < 2 || jF.yvF || HF.getParameter(HF.DEPTH_BITS) < 24) return !1;
      const oF = FF._renderingManager,
        vF = oF.getRenderingGroup(-1),
        WF = oF.getRenderingGroup(0),
        tF = UF.d.prototype.render;
      return vF.render = function(FF, jF, pF, HF, oF, vF, KF, zF, CF) {
        (FF || WF._empty) && tF.call(this, FF, jF, pF, HF, oF, vF, KF, zF, CF)
      }, WF.render = function(FF, pF, oF, WF) {
        let KF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          zF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          qF = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          gF = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          iF = arguments.length > 8 ? arguments[8] : void 0;
        FF ? tF.call(this, FF, pF, oF, WF, KF, zF, qF, gF, iF) : (jF.setAlphaMode(CF.c.ALPHA_DISABLE), tF.call(this, null, !1, !1, WF, KF, zF, qF, !1), vF._empty || (HF.depthRange(1, 1), tF.call(vF, null, pF, oF, WF, KF, zF, qF, gF, iF), HF.depthRange(0, 1)), tF.call(this, null, pF, oF, WF, !1, !1, !1, gF, iF))
      }, !0
    }

    function mj(FF, jF) {
      return [jF, wF.f].map(((jF, pF) => {
        const HF = new oF.b("light", WF.wl.FromArray(jF), FF);
        return HF.diffuse = vF.Color3.FromArray([1, 1, 1]), HF.specular = vF.Color3.FromArray([1, 1, 1]), HF.intensity = wF.e[pF], HF
      }))
    }
    class Ij extends KF.e {
      constructor() {
        super(...arguments), this.heldTexture = null
      }
      get texture() {
        return this.heldTexture
      }
      set texture(FF) {
        var jF;
        this.heldTexture = FF, this.particleTexture = null !== (jF = null === FF || void 0 === FF ? void 0 : FF.mirror) && void 0 !== jF ? jF : null
      }
      isEmitting() {
        return this.isStarted() && !this._stopped
      }
      dispose() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        FF && (this.particleTexture = null, (0, zF.C)(this.heldTexture), this.heldTexture = null), super.dispose(FF, jF, pF)
      }
    }

    function Mj(FF, jF, pF, HF) {
      return jF && !jF.failed ? jF.JA(pF, HF) : new Ij(pF, HF, FF)
    }
    const Tj = new WeakMap;

    function Lj(FF, jF, pF) {
      var HF;
      let oF = null !== (HF = Tj.get(FF)) && void 0 !== HF ? HF : null;
      return !oF && FF.Gl().Ys >= 2 && (oF = new fF(FF, (jF => {
        console.error(`Particle programs failed in scene ${FF.uid}: ${jF}`)
      })), Tj.set(FF, oF)), Mj(FF, oF, jF, pF)
    }
    const xj = HF.e.Zero();
    const fj = {
      XoF: function(FF, jF) {
        return new VF(FF, jF.VV, {
          preserveDrawingBuffer: jF.preserveDrawingBuffer,
          powerPreference: "high-performance",
          alpha: !1,
          stencil: !1
        })
      },
      TKF: function(FF, jF) {
        ! function(FF, jF, pF) {
          const HF = new GF.d(FF.engine);
          FF.CZ = HF, HF.detachControl(), HF.autoClear = !1, eF.b.MIN_RENDERINGGROUPS = -1;
          for (let vF = eF.b.MIN_RENDERINGGROUPS; vF <= 1; vF++) HF.setRenderingOrder(vF, UF.d.PainterSortCompare, UF.d.PainterSortCompare, UF.d.PainterSortCompare);
          HF.setRenderingAutoClearDepthStencil(0, !1), AF.c.Enabled = !1, FF.YKF = new Yj(FF, Math.round(jF.XKF)), FF.mKF = new BF.b("camHolder", HF), FF.camera = new nF.e("camera", new WF.wl(0, 0, 0), HF), FF.camera.parent = FF.mKF, Xj(FF), (0, wF.h)(FF, ((FF, jF, pF) => (0, SF.l)(jF, pF, FF.CZ))), HF.clearColor = vF.b.FromArray(jF.clearColor), HF.ambientColor = vF.Color3.FromArray(jF.ambientColor);
          const oF = pF(HF, jF.MKF);
          HF.onNewLightAddedObservable.add((FF => {
            oF.some((jF => jF === FF)) || console.error(`Light "${FF.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
          })), HF.skipPointerMovePicking = !0
        }(FF, jF, mj), Qj(FF.CZ)
      },
      QKF: Xj,
      setBabylonFog: function(FF, jF, pF, HF) {
        const oF = FF.CZ;
        oF.fogMode = 3, oF.fogStart = jF, oF.fogEnd = pF, oF.fogColor.set(HF[0], HF[1], HF[2])
      },
      xKF: function(FF, jF, pF) {
        return FF.engine.Ys >= 2 && !FF.fKF && (FF.fKF = new fF(FF.CZ, FF.aKF)), Mj(FF.CZ, FF.fKF, jF, pF)
      },
      EKF: function(FF, jF) {
        FF.CZ.bY.forEach((pF => {
          if (pF instanceof LF) return void pF.NjF(jF, FF.Lg.rg);
          const HF = pF;
          if (HF.emitter.getConnectedParticleSystems)
            for (const FF of HF._particles) FF.position.set(FF.position.x - jF[0], FF.position.y - jF[1], FF.position.z - jF[2]);
          else {
            if (!HF.worldOffset) throw new Error("Particle system has no world offset");
            HF.worldOffset.x = -FF.Lg.rg[0], HF.worldOffset.y = -FF.Lg.rg[1], HF.worldOffset.z = -FF.Lg.rg[2]
          }
        }))
      },
      linesFromArrays: function(FF, jF, pF) {
        const HF = new tF.c(jF, FF.CZ, null, void 0, void 0, !1);
        return (0, SF.h)(jF, pF, FF.CZ, HF), HF
      },
      qZ: sj,
      VKF: function(FF, jF) {
        return xj.origin.wT(jF.origin), xj.direction.wT(jF.direction), xj.length = jF.length, xj.epsilon = jF.epsilon, xj.VKF(FF, !1, void 0, !1, void 0, !0).pickedPoint
      }
    }
  },
  43732: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => UF,
      f: () => RF,
      j: () => rF
    });
    var HF = pF(43050),
      oF = pF(43737),
      vF = pF(43784),
      WF = pF(43743),
      tF = pF(40150),
      KF = pF(40152),
      zF = pF(40156),
      CF = pF(40159),
      qF = pF(39594),
      gF = pF(39559),
      iF = pF(39566),
      lF = pF(43748),
      sF = pF(39530),
      ZF = pF(39551),
      yF = pF(39526);

    function JF(FF, jF) {
      return Object.assign((function(FF, pF, HF, oF) {
        return jF(this.featureState, FF, pF, HF, oF)
      }), {
        Cq: FF
      })
    }

    function RF(FF) {
      const jF = class extends lF.b {
          constructor(jF, pF) {
            const HF = (0, ZF.Z)(jF),
              oF = HF && (0, ZF.u)(HF, FF.name);
            for (var vF = arguments.length, WF = new Array(vF > 2 ? vF - 2 : 0), tF = 2; tF < vF; tF++) WF[tF - 2] = arguments[tF];
            super(jF, FF.name, FF.priority, oF ? oF.defines : FF.defines(...WF), !1), this.featureState = void 0, this.featureState = pF, this._pluginManager._addPlugin(this), this._enable(!0), (0, ZF.w)(this._material, FF, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return FF.className
          }
          isCompatible(FF) {
            return FF === yF.c.GLSL || FF === yF.c.WGSL
          }
        },
        pF = (0, sF.j)(FF);
      for (const [HF, oF] of Object.entries(sF.e)) {
        const vF = FF[HF];
        if (vF) {
          const FF = pF[HF];
          Object.defineProperty(jF.prototype, oF, {
            value: JF(vF, FF),
            writable: !0,
            configurable: !0
          })
        }
      }
      return jF
    }
    class DF extends(RF(tF.c)) {}
    var hF = pF(42626),
      bF = pF(43756),
      OF = pF(43762);

    function YF(FF, jF, pF) {
      return (0, OF.d)(pF, jF.urls, (() => async function(FF, jF, pF) {
        const {
          width: HF
        } = FF[0].getSize(), oF = FF.map(((FF, pF) => {
          var oF;
          const vF = Math.round(FF.getSize().height / HF),
            WF = null === jF || void 0 === jF ? void 0 : jF[pF];
          return {
            pixels: WF && WF.byteLength === HF * HF * vF * 4 ? WF : null !== (oF = XF.get(FF.getInternalTexture())) && void 0 !== oF ? oF : FF._readPixelsSync(),
            layers: vF
          }
        })), vF = Math.min(pF.Gl().getCaps().texture2DArrayMaxLayerCount, 256), tF = (0, OF.b)(oF, HF, vF).map((FF => {
          let {
            pixels: jF,
            layers: oF
          } = FF;
          return {
            atlas: new bF.e(jF, HF, HF, oF, hF.d.TEXTUREFORMAT_RGBA, pF, !0, !1, WF.c.NEAREST_NEAREST_MIPLINEAR),
            layers: oF
          }
        }));
        return FF.forEach(((FF, jF) => {
          const HF = FF.getInternalTexture();
          XF.has(HF) || (! function(FF, jF) {
            const pF = jF.createRawTexture(new Uint8Array(4), 1, 1, hF.d.TEXTUREFORMAT_RGBA, !1, !1, WF.c.NEAREST_SAMPLINGMODE);
            FF._hardwareTexture.release(), jF.unbindAllTextures(), pF._swapAndDie(FF, !1)
          }(HF, pF.Gl()), XF.set(HF, oF[jF].pixels))
        })), tF
      }(FF, jF.pixels, pF)))
    }
    const XF = new WeakMap;
    var QF = pF(40165);
    class mF extends(RF(KF.j)) {
      constructor(FF, jF) {
        super(FF, jF), this.loaded = new Set, this.mirrors = void 0, this.mirrors = jF.textures.map((FF => FF.mirror)), jF.useWebGL2 && !jF.imagesPerAtlas.length && jF.textureAtlases.splice(0, jF.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((FF, jF) => {
          FF.onLoadObservable.add((FF => {
            this.setTextureArrayData(FF, jF).catch((FF => {
              console.error(`Failed to build the texture arrays, at atlas ${jF}`, FF)
            }))
          }))
        })), (0, QF.n)(jF, FF.shaderLanguage)
      }
      async setTextureArrayData(FF, jF) {
        const pF = this.featureState,
          {
            width: HF,
            height: oF
          } = FF.getSize(),
          vF = this._material.shaderLanguage;
        if (!pF.useWebGL2) return void(0, QF.i)(this._material, pF, jF, HF, Math.round(oF / HF), vF);
        if (this.loaded.add(jF), this.loaded.size < this.mirrors.length) return;
        const WF = await YF(this.mirrors, pF.sources, this._material.TE());
        (0, QF.e)(this._material, pF, WF, HF, vF)
      }
    }
    var IF = pF(43764),
      MF = pF(43092),
      TF = pF(39408),
      LF = pF(43766),
      xF = pF(43197),
      fF = pF(43078),
      aF = pF(43708),
      VF = pF(39800),
      EF = pF(43775);
    class dF extends IF.d {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const nF = {
      Mesh: LF.b,
      TransformNode: aF.b,
      oq: IF.d,
      VertexBuffer: IF.f,
      BoundingInfo: MF.d,
      wl: TF.wl,
      ArenaBuffer: dF,
      SubMesh: fF.e,
      VertexData: xF.e,
      MirroredGeometry: EF.d,
      meshFromArrays: EF.h,
      plainMeshFromArrays: EF.l
    };
    (0, VF.g)(nF);
    var BF = pF(39642);
    class AF extends(RF(CF.k)) {
      constructor(FF, jF) {
        if (super(FF, jF), FF instanceof HF.StandardMaterial && jF.dirLightCount > 0) {
          const jF = FF,
            pF = jF._blockDirtyMechanism;
          jF._blockDirtyMechanism = !0, FF.disableLighting = !0, jF._blockDirtyMechanism = pF;
          const HF = (0, ZF.Z)(FF);
          HF && (HF.disableLighting = !0, (0, ZF.Y)(HF))
        }(0, BF.e)(FF)
      }
      dispose(FF) {
        (0, BF.h)(this._material), super.dispose(FF)
      }
    }

    function UF(FF, jF) {
      if (!(jF instanceof HF.StandardMaterial) || jF.specularTexture) return;
      const {
        r: pF,
        g: oF,
        b: vF
      } = jF.specularColor;
      0 === pF && 0 === oF && 0 === vF && (FF.SPECULARTERM = !1)
    }(0, CF.h)({
      disableUnusedSpecularTerm: UF
    });
    var eF = pF(39570),
      GF = pF(39804);
    const SF = new RegExp(`^#define ${zF.b}\\s*$`, "m");
    class wF extends(RF(zF.j)) {
      constructor(FF, jF) {
        super(FF, jF), this.xl = !1, jF.ditherOnlyWhileFading && (GF.f.add(FF), this.prewarmDitherTwins(FF))
      }
      prewarmDitherTwins(FF) {
        const jF = new WeakSet;
        FF.onEffectCreatedObservable.add((pF => {
          let {
            effect: HF,
            subMesh: oF
          } = pF;
          if (this.featureState.prewarmingDither || jF.has(HF)) return;
          jF.add(HF);
          const vF = null === oF || void 0 === oF ? void 0 : oF.getMesh();
          vF && !SF.test(HF.defines) && FF.TE().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(vF) || jF.delete(HF)
          }))
        }))
      }
      prewarmDither(FF) {
        if (this.xl || FF.BX()) return !1;
        const jF = new fF.e(0, 0, 0, 0, 0, FF, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(FF, jF)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== jF.effect
      }
      dispose(FF) {
        this.xl = !0, super.dispose(FF)
      }
    }
    class cF extends(RF(qF.e)) {}
    const uF = new Map;

    function rF(FF, jF) {
      uF.set(FF, jF)
    }
    rF(tF.c, DF), rF(KF.j, mF), rF(zF.j, wF), rF(CF.k, AF), rF(qF.e, cF), (0, gF.c)({
      create: (FF, jF) => {
        const pF = new HF.StandardMaterial(FF.name, jF);
        return (0, eF.s)(FF, pF), pF.detailMap._pluginDefineNames
      },
      write: (FF, jF, pF) => {
        (0, eF.Z)(FF.mirror, jF, pF)
      },
      addFeature: (FF, jF, pF) => {
        const HF = uF.get(jF.feature);
        if (!HF) throw new Error(`${jF.feature.name} has no plugin class (registerPluginClass)`);
        new HF(FF.mirror, jF.state, ...pF)
      },
      texture: (FF, jF, pF) => {
        let {
          url: HF,
          noMipmap: oF,
          invertY: vF,
          samplingMode: tF,
          data: KF,
          sets: zF
        } = pF;
        if (!KF) {
          const pF = new WF.c(HF, jF, oF, vF, tF);
          return Object.assign(pF, zF), void(0, iF.H)(FF, pF)
        }
        const CF = {},
          qF = new Promise(((FF, jF) => {
            CF.onLoad = FF, CF.onError = (FF, pF) => {
              jF(new Error(`${KF.context}: ${(null===pF||void 0===pF?void 0:pF.message)||FF||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: gF,
            bytes: lF,
            label: sF
          } = KF,
          ZF = {
            noMipmap: oF,
            invertY: !1,
            samplingMode: tF,
            ...CF,
            mimeType: gF,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          yF = new WF.c(null, jF, ZF);
        eF.v.set(yF, qF), Object.assign(yF, zF), yF.updateURL(HF, lF);
        const JF = yF.getInternalTexture();
        JF && (JF.label = sF), FF.uvSet = yF.coordinatesIndex, FF.matrix.set((0, eF.O)(yF)), (0, iF.H)(FF, yF)
      },
      cube: (FF, jF, pF) => {
        let {
          rootUrl: HF,
          files: vF,
          noMipmap: tF,
          luminance: KF
        } = pF;
        const {
          samplingMode: zF
        } = FF.sampler, CF = zF === (0, iF.y)(tF) ? null : () => {
          (0, eF.M)(qF, zF)
        }, qF = new oF.b(HF, jF, null, tF, vF, CF, null, (0, iF.v)(KF));
        qF.coordinatesMode = WF.c.SKYBOX_MODE, (0, iF.H)(FF, qF)
      },
      canvas: (FF, jF, pF) => {
        let {
          width: HF,
          height: oF,
          mipmaps: tF,
          samplingMode: KF,
          hasAlpha: zF = !1,
          wrap: CF = WF.c.CLAMP_ADDRESSMODE
        } = pF;
        const qF = new vF.d(jF, {
          width: HF,
          height: oF
        }, FF, tF, KF);
        qF.hasAlpha = zF, qF.wrapU = CF, qF.wrapV = CF;
        const gF = (0, eF.D)(qF);
        return (0, eF.F)(gF, qF), gF
      }
    })
  },
  43775: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => CF,
      h: () => qF,
      l: () => gF
    });
    var HF = pF(43764),
      oF = pF(42878),
      vF = pF(43092),
      WF = pF(43200),
      tF = pF(43766),
      KF = pF(43197),
      zF = pF(39687);
    class CF extends WF.b {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (FF, jF) => {
          this.releaseUnlessInstanced(jF)
        }, this.onLinked = null
      }
      link(FF) {
        var jF;
        (0, zF.m)(FF), this.model = FF, null === (jF = this.onLinked) || void 0 === jF || jF.call(this, FF)
      }
      relink() {
        this.release();
        const FF = [];
        for (const oF of Object.values(this._vertexBuffers))
          if (!oF.getIsInstanced()) {
            const {
              byteOffset: jF,
              byteStride: pF,
              type: HF,
              normalized: vF
            } = oF;
            FF.push({
              kind: oF.getKind(),
              data: oF.getData(),
              offset: jF,
              stride: pF,
              components: oF.getSize(),
              glType: HF,
              isNormalized: vF
            })
          } const jF = this._indices.length ? this._indices : null,
          {
            minimum: pF,
            maximum: HF
          } = this.extend;
        this.link(new zF.g(FF, jF, this.getTotalVertices(), new Float64Array(pF.RvF()), new Float64Array(HF.RvF())))
      }
      copy(FF) {
        if (!this.model) return super.copy(FF);
        const jF = new CF(FF, this.TE()),
          pF = this.DvF(void 0, !0);
        pF && jF.setIndices(pF);
        let WF = !1;
        for (const vF in this._vertexBuffers) {
          const FF = this._vertexBuffers[vF],
            pF = FF.getData();
          if (!pF) continue;
          const tF = FF.getSize(),
            {
              type: KF,
              byteOffset: zF,
              byteStride: CF,
              normalized: qF
            } = FF;
          WF ||= FF.isUpdatable();
          const gF = FF.getIsInstanced() ? (pF instanceof Array ? 4 * pF.length : pF.byteLength) / CF : this.getTotalVertices(),
            iF = (0, oF.s)(pF, tF, KF, zF, CF, gF, !0),
            lF = {
              updatable: FF.isUpdatable(),
              stride: tF,
              type: KF,
              normalized: qF,
              takeBufferOwnership: !0,
              instanced: FF.getIsInstanced()
            };
          jF.setVerticesBuffer(new HF.f(this.Gl(), iF, vF, lF), gF)
        }
        return jF._updatable = WF, jF._boundingInfo = new vF.d(this.extend.minimum, this.extend.maximum), jF.relink(), jF
      }
      static mergeMeshes(FF, jF, pF, HF, oF, vF) {
        const KF = FF[0].TE(),
          zF = new tF.b(FF[0].name + "_merged", KF),
          qF = new CF(WF.b.RandomId(), KF, void 0, !1, zF);
        try {
          if (!tF.b.MergeMeshes(FF, jF, pF, zF, oF, vF)) return zF.dispose(), null
        } catch (gF) {
          throw zF.dispose(), gF
        }
        return qF.relink(), zF
      }
      removeVerticesData(FF) {
        this.releaseUnlessInstanced(FF), super.removeVerticesData(FF)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(FF) {
        var jF;
        FF && null !== (jF = this.getVertexBuffer(FF)) && void 0 !== jF && jF.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, zF.x)(this.model), this.model = null)
      }
    }

    function qF(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new tF.b(FF, pF);
      const oF = (0, zF.k)(jF),
        {
          positions: vF,
          normals: qF,
          uvs: gF,
          indices: iF,
          named: lF = {}
        } = jF,
        sF = new KF.e;
      sF.positions = vF, sF.normals = null !== qF && void 0 !== qF ? qF : null, sF.uvs = null !== gF && void 0 !== gF ? gF : null, sF.indices = iF;
      const ZF = new CF(WF.b.RandomId(), pF, sF, !1, HF);
      for (const {
          kind: WF,
          components: tF
        }
        of oF.vertexAttributes) WF in lF && HF.setVerticesData(WF, lF[WF], !1, tF);
      return ZF.link(oF), HF
    }

    function gF(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const oF = new tF.b(FF, pF),
        {
          positions: vF,
          normals: WF,
          uvs: zF,
          indices: CF
        } = jF;
      return Object.assign(new KF.e, {
        positions: vF,
        normals: WF,
        uvs: zF,
        indices: CF
      }).applyToMesh(oF, HF), oF
    }
  },
  41121: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF,
      e: () => WF,
      h: () => vF,
      j: () => oF,
      n: () => tF,
      q: () => zF,
      s: () => CF,
      w: () => KF
    });
    const HF = 16,
      oF = 256,
      vF = {
        position: 0,
        time: 3,
        direction: 4,
        lifeTime: 7,
        size: 8,
        seed: 9,
        colour: 12
      },
      WF = 16,
      tF = 256,
      KF = {
        gravity: 0,
        colorCount: 3,
        colorDead: 4,
        velocityCount: 8,
        remapCount: 9,
        ramp: 10,
        colorPositions: 12,
        color1: 12 + HF,
        color2: 12 + 5 * HF,
        aZ: 12 + 9 * HF,
        remap: 12 + 13 * HF
      },
      zF = 12 + 17 * HF,
      CF = [KF.colorCount, KF.velocityCount, KF.remapCount, KF.ramp]
  },
  41114: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => ZF,
      h: () => RF
    });
    var HF = pF(39433),
      oF = pF(39408),
      vF = pF(39566),
      WF = pF(41121);
    class tF {
      constructor(FF) {
        this.Nq = FF, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
        const jF = Math.max(1, FF);
        this.records = new Float32Array(jF * WF.e), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(jF).fill(-1 / 0)
      }
      restart() {
        this.cursor = 0, this.highWater = 0
      }
      clear() {
        this.deaths.fill(-1 / 0), this.restart(), this.uploadFrom = -1, this.wrapTo = 0
      }
      freeSlot(FF) {
        const jF = this.Nq;
        for (let pF = 0; pF < jF; pF++) {
          const pF = this.cursor;
          if (this.cursor = pF + 1 === jF ? 0 : pF + 1, this.deaths[pF] <= FF) return pF
        }
        return -1
      }
      written(FF, jF) {
        this.deaths[FF] = jF, FF >= this.highWater && (this.highWater = FF + 1), this.uploadFrom < 0 ? (this.uploadFrom = FF, this.uploadTo = FF + 1) : FF >= this.uploadFrom && 0 === this.wrapTo ? this.uploadTo = Math.max(this.uploadTo, FF + 1) : this.wrapTo = Math.max(this.wrapTo, FF + 1)
      }
      shiftTimes(FF) {
        const jF = this.records,
          pF = this.highWater * WF.e;
        for (let HF = WF.h.time; HF < pF; HF += WF.e) jF[HF] -= FF;
        this.highWater > 0 && (this.uploadFrom = 0, this.uploadTo = this.highWater, this.wrapTo = 0)
      }
      takeUploads(FF) {
        this.uploadFrom >= 0 && (FF(this.uploadFrom, this.uploadTo), this.wrapTo > 0 && FF(0, this.wrapTo)), this.uploadFrom = -1, this.wrapTo = 0
      }
      liveCount(FF) {
        let jF = 0;
        for (let pF = 0; pF < this.highWater; pF++) this.deaths[pF] > FF && jF++;
        return jF
      }
      drawCount() {
        return this.highWater
      }
      drawStart() {
        return this.cursor < this.highWater ? this.cursor : 0
      }
    }
    var KF = pF(39503),
      zF = pF(41126),
      CF = pF(41129),
      qF = pF(41137);
    class gF {
      constructor() {
        this.particleEmitterType = new CF.b, this.texture = null, this.blendMode = qF.e, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = .01, this.gravity = oF.wl.Zero(), this.worldOffset = new oF.wl(0, 0, 0), this.color1 = new KF.b(1, 1, 1, 1), this.color2 = new KF.b(1, 1, 1, 1), this.colorDead = new KF.b(0, 0, 0, 1), this.useRampGradients = !1, this.disposeOnStop = !1, this.colorGradients = null, this.velocityGradients = null, this.colorRemapGradients = null, this.rampGradients = null
      }
      get direction1() {
        var FF;
        return null !== (FF = iF(this).direction1) && void 0 !== FF ? FF : oF.wl.Zero()
      }
      set direction1(FF) {
        const jF = iF(this);
        jF.direction1 && (jF.direction1 = FF)
      }
      get direction2() {
        var FF;
        return null !== (FF = iF(this).direction2) && void 0 !== FF ? FF : oF.wl.Zero()
      }
      set direction2(FF) {
        const jF = iF(this);
        jF.direction2 && (jF.direction2 = FF)
      }
      get minEmitBox() {
        var FF;
        return null !== (FF = iF(this).minEmitBox) && void 0 !== FF ? FF : oF.wl.Zero()
      }
      set minEmitBox(FF) {
        const jF = iF(this);
        jF.minEmitBox && (jF.minEmitBox = FF)
      }
      get maxEmitBox() {
        var FF;
        return null !== (FF = iF(this).maxEmitBox) && void 0 !== FF ? FF : oF.wl.Zero()
      }
      set maxEmitBox(FF) {
        const jF = iF(this);
        jF.maxEmitBox && (jF.maxEmitBox = FF)
      }
      createBoxEmitter(FF, jF, pF, HF) {
        const oF = new CF.b;
        return this.particleEmitterType = oF, oF.direction1 = FF, oF.direction2 = jF, oF.minEmitBox = pF, oF.maxEmitBox = HF, oF
      }
      addColorGradient(FF, jF, pF) {
        return this.colorGradients ??= [], this.colorGradients.push(new zF.d(FF, jF, pF)), this.colorGradients.sort(lF), this
      }
      removeColorGradient(FF) {
        return sF(this.colorGradients, FF), this
      }
      getColorGradients() {
        return this.colorGradients
      }
      addVelocityGradient(FF, jF, pF) {
        return this.velocityGradients ??= [], this.velocityGradients.push(new zF.j(FF, jF, pF)), this.velocityGradients.sort(lF), this
      }
      getVelocityGradients() {
        return this.velocityGradients
      }
      addColorRemapGradient(FF, jF, pF) {
        return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new zF.j(FF, jF, pF)), this.colorRemapGradients.sort(lF), this
      }
      getColorRemapGradients() {
        return this.colorRemapGradients
      }
      addRampGradient(FF, jF) {
        return this.rampGradients ??= [], this.rampGradients.push(new zF.f(FF, jF)), this.rampGradients.sort(lF), this
      }
      removeRampGradient(FF) {
        return sF(this.rampGradients, FF), this
      }
      getRampGradients() {
        return this.rampGradients
      }
    }

    function iF(FF) {
      return FF.particleEmitterType
    }

    function lF(FF, jF) {
      return FF.gradient < jF.gradient ? -1 : FF.gradient > jF.gradient ? 1 : 0
    }

    function sF(FF, jF) {
      const pF = FF ? FF.findIndex((FF => FF.gradient === jF)) : -1;
      pF >= 0 && FF.splice(pF, 1)
    }
    class ZF extends gF {
      constructor(FF, jF, pF) {
        super(), this.name = FF, this.host = pF, this.onDispose = yF, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = oF.wl.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 / 0, this.newPartsExcess = 0, this.started = !1, this.stopped = !1, this.alive = !1, this.xl = !1, this.emitterMatrix = new oF.Matrix, this.inverseEmitterMatrix = new oF.Matrix, this.spawned = {
          position: new oF.wl,
          direction: new oF.wl
        }, this.ring = new tF(jF)
      }
      get emitter() {
        return this.emitterValue
      }
      set emitter(FF) {
        var jF;
        null === (jF = this.emitterDisposed) || void 0 === jF || jF.remove(), this.emitterDisposed = null, this.emitterValue = FF, FF && DF(FF) && (this.emitterDisposed = FF.aE.add((() => {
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
        return !this.xl && null !== this.emitterValue && this.host.canDraw(this)
      }
      dispose() {
        var FF;
        let jF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this.xl || (this.xl = !0, null === (FF = this.emitterDisposed) || void 0 === FF || FF.remove(), this.emitterDisposed = null, jF && ((0, vF.C)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
      }
      reset() {
        this.liveUntil = -1 / 0, this.alive = !1, this.ring.clear()
      }
      getActiveCount() {
        return this.ring.liveCount(this.time)
      }
      animateIfActive(FF) {
        const jF = this.emitter;
        return !!jF && !(DF(jF) && !jF.isEnabled()) && this.animate(FF)
      }
      animate(FF) {
        if (!this.started) return !1;
        if (!this.isReady()) return this.endIfSpent(), !1;
        const jF = this.updateSpeed * FF;
        let pF;
        return this.manualEmitCount > -1 ? (pF = this.manualEmitCount, this.newPartsExcess = 0, this.manualEmitCount = 0) : (pF = this.emitRate * jF | 0, this.newPartsExcess += this.emitRate * jF - pF), this.newPartsExcess > 1 && (pF += this.newPartsExcess | 0, this.newPartsExcess -= this.newPartsExcess | 0), this.stopped && (pF = 0), this.alive = this.liveUntil > this.time, this.time += jF, this.time - this.epoch > 4096 && (this.ring.shiftTimes(this.time - this.epoch), this.epoch = this.time), pF > 0 && this.spawn(pF), !(this.stopped && !this.alive && this.end()) && (0 === this.manualEmitCount && this.disposeOnStop && (this.stopped = !0), !0)
      }
      endIfSpent() {
        this.started && this.stopped && !this.xl && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
      }
      end() {
        var FF;
        return this.started = !1, null === (FF = this.onAnimationEnd) || void 0 === FF || FF.call(this), !!this.xl || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
      }
      hasLiveParticles() {
        return this.liveUntil > this.time
      }
      drawOffset(FF, jF) {
        FF[jF] = this.anchor[0] + this.shift[0] + this.worldOffset.x, FF[jF + 1] = this.anchor[1] + this.shift[1] + this.worldOffset.y, FF[jF + 2] = this.anchor[2] + this.shift[2] + this.worldOffset.z
      }
      drawTime() {
        return this.time - this.epoch
      }
      NjF(FF, jF) {
        this.emitterValue && DF(this.emitterValue) ? (this.shift[0] -= FF[0], this.shift[1] -= FF[1], this.shift[2] -= FF[2]) : this.worldOffset.set(-jF[0], -jF[1], -jF[2])
      }
      spawn(FF) {
        var jF, pF;
        const vF = this.emitterValue,
          tF = DF(vF) ? vF.getWorldMatrix() : oF.Matrix.TranslationToRef(vF.x, vF.y, vF.z, this.emitterMatrix);
        tF.invertToRef(this.inverseEmitterMatrix);
        const {
          position: KF,
          direction: zF
        } = this.spawned, CF = this.spawned, qF = this.ring, gF = this.liveUntil <= this.time;
        gF && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, qF.restart());
        const {
          records: iF,
          recordBits: lF
        } = qF, sF = WF.h, ZF = null === (jF = this.getColorGradients()) || void 0 === jF ? void 0 : jF[0], yF = ZF ? ZF.color1 : this.color1, JF = ZF ? null !== (pF = ZF.color2) && void 0 !== pF ? pF : ZF.color1 : this.color2;
        for (let oF = 0; oF < FF; oF++) {
          const FF = qF.freeSlot(this.time);
          if (FF < 0) break;
          const jF = (0, HF.RandomRange)(this.minLifeTime, this.maxLifeTime),
            pF = (0, HF.RandomRange)(this.minEmitPower, this.maxEmitPower);
          this.particleEmitterType.startPositionFunction(tF, KF, CF, !1), this.particleEmitterType.startDirectionFunction(tF, zF, CF, !1, this.inverseEmitterMatrix), 0 === pF ? zF.set(0, 0, 0) : zF.scaleInPlace(pF);
          const vF = (0, HF.RandomRange)(this.minSize, this.maxSize);
          gF && 0 === oF && (this.anchor[0] = KF.x, this.anchor[1] = KF.y, this.anchor[2] = KF.z);
          const ZF = FF * WF.e;
          iF[ZF + sF.position] = KF.x - this.anchor[0] - this.shift[0], iF[ZF + sF.position + 1] = KF.y - this.anchor[1] - this.shift[1], iF[ZF + sF.position + 2] = KF.z - this.anchor[2] - this.shift[2], iF[ZF + sF.time] = this.time - this.epoch, iF[ZF + sF.direction] = zF.x, iF[ZF + sF.direction + 1] = zF.y, iF[ZF + sF.direction + 2] = zF.z, iF[ZF + sF.lifeTime] = jF, iF[ZF + sF.size] = vF, lF[ZF + sF.seed] = 4294967296 * Math.random() >>> 0;
          const RF = Math.random();
          iF[ZF + sF.colour] = yF.r + (JF.r - yF.r) * RF, iF[ZF + sF.colour + 1] = yF.g + (JF.g - yF.g) * RF, iF[ZF + sF.colour + 2] = yF.b + (JF.b - yF.b) * RF, iF[ZF + sF.colour + 3] = yF.a + (JF.a - yF.a) * RF;
          const DF = this.time + jF;
          DF > this.liveUntil && (this.liveUntil = DF), qF.written(FF, DF)
        }
      }
    }

    function yF() {}
    const JF = 5;

    function RF(FF, jF) {
      const pF = [];
      let HF = 0;
      for (const oF of FF) oF.isReady() || (HF++, pF.length < JF && pF.push(`${jF} particle system ${oF.name}`));
      return HF > pF.length && pF.push(`${HF-pF.length} more ${jF} particle systems`), pF
    }

    function DF(FF) {
      return void 0 !== FF.position
    }
  },
  55003: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => ZF,
      f: () => tF,
      h: () => WF,
      k: () => zF
    });
    var HF = pF(39503),
      oF = pF(41126),
      vF = pF(41121);

    function WF(FF, jF, pF, HF) {
      const oF = vF.w;
      jF.fill(0), FF.gravity.toArray(jF, oF.gravity), FF.colorDead.toArray(jF, oF.colorDead), pF[oF.ramp] = FF.useRampGradients ? 1 : 0;
      const WF = FF.getColorGradients(),
        tF = gF(FF, WF, "colour", HF);
      pF[oF.colorCount] = tF;
      for (let vF = 0; vF < tF; vF++) {
        var KF;
        const FF = WF[iF(WF, vF)];
        jF[oF.colorPositions + vF] = FF.gradient, FF.color1.toArray(jF, oF.color1 + 4 * vF), (null !== (KF = FF.color2) && void 0 !== KF ? KF : FF.color1).toArray(jF, oF.color2 + 4 * vF)
      }
      const zF = FF.getVelocityGradients(),
        CF = gF(FF, zF, "aZ", HF);
      pF[oF.velocityCount] = CF;
      for (let vF = 0; vF < CF; vF++) JF(jF, oF.aZ + 4 * vF, zF[iF(zF, vF)]);
      const qF = FF.useRampGradients ? FF.getColorRemapGradients() : null,
        lF = gF(FF, qF, "colour remap", HF);
      pF[oF.remapCount] = lF;
      for (let vF = 0; vF < lF; vF++) JF(jF, oF.remap + 4 * vF, qF[iF(qF, vF)])
    }

    function tF() {
      return {
        key: [],
        texels: new Uint8Array(4 * vF.j)
      }
    }
    const KF = [];

    function zF(FF, jF) {
      return CF(FF, KF), !yF(KF, jF.key) && (jF.key.length = 0, jF.key.push(...KF), jF.key.length > 0 && function(FF, jF) {
        for (let pF = 0; pF < vF.j; pF++) oF.n.GetCurrentGradient(pF / vF.j, FF, ((FF, jF, pF) => {
          HF.Color3.LerpToRef(FF.color, jF.color, pF, qF)
        })), jF[4 * pF] = 255 * qF.r, jF[4 * pF + 1] = 255 * qF.g, jF[4 * pF + 2] = 255 * qF.b, jF[4 * pF + 3] = 255
      }(FF.getRampGradients(), jF.texels), !0)
    }

    function CF(FF, jF) {
      jF.length = 0;
      const pF = FF.useRampGradients ? FF.getRampGradients() : null;
      if (null !== pF && void 0 !== pF && pF.length) {
        jF.push(pF.length);
        for (const FF of pF) jF.push(FF.gradient, FF.color.r, FF.color.g, FF.color.b)
      }
    }
    const qF = new HF.Color3;

    function gF(FF, jF, pF, HF) {
      return jF ? jF.length > vF.b ? (HF(`particleStops:${pF}`, `GPU particles use the first 2 and last ${vF.b-2} of more than ${vF.b} ${pF} gradient stops (${FF.name})`), vF.b) : jF.length : 0
    }

    function iF(FF, jF) {
      return jF < 2 || FF.length <= vF.b ? jF : FF.length - vF.b + jF
    }
    const lF = new Float32Array(vF.q),
      sF = new Uint32Array(lF.buffer);

    function ZF(FF, jF, pF) {
      return WF(FF, lF, sF, pF), jF && yF(sF, jF) ? null : sF.slice()
    }

    function yF(FF, jF) {
      if (FF.length !== jF.length) return !1;
      for (let pF = 0; pF < FF.length; pF++)
        if (FF[pF] !== jF[pF]) return !1;
      return !0
    }

    function JF(FF, jF, pF) {
      var HF;
      FF[jF] = pF.gradient, FF[jF + 1] = pF.factor1, FF[jF + 2] = null !== (HF = pF.factor2) && void 0 !== HF ? HF : pF.factor1
    }
  },
  43762: (FF, jF, pF) => {
    function HF(FF, jF, pF) {
      const HF = jF * jF * 4,
        oF = FF[0].layers,
        vF = oF * (FF.length - 1) + FF[FF.length - 1].layers,
        WF = new Uint8Array(vF * HF);
      FF.forEach(((jF, pF) => {
        const vF = pF + 1 < FF.length ? Math.min(jF.layers, oF) : jF.layers;
        WF.set(new Uint8Array(jF.pixels.buffer, jF.pixels.byteOffset, vF * HF), pF * oF * HF)
      }));
      const tF = Math.max(1, Math.min(vF, pF || vF));
      if (tF === vF) return [{
        pixels: WF,
        layers: vF
      }];
      const KF = [];
      for (let zF = 0; zF < vF; zF += tF) {
        const FF = Math.min(vF, zF + tF);
        KF.push({
          pixels: WF.slice(zF * HF, FF * HF),
          layers: FF - zF
        })
      }
      return KF
    }
    pF.d(jF, {
      b: () => HF,
      d: () => vF
    });
    const oF = new WeakMap;

    function vF(FF, jF, pF) {
      var HF, vF;
      const WF = null !== (HF = oF.get(FF)) && void 0 !== HF ? HF : new Map;
      oF.set(FF, WF);
      const tF = null !== (vF = WF.get(jF[0])) && void 0 !== vF ? vF : [];
      WF.set(jF[0], tF);
      const KF = tF.find((FF => FF.urls.length === jF.length && FF.urls.every(((FF, pF) => FF === jF[pF]))));
      if (KF) return KF.built;
      const zF = {
        urls: [...jF],
        built: pF()
      };
      return tF.push(zF), zF.built.catch((() => {
        tF.splice(tF.indexOf(zF), 1)
      })), zF.built
    }
  },
  41137: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF,
      e: () => oF,
      f: () => KF,
      j: () => qF
    });
    var HF = pF(39499);
    const oF = 0,
      vF = 3,
      WF = 4,
      tF = new Map([
        [oF, HF.c.ALPHA_ONEONE],
        [1, HF.c.ALPHA_COMBINE],
        [2, HF.c.ALPHA_ADD],
        [vF, HF.c.ALPHA_MULTIPLY],
        [-1, HF.c.ALPHA_SUBTRACT]
      ]);

    function KF(FF) {
      var jF;
      return null !== (jF = tF.get(FF)) && void 0 !== jF ? jF : FF
    }
    const zF = [vF, 2],
      CF = new Map;

    function qF(FF) {
      if (FF === WF) return zF;
      let jF = CF.get(FF);
      return jF || (jF = [FF], CF.set(FF, jF)), jF
    }
  },
  54996: (FF, jF, pF) => {
    function HF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const jF = new Set;
      return (pF, HF) => {
        jF.has(pF) || (jF.add(pF), console.warn(FF + HF))
      }
    }
    pF.d(jF, {
      d: () => HF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);