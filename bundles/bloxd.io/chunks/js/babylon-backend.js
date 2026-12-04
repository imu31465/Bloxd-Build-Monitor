export const id = 0;
export const ids = [0];
export const modules = {
  44606: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      CapeMaterialPlugin: () => Zs,
      HueTintMaterialPlugin: () => Us,
      LifeformMaterialPlugin: () => Qs,
      OverlayMaterialPlugin: () => Ws
    });
    var Ps = qs(44612),
      as = qs(41048);
    class Ys extends((0, Ps.e)(as.b)) {}(0, Ps.h)(as.b, Ys);
    var bs = qs(40318);
    class gs extends((0, Ps.e)(bs.i)) {}(0, Ps.h)(bs.i, gs);
    var vs = qs(40888);
    class Fs extends((0, Ps.e)(vs.c)) {}(0, Ps.h)(vs.c, Fs);
    var zs = qs(40341),
      Xs = qs(43793),
      ds = qs(40335);
    class os extends((0, Ps.e)(ds.i)) {
      constructor(ss, Ms, qs) {
        super(ss, Ms, qs), (0, zs.h)(ss)
      }
      dispose(ss) {
        (0, zs.i)(this._material), super.dispose(ss)
      }
    }(0, Ps.h)(ds.i, os), (0, ds.k)({
      disableUnusedSpecularTerm: Ps.c,
      isLightingDisabled: ss => ss instanceof Xs.StandardMaterial && ss.disableLighting
    });
    var Bs = qs(41795);
    class Os extends((0, Ps.e)(Bs.g)) {}(0, Ps.h)(Bs.g, Os);
    var is = qs(41895),
      Ds = qs(40202),
      ts = qs(41174),
      Gs = qs(40333);
    class Zs extends((0, Ps.e)(is.b)) {}(0, Ps.h)(is.b, Zs);
    class Us extends((0, Ps.e)(Ds.e)) {}(0, Ps.h)(Ds.e, Us);
    class Qs extends((0, Ps.e)(ts.k)) {}(0, Ps.h)(ts.k, Qs);
    class Ws extends((0, Ps.e)(Gs.e)) {}(0, Ps.h)(Gs.e, Ws)
  },
  56464: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      addBabylonLights: () => HM,
      createSceneParticleSystem: () => kM,
      default: () => LM
    });
    var Ps = qs(56469),
      as = (qs(43505), qs(44601), qs(44018), qs(56475)),
      Ys = qs(40192),
      bs = qs(40063),
      gs = qs(56491),
      vs = qs(56493),
      Fs = qs(40260),
      zs = (qs(44612), qs(56509)),
      Xs = qs(56501),
      ds = qs(41822),
      os = qs(56516),
      Bs = qs(43379),
      Os = qs(41813);
    const is = "gpuParticles",
      Ds = "gpuParticlesSummed",
      ts = Os.t,
      Gs = ss => ss / 4,
      Zs = (ss, Ms, qs, Ps) => Array.from({
        length: Ms
      }, ((as, Ys) => `(${((ss,Ms,qs)=>0===Ms?`${ss} < 1`:Ms===qs-1?`${ss} >= ${Ms}`:`${ss} == ${Ms}`)(ss,Ys,Ms)} ? ${qs(Ys)} : ${Ps})`)).join("\n\t\t+ "),
      Us = (ss, Ms, qs) => `vec4 ${ss}(int i) {\n\treturn ${Zs("i",qs,(ss=>`gpuParticleSystem[${Ms+ss}]`),"vec4(0.0)")};\n}\n`,
      Qs = `\n${Us("colorPositionsAt",Gs(ts.colorPositions),Os.c/4)}\n${Us("color1At",Gs(ts.color1),Os.c)}\n${Us("color2At",Gs(ts.color2),Os.c)}\n${Us("velocityAt",Gs(ts.WJ),Os.c)}\n${Us("remapStopAt",Gs(ts.remap),Os.c)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${Zs("j",4,(ss=>`v[${ss}]`),"0.0")};\n}\n`,
      Ws = (ss, Ms, qs, Ps) => ss ? `${qs}(${Ps})` : `gpuParticleSystem[${Ms} + ${Ps}]`,
      Es = ss => `gpuParticleSystem[${ss>>2}].${"xyzw"[3&ss]}`,
      cs = ss => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${Os.c}\n#define COLOR_POSITIONS ${Gs(ts.colorPositions)}\n#define COLOR1 ${Gs(ts.color1)}\n#define COLOR2 ${Gs(ts.color2)}\n#define VELOCITY ${Gs(ts.WJ)}\n#define REMAP ${Gs(ts.remap)}\n#define RECORDS_PER_ROW ${Os.n}\n\nuniform mat4 gpuParticleView;\nuniform mat4 gpuParticleProjection;\nuniform vec4 gpuParticleSystem[${Os.o/4}];\n// The records' frame offset and the system's clock; the slot drawn first (the oldest) and the slots in use.\nuniform vec4 gpuParticleFrame;\nuniform vec2 gpuParticleRange;\nuniform usampler2D gpuParticleRecords;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvec3 gravity() { return vec3(${Es(ts.gravity)}, ${Es(ts.gravity+1)}, ${Es(ts.gravity+2)}); }\nint colorCount() { return int(${Es(ts.colorCount)}); }\nvec4 colorDead() { return gpuParticleSystem[${Gs(ts.colorDead)}]; }\nint velocityCount() { return int(${Es(ts.velocityCount)}); }\nint remapCount() { return int(${Es(ts.remapCount)}); }\n${ss?Qs:""}\nuint hash(uint v) {\n\tuint state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tuint top = state >> 28u;\n\tuint bits0 = state >> 4u;\n\tuint bits1 = (top & 1u) != 0u ? bits0 >> 1u : bits0;\n\tuint bits2 = (top & 2u) != 0u ? bits1 >> 2u : bits1;\n\tuint bits3 = (top & 4u) != 0u ? bits2 >> 4u : bits2;\n\tuint word = (((top & 8u) != 0u ? bits3 >> 8u : bits3) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfloat random(uint seed, int stop) {\n\treturn float(hash(seed ^ (uint(stop) * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfloat colourPosition(int i) {\n\treturn ${ss?"componentAt(colorPositionsAt(i / 4), i % 4)":"gpuParticleSystem[COLOR_POSITIONS + i / 4][i % 4]"};\n}\n\nvec4 stopColour(int i, uint seed) {\n\treturn mix(${Ws(ss,"COLOR1","color1At","i")}, ${Ws(ss,"COLOR2","color2At","i")}, random(seed, i));\n}\n\nfloat velocityFactor(int i, uint seed) {\n\tvec4 stop = ${Ws(ss,"VELOCITY","velocityAt","i")};\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\nvec4 colourAt(vec4 colour0, float age, float ratio, uint seed) {\n\tint n = colorCount();\n\tvec4 colour;\n\tif (n == 0) {\n\t\tcolour = mix(colour0, colorDead(), ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0, seed);\n\t} else if (ratio < colourPosition(0)) {\n\t\tcolour = stopColour(min(1, n - 1), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1, seed);\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tfloat a = colourPosition(i);\n\t\t\tfloat b = colourPosition(i + 1);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tfloat scale = b > a ? (ratio - a) / (b - a) : 0.0;\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\nvec3 travel(float alpha, float beta, vec3 d, vec3 g, float s0, float s1) {\n\tfloat ds = s1 - s0;\n\tfloat ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tfloat ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\nvec3 displacement(vec3 d, float age, float life, uint seed) {\n\tvec3 g = gravity();\n\tint n = velocityCount();\n\tif (n == 0) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvec3 total = vec3(0.0);\n\tfloat beforeFirst = min(age, gpuParticleSystem[VELOCITY].x * life);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1, n - 1), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (int i = 0; i + 1 < n; i++) {\n\t\tfloat a = ${Ws(ss,"VELOCITY","velocityAt","i")}.x * life;\n\t\tfloat b = ${Ws(ss,"VELOCITY","velocityAt","i + 1")}.x * life;\n\t\tfloat lo = max(a, 0.0);\n\t\tfloat hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tfloat fa = velocityFactor(i, seed);\n\t\t\tfloat beta = (velocityFactor(i + 1, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tfloat afterLast = max(${Ws(ss,"VELOCITY","velocityAt","n - 1")}.x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\nvec4 remapAt(float age, float ratio) {\n\tint n = remapCount();\n\tif (n == 0 || age == 0.0) {\n\t\treturn vec4(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvec2 stop = ${Ws(ss,"REMAP","remapStopAt","n - 1")}.yz;\n\tif (ratio < gpuParticleSystem[REMAP].x) {\n\t\tstop = gpuParticleSystem[REMAP].yz;\n\t} else {\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tvec4 a = ${Ws(ss,"REMAP","remapStopAt","i")};\n\t\t\tvec4 b = ${Ws(ss,"REMAP","remapStopAt","i + 1")};\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, b.x > a.x ? (ratio - a.x) / (b.x - a.x) : 0.0);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\nvoid main(void) {\n\t// No division by a variable: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 is suspected of dividing by a uniform wrongly\n\tint count = int(gpuParticleRange.y);\n\tint unwrapped = int(gpuParticleRange.x) + gl_InstanceID;\n\t// One wrap, as start < count and the draw's instances are count (gpuParticleRing.ts)\n\tint slot = unwrapped >= count ? unwrapped - count : unwrapped;\n\tivec2 at = ivec2((slot % RECORDS_PER_ROW) * 4, slot / RECORDS_PER_ROW);\n\tvec4 spawn = uintBitsToFloat(texelFetch(gpuParticleRecords, at, 0));\n\tvec4 velocity = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(1, 0), 0));\n\tuvec4 sizeSeed = texelFetch(gpuParticleRecords, at + ivec2(2, 0), 0);\n\tvec4 colour0 = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(3, 0), 0));\n\tfloat age = gpuParticleFrame.w - spawn.w;\n\tfloat life = velocity.w;\n\t// The strip's corners: (0, 0), (1, 0), (0, 1), (1, 1).\n\tvec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));\n\tvUV = corner;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tgl_Position = vec4(0.0, 0.0, 2.0, 1.0);\n\t\tvColor = vec4(0.0);\n\t\tvRemap = vec4(0.0, 1.0, 0.0, 1.0);\n\t\treturn;\n\t}\n\tfloat ratio = age / life;\n\tuint seed = sizeSeed.y;\n\tvec3 centre = gpuParticleFrame.xyz + spawn.xyz + displacement(velocity.xyz, age, life, seed);\n\t// particles.vertex's billboard: the corner offset in view space.\n\tvec3 viewPos = (gpuParticleView * vec4(centre, 1.0)).xyz + vec3((corner - 0.5) * uintBitsToFloat(sizeSeed.x), 0.0);\n\tgl_Position = gpuParticleProjection * vec4(viewPos, 1.0);\n\tvColor = colourAt(colour0, age, ratio, seed);\n\tvRemap = remapAt(age, ratio);\n}\n`,
      Ss = "\nprecision highp float;\n\nuniform sampler2D gpuParticleTexture;\nuniform sampler2D gpuParticleRampTexture;\nuniform float gpuParticleRamp;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvoid main(void) {\n\tvec4 textureColour = texture2D(gpuParticleTexture, vUV);\n\tvec4 colour = textureColour * vColor;\n\tif (gpuParticleRamp != 0.0) {\n\t\tfloat alpha = colour.a;\n\t\tfloat index = clamp((alpha - vRemap.x) / vRemap.y, 0.0, 1.0);\n\t\tvec4 rampColour = texture2D(gpuParticleRampTexture, vec2(1.0 - index, 0.0));\n\t\tcolour = vec4(colour.rgb * rampColour.rgb, clamp((alpha * rampColour.a - vRemap.z) / vRemap.w, 0.0, 1.0));\n\t}\n#ifdef MULTIPLY_PASS\n\t// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\n\tfloat sourceAlpha = vColor.a * textureColour.a;\n\tcolour.rgb = colour.rgb * sourceAlpha + vec3(1.0 - sourceAlpha);\n#endif\n\tgl_FragColor = colour;\n}\n";
    Bs.e.ShadersStore[`${is}VertexShader`] = cs(!1), Bs.e.ShadersStore[`${is}PixelShader`] = Ss, Bs.e.ShadersStore[`${Ds}VertexShader`] = cs(!0), Bs.e.ShadersStore[`${Ds}PixelShader`] = Ss;
    const ps = ["gpuParticleView", "gpuParticleProjection", "gpuParticleSystem", "gpuParticleFrame", "gpuParticleRange", "gpuParticleRamp"],
      Hs = ["gpuParticleTexture", "gpuParticleRampTexture", "gpuParticleRecords"];
    var Ks = qs(41806),
      ns = qs(56519);
    class Is extends Ks.d {
      constructor(ss, Ms, qs, Ps) {
        super(ss, Ms, qs), this.renderer = qs, this.mO = Ps, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(Os.o), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.rampTexels = (0, ns.f)(), this.engine = void 0, this.animatedFrame = -1, this.uploadSlots = (ss, Ms) => {
          const {
            engine: qs
          } = this, Ps = qs._gl;
          qs._bindTextureDirectly(Ps.TEXTURE_2D, this.records, !0), qs._unpackFlipY(!1);
          const as = this.ring.recordBits;
          for (let Ys = ss; Ys < Ms;) {
            const ss = Math.floor(Ys / Os.n),
              qs = Math.min(Ms, (ss + 1) * Os.n);
            Ps.texSubImage2D(Ps.TEXTURE_2D, 0, Ys % Os.n * 4, ss, 4 * (qs - Ys), 1, Ps.RGBA_INTEGER, Ps.UNSIGNED_INT, as, Ys * Os.e), Ys = qs
          }
          qs._bindTextureDirectly(Ps.TEXTURE_2D, null)
        }, this.id = ss;
        const as = Ps.hB();
        this.engine = as;
        const Ys = Math.max(1, Ms),
          bs = Math.min(Ys, Os.n);
        this.records = as.createRawTexture(null, 4 * bs, Math.ceil(Ys / bs), zs.b.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, zs.b.TEXTURE_NEAREST_SAMPLINGMODE, null, zs.b.TEXTURETYPE_UNSIGNED_INTEGER)
      }
      animate() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.mO.getAnimationRatio() || 1;
        const Ms = this.mO.getFrameId();
        if (Ms === this.animatedFrame) return !1;
        const qs = super.animate(ss);
        return qs && (this.animatedFrame = Ms, this.ring.takeUploads(this.uploadSlots)), qs
      }
      render() {
        return this.renderer.render(this)
      }
      rebuild() {}
      clone() {
        return null
      }
      prepareDraw(ss) {
        (0, ns.i)(this, this.uniforms, this.uniformBits, ss);
        for (const qs of Os.s) this.uniforms[qs] = this.uniformBits[qs];
        var Ms;
        (0, ns.l)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (Ms = this.ramp) || void 0 === Ms || Ms.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = Xs.c.CreateRGBATexture(this.rampTexels.texels, Os.k, 1, this.mO, !1, !1, zs.b.TEXTURE_NEAREST_SAMPLINGMODE))
      }
      releaseGl() {
        var ss;
        this.records.dispose(), null === (ss = this.ramp) || void 0 === ss || ss.dispose(), this.ramp = null
      }
    }
    const ks = "the context was lost before the programs linked";
    class xs {
      constructor(ss, Ms) {
        this.mO = ss, this.reportFailure = Ms, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = is, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32Array(4), this.warnOnce = (0, os.b)(), this.engine = ss.hB(), this.whiteRamp = Xs.c.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, ss, !1, !1, zs.b.TEXTURE_NEAREST_SAMPLINGMODE);
        const qs = this.linkPair(is),
          Ps = null !== qs && qs !== ks ? this.linkPair(Ds) : qs;
        null === Ps && null !== qs ? (console.warn(`GPU particles link their fallback here: ${qs}`), this.reportFailure(qs, !0)) : null !== Ps && this.fail(Ps === ks ? ks : null !== qs && void 0 !== qs ? qs : Ps)
      }
      VV(ss, Ms) {
        const qs = Os.n * this.engine.getCaps().maxTextureSize;
        Ms > qs && this.warnOnce(`capacity:${ss}`, `particle system ${ss} holds ${qs} particles, not ${Ms}: its records texture's limit`);
        const Ps = new Is(ss, Math.min(Ms, qs), this, this.mO);
        return this.mO.addParticleSystem(Ps), Ps
      }
      canDraw(ss) {
        var Ms, qs;
        if (this.failed || null === (Ms = ss.texture) || void 0 === Ms || null === (qs = Ms.mirror) || void 0 === qs || !qs.isReady()) return !1;
        for (const Ps of (0, ds.m)(ss.blendMode))
          if (!this.effectFor(Ps).isReady()) return !1;
        return !0
      }
      disposeStopped(ss) {
        this.mO._toBeDisposed.push(ss)
      }
      remove(ss) {
        this.mO.removeParticleSystem(ss), ss.releaseGl()
      }
      render(ss) {
        var Ms;
        if (!ss.isReady() || !ss.hasLiveParticles()) return 0;
        const {
          engine: qs,
          mO: Ps,
          frame: as
        } = this;
        ss.prepareDraw(this.warnOnce), ss.drawOffset(as, 0), as[3] = ss.drawTime();
        const Ys = ss.ring.drawStart(),
          bs = ss.ring.drawCount(),
          gs = null !== (Ms = ss.ramp) && void 0 !== Ms ? Ms : this.whiteRamp;
        qs.setState(!1);
        for (const vs of (0, ds.m)(ss.blendMode)) {
          const Ms = this.effectFor(vs);
          qs.enableEffect(Ms), Ms.setTexture("gpuParticleTexture", ss.texture.mirror), Ms.setTexture("gpuParticleRampTexture", gs), Ms._bindTexture("gpuParticleRecords", ss.records), Ms.setMatrix("gpuParticleView", Ps.getViewMatrix()), Ms.setMatrix("gpuParticleProjection", Ps.getProjectionMatrix()), Ms.setFloatArray4("gpuParticleSystem", ss.uniforms), Ms.setFloat4("gpuParticleFrame", as[0], as[1], as[2], as[3]), Ms.setFloat2("gpuParticleRange", Ys, bs), Ms.setFloat("gpuParticleRamp", ss.uniforms[Os.t.ramp]), qs.bindBuffers(this.vertexBuffers, null, Ms), qs.setAlphaMode((0, ds.i)(vs)), qs.drawArraysType(zs.b.MATERIAL_TriangleStripDrawMode, 0, 4, bs), Ms._bindTexture("gpuParticleRecords", null)
        }
        return qs.setAlphaMode(zs.b.ALPHA_DISABLE), bs
      }
      linkPair(ss) {
        this.shader = ss, this.pairFailure = null, this.linkingPair = !0;
        try {
          return this.effect = this.createEffect(ss, ""), this.multiplyEffect = this.createEffect(ss, "#define MULTIPLY_PASS"), this.awaitLink(this.effect), this.awaitLink(this.multiplyEffect), this.pairFailure
        } finally {
          this.linkingPair = !1
        }
      }
      awaitLink(ss) {
        const Ms = ss.getPipelineContext(),
          qs = this.gl();
        qs && null === this.pairFailure && (!Ms || Ms.isParallelCompiled && !Ms.program ? this.warnOnce("asyncProgram", "GPU particles: Babylon made a particle program asynchronously, so a failed link shows only after the first systems are made") : Ms.isParallelCompiled && Ms.program && (qs.getProgramParameter(Ms.program, qs.LINK_STATUS) || this.programFailed(function(ss, Ms, qs) {
          if (ss.isContextLost()) return ks;
          for (const [Ps, as] of [
              ["VERTEX SHADER", Ms.vertexShader],
              ["FRAGMENT SHADER", Ms.fragmentShader]
            ]) {
            const Ms = as && !ss.getShaderParameter(as, ss.COMPILE_STATUS) ? ss.getShaderInfoLog(as) : null;
            if (Ms) return `${Ps} ${Ms}`
          }
          return ss.getProgramInfoLog(qs) || "a program did not link"
        }(qs, Ms, Ms.program))))
      }
      gl() {
        return this.engine._gl
      }
      effectFor(ss) {
        return ss === ds.e ? this.multiplyEffect : this.effect
      }
      createEffect(ss, Ms) {
        return this.engine.createEffect(ss, [], ps, Hs, Ms, void 0, void 0, ((Ms, qs) => {
          var Ps;
          ss === this.shader && this.programFailed(null !== (Ps = this.gl()) && void 0 !== Ps && Ps.isContextLost() ? ks : function(ss) {
            const Ms = ss.split("\n    at ")[0];
            return /^\S*@\S*:\d+:\d+/.test(Ms) ? "a program failed, its log not in this browser's stack" : Ms.replace(/^Error: /, "")
          }(qs))
        }))
      }
      programFailed(ss) {
        this.linkingPair ? this.pairFailure ??= ss : this.fail(ss)
      }
      fail(ss) {
        if (!this.failed) {
          this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${ss}`), this.reportFailure(ss, !1);
          for (const ss of this.mO.DH.slice()) ss instanceof Is && ss.disposeOnStop && ss.dispose()
        }
      }
    }
    var Ls = qs(43349);
    class Ts extends Ls.b {
      createEffect() {
        const ss = super.createEffect(...arguments);
        return As(ss), ls.has(ss) || (ls.add(ss), ss.onCompileObservable.add((() => {
          As(ss)
        }))), ss
      }
    }
    const ls = new WeakSet;

    function As(ss) {
      ss._vertexSourceCodeBeforeMigration = "", ss._fragmentSourceCodeBeforeMigration = ""
    }
    var fs = qs(43739),
      Rs = qs(44585),
      ys = qs(43473),
      Cs = qs(43705),
      es = qs(43696),
      hs = qs(43624),
      Ns = qs(44650),
      us = qs(40529),
      Vs = qs(56527),
      ws = qs(56536),
      rs = qs(56544),
      ms = qs(43646),
      sM = qs(4558),
      MM = qs(40405),
      qM = qs(43849),
      PM = qs(40485),
      aM = qs(40430);

    function YM(ss) {
      if (ss.visibility < 1 || !ss.isVisible || !ss.isEnabled() || ss.metadata[aM.h] || !ss.isReady()) return !0;
      const Ms = ss.iH;
      if (!Ms || 0 === Ms.length) return !0;
      for (let qs = 0; qs < Ms.length; qs++) {
        const Ps = Ms[qs],
          as = Ps.rB();
        if (!as || !as.isReadyForSubMesh(ss, Ps, !1)) return !0
      }
      return !1
    }
    class bM {
      constructor(ss, Ms) {
        this.Wd = ss, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, Ms.onBeforeActiveMeshesEvaluationObservable.add((() => {
          this.armed = !0
        }))
      }
      vX(ss) {
        var Ms;
        const qs = this.armed;
        if (this.armed = !1, this.vis = null, !qs) return !1;
        this.culled = 0;
        const {
          Wd: Ps
        } = this, as = null === (Ms = Ps.uE) || void 0 === Ms ? void 0 : Ms.visibility;
        if (!as || !ss || Ps.OX.dO) return !1;
        if (!(Ps.ZX.CFs[0] >= PM.d)) return !1;
        const Ys = ss.getProjectionMatrix().m;
        if (0 !== Ys[15]) return !1;
        const bs = Ps.Cd,
          gs = ss.globalPosition,
          vs = this.eye;
        return vs[0] = gs.x + bs[0], vs[1] = gs.y + bs[1], vs[2] = gs.z + bs[2], !!as.eyeClear(vs[0], vs[1], vs[2], ss.minZ, Ys, Ps.ZX) && (this.vis = as, this.passable.clear(), this.count = 0, !0)
      }
      see(ss, Ms) {
        const qs = this.count++;
        if (qs === this.cellSlots.length) {
          const ss = new Int32Array(2 * qs);
          ss.set(this.cellSlots), this.cellSlots = ss
        }
        this.cellSlots[qs] = Ms, this.meshes[qs] = ss
      }
      seeThrough(ss) {
        this.passable.add(ss)
      }
      finish(ss, Ms) {
        const {
          vis: qs,
          eye: Ps,
          meshes: as,
          count: Ys,
          cellSlots: bs
        } = this, {
          ZX: gs
        } = this.Wd, [vs, Fs] = gs.CFs, zs = null !== qs && qs.update(Ps[0], Ps[1], Ps[2], gs.gX, vs, Fs, this.passable);
        let Xs = 0;
        for (let ds = 0; ds < Ys; ds++) {
          const Ps = as[ds];
          if (zs) {
            const ss = 3 * bs[ds];
            if (ss >= 0 && !qs.isDrawn(Ms[ss], Ms[ss + 1], Ms[ss + 2])) {
              Xs++;
              continue
            }
          }
          ms.e.prototype.push.call(ss, Ps)
        }
        as.fill(null, 0, Ys), this.count = 0, this.vis = null, this.culled = Xs
      }
    }
    var gM = qs(40477),
      vM = qs(40416),
      FM = qs(43825),
      zM = qs(56547),
      XM = qs(43834),
      dM = qs(43753);
    let oM = 1;
    const BM = new WeakSet;

    function OM() {
      return oM
    }

    function JM() {
      oM = oM >= 1073741823 ? 1 : oM + 1
    }

    function iM(ss) {
      const Ms = ss.metadata;
      if (!Ms || !0 !== Ms[MM.p]) return;
      const qs = Ms[MM.t],
        Ps = null === qs || void 0 === qs ? void 0 : qs._noaStamps;
      if (!qs || !Ps) return;
      const as = qs.entries.indexOf(ss);
      as >= 0 && (Ps[as] = 0)
    }

    function DM(ss) {
      const Ms = ss.iH;
      for (let qs = 0; qs < Ms.length; qs++) {
        const ss = Ms[qs].rB();
        if (ss && !ss.isFrozen) return !1
      }
      for (let qs = 0; qs < Ms.length; qs++) {
        const ss = Ms[qs].rB();
        ss && BM.add(ss)
      }
      return !0
    }
    let tM = !1;
    const GM = new WeakSet;

    function ZM(ss, Ms) {
      const qs = ss[Ms];
      if ("function" !== typeof qs) throw new Error(`terrainDrawState: Babylon has no ${Ms} to hook`);
      return qs
    }

    function UM(ss, Ms, qs, Ps, as) {
      const Ys = qs.ZX.gX,
        bs = new Map;
      let gs = 0;
      const vs = new bM(qs, ss),
        Fs = new gM.c(Ys, ss.hB());
      ! function(ss) {
        if (GM.has(ss) || (GM.add(ss), ss.onContextLostObservable.add(JM), ss.eB.add(JM)), tM) return;
        tM = !0;
        const Ms = zM.c.prototype,
          qs = ZM(Ms, "_markSubMeshesAsDirty");
        Object.assign(Ms, {
          _markSubMeshesAsDirty(ss) {
            qs.call(this, ss), iM(this)
          }
        });
        const Ps = ZM(dM.c.prototype, "_syncParentEnabledState");
        Object.assign(dM.c.prototype, {
          _syncParentEnabledState() {
            Ps.call(this), iM(this)
          }
        });
        const as = ZM(XM.c.prototype, "resetDrawCache");
        XM.c.prototype.resetDrawCache = function(ss, Ms) {
          as.call(this, ss, Ms), iM(this.getMesh())
        };
        const Ys = FM.b.prototype,
          bs = ZM(Ys, "markDirty");
        Ys.markDirty = function(ss) {
          bs.call(this, ss), BM.has(this) && JM()
        };
        const gs = ZM(Ys, "_markAllSubMeshesAsDirty");
        Object.assign(Ys, {
          _markAllSubMeshesAsDirty(ss) {
            gs.call(this, ss), BM.has(this) && JM()
          }
        })
      }(ss.hB());
      let zs = new Float64Array(384),
        Xs = new Int32Array(64),
        ds = new Uint8Array(64),
        os = new Float64Array(64),
        Bs = new Int32Array(192),
        Os = 0;
      const is = [],
        Ds = new Float64Array(24),
        ts = () => {
          const ss = is.pop();
          return void 0 !== ss ? (Xs[ss] = 0, ss) : (Os === Xs.length && (zs = QM(zs, new Float64Array(2 * zs.length)), Xs = QM(Xs, new Int32Array(2 * Xs.length)), ds = QM(ds, new Uint8Array(2 * ds.length)), os = QM(os, new Float64Array(2 * os.length)), Bs = QM(Bs, new Int32Array(2 * Bs.length))), Os++)
        },
        Gs = ss => {
          const Ms = 6 * ss._noaSlot,
            qs = ss.rFs[0],
            Ps = ss.rFs[1];
          zs[Ms] = qs.x, zs[Ms + 1] = qs.y, zs[Ms + 2] = qs.z, zs[Ms + 3] = Ps.x, zs[Ms + 4] = Ps.y, zs[Ms + 5] = Ps.z
        },
        Zs = (ss, Ms, qs) => {
          if (!qs) return vs.see(ss, -1), !1;
          const Ps = YM(ss);
          return Ps && vs.seeThrough(os[Ms]), vs.see(ss, Ms), !Ps
        };
      let Us = -1;
      return ss.getActiveMeshCandidates = () => {
        const qs = ss.frustumPlanes,
          Ps = Ms._selectionContent;
        Ps.reset(), (qs => {
          const Ps = ss.frustumPlanes;
          gs = gs + 1 | 0 || 1;
          const as = Ms.blocks,
            Ys = vs.vX(ss.activeCamera),
            bs = Ys && !0;
          if (bs) {
            const Ms = ss.hB().currentRenderPassId;
            Ms !== Us && (Us = Ms, JM())
          }
          const Fs = OM(),
            os = bs && !1;
          as.length > 0 && function(ss, Ms) {
            for (let qs = 0; qs < 6; qs++) {
              const Ps = ss[qs],
                as = Ps.normal;
              Ms[4 * qs] = as.x, Ms[4 * qs + 1] = as.y, Ms[4 * qs + 2] = as.z, Ms[4 * qs + 3] = Ps.d
            }
          }(Ps, Ds);
          const Os = zs,
            is = Xs,
            ts = ds;
          for (let ss = 0; ss < as.length; ss++) {
            const Ms = as[ss];
            if (!qM.b.IsInFrustum(Ms.rFs, Ps)) continue;
            const zs = Ms.entries;
            {
              const ss = Ms._noaSlots,
                Ps = Ms._noaStamps,
                as = Ms._noaTerrain;
              for (let Ms = 0; Ms < zs.length; Ms++) {
                const Xs = ss[Ms];
                if (is[Xs] !== gs && (is[Xs] = gs, ts[Xs] = WM(Os, 6 * Xs, Ds) ? 1 : 0), 0 === ts[Xs]) continue;
                const ds = zs[Ms];
                if (bs && Ps[Ms] === Fs) os && 1 === as[Ms] && YM(ds) && 0, vs.see(ds, 1 === as[Ms] ? Xs : -1);
                else if (bs) {
                  Ps[Ms] = Fs;
                  const ss = !0 === ds.metadata[vM.j];
                  as[Ms] = ss ? 1 : 0;
                  const qs = Zs(ds, Xs, ss);
                  !ss || qs && DM(ds) || (Ps[Ms] = 0)
                } else Ys ? Zs(ds, Xs, !0 === ds.metadata[vM.j]) : ms.e.prototype.push.call(qs, ds)
              }
              continue
            }
          }
          Ys && vs.finish(qs, Bs)
        })(Ps), Fs.apply(Ps, ss.activeCamera);
        const Ys = Ms.wFs;
        for (let ss = 0; ss < Ys.length; ss++) {
          const Ms = Ys[ss];
          Ms.isEnabled() && ms.e.prototype.push.call(Ps, Ms)
        }
        return as(Ps, qs), Ps
      }, {
        jFs: () => vs.culled,
        Vbs: (ss, Ms) => {
          const as = Math.floor(Ms[0] / Ys),
            gs = Math.floor(Ms[1] / Ys),
            vs = Math.floor(Ms[2] / Ys),
            Fs = `${as}|${gs}|${vs}`;
          let zs = bs.get(Fs);
          if (!zs) {
            const ss = [0, 0, 0];
            qs.Tas([as * Ys - 1, gs * Ys - 1, vs * Ys - 1], null, ss), zs = Object.assign(Ps(ss, Ys + 2), {
              mFs: Fs,
              szs: 0,
              _selectionId: 0,
              _inFrustum: !1,
              _noaSlot: ts()
            }), Gs(zs), os[zs._noaSlot] = (0, sM.l)(as, gs, vs), Bs[3 * zs._noaSlot] = as, Bs[3 * zs._noaSlot + 1] = gs, Bs[3 * zs._noaSlot + 2] = vs, bs.set(Fs, zs)
          }
          zs.szs++, ss.metadata[MM.x] = zs
        },
        tV: ss => {
          const Ms = ss.metadata[MM.x];
          Ms && (Ms.szs--, Ms.szs <= 0 && (bs.delete(Ms.mFs), is.push(Ms._noaSlot)), ss.metadata[MM.x] = null)
        },
        VFs: (ss, Ms) => {
          const qs = ss,
            Ps = Ms.metadata[MM.x];
          (qs._noaSlots ??= []).push(Ps._noaSlot), (qs._noaStamps ??= []).push(0), (qs._noaTerrain ??= []).push(0), qs.entries.push(Ms)
        },
        removeEntry: (ss, Ms) => {
          const qs = ss,
            Ps = qs.entries,
            as = Ps.indexOf(Ms);
          if (as < 0) return;
          const Ys = qs._noaSlots,
            bs = qs._noaStamps,
            gs = qs._noaTerrain,
            vs = Ps.length - 1;
          Ps[as] = Ps[vs], Ys[as] = Ys[vs], bs[as] = bs[vs], gs[as] = gs[vs], Ps.pop(), Ys.pop(), bs.pop(), gs.pop()
        },
        oPs: ss => {
          for (const Ms of bs.values()) {
            Ms.yFs.Mzs(ss), Ms.RFs.Mzs(ss);
            for (const qs of Ms.rFs) qs.Mzs(ss);
            Gs(Ms)
          }
        }
      }
    }

    function QM(ss, Ms) {
      return Ms.set(ss), Ms
    }

    function WM(ss, Ms, qs) {
      const Ps = ss[Ms],
        as = ss[Ms + 1],
        Ys = ss[Ms + 2],
        bs = ss[Ms + 3],
        gs = ss[Ms + 4],
        vs = ss[Ms + 5];
      for (let Fs = 0; Fs < 24; Fs += 4) {
        const ss = qs[Fs],
          Ms = qs[Fs + 1],
          zs = qs[Fs + 2];
        if (!(ss * (ss >= 0 ? bs : Ps) + Ms * (Ms >= 0 ? gs : as) + zs * (zs >= 0 ? vs : Ys) + qs[Fs + 3] >= 0)) return !1
      }
      return !0
    }
    var EM = qs(40813);
    class cM {
      constructor(ss, Ms) {
        var qs = ss.mO;
        qs.Ebs(new rs.d(qs));
        var Ps = new Vs.d(vs);
        qs.Pzs = Ps, Ps.blocks = [];
        var as, Ys = {},
          gs = [];
        this.textPlanes = gs, this.jFs = () => as.jFs(), this.oPs = ss => {
          zs(Ps, ss), as.oPs(ss)
        }, this.Vbs = (Ms, qs, bs) => {
          if (!Ms.metadata) throw new Error("Mesh should have mesh.metadata property");
          if (!Ms.metadata[MM.t] && !Ms.metadata[MM.m]) {
            if (!qs) {
              var vs = Ps.wFs;
              if (Ms.metadata[MM.F] && !Ms.parent) {
                vs = gs;
                var zs = Ms.mw().Yzs;
                Ms.metadata[MM.J] = zs.center.length() + zs.radius, Ms.NB = !0
              }
              return vs.push(Ms), Ms.metadata[MM.h] = vs, void(Ms.metadata[MM.m] = !0)
            }
            var ds = Math.floor(bs[0] / Fs),
              os = Math.floor(bs[1] / Fs),
              Bs = Math.floor(bs[2] / Fs),
              Os = ds + "|" + os + "|" + Bs,
              is = Ys[Os];
            if (!is) {
              var Ds = [ds * Fs, os * Fs, Bs * Fs],
                ts = [0, 0, 0];
              ss.Wd.Tas(Ds, null, ts), is = Xs(ts, Fs), Ps.blocks.push(is), Ys[Os] = is, is.mFs = Os
            }
            as.Vbs(Ms, bs), as.VFs(is, Ms), is.szs = (is.szs || 0) + 1, Ms.metadata[MM.t] = is, Ms.metadata[MM.p] = !0, Ms.NB = !0
          }
        }, this.tV = ss => {
          if (ss.metadata) {
            ss.metadata[MM.m] && ((0, sM.n)(ss.metadata[MM.h], ss), ss.metadata[MM.m] = !1), ss.metadata[MM.h] === gs && (ss.NB = !1), ss.metadata[MM.h] = void 0, ss.metadata[MM.J] = void 0;
            var Ms = ss.metadata[MM.t];
            Ms && Ms.entries && (ss.metadata[MM.p] && as.removeEntry(Ms, ss), Ms.szs--, Ms.szs <= 0 && (delete Ys[Ms.mFs], (0, sM.n)(Ps.blocks, Ms))), as.tV(ss), ss.metadata[MM.t] = null, ss.metadata[MM.p] = !1
          }
        }, this.Nqs = function(ss) {
          let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (ss.metadata[MM.t]) {
            if (ss.metadata[MM.p] === Ms) return;
            var qs = ss.metadata[MM.t];
            qs && qs.entries && (Ms ? as.VFs(qs, ss) : as.removeEntry(qs, ss)), ss.metadata[MM.p] = Ms
          } else {
            if (ss.metadata[MM.m] === Ms) return;
            var Ys = ss.metadata[MM.h] || Ps.wFs;
            Ms ? Ys.push(ss) : (0, sM.n)(Ys, ss), ss.metadata[MM.m] = Ms
          }
        };
        var vs = () => {},
          Fs = Ms * ss.Wd.ZX.gX,
          zs = (ss, Ms) => {
            ss.blocks.forEach((ss => {
              ss.yFs.Mzs(Ms), ss.RFs.Mzs(Ms), ss.rFs.forEach((ss => ss.Mzs(Ms))), ss.blocks && zs(ss, Ms)
            }))
          },
          Xs = (ss, Ms) => {
            var qs = new bs.uB(ss[0], ss[1], ss[2]),
              Ps = new bs.uB(ss[0] + Ms, ss[1] + Ms, ss[2] + Ms);
            return new ws.b(qs, Ps, void 0, void 0, void 0, vs)
          };
        as = UM(qs, Ps, ss.Wd, Xs, ((ss, Ms) => {
          for (var qs = 0; qs < gs.length; qs++) {
            var Ps = gs[qs];
            Ps.isEnabled(!1) && ((0, EM.c)(Ps, Ms) && ms.e.prototype.push.call(ss, Ps))
          }
        }))
      }
    }

    function SM(ss) {
      const {
        holderPosition: Ms,
        holderRotation: qs,
        cMs: Ps,
        fov: as,
        near: Ys,
        far: bs
      } = ss.model.EMs, gs = ss.dzs;
      gs.position.BPs(Ms[0], Ms[1], Ms[2]), gs.rotation.BPs(qs[0], qs[1], qs[2]);
      const vs = ss.camera;
      vs.position.BPs(Ps[0], Ps[1], Ps[2]), vs.fov = as, vs.minZ = Ys, vs.maxZ = bs
    }

    function pM(ss) {
      const Ms = ss.hB(),
        qs = Ms,
        Ps = qs._gl;
      if (!Ps || qs.tO < 2 || Ms.wbs || Ps.getParameter(Ps.DEPTH_BITS) < 24) return !1;
      const as = ss._renderingManager,
        Ys = as.getRenderingGroup(-1),
        bs = as.getRenderingGroup(0),
        gs = Cs.e.prototype.render;
      return Ys.render = function(ss, Ms, qs, Ps, as, Ys, vs, Fs, zs) {
        (ss || bs._empty) && gs.call(this, ss, Ms, qs, Ps, as, Ys, vs, Fs, zs)
      }, bs.render = function(ss, qs, as, bs) {
        let vs = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Fs = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Xs = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          ds = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          os = arguments.length > 8 ? arguments[8] : void 0;
        ss ? gs.call(this, ss, qs, as, bs, vs, Fs, Xs, ds, os) : (Ms.setAlphaMode(zs.b.ALPHA_DISABLE), gs.call(this, null, !1, !1, bs, vs, Fs, Xs, !1), Ys._empty || (Ps.depthRange(1, 1), gs.call(Ys, null, qs, as, bs, vs, Fs, Xs, ds, os), Ps.depthRange(0, 1)), gs.call(this, null, qs, as, bs, !1, !1, !1, ds, os))
      }, !0
    }

    function HM(ss, Ms) {
      return [Ms, us.d].map(((Ms, qs) => {
        const Ps = new as.d("light", bs.uB.FromArray(Ms), ss);
        return Ps.diffuse = Ys.Color3.FromArray([1, 1, 1]), Ps.specular = Ys.Color3.FromArray([1, 1, 1]), Ps.intensity = us.b[qs], Ps
      }))
    }
    class KM extends vs.c {
      constructor() {
        super(...arguments), this.heldTexture = null
      }
      get texture() {
        return this.heldTexture
      }
      set texture(ss) {
        var Ms;
        this.heldTexture = ss, this.particleTexture = null !== (Ms = null === ss || void 0 === ss ? void 0 : ss.mirror) && void 0 !== Ms ? Ms : null
      }
      isEmitting() {
        return this.isStarted() && !this._stopped
      }
      dispose() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        ss && (this.particleTexture = null, (0, Fs.C)(this.heldTexture), this.heldTexture = null), super.dispose(ss, Ms, qs)
      }
    }

    function nM(ss, Ms, qs, Ps) {
      return Ms && !Ms.failed ? Ms.VV(qs, Ps) : new KM(qs, Ps, ss)
    }
    const IM = new WeakMap;

    function kM(ss, Ms, qs) {
      var Ps;
      let as = null !== (Ps = IM.get(ss)) && void 0 !== Ps ? Ps : null;
      return !as && ss.hB().tO >= 2 && (as = new xs(ss, (Ms => {
        console.error(`Particle programs failed in scene ${ss.uid}: ${Ms}`)
      })), IM.set(ss, as)), nM(ss, as, Ms, qs)
    }
    const xM = Ps.e.Zero();
    const LM = {
      rYs: function(ss, Ms) {
        return new Ts(ss, Ms.pC, {
          preserveDrawingBuffer: Ms.preserveDrawingBuffer,
          powerPreference: "high-performance",
          alpha: !1,
          stencil: !1
        })
      },
      Ozs: function(ss, Ms) {
        ! function(ss, Ms, qs) {
          const Ps = new hs.e(ss.engine);
          ss.mO = Ps, Ps.detachControl(), Ps.autoClear = !1, es.c.MIN_RENDERINGGROUPS = -1;
          for (let Ys = es.c.MIN_RENDERINGGROUPS; Ys <= 1; Ys++) Ps.setRenderingOrder(Ys, Cs.e.PainterSortCompare, Cs.e.PainterSortCompare, Cs.e.PainterSortCompare);
          Ps.setRenderingAutoClearDepthStencil(0, !1), ys.d.Enabled = !1, ss.Fzs = new cM(ss, Math.round(Ms.zzs)), ss.dzs = new Rs.d("camHolder", Ps), ss.camera = new fs.d("camera", new bs.uB(0, 0, 0), Ps), ss.camera.parent = ss.dzs, SM(ss), (0, us.f)(ss, ((ss, Ms, qs) => (0, Ns.h)(Ms, qs, ss.mO))), Ps.clearColor = Ys.c.FromArray(Ms.clearColor), Ps.ambientColor = Ys.Color3.FromArray(Ms.ambientColor);
          const as = qs(Ps, Ms.Bzs);
          Ps.onNewLightAddedObservable.add((ss => {
            as.some((Ms => Ms === ss)) || console.error(`Light "${ss.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
          })), Ps.skipPointerMovePicking = !0
        }(ss, Ms, HM), pM(ss.mO)
      },
      Xzs: SM,
      setBabylonFog: function(ss, Ms, qs, Ps) {
        const as = ss.mO;
        as.fogMode = 3, as.fogStart = Ms, as.fogEnd = qs, as.fogColor.set(Ps[0], Ps[1], Ps[2])
      },
      izs: function(ss, Ms, qs) {
        return ss.engine.tO >= 2 && !ss.Dzs && (ss.Dzs = new xs(ss.mO, ss.Zzs)), nM(ss.mO, ss.Dzs, Ms, qs)
      },
      Qzs: function(ss, Ms) {
        ss.mO.DH.forEach((qs => {
          if (qs instanceof Is) return void qs.oPs(Ms, ss.Wd.Cd);
          const Ps = qs;
          if (Ps.emitter.getConnectedParticleSystems)
            for (const ss of Ps._particles) ss.position.set(ss.position.x - Ms[0], ss.position.y - Ms[1], ss.position.z - Ms[2]);
          else {
            if (!Ps.worldOffset) throw new Error("Particle system has no world offset");
            Ps.worldOffset.x = -ss.Wd.Cd[0], Ps.worldOffset.y = -ss.Wd.Cd[1], Ps.worldOffset.z = -ss.Wd.Cd[2]
          }
        }))
      },
      linesFromArrays: function(ss, Ms, qs) {
        const Ps = new gs.c(Ms, ss.mO, null, void 0, void 0, !1);
        return (0, Ns.f)(Ms, qs, ss.mO, Ps), Ps
      },
      sJ: iM,
      Uzs: function(ss, Ms) {
        return xM.origin.uL(Ms.origin), xM.direction.uL(Ms.direction), xM.length = Ms.length, xM.epsilon = Ms.epsilon, xM.Uzs(ss, !1, void 0, !1, void 0, !0).pickedPoint
      }
    }
  },
  44612: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Cs,
      e: () => Gs,
      h: () => rs
    });
    var Ps = qs(43793),
      as = qs(44620),
      Ys = qs(44655),
      bs = qs(44622),
      gs = qs(40862),
      vs = qs(40868),
      Fs = qs(40877),
      zs = qs(40880),
      Xs = qs(40296),
      ds = qs(40253),
      os = qs(40260),
      Bs = qs(44628),
      Os = qs(40229),
      is = qs(40248),
      Ds = qs(40215);

    function ts(ss, Ms) {
      return Object.assign((function(ss, qs, Ps, as) {
        return Ms(this.featureState, ss, qs, Ps, as)
      }), {
        jz: ss
      })
    }

    function Gs(ss) {
      const Ms = class extends Bs.b {
          constructor(Ms, qs) {
            const Ps = (0, is.eb)(Ms),
              as = Ps && (0, is.x)(Ps, ss.name);
            for (var Ys = arguments.length, bs = new Array(Ys > 2 ? Ys - 2 : 0), gs = 2; gs < Ys; gs++) bs[gs - 2] = arguments[gs];
            super(Ms, ss.name, ss.priority, as ? as.defines : ss.defines(...bs), !1), this.featureState = void 0, this.featureState = qs, this._pluginManager._addPlugin(this), this._enable(!0), (0, is.y)(this._material, ss, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return ss.className
          }
          isCompatible(ss) {
            return ss === Ds.e.GLSL || ss === Ds.e.WGSL
          }
        },
        qs = (0, Os.f)(ss);
      for (const [Ps, as] of Object.entries(Os.b)) {
        const Ys = ss[Ps];
        if (Ys) {
          const ss = qs[Ps];
          Object.defineProperty(Ms.prototype, as, {
            value: ts(Ys, ss),
            writable: !0,
            configurable: !0
          })
        }
      }
      return Ms
    }
    class Zs extends(Gs(gs.b)) {}
    var Us = qs(43349),
      Qs = qs(44631),
      Ws = qs(44635);

    function Es(ss, Ms, qs) {
      return (0, Ws.h)(qs, Ms.urls, (() => async function(ss, Ms, qs) {
        const {
          width: Ps
        } = ss[0].getSize(), as = ss.map(((ss, qs) => {
          var as;
          const Ys = Math.round(ss.getSize().height / Ps),
            bs = null === Ms || void 0 === Ms ? void 0 : Ms[qs];
          return {
            pixels: bs && bs.byteLength === Ps * Ps * Ys * 4 ? bs : null !== (as = cs.get(ss.getInternalTexture())) && void 0 !== as ? as : ss._readPixelsSync(),
            layers: Ys
          }
        })), Ys = Math.min(qs.hB().getCaps().texture2DArrayMaxLayerCount, 256), gs = (0, Ws.d)(as, Ps, Ys).map((ss => {
          let {
            pixels: Ms,
            layers: as
          } = ss;
          return {
            atlas: new Qs.e(Ms, Ps, Ps, as, Us.b.TEXTUREFORMAT_RGBA, qs, !0, !1, bs.e.NEAREST_NEAREST_MIPLINEAR),
            layers: as
          }
        }));
        return ss.forEach(((ss, Ms) => {
          const Ps = ss.getInternalTexture();
          cs.has(Ps) || (! function(ss, Ms) {
            const qs = Ms.createRawTexture(new Uint8Array(4), 1, 1, Us.b.TEXTUREFORMAT_RGBA, !1, !1, bs.e.NEAREST_SAMPLINGMODE);
            ss._hardwareTexture.release(), Ms.unbindAllTextures(), qs._swapAndDie(ss, !1)
          }(Ps, qs.hB()), cs.set(Ps, as[Ms].pixels))
        })), gs
      }(ss, Ms.pixels, qs)))
    }
    const cs = new WeakMap;
    var Ss = qs(40883);
    class ps extends(Gs(vs.l)) {
      constructor(ss, Ms) {
        super(ss, Ms), this.loaded = new Set, this.mirrors = void 0, this.mirrors = Ms.textures.map((ss => ss.mirror)), Ms.useWebGL2 && !Ms.imagesPerAtlas.length && Ms.textureAtlases.splice(0, Ms.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((ss, Ms) => {
          ss.onLoadObservable.add((ss => {
            this.setTextureArrayData(ss, Ms).catch((ss => {
              console.error(`Failed to build the texture arrays, at atlas ${Ms}`, ss)
            }))
          }))
        })), (0, Ss.l)(Ms, ss.shaderLanguage)
      }
      async setTextureArrayData(ss, Ms) {
        const qs = this.featureState,
          {
            width: Ps,
            height: as
          } = ss.getSize(),
          Ys = this._material.shaderLanguage;
        if (!qs.useWebGL2) return void(0, Ss.g)(this._material, qs, Ms, Ps, Math.round(as / Ps), Ys);
        if (this.loaded.add(Ms), this.loaded.size < this.mirrors.length) return;
        const bs = await Es(this.mirrors, qs.sources, this._material.kN());
        (0, Ss.d)(this._material, qs, bs, Ps, Ys)
      }
    }
    var Hs = qs(44641),
      Ks = qs(43846),
      ns = qs(40063),
      Is = qs(44644),
      ks = qs(43956),
      xs = qs(43834),
      Ls = qs(44585),
      Ts = qs(40509),
      ls = qs(44650);
    class As extends Hs.e {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const fs = {
      Mesh: Is.e,
      TransformNode: Ls.d,
      hz: Hs.e,
      VertexBuffer: Hs.i,
      BoundingInfo: Ks.d,
      uB: ns.uB,
      ArenaBuffer: As,
      SubMesh: xs.c,
      VertexData: ks.e,
      MirroredGeometry: ls.d,
      meshFromArrays: ls.f,
      plainMeshFromArrays: ls.h
    };
    (0, Ts.h)(fs);
    var Rs = qs(40341);
    class ys extends(Gs(zs.i)) {
      constructor(ss, Ms) {
        if (super(ss, Ms), ss instanceof Ps.StandardMaterial && Ms.dirLightCount > 0) {
          const Ms = ss,
            qs = Ms._blockDirtyMechanism;
          Ms._blockDirtyMechanism = !0, ss.disableLighting = !0, Ms._blockDirtyMechanism = qs;
          const Ps = (0, is.eb)(ss);
          Ps && (Ps.disableLighting = !0, (0, is.bb)(Ps))
        }(0, Rs.h)(ss)
      }
      dispose(ss) {
        (0, Rs.i)(this._material), super.dispose(ss)
      }
    }

    function Cs(ss, Ms) {
      if (!(Ms instanceof Ps.StandardMaterial) || Ms.specularTexture) return;
      const {
        r: qs,
        g: as,
        b: Ys
      } = Ms.specularColor;
      0 === qs && 0 === as && 0 === Ys && (ss.SPECULARTERM = !1)
    }(0, zs.f)({
      disableUnusedSpecularTerm: Cs
    });
    var es = qs(40267),
      hs = qs(40519);
    const Ns = new RegExp(`^#define ${Fs.b}\\s*$`, "m");
    class us extends(Gs(Fs.i)) {
      constructor(ss, Ms) {
        super(ss, Ms), this.kB = !1, Ms.ditherOnlyWhileFading && (hs.c.add(ss), this.prewarmDitherTwins(ss))
      }
      prewarmDitherTwins(ss) {
        const Ms = new WeakSet;
        ss.onEffectCreatedObservable.add((qs => {
          let {
            effect: Ps,
            subMesh: as
          } = qs;
          if (this.featureState.prewarmingDither || Ms.has(Ps)) return;
          Ms.add(Ps);
          const Ys = null === as || void 0 === as ? void 0 : as.getMesh();
          Ys && !Ns.test(Ps.defines) && ss.kN().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(Ys) || Ms.delete(Ps)
          }))
        }))
      }
      prewarmDither(ss) {
        if (this.kB || ss.WK()) return !1;
        const Ms = new xs.c(0, 0, 0, 0, 0, ss, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(ss, Ms)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== Ms.effect
      }
      dispose(ss) {
        this.kB = !0, super.dispose(ss)
      }
    }
    class Vs extends(Gs(Xs.d)) {}
    const ws = new Map;

    function rs(ss, Ms) {
      ws.set(ss, Ms)
    }
    rs(gs.b, Zs), rs(vs.l, ps), rs(Fs.i, us), rs(zs.i, ys), rs(Xs.d, Vs), (0, ds.c)({
      create: (ss, Ms) => {
        const qs = new Ps.StandardMaterial(ss.name, Ms);
        return (0, es.s)(ss, qs), qs.detailMap._pluginDefineNames
      },
      write: (ss, Ms, qs) => {
        (0, es.P)(ss.mirror, Ms, qs)
      },
      addFeature: (ss, Ms, qs) => {
        const Ps = ws.get(Ms.feature);
        if (!Ps) throw new Error(`${Ms.feature.name} has no plugin class (registerPluginClass)`);
        new Ps(ss.mirror, Ms.state, ...qs)
      },
      texture: (ss, Ms, qs) => {
        let {
          url: Ps,
          noMipmap: as,
          invertY: Ys,
          samplingMode: gs,
          data: vs,
          sets: Fs
        } = qs;
        if (!vs) {
          const qs = new bs.e(Ps, Ms, as, Ys, gs);
          return Object.assign(qs, Fs), void(0, os.K)(ss, qs)
        }
        const zs = {},
          Xs = new Promise(((ss, Ms) => {
            zs.onLoad = ss, zs.onError = (ss, qs) => {
              Ms(new Error(`${vs.context}: ${(null===qs||void 0===qs?void 0:qs.message)||ss||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: ds,
            bytes: Bs,
            label: Os
          } = vs,
          is = {
            noMipmap: as,
            invertY: !1,
            samplingMode: gs,
            ...zs,
            mimeType: ds,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          Ds = new bs.e(null, Ms, is);
        es.u.set(Ds, Xs), Object.assign(Ds, Fs), Ds.updateURL(Ps, Bs);
        const ts = Ds.getInternalTexture();
        ts && (ts.label = Os), ss.uvSet = Ds.coordinatesIndex, ss.matrix.set((0, es.M)(Ds)), (0, os.K)(ss, Ds)
      },
      cube: (ss, Ms, qs) => {
        let {
          rootUrl: Ps,
          files: Ys,
          noMipmap: gs,
          luminance: vs
        } = qs;
        const {
          samplingMode: Fs
        } = ss.sampler, zs = Fs === (0, os.B)(gs) ? null : () => {
          (0, es.K)(Xs, Fs)
        }, Xs = new as.e(Ps, Ms, null, gs, Ys, zs, null, (0, os.A)(vs));
        Xs.coordinatesMode = bs.e.SKYBOX_MODE, (0, os.K)(ss, Xs)
      },
      canvas: (ss, Ms, qs) => {
        let {
          width: Ps,
          height: as,
          mipmaps: gs,
          samplingMode: vs,
          hasAlpha: Fs = !1,
          wrap: zs = bs.e.CLAMP_ADDRESSMODE
        } = qs;
        const Xs = new Ys.c(Ms, {
          width: Ps,
          height: as
        }, ss, gs, vs);
        Xs.hasAlpha = Fs, Xs.wrapU = zs, Xs.wrapV = zs;
        const ds = (0, es.z)(Xs);
        return (0, es.A)(ds, Xs), ds
      }
    })
  },
  44650: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => zs,
      f: () => Xs,
      h: () => ds
    });
    var Ps = qs(44641),
      as = qs(43604),
      Ys = qs(43846),
      bs = qs(43961),
      gs = qs(44644),
      vs = qs(43956),
      Fs = qs(40394);
    class zs extends bs.e {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (ss, Ms) => {
          this.releaseUnlessInstanced(Ms)
        }, this.onLinked = null
      }
      link(ss) {
        var Ms;
        (0, Fs.f)(ss), this.model = ss, null === (Ms = this.onLinked) || void 0 === Ms || Ms.call(this, ss)
      }
      relink() {
        this.release();
        const ss = [];
        for (const as of Object.values(this._vertexBuffers))
          if (!as.getIsInstanced()) {
            const {
              byteOffset: Ms,
              byteStride: qs,
              type: Ps,
              normalized: Ys
            } = as;
            ss.push({
              kind: as.getKind(),
              data: as.getData(),
              offset: Ms,
              stride: qs,
              components: as.getSize(),
              glType: Ps,
              isNormalized: Ys
            })
          } const Ms = this._indices.length ? this._indices : null,
          {
            minimum: qs,
            maximum: Ps
          } = this.extend;
        this.link(new Fs.c(ss, Ms, this.getTotalVertices(), new Float64Array(qs.mbs()), new Float64Array(Ps.mbs())))
      }
      copy(ss) {
        if (!this.model) return super.copy(ss);
        const Ms = new zs(ss, this.kN()),
          qs = this.Mgs(void 0, !0);
        qs && Ms.setIndices(qs);
        let bs = !1;
        for (const Ys in this._vertexBuffers) {
          const ss = this._vertexBuffers[Ys],
            qs = ss.getData();
          if (!qs) continue;
          const gs = ss.getSize(),
            {
              type: vs,
              byteOffset: Fs,
              byteStride: zs,
              normalized: Xs
            } = ss;
          bs ||= ss.isUpdatable();
          const ds = ss.getIsInstanced() ? (qs instanceof Array ? 4 * qs.length : qs.byteLength) / zs : this.getTotalVertices(),
            os = (0, as.r)(qs, gs, vs, Fs, zs, ds, !0),
            Bs = {
              updatable: ss.isUpdatable(),
              stride: gs,
              type: vs,
              normalized: Xs,
              takeBufferOwnership: !0,
              instanced: ss.getIsInstanced()
            };
          Ms.setVerticesBuffer(new Ps.i(this.hB(), os, Ys, Bs), ds)
        }
        return Ms._updatable = bs, Ms._boundingInfo = new Ys.d(this.extend.minimum, this.extend.maximum), Ms.relink(), Ms
      }
      static mergeMeshes(ss, Ms, qs, Ps, as, Ys) {
        const vs = ss[0].kN(),
          Fs = new gs.e(ss[0].name + "_merged", vs),
          Xs = new zs(bs.e.RandomId(), vs, void 0, !1, Fs);
        try {
          if (!gs.e.MergeMeshes(ss, Ms, qs, Fs, as, Ys)) return Fs.dispose(), null
        } catch (ds) {
          throw Fs.dispose(), ds
        }
        return Xs.relink(), Fs
      }
      removeVerticesData(ss) {
        this.releaseUnlessInstanced(ss), super.removeVerticesData(ss)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(ss) {
        var Ms;
        ss && null !== (Ms = this.getVertexBuffer(ss)) && void 0 !== Ms && Ms.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, Fs.p)(this.model), this.model = null)
      }
    }

    function Xs(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new gs.e(ss, qs);
      const as = (0, Fs.e)(Ms),
        {
          positions: Ys,
          normals: Xs,
          uvs: ds,
          indices: os,
          named: Bs = {}
        } = Ms,
        Os = new vs.e;
      Os.positions = Ys, Os.normals = null !== Xs && void 0 !== Xs ? Xs : null, Os.uvs = null !== ds && void 0 !== ds ? ds : null, Os.indices = os;
      const is = new zs(bs.e.RandomId(), qs, Os, !1, Ps);
      for (const {
          kind: bs,
          components: gs
        }
        of as.vertexAttributes) bs in Bs && Ps.setVerticesData(bs, Bs[bs], !1, gs);
      return is.link(as), Ps
    }

    function ds(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const as = new gs.e(ss, qs),
        {
          positions: Ys,
          normals: bs,
          uvs: Fs,
          indices: zs
        } = Ms;
      return Object.assign(new vs.e, {
        positions: Ys,
        normals: bs,
        uvs: Fs,
        indices: zs
      }).applyToMesh(as, Ps), as
    }
  },
  41813: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ps,
      e: () => bs,
      g: () => Ys,
      k: () => as,
      n: () => gs,
      o: () => Fs,
      s: () => zs,
      t: () => vs
    });
    const Ps = 16,
      as = 256,
      Ys = {
        position: 0,
        time: 3,
        direction: 4,
        lifeTime: 7,
        size: 8,
        seed: 9,
        colour: 12
      },
      bs = 16,
      gs = 256,
      vs = {
        gravity: 0,
        colorCount: 3,
        colorDead: 4,
        velocityCount: 8,
        remapCount: 9,
        ramp: 10,
        colorPositions: 12,
        color1: 12 + Ps,
        color2: 12 + 5 * Ps,
        WJ: 12 + 9 * Ps,
        remap: 12 + 13 * Ps
      },
      Fs = 12 + 17 * Ps,
      zs = [vs.colorCount, vs.velocityCount, vs.remapCount, vs.ramp]
  },
  41806: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => is,
      h: () => Gs
    });
    var Ps = qs(40101),
      as = qs(40063),
      Ys = qs(40260),
      bs = qs(41813);
    class gs {
      constructor(ss) {
        this.capacity = ss, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
        const Ms = Math.max(1, ss);
        this.records = new Float32Array(Ms * bs.e), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(Ms).fill(-1 / 0)
      }
      restart() {
        this.cursor = 0, this.highWater = 0
      }
      clear() {
        this.deaths.fill(-1 / 0), this.restart(), this.uploadFrom = -1, this.wrapTo = 0
      }
      freeSlot(ss) {
        const Ms = this.capacity;
        for (let qs = 0; qs < Ms; qs++) {
          const qs = this.cursor;
          if (this.cursor = qs + 1 === Ms ? 0 : qs + 1, this.deaths[qs] <= ss) return qs
        }
        return -1
      }
      written(ss, Ms) {
        this.deaths[ss] = Ms, ss >= this.highWater && (this.highWater = ss + 1), this.uploadFrom < 0 ? (this.uploadFrom = ss, this.uploadTo = ss + 1) : ss >= this.uploadFrom && 0 === this.wrapTo ? this.uploadTo = Math.max(this.uploadTo, ss + 1) : this.wrapTo = Math.max(this.wrapTo, ss + 1)
      }
      shiftTimes(ss) {
        const Ms = this.records,
          qs = this.highWater * bs.e;
        for (let Ps = bs.g.time; Ps < qs; Ps += bs.e) Ms[Ps] -= ss;
        this.highWater > 0 && (this.uploadFrom = 0, this.uploadTo = this.highWater, this.wrapTo = 0)
      }
      takeUploads(ss) {
        this.uploadFrom >= 0 && (ss(this.uploadFrom, this.uploadTo), this.wrapTo > 0 && ss(0, this.wrapTo)), this.uploadFrom = -1, this.wrapTo = 0
      }
      liveCount(ss) {
        let Ms = 0;
        for (let qs = 0; qs < this.highWater; qs++) this.deaths[qs] > ss && Ms++;
        return Ms
      }
      drawCount() {
        return this.highWater
      }
      drawStart() {
        return this.cursor < this.highWater ? this.cursor : 0
      }
    }
    var vs = qs(40192),
      Fs = qs(41815),
      zs = qs(41820),
      Xs = qs(41822);
    class ds {
      constructor() {
        this.particleEmitterType = new zs.c, this.texture = null, this.blendMode = Xs.g, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = .01, this.gravity = as.uB.Zero(), this.worldOffset = new as.uB(0, 0, 0), this.color1 = new vs.c(1, 1, 1, 1), this.color2 = new vs.c(1, 1, 1, 1), this.colorDead = new vs.c(0, 0, 0, 1), this.useRampGradients = !1, this.disposeOnStop = !1, this.colorGradients = null, this.velocityGradients = null, this.colorRemapGradients = null, this.rampGradients = null
      }
      get direction1() {
        var ss;
        return null !== (ss = os(this).direction1) && void 0 !== ss ? ss : as.uB.Zero()
      }
      set direction1(ss) {
        const Ms = os(this);
        Ms.direction1 && (Ms.direction1 = ss)
      }
      get direction2() {
        var ss;
        return null !== (ss = os(this).direction2) && void 0 !== ss ? ss : as.uB.Zero()
      }
      set direction2(ss) {
        const Ms = os(this);
        Ms.direction2 && (Ms.direction2 = ss)
      }
      get minEmitBox() {
        var ss;
        return null !== (ss = os(this).minEmitBox) && void 0 !== ss ? ss : as.uB.Zero()
      }
      set minEmitBox(ss) {
        const Ms = os(this);
        Ms.minEmitBox && (Ms.minEmitBox = ss)
      }
      get maxEmitBox() {
        var ss;
        return null !== (ss = os(this).maxEmitBox) && void 0 !== ss ? ss : as.uB.Zero()
      }
      set maxEmitBox(ss) {
        const Ms = os(this);
        Ms.maxEmitBox && (Ms.maxEmitBox = ss)
      }
      createBoxEmitter(ss, Ms, qs, Ps) {
        const as = new zs.c;
        return this.particleEmitterType = as, as.direction1 = ss, as.direction2 = Ms, as.minEmitBox = qs, as.maxEmitBox = Ps, as
      }
      addColorGradient(ss, Ms, qs) {
        return this.colorGradients ??= [], this.colorGradients.push(new Fs.b(ss, Ms, qs)), this.colorGradients.sort(Bs), this
      }
      removeColorGradient(ss) {
        return Os(this.colorGradients, ss), this
      }
      getColorGradients() {
        return this.colorGradients
      }
      addVelocityGradient(ss, Ms, qs) {
        return this.velocityGradients ??= [], this.velocityGradients.push(new Fs.h(ss, Ms, qs)), this.velocityGradients.sort(Bs), this
      }
      getVelocityGradients() {
        return this.velocityGradients
      }
      addColorRemapGradient(ss, Ms, qs) {
        return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new Fs.h(ss, Ms, qs)), this.colorRemapGradients.sort(Bs), this
      }
      getColorRemapGradients() {
        return this.colorRemapGradients
      }
      addRampGradient(ss, Ms) {
        return this.rampGradients ??= [], this.rampGradients.push(new Fs.f(ss, Ms)), this.rampGradients.sort(Bs), this
      }
      removeRampGradient(ss) {
        return Os(this.rampGradients, ss), this
      }
      getRampGradients() {
        return this.rampGradients
      }
    }

    function os(ss) {
      return ss.particleEmitterType
    }

    function Bs(ss, Ms) {
      return ss.gradient < Ms.gradient ? -1 : ss.gradient > Ms.gradient ? 1 : 0
    }

    function Os(ss, Ms) {
      const qs = ss ? ss.findIndex((ss => ss.gradient === Ms)) : -1;
      qs >= 0 && ss.splice(qs, 1)
    }
    class is extends ds {
      constructor(ss, Ms, qs) {
        super(), this.name = ss, this.host = qs, this.onDispose = Ds, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = as.uB.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 / 0, this.newPartsExcess = 0, this.started = !1, this.stopped = !1, this.alive = !1, this.kB = !1, this.emitterMatrix = new as.Matrix, this.inverseEmitterMatrix = new as.Matrix, this.spawned = {
          position: new as.uB,
          direction: new as.uB
        }, this.ring = new gs(Ms)
      }
      get emitter() {
        return this.emitterValue
      }
      set emitter(ss) {
        var Ms;
        null === (Ms = this.emitterDisposed) || void 0 === Ms || Ms.remove(), this.emitterDisposed = null, this.emitterValue = ss, ss && Zs(ss) && (this.emitterDisposed = ss.lN.add((() => {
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
        return !this.kB && null !== this.emitterValue && this.host.canDraw(this)
      }
      dispose() {
        var ss;
        let Ms = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this.kB || (this.kB = !0, null === (ss = this.emitterDisposed) || void 0 === ss || ss.remove(), this.emitterDisposed = null, Ms && ((0, Ys.C)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
      }
      reset() {
        this.liveUntil = -1 / 0, this.alive = !1, this.ring.clear()
      }
      getActiveCount() {
        return this.ring.liveCount(this.time)
      }
      animateIfActive(ss) {
        const Ms = this.emitter;
        return !!Ms && !(Zs(Ms) && !Ms.isEnabled()) && this.animate(ss)
      }
      animate(ss) {
        if (!this.started) return !1;
        if (!this.isReady()) return this.endIfSpent(), !1;
        const Ms = this.updateSpeed * ss;
        let qs;
        return this.manualEmitCount > -1 ? (qs = this.manualEmitCount, this.newPartsExcess = 0, this.manualEmitCount = 0) : (qs = this.emitRate * Ms | 0, this.newPartsExcess += this.emitRate * Ms - qs), this.newPartsExcess > 1 && (qs += this.newPartsExcess | 0, this.newPartsExcess -= this.newPartsExcess | 0), this.stopped && (qs = 0), this.alive = this.liveUntil > this.time, this.time += Ms, this.time - this.epoch > 4096 && (this.ring.shiftTimes(this.time - this.epoch), this.epoch = this.time), qs > 0 && this.spawn(qs), !(this.stopped && !this.alive && this.end()) && (0 === this.manualEmitCount && this.disposeOnStop && (this.stopped = !0), !0)
      }
      endIfSpent() {
        this.started && this.stopped && !this.kB && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
      }
      end() {
        var ss;
        return this.started = !1, null === (ss = this.onAnimationEnd) || void 0 === ss || ss.call(this), !!this.kB || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
      }
      hasLiveParticles() {
        return this.liveUntil > this.time
      }
      drawOffset(ss, Ms) {
        ss[Ms] = this.anchor[0] + this.shift[0] + this.worldOffset.x, ss[Ms + 1] = this.anchor[1] + this.shift[1] + this.worldOffset.y, ss[Ms + 2] = this.anchor[2] + this.shift[2] + this.worldOffset.z
      }
      drawTime() {
        return this.time - this.epoch
      }
      oPs(ss, Ms) {
        this.emitterValue && Zs(this.emitterValue) ? (this.shift[0] -= ss[0], this.shift[1] -= ss[1], this.shift[2] -= ss[2]) : this.worldOffset.set(-Ms[0], -Ms[1], -Ms[2])
      }
      spawn(ss) {
        var Ms, qs;
        const Ys = this.emitterValue,
          gs = Zs(Ys) ? Ys.getWorldMatrix() : as.Matrix.TranslationToRef(Ys.x, Ys.y, Ys.z, this.emitterMatrix);
        gs.invertToRef(this.inverseEmitterMatrix);
        const {
          position: vs,
          direction: Fs
        } = this.spawned, zs = this.spawned, Xs = this.ring, ds = this.liveUntil <= this.time;
        ds && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, Xs.restart());
        const {
          records: os,
          recordBits: Bs
        } = Xs, Os = bs.g, is = null === (Ms = this.getColorGradients()) || void 0 === Ms ? void 0 : Ms[0], Ds = is ? is.color1 : this.color1, ts = is ? null !== (qs = is.color2) && void 0 !== qs ? qs : is.color1 : this.color2;
        for (let as = 0; as < ss; as++) {
          const ss = Xs.freeSlot(this.time);
          if (ss < 0) break;
          const Ms = (0, Ps.RandomRange)(this.minLifeTime, this.maxLifeTime),
            qs = (0, Ps.RandomRange)(this.minEmitPower, this.maxEmitPower);
          this.particleEmitterType.startPositionFunction(gs, vs, zs, !1), this.particleEmitterType.startDirectionFunction(gs, Fs, zs, !1, this.inverseEmitterMatrix), 0 === qs ? Fs.set(0, 0, 0) : Fs.scaleInPlace(qs);
          const Ys = (0, Ps.RandomRange)(this.minSize, this.maxSize);
          ds && 0 === as && (this.anchor[0] = vs.x, this.anchor[1] = vs.y, this.anchor[2] = vs.z);
          const is = ss * bs.e;
          os[is + Os.position] = vs.x - this.anchor[0] - this.shift[0], os[is + Os.position + 1] = vs.y - this.anchor[1] - this.shift[1], os[is + Os.position + 2] = vs.z - this.anchor[2] - this.shift[2], os[is + Os.time] = this.time - this.epoch, os[is + Os.direction] = Fs.x, os[is + Os.direction + 1] = Fs.y, os[is + Os.direction + 2] = Fs.z, os[is + Os.lifeTime] = Ms, os[is + Os.size] = Ys, Bs[is + Os.seed] = 4294967296 * Math.random() >>> 0;
          const Gs = Math.random();
          os[is + Os.colour] = Ds.r + (ts.r - Ds.r) * Gs, os[is + Os.colour + 1] = Ds.g + (ts.g - Ds.g) * Gs, os[is + Os.colour + 2] = Ds.b + (ts.b - Ds.b) * Gs, os[is + Os.colour + 3] = Ds.a + (ts.a - Ds.a) * Gs;
          const Zs = this.time + Ms;
          Zs > this.liveUntil && (this.liveUntil = Zs), Xs.written(ss, Zs)
        }
      }
    }

    function Ds() {}
    const ts = 5;

    function Gs(ss, Ms) {
      const qs = [];
      let Ps = 0;
      for (const as of ss) as.isReady() || (Ps++, qs.length < ts && qs.push(`${Ms} particle system ${as.name}`));
      return Ps > qs.length && qs.push(`${Ps-qs.length} more ${Ms} particle systems`), qs
    }

    function Zs(ss) {
      return void 0 !== ss.position
    }
  },
  56519: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => is,
      f: () => gs,
      i: () => bs,
      l: () => Fs
    });
    var Ps = qs(40192),
      as = qs(41815),
      Ys = qs(41813);

    function bs(ss, Ms, qs, Ps) {
      const as = Ys.t;
      Ms.fill(0), ss.gravity.toArray(Ms, as.gravity), ss.colorDead.toArray(Ms, as.colorDead), qs[as.ramp] = ss.useRampGradients ? 1 : 0;
      const bs = ss.getColorGradients(),
        gs = ds(ss, bs, "colour", Ps);
      qs[as.colorCount] = gs;
      for (let Ys = 0; Ys < gs; Ys++) {
        var vs;
        const ss = bs[os(bs, Ys)];
        Ms[as.colorPositions + Ys] = ss.gradient, ss.color1.toArray(Ms, as.color1 + 4 * Ys), (null !== (vs = ss.color2) && void 0 !== vs ? vs : ss.color1).toArray(Ms, as.color2 + 4 * Ys)
      }
      const Fs = ss.getVelocityGradients(),
        zs = ds(ss, Fs, "WJ", Ps);
      qs[as.velocityCount] = zs;
      for (let Ys = 0; Ys < zs; Ys++) ts(Ms, as.WJ + 4 * Ys, Fs[os(Fs, Ys)]);
      const Xs = ss.useRampGradients ? ss.getColorRemapGradients() : null,
        Bs = ds(ss, Xs, "colour remap", Ps);
      qs[as.remapCount] = Bs;
      for (let Ys = 0; Ys < Bs; Ys++) ts(Ms, as.remap + 4 * Ys, Xs[os(Xs, Ys)])
    }

    function gs() {
      return {
        key: [],
        texels: new Uint8Array(4 * Ys.k)
      }
    }
    const vs = [];

    function Fs(ss, Ms) {
      return zs(ss, vs), !Ds(vs, Ms.key) && (Ms.key.length = 0, Ms.key.push(...vs), Ms.key.length > 0 && function(ss, Ms) {
        for (let qs = 0; qs < Ys.k; qs++) as.k.GetCurrentGradient(qs / Ys.k, ss, ((ss, Ms, qs) => {
          Ps.Color3.LerpToRef(ss.color, Ms.color, qs, Xs)
        })), Ms[4 * qs] = 255 * Xs.r, Ms[4 * qs + 1] = 255 * Xs.g, Ms[4 * qs + 2] = 255 * Xs.b, Ms[4 * qs + 3] = 255
      }(ss.getRampGradients(), Ms.texels), !0)
    }

    function zs(ss, Ms) {
      Ms.length = 0;
      const qs = ss.useRampGradients ? ss.getRampGradients() : null;
      if (null !== qs && void 0 !== qs && qs.length) {
        Ms.push(qs.length);
        for (const ss of qs) Ms.push(ss.gradient, ss.color.r, ss.color.g, ss.color.b)
      }
    }
    const Xs = new Ps.Color3;

    function ds(ss, Ms, qs, Ps) {
      return Ms ? Ms.length > Ys.c ? (Ps(`particleStops:${qs}`, `GPU particles use the first 2 and last ${Ys.c-2} of more than ${Ys.c} ${qs} gradient stops (${ss.name})`), Ys.c) : Ms.length : 0
    }

    function os(ss, Ms) {
      return Ms < 2 || ss.length <= Ys.c ? Ms : ss.length - Ys.c + Ms
    }
    const Bs = new Float32Array(Ys.o),
      Os = new Uint32Array(Bs.buffer);

    function is(ss, Ms, qs) {
      return bs(ss, Bs, Os, qs), Ms && Ds(Os, Ms) ? null : Os.slice()
    }

    function Ds(ss, Ms) {
      if (ss.length !== Ms.length) return !1;
      for (let qs = 0; qs < ss.length; qs++)
        if (ss[qs] !== Ms[qs]) return !1;
      return !0
    }

    function ts(ss, Ms, qs) {
      var Ps;
      ss[Ms] = qs.gradient, ss[Ms + 1] = qs.factor1, ss[Ms + 2] = null !== (Ps = qs.factor2) && void 0 !== Ps ? Ps : qs.factor1
    }
  },
  44635: (ss, Ms, qs) => {
    function Ps(ss, Ms, qs) {
      const Ps = Ms * Ms * 4,
        as = ss[0].layers,
        Ys = as * (ss.length - 1) + ss[ss.length - 1].layers,
        bs = new Uint8Array(Ys * Ps);
      ss.forEach(((Ms, qs) => {
        const Ys = qs + 1 < ss.length ? Math.min(Ms.layers, as) : Ms.layers;
        bs.set(new Uint8Array(Ms.pixels.buffer, Ms.pixels.byteOffset, Ys * Ps), qs * as * Ps)
      }));
      const gs = Math.max(1, Math.min(Ys, qs || Ys));
      if (gs === Ys) return [{
        pixels: bs,
        layers: Ys
      }];
      const vs = [];
      for (let Fs = 0; Fs < Ys; Fs += gs) {
        const ss = Math.min(Ys, Fs + gs);
        vs.push({
          pixels: bs.slice(Fs * Ps, ss * Ps),
          layers: ss - Fs
        })
      }
      return vs
    }
    qs.d(Ms, {
      d: () => Ps,
      h: () => Ys
    });
    const as = new WeakMap;

    function Ys(ss, Ms, qs) {
      var Ps, Ys;
      const bs = null !== (Ps = as.get(ss)) && void 0 !== Ps ? Ps : new Map;
      as.set(ss, bs);
      const gs = null !== (Ys = bs.get(Ms[0])) && void 0 !== Ys ? Ys : [];
      bs.set(Ms[0], gs);
      const vs = gs.find((ss => ss.urls.length === Ms.length && ss.urls.every(((ss, qs) => ss === Ms[qs]))));
      if (vs) return vs.built;
      const Fs = {
        urls: [...Ms],
        built: qs()
      };
      return gs.push(Fs), Fs.built.catch((() => {
        gs.splice(gs.indexOf(Fs), 1)
      })), Fs.built
    }
  },
  41822: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ys,
      g: () => as,
      i: () => vs,
      m: () => Xs
    });
    var Ps = qs(40185);
    const as = 0,
      Ys = 3,
      bs = 4,
      gs = new Map([
        [as, Ps.c.ALPHA_ONEONE],
        [1, Ps.c.ALPHA_COMBINE],
        [2, Ps.c.ALPHA_ADD],
        [Ys, Ps.c.ALPHA_MULTIPLY],
        [-1, Ps.c.ALPHA_SUBTRACT]
      ]);

    function vs(ss) {
      var Ms;
      return null !== (Ms = gs.get(ss)) && void 0 !== Ms ? Ms : ss
    }
    const Fs = [Ys, 2],
      zs = new Map;

    function Xs(ss) {
      if (ss === bs) return Fs;
      let Ms = zs.get(ss);
      return Ms || (Ms = [ss], zs.set(ss, Ms)), Ms
    }
  },
  56516: (ss, Ms, qs) => {
    function Ps() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const Ms = new Set;
      return (qs, Ps) => {
        Ms.has(qs) || (Ms.add(qs), console.warn(ss + Ps))
      }
    }
    qs.d(Ms, {
      b: () => Ps
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);