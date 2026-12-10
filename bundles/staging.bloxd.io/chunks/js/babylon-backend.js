export const id = 0;
export const ids = [0];
export const modules = {
  45563: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      CapeMaterialPlugin: () => ms,
      HueTintMaterialPlugin: () => gs,
      LifeformMaterialPlugin: () => rs,
      OverlayMaterialPlugin: () => Ds
    });
    var us = Gs(45570),
      ns = Gs(41991);
    class cs extends((0, us.d)(ns.c)) {}(0, us.f)(ns.c, cs);
    var Es = Gs(41297);
    class Ks extends((0, us.d)(Es.e)) {}(0, us.f)(Es.e, Ks);
    var bs = Gs(41839);
    class os extends((0, us.d)(bs.e)) {}(0, us.f)(bs.e, os);
    var Zs = Gs(41312),
      Us = Gs(44775),
      Ps = Gs(41309);
    class xs extends((0, us.d)(Ps.h)) {
      constructor(ss, ws, Gs) {
        super(ss, ws, Gs), (0, Zs.i)(ss)
      }
      dispose(ss) {
        (0, Zs.j)(this._material), super.dispose(ss)
      }
    }(0, us.f)(Ps.h, xs), (0, Ps.i)({
      disableUnusedSpecularTerm: us.c,
      isLightingDisabled: ss => ss instanceof Us.StandardMaterial && ss.disableLighting
    });
    var qs = Gs(42740);
    class ks extends((0, us.d)(qs.g)) {}(0, us.f)(qs.g, ks);
    var Qs = Gs(42840),
      Ms = Gs(41197),
      ls = Gs(42108),
      Cs = Gs(41304);
    class ms extends((0, us.d)(Qs.e)) {}(0, us.f)(Qs.e, ms);
    class gs extends((0, us.d)(Ms.b)) {}(0, us.f)(Ms.b, gs);
    class rs extends((0, us.d)(ls.p)) {}(0, us.f)(ls.p, rs);
    class Ds extends((0, us.d)(Cs.e)) {}(0, us.f)(Cs.e, Ds)
  },
  57430: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      addBabylonLights: () => Iw,
      createSceneParticleSystem: () => Tw,
      default: () => Sw
    });
    var us = Gs(57436),
      ns = (Gs(44488), Gs(45560), Gs(44991), Gs(57446)),
      cs = Gs(41189),
      Es = Gs(41090),
      Ks = Gs(57459),
      bs = Gs(57467),
      os = Gs(41242),
      Zs = (Gs(45570), Gs(57476)),
      Us = Gs(57473),
      Ps = Gs(42771),
      xs = Gs(57485),
      qs = Gs(44377),
      ks = Gs(42757);
    const Qs = "gpuParticles",
      Ms = "gpuParticlesSummed",
      ls = ks.p,
      Cs = ss => ss / 4,
      ms = (ss, ws, Gs, us) => Array.from({
        length: ws
      }, ((ns, cs) => `(${((ss,ws,Gs)=>0===ws?`${ss} < 1`:ws===Gs-1?`${ss} >= ${ws}`:`${ss} == ${ws}`)(ss,cs,ws)} ? ${Gs(cs)} : ${us})`)).join("\n\t\t+ "),
      gs = (ss, ws, Gs) => `vec4 ${ss}(int i) {\n\treturn ${ms("i",Gs,(ss=>`gpuParticleSystem[${ws+ss}]`),"vec4(0.0)")};\n}\n`,
      rs = `\n${gs("colorPositionsAt",Cs(ls.colorPositions),ks.e/4)}\n${gs("color1At",Cs(ls.color1),ks.e)}\n${gs("color2At",Cs(ls.color2),ks.e)}\n${gs("velocityAt",Cs(ls.Vq),ks.e)}\n${gs("remapStopAt",Cs(ls.remap),ks.e)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${ms("j",4,(ss=>`v[${ss}]`),"0.0")};\n}\n`,
      Ds = (ss, ws, Gs, us) => ss ? `${Gs}(${us})` : `gpuParticleSystem[${ws} + ${us}]`,
      ys = ss => `gpuParticleSystem[${ss>>2}].${"xyzw"[3&ss]}`,
      Fs = ss => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${ks.e}\n#define COLOR_POSITIONS ${Cs(ls.colorPositions)}\n#define COLOR1 ${Cs(ls.color1)}\n#define COLOR2 ${Cs(ls.color2)}\n#define VELOCITY ${Cs(ls.Vq)}\n#define REMAP ${Cs(ls.remap)}\n#define RECORDS_PER_ROW ${ks.i}\n\nuniform mat4 gpuParticleView;\nuniform mat4 gpuParticleProjection;\nuniform vec4 gpuParticleSystem[${ks.j/4}];\n// The records' frame offset and the system's clock; the slot drawn first (the oldest) and the slots in use.\nuniform vec4 gpuParticleFrame;\nuniform vec2 gpuParticleRange;\nuniform usampler2D gpuParticleRecords;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvec3 gravity() { return vec3(${ys(ls.gravity)}, ${ys(ls.gravity+1)}, ${ys(ls.gravity+2)}); }\nint colorCount() { return int(${ys(ls.colorCount)}); }\nvec4 colorDead() { return gpuParticleSystem[${Cs(ls.colorDead)}]; }\nint velocityCount() { return int(${ys(ls.velocityCount)}); }\nint remapCount() { return int(${ys(ls.remapCount)}); }\n${ss?rs:""}\nuint hash(uint v) {\n\tuint state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tuint top = state >> 28u;\n\tuint bits0 = state >> 4u;\n\tuint bits1 = (top & 1u) != 0u ? bits0 >> 1u : bits0;\n\tuint bits2 = (top & 2u) != 0u ? bits1 >> 2u : bits1;\n\tuint bits3 = (top & 4u) != 0u ? bits2 >> 4u : bits2;\n\tuint word = (((top & 8u) != 0u ? bits3 >> 8u : bits3) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfloat random(uint seed, int stop) {\n\treturn float(hash(seed ^ (uint(stop) * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfloat colourPosition(int i) {\n\treturn ${ss?"componentAt(colorPositionsAt(i / 4), i % 4)":"gpuParticleSystem[COLOR_POSITIONS + i / 4][i % 4]"};\n}\n\nvec4 stopColour(int i, uint seed) {\n\treturn mix(${Ds(ss,"COLOR1","color1At","i")}, ${Ds(ss,"COLOR2","color2At","i")}, random(seed, i));\n}\n\nfloat velocityFactor(int i, uint seed) {\n\tvec4 stop = ${Ds(ss,"VELOCITY","velocityAt","i")};\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\nvec4 colourAt(vec4 colour0, float age, float ratio, uint seed) {\n\tint n = colorCount();\n\tvec4 colour;\n\tif (n == 0) {\n\t\tcolour = mix(colour0, colorDead(), ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0, seed);\n\t} else if (ratio < colourPosition(0)) {\n\t\tcolour = stopColour(min(1, n - 1), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1, seed);\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tfloat a = colourPosition(i);\n\t\t\tfloat b = colourPosition(i + 1);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tfloat scale = b > a ? (ratio - a) / (b - a) : 0.0;\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\nvec3 travel(float alpha, float beta, vec3 d, vec3 g, float s0, float s1) {\n\tfloat ds = s1 - s0;\n\tfloat ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tfloat ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\nvec3 displacement(vec3 d, float age, float life, uint seed) {\n\tvec3 g = gravity();\n\tint n = velocityCount();\n\tif (n == 0) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvec3 total = vec3(0.0);\n\tfloat beforeFirst = min(age, gpuParticleSystem[VELOCITY].x * life);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1, n - 1), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (int i = 0; i + 1 < n; i++) {\n\t\tfloat a = ${Ds(ss,"VELOCITY","velocityAt","i")}.x * life;\n\t\tfloat b = ${Ds(ss,"VELOCITY","velocityAt","i + 1")}.x * life;\n\t\tfloat lo = max(a, 0.0);\n\t\tfloat hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tfloat fa = velocityFactor(i, seed);\n\t\t\tfloat beta = (velocityFactor(i + 1, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tfloat afterLast = max(${Ds(ss,"VELOCITY","velocityAt","n - 1")}.x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\nvec4 remapAt(float age, float ratio) {\n\tint n = remapCount();\n\tif (n == 0 || age == 0.0) {\n\t\treturn vec4(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvec2 stop = ${Ds(ss,"REMAP","remapStopAt","n - 1")}.yz;\n\tif (ratio < gpuParticleSystem[REMAP].x) {\n\t\tstop = gpuParticleSystem[REMAP].yz;\n\t} else {\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tvec4 a = ${Ds(ss,"REMAP","remapStopAt","i")};\n\t\t\tvec4 b = ${Ds(ss,"REMAP","remapStopAt","i + 1")};\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, b.x > a.x ? (ratio - a.x) / (b.x - a.x) : 0.0);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\nvoid main(void) {\n\t// No division by a variable: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 is suspected of dividing by a uniform wrongly\n\tint count = int(gpuParticleRange.y);\n\tint unwrapped = int(gpuParticleRange.x) + gl_InstanceID;\n\t// One wrap, as start < count and the draw's instances are count (gpuParticleRing.ts)\n\tint slot = unwrapped >= count ? unwrapped - count : unwrapped;\n\tivec2 at = ivec2((slot % RECORDS_PER_ROW) * 4, slot / RECORDS_PER_ROW);\n\tvec4 spawn = uintBitsToFloat(texelFetch(gpuParticleRecords, at, 0));\n\tvec4 velocity = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(1, 0), 0));\n\tuvec4 sizeSeed = texelFetch(gpuParticleRecords, at + ivec2(2, 0), 0);\n\tvec4 colour0 = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(3, 0), 0));\n\tfloat age = gpuParticleFrame.w - spawn.w;\n\tfloat life = velocity.w;\n\t// The strip's corners: (0, 0), (1, 0), (0, 1), (1, 1).\n\tvec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));\n\tvUV = corner;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tgl_Position = vec4(0.0, 0.0, 2.0, 1.0);\n\t\tvColor = vec4(0.0);\n\t\tvRemap = vec4(0.0, 1.0, 0.0, 1.0);\n\t\treturn;\n\t}\n\tfloat ratio = age / life;\n\tuint seed = sizeSeed.y;\n\tvec3 centre = gpuParticleFrame.xyz + spawn.xyz + displacement(velocity.xyz, age, life, seed);\n\t// particles.vertex's billboard: the corner offset in view space.\n\tvec3 viewPos = (gpuParticleView * vec4(centre, 1.0)).xyz + vec3((corner - 0.5) * uintBitsToFloat(sizeSeed.x), 0.0);\n\tgl_Position = gpuParticleProjection * vec4(viewPos, 1.0);\n\tvColor = colourAt(colour0, age, ratio, seed);\n\tvRemap = remapAt(age, ratio);\n}\n`,
      zs = "\nprecision highp float;\n\nuniform sampler2D gpuParticleTexture;\nuniform sampler2D gpuParticleRampTexture;\nuniform float gpuParticleRamp;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvoid main(void) {\n\tvec4 textureColour = texture2D(gpuParticleTexture, vUV);\n\tvec4 colour = textureColour * vColor;\n\tif (gpuParticleRamp != 0.0) {\n\t\tfloat alpha = colour.a;\n\t\tfloat index = clamp((alpha - vRemap.x) / vRemap.y, 0.0, 1.0);\n\t\tvec4 rampColour = texture2D(gpuParticleRampTexture, vec2(1.0 - index, 0.0));\n\t\tcolour = vec4(colour.rgb * rampColour.rgb, clamp((alpha * rampColour.a - vRemap.z) / vRemap.w, 0.0, 1.0));\n\t}\n#ifdef MULTIPLY_PASS\n\t// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\n\tfloat sourceAlpha = vColor.a * textureColour.a;\n\tcolour.rgb = colour.rgb * sourceAlpha + vec3(1.0 - sourceAlpha);\n#endif\n\tgl_FragColor = colour;\n}\n";
    qs.e.ShadersStore[`${Qs}VertexShader`] = Fs(!1), qs.e.ShadersStore[`${Qs}PixelShader`] = zs, qs.e.ShadersStore[`${Ms}VertexShader`] = Fs(!0), qs.e.ShadersStore[`${Ms}PixelShader`] = zs;
    const Os = ["gpuParticleView", "gpuParticleProjection", "gpuParticleSystem", "gpuParticleFrame", "gpuParticleRange", "gpuParticleRamp"],
      Is = ["gpuParticleTexture", "gpuParticleRampTexture", "gpuParticleRecords"];
    var es = Gs(42752),
      Bs = Gs(57488);
    class Hs extends es.b {
      constructor(ss, ws, Gs, us) {
        super(ss, ws, Gs), this.renderer = Gs, this.Zq = us, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(ks.j), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.rampTexels = (0, Bs.c)(), this.engine = void 0, this.animatedFrame = -1, this.uploadSlots = (ss, ws) => {
          const {
            engine: Gs
          } = this, us = Gs._gl;
          Gs._bindTextureDirectly(us.TEXTURE_2D, this.records, !0), Gs._unpackFlipY(!1);
          const ns = this.ring.recordBits;
          for (let cs = ss; cs < ws;) {
            const ss = Math.floor(cs / ks.i),
              Gs = Math.min(ws, (ss + 1) * ks.i);
            us.texSubImage2D(us.TEXTURE_2D, 0, cs % ks.i * 4, ss, 4 * (Gs - cs), 1, us.RGBA_INTEGER, us.UNSIGNED_INT, ns, cs * ks.f), cs = Gs
          }
          Gs._bindTextureDirectly(us.TEXTURE_2D, null)
        }, this.id = ss;
        const ns = us.NP();
        this.engine = ns;
        const cs = Math.max(1, ws),
          Es = Math.min(cs, ks.i);
        this.records = ns.createRawTexture(null, 4 * Es, Math.ceil(cs / Es), Zs.d.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, Zs.d.TEXTURE_NEAREST_SAMPLINGMODE, null, Zs.d.TEXTURETYPE_UNSIGNED_INTEGER)
      }
      animate() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.Zq.getAnimationRatio() || 1;
        const ws = this.Zq.getFrameId();
        if (ws === this.animatedFrame) return !1;
        const Gs = super.animate(ss);
        return Gs && (this.animatedFrame = ws, this.ring.takeUploads(this.uploadSlots)), Gs
      }
      render() {
        return this.renderer.render(this)
      }
      rebuild() {}
      clone() {
        return null
      }
      prepareDraw(ss) {
        (0, Bs.g)(this, this.uniforms, this.uniformBits, ss);
        for (const Gs of ks.n) this.uniforms[Gs] = this.uniformBits[Gs];
        var ws;
        (0, Bs.h)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (ws = this.ramp) || void 0 === ws || ws.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = Us.d.CreateRGBATexture(this.rampTexels.texels, ks.h, 1, this.Zq, !1, !1, Zs.d.TEXTURE_NEAREST_SAMPLINGMODE))
      }
      releaseGl() {
        var ss;
        this.records.dispose(), null === (ss = this.ramp) || void 0 === ss || ss.dispose(), this.ramp = null
      }
    }
    const Ts = "the context was lost before the programs linked";
    class hs {
      constructor(ss, ws) {
        this.Zq = ss, this.reportFailure = ws, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = Qs, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32Array(4), this.warnOnce = (0, xs.b)(), this.engine = ss.NP(), this.whiteRamp = Us.d.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, ss, !1, !1, Zs.d.TEXTURE_NEAREST_SAMPLINGMODE);
        const Gs = this.linkPair(Qs),
          us = null !== Gs && Gs !== Ts ? this.linkPair(Ms) : Gs;
        null === us && null !== Gs ? (console.warn(`GPU particles link their fallback here: ${Gs}`), this.reportFailure(Gs, !0)) : null !== us && this.fail(us === Ts ? Ts : null !== Gs && void 0 !== Gs ? Gs : us)
      }
      j_(ss, ws) {
        const Gs = ks.i * this.engine.getCaps().maxTextureSize;
        ws > Gs && this.warnOnce(`capacity:${ss}`, `particle system ${ss} holds ${Gs} particles, not ${ws}: its records texture's limit`);
        const us = new Hs(ss, Math.min(ws, Gs), this, this.Zq);
        return this.Zq.addParticleSystem(us), us
      }
      canDraw(ss) {
        var ws, Gs;
        if (this.failed || null === (ws = ss.texture) || void 0 === ws || null === (Gs = ws.mirror) || void 0 === Gs || !Gs.isReady()) return !1;
        for (const us of (0, Ps.j)(ss.blendMode))
          if (!this.effectFor(us).isReady()) return !1;
        return !0
      }
      disposeStopped(ss) {
        this.Zq._toBeDisposed.push(ss)
      }
      remove(ss) {
        this.Zq.removeParticleSystem(ss), ss.releaseGl()
      }
      render(ss) {
        var ws;
        if (!ss.isReady() || !ss.hasLiveParticles()) return 0;
        const {
          engine: Gs,
          Zq: us,
          frame: ns
        } = this;
        ss.prepareDraw(this.warnOnce), ss.drawOffset(ns, 0), ns[3] = ss.drawTime();
        const cs = ss.ring.drawStart(),
          Es = ss.ring.drawCount(),
          Ks = null !== (ws = ss.ramp) && void 0 !== ws ? ws : this.whiteRamp;
        Gs.setState(!1);
        for (const bs of (0, Ps.j)(ss.blendMode)) {
          const ws = this.effectFor(bs);
          Gs.enableEffect(ws), ws.setTexture("gpuParticleTexture", ss.texture.mirror), ws.setTexture("gpuParticleRampTexture", Ks), ws._bindTexture("gpuParticleRecords", ss.records), ws.setMatrix("gpuParticleView", us.getViewMatrix()), ws.setMatrix("gpuParticleProjection", us.getProjectionMatrix()), ws.setFloatArray4("gpuParticleSystem", ss.uniforms), ws.setFloat4("gpuParticleFrame", ns[0], ns[1], ns[2], ns[3]), ws.setFloat2("gpuParticleRange", cs, Es), ws.setFloat("gpuParticleRamp", ss.uniforms[ks.p.ramp]), Gs.bindBuffers(this.vertexBuffers, null, ws), Gs.setAlphaMode((0, Ps.f)(bs)), Gs.drawArraysType(Zs.d.MATERIAL_TriangleStripDrawMode, 0, 4, Es), ws._bindTexture("gpuParticleRecords", null)
        }
        return Gs.setAlphaMode(Zs.d.ALPHA_DISABLE), Es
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
        const ws = ss.getPipelineContext(),
          Gs = this.gl();
        Gs && null === this.pairFailure && (!ws || ws.isParallelCompiled && !ws.program ? this.warnOnce("asyncProgram", "GPU particles: Babylon made a particle program asynchronously, so a failed link shows only after the first systems are made") : ws.isParallelCompiled && ws.program && (Gs.getProgramParameter(ws.program, Gs.LINK_STATUS) || this.programFailed(function(ss, ws, Gs) {
          if (ss.isContextLost()) return Ts;
          for (const [us, ns] of [
              ["VERTEX SHADER", ws.vertexShader],
              ["FRAGMENT SHADER", ws.fragmentShader]
            ]) {
            const ws = ns && !ss.getShaderParameter(ns, ss.COMPILE_STATUS) ? ss.getShaderInfoLog(ns) : null;
            if (ws) return `${us} ${ws}`
          }
          return ss.getProgramInfoLog(Gs) || "a program did not link"
        }(Gs, ws, ws.program))))
      }
      gl() {
        return this.engine._gl
      }
      effectFor(ss) {
        return ss === Ps.c ? this.multiplyEffect : this.effect
      }
      createEffect(ss, ws) {
        return this.engine.createEffect(ss, [], Os, Is, ws, void 0, void 0, ((ws, Gs) => {
          var us;
          ss === this.shader && this.programFailed(null !== (us = this.gl()) && void 0 !== us && us.isContextLost() ? Ts : function(ss) {
            const ws = ss.split("\n    at ")[0];
            return /^\S*@\S*:\d+:\d+/.test(ws) ? "a program failed, its log not in this browser's stack" : ws.replace(/^Error: /, "")
          }(Gs))
        }))
      }
      programFailed(ss) {
        this.linkingPair ? this.pairFailure ??= ss : this.fail(ss)
      }
      fail(ss) {
        if (!this.failed) {
          this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${ss}`), this.reportFailure(ss, !1);
          for (const ss of this.Zq.xI.slice()) ss instanceof Hs && ss.disposeOnStop && ss.dispose()
        }
      }
    }
    var Ss = Gs(44346);
    class ts extends Ss.d {
      createEffect() {
        const ss = super.createEffect(...arguments);
        return Ws(ss), Rs.has(ss) || (Rs.add(ss), ss.onCompileObservable.add((() => {
          Ws(ss)
        }))), ss
      }
    }
    const Rs = new WeakSet;

    function Ws(ss) {
      ss._vertexSourceCodeBeforeMigration = "", ss._fragmentSourceCodeBeforeMigration = ""
    }
    var Vs = Gs(44716),
      Ls = Gs(45547),
      ps = Gs(44454),
      vs = Gs(44677),
      Ys = Gs(44673),
      as = Gs(44588),
      fs = Gs(45609),
      Ns = Gs(41500),
      Xs = Gs(57493),
      As = Gs(57497),
      ds = Gs(57501),
      is = Gs(44614),
      sw = Gs(5245),
      ww = Gs(41378),
      Gw = Gs(44816),
      uw = Gs(41445),
      nw = Gs(41398);

    function Ew(ss) {
      if (ss.visibility < 1 || !ss.isVisible || !ss.isEnabled() || ss.metadata[nw.f] || !ss.isReady()) return !0;
      const ws = ss.JI;
      if (!ws || 0 === ws.length) return !0;
      for (let Gs = 0; Gs < ws.length; Gs++) {
        const us = ws[Gs],
          ns = us.sx();
        if (!ns || !ns.isReadyForSubMesh(ss, us, !1)) return !0
      }
      return !1
    }
    class Jw {
      constructor(ss, ws) {
        this.YZ = ss, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, ws.onBeforeActiveMeshesEvaluationObservable.add((() => {
          this.armed = !0
        }))
      }
      Io(ss) {
        var ws;
        const Gs = this.armed;
        if (this.armed = !1, this.vis = null, !Gs) return !1;
        this.culled = 0;
        const {
          YZ: us
        } = this, ns = null === (ws = us.mF) || void 0 === ws ? void 0 : ws.visibility;
        if (!ns || !ss || us.Vo.Mx) return !1;
        if (!(us.Xo.Kbs[0] >= uw.d)) return !1;
        const cs = ss.getProjectionMatrix().m;
        if (0 !== cs[15]) return !1;
        const Es = us.KU,
          Ks = ss.globalPosition,
          bs = this.eye;
        return bs[0] = Ks.x + Es[0], bs[1] = Ks.y + Es[1], bs[2] = Ks.z + Es[2], !!ns.eyeClear(bs[0], bs[1], bs[2], ss.minZ, cs, us.Xo) && (this.vis = ns, this.passable.clear(), this.count = 0, !0)
      }
      see(ss, ws) {
        const Gs = this.count++;
        if (Gs === this.cellSlots.length) {
          const ss = new Int32Array(2 * Gs);
          ss.set(this.cellSlots), this.cellSlots = ss
        }
        this.cellSlots[Gs] = ws, this.meshes[Gs] = ss
      }
      seeThrough(ss) {
        this.passable.add(ss)
      }
      finish(ss, ws) {
        const {
          vis: Gs,
          eye: us,
          meshes: ns,
          count: cs,
          cellSlots: Es
        } = this, {
          Xo: Ks
        } = this.YZ, [bs, os] = Ks.Kbs, Zs = null !== Gs && Gs.update(us[0], us[1], us[2], Ks.Oo, bs, os, this.passable);
        let Us = 0;
        for (let Ps = 0; Ps < cs; Ps++) {
          const us = ns[Ps];
          if (Zs) {
            const ss = 3 * Es[Ps];
            if (ss >= 0 && !Gs.isDrawn(ws[ss], ws[ss + 1], ws[ss + 2])) {
              Us++;
              continue
            }
          }
          is.e.prototype.push.call(ss, us)
        }
        ns.fill(null, 0, cs), this.count = 0, this.vis = null, this.culled = Us
      }
    }
    var Kw = Gs(41435),
      jw = Gs(41386),
      bw = Gs(44796),
      ow = Gs(57506),
      Zw = Gs(44803),
      Uw = Gs(44736);
    let Pw = 1;
    const xw = new WeakSet;

    function qw() {
      return Pw
    }

    function kw() {
      Pw = Pw >= 1073741823 ? 1 : Pw + 1
    }

    function Qw(ss) {
      const ws = ss.metadata;
      if (!ws || !0 !== ws[ww.t]) return;
      const Gs = ws[ww.y],
        us = null === Gs || void 0 === Gs ? void 0 : Gs._noaStamps;
      if (!Gs || !us) return;
      const ns = Gs.entries.indexOf(ss);
      ns >= 0 && (us[ns] = 0)
    }

    function Mw(ss) {
      const ws = ss.JI;
      for (let Gs = 0; Gs < ws.length; Gs++) {
        const ss = ws[Gs].sx();
        if (ss && !ss.isFrozen) return !1
      }
      for (let Gs = 0; Gs < ws.length; Gs++) {
        const ss = ws[Gs].sx();
        ss && xw.add(ss)
      }
      return !0
    }
    let lw = !1;
    const Cw = new WeakSet;

    function mw(ss, ws) {
      const Gs = ss[ws];
      if ("function" !== typeof Gs) throw new Error(`terrainDrawState: Babylon has no ${ws} to hook`);
      return Gs
    }

    function gw(ss, ws, Gs, us, ns) {
      const cs = Gs.Xo.Oo,
        Es = new Map;
      let Ks = 0;
      const bs = new Jw(Gs, ss),
        os = new Kw.c(cs, ss.NP());
      ! function(ss) {
        if (Cw.has(ss) || (Cw.add(ss), ss.onContextLostObservable.add(kw), ss.fP.add(kw)), lw) return;
        lw = !0;
        const ws = ow.e.prototype,
          Gs = mw(ws, "_markSubMeshesAsDirty");
        Object.assign(ws, {
          _markSubMeshesAsDirty(ss) {
            Gs.call(this, ss), Qw(this)
          }
        });
        const us = mw(Uw.b.prototype, "_syncParentEnabledState");
        Object.assign(Uw.b.prototype, {
          _syncParentEnabledState() {
            us.call(this), Qw(this)
          }
        });
        const ns = mw(Zw.d.prototype, "resetDrawCache");
        Zw.d.prototype.resetDrawCache = function(ss, ws) {
          ns.call(this, ss, ws), Qw(this.getMesh())
        };
        const cs = bw.b.prototype,
          Es = mw(cs, "markDirty");
        cs.markDirty = function(ss) {
          Es.call(this, ss), xw.has(this) && kw()
        };
        const Ks = mw(cs, "_markAllSubMeshesAsDirty");
        Object.assign(cs, {
          _markAllSubMeshesAsDirty(ss) {
            Ks.call(this, ss), xw.has(this) && kw()
          }
        })
      }(ss.NP());
      let Zs = new Float64Array(384),
        Us = new Int32Array(64),
        Ps = new Uint8Array(64),
        xs = new Float64Array(64),
        qs = new Int32Array(192),
        ks = 0;
      const Qs = [],
        Ms = new Float64Array(24),
        ls = () => {
          const ss = Qs.pop();
          return void 0 !== ss ? (Us[ss] = 0, ss) : (ks === Us.length && (Zs = rw(Zs, new Float64Array(2 * Zs.length)), Us = rw(Us, new Int32Array(2 * Us.length)), Ps = rw(Ps, new Uint8Array(2 * Ps.length)), xs = rw(xs, new Float64Array(2 * xs.length)), qs = rw(qs, new Int32Array(2 * qs.length))), ks++)
        },
        Cs = ss => {
          const ws = 6 * ss._noaSlot,
            Gs = ss.kbs[0],
            us = ss.kbs[1];
          Zs[ws] = Gs.x, Zs[ws + 1] = Gs.y, Zs[ws + 2] = Gs.z, Zs[ws + 3] = us.x, Zs[ws + 4] = us.y, Zs[ws + 5] = us.z
        },
        ms = (ss, ws, Gs) => {
          if (!Gs) return bs.see(ss, -1), !1;
          const us = Ew(ss);
          return us && bs.seeThrough(xs[ws]), bs.see(ss, ws), !us
        };
      let gs = -1;
      return ss.getActiveMeshCandidates = () => {
        const Gs = ss.frustumPlanes,
          us = ws._selectionContent;
        us.reset(), (Gs => {
          const us = ss.frustumPlanes;
          Ks = Ks + 1 | 0 || 1;
          const ns = ws.blocks,
            cs = bs.Io(ss.activeCamera),
            Es = cs && !0;
          if (Es) {
            const ws = ss.NP().currentRenderPassId;
            ws !== gs && (gs = ws, kw())
          }
          const os = qw(),
            xs = Es && !1;
          ns.length > 0 && function(ss, ws) {
            for (let Gs = 0; Gs < 6; Gs++) {
              const us = ss[Gs],
                ns = us.normal;
              ws[4 * Gs] = ns.x, ws[4 * Gs + 1] = ns.y, ws[4 * Gs + 2] = ns.z, ws[4 * Gs + 3] = us.d
            }
          }(us, Ms);
          const ks = Zs,
            Qs = Us,
            ls = Ps;
          for (let ss = 0; ss < ns.length; ss++) {
            const ws = ns[ss];
            if (!Gw.e.IsInFrustum(ws.kbs, us)) continue;
            const Zs = ws.entries;
            {
              const ss = ws._noaSlots,
                us = ws._noaStamps,
                ns = ws._noaTerrain;
              for (let ws = 0; ws < Zs.length; ws++) {
                const Us = ss[ws];
                if (Qs[Us] !== Ks && (Qs[Us] = Ks, ls[Us] = Dw(ks, 6 * Us, Ms) ? 1 : 0), 0 === ls[Us]) continue;
                const Ps = Zs[ws];
                if (Es && us[ws] === os) xs && 1 === ns[ws] && Ew(Ps) && 0, bs.see(Ps, 1 === ns[ws] ? Us : -1);
                else if (Es) {
                  us[ws] = os;
                  const ss = !0 === Ps.metadata[jw.i];
                  ns[ws] = ss ? 1 : 0;
                  const Gs = ms(Ps, Us, ss);
                  !ss || Gs && Mw(Ps) || (us[ws] = 0)
                } else cs ? ms(Ps, Us, !0 === Ps.metadata[jw.i]) : is.e.prototype.push.call(Gs, Ps)
              }
              continue
            }
          }
          cs && bs.finish(Gs, qs)
        })(us), os.apply(us, ss.activeCamera);
        const cs = ws.qbs;
        for (let ss = 0; ss < cs.length; ss++) {
          const ws = cs[ss];
          ws.isEnabled() && is.e.prototype.push.call(us, ws)
        }
        return ns(us, Gs), us
      }, {
        Qbs: () => bs.culled,
        xJs: (ss, ws) => {
          const ns = Math.floor(ws[0] / cs),
            Ks = Math.floor(ws[1] / cs),
            bs = Math.floor(ws[2] / cs),
            os = `${ns}|${Ks}|${bs}`;
          let Zs = Es.get(os);
          if (!Zs) {
            const ss = [0, 0, 0];
            Gs.ccs([ns * cs - 1, Ks * cs - 1, bs * cs - 1], null, ss), Zs = Object.assign(us(ss, cs + 2), {
              Mbs: os,
              lbs: 0,
              _selectionId: 0,
              _inFrustum: !1,
              _noaSlot: ls()
            }), Cs(Zs), xs[Zs._noaSlot] = (0, sw.g)(ns, Ks, bs), qs[3 * Zs._noaSlot] = ns, qs[3 * Zs._noaSlot + 1] = Ks, qs[3 * Zs._noaSlot + 2] = bs, Es.set(os, Zs)
          }
          Zs.lbs++, ss.metadata[ww.A] = Zs
        },
        vN: ss => {
          const ws = ss.metadata[ww.A];
          ws && (ws.lbs--, ws.lbs <= 0 && (Es.delete(ws.Mbs), Qs.push(ws._noaSlot)), ss.metadata[ww.A] = null)
        },
        Pbs: (ss, ws) => {
          const Gs = ss,
            us = ws.metadata[ww.A];
          (Gs._noaSlots ??= []).push(us._noaSlot), (Gs._noaStamps ??= []).push(0), (Gs._noaTerrain ??= []).push(0), Gs.entries.push(ws)
        },
        removeEntry: (ss, ws) => {
          const Gs = ss,
            us = Gs.entries,
            ns = us.indexOf(ws);
          if (ns < 0) return;
          const cs = Gs._noaSlots,
            Es = Gs._noaStamps,
            Ks = Gs._noaTerrain,
            bs = us.length - 1;
          us[ns] = us[bs], cs[ns] = cs[bs], Es[ns] = Es[bs], Ks[ns] = Ks[bs], us.pop(), cs.pop(), Es.pop(), Ks.pop()
        },
        Bus: ss => {
          for (const ws of Es.values()) {
            ws.Jbs.Cbs(ss), ws.Ebs.Cbs(ss);
            for (const Gs of ws.kbs) Gs.Cbs(ss);
            Cs(ws)
          }
        }
      }
    }

    function rw(ss, ws) {
      return ws.set(ss), ws
    }

    function Dw(ss, ws, Gs) {
      const us = ss[ws],
        ns = ss[ws + 1],
        cs = ss[ws + 2],
        Es = ss[ws + 3],
        Ks = ss[ws + 4],
        bs = ss[ws + 5];
      for (let os = 0; os < 24; os += 4) {
        const ss = Gs[os],
          ws = Gs[os + 1],
          Zs = Gs[os + 2];
        if (!(ss * (ss >= 0 ? Es : us) + ws * (ws >= 0 ? Ks : ns) + Zs * (Zs >= 0 ? bs : cs) + Gs[os + 3] >= 0)) return !1
      }
      return !0
    }
    var yw = Gs(41752);
    class Fw {
      constructor(ss, ws) {
        var Gs = ss.Zq;
        Gs.YEs(new ds.c(Gs));
        var us = new Xs.b(bs);
        Gs.gbs = us, us.blocks = [];
        var ns, cs = {},
          Ks = [];
        this.textPlanes = Ks, this.Qbs = () => ns.Qbs(), this.Bus = ss => {
          Zs(us, ss), ns.Bus(ss)
        }, this.xJs = (ws, Gs, Es) => {
          if (!ws.metadata) throw new Error("Mesh should have mesh.metadata property");
          if (!ws.metadata[ww.y] && !ws.metadata[ww.p]) {
            if (!Gs) {
              var bs = us.qbs;
              if (ws.metadata[ww.H] && !ws.parent) {
                bs = Ks;
                var Zs = ws.P_().ybs;
                ws.metadata[ww.I] = Zs.center.length() + Zs.radius, ws.XP = !0
              }
              return bs.push(ws), ws.metadata[ww.k] = bs, void(ws.metadata[ww.p] = !0)
            }
            var Ps = Math.floor(Es[0] / os),
              xs = Math.floor(Es[1] / os),
              qs = Math.floor(Es[2] / os),
              ks = Ps + "|" + xs + "|" + qs,
              Qs = cs[ks];
            if (!Qs) {
              var Ms = [Ps * os, xs * os, qs * os],
                ls = [0, 0, 0];
              ss.YZ.ccs(Ms, null, ls), Qs = Us(ls, os), us.blocks.push(Qs), cs[ks] = Qs, Qs.Mbs = ks
            }
            ns.xJs(ws, Es), ns.Pbs(Qs, ws), Qs.lbs = (Qs.lbs || 0) + 1, ws.metadata[ww.y] = Qs, ws.metadata[ww.t] = !0, ws.XP = !0
          }
        }, this.vN = ss => {
          if (ss.metadata) {
            ss.metadata[ww.p] && ((0, sw.j)(ss.metadata[ww.k], ss), ss.metadata[ww.p] = !1), ss.metadata[ww.k] === Ks && (ss.XP = !1), ss.metadata[ww.k] = void 0, ss.metadata[ww.I] = void 0;
            var ws = ss.metadata[ww.y];
            ws && ws.entries && (ss.metadata[ww.t] && ns.removeEntry(ws, ss), ws.lbs--, ws.lbs <= 0 && (delete cs[ws.Mbs], (0, sw.j)(us.blocks, ws))), ns.vN(ss), ss.metadata[ww.y] = null, ss.metadata[ww.t] = !1
          }
        }, this.Zus = function(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (ss.metadata[ww.y]) {
            if (ss.metadata[ww.t] === ws) return;
            var Gs = ss.metadata[ww.y];
            Gs && Gs.entries && (ws ? ns.Pbs(Gs, ss) : ns.removeEntry(Gs, ss)), ss.metadata[ww.t] = ws
          } else {
            if (ss.metadata[ww.p] === ws) return;
            var cs = ss.metadata[ww.k] || us.qbs;
            ws ? cs.push(ss) : (0, sw.j)(cs, ss), ss.metadata[ww.p] = ws
          }
        };
        var bs = () => {},
          os = ws * ss.YZ.Xo.Oo,
          Zs = (ss, ws) => {
            ss.blocks.forEach((ss => {
              ss.Jbs.Cbs(ws), ss.Ebs.Cbs(ws), ss.kbs.forEach((ss => ss.Cbs(ws))), ss.blocks && Zs(ss, ws)
            }))
          },
          Us = (ss, ws) => {
            var Gs = new Es.AP(ss[0], ss[1], ss[2]),
              us = new Es.AP(ss[0] + ws, ss[1] + ws, ss[2] + ws);
            return new As.e(Gs, us, void 0, void 0, void 0, bs)
          };
        ns = gw(Gs, us, ss.YZ, Us, ((ss, ws) => {
          for (var Gs = 0; Gs < Ks.length; Gs++) {
            var us = Ks[Gs];
            us.isEnabled(!1) && ((0, yw.e)(us, ws) && is.e.prototype.push.call(ss, us))
          }
        }))
      }
    }

    function zw(ss) {
      const {
        holderPosition: ws,
        holderRotation: Gs,
        Lws: us,
        fov: ns,
        near: cs,
        far: Es
      } = ss.model.Vws, Ks = ss.Tbs;
      Ks.position.Hus(ws[0], ws[1], ws[2]), Ks.rotation.Hus(Gs[0], Gs[1], Gs[2]);
      const bs = ss.camera;
      bs.position.Hus(us[0], us[1], us[2]), bs.fov = ns, bs.minZ = cs, bs.maxZ = Es
    }

    function Ow(ss) {
      const ws = ss.NP(),
        Gs = ws,
        us = Gs._gl;
      if (!us || Gs.Fx < 2 || ws.qJs || us.getParameter(us.DEPTH_BITS) < 24) return !1;
      const ns = ss._renderingManager,
        cs = ns.getRenderingGroup(-1),
        Es = ns.getRenderingGroup(0),
        Ks = vs.d.prototype.render;
      return cs.render = function(ss, ws, Gs, us, ns, cs, bs, os, Zs) {
        (ss || Es._empty) && Ks.call(this, ss, ws, Gs, us, ns, cs, bs, os, Zs)
      }, Es.render = function(ss, Gs, ns, Es) {
        let bs = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          os = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Us = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          Ps = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          xs = arguments.length > 8 ? arguments[8] : void 0;
        ss ? Ks.call(this, ss, Gs, ns, Es, bs, os, Us, Ps, xs) : (ws.setAlphaMode(Zs.d.ALPHA_DISABLE), Ks.call(this, null, !1, !1, Es, bs, os, Us, !1), cs._empty || (us.depthRange(1, 1), Ks.call(cs, null, Gs, ns, Es, bs, os, Us, Ps, xs), us.depthRange(0, 1)), Ks.call(this, null, Gs, ns, Es, !1, !1, !1, Ps, xs))
      }, !0
    }

    function Iw(ss, ws) {
      return [ws, Ns.g].map(((ws, Gs) => {
        const us = new ns.b("light", Es.AP.FromArray(ws), ss);
        return us.diffuse = cs.Color3.FromArray([1, 1, 1]), us.specular = cs.Color3.FromArray([1, 1, 1]), us.intensity = Ns.c[Gs], us
      }))
    }
    class ew extends bs.e {
      constructor() {
        super(...arguments), this.heldTexture = null
      }
      get texture() {
        return this.heldTexture
      }
      set texture(ss) {
        var ws;
        this.heldTexture = ss, this.particleTexture = null !== (ws = null === ss || void 0 === ss ? void 0 : ss.mirror) && void 0 !== ws ? ws : null
      }
      isEmitting() {
        return this.isStarted() && !this._stopped
      }
      dispose() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        ss && (this.particleTexture = null, (0, os.C)(this.heldTexture), this.heldTexture = null), super.dispose(ss, ws, Gs)
      }
    }

    function Bw(ss, ws, Gs, us) {
      return ws && !ws.failed ? ws.j_(Gs, us) : new ew(Gs, us, ss)
    }
    const Hw = new WeakMap;

    function Tw(ss, ws, Gs) {
      var us;
      let ns = null !== (us = Hw.get(ss)) && void 0 !== us ? us : null;
      return !ns && ss.NP().Fx >= 2 && (ns = new hs(ss, (ws => {
        console.error(`Particle programs failed in scene ${ss.uid}: ${ws}`)
      })), Hw.set(ss, ns)), Bw(ss, ns, ws, Gs)
    }
    const hw = us.d.Zero();
    const Sw = {
      lEs: function(ss, ws) {
        return new ts(ss, ws.Dp, {
          preserveDrawingBuffer: ws.preserveDrawingBuffer,
          powerPreference: "high-performance",
          alpha: !1,
          stencil: !1
        })
      },
      Rbs: function(ss, ws) {
        ! function(ss, ws, Gs) {
          const us = new as.b(ss.engine);
          ss.Zq = us, us.detachControl(), us.autoClear = !1, Ys.d.MIN_RENDERINGGROUPS = -1;
          for (let cs = Ys.d.MIN_RENDERINGGROUPS; cs <= 1; cs++) us.setRenderingOrder(cs, vs.d.PainterSortCompare, vs.d.PainterSortCompare, vs.d.PainterSortCompare);
          us.setRenderingAutoClearDepthStencil(0, !1), ps.b.Enabled = !1, ss.Ibs = new Fw(ss, Math.round(ws.ebs)), ss.Tbs = new Ls.b("camHolder", us), ss.camera = new Vs.b("camera", new Es.AP(0, 0, 0), us), ss.camera.parent = ss.Tbs, zw(ss), (0, Ns.h)(ss, ((ss, ws, Gs) => (0, fs.k)(ws, Gs, ss.Zq))), us.clearColor = cs.d.FromArray(ws.clearColor), us.ambientColor = cs.Color3.FromArray(ws.ambientColor);
          const ns = Gs(us, ws.tbs);
          us.onNewLightAddedObservable.add((ss => {
            ns.some((ws => ws === ss)) || console.error(`Light "${ss.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
          })), us.skipPointerMovePicking = !0
        }(ss, ws, Iw), Ow(ss.Zq)
      },
      Hbs: zw,
      setBabylonFog: function(ss, ws, Gs, us) {
        const ns = ss.Zq;
        ns.fogMode = 3, ns.fogStart = ws, ns.fogEnd = Gs, ns.fogColor.set(us[0], us[1], us[2])
      },
      Vbs: function(ss, ws, Gs) {
        return ss.engine.Fx >= 2 && !ss.Lbs && (ss.Lbs = new hs(ss.Zq, ss.pbs)), Bw(ss.Zq, ss.Lbs, ws, Gs)
      },
      fbs: function(ss, ws) {
        ss.Zq.xI.forEach((Gs => {
          if (Gs instanceof Hs) return void Gs.Bus(ws, ss.YZ.KU);
          const us = Gs;
          if (us.emitter.getConnectedParticleSystems)
            for (const ss of us._particles) ss.position.set(ss.position.x - ws[0], ss.position.y - ws[1], ss.position.z - ws[2]);
          else {
            if (!us.worldOffset) throw new Error("Particle system has no world offset");
            us.worldOffset.x = -ss.YZ.KU[0], us.worldOffset.y = -ss.YZ.KU[1], us.worldOffset.z = -ss.YZ.KU[2]
          }
        }))
      },
      linesFromArrays: function(ss, ws, Gs) {
        const us = new Ks.e(ws, ss.Zq, null, void 0, void 0, !1);
        return (0, fs.g)(ws, Gs, ss.Zq, us), us
      },
      Uq: Qw,
      Ybs: function(ss, ws) {
        return hw.origin.iW(ws.origin), hw.direction.iW(ws.direction), hw.length = ws.length, hw.epsilon = ws.epsilon, hw.Ybs(ss, !1, void 0, !1, void 0, !0).pickedPoint
      }
    }
  },
  45570: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => vs,
      d: () => Cs,
      f: () => ds
    });
    var us = Gs(44775),
      ns = Gs(45574),
      cs = Gs(45616),
      Es = Gs(45578),
      Ks = Gs(41814),
      bs = Gs(41822),
      os = Gs(41828),
      Zs = Gs(41830),
      Us = Gs(41278),
      Ps = Gs(41240),
      xs = Gs(41242),
      qs = Gs(45583),
      ks = Gs(41210),
      Qs = Gs(41229),
      Ms = Gs(41203);

    function ls(ss, ws) {
      return Object.assign((function(ss, Gs, us, ns) {
        return ws(this.featureState, ss, Gs, us, ns)
      }), {
        ko: ss
      })
    }

    function Cs(ss) {
      const ws = class extends qs.d {
          constructor(ws, Gs) {
            const us = (0, Qs.hb)(ws),
              ns = us && (0, Qs.s)(us, ss.name);
            for (var cs = arguments.length, Es = new Array(cs > 2 ? cs - 2 : 0), Ks = 2; Ks < cs; Ks++) Es[Ks - 2] = arguments[Ks];
            super(ws, ss.name, ss.priority, ns ? ns.defines : ss.defines(...Es), !1), this.featureState = void 0, this.featureState = Gs, this._pluginManager._addPlugin(this), this._enable(!0), (0, Qs.w)(this._material, ss, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return ss.className
          }
          isCompatible(ss) {
            return ss === Ms.d.GLSL || ss === Ms.d.WGSL
          }
        },
        Gs = (0, ks.h)(ss);
      for (const [us, ns] of Object.entries(ks.b)) {
        const cs = ss[us];
        if (cs) {
          const ss = Gs[us];
          Object.defineProperty(ws.prototype, ns, {
            value: ls(cs, ss),
            writable: !0,
            configurable: !0
          })
        }
      }
      return ws
    }
    class ms extends(Cs(Ks.c)) {}
    var gs = Gs(44346),
      rs = Gs(45585),
      Ds = Gs(45590);

    function ys(ss, ws, Gs) {
      return (0, Ds.h)(Gs, ws.urls, (() => async function(ss, ws, Gs) {
        const {
          width: us
        } = ss[0].getSize(), ns = ss.map(((ss, Gs) => {
          var ns;
          const cs = Math.round(ss.getSize().height / us),
            Es = null === ws || void 0 === ws ? void 0 : ws[Gs];
          return {
            pixels: Es && Es.byteLength === us * us * cs * 4 ? Es : null !== (ns = Fs.get(ss.getInternalTexture())) && void 0 !== ns ? ns : ss._readPixelsSync(),
            layers: cs
          }
        })), cs = Math.min(Gs.NP().getCaps().texture2DArrayMaxLayerCount, 256), Ks = (0, Ds.d)(ns, us, cs).map((ss => {
          let {
            pixels: ws,
            layers: ns
          } = ss;
          return {
            atlas: new rs.e(ws, us, us, ns, gs.d.TEXTUREFORMAT_RGBA, Gs, !0, !1, Es.b.NEAREST_NEAREST_MIPLINEAR),
            layers: ns
          }
        }));
        return ss.forEach(((ss, ws) => {
          const us = ss.getInternalTexture();
          Fs.has(us) || (! function(ss, ws) {
            const Gs = ws.createRawTexture(new Uint8Array(4), 1, 1, gs.d.TEXTUREFORMAT_RGBA, !1, !1, Es.b.NEAREST_SAMPLINGMODE);
            ss._hardwareTexture.release(), ws.unbindAllTextures(), Gs._swapAndDie(ss, !1)
          }(us, Gs.NP()), Fs.set(us, ns[ws].pixels))
        })), Ks
      }(ss, ws.pixels, Gs)))
    }
    const Fs = new WeakMap;
    var zs = Gs(41832);
    class Os extends(Cs(bs.j)) {
      constructor(ss, ws) {
        super(ss, ws), this.loaded = new Set, this.mirrors = void 0, this.mirrors = ws.textures.map((ss => ss.mirror)), ws.useWebGL2 && !ws.imagesPerAtlas.length && ws.textureAtlases.splice(0, ws.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((ss, ws) => {
          ss.onLoadObservable.add((ss => {
            this.setTextureArrayData(ss, ws).catch((ss => {
              console.error(`Failed to build the texture arrays, at atlas ${ws}`, ss)
            }))
          }))
        })), (0, zs.m)(ws, ss.shaderLanguage)
      }
      async setTextureArrayData(ss, ws) {
        const Gs = this.featureState,
          {
            width: us,
            height: ns
          } = ss.getSize(),
          cs = this._material.shaderLanguage;
        if (!Gs.useWebGL2) return void(0, zs.f)(this._material, Gs, ws, us, Math.round(ns / us), cs);
        if (this.loaded.add(ws), this.loaded.size < this.mirrors.length) return;
        const Es = await ys(this.mirrors, Gs.sources, this._material.RY());
        (0, zs.e)(this._material, Gs, Es, us, cs)
      }
    }
    var Is = Gs(45599),
      es = Gs(44813),
      Bs = Gs(41090),
      Hs = Gs(45604),
      Ts = Gs(44917),
      hs = Gs(44803),
      Ss = Gs(45547),
      ts = Gs(41478),
      Rs = Gs(45609);
    class Ws extends Is.d {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const Vs = {
      Mesh: Hs.b,
      TransformNode: Ss.b,
      oo: Is.d,
      VertexBuffer: Is.f,
      BoundingInfo: es.c,
      AP: Bs.AP,
      ArenaBuffer: Ws,
      SubMesh: hs.d,
      VertexData: Ts.e,
      MirroredGeometry: Rs.e,
      meshFromArrays: Rs.g,
      plainMeshFromArrays: Rs.k
    };
    (0, ts.c)(Vs);
    var Ls = Gs(41312);
    class ps extends(Cs(Zs.k)) {
      constructor(ss, ws) {
        if (super(ss, ws), ss instanceof us.StandardMaterial && ws.dirLightCount > 0) {
          const ws = ss,
            Gs = ws._blockDirtyMechanism;
          ws._blockDirtyMechanism = !0, ss.disableLighting = !0, ws._blockDirtyMechanism = Gs;
          const us = (0, Qs.hb)(ss);
          us && (us.disableLighting = !0, (0, Qs.db)(us))
        }(0, Ls.i)(ss)
      }
      dispose(ss) {
        (0, Ls.j)(this._material), super.dispose(ss)
      }
    }

    function vs(ss, ws) {
      if (!(ws instanceof us.StandardMaterial) || ws.specularTexture) return;
      const {
        r: Gs,
        g: ns,
        b: cs
      } = ws.specularColor;
      0 === Gs && 0 === ns && 0 === cs && (ss.SPECULARTERM = !1)
    }(0, Zs.h)({
      disableUnusedSpecularTerm: vs
    });
    var Ys = Gs(41250),
      as = Gs(41491);
    const fs = new RegExp(`^#define ${os.c}\\s*$`, "m");
    class Ns extends(Cs(os.g)) {
      constructor(ss, ws) {
        super(ss, ws), this.SP = !1, ws.ditherOnlyWhileFading && (as.f.add(ss), this.prewarmDitherTwins(ss))
      }
      prewarmDitherTwins(ss) {
        const ws = new WeakSet;
        ss.onEffectCreatedObservable.add((Gs => {
          let {
            effect: us,
            subMesh: ns
          } = Gs;
          if (this.featureState.prewarmingDither || ws.has(us)) return;
          ws.add(us);
          const cs = null === ns || void 0 === ns ? void 0 : ns.getMesh();
          cs && !fs.test(us.defines) && ss.RY().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(cs) || ws.delete(us)
          }))
        }))
      }
      prewarmDither(ss) {
        if (this.SP || ss.IH()) return !1;
        const ws = new hs.d(0, 0, 0, 0, 0, ss, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(ss, ws)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== ws.effect
      }
      dispose(ss) {
        this.SP = !0, super.dispose(ss)
      }
    }
    class Xs extends(Cs(Us.e)) {}
    const As = new Map;

    function ds(ss, ws) {
      As.set(ss, ws)
    }
    ds(Ks.c, ms), ds(bs.j, Os), ds(os.g, Ns), ds(Zs.k, ps), ds(Us.e, Xs), (0, Ps.e)({
      create: (ss, ws) => {
        const Gs = new us.StandardMaterial(ss.name, ws);
        return (0, Ys.n)(ss, Gs), Gs.detailMap._pluginDefineNames
      },
      write: (ss, ws, Gs) => {
        (0, Ys.R)(ss.mirror, ws, Gs)
      },
      addFeature: (ss, ws, Gs) => {
        const us = As.get(ws.feature);
        if (!us) throw new Error(`${ws.feature.name} has no plugin class (registerPluginClass)`);
        new us(ss.mirror, ws.state, ...Gs)
      },
      texture: (ss, ws, Gs) => {
        let {
          url: us,
          noMipmap: ns,
          invertY: cs,
          samplingMode: Ks,
          data: bs,
          sets: os
        } = Gs;
        if (!bs) {
          const Gs = new Es.b(us, ws, ns, cs, Ks, null, ((ss, ws) => {
            (0, xs.Z)(us, (0, xs.nb)(ss, ws))
          }));
          return Object.assign(Gs, os), void(0, xs.L)(ss, Gs)
        }
        const Zs = {},
          Us = new Promise(((ss, ws) => {
            Zs.onLoad = ss, Zs.onError = (ss, Gs) => {
              ws(new Error(`${bs.context}: ${(null===Gs||void 0===Gs?void 0:Gs.message)||ss||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: Ps,
            bytes: qs,
            label: ks
          } = bs,
          Qs = {
            noMipmap: ns,
            invertY: !1,
            samplingMode: Ks,
            ...Zs,
            mimeType: Ps,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          Ms = new Es.b(null, ws, Qs);
        Ys.p.set(Ms, Us), Object.assign(Ms, os), Ms.updateURL(us, qs);
        const ls = Ms.getInternalTexture();
        ls && (ls.label = ks), ss.uvSet = Ms.coordinatesIndex, ss.matrix.set((0, Ys.H)(Ms)), (0, xs.L)(ss, Ms)
      },
      cube: (ss, ws, Gs) => {
        let {
          rootUrl: us,
          files: cs,
          noMipmap: Ks,
          luminance: bs
        } = Gs;
        const {
          samplingMode: os
        } = ss.sampler, Zs = os === (0, xs.z)(Ks) ? null : () => {
          (0, Ys.E)(Us, os)
        }, Us = new ns.d(us, ws, null, Ks, cs, Zs, null, (0, xs.v)(bs));
        Us.coordinatesMode = Es.b.SKYBOX_MODE, (0, xs.L)(ss, Us)
      },
      canvas: (ss, ws, Gs) => {
        let {
          width: us,
          height: ns,
          mipmaps: Ks,
          samplingMode: bs,
          hasAlpha: os = !1,
          wrap: Zs = Es.b.CLAMP_ADDRESSMODE
        } = Gs;
        const Us = new cs.e(ws, {
          width: us,
          height: ns
        }, ss, Ks, bs);
        Us.hasAlpha = os, Us.wrapU = Zs, Us.wrapV = Zs;
        const Ps = (0, Ys.v)(Us);
        return (0, Ys.y)(Ps, Us), Ps
      }
    })
  },
  45609: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Zs,
      g: () => Us,
      k: () => Ps
    });
    var us = Gs(45599),
      ns = Gs(44572),
      cs = Gs(44813),
      Es = Gs(44925),
      Ks = Gs(45604),
      bs = Gs(44917),
      os = Gs(41363);
    class Zs extends Es.c {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (ss, ws) => {
          this.releaseUnlessInstanced(ws)
        }, this.onLinked = null
      }
      link(ss) {
        var ws;
        (0, os.m)(ss), this.model = ss, null === (ws = this.onLinked) || void 0 === ws || ws.call(this, ss)
      }
      relink() {
        this.release();
        const ss = [];
        for (const ns of Object.values(this._vertexBuffers))
          if (!ns.getIsInstanced()) {
            const {
              byteOffset: ws,
              byteStride: Gs,
              type: us,
              normalized: cs
            } = ns;
            ss.push({
              kind: ns.getKind(),
              data: ns.getData(),
              offset: ws,
              stride: Gs,
              components: ns.getSize(),
              glType: us,
              isNormalized: cs
            })
          } const ws = this._indices.length ? this._indices : null,
          {
            minimum: Gs,
            maximum: us
          } = this.extend;
        this.link(new os.g(ss, ws, this.getTotalVertices(), new Float64Array(Gs.MJs()), new Float64Array(us.MJs())))
      }
      copy(ss) {
        if (!this.model) return super.copy(ss);
        const ws = new Zs(ss, this.RY()),
          Gs = this.lJs(void 0, !0);
        Gs && ws.setIndices(Gs);
        let Es = !1;
        for (const cs in this._vertexBuffers) {
          const ss = this._vertexBuffers[cs],
            Gs = ss.getData();
          if (!Gs) continue;
          const Ks = ss.getSize(),
            {
              type: bs,
              byteOffset: os,
              byteStride: Zs,
              normalized: Us
            } = ss;
          Es ||= ss.isUpdatable();
          const Ps = ss.getIsInstanced() ? (Gs instanceof Array ? 4 * Gs.length : Gs.byteLength) / Zs : this.getTotalVertices(),
            xs = (0, ns.q)(Gs, Ks, bs, os, Zs, Ps, !0),
            qs = {
              updatable: ss.isUpdatable(),
              stride: Ks,
              type: bs,
              normalized: Us,
              takeBufferOwnership: !0,
              instanced: ss.getIsInstanced()
            };
          ws.setVerticesBuffer(new us.f(this.NP(), xs, cs, qs), Ps)
        }
        return ws._updatable = Es, ws._boundingInfo = new cs.c(this.extend.minimum, this.extend.maximum), ws.relink(), ws
      }
      static mergeMeshes(ss, ws, Gs, us, ns, cs) {
        const bs = ss[0].RY(),
          os = new Ks.b(ss[0].name + "_merged", bs),
          Us = new Zs(Es.c.RandomId(), bs, void 0, !1, os);
        try {
          if (!Ks.b.MergeMeshes(ss, ws, Gs, os, ns, cs)) return os.dispose(), null
        } catch (Ps) {
          throw os.dispose(), Ps
        }
        return Us.relink(), os
      }
      removeVerticesData(ss) {
        this.releaseUnlessInstanced(ss), super.removeVerticesData(ss)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(ss) {
        var ws;
        ss && null !== (ws = this.getVertexBuffer(ss)) && void 0 !== ws && ws.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, os.r)(this.model), this.model = null)
      }
    }

    function Us(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Ks.b(ss, Gs);
      const ns = (0, os.l)(ws),
        {
          positions: cs,
          normals: Us,
          uvs: Ps,
          indices: xs,
          named: qs = {}
        } = ws,
        ks = new bs.e;
      ks.positions = cs, ks.normals = null !== Us && void 0 !== Us ? Us : null, ks.uvs = null !== Ps && void 0 !== Ps ? Ps : null, ks.indices = xs;
      const Qs = new Zs(Es.c.RandomId(), Gs, ks, !1, us);
      for (const {
          kind: Es,
          components: Ks
        }
        of ns.vertexAttributes) Es in qs && us.setVerticesData(Es, qs[Es], !1, Ks);
      return Qs.link(ns), us
    }

    function Ps(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const ns = new Ks.b(ss, Gs),
        {
          positions: cs,
          normals: Es,
          uvs: os,
          indices: Zs
        } = ws;
      return Object.assign(new bs.e, {
        positions: cs,
        normals: Es,
        uvs: os,
        indices: Zs
      }).applyToMesh(ns, us), ns
    }
  },
  42757: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us,
      f: () => Es,
      g: () => cs,
      h: () => ns,
      i: () => Ks,
      j: () => os,
      n: () => Zs,
      p: () => bs
    });
    const us = 16,
      ns = 256,
      cs = {
        position: 0,
        time: 3,
        direction: 4,
        lifeTime: 7,
        size: 8,
        seed: 9,
        colour: 12
      },
      Es = 16,
      Ks = 256,
      bs = {
        gravity: 0,
        colorCount: 3,
        colorDead: 4,
        velocityCount: 8,
        remapCount: 9,
        ramp: 10,
        colorPositions: 12,
        color1: 12 + us,
        color2: 12 + 5 * us,
        Vq: 12 + 9 * us,
        remap: 12 + 13 * us
      },
      os = 12 + 17 * us,
      Zs = [bs.colorCount, bs.velocityCount, bs.remapCount, bs.ramp]
  },
  42752: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Qs,
      c: () => Cs
    });
    var us = Gs(41124),
      ns = Gs(41090),
      cs = Gs(41242),
      Es = Gs(42757);
    class Ks {
      constructor(ss) {
        this.capacity = ss, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
        const ws = Math.max(1, ss);
        this.records = new Float32Array(ws * Es.f), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(ws).fill(-1 / 0)
      }
      restart() {
        this.cursor = 0, this.highWater = 0
      }
      clear() {
        this.deaths.fill(-1 / 0), this.restart(), this.uploadFrom = -1, this.wrapTo = 0
      }
      freeSlot(ss) {
        const ws = this.capacity;
        for (let Gs = 0; Gs < ws; Gs++) {
          const Gs = this.cursor;
          if (this.cursor = Gs + 1 === ws ? 0 : Gs + 1, this.deaths[Gs] <= ss) return Gs
        }
        return -1
      }
      written(ss, ws) {
        this.deaths[ss] = ws, ss >= this.highWater && (this.highWater = ss + 1), this.uploadFrom < 0 ? (this.uploadFrom = ss, this.uploadTo = ss + 1) : ss >= this.uploadFrom && 0 === this.wrapTo ? this.uploadTo = Math.max(this.uploadTo, ss + 1) : this.wrapTo = Math.max(this.wrapTo, ss + 1)
      }
      shiftTimes(ss) {
        const ws = this.records,
          Gs = this.highWater * Es.f;
        for (let us = Es.g.time; us < Gs; us += Es.f) ws[us] -= ss;
        this.highWater > 0 && (this.uploadFrom = 0, this.uploadTo = this.highWater, this.wrapTo = 0)
      }
      takeUploads(ss) {
        this.uploadFrom >= 0 && (ss(this.uploadFrom, this.uploadTo), this.wrapTo > 0 && ss(0, this.wrapTo)), this.uploadFrom = -1, this.wrapTo = 0
      }
      liveCount(ss) {
        let ws = 0;
        for (let Gs = 0; Gs < this.highWater; Gs++) this.deaths[Gs] > ss && ws++;
        return ws
      }
      drawCount() {
        return this.highWater
      }
      drawStart() {
        return this.cursor < this.highWater ? this.cursor : 0
      }
    }
    var bs = Gs(41189),
      os = Gs(42765),
      Zs = Gs(42767),
      Us = Gs(42771);
    class Ps {
      constructor() {
        this.particleEmitterType = new Zs.b, this.texture = null, this.blendMode = Us.d, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = .01, this.gravity = ns.AP.Zero(), this.worldOffset = new ns.AP(0, 0, 0), this.color1 = new bs.d(1, 1, 1, 1), this.color2 = new bs.d(1, 1, 1, 1), this.colorDead = new bs.d(0, 0, 0, 1), this.useRampGradients = !1, this.disposeOnStop = !1, this.colorGradients = null, this.velocityGradients = null, this.colorRemapGradients = null, this.rampGradients = null
      }
      get direction1() {
        var ss;
        return null !== (ss = xs(this).direction1) && void 0 !== ss ? ss : ns.AP.Zero()
      }
      set direction1(ss) {
        const ws = xs(this);
        ws.direction1 && (ws.direction1 = ss)
      }
      get direction2() {
        var ss;
        return null !== (ss = xs(this).direction2) && void 0 !== ss ? ss : ns.AP.Zero()
      }
      set direction2(ss) {
        const ws = xs(this);
        ws.direction2 && (ws.direction2 = ss)
      }
      get minEmitBox() {
        var ss;
        return null !== (ss = xs(this).minEmitBox) && void 0 !== ss ? ss : ns.AP.Zero()
      }
      set minEmitBox(ss) {
        const ws = xs(this);
        ws.minEmitBox && (ws.minEmitBox = ss)
      }
      get maxEmitBox() {
        var ss;
        return null !== (ss = xs(this).maxEmitBox) && void 0 !== ss ? ss : ns.AP.Zero()
      }
      set maxEmitBox(ss) {
        const ws = xs(this);
        ws.maxEmitBox && (ws.maxEmitBox = ss)
      }
      createBoxEmitter(ss, ws, Gs, us) {
        const ns = new Zs.b;
        return this.particleEmitterType = ns, ns.direction1 = ss, ns.direction2 = ws, ns.minEmitBox = Gs, ns.maxEmitBox = us, ns
      }
      addColorGradient(ss, ws, Gs) {
        return this.colorGradients ??= [], this.colorGradients.push(new os.c(ss, ws, Gs)), this.colorGradients.sort(qs), this
      }
      removeColorGradient(ss) {
        return ks(this.colorGradients, ss), this
      }
      getColorGradients() {
        return this.colorGradients
      }
      addVelocityGradient(ss, ws, Gs) {
        return this.velocityGradients ??= [], this.velocityGradients.push(new os.j(ss, ws, Gs)), this.velocityGradients.sort(qs), this
      }
      getVelocityGradients() {
        return this.velocityGradients
      }
      addColorRemapGradient(ss, ws, Gs) {
        return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new os.j(ss, ws, Gs)), this.colorRemapGradients.sort(qs), this
      }
      getColorRemapGradients() {
        return this.colorRemapGradients
      }
      addRampGradient(ss, ws) {
        return this.rampGradients ??= [], this.rampGradients.push(new os.f(ss, ws)), this.rampGradients.sort(qs), this
      }
      removeRampGradient(ss) {
        return ks(this.rampGradients, ss), this
      }
      getRampGradients() {
        return this.rampGradients
      }
    }

    function xs(ss) {
      return ss.particleEmitterType
    }

    function qs(ss, ws) {
      return ss.gradient < ws.gradient ? -1 : ss.gradient > ws.gradient ? 1 : 0
    }

    function ks(ss, ws) {
      const Gs = ss ? ss.findIndex((ss => ss.gradient === ws)) : -1;
      Gs >= 0 && ss.splice(Gs, 1)
    }
    class Qs extends Ps {
      constructor(ss, ws, Gs) {
        super(), this.name = ss, this.host = Gs, this.onDispose = Ms, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = ns.AP.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 / 0, this.newPartsExcess = 0, this.started = !1, this.stopped = !1, this.alive = !1, this.SP = !1, this.emitterMatrix = new ns.Matrix, this.inverseEmitterMatrix = new ns.Matrix, this.spawned = {
          position: new ns.AP,
          direction: new ns.AP
        }, this.ring = new Ks(ws)
      }
      get emitter() {
        return this.emitterValue
      }
      set emitter(ss) {
        var ws;
        null === (ws = this.emitterDisposed) || void 0 === ws || ws.remove(), this.emitterDisposed = null, this.emitterValue = ss, ss && ms(ss) && (this.emitterDisposed = ss.VY.add((() => {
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
        return !this.SP && null !== this.emitterValue && this.host.canDraw(this)
      }
      dispose() {
        var ss;
        let ws = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this.SP || (this.SP = !0, null === (ss = this.emitterDisposed) || void 0 === ss || ss.remove(), this.emitterDisposed = null, ws && ((0, cs.C)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
      }
      reset() {
        this.liveUntil = -1 / 0, this.alive = !1, this.ring.clear()
      }
      getActiveCount() {
        return this.ring.liveCount(this.time)
      }
      animateIfActive(ss) {
        const ws = this.emitter;
        return !!ws && !(ms(ws) && !ws.isEnabled()) && this.animate(ss)
      }
      animate(ss) {
        if (!this.started) return !1;
        if (!this.isReady()) return this.endIfSpent(), !1;
        const ws = this.updateSpeed * ss;
        let Gs;
        return this.manualEmitCount > -1 ? (Gs = this.manualEmitCount, this.newPartsExcess = 0, this.manualEmitCount = 0) : (Gs = this.emitRate * ws | 0, this.newPartsExcess += this.emitRate * ws - Gs), this.newPartsExcess > 1 && (Gs += this.newPartsExcess | 0, this.newPartsExcess -= this.newPartsExcess | 0), this.stopped && (Gs = 0), this.alive = this.liveUntil > this.time, this.time += ws, this.time - this.epoch > 4096 && (this.ring.shiftTimes(this.time - this.epoch), this.epoch = this.time), Gs > 0 && this.spawn(Gs), !(this.stopped && !this.alive && this.end()) && (0 === this.manualEmitCount && this.disposeOnStop && (this.stopped = !0), !0)
      }
      endIfSpent() {
        this.started && this.stopped && !this.SP && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
      }
      end() {
        var ss;
        return this.started = !1, null === (ss = this.onAnimationEnd) || void 0 === ss || ss.call(this), !!this.SP || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
      }
      hasLiveParticles() {
        return this.liveUntil > this.time
      }
      drawOffset(ss, ws) {
        ss[ws] = this.anchor[0] + this.shift[0] + this.worldOffset.x, ss[ws + 1] = this.anchor[1] + this.shift[1] + this.worldOffset.y, ss[ws + 2] = this.anchor[2] + this.shift[2] + this.worldOffset.z
      }
      drawTime() {
        return this.time - this.epoch
      }
      Bus(ss, ws) {
        this.emitterValue && ms(this.emitterValue) ? (this.shift[0] -= ss[0], this.shift[1] -= ss[1], this.shift[2] -= ss[2]) : this.worldOffset.set(-ws[0], -ws[1], -ws[2])
      }
      spawn(ss) {
        var ws, Gs;
        const cs = this.emitterValue,
          Ks = ms(cs) ? cs.getWorldMatrix() : ns.Matrix.TranslationToRef(cs.x, cs.y, cs.z, this.emitterMatrix);
        Ks.invertToRef(this.inverseEmitterMatrix);
        const {
          position: bs,
          direction: os
        } = this.spawned, Zs = this.spawned, Us = this.ring, Ps = this.liveUntil <= this.time;
        Ps && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, Us.restart());
        const {
          records: xs,
          recordBits: qs
        } = Us, ks = Es.g, Qs = null === (ws = this.getColorGradients()) || void 0 === ws ? void 0 : ws[0], Ms = Qs ? Qs.color1 : this.color1, ls = Qs ? null !== (Gs = Qs.color2) && void 0 !== Gs ? Gs : Qs.color1 : this.color2;
        for (let ns = 0; ns < ss; ns++) {
          const ss = Us.freeSlot(this.time);
          if (ss < 0) break;
          const ws = (0, us.RandomRange)(this.minLifeTime, this.maxLifeTime),
            Gs = (0, us.RandomRange)(this.minEmitPower, this.maxEmitPower);
          this.particleEmitterType.startPositionFunction(Ks, bs, Zs, !1), this.particleEmitterType.startDirectionFunction(Ks, os, Zs, !1, this.inverseEmitterMatrix), 0 === Gs ? os.set(0, 0, 0) : os.scaleInPlace(Gs);
          const cs = (0, us.RandomRange)(this.minSize, this.maxSize);
          Ps && 0 === ns && (this.anchor[0] = bs.x, this.anchor[1] = bs.y, this.anchor[2] = bs.z);
          const Qs = ss * Es.f;
          xs[Qs + ks.position] = bs.x - this.anchor[0] - this.shift[0], xs[Qs + ks.position + 1] = bs.y - this.anchor[1] - this.shift[1], xs[Qs + ks.position + 2] = bs.z - this.anchor[2] - this.shift[2], xs[Qs + ks.time] = this.time - this.epoch, xs[Qs + ks.direction] = os.x, xs[Qs + ks.direction + 1] = os.y, xs[Qs + ks.direction + 2] = os.z, xs[Qs + ks.lifeTime] = ws, xs[Qs + ks.size] = cs, qs[Qs + ks.seed] = 4294967296 * Math.random() >>> 0;
          const Cs = Math.random();
          xs[Qs + ks.colour] = Ms.r + (ls.r - Ms.r) * Cs, xs[Qs + ks.colour + 1] = Ms.g + (ls.g - Ms.g) * Cs, xs[Qs + ks.colour + 2] = Ms.b + (ls.b - Ms.b) * Cs, xs[Qs + ks.colour + 3] = Ms.a + (ls.a - Ms.a) * Cs;
          const ms = this.time + ws;
          ms > this.liveUntil && (this.liveUntil = ms), Us.written(ss, ms)
        }
      }
    }

    function Ms() {}
    const ls = 5;

    function Cs(ss, ws) {
      const Gs = [];
      let us = 0;
      for (const ns of ss) ns.isReady() || (us++, Gs.length < ls && Gs.push(`${ws} particle system ${ns.name}`));
      return us > Gs.length && Gs.push(`${us-Gs.length} more ${ws} particle systems`), Gs
    }

    function ms(ss) {
      return void 0 !== ss.position
    }
  },
  57488: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Qs,
      c: () => Ks,
      g: () => Es,
      h: () => os
    });
    var us = Gs(41189),
      ns = Gs(42765),
      cs = Gs(42757);

    function Es(ss, ws, Gs, us) {
      const ns = cs.p;
      ws.fill(0), ss.gravity.toArray(ws, ns.gravity), ss.colorDead.toArray(ws, ns.colorDead), Gs[ns.ramp] = ss.useRampGradients ? 1 : 0;
      const Es = ss.getColorGradients(),
        Ks = Ps(ss, Es, "colour", us);
      Gs[ns.colorCount] = Ks;
      for (let cs = 0; cs < Ks; cs++) {
        var bs;
        const ss = Es[xs(Es, cs)];
        ws[ns.colorPositions + cs] = ss.gradient, ss.color1.toArray(ws, ns.color1 + 4 * cs), (null !== (bs = ss.color2) && void 0 !== bs ? bs : ss.color1).toArray(ws, ns.color2 + 4 * cs)
      }
      const os = ss.getVelocityGradients(),
        Zs = Ps(ss, os, "Vq", us);
      Gs[ns.velocityCount] = Zs;
      for (let cs = 0; cs < Zs; cs++) ls(ws, ns.Vq + 4 * cs, os[xs(os, cs)]);
      const Us = ss.useRampGradients ? ss.getColorRemapGradients() : null,
        qs = Ps(ss, Us, "colour remap", us);
      Gs[ns.remapCount] = qs;
      for (let cs = 0; cs < qs; cs++) ls(ws, ns.remap + 4 * cs, Us[xs(Us, cs)])
    }

    function Ks() {
      return {
        key: [],
        texels: new Uint8Array(4 * cs.h)
      }
    }
    const bs = [];

    function os(ss, ws) {
      return Zs(ss, bs), !Ms(bs, ws.key) && (ws.key.length = 0, ws.key.push(...bs), ws.key.length > 0 && function(ss, ws) {
        for (let Gs = 0; Gs < cs.h; Gs++) ns.n.GetCurrentGradient(Gs / cs.h, ss, ((ss, ws, Gs) => {
          us.Color3.LerpToRef(ss.color, ws.color, Gs, Us)
        })), ws[4 * Gs] = 255 * Us.r, ws[4 * Gs + 1] = 255 * Us.g, ws[4 * Gs + 2] = 255 * Us.b, ws[4 * Gs + 3] = 255
      }(ss.getRampGradients(), ws.texels), !0)
    }

    function Zs(ss, ws) {
      ws.length = 0;
      const Gs = ss.useRampGradients ? ss.getRampGradients() : null;
      if (null !== Gs && void 0 !== Gs && Gs.length) {
        ws.push(Gs.length);
        for (const ss of Gs) ws.push(ss.gradient, ss.color.r, ss.color.g, ss.color.b)
      }
    }
    const Us = new us.Color3;

    function Ps(ss, ws, Gs, us) {
      return ws ? ws.length > cs.e ? (us(`particleStops:${Gs}`, `GPU particles use the first 2 and last ${cs.e-2} of more than ${cs.e} ${Gs} gradient stops (${ss.name})`), cs.e) : ws.length : 0
    }

    function xs(ss, ws) {
      return ws < 2 || ss.length <= cs.e ? ws : ss.length - cs.e + ws
    }
    const qs = new Float32Array(cs.j),
      ks = new Uint32Array(qs.buffer);

    function Qs(ss, ws, Gs) {
      return Es(ss, qs, ks, Gs), ws && Ms(ks, ws) ? null : ks.slice()
    }

    function Ms(ss, ws) {
      if (ss.length !== ws.length) return !1;
      for (let Gs = 0; Gs < ss.length; Gs++)
        if (ss[Gs] !== ws[Gs]) return !1;
      return !0
    }

    function ls(ss, ws, Gs) {
      var us;
      ss[ws] = Gs.gradient, ss[ws + 1] = Gs.factor1, ss[ws + 2] = null !== (us = Gs.factor2) && void 0 !== us ? us : Gs.factor1
    }
  },
  45590: (ss, ws, Gs) => {
    function us(ss, ws, Gs) {
      const us = ws * ws * 4,
        ns = ss[0].layers,
        cs = ns * (ss.length - 1) + ss[ss.length - 1].layers,
        Es = new Uint8Array(cs * us);
      ss.forEach(((ws, Gs) => {
        const cs = Gs + 1 < ss.length ? Math.min(ws.layers, ns) : ws.layers;
        Es.set(new Uint8Array(ws.pixels.buffer, ws.pixels.byteOffset, cs * us), Gs * ns * us)
      }));
      const Ks = Math.max(1, Math.min(cs, Gs || cs));
      if (Ks === cs) return [{
        pixels: Es,
        layers: cs
      }];
      const bs = [];
      for (let os = 0; os < cs; os += Ks) {
        const ss = Math.min(cs, os + Ks);
        bs.push({
          pixels: Es.slice(os * us, ss * us),
          layers: ss - os
        })
      }
      return bs
    }
    Gs.d(ws, {
      d: () => us,
      h: () => cs
    });
    const ns = new WeakMap;

    function cs(ss, ws, Gs) {
      var us, cs;
      const Es = null !== (us = ns.get(ss)) && void 0 !== us ? us : new Map;
      ns.set(ss, Es);
      const Ks = null !== (cs = Es.get(ws[0])) && void 0 !== cs ? cs : [];
      Es.set(ws[0], Ks);
      const bs = Ks.find((ss => ss.urls.length === ws.length && ss.urls.every(((ss, Gs) => ss === ws[Gs]))));
      if (bs) return bs.built;
      const os = {
        urls: [...ws],
        built: Gs()
      };
      return Ks.push(os), os.built.catch((() => {
        Ks.splice(Ks.indexOf(os), 1)
      })), os.built
    }
  },
  42771: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => cs,
      d: () => ns,
      f: () => bs,
      j: () => Us
    });
    var us = Gs(41183);
    const ns = 0,
      cs = 3,
      Es = 4,
      Ks = new Map([
        [ns, us.b.ALPHA_ONEONE],
        [1, us.b.ALPHA_COMBINE],
        [2, us.b.ALPHA_ADD],
        [cs, us.b.ALPHA_MULTIPLY],
        [-1, us.b.ALPHA_SUBTRACT]
      ]);

    function bs(ss) {
      var ws;
      return null !== (ws = Ks.get(ss)) && void 0 !== ws ? ws : ss
    }
    const os = [cs, 2],
      Zs = new Map;

    function Us(ss) {
      if (ss === Es) return os;
      let ws = Zs.get(ss);
      return ws || (ws = [ss], Zs.set(ss, ws)), ws
    }
  },
  57485: (ss, ws, Gs) => {
    function us() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const ws = new Set;
      return (Gs, us) => {
        ws.has(Gs) || (ws.add(Gs), console.warn(ss + us))
      }
    }
    Gs.d(ws, {
      b: () => us
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);