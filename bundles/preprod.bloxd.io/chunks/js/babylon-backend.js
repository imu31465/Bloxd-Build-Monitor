export const id = 0;
export const ids = [0];
export const modules = {
  43457: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      CapeMaterialPlugin: () => EC,
      HueTintMaterialPlugin: () => xC,
      LifeformMaterialPlugin: () => nC,
      OverlayMaterialPlugin: () => wC
    });
    var oC = lC(43459),
      aC = lC(40096);
    class PC extends((0, oC.d)(aC.d)) {}(0, oC.g)(aC.d, PC);
    var AC = lC(39378);
    class KC extends((0, oC.d)(AC.f)) {}(0, oC.g)(AC.f, KC);
    var LC = lC(39949);
    class vC extends((0, oC.d)(LC.f)) {}(0, oC.g)(LC.f, vC);
    var bC = lC(39408),
      cC = lC(42810),
      hC = lC(39401);
    class kC extends((0, oC.d)(hC.d)) {
      constructor(CC, DC, lC) {
        super(CC, DC, lC), (0, bC.l)(CC)
      }
      dispose(CC) {
        (0, bC.m)(this._material), super.dispose(CC)
      }
    }(0, oC.g)(hC.d, kC), (0, hC.h)({
      disableUnusedSpecularTerm: oC.c,
      isLightingDisabled: CC => CC instanceof cC.StandardMaterial && CC.disableLighting
    });
    var QC = lC(40823);
    class rC extends((0, oC.d)(QC.g)) {}(0, oC.g)(QC.g, rC);
    var yC = lC(40924),
      iC = lC(39274),
      XC = lC(40215),
      RC = lC(39392);
    class EC extends((0, oC.d)(yC.d)) {}(0, oC.g)(yC.d, EC);
    class xC extends((0, oC.d)(iC.c)) {}(0, oC.g)(iC.c, xC);
    class nC extends((0, oC.d)(XC.k)) {}(0, oC.g)(XC.k, nC);
    class wC extends((0, oC.d)(RC.c)) {}(0, oC.g)(RC.c, wC)
  },
  54396: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      addBabylonLights: () => BD,
      createSceneParticleSystem: () => TD,
      default: () => MD
    });
    var oC = lC(54399),
      aC = (lC(42504), lC(43451), lC(43008), lC(54410)),
      PC = lC(39266),
      AC = lC(39136),
      KC = lC(54419),
      LC = lC(54426),
      vC = lC(39327),
      bC = (lC(43459), lC(54434)),
      cC = lC(54429),
      hC = lC(40854),
      kC = lC(54436),
      QC = lC(42376),
      rC = lC(40840);
    const yC = "gpuParticles",
      iC = "gpuParticlesSummed",
      XC = rC.v,
      RC = CC => CC / 4,
      EC = (CC, DC, lC, oC) => Array.from({
        length: DC
      }, ((aC, PC) => `(${((CC,DC,lC)=>0===DC?`${CC} < 1`:DC===lC-1?`${CC} >= ${DC}`:`${CC} == ${DC}`)(CC,PC,DC)} ? ${lC(PC)} : ${oC})`)).join("\n\t\t+ "),
      xC = (CC, DC, lC) => `vec4 ${CC}(int i) {\n\treturn ${EC("i",lC,(CC=>`gpuParticleSystem[${DC+CC}]`),"vec4(0.0)")};\n}\n`,
      nC = `\n${xC("colorPositionsAt",RC(XC.colorPositions),rC.e/4)}\n${xC("color1At",RC(XC.color1),rC.e)}\n${xC("color2At",RC(XC.color2),rC.e)}\n${xC("velocityAt",RC(XC.Zy),rC.e)}\n${xC("remapStopAt",RC(XC.remap),rC.e)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${EC("j",4,(CC=>`v[${CC}]`),"0.0")};\n}\n`,
      wC = (CC, DC, lC, oC) => CC ? `${lC}(${oC})` : `gpuParticleSystem[${DC} + ${oC}]`,
      uC = CC => `gpuParticleSystem[${CC>>2}].${"xyzw"[3&CC]}`,
      jC = CC => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${rC.e}\n#define COLOR_POSITIONS ${RC(XC.colorPositions)}\n#define COLOR1 ${RC(XC.color1)}\n#define COLOR2 ${RC(XC.color2)}\n#define VELOCITY ${RC(XC.Zy)}\n#define REMAP ${RC(XC.remap)}\n#define RECORDS_PER_ROW ${rC.l}\n\nuniform mat4 gpuParticleView;\nuniform mat4 gpuParticleProjection;\nuniform vec4 gpuParticleSystem[${rC.p/4}];\n// The records' frame offset and the system's clock; the slot drawn first (the oldest) and the slots in use.\nuniform vec4 gpuParticleFrame;\nuniform vec2 gpuParticleRange;\nuniform usampler2D gpuParticleRecords;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvec3 gravity() { return vec3(${uC(XC.gravity)}, ${uC(XC.gravity+1)}, ${uC(XC.gravity+2)}); }\nint colorCount() { return int(${uC(XC.colorCount)}); }\nvec4 colorDead() { return gpuParticleSystem[${RC(XC.colorDead)}]; }\nint velocityCount() { return int(${uC(XC.velocityCount)}); }\nint remapCount() { return int(${uC(XC.remapCount)}); }\n${CC?nC:""}\nuint hash(uint v) {\n\tuint state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tuint top = state >> 28u;\n\tuint bits0 = state >> 4u;\n\tuint bits1 = (top & 1u) != 0u ? bits0 >> 1u : bits0;\n\tuint bits2 = (top & 2u) != 0u ? bits1 >> 2u : bits1;\n\tuint bits3 = (top & 4u) != 0u ? bits2 >> 4u : bits2;\n\tuint word = (((top & 8u) != 0u ? bits3 >> 8u : bits3) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfloat random(uint seed, int stop) {\n\treturn float(hash(seed ^ (uint(stop) * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfloat colourPosition(int i) {\n\treturn ${CC?"componentAt(colorPositionsAt(i / 4), i % 4)":"gpuParticleSystem[COLOR_POSITIONS + i / 4][i % 4]"};\n}\n\nvec4 stopColour(int i, uint seed) {\n\treturn mix(${wC(CC,"COLOR1","color1At","i")}, ${wC(CC,"COLOR2","color2At","i")}, random(seed, i));\n}\n\nfloat velocityFactor(int i, uint seed) {\n\tvec4 stop = ${wC(CC,"VELOCITY","velocityAt","i")};\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\nvec4 colourAt(vec4 colour0, float age, float ratio, uint seed) {\n\tint n = colorCount();\n\tvec4 colour;\n\tif (n == 0) {\n\t\tcolour = mix(colour0, colorDead(), ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0, seed);\n\t} else if (ratio < colourPosition(0)) {\n\t\tcolour = stopColour(min(1, n - 1), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1, seed);\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tfloat a = colourPosition(i);\n\t\t\tfloat b = colourPosition(i + 1);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tfloat scale = b > a ? (ratio - a) / (b - a) : 0.0;\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\nvec3 travel(float alpha, float beta, vec3 d, vec3 g, float s0, float s1) {\n\tfloat ds = s1 - s0;\n\tfloat ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tfloat ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\nvec3 displacement(vec3 d, float age, float life, uint seed) {\n\tvec3 g = gravity();\n\tint n = velocityCount();\n\tif (n == 0) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvec3 total = vec3(0.0);\n\tfloat beforeFirst = min(age, gpuParticleSystem[VELOCITY].x * life);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1, n - 1), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (int i = 0; i + 1 < n; i++) {\n\t\tfloat a = ${wC(CC,"VELOCITY","velocityAt","i")}.x * life;\n\t\tfloat b = ${wC(CC,"VELOCITY","velocityAt","i + 1")}.x * life;\n\t\tfloat lo = max(a, 0.0);\n\t\tfloat hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tfloat fa = velocityFactor(i, seed);\n\t\t\tfloat beta = (velocityFactor(i + 1, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tfloat afterLast = max(${wC(CC,"VELOCITY","velocityAt","n - 1")}.x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\nvec4 remapAt(float age, float ratio) {\n\tint n = remapCount();\n\tif (n == 0 || age == 0.0) {\n\t\treturn vec4(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvec2 stop = ${wC(CC,"REMAP","remapStopAt","n - 1")}.yz;\n\tif (ratio < gpuParticleSystem[REMAP].x) {\n\t\tstop = gpuParticleSystem[REMAP].yz;\n\t} else {\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tvec4 a = ${wC(CC,"REMAP","remapStopAt","i")};\n\t\t\tvec4 b = ${wC(CC,"REMAP","remapStopAt","i + 1")};\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, b.x > a.x ? (ratio - a.x) / (b.x - a.x) : 0.0);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\nvoid main(void) {\n\t// No division by a variable: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 is suspected of dividing by a uniform wrongly\n\tint count = int(gpuParticleRange.y);\n\tint unwrapped = int(gpuParticleRange.x) + gl_InstanceID;\n\t// One wrap, as start < count and the draw's instances are count (gpuParticleRing.ts)\n\tint slot = unwrapped >= count ? unwrapped - count : unwrapped;\n\tivec2 at = ivec2((slot % RECORDS_PER_ROW) * 4, slot / RECORDS_PER_ROW);\n\tvec4 spawn = uintBitsToFloat(texelFetch(gpuParticleRecords, at, 0));\n\tvec4 velocity = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(1, 0), 0));\n\tuvec4 sizeSeed = texelFetch(gpuParticleRecords, at + ivec2(2, 0), 0);\n\tvec4 colour0 = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(3, 0), 0));\n\tfloat age = gpuParticleFrame.w - spawn.w;\n\tfloat life = velocity.w;\n\t// The strip's corners: (0, 0), (1, 0), (0, 1), (1, 1).\n\tvec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));\n\tvUV = corner;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tgl_Position = vec4(0.0, 0.0, 2.0, 1.0);\n\t\tvColor = vec4(0.0);\n\t\tvRemap = vec4(0.0, 1.0, 0.0, 1.0);\n\t\treturn;\n\t}\n\tfloat ratio = age / life;\n\tuint seed = sizeSeed.y;\n\tvec3 centre = gpuParticleFrame.xyz + spawn.xyz + displacement(velocity.xyz, age, life, seed);\n\t// particles.vertex's billboard: the corner offset in view space.\n\tvec3 viewPos = (gpuParticleView * vec4(centre, 1.0)).xyz + vec3((corner - 0.5) * uintBitsToFloat(sizeSeed.x), 0.0);\n\tgl_Position = gpuParticleProjection * vec4(viewPos, 1.0);\n\tvColor = colourAt(colour0, age, ratio, seed);\n\tvRemap = remapAt(age, ratio);\n}\n`,
      SC = "\nprecision highp float;\n\nuniform sampler2D gpuParticleTexture;\nuniform sampler2D gpuParticleRampTexture;\nuniform float gpuParticleRamp;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvoid main(void) {\n\tvec4 textureColour = texture2D(gpuParticleTexture, vUV);\n\tvec4 colour = textureColour * vColor;\n\tif (gpuParticleRamp != 0.0) {\n\t\tfloat alpha = colour.a;\n\t\tfloat index = clamp((alpha - vRemap.x) / vRemap.y, 0.0, 1.0);\n\t\tvec4 rampColour = texture2D(gpuParticleRampTexture, vec2(1.0 - index, 0.0));\n\t\tcolour = vec4(colour.rgb * rampColour.rgb, clamp((alpha * rampColour.a - vRemap.z) / vRemap.w, 0.0, 1.0));\n\t}\n#ifdef MULTIPLY_PASS\n\t// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\n\tfloat sourceAlpha = vColor.a * textureColour.a;\n\tcolour.rgb = colour.rgb * sourceAlpha + vec3(1.0 - sourceAlpha);\n#endif\n\tgl_FragColor = colour;\n}\n";
    QC.d.ShadersStore[`${yC}VertexShader`] = jC(!1), QC.d.ShadersStore[`${yC}PixelShader`] = SC, QC.d.ShadersStore[`${iC}VertexShader`] = jC(!0), QC.d.ShadersStore[`${iC}PixelShader`] = SC;
    const BC = ["gpuParticleView", "gpuParticleProjection", "gpuParticleSystem", "gpuParticleFrame", "gpuParticleRange", "gpuParticleRamp"],
      sC = ["gpuParticleTexture", "gpuParticleRampTexture", "gpuParticleRecords"];
    var ZC = lC(40832),
      UC = lC(54445);
    class TC extends ZC.b {
      constructor(CC, DC, lC, oC) {
        super(CC, DC, lC), this.renderer = lC, this.mr = oC, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(rC.p), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.rampTexels = (0, UC.d)(), this.engine = void 0, this.animatedFrame = -1, this.uploadSlots = (CC, DC) => {
          const {
            engine: lC
          } = this, oC = lC._gl;
          lC._bindTextureDirectly(oC.TEXTURE_2D, this.records, !0), lC._unpackFlipY(!1);
          const aC = this.ring.recordBits;
          for (let PC = CC; PC < DC;) {
            const CC = Math.floor(PC / rC.l),
              lC = Math.min(DC, (CC + 1) * rC.l);
            oC.texSubImage2D(oC.TEXTURE_2D, 0, PC % rC.l * 4, CC, 4 * (lC - PC), 1, oC.RGBA_INTEGER, oC.UNSIGNED_INT, aC, PC * rC.h), PC = lC
          }
          lC._bindTextureDirectly(oC.TEXTURE_2D, null)
        }, this.id = CC;
        const aC = oC.eQ();
        this.engine = aC;
        const PC = Math.max(1, DC),
          AC = Math.min(PC, rC.l);
        this.records = aC.createRawTexture(null, 4 * AC, Math.ceil(PC / AC), bC.b.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, bC.b.TEXTURE_NEAREST_SAMPLINGMODE, null, bC.b.TEXTURETYPE_UNSIGNED_INTEGER)
      }
      animate() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.mr.getAnimationRatio() || 1;
        const DC = this.mr.getFrameId();
        if (DC === this.animatedFrame) return !1;
        const lC = super.animate(CC);
        return lC && (this.animatedFrame = DC, this.ring.takeUploads(this.uploadSlots)), lC
      }
      render() {
        return this.renderer.render(this)
      }
      rebuild() {}
      clone() {
        return null
      }
      prepareDraw(CC) {
        (0, UC.h)(this, this.uniforms, this.uniformBits, CC);
        for (const lC of rC.s) this.uniforms[lC] = this.uniformBits[lC];
        var DC;
        (0, UC.k)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (DC = this.ramp) || void 0 === DC || DC.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = cC.b.CreateRGBATexture(this.rampTexels.texels, rC.k, 1, this.mr, !1, !1, bC.b.TEXTURE_NEAREST_SAMPLINGMODE))
      }
      releaseGl() {
        var CC;
        this.records.dispose(), null === (CC = this.ramp) || void 0 === CC || CC.dispose(), this.ramp = null
      }
    }
    const dC = "the context was lost before the programs linked";
    class MC {
      constructor(CC, DC) {
        this.mr = CC, this.reportFailure = DC, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = yC, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32Array(4), this.warnOnce = (0, kC.d)(), this.engine = CC.eQ(), this.whiteRamp = cC.b.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, CC, !1, !1, bC.b.TEXTURE_NEAREST_SAMPLINGMODE);
        const lC = this.linkPair(yC),
          oC = null !== lC && lC !== dC ? this.linkPair(iC) : lC;
        null === oC && null !== lC ? (console.warn(`GPU particles link their fallback here: ${lC}`), this.reportFailure(lC, !0)) : null !== oC && this.fail(oC === dC ? dC : null !== lC && void 0 !== lC ? lC : oC)
      }
      gH(CC, DC) {
        const lC = rC.l * this.engine.getCaps().maxTextureSize;
        DC > lC && this.warnOnce(`capacity:${CC}`, `particle system ${CC} holds ${lC} particles, not ${DC}: its records texture's limit`);
        const oC = new TC(CC, Math.min(DC, lC), this, this.mr);
        return this.mr.addParticleSystem(oC), oC
      }
      canDraw(CC) {
        var DC, lC;
        if (this.failed || null === (DC = CC.texture) || void 0 === DC || null === (lC = DC.mirror) || void 0 === lC || !lC.isReady()) return !1;
        for (const oC of (0, hC.n)(CC.blendMode))
          if (!this.effectFor(oC).isReady()) return !1;
        return !0
      }
      disposeStopped(CC) {
        this.mr._toBeDisposed.push(CC)
      }
      remove(CC) {
        this.mr.removeParticleSystem(CC), CC.releaseGl()
      }
      render(CC) {
        var DC;
        if (!CC.isReady() || !CC.hasLiveParticles()) return 0;
        const {
          engine: lC,
          mr: oC,
          frame: aC
        } = this;
        CC.prepareDraw(this.warnOnce), CC.drawOffset(aC, 0), aC[3] = CC.drawTime();
        const PC = CC.ring.drawStart(),
          AC = CC.ring.drawCount(),
          KC = null !== (DC = CC.ramp) && void 0 !== DC ? DC : this.whiteRamp;
        lC.setState(!1);
        for (const LC of (0, hC.n)(CC.blendMode)) {
          const DC = this.effectFor(LC);
          lC.enableEffect(DC), DC.setTexture("gpuParticleTexture", CC.texture.mirror), DC.setTexture("gpuParticleRampTexture", KC), DC._bindTexture("gpuParticleRecords", CC.records), DC.setMatrix("gpuParticleView", oC.getViewMatrix()), DC.setMatrix("gpuParticleProjection", oC.getProjectionMatrix()), DC.setFloatArray4("gpuParticleSystem", CC.uniforms), DC.setFloat4("gpuParticleFrame", aC[0], aC[1], aC[2], aC[3]), DC.setFloat2("gpuParticleRange", PC, AC), DC.setFloat("gpuParticleRamp", CC.uniforms[rC.v.ramp]), lC.bindBuffers(this.vertexBuffers, null, DC), lC.setAlphaMode((0, hC.l)(LC)), lC.drawArraysType(bC.b.MATERIAL_TriangleStripDrawMode, 0, 4, AC), DC._bindTexture("gpuParticleRecords", null)
        }
        return lC.setAlphaMode(bC.b.ALPHA_DISABLE), AC
      }
      linkPair(CC) {
        this.shader = CC, this.pairFailure = null, this.linkingPair = !0;
        try {
          return this.effect = this.createEffect(CC, ""), this.multiplyEffect = this.createEffect(CC, "#define MULTIPLY_PASS"), this.awaitLink(this.effect), this.awaitLink(this.multiplyEffect), this.pairFailure
        } finally {
          this.linkingPair = !1
        }
      }
      awaitLink(CC) {
        const DC = CC.getPipelineContext(),
          lC = this.gl();
        lC && null === this.pairFailure && (!DC || DC.isParallelCompiled && !DC.program ? this.warnOnce("asyncProgram", "GPU particles: Babylon made a particle program asynchronously, so a failed link shows only after the first systems are made") : DC.isParallelCompiled && DC.program && (lC.getProgramParameter(DC.program, lC.LINK_STATUS) || this.programFailed(function(CC, DC, lC) {
          if (CC.isContextLost()) return dC;
          for (const [oC, aC] of [
              ["VERTEX SHADER", DC.vertexShader],
              ["FRAGMENT SHADER", DC.fragmentShader]
            ]) {
            const DC = aC && !CC.getShaderParameter(aC, CC.COMPILE_STATUS) ? CC.getShaderInfoLog(aC) : null;
            if (DC) return `${oC} ${DC}`
          }
          return CC.getProgramInfoLog(lC) || "a program did not link"
        }(lC, DC, DC.program))))
      }
      gl() {
        return this.engine._gl
      }
      effectFor(CC) {
        return CC === hC.d ? this.multiplyEffect : this.effect
      }
      createEffect(CC, DC) {
        return this.engine.createEffect(CC, [], BC, sC, DC, void 0, void 0, ((DC, lC) => {
          var oC;
          CC === this.shader && this.programFailed(null !== (oC = this.gl()) && void 0 !== oC && oC.isContextLost() ? dC : function(CC) {
            const DC = CC.split("\n    at ")[0];
            return /^\S*@\S*:\d+:\d+/.test(DC) ? "a program failed, its log not in this browser's stack" : DC.replace(/^Error: /, "")
          }(lC))
        }))
      }
      programFailed(CC) {
        this.linkingPair ? this.pairFailure ??= CC : this.fail(CC)
      }
      fail(CC) {
        if (!this.failed) {
          this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${CC}`), this.reportFailure(CC, !1);
          for (const CC of this.mr.KU.slice()) CC instanceof TC && CC.disposeOnStop && CC.dispose()
        }
      }
    }
    var IC = lC(42352);
    class eC extends IC.b {
      createEffect() {
        const CC = super.createEffect(...arguments);
        return tC(CC), qC.has(CC) || (qC.add(CC), CC.onCompileObservable.add((() => {
          tC(CC)
        }))), CC
      }
    }
    const qC = new WeakSet;

    function tC(CC) {
      CC._vertexSourceCodeBeforeMigration = "", CC._fragmentSourceCodeBeforeMigration = ""
    }
    var FC = lC(42747),
      JC = lC(43441),
      OC = lC(42472),
      VC = lC(42718),
      HC = lC(42715),
      WC = lC(42639),
      mC = lC(43507),
      fC = lC(39601),
      GC = lC(54449),
      gC = lC(54458),
      zC = lC(54461),
      YC = lC(42669),
      NC = lC(4133),
      pC = lC(39472),
      CD = lC(42858),
      DD = lC(39560),
      lD = lC(39497);

    function oD(CC) {
      if (CC.visibility < 1 || !CC.isVisible || !CC.isEnabled() || CC.metadata[lD.f] || !CC.isReady()) return !0;
      const DC = CC.PU;
      if (!DC || 0 === DC.length) return !0;
      for (let lC = 0; lC < DC.length; lC++) {
        const oC = DC[lC],
          aC = oC.OQ();
        if (!aC || !aC.isReadyForSubMesh(CC, oC, !1)) return !0
      }
      return !1
    }
    class aD {
      constructor(CC, DC) {
        this.sh = CC, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, DC.onBeforeActiveMeshesEvaluationObservable.add((() => {
          this.armed = !0
        }))
      }
      rc(CC) {
        var DC;
        const lC = this.armed;
        if (this.armed = !1, this.vis = null, !lC) return !1;
        this.culled = 0;
        const {
          sh: oC
        } = this, aC = null === (DC = oC.sZ) || void 0 === DC ? void 0 : DC.visibility;
        if (!aC || !CC || oC.wc.ar) return !1;
        if (!(oC.Zc.IKC[0] >= DD.d)) return !1;
        const PC = CC.getProjectionMatrix().m;
        if (0 !== PC[15]) return !1;
        const AC = oC.fh,
          KC = CC.globalPosition,
          LC = this.eye;
        return LC[0] = KC.x + AC[0], LC[1] = KC.y + AC[1], LC[2] = KC.z + AC[2], !!aC.eyeClear(LC[0], LC[1], LC[2], CC.minZ, PC, oC.Zc) && (this.vis = aC, this.passable.clear(), this.count = 0, !0)
      }
      see(CC, DC) {
        const lC = this.count++;
        if (lC === this.cellSlots.length) {
          const CC = new Int32Array(2 * lC);
          CC.set(this.cellSlots), this.cellSlots = CC
        }
        this.cellSlots[lC] = DC, this.meshes[lC] = CC
      }
      seeThrough(CC) {
        this.passable.add(CC)
      }
      finish(CC, DC) {
        const {
          vis: lC,
          eye: oC,
          meshes: aC,
          count: PC,
          cellSlots: AC
        } = this, {
          Zc: KC
        } = this.sh, [LC, vC] = KC.IKC, bC = null !== lC && lC.update(oC[0], oC[1], oC[2], KC.Qc, LC, vC, this.passable);
        let cC = 0;
        for (let hC = 0; hC < PC; hC++) {
          const oC = aC[hC];
          if (bC) {
            const CC = 3 * AC[hC];
            if (CC >= 0 && !lC.isDrawn(DC[CC], DC[CC + 1], DC[CC + 2])) {
              cC++;
              continue
            }
          }
          YC.f.prototype.push.call(CC, oC)
        }
        aC.fill(null, 0, PC), this.count = 0, this.vis = null, this.culled = cC
      }
    }
    var PD = lC(39540),
      AD = lC(39486),
      KD = lC(42843),
      LD = lC(54469),
      vD = lC(42848),
      bD = lC(42763);
    let cD = 1;
    const hD = new WeakSet;

    function kD() {
      return cD
    }

    function QD() {
      cD = cD >= 1073741823 ? 1 : cD + 1
    }

    function rD(CC) {
      const DC = CC.metadata;
      if (!DC || !0 !== DC[pC.n]) return;
      const lC = DC[pC.r],
        oC = null === lC || void 0 === lC ? void 0 : lC._noaStamps;
      if (!lC || !oC) return;
      const aC = lC.entries.indexOf(CC);
      aC >= 0 && (oC[aC] = 0)
    }

    function yD(CC) {
      const DC = CC.PU;
      for (let lC = 0; lC < DC.length; lC++) {
        const CC = DC[lC].OQ();
        if (CC && !CC.isFrozen) return !1
      }
      for (let lC = 0; lC < DC.length; lC++) {
        const CC = DC[lC].OQ();
        CC && hD.add(CC)
      }
      return !0
    }
    let iD = !1;
    const XD = new WeakSet;

    function RD(CC, DC) {
      const lC = CC[DC];
      if ("function" !== typeof lC) throw new Error(`terrainDrawState: Babylon has no ${DC} to hook`);
      return lC
    }

    function ED(CC, DC, lC, oC, aC) {
      const PC = lC.Zc.Qc,
        AC = new Map;
      let KC = 0;
      const LC = new aD(lC, CC),
        vC = new PD.d(PC, CC.eQ());
      ! function(CC) {
        if (XD.has(CC) || (XD.add(CC), CC.onContextLostObservable.add(QD), CC.IQ.add(QD)), iD) return;
        iD = !0;
        const DC = LD.d.prototype,
          lC = RD(DC, "_markSubMeshesAsDirty");
        Object.assign(DC, {
          _markSubMeshesAsDirty(CC) {
            lC.call(this, CC), rD(this)
          }
        });
        const oC = RD(bD.c.prototype, "_syncParentEnabledState");
        Object.assign(bD.c.prototype, {
          _syncParentEnabledState() {
            oC.call(this), rD(this)
          }
        });
        const aC = RD(vD.d.prototype, "resetDrawCache");
        vD.d.prototype.resetDrawCache = function(CC, DC) {
          aC.call(this, CC, DC), rD(this.getMesh())
        };
        const PC = KD.b.prototype,
          AC = RD(PC, "markDirty");
        PC.markDirty = function(CC) {
          AC.call(this, CC), hD.has(this) && QD()
        };
        const KC = RD(PC, "_markAllSubMeshesAsDirty");
        Object.assign(PC, {
          _markAllSubMeshesAsDirty(CC) {
            KC.call(this, CC), hD.has(this) && QD()
          }
        })
      }(CC.eQ());
      let bC = new Float64Array(384),
        cC = new Int32Array(64),
        hC = new Uint8Array(64),
        kC = new Float64Array(64),
        QC = new Int32Array(192),
        rC = 0;
      const yC = [],
        iC = new Float64Array(24),
        XC = () => {
          const CC = yC.pop();
          return void 0 !== CC ? (cC[CC] = 0, CC) : (rC === cC.length && (bC = xD(bC, new Float64Array(2 * bC.length)), cC = xD(cC, new Int32Array(2 * cC.length)), hC = xD(hC, new Uint8Array(2 * hC.length)), kC = xD(kC, new Float64Array(2 * kC.length)), QC = xD(QC, new Int32Array(2 * QC.length))), rC++)
        },
        RC = CC => {
          const DC = 6 * CC._noaSlot,
            lC = CC.VKC[0],
            oC = CC.VKC[1];
          bC[DC] = lC.x, bC[DC + 1] = lC.y, bC[DC + 2] = lC.z, bC[DC + 3] = oC.x, bC[DC + 4] = oC.y, bC[DC + 5] = oC.z
        },
        EC = (CC, DC, lC) => {
          if (!lC) return LC.see(CC, -1), !1;
          const oC = oD(CC);
          return oC && LC.seeThrough(kC[DC]), LC.see(CC, DC), !oC
        };
      let xC = -1;
      return CC.getActiveMeshCandidates = () => {
        const lC = CC.frustumPlanes,
          oC = DC._selectionContent;
        oC.reset(), (lC => {
          const oC = CC.frustumPlanes;
          KC = KC + 1 | 0 || 1;
          const aC = DC.blocks,
            PC = LC.rc(CC.activeCamera),
            AC = PC && !0;
          if (AC) {
            const DC = CC.eQ().currentRenderPassId;
            DC !== xC && (xC = DC, QD())
          }
          const vC = kD(),
            kC = AC && !1;
          aC.length > 0 && function(CC, DC) {
            for (let lC = 0; lC < 6; lC++) {
              const oC = CC[lC],
                aC = oC.normal;
              DC[4 * lC] = aC.x, DC[4 * lC + 1] = aC.y, DC[4 * lC + 2] = aC.z, DC[4 * lC + 3] = oC.d
            }
          }(oC, iC);
          const rC = bC,
            yC = cC,
            XC = hC;
          for (let CC = 0; CC < aC.length; CC++) {
            const DC = aC[CC];
            if (!CD.e.IsInFrustum(DC.VKC, oC)) continue;
            const bC = DC.entries;
            {
              const CC = DC._noaSlots,
                oC = DC._noaStamps,
                aC = DC._noaTerrain;
              for (let DC = 0; DC < bC.length; DC++) {
                const cC = CC[DC];
                if (yC[cC] !== KC && (yC[cC] = KC, XC[cC] = nD(rC, 6 * cC, iC) ? 1 : 0), 0 === XC[cC]) continue;
                const hC = bC[DC];
                if (AC && oC[DC] === vC) kC && 1 === aC[DC] && oD(hC) && 0, LC.see(hC, 1 === aC[DC] ? cC : -1);
                else if (AC) {
                  oC[DC] = vC;
                  const CC = !0 === hC.metadata[AD.i];
                  aC[DC] = CC ? 1 : 0;
                  const lC = EC(hC, cC, CC);
                  !CC || lC && yD(hC) || (oC[DC] = 0)
                } else PC ? EC(hC, cC, !0 === hC.metadata[AD.i]) : YC.f.prototype.push.call(lC, hC)
              }
              continue
            }
          }
          PC && LC.finish(lC, QC)
        })(oC), vC.apply(oC, CC.activeCamera);
        const PC = DC.OKC;
        for (let CC = 0; CC < PC.length; CC++) {
          const DC = PC[CC];
          DC.isEnabled() && YC.f.prototype.push.call(oC, DC)
        }
        return aC(oC, lC), oC
      }, {
        HKC: () => LC.culled,
        taC: (CC, DC) => {
          const aC = Math.floor(DC[0] / PC),
            KC = Math.floor(DC[1] / PC),
            LC = Math.floor(DC[2] / PC),
            vC = `${aC}|${KC}|${LC}`;
          let bC = AC.get(vC);
          if (!bC) {
            const CC = [0, 0, 0];
            lC.glC([aC * PC - 1, KC * PC - 1, LC * PC - 1], null, CC), bC = Object.assign(oC(CC, PC + 2), {
              WKC: vC,
              mKC: 0,
              _selectionId: 0,
              _inFrustum: !1,
              _noaSlot: XC()
            }), RC(bC), kC[bC._noaSlot] = (0, NC.g)(aC, KC, LC), QC[3 * bC._noaSlot] = aC, QC[3 * bC._noaSlot + 1] = KC, QC[3 * bC._noaSlot + 2] = LC, AC.set(vC, bC)
          }
          bC.mKC++, CC.metadata[pC.v] = bC
        },
        jH: CC => {
          const DC = CC.metadata[pC.v];
          DC && (DC.mKC--, DC.mKC <= 0 && (AC.delete(DC.WKC), yC.push(DC._noaSlot)), CC.metadata[pC.v] = null)
        },
        JKC: (CC, DC) => {
          const lC = CC,
            oC = DC.metadata[pC.v];
          (lC._noaSlots ??= []).push(oC._noaSlot), (lC._noaStamps ??= []).push(0), (lC._noaTerrain ??= []).push(0), lC.entries.push(DC)
        },
        removeEntry: (CC, DC) => {
          const lC = CC,
            oC = lC.entries,
            aC = oC.indexOf(DC);
          if (aC < 0) return;
          const PC = lC._noaSlots,
            AC = lC._noaStamps,
            KC = lC._noaTerrain,
            LC = oC.length - 1;
          oC[aC] = oC[LC], PC[aC] = PC[LC], AC[aC] = AC[LC], KC[aC] = KC[LC], oC.pop(), PC.pop(), AC.pop(), KC.pop()
        },
        sDC: CC => {
          for (const DC of AC.values()) {
            DC.MKC.fKC(CC), DC.dKC.fKC(CC);
            for (const lC of DC.VKC) lC.fKC(CC);
            RC(DC)
          }
        }
      }
    }

    function xD(CC, DC) {
      return DC.set(CC), DC
    }

    function nD(CC, DC, lC) {
      const oC = CC[DC],
        aC = CC[DC + 1],
        PC = CC[DC + 2],
        AC = CC[DC + 3],
        KC = CC[DC + 4],
        LC = CC[DC + 5];
      for (let vC = 0; vC < 24; vC += 4) {
        const CC = lC[vC],
          DC = lC[vC + 1],
          bC = lC[vC + 2];
        if (!(CC * (CC >= 0 ? AC : oC) + DC * (DC >= 0 ? KC : aC) + bC * (bC >= 0 ? LC : PC) + lC[vC + 3] >= 0)) return !1
      }
      return !0
    }
    var wD = lC(39861);
    class uD {
      constructor(CC, DC) {
        var lC = CC.mr;
        lC.saC(new zC.d(lC));
        var oC = new GC.d(LC);
        lC.gKC = oC, oC.blocks = [];
        var aC, PC = {},
          KC = [];
        this.textPlanes = KC, this.HKC = () => aC.HKC(), this.sDC = CC => {
          bC(oC, CC), aC.sDC(CC)
        }, this.taC = (DC, lC, AC) => {
          if (!DC.metadata) throw new Error("Mesh should have mesh.metadata property");
          if (!DC.metadata[pC.r] && !DC.metadata[pC.j]) {
            if (!lC) {
              var LC = oC.OKC;
              if (DC.metadata[pC.y] && !DC.parent) {
                LC = KC;
                var bC = DC.cW().YKC;
                DC.metadata[pC.B] = bC.center.length() + bC.radius, DC.qQ = !0
              }
              return LC.push(DC), DC.metadata[pC.h] = LC, void(DC.metadata[pC.j] = !0)
            }
            var hC = Math.floor(AC[0] / vC),
              kC = Math.floor(AC[1] / vC),
              QC = Math.floor(AC[2] / vC),
              rC = hC + "|" + kC + "|" + QC,
              yC = PC[rC];
            if (!yC) {
              var iC = [hC * vC, kC * vC, QC * vC],
                XC = [0, 0, 0];
              CC.sh.glC(iC, null, XC), yC = cC(XC, vC), oC.blocks.push(yC), PC[rC] = yC, yC.WKC = rC
            }
            aC.taC(DC, AC), aC.JKC(yC, DC), yC.mKC = (yC.mKC || 0) + 1, DC.metadata[pC.r] = yC, DC.metadata[pC.n] = !0, DC.qQ = !0
          }
        }, this.jH = CC => {
          if (CC.metadata) {
            CC.metadata[pC.j] && ((0, NC.l)(CC.metadata[pC.h], CC), CC.metadata[pC.j] = !1), CC.metadata[pC.h] === KC && (CC.qQ = !1), CC.metadata[pC.h] = void 0, CC.metadata[pC.B] = void 0;
            var DC = CC.metadata[pC.r];
            DC && DC.entries && (CC.metadata[pC.n] && aC.removeEntry(DC, CC), DC.mKC--, DC.mKC <= 0 && (delete PC[DC.WKC], (0, NC.l)(oC.blocks, DC))), aC.jH(CC), CC.metadata[pC.r] = null, CC.metadata[pC.n] = !1
          }
        }, this.vDC = function(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (CC.metadata[pC.r]) {
            if (CC.metadata[pC.n] === DC) return;
            var lC = CC.metadata[pC.r];
            lC && lC.entries && (DC ? aC.JKC(lC, CC) : aC.removeEntry(lC, CC)), CC.metadata[pC.n] = DC
          } else {
            if (CC.metadata[pC.j] === DC) return;
            var PC = CC.metadata[pC.h] || oC.OKC;
            DC ? PC.push(CC) : (0, NC.l)(PC, CC), CC.metadata[pC.j] = DC
          }
        };
        var LC = () => {},
          vC = DC * CC.sh.Zc.Qc,
          bC = (CC, DC) => {
            CC.blocks.forEach((CC => {
              CC.MKC.fKC(DC), CC.dKC.fKC(DC), CC.VKC.forEach((CC => CC.fKC(DC))), CC.blocks && bC(CC, DC)
            }))
          },
          cC = (CC, DC) => {
            var lC = new AC.tQ(CC[0], CC[1], CC[2]),
              oC = new AC.tQ(CC[0] + DC, CC[1] + DC, CC[2] + DC);
            return new gC.b(lC, oC, void 0, void 0, void 0, LC)
          };
        aC = ED(lC, oC, CC.sh, cC, ((CC, DC) => {
          for (var lC = 0; lC < KC.length; lC++) {
            var oC = KC[lC];
            oC.isEnabled(!1) && ((0, wD.e)(oC, DC) && YC.f.prototype.push.call(CC, oC))
          }
        }))
      }
    }

    function jD(CC) {
      const {
        holderPosition: DC,
        holderRotation: lC,
        I9: oC,
        fov: aC,
        near: PC,
        far: AC
      } = CC.model.K9, KC = CC.PLC;
      KC.position.ZDC(DC[0], DC[1], DC[2]), KC.rotation.ZDC(lC[0], lC[1], lC[2]);
      const LC = CC.camera;
      LC.position.ZDC(oC[0], oC[1], oC[2]), LC.fov = aC, LC.minZ = PC, LC.maxZ = AC
    }

    function SD(CC) {
      const DC = CC.eQ(),
        lC = DC,
        oC = lC._gl;
      if (!oC || lC.hr < 2 || DC.FaC || oC.getParameter(oC.DEPTH_BITS) < 24) return !1;
      const aC = CC._renderingManager,
        PC = aC.getRenderingGroup(-1),
        AC = aC.getRenderingGroup(0),
        KC = VC.b.prototype.render;
      return PC.render = function(CC, DC, lC, oC, aC, PC, LC, vC, bC) {
        (CC || AC._empty) && KC.call(this, CC, DC, lC, oC, aC, PC, LC, vC, bC)
      }, AC.render = function(CC, lC, aC, AC) {
        let LC = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          vC = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          cC = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          hC = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          kC = arguments.length > 8 ? arguments[8] : void 0;
        CC ? KC.call(this, CC, lC, aC, AC, LC, vC, cC, hC, kC) : (DC.setAlphaMode(bC.b.ALPHA_DISABLE), KC.call(this, null, !1, !1, AC, LC, vC, cC, !1), PC._empty || (oC.depthRange(1, 1), KC.call(PC, null, lC, aC, AC, LC, vC, cC, hC, kC), oC.depthRange(0, 1)), KC.call(this, null, lC, aC, AC, !1, !1, !1, hC, kC))
      }, !0
    }

    function BD(CC, DC) {
      return [DC, fC.f].map(((DC, lC) => {
        const oC = new aC.d("light", AC.tQ.FromArray(DC), CC);
        return oC.diffuse = PC.Color3.FromArray([1, 1, 1]), oC.specular = PC.Color3.FromArray([1, 1, 1]), oC.intensity = fC.e[lC], oC
      }))
    }
    class sD extends LC.e {
      constructor() {
        super(...arguments), this.heldTexture = null
      }
      get texture() {
        return this.heldTexture
      }
      set texture(CC) {
        var DC;
        this.heldTexture = CC, this.particleTexture = null !== (DC = null === CC || void 0 === CC ? void 0 : CC.mirror) && void 0 !== DC ? DC : null
      }
      isEmitting() {
        return this.isStarted() && !this._stopped
      }
      dispose() {
        let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        CC && (this.particleTexture = null, (0, vC.B)(this.heldTexture), this.heldTexture = null), super.dispose(CC, DC, lC)
      }
    }

    function ZD(CC, DC, lC, oC) {
      return DC && !DC.failed ? DC.gH(lC, oC) : new sD(lC, oC, CC)
    }
    const UD = new WeakMap;

    function TD(CC, DC, lC) {
      var oC;
      let aC = null !== (oC = UD.get(CC)) && void 0 !== oC ? oC : null;
      return !aC && CC.eQ().hr >= 2 && (aC = new MC(CC, (DC => {
        console.error(`Particle programs failed in scene ${CC.uid}: ${DC}`)
      })), UD.set(CC, aC)), ZD(CC, aC, DC, lC)
    }
    const dD = oC.c.Zero();
    const MD = {
      oaC: function(CC, DC) {
        return new eC(CC, DC.poC, {
          preserveDrawingBuffer: DC.preserveDrawingBuffer,
          powerPreference: "high-performance",
          alpha: !1,
          stencil: !1
        })
      },
      vLC: function(CC, DC) {
        ! function(CC, DC, lC) {
          const oC = new WC.e(CC.engine);
          CC.mr = oC, oC.detachControl(), oC.autoClear = !1, HC.b.MIN_RENDERINGGROUPS = -1;
          for (let PC = HC.b.MIN_RENDERINGGROUPS; PC <= 1; PC++) oC.setRenderingOrder(PC, VC.b.PainterSortCompare, VC.b.PainterSortCompare, VC.b.PainterSortCompare);
          oC.setRenderingAutoClearDepthStencil(0, !1), OC.d.Enabled = !1, CC.lLC = new uD(CC, Math.round(DC.oLC)), CC.PLC = new JC.d("camHolder", oC), CC.camera = new FC.c("camera", new AC.tQ(0, 0, 0), oC), CC.camera.parent = CC.PLC, jD(CC), (0, fC.j)(CC, ((CC, DC, lC) => (0, mC.j)(DC, lC, CC.mr))), oC.clearColor = PC.e.FromArray(DC.clearColor), oC.ambientColor = PC.Color3.FromArray(DC.ambientColor);
          const aC = lC(oC, DC.KLC);
          oC.onNewLightAddedObservable.add((CC => {
            aC.some((DC => DC === CC)) || console.error(`Light "${CC.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
          })), oC.skipPointerMovePicking = !0
        }(CC, DC, BD), SD(CC.mr)
      },
      aLC: jD,
      setBabylonFog: function(CC, DC, lC, oC) {
        const aC = CC.mr;
        aC.fogMode = 3, aC.fogStart = DC, aC.fogEnd = lC, aC.fogColor.set(oC[0], oC[1], oC[2])
      },
      cLC: function(CC, DC, lC) {
        return CC.engine.hr >= 2 && !CC.hLC && (CC.hLC = new MC(CC.mr, CC.kLC)), ZD(CC.mr, CC.hLC, DC, lC)
      },
      rLC: function(CC, DC) {
        CC.mr.KU.forEach((lC => {
          if (lC instanceof TC) return void lC.sDC(DC, CC.sh.fh);
          const oC = lC;
          if (oC.emitter.getConnectedParticleSystems)
            for (const CC of oC._particles) CC.position.set(CC.position.x - DC[0], CC.position.y - DC[1], CC.position.z - DC[2]);
          else {
            if (!oC.worldOffset) throw new Error("Particle system has no world offset");
            oC.worldOffset.x = -CC.sh.fh[0], oC.worldOffset.y = -CC.sh.fh[1], oC.worldOffset.z = -CC.sh.fh[2]
          }
        }))
      },
      linesFromArrays: function(CC, DC, lC) {
        const oC = new KC.e(DC, CC.mr, null, void 0, void 0, !1);
        return (0, mC.i)(DC, lC, CC.mr, oC), oC
      },
      Gr: rD,
      QLC: function(CC, DC) {
        return dD.origin.mF(DC.origin), dD.direction.mF(DC.direction), dD.length = DC.length, dD.epsilon = DC.epsilon, dD.QLC(CC, !1, void 0, !1, void 0, !0).pickedPoint
      }
    }
  },
  43459: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => VC,
      d: () => RC,
      g: () => zC
    });
    var oC = lC(42810),
      aC = lC(43464),
      PC = lC(43512),
      AC = lC(43471),
      KC = lC(39924),
      LC = lC(39933),
      vC = lC(39937),
      bC = lC(39942),
      cC = lC(39359),
      hC = lC(39324),
      kC = lC(39327),
      QC = lC(43476),
      rC = lC(39297),
      yC = lC(39313),
      iC = lC(39279);

    function XC(CC, DC) {
      return Object.assign((function(CC, lC, oC, aC) {
        return DC(this.featureState, CC, lC, oC, aC)
      }), {
        oc: CC
      })
    }

    function RC(CC) {
      const DC = class extends QC.e {
          constructor(DC, lC) {
            const oC = (0, yC.Y)(DC),
              aC = oC && (0, yC.x)(oC, CC.name);
            for (var PC = arguments.length, AC = new Array(PC > 2 ? PC - 2 : 0), KC = 2; KC < PC; KC++) AC[KC - 2] = arguments[KC];
            super(DC, CC.name, CC.priority, aC ? aC.defines : CC.defines(...AC), !1), this.featureState = void 0, this.featureState = lC, this._pluginManager._addPlugin(this), this._enable(!0), (0, yC.A)(this._material, CC, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return CC.className
          }
          isCompatible(CC) {
            return CC === iC.d.GLSL || CC === iC.d.WGSL
          }
        },
        lC = (0, rC.h)(CC);
      for (const [oC, aC] of Object.entries(rC.e)) {
        const PC = CC[oC];
        if (PC) {
          const CC = lC[oC];
          Object.defineProperty(DC.prototype, aC, {
            value: XC(PC, CC),
            writable: !0,
            configurable: !0
          })
        }
      }
      return DC
    }
    class EC extends(RC(KC.e)) {}
    var xC = lC(42352),
      nC = lC(43485),
      wC = lC(43488);

    function uC(CC, DC, lC) {
      return (0, wC.d)(lC, DC.urls, (() => async function(CC, DC, lC) {
        const {
          width: oC
        } = CC[0].getSize(), aC = CC.map(((CC, lC) => {
          var aC;
          const PC = Math.round(CC.getSize().height / oC),
            AC = null === DC || void 0 === DC ? void 0 : DC[lC];
          return {
            pixels: AC && AC.byteLength === oC * oC * PC * 4 ? AC : null !== (aC = jC.get(CC.getInternalTexture())) && void 0 !== aC ? aC : CC._readPixelsSync(),
            layers: PC
          }
        })), PC = Math.min(lC.eQ().getCaps().texture2DArrayMaxLayerCount, 256), KC = (0, wC.c)(aC, oC, PC).map((CC => {
          let {
            pixels: DC,
            layers: aC
          } = CC;
          return {
            atlas: new nC.d(DC, oC, oC, aC, xC.b.TEXTUREFORMAT_RGBA, lC, !0, !1, AC.d.NEAREST_NEAREST_MIPLINEAR),
            layers: aC
          }
        }));
        return CC.forEach(((CC, DC) => {
          const oC = CC.getInternalTexture();
          jC.has(oC) || (! function(CC, DC) {
            const lC = DC.createRawTexture(new Uint8Array(4), 1, 1, xC.b.TEXTUREFORMAT_RGBA, !1, !1, AC.d.NEAREST_SAMPLINGMODE);
            CC._hardwareTexture.release(), DC.unbindAllTextures(), lC._swapAndDie(CC, !1)
          }(oC, lC.eQ()), jC.set(oC, aC[DC].pixels))
        })), KC
      }(CC, DC.pixels, lC)))
    }
    const jC = new WeakMap;
    var SC = lC(39947);
    class BC extends(RC(LC.h)) {
      constructor(CC, DC) {
        super(CC, DC), this.loaded = new Set, this.mirrors = void 0, this.mirrors = DC.textures.map((CC => CC.mirror)), DC.useWebGL2 && !DC.imagesPerAtlas.length && DC.textureAtlases.splice(0, DC.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((CC, DC) => {
          CC.onLoadObservable.add((CC => {
            this.setTextureArrayData(CC, DC).catch((CC => {
              console.error(`Failed to build the texture arrays, at atlas ${DC}`, CC)
            }))
          }))
        })), (0, SC.k)(DC, CC.shaderLanguage)
      }
      async setTextureArrayData(CC, DC) {
        const lC = this.featureState,
          {
            width: oC,
            height: aC
          } = CC.getSize(),
          PC = this._material.shaderLanguage;
        if (!lC.useWebGL2) return void(0, SC.d)(this._material, lC, DC, oC, Math.round(aC / oC), PC);
        if (this.loaded.add(DC), this.loaded.size < this.mirrors.length) return;
        const AC = await uC(this.mirrors, lC.sources, this._material.YV());
        (0, SC.c)(this._material, lC, AC, oC, PC)
      }
    }
    var sC = lC(43496),
      ZC = lC(42854),
      UC = lC(39136),
      TC = lC(43504),
      dC = lC(42951),
      MC = lC(42848),
      IC = lC(43441),
      eC = lC(39576),
      qC = lC(43507);
    class tC extends sC.b {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const FC = {
      Mesh: TC.c,
      TransformNode: IC.d,
      Yb: sC.b,
      VertexBuffer: sC.d,
      BoundingInfo: ZC.d,
      tQ: UC.tQ,
      ArenaBuffer: tC,
      SubMesh: MC.d,
      VertexData: dC.e,
      MirroredGeometry: qC.e,
      meshFromArrays: qC.i,
      plainMeshFromArrays: qC.j
    };
    (0, eC.g)(FC);
    var JC = lC(39408);
    class OC extends(RC(bC.i)) {
      constructor(CC, DC) {
        if (super(CC, DC), CC instanceof oC.StandardMaterial && DC.dirLightCount > 0) {
          const DC = CC,
            lC = DC._blockDirtyMechanism;
          DC._blockDirtyMechanism = !0, CC.disableLighting = !0, DC._blockDirtyMechanism = lC;
          const oC = (0, yC.Y)(CC);
          oC && (oC.disableLighting = !0, (0, yC.X)(oC))
        }(0, JC.l)(CC)
      }
      dispose(CC) {
        (0, JC.m)(this._material), super.dispose(CC)
      }
    }

    function VC(CC, DC) {
      if (!(DC instanceof oC.StandardMaterial) || DC.specularTexture) return;
      const {
        r: lC,
        g: aC,
        b: PC
      } = DC.specularColor;
      0 === lC && 0 === aC && 0 === PC && (CC.SPECULARTERM = !1)
    }(0, bC.h)({
      disableUnusedSpecularTerm: VC
    });
    var HC = lC(39332),
      WC = lC(39587);
    const mC = new RegExp(`^#define ${vC.d}\\s*$`, "m");
    class fC extends(RC(vC.i)) {
      constructor(CC, DC) {
        super(CC, DC), this.uQ = !1, DC.ditherOnlyWhileFading && (WC.d.add(CC), this.prewarmDitherTwins(CC))
      }
      prewarmDitherTwins(CC) {
        const DC = new WeakSet;
        CC.onEffectCreatedObservable.add((lC => {
          let {
            effect: oC,
            subMesh: aC
          } = lC;
          if (this.featureState.prewarmingDither || DC.has(oC)) return;
          DC.add(oC);
          const PC = null === aC || void 0 === aC ? void 0 : aC.getMesh();
          PC && !mC.test(oC.defines) && CC.YV().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(PC) || DC.delete(oC)
          }))
        }))
      }
      prewarmDither(CC) {
        if (this.uQ || CC.jT()) return !1;
        const DC = new MC.d(0, 0, 0, 0, 0, CC, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(CC, DC)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== DC.effect
      }
      dispose(CC) {
        this.uQ = !0, super.dispose(CC)
      }
    }
    class GC extends(RC(cC.b)) {}
    const gC = new Map;

    function zC(CC, DC) {
      gC.set(CC, DC)
    }
    zC(KC.e, EC), zC(LC.h, BC), zC(vC.i, fC), zC(bC.i, OC), zC(cC.b, GC), (0, hC.d)({
      create: (CC, DC) => {
        const lC = new oC.StandardMaterial(CC.name, DC);
        return (0, HC.n)(CC, lC), lC.detailMap._pluginDefineNames
      },
      write: (CC, DC, lC) => {
        (0, HC.V)(CC.mirror, DC, lC)
      },
      addFeature: (CC, DC, lC) => {
        const oC = gC.get(DC.feature);
        if (!oC) throw new Error(`${DC.feature.name} has no plugin class (registerPluginClass)`);
        new oC(CC.mirror, DC.state, ...lC)
      },
      texture: (CC, DC, lC) => {
        let {
          url: oC,
          noMipmap: aC,
          invertY: PC,
          samplingMode: KC,
          data: LC,
          sets: vC
        } = lC;
        if (!LC) {
          const lC = new AC.d(oC, DC, aC, PC, KC);
          return Object.assign(lC, vC), void(0, kC.I)(CC, lC)
        }
        const bC = {},
          cC = new Promise(((CC, DC) => {
            bC.onLoad = CC, bC.onError = (CC, lC) => {
              DC(new Error(`${LC.context}: ${(null===lC||void 0===lC?void 0:lC.message)||CC||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: hC,
            bytes: QC,
            label: rC
          } = LC,
          yC = {
            noMipmap: aC,
            invertY: !1,
            samplingMode: KC,
            ...bC,
            mimeType: hC,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          iC = new AC.d(null, DC, yC);
        HC.q.set(iC, cC), Object.assign(iC, vC), iC.updateURL(oC, QC);
        const XC = iC.getInternalTexture();
        XC && (XC.label = rC), CC.uvSet = iC.coordinatesIndex, CC.matrix.set((0, HC.M)(iC)), (0, kC.I)(CC, iC)
      },
      cube: (CC, DC, lC) => {
        let {
          rootUrl: oC,
          files: PC,
          noMipmap: KC,
          luminance: LC
        } = lC;
        const {
          samplingMode: vC
        } = CC.sampler, bC = vC === (0, kC.z)(KC) ? null : () => {
          (0, HC.J)(cC, vC)
        }, cC = new aC.d(oC, DC, null, KC, PC, bC, null, (0, kC.x)(LC));
        cC.coordinatesMode = AC.d.SKYBOX_MODE, (0, kC.I)(CC, cC)
      },
      canvas: (CC, DC, lC) => {
        let {
          width: oC,
          height: aC,
          mipmaps: KC,
          samplingMode: LC,
          hasAlpha: vC = !1,
          wrap: bC = AC.d.CLAMP_ADDRESSMODE
        } = lC;
        const cC = new PC.e(DC, {
          width: oC,
          height: aC
        }, CC, KC, LC);
        cC.hasAlpha = vC, cC.wrapU = bC, cC.wrapV = bC;
        const hC = (0, HC.z)(cC);
        return (0, HC.B)(hC, cC), hC
      }
    })
  },
  43507: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => bC,
      i: () => cC,
      j: () => hC
    });
    var oC = lC(43496),
      aC = lC(42614),
      PC = lC(42854),
      AC = lC(42954),
      KC = lC(43504),
      LC = lC(42951),
      vC = lC(39458);
    class bC extends AC.d {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (CC, DC) => {
          this.releaseUnlessInstanced(DC)
        }, this.onLinked = null
      }
      link(CC) {
        var DC;
        (0, vC.s)(CC), this.model = CC, null === (DC = this.onLinked) || void 0 === DC || DC.call(this, CC)
      }
      relink() {
        this.release();
        const CC = [];
        for (const aC of Object.values(this._vertexBuffers))
          if (!aC.getIsInstanced()) {
            const {
              byteOffset: DC,
              byteStride: lC,
              type: oC,
              normalized: PC
            } = aC;
            CC.push({
              kind: aC.getKind(),
              data: aC.getData(),
              offset: DC,
              stride: lC,
              components: aC.getSize(),
              glType: oC,
              isNormalized: PC
            })
          } const DC = this._indices.length ? this._indices : null,
          {
            minimum: lC,
            maximum: oC
          } = this.extend;
        this.link(new vC.i(CC, DC, this.getTotalVertices(), new Float64Array(lC.OaC()), new Float64Array(oC.OaC())))
      }
      copy(CC) {
        if (!this.model) return super.copy(CC);
        const DC = new bC(CC, this.YV()),
          lC = this.VaC(void 0, !0);
        lC && DC.setIndices(lC);
        let AC = !1;
        for (const PC in this._vertexBuffers) {
          const CC = this._vertexBuffers[PC],
            lC = CC.getData();
          if (!lC) continue;
          const KC = CC.getSize(),
            {
              type: LC,
              byteOffset: vC,
              byteStride: bC,
              normalized: cC
            } = CC;
          AC ||= CC.isUpdatable();
          const hC = CC.getIsInstanced() ? (lC instanceof Array ? 4 * lC.length : lC.byteLength) / bC : this.getTotalVertices(),
            kC = (0, aC.p)(lC, KC, LC, vC, bC, hC, !0),
            QC = {
              updatable: CC.isUpdatable(),
              stride: KC,
              type: LC,
              normalized: cC,
              takeBufferOwnership: !0,
              instanced: CC.getIsInstanced()
            };
          DC.setVerticesBuffer(new oC.d(this.eQ(), kC, PC, QC), hC)
        }
        return DC._updatable = AC, DC._boundingInfo = new PC.d(this.extend.minimum, this.extend.maximum), DC.relink(), DC
      }
      static mergeMeshes(CC, DC, lC, oC, aC, PC) {
        const LC = CC[0].YV(),
          vC = new KC.c(CC[0].name + "_merged", LC),
          cC = new bC(AC.d.RandomId(), LC, void 0, !1, vC);
        try {
          if (!KC.c.MergeMeshes(CC, DC, lC, vC, aC, PC)) return vC.dispose(), null
        } catch (hC) {
          throw vC.dispose(), hC
        }
        return cC.relink(), vC
      }
      removeVerticesData(CC) {
        this.releaseUnlessInstanced(CC), super.removeVerticesData(CC)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(CC) {
        var DC;
        CC && null !== (DC = this.getVertexBuffer(CC)) && void 0 !== DC && DC.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, vC.z)(this.model), this.model = null)
      }
    }

    function cC(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new KC.c(CC, lC);
      const aC = (0, vC.p)(DC),
        {
          positions: PC,
          normals: cC,
          uvs: hC,
          indices: kC,
          named: QC = {}
        } = DC,
        rC = new LC.e;
      rC.positions = PC, rC.normals = null !== cC && void 0 !== cC ? cC : null, rC.uvs = null !== hC && void 0 !== hC ? hC : null, rC.indices = kC;
      const yC = new bC(AC.d.RandomId(), lC, rC, !1, oC);
      for (const {
          kind: AC,
          components: KC
        }
        of aC.vertexAttributes) AC in QC && oC.setVerticesData(AC, QC[AC], !1, KC);
      return yC.link(aC), oC
    }

    function hC(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const aC = new KC.c(CC, lC),
        {
          positions: PC,
          normals: AC,
          uvs: vC,
          indices: bC
        } = DC;
      return Object.assign(new LC.e, {
        positions: PC,
        normals: AC,
        uvs: vC,
        indices: bC
      }).applyToMesh(aC, oC), aC
    }
  },
  40840: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => oC,
      h: () => AC,
      j: () => PC,
      k: () => aC,
      l: () => KC,
      p: () => vC,
      s: () => bC,
      v: () => LC
    });
    const oC = 16,
      aC = 256,
      PC = {
        position: 0,
        time: 3,
        direction: 4,
        lifeTime: 7,
        size: 8,
        seed: 9,
        colour: 12
      },
      AC = 16,
      KC = 256,
      LC = {
        gravity: 0,
        colorCount: 3,
        colorDead: 4,
        velocityCount: 8,
        remapCount: 9,
        ramp: 10,
        colorPositions: 12,
        color1: 12 + oC,
        color2: 12 + 5 * oC,
        Zy: 12 + 9 * oC,
        remap: 12 + 13 * oC
      },
      vC = 12 + 17 * oC,
      bC = [LC.colorCount, LC.velocityCount, LC.remapCount, LC.ramp]
  },
  40832: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => yC,
      f: () => RC
    });
    var oC = lC(39177),
      aC = lC(39136),
      PC = lC(39327),
      AC = lC(40840);
    class KC {
      constructor(CC) {
        this.mc = CC, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
        const DC = Math.max(1, CC);
        this.records = new Float32Array(DC * AC.h), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(DC).fill(-1 / 0)
      }
      restart() {
        this.cursor = 0, this.highWater = 0
      }
      clear() {
        this.deaths.fill(-1 / 0), this.restart(), this.uploadFrom = -1, this.wrapTo = 0
      }
      freeSlot(CC) {
        const DC = this.mc;
        for (let lC = 0; lC < DC; lC++) {
          const lC = this.cursor;
          if (this.cursor = lC + 1 === DC ? 0 : lC + 1, this.deaths[lC] <= CC) return lC
        }
        return -1
      }
      written(CC, DC) {
        this.deaths[CC] = DC, CC >= this.highWater && (this.highWater = CC + 1), this.uploadFrom < 0 ? (this.uploadFrom = CC, this.uploadTo = CC + 1) : CC >= this.uploadFrom && 0 === this.wrapTo ? this.uploadTo = Math.max(this.uploadTo, CC + 1) : this.wrapTo = Math.max(this.wrapTo, CC + 1)
      }
      shiftTimes(CC) {
        const DC = this.records,
          lC = this.highWater * AC.h;
        for (let oC = AC.j.time; oC < lC; oC += AC.h) DC[oC] -= CC;
        this.highWater > 0 && (this.uploadFrom = 0, this.uploadTo = this.highWater, this.wrapTo = 0)
      }
      takeUploads(CC) {
        this.uploadFrom >= 0 && (CC(this.uploadFrom, this.uploadTo), this.wrapTo > 0 && CC(0, this.wrapTo)), this.uploadFrom = -1, this.wrapTo = 0
      }
      liveCount(CC) {
        let DC = 0;
        for (let lC = 0; lC < this.highWater; lC++) this.deaths[lC] > CC && DC++;
        return DC
      }
      drawCount() {
        return this.highWater
      }
      drawStart() {
        return this.cursor < this.highWater ? this.cursor : 0
      }
    }
    var LC = lC(39266),
      vC = lC(40844),
      bC = lC(40851),
      cC = lC(40854);
    class hC {
      constructor() {
        this.particleEmitterType = new bC.b, this.texture = null, this.blendMode = cC.h, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = .01, this.gravity = aC.tQ.Zero(), this.worldOffset = new aC.tQ(0, 0, 0), this.color1 = new LC.e(1, 1, 1, 1), this.color2 = new LC.e(1, 1, 1, 1), this.colorDead = new LC.e(0, 0, 0, 1), this.useRampGradients = !1, this.disposeOnStop = !1, this.colorGradients = null, this.velocityGradients = null, this.colorRemapGradients = null, this.rampGradients = null
      }
      get direction1() {
        var CC;
        return null !== (CC = kC(this).direction1) && void 0 !== CC ? CC : aC.tQ.Zero()
      }
      set direction1(CC) {
        const DC = kC(this);
        DC.direction1 && (DC.direction1 = CC)
      }
      get direction2() {
        var CC;
        return null !== (CC = kC(this).direction2) && void 0 !== CC ? CC : aC.tQ.Zero()
      }
      set direction2(CC) {
        const DC = kC(this);
        DC.direction2 && (DC.direction2 = CC)
      }
      get minEmitBox() {
        var CC;
        return null !== (CC = kC(this).minEmitBox) && void 0 !== CC ? CC : aC.tQ.Zero()
      }
      set minEmitBox(CC) {
        const DC = kC(this);
        DC.minEmitBox && (DC.minEmitBox = CC)
      }
      get maxEmitBox() {
        var CC;
        return null !== (CC = kC(this).maxEmitBox) && void 0 !== CC ? CC : aC.tQ.Zero()
      }
      set maxEmitBox(CC) {
        const DC = kC(this);
        DC.maxEmitBox && (DC.maxEmitBox = CC)
      }
      createBoxEmitter(CC, DC, lC, oC) {
        const aC = new bC.b;
        return this.particleEmitterType = aC, aC.direction1 = CC, aC.direction2 = DC, aC.minEmitBox = lC, aC.maxEmitBox = oC, aC
      }
      addColorGradient(CC, DC, lC) {
        return this.colorGradients ??= [], this.colorGradients.push(new vC.e(CC, DC, lC)), this.colorGradients.sort(QC), this
      }
      removeColorGradient(CC) {
        return rC(this.colorGradients, CC), this
      }
      getColorGradients() {
        return this.colorGradients
      }
      addVelocityGradient(CC, DC, lC) {
        return this.velocityGradients ??= [], this.velocityGradients.push(new vC.j(CC, DC, lC)), this.velocityGradients.sort(QC), this
      }
      getVelocityGradients() {
        return this.velocityGradients
      }
      addColorRemapGradient(CC, DC, lC) {
        return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new vC.j(CC, DC, lC)), this.colorRemapGradients.sort(QC), this
      }
      getColorRemapGradients() {
        return this.colorRemapGradients
      }
      addRampGradient(CC, DC) {
        return this.rampGradients ??= [], this.rampGradients.push(new vC.f(CC, DC)), this.rampGradients.sort(QC), this
      }
      removeRampGradient(CC) {
        return rC(this.rampGradients, CC), this
      }
      getRampGradients() {
        return this.rampGradients
      }
    }

    function kC(CC) {
      return CC.particleEmitterType
    }

    function QC(CC, DC) {
      return CC.gradient < DC.gradient ? -1 : CC.gradient > DC.gradient ? 1 : 0
    }

    function rC(CC, DC) {
      const lC = CC ? CC.findIndex((CC => CC.gradient === DC)) : -1;
      lC >= 0 && CC.splice(lC, 1)
    }
    class yC extends hC {
      constructor(CC, DC, lC) {
        super(), this.name = CC, this.host = lC, this.onDispose = iC, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = aC.tQ.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 / 0, this.newPartsExcess = 0, this.started = !1, this.stopped = !1, this.alive = !1, this.uQ = !1, this.emitterMatrix = new aC.Matrix, this.inverseEmitterMatrix = new aC.Matrix, this.spawned = {
          position: new aC.tQ,
          direction: new aC.tQ
        }, this.ring = new KC(DC)
      }
      get emitter() {
        return this.emitterValue
      }
      set emitter(CC) {
        var DC;
        null === (DC = this.emitterDisposed) || void 0 === DC || DC.remove(), this.emitterDisposed = null, this.emitterValue = CC, CC && EC(CC) && (this.emitterDisposed = CC.DH.add((() => {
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
        return !this.uQ && null !== this.emitterValue && this.host.canDraw(this)
      }
      dispose() {
        var CC;
        let DC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this.uQ || (this.uQ = !0, null === (CC = this.emitterDisposed) || void 0 === CC || CC.remove(), this.emitterDisposed = null, DC && ((0, PC.B)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
      }
      reset() {
        this.liveUntil = -1 / 0, this.alive = !1, this.ring.clear()
      }
      getActiveCount() {
        return this.ring.liveCount(this.time)
      }
      animateIfActive(CC) {
        const DC = this.emitter;
        return !!DC && !(EC(DC) && !DC.isEnabled()) && this.animate(CC)
      }
      animate(CC) {
        if (!this.started) return !1;
        if (!this.isReady()) return this.endIfSpent(), !1;
        const DC = this.updateSpeed * CC;
        let lC;
        return this.manualEmitCount > -1 ? (lC = this.manualEmitCount, this.newPartsExcess = 0, this.manualEmitCount = 0) : (lC = this.emitRate * DC | 0, this.newPartsExcess += this.emitRate * DC - lC), this.newPartsExcess > 1 && (lC += this.newPartsExcess | 0, this.newPartsExcess -= this.newPartsExcess | 0), this.stopped && (lC = 0), this.alive = this.liveUntil > this.time, this.time += DC, this.time - this.epoch > 4096 && (this.ring.shiftTimes(this.time - this.epoch), this.epoch = this.time), lC > 0 && this.spawn(lC), !(this.stopped && !this.alive && this.end()) && (0 === this.manualEmitCount && this.disposeOnStop && (this.stopped = !0), !0)
      }
      endIfSpent() {
        this.started && this.stopped && !this.uQ && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
      }
      end() {
        var CC;
        return this.started = !1, null === (CC = this.onAnimationEnd) || void 0 === CC || CC.call(this), !!this.uQ || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
      }
      hasLiveParticles() {
        return this.liveUntil > this.time
      }
      drawOffset(CC, DC) {
        CC[DC] = this.anchor[0] + this.shift[0] + this.worldOffset.x, CC[DC + 1] = this.anchor[1] + this.shift[1] + this.worldOffset.y, CC[DC + 2] = this.anchor[2] + this.shift[2] + this.worldOffset.z
      }
      drawTime() {
        return this.time - this.epoch
      }
      sDC(CC, DC) {
        this.emitterValue && EC(this.emitterValue) ? (this.shift[0] -= CC[0], this.shift[1] -= CC[1], this.shift[2] -= CC[2]) : this.worldOffset.set(-DC[0], -DC[1], -DC[2])
      }
      spawn(CC) {
        var DC, lC;
        const PC = this.emitterValue,
          KC = EC(PC) ? PC.getWorldMatrix() : aC.Matrix.TranslationToRef(PC.x, PC.y, PC.z, this.emitterMatrix);
        KC.invertToRef(this.inverseEmitterMatrix);
        const {
          position: LC,
          direction: vC
        } = this.spawned, bC = this.spawned, cC = this.ring, hC = this.liveUntil <= this.time;
        hC && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, cC.restart());
        const {
          records: kC,
          recordBits: QC
        } = cC, rC = AC.j, yC = null === (DC = this.getColorGradients()) || void 0 === DC ? void 0 : DC[0], iC = yC ? yC.color1 : this.color1, XC = yC ? null !== (lC = yC.color2) && void 0 !== lC ? lC : yC.color1 : this.color2;
        for (let aC = 0; aC < CC; aC++) {
          const CC = cC.freeSlot(this.time);
          if (CC < 0) break;
          const DC = (0, oC.RandomRange)(this.minLifeTime, this.maxLifeTime),
            lC = (0, oC.RandomRange)(this.minEmitPower, this.maxEmitPower);
          this.particleEmitterType.startPositionFunction(KC, LC, bC, !1), this.particleEmitterType.startDirectionFunction(KC, vC, bC, !1, this.inverseEmitterMatrix), 0 === lC ? vC.set(0, 0, 0) : vC.scaleInPlace(lC);
          const PC = (0, oC.RandomRange)(this.minSize, this.maxSize);
          hC && 0 === aC && (this.anchor[0] = LC.x, this.anchor[1] = LC.y, this.anchor[2] = LC.z);
          const yC = CC * AC.h;
          kC[yC + rC.position] = LC.x - this.anchor[0] - this.shift[0], kC[yC + rC.position + 1] = LC.y - this.anchor[1] - this.shift[1], kC[yC + rC.position + 2] = LC.z - this.anchor[2] - this.shift[2], kC[yC + rC.time] = this.time - this.epoch, kC[yC + rC.direction] = vC.x, kC[yC + rC.direction + 1] = vC.y, kC[yC + rC.direction + 2] = vC.z, kC[yC + rC.lifeTime] = DC, kC[yC + rC.size] = PC, QC[yC + rC.seed] = 4294967296 * Math.random() >>> 0;
          const RC = Math.random();
          kC[yC + rC.colour] = iC.r + (XC.r - iC.r) * RC, kC[yC + rC.colour + 1] = iC.g + (XC.g - iC.g) * RC, kC[yC + rC.colour + 2] = iC.b + (XC.b - iC.b) * RC, kC[yC + rC.colour + 3] = iC.a + (XC.a - iC.a) * RC;
          const EC = this.time + DC;
          EC > this.liveUntil && (this.liveUntil = EC), cC.written(CC, EC)
        }
      }
    }

    function iC() {}
    const XC = 5;

    function RC(CC, DC) {
      const lC = [];
      let oC = 0;
      for (const aC of CC) aC.isReady() || (oC++, lC.length < XC && lC.push(`${DC} particle system ${aC.name}`));
      return oC > lC.length && lC.push(`${oC-lC.length} more ${DC} particle systems`), lC
    }

    function EC(CC) {
      return void 0 !== CC.position
    }
  },
  54445: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => yC,
      d: () => KC,
      h: () => AC,
      k: () => vC
    });
    var oC = lC(39266),
      aC = lC(40844),
      PC = lC(40840);

    function AC(CC, DC, lC, oC) {
      const aC = PC.v;
      DC.fill(0), CC.gravity.toArray(DC, aC.gravity), CC.colorDead.toArray(DC, aC.colorDead), lC[aC.ramp] = CC.useRampGradients ? 1 : 0;
      const AC = CC.getColorGradients(),
        KC = hC(CC, AC, "colour", oC);
      lC[aC.colorCount] = KC;
      for (let PC = 0; PC < KC; PC++) {
        var LC;
        const CC = AC[kC(AC, PC)];
        DC[aC.colorPositions + PC] = CC.gradient, CC.color1.toArray(DC, aC.color1 + 4 * PC), (null !== (LC = CC.color2) && void 0 !== LC ? LC : CC.color1).toArray(DC, aC.color2 + 4 * PC)
      }
      const vC = CC.getVelocityGradients(),
        bC = hC(CC, vC, "Zy", oC);
      lC[aC.velocityCount] = bC;
      for (let PC = 0; PC < bC; PC++) XC(DC, aC.Zy + 4 * PC, vC[kC(vC, PC)]);
      const cC = CC.useRampGradients ? CC.getColorRemapGradients() : null,
        QC = hC(CC, cC, "colour remap", oC);
      lC[aC.remapCount] = QC;
      for (let PC = 0; PC < QC; PC++) XC(DC, aC.remap + 4 * PC, cC[kC(cC, PC)])
    }

    function KC() {
      return {
        key: [],
        texels: new Uint8Array(4 * PC.k)
      }
    }
    const LC = [];

    function vC(CC, DC) {
      return bC(CC, LC), !iC(LC, DC.key) && (DC.key.length = 0, DC.key.push(...LC), DC.key.length > 0 && function(CC, DC) {
        for (let lC = 0; lC < PC.k; lC++) aC.n.GetCurrentGradient(lC / PC.k, CC, ((CC, DC, lC) => {
          oC.Color3.LerpToRef(CC.color, DC.color, lC, cC)
        })), DC[4 * lC] = 255 * cC.r, DC[4 * lC + 1] = 255 * cC.g, DC[4 * lC + 2] = 255 * cC.b, DC[4 * lC + 3] = 255
      }(CC.getRampGradients(), DC.texels), !0)
    }

    function bC(CC, DC) {
      DC.length = 0;
      const lC = CC.useRampGradients ? CC.getRampGradients() : null;
      if (null !== lC && void 0 !== lC && lC.length) {
        DC.push(lC.length);
        for (const CC of lC) DC.push(CC.gradient, CC.color.r, CC.color.g, CC.color.b)
      }
    }
    const cC = new oC.Color3;

    function hC(CC, DC, lC, oC) {
      return DC ? DC.length > PC.e ? (oC(`particleStops:${lC}`, `GPU particles use the first 2 and last ${PC.e-2} of more than ${PC.e} ${lC} gradient stops (${CC.name})`), PC.e) : DC.length : 0
    }

    function kC(CC, DC) {
      return DC < 2 || CC.length <= PC.e ? DC : CC.length - PC.e + DC
    }
    const QC = new Float32Array(PC.p),
      rC = new Uint32Array(QC.buffer);

    function yC(CC, DC, lC) {
      return AC(CC, QC, rC, lC), DC && iC(rC, DC) ? null : rC.slice()
    }

    function iC(CC, DC) {
      if (CC.length !== DC.length) return !1;
      for (let lC = 0; lC < CC.length; lC++)
        if (CC[lC] !== DC[lC]) return !1;
      return !0
    }

    function XC(CC, DC, lC) {
      var oC;
      CC[DC] = lC.gradient, CC[DC + 1] = lC.factor1, CC[DC + 2] = null !== (oC = lC.factor2) && void 0 !== oC ? oC : lC.factor1
    }
  },
  43488: (CC, DC, lC) => {
    function oC(CC, DC, lC) {
      const oC = DC * DC * 4,
        aC = CC[0].layers,
        PC = aC * (CC.length - 1) + CC[CC.length - 1].layers,
        AC = new Uint8Array(PC * oC);
      CC.forEach(((DC, lC) => {
        const PC = lC + 1 < CC.length ? Math.min(DC.layers, aC) : DC.layers;
        AC.set(new Uint8Array(DC.pixels.buffer, DC.pixels.byteOffset, PC * oC), lC * aC * oC)
      }));
      const KC = Math.max(1, Math.min(PC, lC || PC));
      if (KC === PC) return [{
        pixels: AC,
        layers: PC
      }];
      const LC = [];
      for (let vC = 0; vC < PC; vC += KC) {
        const CC = Math.min(PC, vC + KC);
        LC.push({
          pixels: AC.slice(vC * oC, CC * oC),
          layers: CC - vC
        })
      }
      return LC
    }
    lC.d(DC, {
      c: () => oC,
      d: () => PC
    });
    const aC = new WeakMap;

    function PC(CC, DC, lC) {
      var oC, PC;
      const AC = null !== (oC = aC.get(CC)) && void 0 !== oC ? oC : new Map;
      aC.set(CC, AC);
      const KC = null !== (PC = AC.get(DC[0])) && void 0 !== PC ? PC : [];
      AC.set(DC[0], KC);
      const LC = KC.find((CC => CC.urls.length === DC.length && CC.urls.every(((CC, lC) => CC === DC[lC]))));
      if (LC) return LC.built;
      const vC = {
        urls: [...DC],
        built: lC()
      };
      return KC.push(vC), vC.built.catch((() => {
        KC.splice(KC.indexOf(vC), 1)
      })), vC.built
    }
  },
  40854: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => PC,
      h: () => aC,
      l: () => LC,
      n: () => cC
    });
    var oC = lC(39260);
    const aC = 0,
      PC = 3,
      AC = 4,
      KC = new Map([
        [aC, oC.c.ALPHA_ONEONE],
        [1, oC.c.ALPHA_COMBINE],
        [2, oC.c.ALPHA_ADD],
        [PC, oC.c.ALPHA_MULTIPLY],
        [-1, oC.c.ALPHA_SUBTRACT]
      ]);

    function LC(CC) {
      var DC;
      return null !== (DC = KC.get(CC)) && void 0 !== DC ? DC : CC
    }
    const vC = [PC, 2],
      bC = new Map;

    function cC(CC) {
      if (CC === AC) return vC;
      let DC = bC.get(CC);
      return DC || (DC = [CC], bC.set(CC, DC)), DC
    }
  },
  54436: (CC, DC, lC) => {
    function oC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const DC = new Set;
      return (lC, oC) => {
        DC.has(lC) || (DC.add(lC), console.warn(CC + oC))
      }
    }
    lC.d(DC, {
      d: () => oC
    })
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);