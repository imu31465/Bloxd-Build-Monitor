export const id = 0;
export const ids = [0];
export const modules = {
  43341: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      CapeMaterialPlugin: () => Ns,
      HueTintMaterialPlugin: () => cs,
      LifeformMaterialPlugin: () => Gs,
      OverlayMaterialPlugin: () => Cs
    });
    var Ts = fs(43345),
      ws = fs(40025);
    class Ds extends((0, Ts.h)(ws.e)) {}(0, Ts.l)(ws.e, Ds);
    var Ks = fs(39283);
    class ls extends((0, Ts.h)(Ks.f)) {}(0, Ts.l)(Ks.f, ls);
    var Fs = fs(39858);
    class vs extends((0, Ts.h)(Fs.g)) {}(0, Ts.l)(Fs.g, vs);
    var Us = fs(39310),
      Hs = fs(42650),
      as = fs(39307);
    class Bs extends((0, Ts.h)(as.d)) {
      constructor(ss, Qs, fs) {
        super(ss, Qs, fs), (0, Us.j)(ss)
      }
      dispose(ss) {
        (0, Us.l)(this._material), super.dispose(ss)
      }
    }(0, Ts.l)(as.d, Bs), (0, as.e)({
      disableUnusedSpecularTerm: Ts.d,
      isLightingDisabled: ss => ss instanceof Hs.StandardMaterial && ss.disableLighting
    });
    var Os = fs(40766);
    class As extends((0, Ts.h)(Os.f)) {}(0, Ts.l)(Os.f, As);
    var Ms = fs(40871),
      ys = fs(39170),
      es = fs(40152),
      ns = fs(39298);
    class Ns extends((0, Ts.h)(Ms.e)) {}(0, Ts.l)(Ms.e, Ns);
    class cs extends((0, Ts.h)(ys.b)) {}(0, Ts.l)(ys.b, cs);
    class Gs extends((0, Ts.h)(es.i)) {}(0, Ts.l)(es.i, Gs);
    class Cs extends((0, Ts.h)(ns.c)) {}(0, Ts.l)(ns.c, Cs)
  },
  54382: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      addBabylonLights: () => dQ,
      createSceneParticleSystem: () => uQ,
      default: () => pQ
    });
    var Ts = fs(54391),
      ws = (fs(42375), fs(43335), fs(42871), fs(54402)),
      Ds = fs(39164),
      Ks = fs(39044),
      ls = fs(54414),
      Fs = fs(54418),
      vs = fs(39230),
      Us = (fs(43345), fs(54432)),
      Hs = fs(54425),
      as = fs(40793),
      Bs = fs(54437),
      Os = fs(42261),
      As = fs(40780);
    const Ms = "gpuParticles",
      ys = "gpuParticlesSummed",
      es = As.w,
      ns = ss => ss / 4,
      Ns = (ss, Qs, fs, Ts) => Array.from({
        length: Qs
      }, ((ws, Ds) => `(${((ss,Qs,fs)=>0===Qs?`${ss} < 1`:Qs===fs-1?`${ss} >= ${Qs}`:`${ss} == ${Qs}`)(ss,Ds,Qs)} ? ${fs(Ds)} : ${Ts})`)).join("\n\t\t+ "),
      cs = (ss, Qs, fs) => `vec4 ${ss}(int i) {\n\treturn ${Ns("i",fs,(ss=>`gpuParticleSystem[${Qs+ss}]`),"vec4(0.0)")};\n}\n`,
      Gs = `\n${cs("colorPositionsAt",ns(es.colorPositions),As.e/4)}\n${cs("color1At",ns(es.color1),As.e)}\n${cs("color2At",ns(es.color2),As.e)}\n${cs("velocityAt",ns(es.vM),As.e)}\n${cs("remapStopAt",ns(es.remap),As.e)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${Ns("j",4,(ss=>`v[${ss}]`),"0.0")};\n}\n`,
      Cs = (ss, Qs, fs, Ts) => ss ? `${fs}(${Ts})` : `gpuParticleSystem[${Qs} + ${Ts}]`,
      ks = ss => `gpuParticleSystem[${ss>>2}].${"xyzw"[3&ss]}`,
      hs = ss => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${As.e}\n#define COLOR_POSITIONS ${ns(es.colorPositions)}\n#define COLOR1 ${ns(es.color1)}\n#define COLOR2 ${ns(es.color2)}\n#define VELOCITY ${ns(es.vM)}\n#define REMAP ${ns(es.remap)}\n#define RECORDS_PER_ROW ${As.o}\n\nuniform mat4 gpuParticleView;\nuniform mat4 gpuParticleProjection;\nuniform vec4 gpuParticleSystem[${As.q/4}];\n// The records' frame offset and the system's clock; the slot drawn first (the oldest) and the slots in use.\nuniform vec4 gpuParticleFrame;\nuniform vec2 gpuParticleRange;\nuniform usampler2D gpuParticleRecords;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvec3 gravity() { return vec3(${ks(es.gravity)}, ${ks(es.gravity+1)}, ${ks(es.gravity+2)}); }\nint colorCount() { return int(${ks(es.colorCount)}); }\nvec4 colorDead() { return gpuParticleSystem[${ns(es.colorDead)}]; }\nint velocityCount() { return int(${ks(es.velocityCount)}); }\nint remapCount() { return int(${ks(es.remapCount)}); }\n${ss?Gs:""}\nuint hash(uint v) {\n\tuint state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tuint top = state >> 28u;\n\tuint bits0 = state >> 4u;\n\tuint bits1 = (top & 1u) != 0u ? bits0 >> 1u : bits0;\n\tuint bits2 = (top & 2u) != 0u ? bits1 >> 2u : bits1;\n\tuint bits3 = (top & 4u) != 0u ? bits2 >> 4u : bits2;\n\tuint word = (((top & 8u) != 0u ? bits3 >> 8u : bits3) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfloat random(uint seed, int stop) {\n\treturn float(hash(seed ^ (uint(stop) * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfloat colourPosition(int i) {\n\treturn ${ss?"componentAt(colorPositionsAt(i / 4), i % 4)":"gpuParticleSystem[COLOR_POSITIONS + i / 4][i % 4]"};\n}\n\nvec4 stopColour(int i, uint seed) {\n\treturn mix(${Cs(ss,"COLOR1","color1At","i")}, ${Cs(ss,"COLOR2","color2At","i")}, random(seed, i));\n}\n\nfloat velocityFactor(int i, uint seed) {\n\tvec4 stop = ${Cs(ss,"VELOCITY","velocityAt","i")};\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\nvec4 colourAt(vec4 colour0, float age, float ratio, uint seed) {\n\tint n = colorCount();\n\tvec4 colour;\n\tif (n == 0) {\n\t\tcolour = mix(colour0, colorDead(), ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0, seed);\n\t} else if (ratio < colourPosition(0)) {\n\t\tcolour = stopColour(min(1, n - 1), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1, seed);\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tfloat a = colourPosition(i);\n\t\t\tfloat b = colourPosition(i + 1);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tfloat scale = b > a ? (ratio - a) / (b - a) : 0.0;\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\nvec3 travel(float alpha, float beta, vec3 d, vec3 g, float s0, float s1) {\n\tfloat ds = s1 - s0;\n\tfloat ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tfloat ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\nvec3 displacement(vec3 d, float age, float life, uint seed) {\n\tvec3 g = gravity();\n\tint n = velocityCount();\n\tif (n == 0) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvec3 total = vec3(0.0);\n\tfloat beforeFirst = min(age, gpuParticleSystem[VELOCITY].x * life);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1, n - 1), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (int i = 0; i + 1 < n; i++) {\n\t\tfloat a = ${Cs(ss,"VELOCITY","velocityAt","i")}.x * life;\n\t\tfloat b = ${Cs(ss,"VELOCITY","velocityAt","i + 1")}.x * life;\n\t\tfloat lo = max(a, 0.0);\n\t\tfloat hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tfloat fa = velocityFactor(i, seed);\n\t\t\tfloat beta = (velocityFactor(i + 1, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tfloat afterLast = max(${Cs(ss,"VELOCITY","velocityAt","n - 1")}.x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\nvec4 remapAt(float age, float ratio) {\n\tint n = remapCount();\n\tif (n == 0 || age == 0.0) {\n\t\treturn vec4(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvec2 stop = ${Cs(ss,"REMAP","remapStopAt","n - 1")}.yz;\n\tif (ratio < gpuParticleSystem[REMAP].x) {\n\t\tstop = gpuParticleSystem[REMAP].yz;\n\t} else {\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tvec4 a = ${Cs(ss,"REMAP","remapStopAt","i")};\n\t\t\tvec4 b = ${Cs(ss,"REMAP","remapStopAt","i + 1")};\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, b.x > a.x ? (ratio - a.x) / (b.x - a.x) : 0.0);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\nvoid main(void) {\n\t// No division by a variable: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 is suspected of dividing by a uniform wrongly\n\tint count = int(gpuParticleRange.y);\n\tint unwrapped = int(gpuParticleRange.x) + gl_InstanceID;\n\t// One wrap, as start < count and the draw's instances are count (gpuParticleRing.ts)\n\tint slot = unwrapped >= count ? unwrapped - count : unwrapped;\n\tivec2 at = ivec2((slot % RECORDS_PER_ROW) * 4, slot / RECORDS_PER_ROW);\n\tvec4 spawn = uintBitsToFloat(texelFetch(gpuParticleRecords, at, 0));\n\tvec4 velocity = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(1, 0), 0));\n\tuvec4 sizeSeed = texelFetch(gpuParticleRecords, at + ivec2(2, 0), 0);\n\tvec4 colour0 = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(3, 0), 0));\n\tfloat age = gpuParticleFrame.w - spawn.w;\n\tfloat life = velocity.w;\n\t// The strip's corners: (0, 0), (1, 0), (0, 1), (1, 1).\n\tvec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));\n\tvUV = corner;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tgl_Position = vec4(0.0, 0.0, 2.0, 1.0);\n\t\tvColor = vec4(0.0);\n\t\tvRemap = vec4(0.0, 1.0, 0.0, 1.0);\n\t\treturn;\n\t}\n\tfloat ratio = age / life;\n\tuint seed = sizeSeed.y;\n\tvec3 centre = gpuParticleFrame.xyz + spawn.xyz + displacement(velocity.xyz, age, life, seed);\n\t// particles.vertex's billboard: the corner offset in view space.\n\tvec3 viewPos = (gpuParticleView * vec4(centre, 1.0)).xyz + vec3((corner - 0.5) * uintBitsToFloat(sizeSeed.x), 0.0);\n\tgl_Position = gpuParticleProjection * vec4(viewPos, 1.0);\n\tvColor = colourAt(colour0, age, ratio, seed);\n\tvRemap = remapAt(age, ratio);\n}\n`,
      Zs = "\nprecision highp float;\n\nuniform sampler2D gpuParticleTexture;\nuniform sampler2D gpuParticleRampTexture;\nuniform float gpuParticleRamp;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvoid main(void) {\n\tvec4 textureColour = texture2D(gpuParticleTexture, vUV);\n\tvec4 colour = textureColour * vColor;\n\tif (gpuParticleRamp != 0.0) {\n\t\tfloat alpha = colour.a;\n\t\tfloat index = clamp((alpha - vRemap.x) / vRemap.y, 0.0, 1.0);\n\t\tvec4 rampColour = texture2D(gpuParticleRampTexture, vec2(1.0 - index, 0.0));\n\t\tcolour = vec4(colour.rgb * rampColour.rgb, clamp((alpha * rampColour.a - vRemap.z) / vRemap.w, 0.0, 1.0));\n\t}\n#ifdef MULTIPLY_PASS\n\t// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\n\tfloat sourceAlpha = vColor.a * textureColour.a;\n\tcolour.rgb = colour.rgb * sourceAlpha + vec3(1.0 - sourceAlpha);\n#endif\n\tgl_FragColor = colour;\n}\n";
    Os.d.ShadersStore[`${Ms}VertexShader`] = hs(!1), Os.d.ShadersStore[`${Ms}PixelShader`] = Zs, Os.d.ShadersStore[`${ys}VertexShader`] = hs(!0), Os.d.ShadersStore[`${ys}PixelShader`] = Zs;
    const Ls = ["gpuParticleView", "gpuParticleProjection", "gpuParticleSystem", "gpuParticleFrame", "gpuParticleRange", "gpuParticleRamp"],
      ds = ["gpuParticleTexture", "gpuParticleRampTexture", "gpuParticleRecords"];
    var ts = fs(40778),
      rs = fs(54439);
    class us extends ts.e {
      constructor(ss, Qs, fs, Ts) {
        super(ss, Qs, fs), this.renderer = fs, this.qA = Ts, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(As.q), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.rampTexels = (0, rs.g)(), this.engine = void 0, this.animatedFrame = -1, this.uploadSlots = (ss, Qs) => {
          const {
            engine: fs
          } = this, Ts = fs._gl;
          fs._bindTextureDirectly(Ts.TEXTURE_2D, this.records, !0), fs._unpackFlipY(!1);
          const ws = this.ring.recordBits;
          for (let Ds = ss; Ds < Qs;) {
            const ss = Math.floor(Ds / As.o),
              fs = Math.min(Qs, (ss + 1) * As.o);
            Ts.texSubImage2D(Ts.TEXTURE_2D, 0, Ds % As.o * 4, ss, 4 * (fs - Ds), 1, Ts.RGBA_INTEGER, Ts.UNSIGNED_INT, ws, Ds * As.g), Ds = fs
          }
          fs._bindTextureDirectly(Ts.TEXTURE_2D, null)
        }, this.id = ss;
        const ws = Ts.tO();
        this.engine = ws;
        const Ds = Math.max(1, Qs),
          Ks = Math.min(Ds, As.o);
        this.records = ws.createRawTexture(null, 4 * Ks, Math.ceil(Ds / Ks), Us.b.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, Us.b.TEXTURE_NEAREST_SAMPLINGMODE, null, Us.b.TEXTURETYPE_UNSIGNED_INTEGER)
      }
      animate() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.qA.getAnimationRatio() || 1;
        const Qs = this.qA.getFrameId();
        if (Qs === this.animatedFrame) return !1;
        const fs = super.animate(ss);
        return fs && (this.animatedFrame = Qs, this.ring.takeUploads(this.uploadSlots)), fs
      }
      render() {
        return this.renderer.render(this)
      }
      rebuild() {}
      clone() {
        return null
      }
      prepareDraw(ss) {
        (0, rs.j)(this, this.uniforms, this.uniformBits, ss);
        for (const fs of As.s) this.uniforms[fs] = this.uniformBits[fs];
        var Qs;
        (0, rs.n)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (Qs = this.ramp) || void 0 === Qs || Qs.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = Hs.c.CreateRGBATexture(this.rampTexels.texels, As.m, 1, this.qA, !1, !1, Us.b.TEXTURE_NEAREST_SAMPLINGMODE))
      }
      releaseGl() {
        var ss;
        this.records.dispose(), null === (ss = this.ramp) || void 0 === ss || ss.dispose(), this.ramp = null
      }
    }
    const Is = "the context was lost before the programs linked";
    class ps {
      constructor(ss, Qs) {
        this.qA = ss, this.reportFailure = Qs, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = Ms, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32Array(4), this.warnOnce = (0, Bs.c)(), this.engine = ss.tO(), this.whiteRamp = Hs.c.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, ss, !1, !1, Us.b.TEXTURE_NEAREST_SAMPLINGMODE);
        const fs = this.linkPair(Ms),
          Ts = null !== fs && fs !== Is ? this.linkPair(ys) : fs;
        null === Ts && null !== fs ? (console.warn(`GPU particles link their fallback here: ${fs}`), this.reportFailure(fs, !0)) : null !== Ts && this.fail(Ts === Is ? Is : null !== fs && void 0 !== fs ? fs : Ts)
      }
      mV(ss, Qs) {
        const fs = As.o * this.engine.getCaps().maxTextureSize;
        Qs > fs && this.warnOnce(`capacity:${ss}`, `particle system ${ss} holds ${fs} particles, not ${Qs}: its records texture's limit`);
        const Ts = new us(ss, Math.min(Qs, fs), this, this.qA);
        return this.qA.addParticleSystem(Ts), Ts
      }
      canDraw(ss) {
        var Qs, fs;
        if (this.failed || null === (Qs = ss.texture) || void 0 === Qs || null === (fs = Qs.mirror) || void 0 === fs || !fs.isReady()) return !1;
        for (const Ts of (0, as.i)(ss.blendMode))
          if (!this.effectFor(Ts).isReady()) return !1;
        return !0
      }
      disposeStopped(ss) {
        this.qA._toBeDisposed.push(ss)
      }
      remove(ss) {
        this.qA.removeParticleSystem(ss), ss.releaseGl()
      }
      render(ss) {
        var Qs;
        if (!ss.isReady() || !ss.hasLiveParticles()) return 0;
        const {
          engine: fs,
          qA: Ts,
          frame: ws
        } = this;
        ss.prepareDraw(this.warnOnce), ss.drawOffset(ws, 0), ws[3] = ss.drawTime();
        const Ds = ss.ring.drawStart(),
          Ks = ss.ring.drawCount(),
          ls = null !== (Qs = ss.ramp) && void 0 !== Qs ? Qs : this.whiteRamp;
        fs.setState(!1);
        for (const Fs of (0, as.i)(ss.blendMode)) {
          const Qs = this.effectFor(Fs);
          fs.enableEffect(Qs), Qs.setTexture("gpuParticleTexture", ss.texture.mirror), Qs.setTexture("gpuParticleRampTexture", ls), Qs._bindTexture("gpuParticleRecords", ss.records), Qs.setMatrix("gpuParticleView", Ts.getViewMatrix()), Qs.setMatrix("gpuParticleProjection", Ts.getProjectionMatrix()), Qs.setFloatArray4("gpuParticleSystem", ss.uniforms), Qs.setFloat4("gpuParticleFrame", ws[0], ws[1], ws[2], ws[3]), Qs.setFloat2("gpuParticleRange", Ds, Ks), Qs.setFloat("gpuParticleRamp", ss.uniforms[As.w.ramp]), fs.bindBuffers(this.vertexBuffers, null, Qs), fs.setAlphaMode((0, as.g)(Fs)), fs.drawArraysType(Us.b.MATERIAL_TriangleStripDrawMode, 0, 4, Ks), Qs._bindTexture("gpuParticleRecords", null)
        }
        return fs.setAlphaMode(Us.b.ALPHA_DISABLE), Ks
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
        const Qs = ss.getPipelineContext(),
          fs = this.gl();
        fs && null === this.pairFailure && (!Qs || Qs.isParallelCompiled && !Qs.program ? this.warnOnce("asyncProgram", "GPU particles: Babylon made a particle program asynchronously, so a failed link shows only after the first systems are made") : Qs.isParallelCompiled && Qs.program && (fs.getProgramParameter(Qs.program, fs.LINK_STATUS) || this.programFailed(function(ss, Qs, fs) {
          if (ss.isContextLost()) return Is;
          for (const [Ts, ws] of [
              ["VERTEX SHADER", Qs.vertexShader],
              ["FRAGMENT SHADER", Qs.fragmentShader]
            ]) {
            const Qs = ws && !ss.getShaderParameter(ws, ss.COMPILE_STATUS) ? ss.getShaderInfoLog(ws) : null;
            if (Qs) return `${Ts} ${Qs}`
          }
          return ss.getProgramInfoLog(fs) || "a program did not link"
        }(fs, Qs, Qs.program))))
      }
      gl() {
        return this.engine._gl
      }
      effectFor(ss) {
        return ss === as.c ? this.multiplyEffect : this.effect
      }
      createEffect(ss, Qs) {
        return this.engine.createEffect(ss, [], Ls, ds, Qs, void 0, void 0, ((Qs, fs) => {
          var Ts;
          ss === this.shader && this.programFailed(null !== (Ts = this.gl()) && void 0 !== Ts && Ts.isContextLost() ? Is : function(ss) {
            const Qs = ss.split("\n    at ")[0];
            return /^\S*@\S*:\d+:\d+/.test(Qs) ? "a program failed, its log not in this browser's stack" : Qs.replace(/^Error: /, "")
          }(fs))
        }))
      }
      programFailed(ss) {
        this.linkingPair ? this.pairFailure ??= ss : this.fail(ss)
      }
      fail(ss) {
        if (!this.failed) {
          this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${ss}`), this.reportFailure(ss, !1);
          for (const ss of this.qA.Lk.slice()) ss instanceof us && ss.disposeOnStop && ss.dispose()
        }
      }
    }
    var xs = fs(42227);
    class qs extends xs.e {
      createEffect() {
        const ss = super.createEffect(...arguments);
        return is(ss), ms.has(ss) || (ms.add(ss), ss.onCompileObservable.add((() => {
          is(ss)
        }))), ss
      }
    }
    const ms = new WeakSet;

    function is(ss) {
      ss._vertexSourceCodeBeforeMigration = "", ss._fragmentSourceCodeBeforeMigration = ""
    }
    var Vs = fs(42585),
      Es = fs(43327),
      zs = fs(42350),
      Ys = fs(42555),
      gs = fs(42552),
      bs = fs(42484),
      Ws = fs(43383),
      Xs = fs(39525),
      Rs = fs(54443),
      Ps = fs(54450),
      os = fs(54454),
      Ss = fs(42498),
      sQ = fs(4126),
      QQ = fs(39366),
      fQ = fs(42699),
      TQ = fs(39460),
      wQ = fs(39392);

    function DQ(ss) {
      if (ss.visibility < 1 || !ss.isVisible || !ss.isEnabled() || ss.metadata[wQ.g] || !ss.isReady()) return !0;
      const Qs = ss.Zk;
      if (!Qs || 0 === Qs.length) return !0;
      for (let fs = 0; fs < Qs.length; fs++) {
        const Ts = Qs[fs],
          ws = Ts.pO();
        if (!ws || !ws.isReadyForSubMesh(ss, Ts, !1)) return !0
      }
      return !1
    }
    class KQ {
      constructor(ss, Qs) {
        this.Ca = ss, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, Qs.onBeforeActiveMeshesEvaluationObservable.add((() => {
          this.armed = !0
        }))
      }
      AH(ss) {
        var Qs;
        const fs = this.armed;
        if (this.armed = !1, this.vis = null, !fs) return !1;
        this.culled = 0;
        const {
          Ca: Ts
        } = this, ws = null === (Qs = Ts.Dk) || void 0 === Qs ? void 0 : Qs.visibility;
        if (!ws || !ss || Ts.jH.oO) return !1;
        if (!(Ts.tH.DFs[0] >= TQ.h)) return !1;
        const Ds = ss.getProjectionMatrix().m;
        if (0 !== Ds[15]) return !1;
        const Ks = Ts.za,
          ls = ss.globalPosition,
          Fs = this.eye;
        return Fs[0] = ls.x + Ks[0], Fs[1] = ls.y + Ks[1], Fs[2] = ls.z + Ks[2], !!ws.eyeClear(Fs[0], Fs[1], Fs[2], ss.minZ, Ds, Ts.tH) && (this.vis = ws, this.passable.clear(), this.count = 0, !0)
      }
      see(ss, Qs) {
        const fs = this.count++;
        if (fs === this.cellSlots.length) {
          const ss = new Int32Array(2 * fs);
          ss.set(this.cellSlots), this.cellSlots = ss
        }
        this.cellSlots[fs] = Qs, this.meshes[fs] = ss
      }
      seeThrough(ss) {
        this.passable.add(ss)
      }
      finish(ss, Qs) {
        const {
          vis: fs,
          eye: Ts,
          meshes: ws,
          count: Ds,
          cellSlots: Ks
        } = this, {
          tH: ls
        } = this.Ca, [Fs, vs] = ls.DFs, Us = null !== fs && fs.update(Ts[0], Ts[1], Ts[2], ls.OH, Fs, vs, this.passable);
        let Hs = 0;
        for (let as = 0; as < Ds; as++) {
          const Ts = ws[as];
          if (Us) {
            const ss = 3 * Ks[as];
            if (ss >= 0 && !fs.isDrawn(Qs[ss], Qs[ss + 1], Qs[ss + 2])) {
              Hs++;
              continue
            }
          }
          Ss.g.prototype.push.call(ss, Ts)
        }
        ws.fill(null, 0, Ds), this.count = 0, this.vis = null, this.culled = Hs
      }
    }
    var lQ = fs(39441),
      FQ = fs(39381),
      vQ = fs(42676),
      UQ = fs(54458),
      HQ = fs(42679),
      aQ = fs(42601);
    let BQ = 1;
    const OQ = new WeakSet;

    function AQ() {
      return BQ
    }

    function MQ() {
      BQ = BQ >= 1073741823 ? 1 : BQ + 1
    }

    function yQ(ss) {
      const Qs = ss.metadata;
      if (!Qs || !0 !== Qs[QQ.u]) return;
      const fs = Qs[QQ.x],
        Ts = null === fs || void 0 === fs ? void 0 : fs._noaStamps;
      if (!fs || !Ts) return;
      const ws = fs.entries.indexOf(ss);
      ws >= 0 && (Ts[ws] = 0)
    }

    function eQ(ss) {
      const Qs = ss.Zk;
      for (let fs = 0; fs < Qs.length; fs++) {
        const ss = Qs[fs].pO();
        if (ss && !ss.isFrozen) return !1
      }
      for (let fs = 0; fs < Qs.length; fs++) {
        const ss = Qs[fs].pO();
        ss && OQ.add(ss)
      }
      return !0
    }
    let nQ = !1;
    const NQ = new WeakSet;

    function cQ(ss, Qs) {
      const fs = ss[Qs];
      if ("function" !== typeof fs) throw new Error(`terrainDrawState: Babylon has no ${Qs} to hook`);
      return fs
    }

    function GQ(ss, Qs, fs, Ts, ws) {
      const Ds = fs.tH.OH,
        Ks = new Map;
      let ls = 0;
      const Fs = new KQ(fs, ss),
        vs = new lQ.d(Ds, ss.tO());
      ! function(ss) {
        if (NQ.has(ss) || (NQ.add(ss), ss.onContextLostObservable.add(MQ), ss.dO.add(MQ)), nQ) return;
        nQ = !0;
        const Qs = UQ.b.prototype,
          fs = cQ(Qs, "_markSubMeshesAsDirty");
        Object.assign(Qs, {
          _markSubMeshesAsDirty(ss) {
            fs.call(this, ss), yQ(this)
          }
        });
        const Ts = cQ(aQ.b.prototype, "_syncParentEnabledState");
        Object.assign(aQ.b.prototype, {
          _syncParentEnabledState() {
            Ts.call(this), yQ(this)
          }
        });
        const ws = cQ(HQ.c.prototype, "resetDrawCache");
        HQ.c.prototype.resetDrawCache = function(ss, Qs) {
          ws.call(this, ss, Qs), yQ(this.getMesh())
        };
        const Ds = vQ.c.prototype,
          Ks = cQ(Ds, "markDirty");
        Ds.markDirty = function(ss) {
          Ks.call(this, ss), OQ.has(this) && MQ()
        };
        const ls = cQ(Ds, "_markAllSubMeshesAsDirty");
        Object.assign(Ds, {
          _markAllSubMeshesAsDirty(ss) {
            ls.call(this, ss), OQ.has(this) && MQ()
          }
        })
      }(ss.tO());
      let Us = new Float64Array(384),
        Hs = new Int32Array(64),
        as = new Uint8Array(64),
        Bs = new Float64Array(64),
        Os = new Int32Array(192),
        As = 0;
      const Ms = [],
        ys = new Float64Array(24),
        es = () => {
          const ss = Ms.pop();
          return void 0 !== ss ? (Hs[ss] = 0, ss) : (As === Hs.length && (Us = jQ(Us, new Float64Array(2 * Us.length)), Hs = jQ(Hs, new Int32Array(2 * Hs.length)), as = jQ(as, new Uint8Array(2 * as.length)), Bs = jQ(Bs, new Float64Array(2 * Bs.length)), Os = jQ(Os, new Int32Array(2 * Os.length))), As++)
        },
        ns = ss => {
          const Qs = 6 * ss._noaSlot,
            fs = ss.aFs[0],
            Ts = ss.aFs[1];
          Us[Qs] = fs.x, Us[Qs + 1] = fs.y, Us[Qs + 2] = fs.z, Us[Qs + 3] = Ts.x, Us[Qs + 4] = Ts.y, Us[Qs + 5] = Ts.z
        },
        Ns = (ss, Qs, fs) => {
          if (!fs) return Fs.see(ss, -1), !1;
          const Ts = DQ(ss);
          return Ts && Fs.seeThrough(Bs[Qs]), Fs.see(ss, Qs), !Ts
        };
      let cs = -1;
      return ss.getActiveMeshCandidates = () => {
        const fs = ss.frustumPlanes,
          Ts = Qs._selectionContent;
        Ts.reset(), (fs => {
          const Ts = ss.frustumPlanes;
          ls = ls + 1 | 0 || 1;
          const ws = Qs.blocks,
            Ds = Fs.AH(ss.activeCamera),
            Ks = Ds && !0;
          if (Ks) {
            const Qs = ss.tO().currentRenderPassId;
            Qs !== cs && (cs = Qs, MQ())
          }
          const vs = AQ(),
            Bs = Ks && !1;
          ws.length > 0 && function(ss, Qs) {
            for (let fs = 0; fs < 6; fs++) {
              const Ts = ss[fs],
                ws = Ts.normal;
              Qs[4 * fs] = ws.x, Qs[4 * fs + 1] = ws.y, Qs[4 * fs + 2] = ws.z, Qs[4 * fs + 3] = Ts.d
            }
          }(Ts, ys);
          const As = Us,
            Ms = Hs,
            es = as;
          for (let ss = 0; ss < ws.length; ss++) {
            const Qs = ws[ss];
            if (!fQ.c.IsInFrustum(Qs.aFs, Ts)) continue;
            const Us = Qs.entries;
            {
              const ss = Qs._noaSlots,
                Ts = Qs._noaStamps,
                ws = Qs._noaTerrain;
              for (let Qs = 0; Qs < Us.length; Qs++) {
                const Hs = ss[Qs];
                if (Ms[Hs] !== ls && (Ms[Hs] = ls, es[Hs] = CQ(As, 6 * Hs, ys) ? 1 : 0), 0 === es[Hs]) continue;
                const as = Us[Qs];
                if (Ks && Ts[Qs] === vs) Bs && 1 === ws[Qs] && DQ(as) && 0, Fs.see(as, 1 === ws[Qs] ? Hs : -1);
                else if (Ks) {
                  Ts[Qs] = vs;
                  const ss = !0 === as.metadata[FQ.o];
                  ws[Qs] = ss ? 1 : 0;
                  const fs = Ns(as, Hs, ss);
                  !ss || fs && eQ(as) || (Ts[Qs] = 0)
                } else Ds ? Ns(as, Hs, !0 === as.metadata[FQ.o]) : Ss.g.prototype.push.call(fs, as)
              }
              continue
            }
          }
          Ds && Fs.finish(fs, Os)
        })(Ts), vs.apply(Ts, ss.activeCamera);
        const Ds = Qs.HFs;
        for (let ss = 0; ss < Ds.length; ss++) {
          const Qs = Ds[ss];
          Qs.isEnabled() && Ss.g.prototype.push.call(Ts, Qs)
        }
        return ws(Ts, fs), Ts
      }, {
        BFs: () => Fs.culled,
        vDs: (ss, Qs) => {
          const ws = Math.floor(Qs[0] / Ds),
            ls = Math.floor(Qs[1] / Ds),
            Fs = Math.floor(Qs[2] / Ds),
            vs = `${ws}|${ls}|${Fs}`;
          let Us = Ks.get(vs);
          if (!Us) {
            const ss = [0, 0, 0];
            fs.OTs([ws * Ds - 1, ls * Ds - 1, Fs * Ds - 1], null, ss), Us = Object.assign(Ts(ss, Ds + 2), {
              OFs: vs,
              AFs: 0,
              _selectionId: 0,
              _inFrustum: !1,
              _noaSlot: es()
            }), ns(Us), Bs[Us._noaSlot] = (0, sQ.j)(ws, ls, Fs), Os[3 * Us._noaSlot] = ws, Os[3 * Us._noaSlot + 1] = ls, Os[3 * Us._noaSlot + 2] = Fs, Ks.set(vs, Us)
          }
          Us.AFs++, ss.metadata[QQ.A] = Us
        },
        cV: ss => {
          const Qs = ss.metadata[QQ.A];
          Qs && (Qs.AFs--, Qs.AFs <= 0 && (Ks.delete(Qs.OFs), Ms.push(Qs._noaSlot)), ss.metadata[QQ.A] = null)
        },
        UFs: (ss, Qs) => {
          const fs = ss,
            Ts = Qs.metadata[QQ.A];
          (fs._noaSlots ??= []).push(Ts._noaSlot), (fs._noaStamps ??= []).push(0), (fs._noaTerrain ??= []).push(0), fs.entries.push(Qs)
        },
        removeEntry: (ss, Qs) => {
          const fs = ss,
            Ts = fs.entries,
            ws = Ts.indexOf(Qs);
          if (ws < 0) return;
          const Ds = fs._noaSlots,
            Ks = fs._noaStamps,
            ls = fs._noaTerrain,
            Fs = Ts.length - 1;
          Ts[ws] = Ts[Fs], Ds[ws] = Ds[Fs], Ks[ws] = Ks[Fs], ls[ws] = ls[Fs], Ts.pop(), Ds.pop(), Ks.pop(), ls.pop()
        },
        bQs: ss => {
          for (const Qs of Ks.values()) {
            Qs.wFs.MFs(ss), Qs.TFs.MFs(ss);
            for (const fs of Qs.aFs) fs.MFs(ss);
            ns(Qs)
          }
        }
      }
    }

    function jQ(ss, Qs) {
      return Qs.set(ss), Qs
    }

    function CQ(ss, Qs, fs) {
      const Ts = ss[Qs],
        ws = ss[Qs + 1],
        Ds = ss[Qs + 2],
        Ks = ss[Qs + 3],
        ls = ss[Qs + 4],
        Fs = ss[Qs + 5];
      for (let vs = 0; vs < 24; vs += 4) {
        const ss = fs[vs],
          Qs = fs[vs + 1],
          Us = fs[vs + 2];
        if (!(ss * (ss >= 0 ? Ks : Ts) + Qs * (Qs >= 0 ? ls : ws) + Us * (Us >= 0 ? Fs : Ds) + fs[vs + 3] >= 0)) return !1
      }
      return !0
    }
    var kQ = fs(39775);
    class hQ {
      constructor(ss, Qs) {
        var fs = ss.qA;
        fs.sDs(new os.e(fs));
        var Ts = new Rs.c(Fs);
        fs.eFs = Ts, Ts.blocks = [];
        var ws, Ds = {},
          ls = [];
        this.textPlanes = ls, this.BFs = () => ws.BFs(), this.bQs = ss => {
          Us(Ts, ss), ws.bQs(ss)
        }, this.vDs = (Qs, fs, Ks) => {
          if (!Qs.metadata) throw new Error("Mesh should have mesh.metadata property");
          if (!Qs.metadata[QQ.x] && !Qs.metadata[QQ.r]) {
            if (!fs) {
              var Fs = Ts.HFs;
              if (Qs.metadata[QQ.F] && !Qs.parent) {
                Fs = ls;
                var Us = Qs.XV().NFs;
                Qs.metadata[QQ.G] = Us.center.length() + Us.radius, Qs.JO = !0
              }
              return Fs.push(Qs), Qs.metadata[QQ.l] = Fs, void(Qs.metadata[QQ.r] = !0)
            }
            var as = Math.floor(Ks[0] / vs),
              Bs = Math.floor(Ks[1] / vs),
              Os = Math.floor(Ks[2] / vs),
              As = as + "|" + Bs + "|" + Os,
              Ms = Ds[As];
            if (!Ms) {
              var ys = [as * vs, Bs * vs, Os * vs],
                es = [0, 0, 0];
              ss.Ca.OTs(ys, null, es), Ms = Hs(es, vs), Ts.blocks.push(Ms), Ds[As] = Ms, Ms.OFs = As
            }
            ws.vDs(Qs, Ks), ws.UFs(Ms, Qs), Ms.AFs = (Ms.AFs || 0) + 1, Qs.metadata[QQ.x] = Ms, Qs.metadata[QQ.u] = !0, Qs.JO = !0
          }
        }, this.cV = ss => {
          if (ss.metadata) {
            ss.metadata[QQ.r] && ((0, sQ.n)(ss.metadata[QQ.l], ss), ss.metadata[QQ.r] = !1), ss.metadata[QQ.l] === ls && (ss.JO = !1), ss.metadata[QQ.l] = void 0, ss.metadata[QQ.G] = void 0;
            var Qs = ss.metadata[QQ.x];
            Qs && Qs.entries && (ss.metadata[QQ.u] && ws.removeEntry(Qs, ss), Qs.AFs--, Qs.AFs <= 0 && (delete Ds[Qs.OFs], (0, sQ.n)(Ts.blocks, Qs))), ws.cV(ss), ss.metadata[QQ.x] = null, ss.metadata[QQ.u] = !1
          }
        }, this.hQs = function(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (ss.metadata[QQ.x]) {
            if (ss.metadata[QQ.u] === Qs) return;
            var fs = ss.metadata[QQ.x];
            fs && fs.entries && (Qs ? ws.UFs(fs, ss) : ws.removeEntry(fs, ss)), ss.metadata[QQ.u] = Qs
          } else {
            if (ss.metadata[QQ.r] === Qs) return;
            var Ds = ss.metadata[QQ.l] || Ts.HFs;
            Qs ? Ds.push(ss) : (0, sQ.n)(Ds, ss), ss.metadata[QQ.r] = Qs
          }
        };
        var Fs = () => {},
          vs = Qs * ss.Ca.tH.OH,
          Us = (ss, Qs) => {
            ss.blocks.forEach((ss => {
              ss.wFs.MFs(Qs), ss.TFs.MFs(Qs), ss.aFs.forEach((ss => ss.MFs(Qs))), ss.blocks && Us(ss, Qs)
            }))
          },
          Hs = (ss, Qs) => {
            var fs = new Ks.rO(ss[0], ss[1], ss[2]),
              Ts = new Ks.rO(ss[0] + Qs, ss[1] + Qs, ss[2] + Qs);
            return new Ps.c(fs, Ts, void 0, void 0, void 0, Fs)
          };
        ws = GQ(fs, Ts, ss.Ca, Hs, ((ss, Qs) => {
          for (var fs = 0; fs < ls.length; fs++) {
            var Ts = ls[fs];
            Ts.isEnabled(!1) && ((0, kQ.c)(Ts, Qs) && Ss.g.prototype.push.call(ss, Ts))
          }
        }))
      }
    }

    function ZQ(ss) {
      const {
        holderPosition: Qs,
        holderRotation: fs,
        Qss: Ts,
        fov: ws,
        near: Ds,
        far: Ks
      } = ss.model.sss, ls = ss.ZFs;
      ls.position.WQs(Qs[0], Qs[1], Qs[2]), ls.rotation.WQs(fs[0], fs[1], fs[2]);
      const Fs = ss.camera;
      Fs.position.WQs(Ts[0], Ts[1], Ts[2]), Fs.fov = ws, Fs.minZ = Ds, Fs.maxZ = Ks
    }

    function LQ(ss) {
      const Qs = ss.tO(),
        fs = Qs,
        Ts = fs._gl;
      if (!Ts || fs.DA < 2 || Qs.UDs || Ts.getParameter(Ts.DEPTH_BITS) < 24) return !1;
      const ws = ss._renderingManager,
        Ds = ws.getRenderingGroup(-1),
        Ks = ws.getRenderingGroup(0),
        ls = Ys.d.prototype.render;
      return Ds.render = function(ss, Qs, fs, Ts, ws, Ds, Fs, vs, Us) {
        (ss || Ks._empty) && ls.call(this, ss, Qs, fs, Ts, ws, Ds, Fs, vs, Us)
      }, Ks.render = function(ss, fs, ws, Ks) {
        let Fs = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          vs = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Hs = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          as = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          Bs = arguments.length > 8 ? arguments[8] : void 0;
        ss ? ls.call(this, ss, fs, ws, Ks, Fs, vs, Hs, as, Bs) : (Qs.setAlphaMode(Us.b.ALPHA_DISABLE), ls.call(this, null, !1, !1, Ks, Fs, vs, Hs, !1), Ds._empty || (Ts.depthRange(1, 1), ls.call(Ds, null, fs, ws, Ks, Fs, vs, Hs, as, Bs), Ts.depthRange(0, 1)), ls.call(this, null, fs, ws, Ks, !1, !1, !1, as, Bs))
      }, !0
    }

    function dQ(ss, Qs) {
      return [Qs, Xs.d].map(((Qs, fs) => {
        const Ts = new ws.b("light", Ks.rO.FromArray(Qs), ss);
        return Ts.diffuse = Ds.Color3.FromArray([1, 1, 1]), Ts.specular = Ds.Color3.FromArray([1, 1, 1]), Ts.intensity = Xs.b[fs], Ts
      }))
    }
    class tQ extends Fs.c {
      constructor() {
        super(...arguments), this.heldTexture = null
      }
      get texture() {
        return this.heldTexture
      }
      set texture(ss) {
        var Qs;
        this.heldTexture = ss, this.particleTexture = null !== (Qs = null === ss || void 0 === ss ? void 0 : ss.mirror) && void 0 !== Qs ? Qs : null
      }
      isEmitting() {
        return this.isStarted() && !this._stopped
      }
      dispose() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        ss && (this.particleTexture = null, (0, vs.F)(this.heldTexture), this.heldTexture = null), super.dispose(ss, Qs, fs)
      }
    }

    function JQ(ss, Qs, fs, Ts) {
      return Qs && !Qs.failed ? Qs.mV(fs, Ts) : new tQ(fs, Ts, ss)
    }
    const rQ = new WeakMap;

    function uQ(ss, Qs, fs) {
      var Ts;
      let ws = null !== (Ts = rQ.get(ss)) && void 0 !== Ts ? Ts : null;
      return !ws && ss.tO().DA >= 2 && (ws = new ps(ss, (Qs => {
        console.error(`Particle programs failed in scene ${ss.uid}: ${Qs}`)
      })), rQ.set(ss, ws)), JQ(ss, ws, Qs, fs)
    }
    const IQ = Ts.b.Zero();
    const pQ = {
      hws: function(ss, Qs) {
        return new qs(ss, Qs.Gws, {
          preserveDrawingBuffer: Qs.preserveDrawingBuffer,
          powerPreference: "high-performance",
          alpha: !1,
          stencil: !1
        })
      },
      tFs: function(ss, Qs) {
        ! function(ss, Qs, fs) {
          const Ts = new bs.d(ss.engine);
          ss.qA = Ts, Ts.detachControl(), Ts.autoClear = !1, gs.b.MIN_RENDERINGGROUPS = -1;
          for (let Ds = gs.b.MIN_RENDERINGGROUPS; Ds <= 1; Ds++) Ts.setRenderingOrder(Ds, Ys.d.PainterSortCompare, Ys.d.PainterSortCompare, Ys.d.PainterSortCompare);
          Ts.setRenderingAutoClearDepthStencil(0, !1), zs.b.Enabled = !1, ss.CFs = new hQ(ss, Math.round(Qs.kFs)), ss.ZFs = new Es.e("camHolder", Ts), ss.camera = new Vs.e("camera", new Ks.rO(0, 0, 0), Ts), ss.camera.parent = ss.ZFs, ZQ(ss), (0, Xs.h)(ss, ((ss, Qs, fs) => (0, Ws.i)(Qs, fs, ss.qA))), Ts.clearColor = Ds.e.FromArray(Qs.clearColor), Ts.ambientColor = Ds.Color3.FromArray(Qs.ambientColor);
          const ws = fs(Ts, Qs.dFs);
          Ts.onNewLightAddedObservable.add((ss => {
            ws.some((Qs => Qs === ss)) || console.error(`Light "${ss.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
          })), Ts.skipPointerMovePicking = !0
        }(ss, Qs, dQ), LQ(ss.qA)
      },
      hFs: ZQ,
      setBabylonFog: function(ss, Qs, fs, Ts) {
        const ws = ss.qA;
        ws.fogMode = 3, ws.fogStart = Qs, ws.fogEnd = fs, ws.fogColor.set(Ts[0], Ts[1], Ts[2])
      },
      rFs: function(ss, Qs, fs) {
        return ss.engine.DA >= 2 && !ss.uFs && (ss.uFs = new ps(ss.qA, ss.IFs)), JQ(ss.qA, ss.uFs, Qs, fs)
      },
      xFs: function(ss, Qs) {
        ss.qA.Lk.forEach((fs => {
          if (fs instanceof us) return void fs.bQs(Qs, ss.Ca.za);
          const Ts = fs;
          if (Ts.emitter.getConnectedParticleSystems)
            for (const ss of Ts._particles) ss.position.set(ss.position.x - Qs[0], ss.position.y - Qs[1], ss.position.z - Qs[2]);
          else {
            if (!Ts.worldOffset) throw new Error("Particle system has no world offset");
            Ts.worldOffset.x = -ss.Ca.za[0], Ts.worldOffset.y = -ss.Ca.za[1], Ts.worldOffset.z = -ss.Ca.za[2]
          }
        }))
      },
      linesFromArrays: function(ss, Qs, fs) {
        const Ts = new ls.c(Qs, ss.qA, null, void 0, void 0, !1);
        return (0, Ws.g)(Qs, fs, ss.qA, Ts), Ts
      },
      mA: yQ,
      pFs: function(ss, Qs) {
        return IQ.origin.RJ(Qs.origin), IQ.direction.RJ(Qs.direction), IQ.length = Qs.length, IQ.epsilon = Qs.epsilon, IQ.pFs(ss, !1, void 0, !1, void 0, !0).pickedPoint
      }
    }
  },
  43345: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ys,
      h: () => ns,
      l: () => os
    });
    var Ts = fs(42650),
      ws = fs(43347),
      Ds = fs(43387),
      Ks = fs(43352),
      ls = fs(39828),
      Fs = fs(39835),
      vs = fs(39839),
      Us = fs(39841),
      Hs = fs(39267),
      as = fs(39228),
      Bs = fs(39230),
      Os = fs(43356),
      As = fs(39195),
      Ms = fs(39212),
      ys = fs(39181);

    function es(ss, Qs) {
      return Object.assign((function(ss, fs, Ts, ws) {
        return Qs(this.featureState, ss, fs, Ts, ws)
      }), {
        DH: ss
      })
    }

    function ns(ss) {
      const Qs = class extends Os.b {
          constructor(Qs, fs) {
            const Ts = (0, Ms.ab)(Qs),
              ws = Ts && (0, Ms.y)(Ts, ss.name);
            for (var Ds = arguments.length, Ks = new Array(Ds > 2 ? Ds - 2 : 0), ls = 2; ls < Ds; ls++) Ks[ls - 2] = arguments[ls];
            super(Qs, ss.name, ss.priority, ws ? ws.defines : ss.defines(...Ks), !1), this.featureState = void 0, this.featureState = fs, this._pluginManager._addPlugin(this), this._enable(!0), (0, Ms.A)(this._material, ss, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return ss.className
          }
          isCompatible(ss) {
            return ss === ys.e.GLSL || ss === ys.e.WGSL
          }
        },
        fs = (0, As.g)(ss);
      for (const [Ts, ws] of Object.entries(As.b)) {
        const Ds = ss[Ts];
        if (Ds) {
          const ss = fs[Ts];
          Object.defineProperty(Qs.prototype, ws, {
            value: es(Ds, ss),
            writable: !0,
            configurable: !0
          })
        }
      }
      return Qs
    }
    class Ns extends(ns(ls.c)) {}
    var cs = fs(42227),
      Gs = fs(43364),
      Cs = fs(43368);

    function ks(ss, Qs, fs) {
      return (0, Cs.i)(fs, Qs.urls, (() => async function(ss, Qs, fs) {
        const {
          width: Ts
        } = ss[0].getSize(), ws = ss.map(((ss, fs) => {
          var ws;
          const Ds = Math.round(ss.getSize().height / Ts),
            Ks = null === Qs || void 0 === Qs ? void 0 : Qs[fs];
          return {
            pixels: Ks && Ks.byteLength === Ts * Ts * Ds * 4 ? Ks : null !== (ws = hs.get(ss.getInternalTexture())) && void 0 !== ws ? ws : ss._readPixelsSync(),
            layers: Ds
          }
        })), Ds = Math.min(fs.tO().getCaps().texture2DArrayMaxLayerCount, 256), ls = (0, Cs.e)(ws, Ts, Ds).map((ss => {
          let {
            pixels: Qs,
            layers: ws
          } = ss;
          return {
            atlas: new Gs.c(Qs, Ts, Ts, ws, cs.e.TEXTUREFORMAT_RGBA, fs, !0, !1, Ks.b.NEAREST_NEAREST_MIPLINEAR),
            layers: ws
          }
        }));
        return ss.forEach(((ss, Qs) => {
          const Ts = ss.getInternalTexture();
          hs.has(Ts) || (! function(ss, Qs) {
            const fs = Qs.createRawTexture(new Uint8Array(4), 1, 1, cs.e.TEXTUREFORMAT_RGBA, !1, !1, Ks.b.NEAREST_SAMPLINGMODE);
            ss._hardwareTexture.release(), Qs.unbindAllTextures(), fs._swapAndDie(ss, !1)
          }(Ts, fs.tO()), hs.set(Ts, ws[Qs].pixels))
        })), ls
      }(ss, Qs.pixels, fs)))
    }
    const hs = new WeakMap;
    var Zs = fs(39849);
    class Ls extends(ns(Fs.h)) {
      constructor(ss, Qs) {
        super(ss, Qs), this.loaded = new Set, this.mirrors = void 0, this.mirrors = Qs.textures.map((ss => ss.mirror)), Qs.useWebGL2 && !Qs.imagesPerAtlas.length && Qs.textureAtlases.splice(0, Qs.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((ss, Qs) => {
          ss.onLoadObservable.add((ss => {
            this.setTextureArrayData(ss, Qs).catch((ss => {
              console.error(`Failed to build the texture arrays, at atlas ${Qs}`, ss)
            }))
          }))
        })), (0, Zs.o)(Qs, ss.shaderLanguage)
      }
      async setTextureArrayData(ss, Qs) {
        const fs = this.featureState,
          {
            width: Ts,
            height: ws
          } = ss.getSize(),
          Ds = this._material.shaderLanguage;
        if (!fs.useWebGL2) return void(0, Zs.i)(this._material, fs, Qs, Ts, Math.round(ws / Ts), Ds);
        if (this.loaded.add(Qs), this.loaded.size < this.mirrors.length) return;
        const Ks = await ks(this.mirrors, fs.sources, this._material.Rm());
        (0, Zs.e)(this._material, fs, Ks, Ts, Ds)
      }
    }
    var ds = fs(43371),
      ts = fs(42691),
      rs = fs(39044),
      us = fs(43375),
      Is = fs(42802),
      ps = fs(42679),
      xs = fs(43327),
      qs = fs(39493),
      ms = fs(43383);
    class is extends ds.b {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const Vs = {
      Mesh: us.d,
      TransformNode: xs.e,
      SU: ds.b,
      VertexBuffer: ds.c,
      BoundingInfo: ts.b,
      rO: rs.rO,
      ArenaBuffer: is,
      SubMesh: ps.c,
      VertexData: Is.d,
      MirroredGeometry: ms.d,
      meshFromArrays: ms.g,
      plainMeshFromArrays: ms.i
    };
    (0, qs.f)(Vs);
    var Es = fs(39310);
    class zs extends(ns(Us.j)) {
      constructor(ss, Qs) {
        if (super(ss, Qs), ss instanceof Ts.StandardMaterial && Qs.dirLightCount > 0) {
          const Qs = ss,
            fs = Qs._blockDirtyMechanism;
          Qs._blockDirtyMechanism = !0, ss.disableLighting = !0, Qs._blockDirtyMechanism = fs;
          const Ts = (0, Ms.ab)(ss);
          Ts && (Ts.disableLighting = !0, (0, Ms.Y)(Ts))
        }(0, Es.j)(ss)
      }
      dispose(ss) {
        (0, Es.l)(this._material), super.dispose(ss)
      }
    }

    function Ys(ss, Qs) {
      if (!(Qs instanceof Ts.StandardMaterial) || Qs.specularTexture) return;
      const {
        r: fs,
        g: ws,
        b: Ds
      } = Qs.specularColor;
      0 === fs && 0 === ws && 0 === Ds && (ss.SPECULARTERM = !1)
    }(0, Us.g)({
      disableUnusedSpecularTerm: Ys
    });
    var gs = fs(39237),
      bs = fs(39510);
    const Ws = new RegExp(`^#define ${vs.e}\\s*$`, "m");
    class Xs extends(ns(vs.j)) {
      constructor(ss, Qs) {
        super(ss, Qs), this.nO = !1, Qs.ditherOnlyWhileFading && (bs.g.add(ss), this.prewarmDitherTwins(ss))
      }
      prewarmDitherTwins(ss) {
        const Qs = new WeakSet;
        ss.onEffectCreatedObservable.add((fs => {
          let {
            effect: Ts,
            subMesh: ws
          } = fs;
          if (this.featureState.prewarmingDither || Qs.has(Ts)) return;
          Qs.add(Ts);
          const Ds = null === ws || void 0 === ws ? void 0 : ws.getMesh();
          Ds && !Ws.test(Ts.defines) && ss.Rm().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(Ds) || Qs.delete(Ts)
          }))
        }))
      }
      prewarmDither(ss) {
        if (this.nO || ss.bZ()) return !1;
        const Qs = new ps.c(0, 0, 0, 0, 0, ss, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(ss, Qs)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== Qs.effect
      }
      dispose(ss) {
        this.nO = !0, super.dispose(ss)
      }
    }
    class Rs extends(ns(Hs.c)) {}
    const Ps = new Map;

    function os(ss, Qs) {
      Ps.set(ss, Qs)
    }
    os(ls.c, Ns), os(Fs.h, Ls), os(vs.j, Xs), os(Us.j, zs), os(Hs.c, Rs), (0, as.d)({
      create: (ss, Qs) => {
        const fs = new Ts.StandardMaterial(ss.name, Qs);
        return (0, gs.q)(ss, fs), fs.detailMap._pluginDefineNames
      },
      write: (ss, Qs, fs) => {
        (0, gs.J)(ss.mirror, Qs, fs)
      },
      addFeature: (ss, Qs, fs) => {
        const Ts = Ps.get(Qs.feature);
        if (!Ts) throw new Error(`${Qs.feature.name} has no plugin class (registerPluginClass)`);
        new Ts(ss.mirror, Qs.state, ...fs)
      },
      texture: (ss, Qs, fs) => {
        let {
          url: Ts,
          noMipmap: ws,
          invertY: Ds,
          samplingMode: ls,
          data: Fs,
          sets: vs
        } = fs;
        if (!Fs) {
          const fs = new Ks.b(Ts, Qs, ws, Ds, ls);
          return Object.assign(fs, vs), void(0, Bs.L)(ss, fs)
        }
        const Us = {},
          Hs = new Promise(((ss, Qs) => {
            Us.onLoad = ss, Us.onError = (ss, fs) => {
              Qs(new Error(`${Fs.context}: ${(null===fs||void 0===fs?void 0:fs.message)||ss||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: as,
            bytes: Os,
            label: As
          } = Fs,
          Ms = {
            noMipmap: ws,
            invertY: !1,
            samplingMode: ls,
            ...Us,
            mimeType: as,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          ys = new Ks.b(null, Qs, Ms);
        gs.r.set(ys, Hs), Object.assign(ys, vs), ys.updateURL(Ts, Os);
        const es = ys.getInternalTexture();
        es && (es.label = As), ss.uvSet = ys.coordinatesIndex, ss.matrix.set((0, gs.E)(ys)), (0, Bs.L)(ss, ys)
      },
      cube: (ss, Qs, fs) => {
        let {
          rootUrl: Ts,
          files: Ds,
          noMipmap: ls,
          luminance: Fs
        } = fs;
        const {
          samplingMode: vs
        } = ss.sampler, Us = vs === (0, Bs.E)(ls) ? null : () => {
          (0, gs.D)(Hs, vs)
        }, Hs = new ws.c(Ts, Qs, null, ls, Ds, Us, null, (0, Bs.B)(Fs));
        Hs.coordinatesMode = Ks.b.SKYBOX_MODE, (0, Bs.L)(ss, Hs)
      },
      canvas: (ss, Qs, fs) => {
        let {
          width: Ts,
          height: ws,
          mipmaps: ls,
          samplingMode: Fs,
          hasAlpha: vs = !1,
          wrap: Us = Ks.b.CLAMP_ADDRESSMODE
        } = fs;
        const Hs = new Ds.d(Qs, {
          width: Ts,
          height: ws
        }, ss, ls, Fs);
        Hs.hasAlpha = vs, Hs.wrapU = Us, Hs.wrapV = Us;
        const as = (0, gs.u)(Hs);
        return (0, gs.x)(as, Hs), as
      }
    })
  },
  43383: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Us,
      g: () => Hs,
      i: () => as
    });
    var Ts = fs(43371),
      ws = fs(42466),
      Ds = fs(42691),
      Ks = fs(42808),
      ls = fs(43375),
      Fs = fs(42802),
      vs = fs(39357);
    class Us extends Ks.d {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (ss, Qs) => {
          this.releaseUnlessInstanced(Qs)
        }, this.onLinked = null
      }
      link(ss) {
        var Qs;
        (0, vs.q)(ss), this.model = ss, null === (Qs = this.onLinked) || void 0 === Qs || Qs.call(this, ss)
      }
      relink() {
        this.release();
        const ss = [];
        for (const ws of Object.values(this._vertexBuffers))
          if (!ws.getIsInstanced()) {
            const {
              byteOffset: Qs,
              byteStride: fs,
              type: Ts,
              normalized: Ds
            } = ws;
            ss.push({
              kind: ws.getKind(),
              data: ws.getData(),
              offset: Qs,
              stride: fs,
              components: ws.getSize(),
              glType: Ts,
              isNormalized: Ds
            })
          } const Qs = this._indices.length ? this._indices : null,
          {
            minimum: fs,
            maximum: Ts
          } = this.extend;
        this.link(new vs.i(ss, Qs, this.getTotalVertices(), new Float64Array(fs.aDs()), new Float64Array(Ts.aDs())))
      }
      copy(ss) {
        if (!this.model) return super.copy(ss);
        const Qs = new Us(ss, this.Rm()),
          fs = this.BDs(void 0, !0);
        fs && Qs.setIndices(fs);
        let Ks = !1;
        for (const Ds in this._vertexBuffers) {
          const ss = this._vertexBuffers[Ds],
            fs = ss.getData();
          if (!fs) continue;
          const ls = ss.getSize(),
            {
              type: Fs,
              byteOffset: vs,
              byteStride: Us,
              normalized: Hs
            } = ss;
          Ks ||= ss.isUpdatable();
          const as = ss.getIsInstanced() ? (fs instanceof Array ? 4 * fs.length : fs.byteLength) / Us : this.getTotalVertices(),
            Bs = (0, ws.r)(fs, ls, Fs, vs, Us, as, !0),
            Os = {
              updatable: ss.isUpdatable(),
              stride: ls,
              type: Fs,
              normalized: Hs,
              takeBufferOwnership: !0,
              instanced: ss.getIsInstanced()
            };
          Qs.setVerticesBuffer(new Ts.c(this.tO(), Bs, Ds, Os), as)
        }
        return Qs._updatable = Ks, Qs._boundingInfo = new Ds.b(this.extend.minimum, this.extend.maximum), Qs.relink(), Qs
      }
      static mergeMeshes(ss, Qs, fs, Ts, ws, Ds) {
        const Fs = ss[0].Rm(),
          vs = new ls.d(ss[0].name + "_merged", Fs),
          Hs = new Us(Ks.d.RandomId(), Fs, void 0, !1, vs);
        try {
          if (!ls.d.MergeMeshes(ss, Qs, fs, vs, ws, Ds)) return vs.dispose(), null
        } catch (as) {
          throw vs.dispose(), as
        }
        return Hs.relink(), vs
      }
      removeVerticesData(ss) {
        this.releaseUnlessInstanced(ss), super.removeVerticesData(ss)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(ss) {
        var Qs;
        ss && null !== (Qs = this.getVertexBuffer(ss)) && void 0 !== Qs && Qs.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, vs.w)(this.model), this.model = null)
      }
    }

    function Hs(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new ls.d(ss, fs);
      const ws = (0, vs.o)(Qs),
        {
          positions: Ds,
          normals: Hs,
          uvs: as,
          indices: Bs,
          named: Os = {}
        } = Qs,
        As = new Fs.d;
      As.positions = Ds, As.normals = null !== Hs && void 0 !== Hs ? Hs : null, As.uvs = null !== as && void 0 !== as ? as : null, As.indices = Bs;
      const Ms = new Us(Ks.d.RandomId(), fs, As, !1, Ts);
      for (const {
          kind: Ks,
          components: ls
        }
        of ws.vertexAttributes) Ks in Os && Ts.setVerticesData(Ks, Os[Ks], !1, ls);
      return Ms.link(ws), Ts
    }

    function as(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const ws = new ls.d(ss, fs),
        {
          positions: Ds,
          normals: Ks,
          uvs: vs,
          indices: Us
        } = Qs;
      return Object.assign(new Fs.d, {
        positions: Ds,
        normals: Ks,
        uvs: vs,
        indices: Us
      }).applyToMesh(ws, Ts), ws
    }
  },
  40780: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ts,
      g: () => Ks,
      k: () => Ds,
      m: () => ws,
      o: () => ls,
      q: () => vs,
      s: () => Us,
      w: () => Fs
    });
    const Ts = 16,
      ws = 256,
      Ds = {
        position: 0,
        time: 3,
        direction: 4,
        lifeTime: 7,
        size: 8,
        seed: 9,
        colour: 12
      },
      Ks = 16,
      ls = 256,
      Fs = {
        gravity: 0,
        colorCount: 3,
        colorDead: 4,
        velocityCount: 8,
        remapCount: 9,
        ramp: 10,
        colorPositions: 12,
        color1: 12 + Ts,
        color2: 12 + 5 * Ts,
        vM: 12 + 9 * Ts,
        remap: 12 + 13 * Ts
      },
      vs = 12 + 17 * Ts,
      Us = [Fs.colorCount, Fs.velocityCount, Fs.remapCount, Fs.ramp]
  },
  40778: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ms,
      h: () => ns
    });
    var Ts = fs(39085),
      ws = fs(39044),
      Ds = fs(39230),
      Ks = fs(40780);
    class ls {
      constructor(ss) {
        this.gH = ss, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
        const Qs = Math.max(1, ss);
        this.records = new Float32Array(Qs * Ks.g), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(Qs).fill(-1 / 0)
      }
      restart() {
        this.cursor = 0, this.highWater = 0
      }
      clear() {
        this.deaths.fill(-1 / 0), this.restart(), this.uploadFrom = -1, this.wrapTo = 0
      }
      freeSlot(ss) {
        const Qs = this.gH;
        for (let fs = 0; fs < Qs; fs++) {
          const fs = this.cursor;
          if (this.cursor = fs + 1 === Qs ? 0 : fs + 1, this.deaths[fs] <= ss) return fs
        }
        return -1
      }
      written(ss, Qs) {
        this.deaths[ss] = Qs, ss >= this.highWater && (this.highWater = ss + 1), this.uploadFrom < 0 ? (this.uploadFrom = ss, this.uploadTo = ss + 1) : ss >= this.uploadFrom && 0 === this.wrapTo ? this.uploadTo = Math.max(this.uploadTo, ss + 1) : this.wrapTo = Math.max(this.wrapTo, ss + 1)
      }
      shiftTimes(ss) {
        const Qs = this.records,
          fs = this.highWater * Ks.g;
        for (let Ts = Ks.k.time; Ts < fs; Ts += Ks.g) Qs[Ts] -= ss;
        this.highWater > 0 && (this.uploadFrom = 0, this.uploadTo = this.highWater, this.wrapTo = 0)
      }
      takeUploads(ss) {
        this.uploadFrom >= 0 && (ss(this.uploadFrom, this.uploadTo), this.wrapTo > 0 && ss(0, this.wrapTo)), this.uploadFrom = -1, this.wrapTo = 0
      }
      liveCount(ss) {
        let Qs = 0;
        for (let fs = 0; fs < this.highWater; fs++) this.deaths[fs] > ss && Qs++;
        return Qs
      }
      drawCount() {
        return this.highWater
      }
      drawStart() {
        return this.cursor < this.highWater ? this.cursor : 0
      }
    }
    var Fs = fs(39164),
      vs = fs(40787),
      Us = fs(40791),
      Hs = fs(40793);
    class as {
      constructor() {
        this.particleEmitterType = new Us.c, this.texture = null, this.blendMode = Hs.f, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = .01, this.gravity = ws.rO.Zero(), this.worldOffset = new ws.rO(0, 0, 0), this.color1 = new Fs.e(1, 1, 1, 1), this.color2 = new Fs.e(1, 1, 1, 1), this.colorDead = new Fs.e(0, 0, 0, 1), this.useRampGradients = !1, this.disposeOnStop = !1, this.colorGradients = null, this.velocityGradients = null, this.colorRemapGradients = null, this.rampGradients = null
      }
      get direction1() {
        var ss;
        return null !== (ss = Bs(this).direction1) && void 0 !== ss ? ss : ws.rO.Zero()
      }
      set direction1(ss) {
        const Qs = Bs(this);
        Qs.direction1 && (Qs.direction1 = ss)
      }
      get direction2() {
        var ss;
        return null !== (ss = Bs(this).direction2) && void 0 !== ss ? ss : ws.rO.Zero()
      }
      set direction2(ss) {
        const Qs = Bs(this);
        Qs.direction2 && (Qs.direction2 = ss)
      }
      get minEmitBox() {
        var ss;
        return null !== (ss = Bs(this).minEmitBox) && void 0 !== ss ? ss : ws.rO.Zero()
      }
      set minEmitBox(ss) {
        const Qs = Bs(this);
        Qs.minEmitBox && (Qs.minEmitBox = ss)
      }
      get maxEmitBox() {
        var ss;
        return null !== (ss = Bs(this).maxEmitBox) && void 0 !== ss ? ss : ws.rO.Zero()
      }
      set maxEmitBox(ss) {
        const Qs = Bs(this);
        Qs.maxEmitBox && (Qs.maxEmitBox = ss)
      }
      createBoxEmitter(ss, Qs, fs, Ts) {
        const ws = new Us.c;
        return this.particleEmitterType = ws, ws.direction1 = ss, ws.direction2 = Qs, ws.minEmitBox = fs, ws.maxEmitBox = Ts, ws
      }
      addColorGradient(ss, Qs, fs) {
        return this.colorGradients ??= [], this.colorGradients.push(new vs.b(ss, Qs, fs)), this.colorGradients.sort(Os), this
      }
      removeColorGradient(ss) {
        return As(this.colorGradients, ss), this
      }
      getColorGradients() {
        return this.colorGradients
      }
      addVelocityGradient(ss, Qs, fs) {
        return this.velocityGradients ??= [], this.velocityGradients.push(new vs.h(ss, Qs, fs)), this.velocityGradients.sort(Os), this
      }
      getVelocityGradients() {
        return this.velocityGradients
      }
      addColorRemapGradient(ss, Qs, fs) {
        return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new vs.h(ss, Qs, fs)), this.colorRemapGradients.sort(Os), this
      }
      getColorRemapGradients() {
        return this.colorRemapGradients
      }
      addRampGradient(ss, Qs) {
        return this.rampGradients ??= [], this.rampGradients.push(new vs.e(ss, Qs)), this.rampGradients.sort(Os), this
      }
      removeRampGradient(ss) {
        return As(this.rampGradients, ss), this
      }
      getRampGradients() {
        return this.rampGradients
      }
    }

    function Bs(ss) {
      return ss.particleEmitterType
    }

    function Os(ss, Qs) {
      return ss.gradient < Qs.gradient ? -1 : ss.gradient > Qs.gradient ? 1 : 0
    }

    function As(ss, Qs) {
      const fs = ss ? ss.findIndex((ss => ss.gradient === Qs)) : -1;
      fs >= 0 && ss.splice(fs, 1)
    }
    class Ms extends as {
      constructor(ss, Qs, fs) {
        super(), this.name = ss, this.host = fs, this.onDispose = ys, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = ws.rO.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 / 0, this.newPartsExcess = 0, this.started = !1, this.stopped = !1, this.alive = !1, this.nO = !1, this.emitterMatrix = new ws.Matrix, this.inverseEmitterMatrix = new ws.Matrix, this.spawned = {
          position: new ws.rO,
          direction: new ws.rO
        }, this.ring = new ls(Qs)
      }
      get emitter() {
        return this.emitterValue
      }
      set emitter(ss) {
        var Qs;
        null === (Qs = this.emitterDisposed) || void 0 === Qs || Qs.remove(), this.emitterDisposed = null, this.emitterValue = ss, ss && Ns(ss) && (this.emitterDisposed = ss.sV.add((() => {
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
        return !this.nO && null !== this.emitterValue && this.host.canDraw(this)
      }
      dispose() {
        var ss;
        let Qs = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this.nO || (this.nO = !0, null === (ss = this.emitterDisposed) || void 0 === ss || ss.remove(), this.emitterDisposed = null, Qs && ((0, Ds.F)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
      }
      reset() {
        this.liveUntil = -1 / 0, this.alive = !1, this.ring.clear()
      }
      getActiveCount() {
        return this.ring.liveCount(this.time)
      }
      animateIfActive(ss) {
        const Qs = this.emitter;
        return !!Qs && !(Ns(Qs) && !Qs.isEnabled()) && this.animate(ss)
      }
      animate(ss) {
        if (!this.started) return !1;
        if (!this.isReady()) return this.endIfSpent(), !1;
        const Qs = this.updateSpeed * ss;
        let fs;
        return this.manualEmitCount > -1 ? (fs = this.manualEmitCount, this.newPartsExcess = 0, this.manualEmitCount = 0) : (fs = this.emitRate * Qs | 0, this.newPartsExcess += this.emitRate * Qs - fs), this.newPartsExcess > 1 && (fs += this.newPartsExcess | 0, this.newPartsExcess -= this.newPartsExcess | 0), this.stopped && (fs = 0), this.alive = this.liveUntil > this.time, this.time += Qs, this.time - this.epoch > 4096 && (this.ring.shiftTimes(this.time - this.epoch), this.epoch = this.time), fs > 0 && this.spawn(fs), !(this.stopped && !this.alive && this.end()) && (0 === this.manualEmitCount && this.disposeOnStop && (this.stopped = !0), !0)
      }
      endIfSpent() {
        this.started && this.stopped && !this.nO && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
      }
      end() {
        var ss;
        return this.started = !1, null === (ss = this.onAnimationEnd) || void 0 === ss || ss.call(this), !!this.nO || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
      }
      hasLiveParticles() {
        return this.liveUntil > this.time
      }
      drawOffset(ss, Qs) {
        ss[Qs] = this.anchor[0] + this.shift[0] + this.worldOffset.x, ss[Qs + 1] = this.anchor[1] + this.shift[1] + this.worldOffset.y, ss[Qs + 2] = this.anchor[2] + this.shift[2] + this.worldOffset.z
      }
      drawTime() {
        return this.time - this.epoch
      }
      bQs(ss, Qs) {
        this.emitterValue && Ns(this.emitterValue) ? (this.shift[0] -= ss[0], this.shift[1] -= ss[1], this.shift[2] -= ss[2]) : this.worldOffset.set(-Qs[0], -Qs[1], -Qs[2])
      }
      spawn(ss) {
        var Qs, fs;
        const Ds = this.emitterValue,
          ls = Ns(Ds) ? Ds.getWorldMatrix() : ws.Matrix.TranslationToRef(Ds.x, Ds.y, Ds.z, this.emitterMatrix);
        ls.invertToRef(this.inverseEmitterMatrix);
        const {
          position: Fs,
          direction: vs
        } = this.spawned, Us = this.spawned, Hs = this.ring, as = this.liveUntil <= this.time;
        as && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, Hs.restart());
        const {
          records: Bs,
          recordBits: Os
        } = Hs, As = Ks.k, Ms = null === (Qs = this.getColorGradients()) || void 0 === Qs ? void 0 : Qs[0], ys = Ms ? Ms.color1 : this.color1, es = Ms ? null !== (fs = Ms.color2) && void 0 !== fs ? fs : Ms.color1 : this.color2;
        for (let ws = 0; ws < ss; ws++) {
          const ss = Hs.freeSlot(this.time);
          if (ss < 0) break;
          const Qs = (0, Ts.RandomRange)(this.minLifeTime, this.maxLifeTime),
            fs = (0, Ts.RandomRange)(this.minEmitPower, this.maxEmitPower);
          this.particleEmitterType.startPositionFunction(ls, Fs, Us, !1), this.particleEmitterType.startDirectionFunction(ls, vs, Us, !1, this.inverseEmitterMatrix), 0 === fs ? vs.set(0, 0, 0) : vs.scaleInPlace(fs);
          const Ds = (0, Ts.RandomRange)(this.minSize, this.maxSize);
          as && 0 === ws && (this.anchor[0] = Fs.x, this.anchor[1] = Fs.y, this.anchor[2] = Fs.z);
          const Ms = ss * Ks.g;
          Bs[Ms + As.position] = Fs.x - this.anchor[0] - this.shift[0], Bs[Ms + As.position + 1] = Fs.y - this.anchor[1] - this.shift[1], Bs[Ms + As.position + 2] = Fs.z - this.anchor[2] - this.shift[2], Bs[Ms + As.time] = this.time - this.epoch, Bs[Ms + As.direction] = vs.x, Bs[Ms + As.direction + 1] = vs.y, Bs[Ms + As.direction + 2] = vs.z, Bs[Ms + As.lifeTime] = Qs, Bs[Ms + As.size] = Ds, Os[Ms + As.seed] = 4294967296 * Math.random() >>> 0;
          const ns = Math.random();
          Bs[Ms + As.colour] = ys.r + (es.r - ys.r) * ns, Bs[Ms + As.colour + 1] = ys.g + (es.g - ys.g) * ns, Bs[Ms + As.colour + 2] = ys.b + (es.b - ys.b) * ns, Bs[Ms + As.colour + 3] = ys.a + (es.a - ys.a) * ns;
          const Ns = this.time + Qs;
          Ns > this.liveUntil && (this.liveUntil = Ns), Hs.written(ss, Ns)
        }
      }
    }

    function ys() {}
    const es = 5;

    function ns(ss, Qs) {
      const fs = [];
      let Ts = 0;
      for (const ws of ss) ws.isReady() || (Ts++, fs.length < es && fs.push(`${Qs} particle system ${ws.name}`));
      return Ts > fs.length && fs.push(`${Ts-fs.length} more ${Qs} particle systems`), fs
    }

    function Ns(ss) {
      return void 0 !== ss.position
    }
  },
  54439: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ms,
      g: () => ls,
      j: () => Ks,
      n: () => vs
    });
    var Ts = fs(39164),
      ws = fs(40787),
      Ds = fs(40780);

    function Ks(ss, Qs, fs, Ts) {
      const ws = Ds.w;
      Qs.fill(0), ss.gravity.toArray(Qs, ws.gravity), ss.colorDead.toArray(Qs, ws.colorDead), fs[ws.ramp] = ss.useRampGradients ? 1 : 0;
      const Ks = ss.getColorGradients(),
        ls = as(ss, Ks, "colour", Ts);
      fs[ws.colorCount] = ls;
      for (let Ds = 0; Ds < ls; Ds++) {
        var Fs;
        const ss = Ks[Bs(Ks, Ds)];
        Qs[ws.colorPositions + Ds] = ss.gradient, ss.color1.toArray(Qs, ws.color1 + 4 * Ds), (null !== (Fs = ss.color2) && void 0 !== Fs ? Fs : ss.color1).toArray(Qs, ws.color2 + 4 * Ds)
      }
      const vs = ss.getVelocityGradients(),
        Us = as(ss, vs, "vM", Ts);
      fs[ws.velocityCount] = Us;
      for (let Ds = 0; Ds < Us; Ds++) es(Qs, ws.vM + 4 * Ds, vs[Bs(vs, Ds)]);
      const Hs = ss.useRampGradients ? ss.getColorRemapGradients() : null,
        Os = as(ss, Hs, "colour remap", Ts);
      fs[ws.remapCount] = Os;
      for (let Ds = 0; Ds < Os; Ds++) es(Qs, ws.remap + 4 * Ds, Hs[Bs(Hs, Ds)])
    }

    function ls() {
      return {
        key: [],
        texels: new Uint8Array(4 * Ds.m)
      }
    }
    const Fs = [];

    function vs(ss, Qs) {
      return Us(ss, Fs), !ys(Fs, Qs.key) && (Qs.key.length = 0, Qs.key.push(...Fs), Qs.key.length > 0 && function(ss, Qs) {
        for (let fs = 0; fs < Ds.m; fs++) ws.j.GetCurrentGradient(fs / Ds.m, ss, ((ss, Qs, fs) => {
          Ts.Color3.LerpToRef(ss.color, Qs.color, fs, Hs)
        })), Qs[4 * fs] = 255 * Hs.r, Qs[4 * fs + 1] = 255 * Hs.g, Qs[4 * fs + 2] = 255 * Hs.b, Qs[4 * fs + 3] = 255
      }(ss.getRampGradients(), Qs.texels), !0)
    }

    function Us(ss, Qs) {
      Qs.length = 0;
      const fs = ss.useRampGradients ? ss.getRampGradients() : null;
      if (null !== fs && void 0 !== fs && fs.length) {
        Qs.push(fs.length);
        for (const ss of fs) Qs.push(ss.gradient, ss.color.r, ss.color.g, ss.color.b)
      }
    }
    const Hs = new Ts.Color3;

    function as(ss, Qs, fs, Ts) {
      return Qs ? Qs.length > Ds.e ? (Ts(`particleStops:${fs}`, `GPU particles use the first 2 and last ${Ds.e-2} of more than ${Ds.e} ${fs} gradient stops (${ss.name})`), Ds.e) : Qs.length : 0
    }

    function Bs(ss, Qs) {
      return Qs < 2 || ss.length <= Ds.e ? Qs : ss.length - Ds.e + Qs
    }
    const Os = new Float32Array(Ds.q),
      As = new Uint32Array(Os.buffer);

    function Ms(ss, Qs, fs) {
      return Ks(ss, Os, As, fs), Qs && ys(As, Qs) ? null : As.slice()
    }

    function ys(ss, Qs) {
      if (ss.length !== Qs.length) return !1;
      for (let fs = 0; fs < ss.length; fs++)
        if (ss[fs] !== Qs[fs]) return !1;
      return !0
    }

    function es(ss, Qs, fs) {
      var Ts;
      ss[Qs] = fs.gradient, ss[Qs + 1] = fs.factor1, ss[Qs + 2] = null !== (Ts = fs.factor2) && void 0 !== Ts ? Ts : fs.factor1
    }
  },
  43368: (ss, Qs, fs) => {
    function Ts(ss, Qs, fs) {
      const Ts = Qs * Qs * 4,
        ws = ss[0].layers,
        Ds = ws * (ss.length - 1) + ss[ss.length - 1].layers,
        Ks = new Uint8Array(Ds * Ts);
      ss.forEach(((Qs, fs) => {
        const Ds = fs + 1 < ss.length ? Math.min(Qs.layers, ws) : Qs.layers;
        Ks.set(new Uint8Array(Qs.pixels.buffer, Qs.pixels.byteOffset, Ds * Ts), fs * ws * Ts)
      }));
      const ls = Math.max(1, Math.min(Ds, fs || Ds));
      if (ls === Ds) return [{
        pixels: Ks,
        layers: Ds
      }];
      const Fs = [];
      for (let vs = 0; vs < Ds; vs += ls) {
        const ss = Math.min(Ds, vs + ls);
        Fs.push({
          pixels: Ks.slice(vs * Ts, ss * Ts),
          layers: ss - vs
        })
      }
      return Fs
    }
    fs.d(Qs, {
      e: () => Ts,
      i: () => Ds
    });
    const ws = new WeakMap;

    function Ds(ss, Qs, fs) {
      var Ts, Ds;
      const Ks = null !== (Ts = ws.get(ss)) && void 0 !== Ts ? Ts : new Map;
      ws.set(ss, Ks);
      const ls = null !== (Ds = Ks.get(Qs[0])) && void 0 !== Ds ? Ds : [];
      Ks.set(Qs[0], ls);
      const Fs = ls.find((ss => ss.urls.length === Qs.length && ss.urls.every(((ss, fs) => ss === Qs[fs]))));
      if (Fs) return Fs.built;
      const vs = {
        urls: [...Qs],
        built: fs()
      };
      return ls.push(vs), vs.built.catch((() => {
        ls.splice(ls.indexOf(vs), 1)
      })), vs.built
    }
  },
  40793: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ds,
      f: () => ws,
      g: () => Fs,
      i: () => Hs
    });
    var Ts = fs(39161);
    const ws = 0,
      Ds = 3,
      Ks = 4,
      ls = new Map([
        [ws, Ts.b.ALPHA_ONEONE],
        [1, Ts.b.ALPHA_COMBINE],
        [2, Ts.b.ALPHA_ADD],
        [Ds, Ts.b.ALPHA_MULTIPLY],
        [-1, Ts.b.ALPHA_SUBTRACT]
      ]);

    function Fs(ss) {
      var Qs;
      return null !== (Qs = ls.get(ss)) && void 0 !== Qs ? Qs : ss
    }
    const vs = [Ds, 2],
      Us = new Map;

    function Hs(ss) {
      if (ss === Ks) return vs;
      let Qs = Us.get(ss);
      return Qs || (Qs = [ss], Us.set(ss, Qs)), Qs
    }
  },
  54437: (ss, Qs, fs) => {
    function Ts() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const Qs = new Set;
      return (fs, Ts) => {
        Qs.has(fs) || (Qs.add(fs), console.warn(ss + Ts))
      }
    }
    fs.d(Qs, {
      c: () => Ts
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);