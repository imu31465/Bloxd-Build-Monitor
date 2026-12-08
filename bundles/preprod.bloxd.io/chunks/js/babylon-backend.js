export const id = 0;
export const ids = [0];
export const modules = {
  45644: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      CapeMaterialPlugin: () => ZP,
      HueTintMaterialPlugin: () => nP,
      LifeformMaterialPlugin: () => DP,
      OverlayMaterialPlugin: () => TP
    });
    var AP = RP(45647),
      fP = RP(41950);
    class sP extends((0, AP.d)(fP.c)) {}(0, AP.e)(fP.c, sP);
    var SP = RP(41207);
    class GP extends((0, AP.d)(SP.f)) {}(0, AP.e)(SP.f, GP);
    var lP = RP(41785);
    class wP extends((0, AP.d)(lP.e)) {}(0, AP.e)(lP.e, wP);
    var IP = RP(41237),
      gP = RP(44819),
      jP = RP(41229);
    class vP extends((0, AP.d)(jP.e)) {
      constructor(PP, JP, RP) {
        super(PP, JP, RP), (0, IP.k)(PP)
      }
      dispose(PP) {
        (0, IP.l)(this._material), super.dispose(PP)
      }
    }(0, AP.e)(jP.e, vP), (0, jP.f)({
      disableUnusedSpecularTerm: AP.b,
      isLightingDisabled: PP => PP instanceof gP.StandardMaterial && PP.disableLighting
    });
    var yP = RP(42717);
    class zP extends((0, AP.d)(yP.i)) {}(0, AP.e)(yP.i, zP);
    var pP = RP(42845),
      xP = RP(41095),
      LP = RP(42070),
      HP = RP(41224);
    class ZP extends((0, AP.d)(pP.b)) {}(0, AP.e)(pP.b, ZP);
    class nP extends((0, AP.d)(xP.d)) {}(0, AP.e)(xP.d, nP);
    class DP extends((0, AP.d)(LP.n)) {}(0, AP.e)(LP.n, DP);
    class TP extends((0, AP.d)(HP.e)) {}(0, AP.e)(HP.e, TP)
  },
  57595: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      addBabylonLights: () => iJ,
      createSceneParticleSystem: () => rJ,
      default: () => oJ
    });
    var AP = RP(57602),
      fP = (RP(44529), RP(45641), RP(45029), RP(57617)),
      sP = RP(41084),
      SP = RP(40965),
      GP = RP(57628),
      lP = RP(57635),
      wP = RP(41139),
      IP = (RP(45647), RP(57651)),
      gP = RP(57642),
      jP = RP(42759),
      vP = RP(57654),
      yP = RP(44399),
      zP = RP(42735);
    const pP = "gpuParticles",
      xP = "gpuParticlesSummed",
      LP = zP.v,
      HP = PP => PP / 4,
      ZP = (PP, JP, RP, AP) => Array.from({
        length: JP
      }, ((fP, sP) => `(${((PP,JP,RP)=>0===JP?`${PP} < 1`:JP===RP-1?`${PP} >= ${JP}`:`${PP} == ${JP}`)(PP,sP,JP)} ? ${RP(sP)} : ${AP})`)).join("\n\t\t+ "),
      nP = (PP, JP, RP) => `vec4 ${PP}(int i) {\n\treturn ${ZP("i",RP,(PP=>`gpuParticleSystem[${JP+PP}]`),"vec4(0.0)")};\n}\n`,
      DP = `\n${nP("colorPositionsAt",HP(LP.colorPositions),zP.e/4)}\n${nP("color1At",HP(LP.color1),zP.e)}\n${nP("color2At",HP(LP.color2),zP.e)}\n${nP("velocityAt",HP(LP.Yp),zP.e)}\n${nP("remapStopAt",HP(LP.remap),zP.e)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${ZP("j",4,(PP=>`v[${PP}]`),"0.0")};\n}\n`,
      TP = (PP, JP, RP, AP) => PP ? `${RP}(${AP})` : `gpuParticleSystem[${JP} + ${AP}]`,
      hP = PP => `gpuParticleSystem[${PP>>2}].${"xyzw"[3&PP]}`,
      aP = PP => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${zP.e}\n#define COLOR_POSITIONS ${HP(LP.colorPositions)}\n#define COLOR1 ${HP(LP.color1)}\n#define COLOR2 ${HP(LP.color2)}\n#define VELOCITY ${HP(LP.Yp)}\n#define REMAP ${HP(LP.remap)}\n#define RECORDS_PER_ROW ${zP.p}\n\nuniform mat4 gpuParticleView;\nuniform mat4 gpuParticleProjection;\nuniform vec4 gpuParticleSystem[${zP.s/4}];\n// The records' frame offset and the system's clock; the slot drawn first (the oldest) and the slots in use.\nuniform vec4 gpuParticleFrame;\nuniform vec2 gpuParticleRange;\nuniform usampler2D gpuParticleRecords;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvec3 gravity() { return vec3(${hP(LP.gravity)}, ${hP(LP.gravity+1)}, ${hP(LP.gravity+2)}); }\nint colorCount() { return int(${hP(LP.colorCount)}); }\nvec4 colorDead() { return gpuParticleSystem[${HP(LP.colorDead)}]; }\nint velocityCount() { return int(${hP(LP.velocityCount)}); }\nint remapCount() { return int(${hP(LP.remapCount)}); }\n${PP?DP:""}\nuint hash(uint v) {\n\tuint state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tuint top = state >> 28u;\n\tuint bits0 = state >> 4u;\n\tuint bits1 = (top & 1u) != 0u ? bits0 >> 1u : bits0;\n\tuint bits2 = (top & 2u) != 0u ? bits1 >> 2u : bits1;\n\tuint bits3 = (top & 4u) != 0u ? bits2 >> 4u : bits2;\n\tuint word = (((top & 8u) != 0u ? bits3 >> 8u : bits3) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfloat random(uint seed, int stop) {\n\treturn float(hash(seed ^ (uint(stop) * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfloat colourPosition(int i) {\n\treturn ${PP?"componentAt(colorPositionsAt(i / 4), i % 4)":"gpuParticleSystem[COLOR_POSITIONS + i / 4][i % 4]"};\n}\n\nvec4 stopColour(int i, uint seed) {\n\treturn mix(${TP(PP,"COLOR1","color1At","i")}, ${TP(PP,"COLOR2","color2At","i")}, random(seed, i));\n}\n\nfloat velocityFactor(int i, uint seed) {\n\tvec4 stop = ${TP(PP,"VELOCITY","velocityAt","i")};\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\nvec4 colourAt(vec4 colour0, float age, float ratio, uint seed) {\n\tint n = colorCount();\n\tvec4 colour;\n\tif (n == 0) {\n\t\tcolour = mix(colour0, colorDead(), ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0, seed);\n\t} else if (ratio < colourPosition(0)) {\n\t\tcolour = stopColour(min(1, n - 1), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1, seed);\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tfloat a = colourPosition(i);\n\t\t\tfloat b = colourPosition(i + 1);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tfloat scale = b > a ? (ratio - a) / (b - a) : 0.0;\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\nvec3 travel(float alpha, float beta, vec3 d, vec3 g, float s0, float s1) {\n\tfloat ds = s1 - s0;\n\tfloat ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tfloat ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\nvec3 displacement(vec3 d, float age, float life, uint seed) {\n\tvec3 g = gravity();\n\tint n = velocityCount();\n\tif (n == 0) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvec3 total = vec3(0.0);\n\tfloat beforeFirst = min(age, gpuParticleSystem[VELOCITY].x * life);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1, n - 1), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (int i = 0; i + 1 < n; i++) {\n\t\tfloat a = ${TP(PP,"VELOCITY","velocityAt","i")}.x * life;\n\t\tfloat b = ${TP(PP,"VELOCITY","velocityAt","i + 1")}.x * life;\n\t\tfloat lo = max(a, 0.0);\n\t\tfloat hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tfloat fa = velocityFactor(i, seed);\n\t\t\tfloat beta = (velocityFactor(i + 1, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tfloat afterLast = max(${TP(PP,"VELOCITY","velocityAt","n - 1")}.x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\nvec4 remapAt(float age, float ratio) {\n\tint n = remapCount();\n\tif (n == 0 || age == 0.0) {\n\t\treturn vec4(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvec2 stop = ${TP(PP,"REMAP","remapStopAt","n - 1")}.yz;\n\tif (ratio < gpuParticleSystem[REMAP].x) {\n\t\tstop = gpuParticleSystem[REMAP].yz;\n\t} else {\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tvec4 a = ${TP(PP,"REMAP","remapStopAt","i")};\n\t\t\tvec4 b = ${TP(PP,"REMAP","remapStopAt","i + 1")};\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, b.x > a.x ? (ratio - a.x) / (b.x - a.x) : 0.0);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\nvoid main(void) {\n\t// No division by a variable: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 is suspected of dividing by a uniform wrongly\n\tint count = int(gpuParticleRange.y);\n\tint unwrapped = int(gpuParticleRange.x) + gl_InstanceID;\n\t// One wrap, as start < count and the draw's instances are count (gpuParticleRing.ts)\n\tint slot = unwrapped >= count ? unwrapped - count : unwrapped;\n\tivec2 at = ivec2((slot % RECORDS_PER_ROW) * 4, slot / RECORDS_PER_ROW);\n\tvec4 spawn = uintBitsToFloat(texelFetch(gpuParticleRecords, at, 0));\n\tvec4 velocity = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(1, 0), 0));\n\tuvec4 sizeSeed = texelFetch(gpuParticleRecords, at + ivec2(2, 0), 0);\n\tvec4 colour0 = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(3, 0), 0));\n\tfloat age = gpuParticleFrame.w - spawn.w;\n\tfloat life = velocity.w;\n\t// The strip's corners: (0, 0), (1, 0), (0, 1), (1, 1).\n\tvec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));\n\tvUV = corner;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tgl_Position = vec4(0.0, 0.0, 2.0, 1.0);\n\t\tvColor = vec4(0.0);\n\t\tvRemap = vec4(0.0, 1.0, 0.0, 1.0);\n\t\treturn;\n\t}\n\tfloat ratio = age / life;\n\tuint seed = sizeSeed.y;\n\tvec3 centre = gpuParticleFrame.xyz + spawn.xyz + displacement(velocity.xyz, age, life, seed);\n\t// particles.vertex's billboard: the corner offset in view space.\n\tvec3 viewPos = (gpuParticleView * vec4(centre, 1.0)).xyz + vec3((corner - 0.5) * uintBitsToFloat(sizeSeed.x), 0.0);\n\tgl_Position = gpuParticleProjection * vec4(viewPos, 1.0);\n\tvColor = colourAt(colour0, age, ratio, seed);\n\tvRemap = remapAt(age, ratio);\n}\n`,
      YP = "\nprecision highp float;\n\nuniform sampler2D gpuParticleTexture;\nuniform sampler2D gpuParticleRampTexture;\nuniform float gpuParticleRamp;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvoid main(void) {\n\tvec4 textureColour = texture2D(gpuParticleTexture, vUV);\n\tvec4 colour = textureColour * vColor;\n\tif (gpuParticleRamp != 0.0) {\n\t\tfloat alpha = colour.a;\n\t\tfloat index = clamp((alpha - vRemap.x) / vRemap.y, 0.0, 1.0);\n\t\tvec4 rampColour = texture2D(gpuParticleRampTexture, vec2(1.0 - index, 0.0));\n\t\tcolour = vec4(colour.rgb * rampColour.rgb, clamp((alpha * rampColour.a - vRemap.z) / vRemap.w, 0.0, 1.0));\n\t}\n#ifdef MULTIPLY_PASS\n\t// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\n\tfloat sourceAlpha = vColor.a * textureColour.a;\n\tcolour.rgb = colour.rgb * sourceAlpha + vec3(1.0 - sourceAlpha);\n#endif\n\tgl_FragColor = colour;\n}\n";
    yP.c.ShadersStore[`${pP}VertexShader`] = aP(!1), yP.c.ShadersStore[`${pP}PixelShader`] = YP, yP.c.ShadersStore[`${xP}VertexShader`] = aP(!0), yP.c.ShadersStore[`${xP}PixelShader`] = YP;
    const iP = ["gpuParticleView", "gpuParticleProjection", "gpuParticleSystem", "gpuParticleFrame", "gpuParticleRange", "gpuParticleRamp"],
      WP = ["gpuParticleTexture", "gpuParticleRampTexture", "gpuParticleRecords"];
    var mP = RP(42727),
      OP = RP(57659);
    class rP extends mP.e {
      constructor(PP, JP, RP, AP) {
        super(PP, JP, RP), this.renderer = RP, this.Rp = AP, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(zP.s), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.rampTexels = (0, OP.f)(), this.engine = void 0, this.animatedFrame = -1, this.uploadSlots = (PP, JP) => {
          const {
            engine: RP
          } = this, AP = RP._gl;
          RP._bindTextureDirectly(AP.TEXTURE_2D, this.records, !0), RP._unpackFlipY(!1);
          const fP = this.ring.recordBits;
          for (let sP = PP; sP < JP;) {
            const PP = Math.floor(sP / zP.p),
              RP = Math.min(JP, (PP + 1) * zP.p);
            AP.texSubImage2D(AP.TEXTURE_2D, 0, sP % zP.p * 4, PP, 4 * (RP - sP), 1, AP.RGBA_INTEGER, AP.UNSIGNED_INT, fP, sP * zP.i), sP = RP
          }
          RP._bindTextureDirectly(AP.TEXTURE_2D, null)
        }, this.id = PP;
        const fP = AP.Ky();
        this.engine = fP;
        const sP = Math.max(1, JP),
          SP = Math.min(sP, zP.p);
        this.records = fP.createRawTexture(null, 4 * SP, Math.ceil(sP / SP), IP.c.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, IP.c.TEXTURE_NEAREST_SAMPLINGMODE, null, IP.c.TEXTURETYPE_UNSIGNED_INTEGER)
      }
      animate() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.Rp.getAnimationRatio() || 1;
        const JP = this.Rp.getFrameId();
        if (JP === this.animatedFrame) return !1;
        const RP = super.animate(PP);
        return RP && (this.animatedFrame = JP, this.ring.takeUploads(this.uploadSlots)), RP
      }
      render() {
        return this.renderer.render(this)
      }
      rebuild() {}
      clone() {
        return null
      }
      prepareDraw(PP) {
        (0, OP.i)(this, this.uniforms, this.uniformBits, PP);
        for (const RP of zP.t) this.uniforms[RP] = this.uniformBits[RP];
        var JP;
        (0, OP.j)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (JP = this.ramp) || void 0 === JP || JP.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = gP.b.CreateRGBATexture(this.rampTexels.texels, zP.n, 1, this.Rp, !1, !1, IP.c.TEXTURE_NEAREST_SAMPLINGMODE))
      }
      releaseGl() {
        var PP;
        this.records.dispose(), null === (PP = this.ramp) || void 0 === PP || PP.dispose(), this.ramp = null
      }
    }
    const XP = "the context was lost before the programs linked";
    class oP {
      constructor(PP, JP) {
        this.Rp = PP, this.reportFailure = JP, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = pP, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32Array(4), this.warnOnce = (0, vP.c)(), this.engine = PP.Ky(), this.whiteRamp = gP.b.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, PP, !1, !1, IP.c.TEXTURE_NEAREST_SAMPLINGMODE);
        const RP = this.linkPair(pP),
          AP = null !== RP && RP !== XP ? this.linkPair(xP) : RP;
        null === AP && null !== RP ? (console.warn(`GPU particles link their fallback here: ${RP}`), this.reportFailure(RP, !0)) : null !== AP && this.fail(AP === XP ? XP : null !== RP && void 0 !== RP ? RP : AP)
      }
      QV(PP, JP) {
        const RP = zP.p * this.engine.getCaps().maxTextureSize;
        JP > RP && this.warnOnce(`capacity:${PP}`, `particle system ${PP} holds ${RP} particles, not ${JP}: its records texture's limit`);
        const AP = new rP(PP, Math.min(JP, RP), this, this.Rp);
        return this.Rp.addParticleSystem(AP), AP
      }
      canDraw(PP) {
        var JP, RP;
        if (this.failed || null === (JP = PP.texture) || void 0 === JP || null === (RP = JP.mirror) || void 0 === RP || !RP.isReady()) return !1;
        for (const AP of (0, jP.o)(PP.blendMode))
          if (!this.effectFor(AP).isReady()) return !1;
        return !0
      }
      disposeStopped(PP) {
        this.Rp._toBeDisposed.push(PP)
      }
      remove(PP) {
        this.Rp.removeParticleSystem(PP), PP.releaseGl()
      }
      render(PP) {
        var JP;
        if (!PP.isReady() || !PP.hasLiveParticles()) return 0;
        const {
          engine: RP,
          Rp: AP,
          frame: fP
        } = this;
        PP.prepareDraw(this.warnOnce), PP.drawOffset(fP, 0), fP[3] = PP.drawTime();
        const sP = PP.ring.drawStart(),
          SP = PP.ring.drawCount(),
          GP = null !== (JP = PP.ramp) && void 0 !== JP ? JP : this.whiteRamp;
        RP.setState(!1);
        for (const lP of (0, jP.o)(PP.blendMode)) {
          const JP = this.effectFor(lP);
          RP.enableEffect(JP), JP.setTexture("gpuParticleTexture", PP.texture.mirror), JP.setTexture("gpuParticleRampTexture", GP), JP._bindTexture("gpuParticleRecords", PP.records), JP.setMatrix("gpuParticleView", AP.getViewMatrix()), JP.setMatrix("gpuParticleProjection", AP.getProjectionMatrix()), JP.setFloatArray4("gpuParticleSystem", PP.uniforms), JP.setFloat4("gpuParticleFrame", fP[0], fP[1], fP[2], fP[3]), JP.setFloat2("gpuParticleRange", sP, SP), JP.setFloat("gpuParticleRamp", PP.uniforms[zP.v.ramp]), RP.bindBuffers(this.vertexBuffers, null, JP), RP.setAlphaMode((0, jP.k)(lP)), RP.drawArraysType(IP.c.MATERIAL_TriangleStripDrawMode, 0, 4, SP), JP._bindTexture("gpuParticleRecords", null)
        }
        return RP.setAlphaMode(IP.c.ALPHA_DISABLE), SP
      }
      linkPair(PP) {
        this.shader = PP, this.pairFailure = null, this.linkingPair = !0;
        try {
          return this.effect = this.createEffect(PP, ""), this.multiplyEffect = this.createEffect(PP, "#define MULTIPLY_PASS"), this.awaitLink(this.effect), this.awaitLink(this.multiplyEffect), this.pairFailure
        } finally {
          this.linkingPair = !1
        }
      }
      awaitLink(PP) {
        const JP = PP.getPipelineContext(),
          RP = this.gl();
        RP && null === this.pairFailure && (!JP || JP.isParallelCompiled && !JP.program ? this.warnOnce("asyncProgram", "GPU particles: Babylon made a particle program asynchronously, so a failed link shows only after the first systems are made") : JP.isParallelCompiled && JP.program && (RP.getProgramParameter(JP.program, RP.LINK_STATUS) || this.programFailed(function(PP, JP, RP) {
          if (PP.isContextLost()) return XP;
          for (const [AP, fP] of [
              ["VERTEX SHADER", JP.vertexShader],
              ["FRAGMENT SHADER", JP.fragmentShader]
            ]) {
            const JP = fP && !PP.getShaderParameter(fP, PP.COMPILE_STATUS) ? PP.getShaderInfoLog(fP) : null;
            if (JP) return `${AP} ${JP}`
          }
          return PP.getProgramInfoLog(RP) || "a program did not link"
        }(RP, JP, JP.program))))
      }
      gl() {
        return this.engine._gl
      }
      effectFor(PP) {
        return PP === jP.e ? this.multiplyEffect : this.effect
      }
      createEffect(PP, JP) {
        return this.engine.createEffect(PP, [], iP, WP, JP, void 0, void 0, ((JP, RP) => {
          var AP;
          PP === this.shader && this.programFailed(null !== (AP = this.gl()) && void 0 !== AP && AP.isContextLost() ? XP : function(PP) {
            const JP = PP.split("\n    at ")[0];
            return /^\S*@\S*:\d+:\d+/.test(JP) ? "a program failed, its log not in this browser's stack" : JP.replace(/^Error: /, "")
          }(RP))
        }))
      }
      programFailed(PP) {
        this.linkingPair ? this.pairFailure ??= PP : this.fail(PP)
      }
      fail(PP) {
        if (!this.failed) {
          this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${PP}`), this.reportFailure(PP, !1);
          for (const PP of this.Rp.jW.slice()) PP instanceof rP && PP.disposeOnStop && PP.dispose()
        }
      }
    }
    var NP = RP(44379);
    class cP extends NP.c {
      createEffect() {
        const PP = super.createEffect(...arguments);
        return kP(PP), FP.has(PP) || (FP.add(PP), PP.onCompileObservable.add((() => {
          kP(PP)
        }))), PP
      }
    }
    const FP = new WeakSet;

    function kP(PP) {
      PP._vertexSourceCodeBeforeMigration = "", PP._fragmentSourceCodeBeforeMigration = ""
    }
    var qP = RP(44754),
      eP = RP(45623),
      dP = RP(44498),
      KP = RP(44706),
      BP = RP(44697),
      QP = RP(44638),
      CP = RP(45689),
      MP = RP(41418),
      UP = RP(57662),
      tP = RP(57666),
      bP = RP(57673),
      VP = RP(44662),
      EP = RP(5093),
      uP = RP(41297),
      PJ = RP(44861),
      JJ = RP(41378),
      RJ = RP(41322);

    function AJ(PP) {
      if (PP.visibility < 1 || !PP.isVisible || !PP.isEnabled() || PP.metadata[RJ.f] || !PP.isReady()) return !0;
      const JP = PP.wW;
      if (!JP || 0 === JP.length) return !0;
      for (let RP = 0; RP < JP.length; RP++) {
        const AP = JP[RP],
          fP = AP.ty();
        if (!fP || !fP.isReadyForSubMesh(PP, AP, !1)) return !0
      }
      return !1
    }
    class fJ {
      constructor(PP, JP) {
        this.mj = PP, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, JP.onBeforeActiveMeshesEvaluationObservable.add((() => {
          this.armed = !0
        }))
      }
      Yg(PP) {
        var JP;
        const RP = this.armed;
        if (this.armed = !1, this.vis = null, !RP) return !1;
        this.culled = 0;
        const {
          mj: AP
        } = this, fP = null === (JP = AP.FY) || void 0 === JP ? void 0 : JP.visibility;
        if (!fP || !PP || AP.og.jz) return !1;
        if (!(AP.dg.fIP[0] >= JJ.f)) return !1;
        const sP = PP.getProjectionMatrix().m;
        if (0 !== sP[15]) return !1;
        const SP = AP.tj,
          GP = PP.globalPosition,
          lP = this.eye;
        return lP[0] = GP.x + SP[0], lP[1] = GP.y + SP[1], lP[2] = GP.z + SP[2], !!fP.eyeClear(lP[0], lP[1], lP[2], PP.minZ, sP, AP.dg) && (this.vis = fP, this.passable.clear(), this.count = 0, !0)
      }
      see(PP, JP) {
        const RP = this.count++;
        if (RP === this.cellSlots.length) {
          const PP = new Int32Array(2 * RP);
          PP.set(this.cellSlots), this.cellSlots = PP
        }
        this.cellSlots[RP] = JP, this.meshes[RP] = PP
      }
      seeThrough(PP) {
        this.passable.add(PP)
      }
      finish(PP, JP) {
        const {
          vis: RP,
          eye: AP,
          meshes: fP,
          count: sP,
          cellSlots: SP
        } = this, {
          dg: GP
        } = this.mj, [lP, wP] = GP.fIP, IP = null !== RP && RP.update(AP[0], AP[1], AP[2], GP.ag, lP, wP, this.passable);
        let gP = 0;
        for (let jP = 0; jP < sP; jP++) {
          const AP = fP[jP];
          if (IP) {
            const PP = 3 * SP[jP];
            if (PP >= 0 && !RP.isDrawn(JP[PP], JP[PP + 1], JP[PP + 2])) {
              gP++;
              continue
            }
          }
          VP.i.prototype.push.call(PP, AP)
        }
        fP.fill(null, 0, sP), this.count = 0, this.vis = null, this.culled = gP
      }
    }
    var sJ = RP(41353),
      SJ = RP(41306),
      GJ = RP(44842),
      lJ = RP(57682),
      wJ = RP(44846),
      IJ = RP(44769);
    let gJ = 1;
    const jJ = new WeakSet;

    function vJ() {
      return gJ
    }

    function yJ() {
      gJ = gJ >= 1073741823 ? 1 : gJ + 1
    }

    function zJ(PP) {
      const JP = PP.metadata;
      if (!JP || !0 !== JP[uP.s]) return;
      const RP = JP[uP.z],
        AP = null === RP || void 0 === RP ? void 0 : RP._noaStamps;
      if (!RP || !AP) return;
      const fP = RP.entries.indexOf(PP);
      fP >= 0 && (AP[fP] = 0)
    }

    function pJ(PP) {
      const JP = PP.wW;
      for (let RP = 0; RP < JP.length; RP++) {
        const PP = JP[RP].ty();
        if (PP && !PP.isFrozen) return !1
      }
      for (let RP = 0; RP < JP.length; RP++) {
        const PP = JP[RP].ty();
        PP && jJ.add(PP)
      }
      return !0
    }
    let xJ = !1;
    const LJ = new WeakSet;

    function HJ(PP, JP) {
      const RP = PP[JP];
      if ("function" !== typeof RP) throw new Error(`terrainDrawState: Babylon has no ${JP} to hook`);
      return RP
    }

    function ZJ(PP, JP, RP, AP, fP) {
      const sP = RP.dg.ag,
        SP = new Map;
      let GP = 0;
      const lP = new fJ(RP, PP),
        wP = new sJ.c(sP, PP.Ky());
      ! function(PP) {
        if (LJ.has(PP) || (LJ.add(PP), PP.onContextLostObservable.add(yJ), PP.ey.add(yJ)), xJ) return;
        xJ = !0;
        const JP = lJ.e.prototype,
          RP = HJ(JP, "_markSubMeshesAsDirty");
        Object.assign(JP, {
          _markSubMeshesAsDirty(PP) {
            RP.call(this, PP), zJ(this)
          }
        });
        const AP = HJ(IJ.e.prototype, "_syncParentEnabledState");
        Object.assign(IJ.e.prototype, {
          _syncParentEnabledState() {
            AP.call(this), zJ(this)
          }
        });
        const fP = HJ(wJ.d.prototype, "resetDrawCache");
        wJ.d.prototype.resetDrawCache = function(PP, JP) {
          fP.call(this, PP, JP), zJ(this.getMesh())
        };
        const sP = GJ.c.prototype,
          SP = HJ(sP, "markDirty");
        sP.markDirty = function(PP) {
          SP.call(this, PP), jJ.has(this) && yJ()
        };
        const GP = HJ(sP, "_markAllSubMeshesAsDirty");
        Object.assign(sP, {
          _markAllSubMeshesAsDirty(PP) {
            GP.call(this, PP), jJ.has(this) && yJ()
          }
        })
      }(PP.Ky());
      let IP = new Float64Array(384),
        gP = new Int32Array(64),
        jP = new Uint8Array(64),
        vP = new Float64Array(64),
        yP = new Int32Array(192),
        zP = 0;
      const pP = [],
        xP = new Float64Array(24),
        LP = () => {
          const PP = pP.pop();
          return void 0 !== PP ? (gP[PP] = 0, PP) : (zP === gP.length && (IP = nJ(IP, new Float64Array(2 * IP.length)), gP = nJ(gP, new Int32Array(2 * gP.length)), jP = nJ(jP, new Uint8Array(2 * jP.length)), vP = nJ(vP, new Float64Array(2 * vP.length)), yP = nJ(yP, new Int32Array(2 * yP.length))), zP++)
        },
        HP = PP => {
          const JP = 6 * PP._noaSlot,
            RP = PP.yIP[0],
            AP = PP.yIP[1];
          IP[JP] = RP.x, IP[JP + 1] = RP.y, IP[JP + 2] = RP.z, IP[JP + 3] = AP.x, IP[JP + 4] = AP.y, IP[JP + 5] = AP.z
        },
        ZP = (PP, JP, RP) => {
          if (!RP) return lP.see(PP, -1), !1;
          const AP = AJ(PP);
          return AP && lP.seeThrough(vP[JP]), lP.see(PP, JP), !AP
        };
      let nP = -1;
      return PP.getActiveMeshCandidates = () => {
        const RP = PP.frustumPlanes,
          AP = JP._selectionContent;
        AP.reset(), (RP => {
          const AP = PP.frustumPlanes;
          GP = GP + 1 | 0 || 1;
          const fP = JP.blocks,
            sP = lP.Yg(PP.activeCamera),
            SP = sP && !0;
          if (SP) {
            const JP = PP.Ky().currentRenderPassId;
            JP !== nP && (nP = JP, yJ())
          }
          const wP = vJ(),
            vP = SP && !1;
          fP.length > 0 && function(PP, JP) {
            for (let RP = 0; RP < 6; RP++) {
              const AP = PP[RP],
                fP = AP.normal;
              JP[4 * RP] = fP.x, JP[4 * RP + 1] = fP.y, JP[4 * RP + 2] = fP.z, JP[4 * RP + 3] = AP.d
            }
          }(AP, xP);
          const zP = IP,
            pP = gP,
            LP = jP;
          for (let PP = 0; PP < fP.length; PP++) {
            const JP = fP[PP];
            if (!PJ.d.IsInFrustum(JP.yIP, AP)) continue;
            const IP = JP.entries;
            {
              const PP = JP._noaSlots,
                AP = JP._noaStamps,
                fP = JP._noaTerrain;
              for (let JP = 0; JP < IP.length; JP++) {
                const gP = PP[JP];
                if (pP[gP] !== GP && (pP[gP] = GP, LP[gP] = DJ(zP, 6 * gP, xP) ? 1 : 0), 0 === LP[gP]) continue;
                const jP = IP[JP];
                if (SP && AP[JP] === wP) vP && 1 === fP[JP] && AJ(jP) && 0, lP.see(jP, 1 === fP[JP] ? gP : -1);
                else if (SP) {
                  AP[JP] = wP;
                  const PP = !0 === jP.metadata[SJ.m];
                  fP[JP] = PP ? 1 : 0;
                  const RP = ZP(jP, gP, PP);
                  !PP || RP && pJ(jP) || (AP[JP] = 0)
                } else sP ? ZP(jP, gP, !0 === jP.metadata[SJ.m]) : VP.i.prototype.push.call(RP, jP)
              }
              continue
            }
          }
          sP && lP.finish(RP, yP)
        })(AP), wP.apply(AP, PP.activeCamera);
        const sP = JP.gIP;
        for (let PP = 0; PP < sP.length; PP++) {
          const JP = sP[PP];
          JP.isEnabled() && VP.i.prototype.push.call(AP, JP)
        }
        return fP(AP, RP), AP
      }, {
        zIP: () => lP.culled,
        JGP: (PP, JP) => {
          const fP = Math.floor(JP[0] / sP),
            GP = Math.floor(JP[1] / sP),
            lP = Math.floor(JP[2] / sP),
            wP = `${fP}|${GP}|${lP}`;
          let IP = SP.get(wP);
          if (!IP) {
            const PP = [0, 0, 0];
            RP.MfP([fP * sP - 1, GP * sP - 1, lP * sP - 1], null, PP), IP = Object.assign(AP(PP, sP + 2), {
              pIP: wP,
              xIP: 0,
              _selectionId: 0,
              _inFrustum: !1,
              _noaSlot: LP()
            }), HP(IP), vP[IP._noaSlot] = (0, EP.i)(fP, GP, lP), yP[3 * IP._noaSlot] = fP, yP[3 * IP._noaSlot + 1] = GP, yP[3 * IP._noaSlot + 2] = lP, SP.set(wP, IP)
          }
          IP.xIP++, PP.metadata[uP.A] = IP
        },
        GV: PP => {
          const JP = PP.metadata[uP.A];
          JP && (JP.xIP--, JP.xIP <= 0 && (SP.delete(JP.pIP), pP.push(JP._noaSlot)), PP.metadata[uP.A] = null)
        },
        IIP: (PP, JP) => {
          const RP = PP,
            AP = JP.metadata[uP.A];
          (RP._noaSlots ??= []).push(AP._noaSlot), (RP._noaStamps ??= []).push(0), (RP._noaTerrain ??= []).push(0), RP.entries.push(JP)
        },
        removeEntry: (PP, JP) => {
          const RP = PP,
            AP = RP.entries,
            fP = AP.indexOf(JP);
          if (fP < 0) return;
          const sP = RP._noaSlots,
            SP = RP._noaStamps,
            GP = RP._noaTerrain,
            lP = AP.length - 1;
          AP[fP] = AP[lP], sP[fP] = sP[lP], SP[fP] = SP[lP], GP[fP] = GP[lP], AP.pop(), sP.pop(), SP.pop(), GP.pop()
        },
        ZAP: PP => {
          for (const JP of SP.values()) {
            JP.RIP.DIP(PP), JP.JIP.DIP(PP);
            for (const RP of JP.yIP) RP.DIP(PP);
            HP(JP)
          }
        }
      }
    }

    function nJ(PP, JP) {
      return JP.set(PP), JP
    }

    function DJ(PP, JP, RP) {
      const AP = PP[JP],
        fP = PP[JP + 1],
        sP = PP[JP + 2],
        SP = PP[JP + 3],
        GP = PP[JP + 4],
        lP = PP[JP + 5];
      for (let wP = 0; wP < 24; wP += 4) {
        const PP = RP[wP],
          JP = RP[wP + 1],
          IP = RP[wP + 2];
        if (!(PP * (PP >= 0 ? SP : AP) + JP * (JP >= 0 ? GP : fP) + IP * (IP >= 0 ? lP : sP) + RP[wP + 3] >= 0)) return !1
      }
      return !0
    }
    var TJ = RP(41695);
    class hJ {
      constructor(PP, JP) {
        var RP = PP.Rp;
        RP.mSP(new bP.d(RP));
        var AP = new UP.c(lP);
        RP.aIP = AP, AP.blocks = [];
        var fP, sP = {},
          GP = [];
        this.textPlanes = GP, this.zIP = () => fP.zIP(), this.ZAP = PP => {
          IP(AP, PP), fP.ZAP(PP)
        }, this.JGP = (JP, RP, SP) => {
          if (!JP.metadata) throw new Error("Mesh should have mesh.metadata property");
          if (!JP.metadata[uP.z] && !JP.metadata[uP.q]) {
            if (!RP) {
              var lP = AP.gIP;
              if (JP.metadata[uP.G] && !JP.parent) {
                lP = GP;
                var IP = JP.yE().iIP;
                JP.metadata[uP.K] = IP.center.length() + IP.radius, JP.Qy = !0
              }
              return lP.push(JP), JP.metadata[uP.l] = lP, void(JP.metadata[uP.q] = !0)
            }
            var jP = Math.floor(SP[0] / wP),
              vP = Math.floor(SP[1] / wP),
              yP = Math.floor(SP[2] / wP),
              zP = jP + "|" + vP + "|" + yP,
              pP = sP[zP];
            if (!pP) {
              var xP = [jP * wP, vP * wP, yP * wP],
                LP = [0, 0, 0];
              PP.mj.MfP(xP, null, LP), pP = gP(LP, wP), AP.blocks.push(pP), sP[zP] = pP, pP.pIP = zP
            }
            fP.JGP(JP, SP), fP.IIP(pP, JP), pP.xIP = (pP.xIP || 0) + 1, JP.metadata[uP.z] = pP, JP.metadata[uP.s] = !0, JP.Qy = !0
          }
        }, this.GV = PP => {
          if (PP.metadata) {
            PP.metadata[uP.q] && ((0, EP.o)(PP.metadata[uP.l], PP), PP.metadata[uP.q] = !1), PP.metadata[uP.l] === GP && (PP.Qy = !1), PP.metadata[uP.l] = void 0, PP.metadata[uP.K] = void 0;
            var JP = PP.metadata[uP.z];
            JP && JP.entries && (PP.metadata[uP.s] && fP.removeEntry(JP, PP), JP.xIP--, JP.xIP <= 0 && (delete sP[JP.pIP], (0, EP.o)(AP.blocks, JP))), fP.GV(PP), PP.metadata[uP.z] = null, PP.metadata[uP.s] = !1
          }
        }, this.ERP = function(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (PP.metadata[uP.z]) {
            if (PP.metadata[uP.s] === JP) return;
            var RP = PP.metadata[uP.z];
            RP && RP.entries && (JP ? fP.IIP(RP, PP) : fP.removeEntry(RP, PP)), PP.metadata[uP.s] = JP
          } else {
            if (PP.metadata[uP.q] === JP) return;
            var sP = PP.metadata[uP.l] || AP.gIP;
            JP ? sP.push(PP) : (0, EP.o)(sP, PP), PP.metadata[uP.q] = JP
          }
        };
        var lP = () => {},
          wP = JP * PP.mj.dg.ag,
          IP = (PP, JP) => {
            PP.blocks.forEach((PP => {
              PP.RIP.DIP(JP), PP.JIP.DIP(JP), PP.yIP.forEach((PP => PP.DIP(JP))), PP.blocks && IP(PP, JP)
            }))
          },
          gP = (PP, JP) => {
            var RP = new SP.Cy(PP[0], PP[1], PP[2]),
              AP = new SP.Cy(PP[0] + JP, PP[1] + JP, PP[2] + JP);
            return new tP.d(RP, AP, void 0, void 0, void 0, lP)
          };
        fP = ZJ(RP, AP, PP.mj, gP, ((PP, JP) => {
          for (var RP = 0; RP < GP.length; RP++) {
            var AP = GP[RP];
            AP.isEnabled(!1) && ((0, TJ.d)(AP, JP) && VP.i.prototype.push.call(PP, AP))
          }
        }))
      }
    }

    function aJ(PP) {
      const {
        holderPosition: JP,
        holderRotation: RP,
        WJP: AP,
        fov: fP,
        near: sP,
        far: SP
      } = PP.model.iJP, GP = PP.FIP;
      GP.position.nAP(JP[0], JP[1], JP[2]), GP.rotation.nAP(RP[0], RP[1], RP[2]);
      const lP = PP.camera;
      lP.position.nAP(AP[0], AP[1], AP[2]), lP.fov = fP, lP.minZ = sP, lP.maxZ = SP
    }

    function YJ(PP) {
      const JP = PP.Ky(),
        RP = JP,
        AP = RP._gl;
      if (!AP || RP.Zz < 2 || JP.RGP || AP.getParameter(AP.DEPTH_BITS) < 24) return !1;
      const fP = PP._renderingManager,
        sP = fP.getRenderingGroup(-1),
        SP = fP.getRenderingGroup(0),
        GP = KP.b.prototype.render;
      return sP.render = function(PP, JP, RP, AP, fP, sP, lP, wP, IP) {
        (PP || SP._empty) && GP.call(this, PP, JP, RP, AP, fP, sP, lP, wP, IP)
      }, SP.render = function(PP, RP, fP, SP) {
        let lP = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          wP = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          gP = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          jP = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          vP = arguments.length > 8 ? arguments[8] : void 0;
        PP ? GP.call(this, PP, RP, fP, SP, lP, wP, gP, jP, vP) : (JP.setAlphaMode(IP.c.ALPHA_DISABLE), GP.call(this, null, !1, !1, SP, lP, wP, gP, !1), sP._empty || (AP.depthRange(1, 1), GP.call(sP, null, RP, fP, SP, lP, wP, gP, jP, vP), AP.depthRange(0, 1)), GP.call(this, null, RP, fP, SP, !1, !1, !1, jP, vP))
      }, !0
    }

    function iJ(PP, JP) {
      return [JP, MP.h].map(((JP, RP) => {
        const AP = new fP.d("light", SP.Cy.FromArray(JP), PP);
        return AP.diffuse = sP.Color3.FromArray([1, 1, 1]), AP.specular = sP.Color3.FromArray([1, 1, 1]), AP.intensity = MP.d[RP], AP
      }))
    }
    class WJ extends lP.c {
      constructor() {
        super(...arguments), this.heldTexture = null
      }
      get texture() {
        return this.heldTexture
      }
      set texture(PP) {
        var JP;
        this.heldTexture = PP, this.particleTexture = null !== (JP = null === PP || void 0 === PP ? void 0 : PP.mirror) && void 0 !== JP ? JP : null
      }
      isEmitting() {
        return this.isStarted() && !this._stopped
      }
      dispose() {
        let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        PP && (this.particleTexture = null, (0, wP.v)(this.heldTexture), this.heldTexture = null), super.dispose(PP, JP, RP)
      }
    }

    function mJ(PP, JP, RP, AP) {
      return JP && !JP.failed ? JP.QV(RP, AP) : new WJ(RP, AP, PP)
    }
    const OJ = new WeakMap;

    function rJ(PP, JP, RP) {
      var AP;
      let fP = null !== (AP = OJ.get(PP)) && void 0 !== AP ? AP : null;
      return !fP && PP.Ky().Zz >= 2 && (fP = new oP(PP, (JP => {
        console.error(`Particle programs failed in scene ${PP.uid}: ${JP}`)
      })), OJ.set(PP, fP)), mJ(PP, fP, JP, RP)
    }
    const XJ = AP.d.Zero();
    const oJ = {
      ASP: function(PP, JP) {
        return new cP(PP, JP.zC, {
          preserveDrawingBuffer: JP.preserveDrawingBuffer,
          powerPreference: "high-performance",
          alpha: !1,
          stencil: !1
        })
      },
      eIP: function(PP, JP) {
        ! function(PP, JP, RP) {
          const AP = new QP.b(PP.engine);
          PP.Rp = AP, AP.detachControl(), AP.autoClear = !1, BP.d.MIN_RENDERINGGROUPS = -1;
          for (let sP = BP.d.MIN_RENDERINGGROUPS; sP <= 1; sP++) AP.setRenderingOrder(sP, KP.b.PainterSortCompare, KP.b.PainterSortCompare, KP.b.PainterSortCompare);
          AP.setRenderingAutoClearDepthStencil(0, !1), dP.c.Enabled = !1, PP.oIP = new hJ(PP, Math.round(JP.NIP)), PP.FIP = new eP.c("camHolder", AP), PP.camera = new qP.c("camera", new SP.Cy(0, 0, 0), AP), PP.camera.parent = PP.FIP, aJ(PP), (0, MP.k)(PP, ((PP, JP, RP) => (0, CP.j)(JP, RP, PP.Rp))), AP.clearColor = sP.c.FromArray(JP.clearColor), AP.ambientColor = sP.Color3.FromArray(JP.ambientColor);
          const fP = RP(AP, JP.qIP);
          AP.onNewLightAddedObservable.add((PP => {
            fP.some((JP => JP === PP)) || console.error(`Light "${PP.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
          })), AP.skipPointerMovePicking = !0
        }(PP, JP, iJ), YJ(PP.Rp)
      },
      cIP: aJ,
      setBabylonFog: function(PP, JP, RP, AP) {
        const fP = PP.Rp;
        fP.fogMode = 3, fP.fogStart = JP, fP.fogEnd = RP, fP.fogColor.set(AP[0], AP[1], AP[2])
      },
      KIP: function(PP, JP, RP) {
        return PP.engine.Zz >= 2 && !PP.BIP && (PP.BIP = new oP(PP.Rp, PP.QIP)), mJ(PP.Rp, PP.BIP, JP, RP)
      },
      MIP: function(PP, JP) {
        PP.Rp.jW.forEach((RP => {
          if (RP instanceof rP) return void RP.ZAP(JP, PP.mj.tj);
          const AP = RP;
          if (AP.emitter.getConnectedParticleSystems)
            for (const PP of AP._particles) PP.position.set(PP.position.x - JP[0], PP.position.y - JP[1], PP.position.z - JP[2]);
          else {
            if (!AP.worldOffset) throw new Error("Particle system has no world offset");
            AP.worldOffset.x = -PP.mj.tj[0], AP.worldOffset.y = -PP.mj.tj[1], AP.worldOffset.z = -PP.mj.tj[2]
          }
        }))
      },
      linesFromArrays: function(PP, JP, RP) {
        const AP = new GP.c(JP, PP.Rp, null, void 0, void 0, !1);
        return (0, CP.f)(JP, RP, PP.Rp, AP), AP
      },
      Ap: zJ,
      CIP: function(PP, JP) {
        return XJ.origin.Wk(JP.origin), XJ.direction.Wk(JP.direction), XJ.length = JP.length, XJ.epsilon = JP.epsilon, XJ.CIP(PP, !1, void 0, !1, void 0, !0).pickedPoint
      }
    }
  },
  45647: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => KP,
      d: () => HP,
      e: () => bP
    });
    var AP = RP(44819),
      fP = RP(45650),
      sP = RP(45692),
      SP = RP(45655),
      GP = RP(41761),
      lP = RP(41763),
      wP = RP(41769),
      IP = RP(41773),
      gP = RP(41183),
      jP = RP(41137),
      vP = RP(41139),
      yP = RP(45657),
      zP = RP(41113),
      pP = RP(41131),
      xP = RP(41104);

    function LP(PP, JP) {
      return Object.assign((function(PP, RP, AP, fP) {
        return JP(this.featureState, PP, RP, AP, fP)
      }), {
        pg: PP
      })
    }

    function HP(PP) {
      const JP = class extends yP.b {
          constructor(JP, RP) {
            const AP = (0, pP.eb)(JP),
              fP = AP && (0, pP.z)(AP, PP.name);
            for (var sP = arguments.length, SP = new Array(sP > 2 ? sP - 2 : 0), GP = 2; GP < sP; GP++) SP[GP - 2] = arguments[GP];
            super(JP, PP.name, PP.priority, fP ? fP.defines : PP.defines(...SP), !1), this.featureState = void 0, this.featureState = RP, this._pluginManager._addPlugin(this), this._enable(!0), (0, pP.A)(this._material, PP, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return PP.className
          }
          isCompatible(PP) {
            return PP === xP.d.GLSL || PP === xP.d.WGSL
          }
        },
        RP = (0, zP.g)(PP);
      for (const [AP, fP] of Object.entries(zP.e)) {
        const sP = PP[AP];
        if (sP) {
          const PP = RP[AP];
          Object.defineProperty(JP.prototype, fP, {
            value: LP(sP, PP),
            writable: !0,
            configurable: !0
          })
        }
      }
      return JP
    }
    class ZP extends(HP(GP.e)) {}
    var nP = RP(44379),
      DP = RP(45666),
      TP = RP(45669);

    function hP(PP, JP, RP) {
      return (0, TP.g)(RP, JP.urls, (() => async function(PP, JP, RP) {
        const {
          width: AP
        } = PP[0].getSize(), fP = PP.map(((PP, RP) => {
          var fP;
          const sP = Math.round(PP.getSize().height / AP),
            SP = null === JP || void 0 === JP ? void 0 : JP[RP];
          return {
            pixels: SP && SP.byteLength === AP * AP * sP * 4 ? SP : null !== (fP = aP.get(PP.getInternalTexture())) && void 0 !== fP ? fP : PP._readPixelsSync(),
            layers: sP
          }
        })), sP = Math.min(RP.Ky().getCaps().texture2DArrayMaxLayerCount, 256), GP = (0, TP.e)(fP, AP, sP).map((PP => {
          let {
            pixels: JP,
            layers: fP
          } = PP;
          return {
            atlas: new DP.c(JP, AP, AP, fP, nP.c.TEXTUREFORMAT_RGBA, RP, !0, !1, SP.d.NEAREST_NEAREST_MIPLINEAR),
            layers: fP
          }
        }));
        return PP.forEach(((PP, JP) => {
          const AP = PP.getInternalTexture();
          aP.has(AP) || (! function(PP, JP) {
            const RP = JP.createRawTexture(new Uint8Array(4), 1, 1, nP.c.TEXTUREFORMAT_RGBA, !1, !1, SP.d.NEAREST_SAMPLINGMODE);
            PP._hardwareTexture.release(), JP.unbindAllTextures(), RP._swapAndDie(PP, !1)
          }(AP, RP.Ky()), aP.set(AP, fP[JP].pixels))
        })), GP
      }(PP, JP.pixels, RP)))
    }
    const aP = new WeakMap;
    var YP = RP(41777);
    class iP extends(HP(lP.h)) {
      constructor(PP, JP) {
        super(PP, JP), this.loaded = new Set, this.mirrors = void 0, this.mirrors = JP.textures.map((PP => PP.mirror)), JP.useWebGL2 && !JP.imagesPerAtlas.length && JP.textureAtlases.splice(0, JP.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((PP, JP) => {
          PP.onLoadObservable.add((PP => {
            this.setTextureArrayData(PP, JP).catch((PP => {
              console.error(`Failed to build the texture arrays, at atlas ${JP}`, PP)
            }))
          }))
        })), (0, YP.j)(JP, PP.shaderLanguage)
      }
      async setTextureArrayData(PP, JP) {
        const RP = this.featureState,
          {
            width: AP,
            height: fP
          } = PP.getSize(),
          sP = this._material.shaderLanguage;
        if (!RP.useWebGL2) return void(0, YP.f)(this._material, RP, JP, AP, Math.round(fP / AP), sP);
        if (this.loaded.add(JP), this.loaded.size < this.mirrors.length) return;
        const SP = await hP(this.mirrors, RP.sources, this._material.YM());
        (0, YP.e)(this._material, RP, SP, AP, sP)
      }
    }
    var WP = RP(45675),
      mP = RP(44857),
      OP = RP(40965),
      rP = RP(45680),
      XP = RP(44969),
      oP = RP(44846),
      NP = RP(45623),
      cP = RP(41397),
      FP = RP(45689);
    class kP extends WP.e {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const qP = {
      Mesh: rP.d,
      TransformNode: NP.c,
      Ig: WP.e,
      VertexBuffer: WP.f,
      BoundingInfo: mP.c,
      Cy: OP.Cy,
      ArenaBuffer: kP,
      SubMesh: oP.d,
      VertexData: XP.b,
      MirroredGeometry: FP.d,
      meshFromArrays: FP.f,
      plainMeshFromArrays: FP.j
    };
    (0, cP.g)(qP);
    var eP = RP(41237);
    class dP extends(HP(IP.g)) {
      constructor(PP, JP) {
        if (super(PP, JP), PP instanceof AP.StandardMaterial && JP.dirLightCount > 0) {
          const JP = PP,
            RP = JP._blockDirtyMechanism;
          JP._blockDirtyMechanism = !0, PP.disableLighting = !0, JP._blockDirtyMechanism = RP;
          const AP = (0, pP.eb)(PP);
          AP && (AP.disableLighting = !0, (0, pP.bb)(AP))
        }(0, eP.k)(PP)
      }
      dispose(PP) {
        (0, eP.l)(this._material), super.dispose(PP)
      }
    }

    function KP(PP, JP) {
      if (!(JP instanceof AP.StandardMaterial) || JP.specularTexture) return;
      const {
        r: RP,
        g: fP,
        b: sP
      } = JP.specularColor;
      0 === RP && 0 === fP && 0 === sP && (PP.SPECULARTERM = !1)
    }(0, IP.f)({
      disableUnusedSpecularTerm: KP
    });
    var BP = RP(41148),
      QP = RP(41407);
    const CP = new RegExp(`^#define ${wP.e}\\s*$`, "m");
    class MP extends(HP(wP.h)) {
      constructor(PP, JP) {
        super(PP, JP), this.Yy = !1, JP.ditherOnlyWhileFading && (QP.d.add(PP), this.prewarmDitherTwins(PP))
      }
      prewarmDitherTwins(PP) {
        const JP = new WeakSet;
        PP.onEffectCreatedObservable.add((RP => {
          let {
            effect: AP,
            subMesh: fP
          } = RP;
          if (this.featureState.prewarmingDither || JP.has(AP)) return;
          JP.add(AP);
          const sP = null === fP || void 0 === fP ? void 0 : fP.getMesh();
          sP && !CP.test(AP.defines) && PP.YM().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(sP) || JP.delete(AP)
          }))
        }))
      }
      prewarmDither(PP) {
        if (this.Yy || PP.qm()) return !1;
        const JP = new oP.d(0, 0, 0, 0, 0, PP, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(PP, JP)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== JP.effect
      }
      dispose(PP) {
        this.Yy = !0, super.dispose(PP)
      }
    }
    class UP extends(HP(gP.e)) {}
    const tP = new Map;

    function bP(PP, JP) {
      tP.set(PP, JP)
    }
    bP(GP.e, ZP), bP(lP.h, iP), bP(wP.h, MP), bP(IP.g, dP), bP(gP.e, UP), (0, jP.b)({
      create: (PP, JP) => {
        const RP = new AP.StandardMaterial(PP.name, JP);
        return (0, BP.p)(PP, RP), RP.detailMap._pluginDefineNames
      },
      write: (PP, JP, RP) => {
        (0, BP.Q)(PP.mirror, JP, RP)
      },
      addFeature: (PP, JP, RP) => {
        const AP = tP.get(JP.feature);
        if (!AP) throw new Error(`${JP.feature.name} has no plugin class (registerPluginClass)`);
        new AP(PP.mirror, JP.state, ...RP)
      },
      texture: (PP, JP, RP) => {
        let {
          url: AP,
          noMipmap: fP,
          invertY: sP,
          samplingMode: GP,
          data: lP,
          sets: wP
        } = RP;
        if (!lP) {
          const RP = new SP.d(AP, JP, fP, sP, GP, null, ((PP, JP) => {
            (0, vP.M)(AP, (0, vP.W)(PP, JP))
          }));
          return Object.assign(RP, wP), void(0, vP.C)(PP, RP)
        }
        const IP = {},
          gP = new Promise(((PP, JP) => {
            IP.onLoad = PP, IP.onError = (PP, RP) => {
              JP(new Error(`${lP.context}: ${(null===RP||void 0===RP?void 0:RP.message)||PP||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: jP,
            bytes: yP,
            label: zP
          } = lP,
          pP = {
            noMipmap: fP,
            invertY: !1,
            samplingMode: GP,
            ...IP,
            mimeType: jP,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          xP = new SP.d(null, JP, pP);
        BP.s.set(xP, gP), Object.assign(xP, wP), xP.updateURL(AP, yP);
        const LP = xP.getInternalTexture();
        LP && (LP.label = zP), PP.uvSet = xP.coordinatesIndex, PP.matrix.set((0, BP.J)(xP)), (0, vP.C)(PP, xP)
      },
      cube: (PP, JP, RP) => {
        let {
          rootUrl: AP,
          files: sP,
          noMipmap: GP,
          luminance: lP
        } = RP;
        const {
          samplingMode: wP
        } = PP.sampler, IP = wP === (0, vP.r)(GP) ? null : () => {
          (0, BP.H)(gP, wP)
        }, gP = new fP.c(AP, JP, null, GP, sP, IP, null, (0, vP.q)(lP));
        gP.coordinatesMode = SP.d.SKYBOX_MODE, (0, vP.C)(PP, gP)
      },
      canvas: (PP, JP, RP) => {
        let {
          width: AP,
          height: fP,
          mipmaps: GP,
          samplingMode: lP,
          hasAlpha: wP = !1,
          wrap: IP = SP.d.CLAMP_ADDRESSMODE
        } = RP;
        const gP = new sP.d(JP, {
          width: AP,
          height: fP
        }, PP, GP, lP);
        gP.hasAlpha = wP, gP.wrapU = IP, gP.wrapV = IP;
        const jP = (0, BP.z)(gP);
        return (0, BP.A)(jP, gP), jP
      }
    })
  },
  45689: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => IP,
      f: () => gP,
      j: () => jP
    });
    var AP = RP(45675),
      fP = RP(44616),
      sP = RP(44857),
      SP = RP(44972),
      GP = RP(45680),
      lP = RP(44969),
      wP = RP(41282);
    class IP extends SP.c {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (PP, JP) => {
          this.releaseUnlessInstanced(JP)
        }, this.onLinked = null
      }
      link(PP) {
        var JP;
        (0, wP.q)(PP), this.model = PP, null === (JP = this.onLinked) || void 0 === JP || JP.call(this, PP)
      }
      relink() {
        this.release();
        const PP = [];
        for (const fP of Object.values(this._vertexBuffers))
          if (!fP.getIsInstanced()) {
            const {
              byteOffset: JP,
              byteStride: RP,
              type: AP,
              normalized: sP
            } = fP;
            PP.push({
              kind: fP.getKind(),
              data: fP.getData(),
              offset: JP,
              stride: RP,
              components: fP.getSize(),
              glType: AP,
              isNormalized: sP
            })
          } const JP = this._indices.length ? this._indices : null,
          {
            minimum: RP,
            maximum: AP
          } = this.extend;
        this.link(new wP.g(PP, JP, this.getTotalVertices(), new Float64Array(RP.sGP()), new Float64Array(AP.sGP())))
      }
      copy(PP) {
        if (!this.model) return super.copy(PP);
        const JP = new IP(PP, this.YM()),
          RP = this.SGP(void 0, !0);
        RP && JP.setIndices(RP);
        let SP = !1;
        for (const sP in this._vertexBuffers) {
          const PP = this._vertexBuffers[sP],
            RP = PP.getData();
          if (!RP) continue;
          const GP = PP.getSize(),
            {
              type: lP,
              byteOffset: wP,
              byteStride: IP,
              normalized: gP
            } = PP;
          SP ||= PP.isUpdatable();
          const jP = PP.getIsInstanced() ? (RP instanceof Array ? 4 * RP.length : RP.byteLength) / IP : this.getTotalVertices(),
            vP = (0, fP.u)(RP, GP, lP, wP, IP, jP, !0),
            yP = {
              updatable: PP.isUpdatable(),
              stride: GP,
              type: lP,
              normalized: gP,
              takeBufferOwnership: !0,
              instanced: PP.getIsInstanced()
            };
          JP.setVerticesBuffer(new AP.f(this.Ky(), vP, sP, yP), jP)
        }
        return JP._updatable = SP, JP._boundingInfo = new sP.c(this.extend.minimum, this.extend.maximum), JP.relink(), JP
      }
      static mergeMeshes(PP, JP, RP, AP, fP, sP) {
        const lP = PP[0].YM(),
          wP = new GP.d(PP[0].name + "_merged", lP),
          gP = new IP(SP.c.RandomId(), lP, void 0, !1, wP);
        try {
          if (!GP.d.MergeMeshes(PP, JP, RP, wP, fP, sP)) return wP.dispose(), null
        } catch (jP) {
          throw wP.dispose(), jP
        }
        return gP.relink(), wP
      }
      removeVerticesData(PP) {
        this.releaseUnlessInstanced(PP), super.removeVerticesData(PP)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(PP) {
        var JP;
        PP && null !== (JP = this.getVertexBuffer(PP)) && void 0 !== JP && JP.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, wP.w)(this.model), this.model = null)
      }
    }

    function gP(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new GP.d(PP, RP);
      const fP = (0, wP.n)(JP),
        {
          positions: sP,
          normals: gP,
          uvs: jP,
          indices: vP,
          named: yP = {}
        } = JP,
        zP = new lP.b;
      zP.positions = sP, zP.normals = null !== gP && void 0 !== gP ? gP : null, zP.uvs = null !== jP && void 0 !== jP ? jP : null, zP.indices = vP;
      const pP = new IP(SP.c.RandomId(), RP, zP, !1, AP);
      for (const {
          kind: SP,
          components: GP
        }
        of fP.vertexAttributes) SP in yP && AP.setVerticesData(SP, yP[SP], !1, GP);
      return pP.link(fP), AP
    }

    function jP(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const fP = new GP.d(PP, RP),
        {
          positions: sP,
          normals: SP,
          uvs: wP,
          indices: IP
        } = JP;
      return Object.assign(new lP.b, {
        positions: sP,
        normals: SP,
        uvs: wP,
        indices: IP
      }).applyToMesh(fP, AP), fP
    }
  },
  42735: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP,
      i: () => SP,
      j: () => sP,
      n: () => fP,
      p: () => GP,
      s: () => wP,
      t: () => IP,
      v: () => lP
    });
    const AP = 16,
      fP = 256,
      sP = {
        position: 0,
        time: 3,
        direction: 4,
        lifeTime: 7,
        size: 8,
        seed: 9,
        colour: 12
      },
      SP = 16,
      GP = 256,
      lP = {
        gravity: 0,
        colorCount: 3,
        colorDead: 4,
        velocityCount: 8,
        remapCount: 9,
        ramp: 10,
        colorPositions: 12,
        color1: 12 + AP,
        color2: 12 + 5 * AP,
        Yp: 12 + 9 * AP,
        remap: 12 + 13 * AP
      },
      wP = 12 + 17 * AP,
      IP = [lP.colorCount, lP.velocityCount, lP.remapCount, lP.ramp]
  },
  42727: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => pP,
      h: () => HP
    });
    var AP = RP(41003),
      fP = RP(40965),
      sP = RP(41139),
      SP = RP(42735);
    class GP {
      constructor(PP) {
        this.capacity = PP, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
        const JP = Math.max(1, PP);
        this.records = new Float32Array(JP * SP.i), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(JP).fill(-1 / 0)
      }
      restart() {
        this.cursor = 0, this.highWater = 0
      }
      clear() {
        this.deaths.fill(-1 / 0), this.restart(), this.uploadFrom = -1, this.wrapTo = 0
      }
      freeSlot(PP) {
        const JP = this.capacity;
        for (let RP = 0; RP < JP; RP++) {
          const RP = this.cursor;
          if (this.cursor = RP + 1 === JP ? 0 : RP + 1, this.deaths[RP] <= PP) return RP
        }
        return -1
      }
      written(PP, JP) {
        this.deaths[PP] = JP, PP >= this.highWater && (this.highWater = PP + 1), this.uploadFrom < 0 ? (this.uploadFrom = PP, this.uploadTo = PP + 1) : PP >= this.uploadFrom && 0 === this.wrapTo ? this.uploadTo = Math.max(this.uploadTo, PP + 1) : this.wrapTo = Math.max(this.wrapTo, PP + 1)
      }
      shiftTimes(PP) {
        const JP = this.records,
          RP = this.highWater * SP.i;
        for (let AP = SP.j.time; AP < RP; AP += SP.i) JP[AP] -= PP;
        this.highWater > 0 && (this.uploadFrom = 0, this.uploadTo = this.highWater, this.wrapTo = 0)
      }
      takeUploads(PP) {
        this.uploadFrom >= 0 && (PP(this.uploadFrom, this.uploadTo), this.wrapTo > 0 && PP(0, this.wrapTo)), this.uploadFrom = -1, this.wrapTo = 0
      }
      liveCount(PP) {
        let JP = 0;
        for (let RP = 0; RP < this.highWater; RP++) this.deaths[RP] > PP && JP++;
        return JP
      }
      drawCount() {
        return this.highWater
      }
      drawStart() {
        return this.cursor < this.highWater ? this.cursor : 0
      }
    }
    var lP = RP(41084),
      wP = RP(42743),
      IP = RP(42752),
      gP = RP(42759);
    class jP {
      constructor() {
        this.particleEmitterType = new IP.b, this.texture = null, this.blendMode = gP.g, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = .01, this.gravity = fP.Cy.Zero(), this.worldOffset = new fP.Cy(0, 0, 0), this.color1 = new lP.c(1, 1, 1, 1), this.color2 = new lP.c(1, 1, 1, 1), this.colorDead = new lP.c(0, 0, 0, 1), this.useRampGradients = !1, this.disposeOnStop = !1, this.colorGradients = null, this.velocityGradients = null, this.colorRemapGradients = null, this.rampGradients = null
      }
      get direction1() {
        var PP;
        return null !== (PP = vP(this).direction1) && void 0 !== PP ? PP : fP.Cy.Zero()
      }
      set direction1(PP) {
        const JP = vP(this);
        JP.direction1 && (JP.direction1 = PP)
      }
      get direction2() {
        var PP;
        return null !== (PP = vP(this).direction2) && void 0 !== PP ? PP : fP.Cy.Zero()
      }
      set direction2(PP) {
        const JP = vP(this);
        JP.direction2 && (JP.direction2 = PP)
      }
      get minEmitBox() {
        var PP;
        return null !== (PP = vP(this).minEmitBox) && void 0 !== PP ? PP : fP.Cy.Zero()
      }
      set minEmitBox(PP) {
        const JP = vP(this);
        JP.minEmitBox && (JP.minEmitBox = PP)
      }
      get maxEmitBox() {
        var PP;
        return null !== (PP = vP(this).maxEmitBox) && void 0 !== PP ? PP : fP.Cy.Zero()
      }
      set maxEmitBox(PP) {
        const JP = vP(this);
        JP.maxEmitBox && (JP.maxEmitBox = PP)
      }
      createBoxEmitter(PP, JP, RP, AP) {
        const fP = new IP.b;
        return this.particleEmitterType = fP, fP.direction1 = PP, fP.direction2 = JP, fP.minEmitBox = RP, fP.maxEmitBox = AP, fP
      }
      addColorGradient(PP, JP, RP) {
        return this.colorGradients ??= [], this.colorGradients.push(new wP.e(PP, JP, RP)), this.colorGradients.sort(yP), this
      }
      removeColorGradient(PP) {
        return zP(this.colorGradients, PP), this
      }
      getColorGradients() {
        return this.colorGradients
      }
      addVelocityGradient(PP, JP, RP) {
        return this.velocityGradients ??= [], this.velocityGradients.push(new wP.j(PP, JP, RP)), this.velocityGradients.sort(yP), this
      }
      getVelocityGradients() {
        return this.velocityGradients
      }
      addColorRemapGradient(PP, JP, RP) {
        return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new wP.j(PP, JP, RP)), this.colorRemapGradients.sort(yP), this
      }
      getColorRemapGradients() {
        return this.colorRemapGradients
      }
      addRampGradient(PP, JP) {
        return this.rampGradients ??= [], this.rampGradients.push(new wP.i(PP, JP)), this.rampGradients.sort(yP), this
      }
      removeRampGradient(PP) {
        return zP(this.rampGradients, PP), this
      }
      getRampGradients() {
        return this.rampGradients
      }
    }

    function vP(PP) {
      return PP.particleEmitterType
    }

    function yP(PP, JP) {
      return PP.gradient < JP.gradient ? -1 : PP.gradient > JP.gradient ? 1 : 0
    }

    function zP(PP, JP) {
      const RP = PP ? PP.findIndex((PP => PP.gradient === JP)) : -1;
      RP >= 0 && PP.splice(RP, 1)
    }
    class pP extends jP {
      constructor(PP, JP, RP) {
        super(), this.name = PP, this.host = RP, this.onDispose = xP, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = fP.Cy.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 / 0, this.newPartsExcess = 0, this.started = !1, this.stopped = !1, this.alive = !1, this.Yy = !1, this.emitterMatrix = new fP.Matrix, this.inverseEmitterMatrix = new fP.Matrix, this.spawned = {
          position: new fP.Cy,
          direction: new fP.Cy
        }, this.ring = new GP(JP)
      }
      get emitter() {
        return this.emitterValue
      }
      set emitter(PP) {
        var JP;
        null === (JP = this.emitterDisposed) || void 0 === JP || JP.remove(), this.emitterDisposed = null, this.emitterValue = PP, PP && ZP(PP) && (this.emitterDisposed = PP.PU.add((() => {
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
        return !this.Yy && null !== this.emitterValue && this.host.canDraw(this)
      }
      dispose() {
        var PP;
        let JP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this.Yy || (this.Yy = !0, null === (PP = this.emitterDisposed) || void 0 === PP || PP.remove(), this.emitterDisposed = null, JP && ((0, sP.v)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
      }
      reset() {
        this.liveUntil = -1 / 0, this.alive = !1, this.ring.clear()
      }
      getActiveCount() {
        return this.ring.liveCount(this.time)
      }
      animateIfActive(PP) {
        const JP = this.emitter;
        return !!JP && !(ZP(JP) && !JP.isEnabled()) && this.animate(PP)
      }
      animate(PP) {
        if (!this.started) return !1;
        if (!this.isReady()) return this.endIfSpent(), !1;
        const JP = this.updateSpeed * PP;
        let RP;
        return this.manualEmitCount > -1 ? (RP = this.manualEmitCount, this.newPartsExcess = 0, this.manualEmitCount = 0) : (RP = this.emitRate * JP | 0, this.newPartsExcess += this.emitRate * JP - RP), this.newPartsExcess > 1 && (RP += this.newPartsExcess | 0, this.newPartsExcess -= this.newPartsExcess | 0), this.stopped && (RP = 0), this.alive = this.liveUntil > this.time, this.time += JP, this.time - this.epoch > 4096 && (this.ring.shiftTimes(this.time - this.epoch), this.epoch = this.time), RP > 0 && this.spawn(RP), !(this.stopped && !this.alive && this.end()) && (0 === this.manualEmitCount && this.disposeOnStop && (this.stopped = !0), !0)
      }
      endIfSpent() {
        this.started && this.stopped && !this.Yy && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
      }
      end() {
        var PP;
        return this.started = !1, null === (PP = this.onAnimationEnd) || void 0 === PP || PP.call(this), !!this.Yy || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
      }
      hasLiveParticles() {
        return this.liveUntil > this.time
      }
      drawOffset(PP, JP) {
        PP[JP] = this.anchor[0] + this.shift[0] + this.worldOffset.x, PP[JP + 1] = this.anchor[1] + this.shift[1] + this.worldOffset.y, PP[JP + 2] = this.anchor[2] + this.shift[2] + this.worldOffset.z
      }
      drawTime() {
        return this.time - this.epoch
      }
      ZAP(PP, JP) {
        this.emitterValue && ZP(this.emitterValue) ? (this.shift[0] -= PP[0], this.shift[1] -= PP[1], this.shift[2] -= PP[2]) : this.worldOffset.set(-JP[0], -JP[1], -JP[2])
      }
      spawn(PP) {
        var JP, RP;
        const sP = this.emitterValue,
          GP = ZP(sP) ? sP.getWorldMatrix() : fP.Matrix.TranslationToRef(sP.x, sP.y, sP.z, this.emitterMatrix);
        GP.invertToRef(this.inverseEmitterMatrix);
        const {
          position: lP,
          direction: wP
        } = this.spawned, IP = this.spawned, gP = this.ring, jP = this.liveUntil <= this.time;
        jP && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, gP.restart());
        const {
          records: vP,
          recordBits: yP
        } = gP, zP = SP.j, pP = null === (JP = this.getColorGradients()) || void 0 === JP ? void 0 : JP[0], xP = pP ? pP.color1 : this.color1, LP = pP ? null !== (RP = pP.color2) && void 0 !== RP ? RP : pP.color1 : this.color2;
        for (let fP = 0; fP < PP; fP++) {
          const PP = gP.freeSlot(this.time);
          if (PP < 0) break;
          const JP = (0, AP.RandomRange)(this.minLifeTime, this.maxLifeTime),
            RP = (0, AP.RandomRange)(this.minEmitPower, this.maxEmitPower);
          this.particleEmitterType.startPositionFunction(GP, lP, IP, !1), this.particleEmitterType.startDirectionFunction(GP, wP, IP, !1, this.inverseEmitterMatrix), 0 === RP ? wP.set(0, 0, 0) : wP.scaleInPlace(RP);
          const sP = (0, AP.RandomRange)(this.minSize, this.maxSize);
          jP && 0 === fP && (this.anchor[0] = lP.x, this.anchor[1] = lP.y, this.anchor[2] = lP.z);
          const pP = PP * SP.i;
          vP[pP + zP.position] = lP.x - this.anchor[0] - this.shift[0], vP[pP + zP.position + 1] = lP.y - this.anchor[1] - this.shift[1], vP[pP + zP.position + 2] = lP.z - this.anchor[2] - this.shift[2], vP[pP + zP.time] = this.time - this.epoch, vP[pP + zP.direction] = wP.x, vP[pP + zP.direction + 1] = wP.y, vP[pP + zP.direction + 2] = wP.z, vP[pP + zP.lifeTime] = JP, vP[pP + zP.size] = sP, yP[pP + zP.seed] = 4294967296 * Math.random() >>> 0;
          const HP = Math.random();
          vP[pP + zP.colour] = xP.r + (LP.r - xP.r) * HP, vP[pP + zP.colour + 1] = xP.g + (LP.g - xP.g) * HP, vP[pP + zP.colour + 2] = xP.b + (LP.b - xP.b) * HP, vP[pP + zP.colour + 3] = xP.a + (LP.a - xP.a) * HP;
          const ZP = this.time + JP;
          ZP > this.liveUntil && (this.liveUntil = ZP), gP.written(PP, ZP)
        }
      }
    }

    function xP() {}
    const LP = 5;

    function HP(PP, JP) {
      const RP = [];
      let AP = 0;
      for (const fP of PP) fP.isReady() || (AP++, RP.length < LP && RP.push(`${JP} particle system ${fP.name}`));
      return AP > RP.length && RP.push(`${AP-RP.length} more ${JP} particle systems`), RP
    }

    function ZP(PP) {
      return void 0 !== PP.position
    }
  },
  57659: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => pP,
      f: () => GP,
      i: () => SP,
      j: () => wP
    });
    var AP = RP(41084),
      fP = RP(42743),
      sP = RP(42735);

    function SP(PP, JP, RP, AP) {
      const fP = sP.v;
      JP.fill(0), PP.gravity.toArray(JP, fP.gravity), PP.colorDead.toArray(JP, fP.colorDead), RP[fP.ramp] = PP.useRampGradients ? 1 : 0;
      const SP = PP.getColorGradients(),
        GP = jP(PP, SP, "colour", AP);
      RP[fP.colorCount] = GP;
      for (let sP = 0; sP < GP; sP++) {
        var lP;
        const PP = SP[vP(SP, sP)];
        JP[fP.colorPositions + sP] = PP.gradient, PP.color1.toArray(JP, fP.color1 + 4 * sP), (null !== (lP = PP.color2) && void 0 !== lP ? lP : PP.color1).toArray(JP, fP.color2 + 4 * sP)
      }
      const wP = PP.getVelocityGradients(),
        IP = jP(PP, wP, "Yp", AP);
      RP[fP.velocityCount] = IP;
      for (let sP = 0; sP < IP; sP++) LP(JP, fP.Yp + 4 * sP, wP[vP(wP, sP)]);
      const gP = PP.useRampGradients ? PP.getColorRemapGradients() : null,
        yP = jP(PP, gP, "colour remap", AP);
      RP[fP.remapCount] = yP;
      for (let sP = 0; sP < yP; sP++) LP(JP, fP.remap + 4 * sP, gP[vP(gP, sP)])
    }

    function GP() {
      return {
        key: [],
        texels: new Uint8Array(4 * sP.n)
      }
    }
    const lP = [];

    function wP(PP, JP) {
      return IP(PP, lP), !xP(lP, JP.key) && (JP.key.length = 0, JP.key.push(...lP), JP.key.length > 0 && function(PP, JP) {
        for (let RP = 0; RP < sP.n; RP++) fP.k.GetCurrentGradient(RP / sP.n, PP, ((PP, JP, RP) => {
          AP.Color3.LerpToRef(PP.color, JP.color, RP, gP)
        })), JP[4 * RP] = 255 * gP.r, JP[4 * RP + 1] = 255 * gP.g, JP[4 * RP + 2] = 255 * gP.b, JP[4 * RP + 3] = 255
      }(PP.getRampGradients(), JP.texels), !0)
    }

    function IP(PP, JP) {
      JP.length = 0;
      const RP = PP.useRampGradients ? PP.getRampGradients() : null;
      if (null !== RP && void 0 !== RP && RP.length) {
        JP.push(RP.length);
        for (const PP of RP) JP.push(PP.gradient, PP.color.r, PP.color.g, PP.color.b)
      }
    }
    const gP = new AP.Color3;

    function jP(PP, JP, RP, AP) {
      return JP ? JP.length > sP.e ? (AP(`particleStops:${RP}`, `GPU particles use the first 2 and last ${sP.e-2} of more than ${sP.e} ${RP} gradient stops (${PP.name})`), sP.e) : JP.length : 0
    }

    function vP(PP, JP) {
      return JP < 2 || PP.length <= sP.e ? JP : PP.length - sP.e + JP
    }
    const yP = new Float32Array(sP.s),
      zP = new Uint32Array(yP.buffer);

    function pP(PP, JP, RP) {
      return SP(PP, yP, zP, RP), JP && xP(zP, JP) ? null : zP.slice()
    }

    function xP(PP, JP) {
      if (PP.length !== JP.length) return !1;
      for (let RP = 0; RP < PP.length; RP++)
        if (PP[RP] !== JP[RP]) return !1;
      return !0
    }

    function LP(PP, JP, RP) {
      var AP;
      PP[JP] = RP.gradient, PP[JP + 1] = RP.factor1, PP[JP + 2] = null !== (AP = RP.factor2) && void 0 !== AP ? AP : RP.factor1
    }
  },
  45669: (PP, JP, RP) => {
    function AP(PP, JP, RP) {
      const AP = JP * JP * 4,
        fP = PP[0].layers,
        sP = fP * (PP.length - 1) + PP[PP.length - 1].layers,
        SP = new Uint8Array(sP * AP);
      PP.forEach(((JP, RP) => {
        const sP = RP + 1 < PP.length ? Math.min(JP.layers, fP) : JP.layers;
        SP.set(new Uint8Array(JP.pixels.buffer, JP.pixels.byteOffset, sP * AP), RP * fP * AP)
      }));
      const GP = Math.max(1, Math.min(sP, RP || sP));
      if (GP === sP) return [{
        pixels: SP,
        layers: sP
      }];
      const lP = [];
      for (let wP = 0; wP < sP; wP += GP) {
        const PP = Math.min(sP, wP + GP);
        lP.push({
          pixels: SP.slice(wP * AP, PP * AP),
          layers: PP - wP
        })
      }
      return lP
    }
    RP.d(JP, {
      e: () => AP,
      g: () => sP
    });
    const fP = new WeakMap;

    function sP(PP, JP, RP) {
      var AP, sP;
      const SP = null !== (AP = fP.get(PP)) && void 0 !== AP ? AP : new Map;
      fP.set(PP, SP);
      const GP = null !== (sP = SP.get(JP[0])) && void 0 !== sP ? sP : [];
      SP.set(JP[0], GP);
      const lP = GP.find((PP => PP.urls.length === JP.length && PP.urls.every(((PP, RP) => PP === JP[RP]))));
      if (lP) return lP.built;
      const wP = {
        urls: [...JP],
        built: RP()
      };
      return GP.push(wP), wP.built.catch((() => {
        GP.splice(GP.indexOf(wP), 1)
      })), wP.built
    }
  },
  42759: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => sP,
      g: () => fP,
      k: () => lP,
      o: () => gP
    });
    var AP = RP(41079);
    const fP = 0,
      sP = 3,
      SP = 4,
      GP = new Map([
        [fP, AP.d.ALPHA_ONEONE],
        [1, AP.d.ALPHA_COMBINE],
        [2, AP.d.ALPHA_ADD],
        [sP, AP.d.ALPHA_MULTIPLY],
        [-1, AP.d.ALPHA_SUBTRACT]
      ]);

    function lP(PP) {
      var JP;
      return null !== (JP = GP.get(PP)) && void 0 !== JP ? JP : PP
    }
    const wP = [sP, 2],
      IP = new Map;

    function gP(PP) {
      if (PP === SP) return wP;
      let JP = IP.get(PP);
      return JP || (JP = [PP], IP.set(PP, JP)), JP
    }
  },
  57654: (PP, JP, RP) => {
    function AP() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const JP = new Set;
      return (RP, AP) => {
        JP.has(RP) || (JP.add(RP), console.warn(PP + AP))
      }
    }
    RP.d(JP, {
      c: () => AP
    })
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);