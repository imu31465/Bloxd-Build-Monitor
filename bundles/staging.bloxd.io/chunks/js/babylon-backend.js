export const id = 0;
export const ids = [0];
export const modules = {
  44658: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      CapeMaterialPlugin: () => As,
      HueTintMaterialPlugin: () => Ss,
      LifeformMaterialPlugin: () => us,
      OverlayMaterialPlugin: () => ns
    });
    var ks = ts(44663),
      os = ts(41090);
    class Es extends((0, ks.e)(os.b)) {}(0, ks.h)(os.b, Es);
    var Ps = ts(40378);
    class Os extends((0, ks.e)(Ps.f)) {}(0, ks.h)(Ps.f, Os);
    var zs = ts(40915);
    class hs extends((0, ks.e)(zs.e)) {}(0, ks.h)(zs.e, hs);
    var ps = ts(40400),
      xs = ts(43819),
      Ds = ts(40393);
    class qs extends((0, ks.e)(Ds.g)) {
      constructor(ss, Cs, ts) {
        super(ss, Cs, ts), (0, ps.g)(ss)
      }
      dispose(ss) {
        (0, ps.k)(this._material), super.dispose(ss)
      }
    }(0, ks.h)(Ds.g, qs), (0, Ds.k)({
      disableUnusedSpecularTerm: ks.d,
      isLightingDisabled: ss => ss instanceof xs.StandardMaterial && ss.disableLighting
    });
    var fs = ts(41877);
    class Hs extends((0, ks.e)(fs.e)) {}(0, ks.h)(fs.e, Hs);
    var Ts = ts(41988),
      Ms = ts(40285),
      ws = ts(41232),
      Xs = ts(40386);
    class As extends((0, ks.e)(Ts.d)) {}(0, ks.h)(Ts.d, As);
    class Ss extends((0, ks.e)(Ms.d)) {}(0, ks.h)(Ms.d, Ss);
    class us extends((0, ks.e)(ws.p)) {}(0, ks.h)(ws.p, us);
    class ns extends((0, ks.e)(Xs.b)) {}(0, ks.h)(Xs.b, ns)
  },
  56450: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      addBabylonLights: () => FC,
      createSceneParticleSystem: () => KC,
      default: () => LC
    });
    var ks = ts(56459),
      os = (ts(43558), ts(44649), ts(44041), ts(56469)),
      Es = ts(40275),
      Ps = ts(40163),
      Os = ts(56476),
      zs = ts(56485),
      hs = ts(40328),
      ps = (ts(44663), ts(56497)),
      xs = ts(56491),
      Ds = ts(41915),
      qs = ts(56500),
      fs = ts(43442),
      Hs = ts(41899);
    const Ts = "gpuParticles",
      Ms = "gpuParticlesSummed",
      ws = Hs.x,
      Xs = ss => ss / 4,
      As = (ss, Cs, ts, ks) => Array.from({
        length: Cs
      }, ((os, Es) => `(${((ss,Cs,ts)=>0===Cs?`${ss} < 1`:Cs===ts-1?`${ss} >= ${Cs}`:`${ss} == ${Cs}`)(ss,Es,Cs)} ? ${ts(Es)} : ${ks})`)).join("\n\t\t+ "),
      Ss = (ss, Cs, ts) => `vec4 ${ss}(int i) {\n\treturn ${As("i",ts,(ss=>`gpuParticleSystem[${Cs+ss}]`),"vec4(0.0)")};\n}\n`,
      us = `\n${Ss("colorPositionsAt",Xs(ws.colorPositions),Hs.c/4)}\n${Ss("color1At",Xs(ws.color1),Hs.c)}\n${Ss("color2At",Xs(ws.color2),Hs.c)}\n${Ss("velocityAt",Xs(ws.WT),Hs.c)}\n${Ss("remapStopAt",Xs(ws.remap),Hs.c)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${As("j",4,(ss=>`v[${ss}]`),"0.0")};\n}\n`,
      ns = (ss, Cs, ts, ks) => ss ? `${ts}(${ks})` : `gpuParticleSystem[${Cs} + ${ks}]`,
      vs = ss => `gpuParticleSystem[${ss>>2}].${"xyzw"[3&ss]}`,
      ls = ss => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${Hs.c}\n#define COLOR_POSITIONS ${Xs(ws.colorPositions)}\n#define COLOR1 ${Xs(ws.color1)}\n#define COLOR2 ${Xs(ws.color2)}\n#define VELOCITY ${Xs(ws.WT)}\n#define REMAP ${Xs(ws.remap)}\n#define RECORDS_PER_ROW ${Hs.o}\n\nuniform mat4 gpuParticleView;\nuniform mat4 gpuParticleProjection;\nuniform vec4 gpuParticleSystem[${Hs.q/4}];\n// The records' frame offset and the system's clock; the slot drawn first (the oldest) and the slots in use.\nuniform vec4 gpuParticleFrame;\nuniform vec2 gpuParticleRange;\nuniform usampler2D gpuParticleRecords;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvec3 gravity() { return vec3(${vs(ws.gravity)}, ${vs(ws.gravity+1)}, ${vs(ws.gravity+2)}); }\nint colorCount() { return int(${vs(ws.colorCount)}); }\nvec4 colorDead() { return gpuParticleSystem[${Xs(ws.colorDead)}]; }\nint velocityCount() { return int(${vs(ws.velocityCount)}); }\nint remapCount() { return int(${vs(ws.remapCount)}); }\n${ss?us:""}\nuint hash(uint v) {\n\tuint state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tuint top = state >> 28u;\n\tuint bits0 = state >> 4u;\n\tuint bits1 = (top & 1u) != 0u ? bits0 >> 1u : bits0;\n\tuint bits2 = (top & 2u) != 0u ? bits1 >> 2u : bits1;\n\tuint bits3 = (top & 4u) != 0u ? bits2 >> 4u : bits2;\n\tuint word = (((top & 8u) != 0u ? bits3 >> 8u : bits3) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfloat random(uint seed, int stop) {\n\treturn float(hash(seed ^ (uint(stop) * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfloat colourPosition(int i) {\n\treturn ${ss?"componentAt(colorPositionsAt(i / 4), i % 4)":"gpuParticleSystem[COLOR_POSITIONS + i / 4][i % 4]"};\n}\n\nvec4 stopColour(int i, uint seed) {\n\treturn mix(${ns(ss,"COLOR1","color1At","i")}, ${ns(ss,"COLOR2","color2At","i")}, random(seed, i));\n}\n\nfloat velocityFactor(int i, uint seed) {\n\tvec4 stop = ${ns(ss,"VELOCITY","velocityAt","i")};\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\nvec4 colourAt(vec4 colour0, float age, float ratio, uint seed) {\n\tint n = colorCount();\n\tvec4 colour;\n\tif (n == 0) {\n\t\tcolour = mix(colour0, colorDead(), ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0, seed);\n\t} else if (ratio < colourPosition(0)) {\n\t\tcolour = stopColour(min(1, n - 1), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1, seed);\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tfloat a = colourPosition(i);\n\t\t\tfloat b = colourPosition(i + 1);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tfloat scale = b > a ? (ratio - a) / (b - a) : 0.0;\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\nvec3 travel(float alpha, float beta, vec3 d, vec3 g, float s0, float s1) {\n\tfloat ds = s1 - s0;\n\tfloat ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tfloat ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\nvec3 displacement(vec3 d, float age, float life, uint seed) {\n\tvec3 g = gravity();\n\tint n = velocityCount();\n\tif (n == 0) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvec3 total = vec3(0.0);\n\tfloat beforeFirst = min(age, gpuParticleSystem[VELOCITY].x * life);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1, n - 1), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (int i = 0; i + 1 < n; i++) {\n\t\tfloat a = ${ns(ss,"VELOCITY","velocityAt","i")}.x * life;\n\t\tfloat b = ${ns(ss,"VELOCITY","velocityAt","i + 1")}.x * life;\n\t\tfloat lo = max(a, 0.0);\n\t\tfloat hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tfloat fa = velocityFactor(i, seed);\n\t\t\tfloat beta = (velocityFactor(i + 1, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tfloat afterLast = max(${ns(ss,"VELOCITY","velocityAt","n - 1")}.x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\nvec4 remapAt(float age, float ratio) {\n\tint n = remapCount();\n\tif (n == 0 || age == 0.0) {\n\t\treturn vec4(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvec2 stop = ${ns(ss,"REMAP","remapStopAt","n - 1")}.yz;\n\tif (ratio < gpuParticleSystem[REMAP].x) {\n\t\tstop = gpuParticleSystem[REMAP].yz;\n\t} else {\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tvec4 a = ${ns(ss,"REMAP","remapStopAt","i")};\n\t\t\tvec4 b = ${ns(ss,"REMAP","remapStopAt","i + 1")};\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, b.x > a.x ? (ratio - a.x) / (b.x - a.x) : 0.0);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\nvoid main(void) {\n\t// No division by a variable: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 is suspected of dividing by a uniform wrongly\n\tint count = int(gpuParticleRange.y);\n\tint unwrapped = int(gpuParticleRange.x) + gl_InstanceID;\n\t// One wrap, as start < count and the draw's instances are count (gpuParticleRing.ts)\n\tint slot = unwrapped >= count ? unwrapped - count : unwrapped;\n\tivec2 at = ivec2((slot % RECORDS_PER_ROW) * 4, slot / RECORDS_PER_ROW);\n\tvec4 spawn = uintBitsToFloat(texelFetch(gpuParticleRecords, at, 0));\n\tvec4 velocity = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(1, 0), 0));\n\tuvec4 sizeSeed = texelFetch(gpuParticleRecords, at + ivec2(2, 0), 0);\n\tvec4 colour0 = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(3, 0), 0));\n\tfloat age = gpuParticleFrame.w - spawn.w;\n\tfloat life = velocity.w;\n\t// The strip's corners: (0, 0), (1, 0), (0, 1), (1, 1).\n\tvec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));\n\tvUV = corner;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tgl_Position = vec4(0.0, 0.0, 2.0, 1.0);\n\t\tvColor = vec4(0.0);\n\t\tvRemap = vec4(0.0, 1.0, 0.0, 1.0);\n\t\treturn;\n\t}\n\tfloat ratio = age / life;\n\tuint seed = sizeSeed.y;\n\tvec3 centre = gpuParticleFrame.xyz + spawn.xyz + displacement(velocity.xyz, age, life, seed);\n\t// particles.vertex's billboard: the corner offset in view space.\n\tvec3 viewPos = (gpuParticleView * vec4(centre, 1.0)).xyz + vec3((corner - 0.5) * uintBitsToFloat(sizeSeed.x), 0.0);\n\tgl_Position = gpuParticleProjection * vec4(viewPos, 1.0);\n\tvColor = colourAt(colour0, age, ratio, seed);\n\tvRemap = remapAt(age, ratio);\n}\n`,
      Vs = "\nprecision highp float;\n\nuniform sampler2D gpuParticleTexture;\nuniform sampler2D gpuParticleRampTexture;\nuniform float gpuParticleRamp;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvoid main(void) {\n\tvec4 textureColour = texture2D(gpuParticleTexture, vUV);\n\tvec4 colour = textureColour * vColor;\n\tif (gpuParticleRamp != 0.0) {\n\t\tfloat alpha = colour.a;\n\t\tfloat index = clamp((alpha - vRemap.x) / vRemap.y, 0.0, 1.0);\n\t\tvec4 rampColour = texture2D(gpuParticleRampTexture, vec2(1.0 - index, 0.0));\n\t\tcolour = vec4(colour.rgb * rampColour.rgb, clamp((alpha * rampColour.a - vRemap.z) / vRemap.w, 0.0, 1.0));\n\t}\n#ifdef MULTIPLY_PASS\n\t// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\n\tfloat sourceAlpha = vColor.a * textureColour.a;\n\tcolour.rgb = colour.rgb * sourceAlpha + vec3(1.0 - sourceAlpha);\n#endif\n\tgl_FragColor = colour;\n}\n";
    fs.e.ShadersStore[`${Ts}VertexShader`] = ls(!1), fs.e.ShadersStore[`${Ts}PixelShader`] = Vs, fs.e.ShadersStore[`${Ms}VertexShader`] = ls(!0), fs.e.ShadersStore[`${Ms}PixelShader`] = Vs;
    const Gs = ["gpuParticleView", "gpuParticleProjection", "gpuParticleSystem", "gpuParticleFrame", "gpuParticleRange", "gpuParticleRamp"],
      as = ["gpuParticleTexture", "gpuParticleRampTexture", "gpuParticleRecords"];
    var Fs = ts(41890),
      Bs = ts(56502);
    class bs extends Fs.e {
      constructor(ss, Cs, ts, ks) {
        super(ss, Cs, ts), this.renderer = ts, this.fT = ks, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(Hs.q), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.rampTexels = (0, Bs.f)(), this.engine = void 0, this.animatedFrame = -1, this.uploadSlots = (ss, Cs) => {
          const {
            engine: ts
          } = this, ks = ts._gl;
          ts._bindTextureDirectly(ks.TEXTURE_2D, this.records, !0), ts._unpackFlipY(!1);
          const os = this.ring.recordBits;
          for (let Es = ss; Es < Cs;) {
            const ss = Math.floor(Es / Hs.o),
              ts = Math.min(Cs, (ss + 1) * Hs.o);
            ks.texSubImage2D(ks.TEXTURE_2D, 0, Es % Hs.o * 4, ss, 4 * (ts - Es), 1, ks.RGBA_INTEGER, ks.UNSIGNED_INT, os, Es * Hs.e), Es = ts
          }
          ts._bindTextureDirectly(ks.TEXTURE_2D, null)
        }, this.id = ss;
        const os = ks.zH();
        this.engine = os;
        const Es = Math.max(1, Cs),
          Ps = Math.min(Es, Hs.o);
        this.records = os.createRawTexture(null, 4 * Ps, Math.ceil(Es / Ps), ps.c.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, ps.c.TEXTURE_NEAREST_SAMPLINGMODE, null, ps.c.TEXTURETYPE_UNSIGNED_INTEGER)
      }
      animate() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.fT.getAnimationRatio() || 1;
        const Cs = this.fT.getFrameId();
        if (Cs === this.animatedFrame) return !1;
        const ts = super.animate(ss);
        return ts && (this.animatedFrame = Cs, this.ring.takeUploads(this.uploadSlots)), ts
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
        for (const ts of Hs.u) this.uniforms[ts] = this.uniformBits[ts];
        var Cs;
        (0, Bs.k)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (Cs = this.ramp) || void 0 === Cs || Cs.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = xs.d.CreateRGBATexture(this.rampTexels.texels, Hs.k, 1, this.fT, !1, !1, ps.c.TEXTURE_NEAREST_SAMPLINGMODE))
      }
      releaseGl() {
        var ss;
        this.records.dispose(), null === (ss = this.ramp) || void 0 === ss || ss.dispose(), this.ramp = null
      }
    }
    const cs = "the context was lost before the programs linked";
    class Ks {
      constructor(ss, Cs) {
        this.fT = ss, this.reportFailure = Cs, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = Ts, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32Array(4), this.warnOnce = (0, qs.e)(), this.engine = ss.zH(), this.whiteRamp = xs.d.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, ss, !1, !1, ps.c.TEXTURE_NEAREST_SAMPLINGMODE);
        const ts = this.linkPair(Ts),
          ks = null !== ts && ts !== cs ? this.linkPair(Ms) : ts;
        null === ks && null !== ts ? (console.warn(`GPU particles link their fallback here: ${ts}`), this.reportFailure(ts, !0)) : null !== ks && this.fail(ks === cs ? cs : null !== ts && void 0 !== ts ? ts : ks)
      }
      Qm(ss, Cs) {
        const ts = Hs.o * this.engine.getCaps().maxTextureSize;
        Cs > ts && this.warnOnce(`capacity:${ss}`, `particle system ${ss} holds ${ts} particles, not ${Cs}: its records texture's limit`);
        const ks = new bs(ss, Math.min(Cs, ts), this, this.fT);
        return this.fT.addParticleSystem(ks), ks
      }
      canDraw(ss) {
        var Cs, ts;
        if (this.failed || null === (Cs = ss.texture) || void 0 === Cs || null === (ts = Cs.mirror) || void 0 === ts || !ts.isReady()) return !1;
        for (const ks of (0, Ds.l)(ss.blendMode))
          if (!this.effectFor(ks).isReady()) return !1;
        return !0
      }
      disposeStopped(ss) {
        this.fT._toBeDisposed.push(ss)
      }
      remove(ss) {
        this.fT.removeParticleSystem(ss), ss.releaseGl()
      }
      render(ss) {
        var Cs;
        if (!ss.isReady() || !ss.hasLiveParticles()) return 0;
        const {
          engine: ts,
          fT: ks,
          frame: os
        } = this;
        ss.prepareDraw(this.warnOnce), ss.drawOffset(os, 0), os[3] = ss.drawTime();
        const Es = ss.ring.drawStart(),
          Ps = ss.ring.drawCount(),
          Os = null !== (Cs = ss.ramp) && void 0 !== Cs ? Cs : this.whiteRamp;
        ts.setState(!1);
        for (const zs of (0, Ds.l)(ss.blendMode)) {
          const Cs = this.effectFor(zs);
          ts.enableEffect(Cs), Cs.setTexture("gpuParticleTexture", ss.texture.mirror), Cs.setTexture("gpuParticleRampTexture", Os), Cs._bindTexture("gpuParticleRecords", ss.records), Cs.setMatrix("gpuParticleView", ks.getViewMatrix()), Cs.setMatrix("gpuParticleProjection", ks.getProjectionMatrix()), Cs.setFloatArray4("gpuParticleSystem", ss.uniforms), Cs.setFloat4("gpuParticleFrame", os[0], os[1], os[2], os[3]), Cs.setFloat2("gpuParticleRange", Es, Ps), Cs.setFloat("gpuParticleRamp", ss.uniforms[Hs.x.ramp]), ts.bindBuffers(this.vertexBuffers, null, Cs), ts.setAlphaMode((0, Ds.j)(zs)), ts.drawArraysType(ps.c.MATERIAL_TriangleStripDrawMode, 0, 4, Ps), Cs._bindTexture("gpuParticleRecords", null)
        }
        return ts.setAlphaMode(ps.c.ALPHA_DISABLE), Ps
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
        const Cs = ss.getPipelineContext(),
          ts = this.gl();
        ts && null === this.pairFailure && (!Cs || Cs.isParallelCompiled && !Cs.program ? this.warnOnce("asyncProgram", "GPU particles: Babylon made a particle program asynchronously, so a failed link shows only after the first systems are made") : Cs.isParallelCompiled && Cs.program && (ts.getProgramParameter(Cs.program, ts.LINK_STATUS) || this.programFailed(function(ss, Cs, ts) {
          if (ss.isContextLost()) return cs;
          for (const [ks, os] of [
              ["VERTEX SHADER", Cs.vertexShader],
              ["FRAGMENT SHADER", Cs.fragmentShader]
            ]) {
            const Cs = os && !ss.getShaderParameter(os, ss.COMPILE_STATUS) ? ss.getShaderInfoLog(os) : null;
            if (Cs) return `${ks} ${Cs}`
          }
          return ss.getProgramInfoLog(ts) || "a program did not link"
        }(ts, Cs, Cs.program))))
      }
      gl() {
        return this.engine._gl
      }
      effectFor(ss) {
        return ss === Ds.e ? this.multiplyEffect : this.effect
      }
      createEffect(ss, Cs) {
        return this.engine.createEffect(ss, [], Gs, as, Cs, void 0, void 0, ((Cs, ts) => {
          var ks;
          ss === this.shader && this.programFailed(null !== (ks = this.gl()) && void 0 !== ks && ks.isContextLost() ? cs : function(ss) {
            const Cs = ss.split("\n    at ")[0];
            return /^\S*@\S*:\d+:\d+/.test(Cs) ? "a program failed, its log not in this browser's stack" : Cs.replace(/^Error: /, "")
          }(ts))
        }))
      }
      programFailed(ss) {
        this.linkingPair ? this.pairFailure ??= ss : this.fail(ss)
      }
      fail(ss) {
        if (!this.failed) {
          this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${ss}`), this.reportFailure(ss, !1);
          for (const ss of this.fT.zK.slice()) ss instanceof bs && ss.disposeOnStop && ss.dispose()
        }
      }
    }
    var Rs = ts(43406);
    class Ls extends Rs.d {
      createEffect() {
        const ss = super.createEffect(...arguments);
        return Us(ss), gs.has(ss) || (gs.add(ss), ss.onCompileObservable.add((() => {
          Us(ss)
        }))), ss
      }
    }
    const gs = new WeakSet;

    function Us(ss) {
      ss._vertexSourceCodeBeforeMigration = "", ss._fragmentSourceCodeBeforeMigration = ""
    }
    var ys = ts(43773),
      Ws = ts(44637),
      is = ts(43538),
      rs = ts(43734),
      Zs = ts(43729),
      Qs = ts(43675),
      Is = ts(44699),
      Ys = ts(40574),
      ds = ts(56509),
      es = ts(56514),
      Ns = ts(56523),
      ms = ts(43692),
      sC = ts(4640),
      CC = ts(40460),
      tC = ts(43863),
      kC = ts(40531),
      oC = ts(40482);

    function EC(ss) {
      if (ss.visibility < 1 || !ss.isVisible || !ss.isEnabled() || ss.metadata[oC.g] || !ss.isReady()) return !0;
      const Cs = ss.sK;
      if (!Cs || 0 === Cs.length) return !0;
      for (let ts = 0; ts < Cs.length; ts++) {
        const ks = Cs[ts],
          os = ks.qH();
        if (!os || !os.isReadyForSubMesh(ss, ks, !1)) return !0
      }
      return !1
    }
    class PC {
      constructor(ss, Cs) {
        this.mD = ss, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, Cs.onBeforeActiveMeshesEvaluationObservable.add((() => {
          this.armed = !0
        }))
      }
      Jx(ss) {
        var Cs;
        const ts = this.armed;
        if (this.armed = !1, this.vis = null, !ts) return !1;
        this.culled = 0;
        const {
          mD: ks
        } = this, os = null === (Cs = ks.uB) || void 0 === Cs ? void 0 : Cs.visibility;
        if (!os || !ss || ks.CD.aH) return !1;
        if (!(ks.OD.zps[0] >= kC.h)) return !1;
        const Es = ss.getProjectionMatrix().m;
        if (0 !== Es[15]) return !1;
        const Ps = ks.Hq,
          Os = ss.globalPosition,
          zs = this.eye;
        return zs[0] = Os.x + Ps[0], zs[1] = Os.y + Ps[1], zs[2] = Os.z + Ps[2], !!os.eyeClear(zs[0], zs[1], zs[2], ss.minZ, Es, ks.OD) && (this.vis = os, this.passable.clear(), this.count = 0, !0)
      }
      see(ss, Cs) {
        const ts = this.count++;
        if (ts === this.cellSlots.length) {
          const ss = new Int32Array(2 * ts);
          ss.set(this.cellSlots), this.cellSlots = ss
        }
        this.cellSlots[ts] = Cs, this.meshes[ts] = ss
      }
      seeThrough(ss) {
        this.passable.add(ss)
      }
      finish(ss, Cs) {
        const {
          vis: ts,
          eye: ks,
          meshes: os,
          count: Es,
          cellSlots: Ps
        } = this, {
          OD: Os
        } = this.mD, [zs, hs] = Os.zps, ps = null !== ts && ts.update(ks[0], ks[1], ks[2], Os.Qx, zs, hs, this.passable);
        let xs = 0;
        for (let Ds = 0; Ds < Es; Ds++) {
          const ks = os[Ds];
          if (ps) {
            const ss = 3 * Ps[Ds];
            if (ss >= 0 && !ts.isDrawn(Cs[ss], Cs[ss + 1], Cs[ss + 2])) {
              xs++;
              continue
            }
          }
          ms.d.prototype.push.call(ss, ks)
        }
        os.fill(null, 0, Es), this.count = 0, this.vis = null, this.culled = xs
      }
    }
    var OC = ts(40514),
      zC = ts(40471),
      hC = ts(43845),
      pC = ts(56526),
      xC = ts(43852),
      DC = ts(43787);
    let qC = 1;
    const fC = new WeakSet;

    function HC() {
      return qC
    }

    function TC() {
      qC = qC >= 1073741823 ? 1 : qC + 1
    }

    function MC(ss) {
      const Cs = ss.metadata;
      if (!Cs || !0 !== Cs[CC.q]) return;
      const ts = Cs[CC.w],
        ks = null === ts || void 0 === ts ? void 0 : ts._noaStamps;
      if (!ts || !ks) return;
      const os = ts.entries.indexOf(ss);
      os >= 0 && (ks[os] = 0)
    }

    function wC(ss) {
      const Cs = ss.sK;
      for (let ts = 0; ts < Cs.length; ts++) {
        const ss = Cs[ts].qH();
        if (ss && !ss.isFrozen) return !1
      }
      for (let ts = 0; ts < Cs.length; ts++) {
        const ss = Cs[ts].qH();
        ss && fC.add(ss)
      }
      return !0
    }
    let XC = !1;
    const AC = new WeakSet;

    function SC(ss, Cs) {
      const ts = ss[Cs];
      if ("function" !== typeof ts) throw new Error(`terrainDrawState: Babylon has no ${Cs} to hook`);
      return ts
    }

    function uC(ss, Cs, ts, ks, os) {
      const Es = ts.OD.Qx,
        Ps = new Map;
      let Os = 0;
      const zs = new PC(ts, ss),
        hs = new OC.d(Es, ss.zH());
      ! function(ss) {
        if (AC.has(ss) || (AC.add(ss), ss.onContextLostObservable.add(TC), ss.OH.add(TC)), XC) return;
        XC = !0;
        const Cs = pC.e.prototype,
          ts = SC(Cs, "_markSubMeshesAsDirty");
        Object.assign(Cs, {
          _markSubMeshesAsDirty(ss) {
            ts.call(this, ss), MC(this)
          }
        });
        const ks = SC(DC.e.prototype, "_syncParentEnabledState");
        Object.assign(DC.e.prototype, {
          _syncParentEnabledState() {
            ks.call(this), MC(this)
          }
        });
        const os = SC(xC.d.prototype, "resetDrawCache");
        xC.d.prototype.resetDrawCache = function(ss, Cs) {
          os.call(this, ss, Cs), MC(this.getMesh())
        };
        const Es = hC.e.prototype,
          Ps = SC(Es, "markDirty");
        Es.markDirty = function(ss) {
          Ps.call(this, ss), fC.has(this) && TC()
        };
        const Os = SC(Es, "_markAllSubMeshesAsDirty");
        Object.assign(Es, {
          _markAllSubMeshesAsDirty(ss) {
            Os.call(this, ss), fC.has(this) && TC()
          }
        })
      }(ss.zH());
      let ps = new Float64Array(384),
        xs = new Int32Array(64),
        Ds = new Uint8Array(64),
        qs = new Float64Array(64),
        fs = new Int32Array(192),
        Hs = 0;
      const Ts = [],
        Ms = new Float64Array(24),
        ws = () => {
          const ss = Ts.pop();
          return void 0 !== ss ? (xs[ss] = 0, ss) : (Hs === xs.length && (ps = nC(ps, new Float64Array(2 * ps.length)), xs = nC(xs, new Int32Array(2 * xs.length)), Ds = nC(Ds, new Uint8Array(2 * Ds.length)), qs = nC(qs, new Float64Array(2 * qs.length)), fs = nC(fs, new Int32Array(2 * fs.length))), Hs++)
        },
        Xs = ss => {
          const Cs = 6 * ss._noaSlot,
            ts = ss.Mps[0],
            ks = ss.Mps[1];
          ps[Cs] = ts.x, ps[Cs + 1] = ts.y, ps[Cs + 2] = ts.z, ps[Cs + 3] = ks.x, ps[Cs + 4] = ks.y, ps[Cs + 5] = ks.z
        },
        As = (ss, Cs, ts) => {
          if (!ts) return zs.see(ss, -1), !1;
          const ks = EC(ss);
          return ks && zs.seeThrough(qs[Cs]), zs.see(ss, Cs), !ks
        };
      let Ss = -1;
      return ss.getActiveMeshCandidates = () => {
        const ts = ss.frustumPlanes,
          ks = Cs._selectionContent;
        ks.reset(), (ts => {
          const ks = ss.frustumPlanes;
          Os = Os + 1 | 0 || 1;
          const os = Cs.blocks,
            Es = zs.Jx(ss.activeCamera),
            Ps = Es && !0;
          if (Ps) {
            const Cs = ss.zH().currentRenderPassId;
            Cs !== Ss && (Ss = Cs, TC())
          }
          const hs = HC(),
            qs = Ps && !1;
          os.length > 0 && function(ss, Cs) {
            for (let ts = 0; ts < 6; ts++) {
              const ks = ss[ts],
                os = ks.normal;
              Cs[4 * ts] = os.x, Cs[4 * ts + 1] = os.y, Cs[4 * ts + 2] = os.z, Cs[4 * ts + 3] = ks.d
            }
          }(ks, Ms);
          const Hs = ps,
            Ts = xs,
            ws = Ds;
          for (let ss = 0; ss < os.length; ss++) {
            const Cs = os[ss];
            if (!tC.c.IsInFrustum(Cs.Mps, ks)) continue;
            const ps = Cs.entries;
            {
              const ss = Cs._noaSlots,
                ks = Cs._noaStamps,
                os = Cs._noaTerrain;
              for (let Cs = 0; Cs < ps.length; Cs++) {
                const xs = ss[Cs];
                if (Ts[xs] !== Os && (Ts[xs] = Os, ws[xs] = vC(Hs, 6 * xs, Ms) ? 1 : 0), 0 === ws[xs]) continue;
                const Ds = ps[Cs];
                if (Ps && ks[Cs] === hs) qs && 1 === os[Cs] && EC(Ds) && 0, zs.see(Ds, 1 === os[Cs] ? xs : -1);
                else if (Ps) {
                  ks[Cs] = hs;
                  const ss = !0 === Ds.metadata[zC.m];
                  os[Cs] = ss ? 1 : 0;
                  const ts = As(Ds, xs, ss);
                  !ss || ts && wC(Ds) || (ks[Cs] = 0)
                } else Es ? As(Ds, xs, !0 === Ds.metadata[zC.m]) : ms.d.prototype.push.call(ts, Ds)
              }
              continue
            }
          }
          Es && zs.finish(ts, fs)
        })(ks), hs.apply(ks, ss.activeCamera);
        const Es = Cs.Tps;
        for (let ss = 0; ss < Es.length; ss++) {
          const Cs = Es[ss];
          Cs.isEnabled() && ms.d.prototype.push.call(ks, Cs)
        }
        return os(ks, ts), ks
      }, {
        wps: () => zs.culled,
        zOs: (ss, Cs) => {
          const os = Math.floor(Cs[0] / Es),
            Os = Math.floor(Cs[1] / Es),
            zs = Math.floor(Cs[2] / Es),
            hs = `${os}|${Os}|${zs}`;
          let ps = Ps.get(hs);
          if (!ps) {
            const ss = [0, 0, 0];
            ts.EEs([os * Es - 1, Os * Es - 1, zs * Es - 1], null, ss), ps = Object.assign(ks(ss, Es + 2), {
              Xps: hs,
              Aps: 0,
              _selectionId: 0,
              _inFrustum: !1,
              _noaSlot: ws()
            }), Xs(ps), qs[ps._noaSlot] = (0, sC.j)(os, Os, zs), fs[3 * ps._noaSlot] = os, fs[3 * ps._noaSlot + 1] = Os, fs[3 * ps._noaSlot + 2] = zs, Ps.set(hs, ps)
          }
          ps.Aps++, ss.metadata[CC.y] = ps
        },
        lN: ss => {
          const Cs = ss.metadata[CC.y];
          Cs && (Cs.Aps--, Cs.Aps <= 0 && (Ps.delete(Cs.Xps), Ts.push(Cs._noaSlot)), ss.metadata[CC.y] = null)
        },
        Hps: (ss, Cs) => {
          const ts = ss,
            ks = Cs.metadata[CC.y];
          (ts._noaSlots ??= []).push(ks._noaSlot), (ts._noaStamps ??= []).push(0), (ts._noaTerrain ??= []).push(0), ts.entries.push(Cs)
        },
        removeEntry: (ss, Cs) => {
          const ts = ss,
            ks = ts.entries,
            os = ks.indexOf(Cs);
          if (os < 0) return;
          const Es = ts._noaSlots,
            Ps = ts._noaStamps,
            Os = ts._noaTerrain,
            zs = ks.length - 1;
          ks[os] = ks[zs], Es[os] = Es[zs], Ps[os] = Ps[zs], Os[os] = Os[zs], ks.pop(), Es.pop(), Ps.pop(), Os.pop()
        },
        Fks: ss => {
          for (const Cs of Ps.values()) {
            Cs.Pps.Sps(ss), Cs.Eps.Sps(ss);
            for (const ts of Cs.Mps) ts.Sps(ss);
            Xs(Cs)
          }
        }
      }
    }

    function nC(ss, Cs) {
      return Cs.set(ss), Cs
    }

    function vC(ss, Cs, ts) {
      const ks = ss[Cs],
        os = ss[Cs + 1],
        Es = ss[Cs + 2],
        Ps = ss[Cs + 3],
        Os = ss[Cs + 4],
        zs = ss[Cs + 5];
      for (let hs = 0; hs < 24; hs += 4) {
        const ss = ts[hs],
          Cs = ts[hs + 1],
          ps = ts[hs + 2];
        if (!(ss * (ss >= 0 ? Ps : ks) + Cs * (Cs >= 0 ? Os : os) + ps * (ps >= 0 ? zs : Es) + ts[hs + 3] >= 0)) return !1
      }
      return !0
    }
    var lC = ts(40847);
    class VC {
      constructor(ss, Cs) {
        var ts = ss.fT;
        ts.WPs(new Ns.d(ts));
        var ks = new ds.c(zs);
        ts.vps = ks, ks.blocks = [];
        var os, Es = {},
          Os = [];
        this.textPlanes = Os, this.wps = () => os.wps(), this.Fks = ss => {
          ps(ks, ss), os.Fks(ss)
        }, this.zOs = (Cs, ts, Ps) => {
          if (!Cs.metadata) throw new Error("Mesh should have mesh.metadata property");
          if (!Cs.metadata[CC.w] && !Cs.metadata[CC.n]) {
            if (!ts) {
              var zs = ks.Tps;
              if (Cs.metadata[CC.F] && !Cs.parent) {
                zs = Os;
                var ps = Cs.P_().Vps;
                Cs.metadata[CC.G] = ps.center.length() + ps.radius, Cs.hH = !0
              }
              return zs.push(Cs), Cs.metadata[CC.h] = zs, void(Cs.metadata[CC.n] = !0)
            }
            var Ds = Math.floor(Ps[0] / hs),
              qs = Math.floor(Ps[1] / hs),
              fs = Math.floor(Ps[2] / hs),
              Hs = Ds + "|" + qs + "|" + fs,
              Ts = Es[Hs];
            if (!Ts) {
              var Ms = [Ds * hs, qs * hs, fs * hs],
                ws = [0, 0, 0];
              ss.mD.EEs(Ms, null, ws), Ts = xs(ws, hs), ks.blocks.push(Ts), Es[Hs] = Ts, Ts.Xps = Hs
            }
            os.zOs(Cs, Ps), os.Hps(Ts, Cs), Ts.Aps = (Ts.Aps || 0) + 1, Cs.metadata[CC.w] = Ts, Cs.metadata[CC.q] = !0, Cs.hH = !0
          }
        }, this.lN = ss => {
          if (ss.metadata) {
            ss.metadata[CC.n] && ((0, sC.p)(ss.metadata[CC.h], ss), ss.metadata[CC.n] = !1), ss.metadata[CC.h] === Os && (ss.hH = !1), ss.metadata[CC.h] = void 0, ss.metadata[CC.G] = void 0;
            var Cs = ss.metadata[CC.w];
            Cs && Cs.entries && (ss.metadata[CC.q] && os.removeEntry(Cs, ss), Cs.Aps--, Cs.Aps <= 0 && (delete Es[Cs.Xps], (0, sC.p)(ks.blocks, Cs))), os.lN(ss), ss.metadata[CC.w] = null, ss.metadata[CC.q] = !1
          }
        }, this.pks = function(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (ss.metadata[CC.w]) {
            if (ss.metadata[CC.q] === Cs) return;
            var ts = ss.metadata[CC.w];
            ts && ts.entries && (Cs ? os.Hps(ts, ss) : os.removeEntry(ts, ss)), ss.metadata[CC.q] = Cs
          } else {
            if (ss.metadata[CC.n] === Cs) return;
            var Es = ss.metadata[CC.h] || ks.Tps;
            Cs ? Es.push(ss) : (0, sC.p)(Es, ss), ss.metadata[CC.n] = Cs
          }
        };
        var zs = () => {},
          hs = Cs * ss.mD.OD.Qx,
          ps = (ss, Cs) => {
            ss.blocks.forEach((ss => {
              ss.Pps.Sps(Cs), ss.Eps.Sps(Cs), ss.Mps.forEach((ss => ss.Sps(Cs))), ss.blocks && ps(ss, Cs)
            }))
          },
          xs = (ss, Cs) => {
            var ts = new Ps.pH(ss[0], ss[1], ss[2]),
              ks = new Ps.pH(ss[0] + Cs, ss[1] + Cs, ss[2] + Cs);
            return new es.e(ts, ks, void 0, void 0, void 0, zs)
          };
        os = uC(ts, ks, ss.mD, xs, ((ss, Cs) => {
          for (var ts = 0; ts < Os.length; ts++) {
            var ks = Os[ts];
            ks.isEnabled(!1) && ((0, lC.e)(ks, Cs) && ms.d.prototype.push.call(ss, ks))
          }
        }))
      }
    }

    function GC(ss) {
      const {
        holderPosition: Cs,
        holderRotation: ts,
        bCs: ks,
        fov: os,
        near: Es,
        far: Ps
      } = ss.model.BCs, Os = ss.gps;
      Os.position.Bks(Cs[0], Cs[1], Cs[2]), Os.rotation.Bks(ts[0], ts[1], ts[2]);
      const zs = ss.camera;
      zs.position.Bks(ks[0], ks[1], ks[2]), zs.fov = os, zs.minZ = Es, zs.maxZ = Ps
    }

    function aC(ss) {
      const Cs = ss.zH(),
        ts = Cs,
        ks = ts._gl;
      if (!ks || ts.LH < 2 || Cs.hOs || ks.getParameter(ks.DEPTH_BITS) < 24) return !1;
      const os = ss._renderingManager,
        Es = os.getRenderingGroup(-1),
        Ps = os.getRenderingGroup(0),
        Os = rs.d.prototype.render;
      return Es.render = function(ss, Cs, ts, ks, os, Es, zs, hs, ps) {
        (ss || Ps._empty) && Os.call(this, ss, Cs, ts, ks, os, Es, zs, hs, ps)
      }, Ps.render = function(ss, ts, os, Ps) {
        let zs = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          hs = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          xs = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          Ds = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          qs = arguments.length > 8 ? arguments[8] : void 0;
        ss ? Os.call(this, ss, ts, os, Ps, zs, hs, xs, Ds, qs) : (Cs.setAlphaMode(ps.c.ALPHA_DISABLE), Os.call(this, null, !1, !1, Ps, zs, hs, xs, !1), Es._empty || (ks.depthRange(1, 1), Os.call(Es, null, ts, os, Ps, zs, hs, xs, Ds, qs), ks.depthRange(0, 1)), Os.call(this, null, ts, os, Ps, !1, !1, !1, Ds, qs))
      }, !0
    }

    function FC(ss, Cs) {
      return [Cs, Ys.h].map(((Cs, ts) => {
        const ks = new os.d("light", Ps.pH.FromArray(Cs), ss);
        return ks.diffuse = Es.Color3.FromArray([1, 1, 1]), ks.specular = Es.Color3.FromArray([1, 1, 1]), ks.intensity = Ys.e[ts], ks
      }))
    }
    class BC extends zs.e {
      constructor() {
        super(...arguments), this.heldTexture = null
      }
      get texture() {
        return this.heldTexture
      }
      set texture(ss) {
        var Cs;
        this.heldTexture = ss, this.particleTexture = null !== (Cs = null === ss || void 0 === ss ? void 0 : ss.mirror) && void 0 !== Cs ? Cs : null
      }
      isEmitting() {
        return this.isStarted() && !this._stopped
      }
      dispose() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        ss && (this.particleTexture = null, (0, hs.C)(this.heldTexture), this.heldTexture = null), super.dispose(ss, Cs, ts)
      }
    }

    function bC(ss, Cs, ts, ks) {
      return Cs && !Cs.failed ? Cs.Qm(ts, ks) : new BC(ts, ks, ss)
    }
    const cC = new WeakMap;

    function KC(ss, Cs, ts) {
      var ks;
      let os = null !== (ks = cC.get(ss)) && void 0 !== ks ? ks : null;
      return !os && ss.zH().LH >= 2 && (os = new Ks(ss, (Cs => {
        console.error(`Particle programs failed in scene ${ss.uid}: ${Cs}`)
      })), cC.set(ss, os)), bC(ss, os, Cs, ts)
    }
    const RC = ks.e.Zero();
    const LC = {
      qPs: function(ss, Cs) {
        return new Ls(ss, Cs.mI, {
          preserveDrawingBuffer: Cs.preserveDrawingBuffer,
          powerPreference: "high-performance",
          alpha: !1,
          stencil: !1
        })
      },
      Wps: function(ss, Cs) {
        ! function(ss, Cs, ts) {
          const ks = new Qs.e(ss.engine);
          ss.fT = ks, ks.detachControl(), ks.autoClear = !1, Zs.e.MIN_RENDERINGGROUPS = -1;
          for (let Es = Zs.e.MIN_RENDERINGGROUPS; Es <= 1; Es++) ks.setRenderingOrder(Es, rs.d.PainterSortCompare, rs.d.PainterSortCompare, rs.d.PainterSortCompare);
          ks.setRenderingAutoClearDepthStencil(0, !1), is.b.Enabled = !1, ss.Kps = new VC(ss, Math.round(Cs.Rps)), ss.gps = new Ws.c("camHolder", ks), ss.camera = new ys.b("camera", new Ps.pH(0, 0, 0), ks), ss.camera.parent = ss.gps, GC(ss), (0, Ys.l)(ss, ((ss, Cs, ts) => (0, Is.j)(Cs, ts, ss.fT))), ks.clearColor = Es.d.FromArray(Cs.clearColor), ks.ambientColor = Es.Color3.FromArray(Cs.ambientColor);
          const os = ts(ks, Cs.yps);
          ks.onNewLightAddedObservable.add((ss => {
            os.some((Cs => Cs === ss)) || console.error(`Light "${ss.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
          })), ks.skipPointerMovePicking = !0
        }(ss, Cs, FC), aC(ss.fT)
      },
      Lps: GC,
      setBabylonFog: function(ss, Cs, ts, ks) {
        const os = ss.fT;
        os.fogMode = 3, os.fogStart = Cs, os.fogEnd = ts, os.fogColor.set(ks[0], ks[1], ks[2])
      },
      rps: function(ss, Cs, ts) {
        return ss.engine.LH >= 2 && !ss.Zps && (ss.Zps = new Ks(ss.fT, ss.Qps)), bC(ss.fT, ss.Zps, Cs, ts)
      },
      Ips: function(ss, Cs) {
        ss.fT.zK.forEach((ts => {
          if (ts instanceof bs) return void ts.Fks(Cs, ss.mD.Hq);
          const ks = ts;
          if (ks.emitter.getConnectedParticleSystems)
            for (const ss of ks._particles) ss.position.set(ss.position.x - Cs[0], ss.position.y - Cs[1], ss.position.z - Cs[2]);
          else {
            if (!ks.worldOffset) throw new Error("Particle system has no world offset");
            ks.worldOffset.x = -ss.mD.Hq[0], ks.worldOffset.y = -ss.mD.Hq[1], ks.worldOffset.z = -ss.mD.Hq[2]
          }
        }))
      },
      linesFromArrays: function(ss, Cs, ts) {
        const ks = new Os.d(Cs, ss.fT, null, void 0, void 0, !1);
        return (0, Is.i)(Cs, ts, ss.fT, ks), ks
      },
      HT: MC,
      Jps: function(ss, Cs) {
        return RC.origin.UW(Cs.origin), RC.direction.UW(Cs.direction), RC.length = Cs.length, RC.epsilon = Cs.epsilon, RC.Jps(ss, !1, void 0, !1, void 0, !0).pickedPoint
      }
    }
  },
  44663: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => rs,
      e: () => Xs,
      h: () => Ns
    });
    var ks = ts(43819),
      os = ts(44666),
      Es = ts(44707),
      Ps = ts(44674),
      Os = ts(40893),
      zs = ts(40896),
      hs = ts(40899),
      ps = ts(40902),
      xs = ts(40360),
      Ds = ts(40323),
      qs = ts(40328),
      fs = ts(44678),
      Hs = ts(40304),
      Ts = ts(40317),
      Ms = ts(40294);

    function ws(ss, Cs) {
      return Object.assign((function(ss, ts, ks, os) {
        return Cs(this.featureState, ss, ts, ks, os)
      }), {
        Kx: ss
      })
    }

    function Xs(ss) {
      const Cs = class extends fs.b {
          constructor(Cs, ts) {
            const ks = (0, Ts.kb)(Cs),
              os = ks && (0, Ts.z)(ks, ss.name);
            for (var Es = arguments.length, Ps = new Array(Es > 2 ? Es - 2 : 0), Os = 2; Os < Es; Os++) Ps[Os - 2] = arguments[Os];
            super(Cs, ss.name, ss.priority, os ? os.defines : ss.defines(...Ps), !1), this.featureState = void 0, this.featureState = ts, this._pluginManager._addPlugin(this), this._enable(!0), (0, Ts.D)(this._material, ss, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return ss.className
          }
          isCompatible(ss) {
            return ss === Ms.d.GLSL || ss === Ms.d.WGSL
          }
        },
        ts = (0, Hs.i)(ss);
      for (const [ks, os] of Object.entries(Hs.b)) {
        const Es = ss[ks];
        if (Es) {
          const ss = ts[ks];
          Object.defineProperty(Cs.prototype, os, {
            value: ws(Es, ss),
            writable: !0,
            configurable: !0
          })
        }
      }
      return Cs
    }
    class As extends(Xs(Os.d)) {}
    var Ss = ts(43406),
      us = ts(44681),
      ns = ts(44683);

    function vs(ss, Cs, ts) {
      return (0, ns.h)(ts, Cs.urls, (() => async function(ss, Cs, ts) {
        const {
          width: ks
        } = ss[0].getSize(), os = ss.map(((ss, ts) => {
          var os;
          const Es = Math.round(ss.getSize().height / ks),
            Ps = null === Cs || void 0 === Cs ? void 0 : Cs[ts];
          return {
            pixels: Ps && Ps.byteLength === ks * ks * Es * 4 ? Ps : null !== (os = ls.get(ss.getInternalTexture())) && void 0 !== os ? os : ss._readPixelsSync(),
            layers: Es
          }
        })), Es = Math.min(ts.zH().getCaps().texture2DArrayMaxLayerCount, 256), Os = (0, ns.e)(os, ks, Es).map((ss => {
          let {
            pixels: Cs,
            layers: os
          } = ss;
          return {
            atlas: new us.c(Cs, ks, ks, os, Ss.d.TEXTUREFORMAT_RGBA, ts, !0, !1, Ps.e.NEAREST_NEAREST_MIPLINEAR),
            layers: os
          }
        }));
        return ss.forEach(((ss, Cs) => {
          const ks = ss.getInternalTexture();
          ls.has(ks) || (! function(ss, Cs) {
            const ts = Cs.createRawTexture(new Uint8Array(4), 1, 1, Ss.d.TEXTUREFORMAT_RGBA, !1, !1, Ps.e.NEAREST_SAMPLINGMODE);
            ss._hardwareTexture.release(), Cs.unbindAllTextures(), ts._swapAndDie(ss, !1)
          }(ks, ts.zH()), ls.set(ks, os[Cs].pixels))
        })), Os
      }(ss, Cs.pixels, ts)))
    }
    const ls = new WeakMap;
    var Vs = ts(40909);
    class Gs extends(Xs(zs.g)) {
      constructor(ss, Cs) {
        super(ss, Cs), this.loaded = new Set, this.mirrors = void 0, this.mirrors = Cs.textures.map((ss => ss.mirror)), Cs.useWebGL2 && !Cs.imagesPerAtlas.length && Cs.textureAtlases.splice(0, Cs.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((ss, Cs) => {
          ss.onLoadObservable.add((ss => {
            this.setTextureArrayData(ss, Cs).catch((ss => {
              console.error(`Failed to build the texture arrays, at atlas ${Cs}`, ss)
            }))
          }))
        })), (0, Vs.n)(Cs, ss.shaderLanguage)
      }
      async setTextureArrayData(ss, Cs) {
        const ts = this.featureState,
          {
            width: ks,
            height: os
          } = ss.getSize(),
          Es = this._material.shaderLanguage;
        if (!ts.useWebGL2) return void(0, Vs.i)(this._material, ts, Cs, ks, Math.round(os / ks), Es);
        if (this.loaded.add(Cs), this.loaded.size < this.mirrors.length) return;
        const Ps = await vs(this.mirrors, ts.sources, this._material.JY());
        (0, Vs.e)(this._material, ts, Ps, ks, Es)
      }
    }
    var as = ts(44690),
      Fs = ts(43860),
      Bs = ts(40163),
      bs = ts(44692),
      cs = ts(43967),
      Ks = ts(43852),
      Rs = ts(44637),
      Ls = ts(40556),
      gs = ts(44699);
    class Us extends as.e {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const ys = {
      Mesh: bs.b,
      TransformNode: Rs.c,
      lx: as.e,
      VertexBuffer: as.h,
      BoundingInfo: Fs.b,
      pH: Bs.pH,
      ArenaBuffer: Us,
      SubMesh: Ks.d,
      VertexData: cs.e,
      MirroredGeometry: gs.e,
      meshFromArrays: gs.i,
      plainMeshFromArrays: gs.j
    };
    (0, Ls.f)(ys);
    var Ws = ts(40400);
    class is extends(Xs(ps.g)) {
      constructor(ss, Cs) {
        if (super(ss, Cs), ss instanceof ks.StandardMaterial && Cs.dirLightCount > 0) {
          const Cs = ss,
            ts = Cs._blockDirtyMechanism;
          Cs._blockDirtyMechanism = !0, ss.disableLighting = !0, Cs._blockDirtyMechanism = ts;
          const ks = (0, Ts.kb)(ss);
          ks && (ks.disableLighting = !0, (0, Ts.ib)(ks))
        }(0, Ws.g)(ss)
      }
      dispose(ss) {
        (0, Ws.k)(this._material), super.dispose(ss)
      }
    }

    function rs(ss, Cs) {
      if (!(Cs instanceof ks.StandardMaterial) || Cs.specularTexture) return;
      const {
        r: ts,
        g: os,
        b: Es
      } = Cs.specularColor;
      0 === ts && 0 === os && 0 === Es && (ss.SPECULARTERM = !1)
    }(0, ps.e)({
      disableUnusedSpecularTerm: rs
    });
    var Zs = ts(40335),
      Qs = ts(40562);
    const Is = new RegExp(`^#define ${hs.b}\\s*$`, "m");
    class Ys extends(Xs(hs.h)) {
      constructor(ss, Cs) {
        super(ss, Cs), this.Nf = !1, Cs.ditherOnlyWhileFading && (Qs.f.add(ss), this.prewarmDitherTwins(ss))
      }
      prewarmDitherTwins(ss) {
        const Cs = new WeakSet;
        ss.onEffectCreatedObservable.add((ts => {
          let {
            effect: ks,
            subMesh: os
          } = ts;
          if (this.featureState.prewarmingDither || Cs.has(ks)) return;
          Cs.add(ks);
          const Es = null === os || void 0 === os ? void 0 : os.getMesh();
          Es && !Is.test(ks.defines) && ss.JY().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(Es) || Cs.delete(ks)
          }))
        }))
      }
      prewarmDither(ss) {
        if (this.Nf || ss.gR()) return !1;
        const Cs = new Ks.d(0, 0, 0, 0, 0, ss, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(ss, Cs)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== Cs.effect
      }
      dispose(ss) {
        this.Nf = !0, super.dispose(ss)
      }
    }
    class ds extends(Xs(xs.b)) {}
    const es = new Map;

    function Ns(ss, Cs) {
      es.set(ss, Cs)
    }
    Ns(Os.d, As), Ns(zs.g, Gs), Ns(hs.h, Ys), Ns(ps.g, is), Ns(xs.b, ds), (0, Ds.c)({
      create: (ss, Cs) => {
        const ts = new ks.StandardMaterial(ss.name, Cs);
        return (0, Zs.o)(ss, ts), ts.detailMap._pluginDefineNames
      },
      write: (ss, Cs, ts) => {
        (0, Zs.W)(ss.mirror, Cs, ts)
      },
      addFeature: (ss, Cs, ts) => {
        const ks = es.get(Cs.feature);
        if (!ks) throw new Error(`${Cs.feature.name} has no plugin class (registerPluginClass)`);
        new ks(ss.mirror, Cs.state, ...ts)
      },
      texture: (ss, Cs, ts) => {
        let {
          url: ks,
          noMipmap: os,
          invertY: Es,
          samplingMode: Os,
          data: zs,
          sets: hs
        } = ts;
        if (!zs) {
          const ts = new Ps.e(ks, Cs, os, Es, Os);
          return Object.assign(ts, hs), void(0, qs.L)(ss, ts)
        }
        const ps = {},
          xs = new Promise(((ss, Cs) => {
            ps.onLoad = ss, ps.onError = (ss, ts) => {
              Cs(new Error(`${zs.context}: ${(null===ts||void 0===ts?void 0:ts.message)||ss||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: Ds,
            bytes: fs,
            label: Hs
          } = zs,
          Ts = {
            noMipmap: os,
            invertY: !1,
            samplingMode: Os,
            ...ps,
            mimeType: Ds,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          Ms = new Ps.e(null, Cs, Ts);
        Zs.p.set(Ms, xs), Object.assign(Ms, hs), Ms.updateURL(ks, fs);
        const ws = Ms.getInternalTexture();
        ws && (ws.label = Hs), ss.uvSet = Ms.coordinatesIndex, ss.matrix.set((0, Zs.M)(Ms)), (0, qs.L)(ss, Ms)
      },
      cube: (ss, Cs, ts) => {
        let {
          rootUrl: ks,
          files: Es,
          noMipmap: Os,
          luminance: zs
        } = ts;
        const {
          samplingMode: hs
        } = ss.sampler, ps = hs === (0, qs.z)(Os) ? null : () => {
          (0, Zs.I)(xs, hs)
        }, xs = new os.d(ks, Cs, null, Os, Es, ps, null, (0, qs.y)(zs));
        xs.coordinatesMode = Ps.e.SKYBOX_MODE, (0, qs.L)(ss, xs)
      },
      canvas: (ss, Cs, ts) => {
        let {
          width: ks,
          height: os,
          mipmaps: Os,
          samplingMode: zs,
          hasAlpha: hs = !1,
          wrap: ps = Ps.e.CLAMP_ADDRESSMODE
        } = ts;
        const xs = new Es.b(Cs, {
          width: ks,
          height: os
        }, ss, Os, zs);
        xs.hasAlpha = hs, xs.wrapU = ps, xs.wrapV = ps;
        const Ds = (0, Zs.w)(xs);
        return (0, Zs.A)(Ds, xs), Ds
      }
    })
  },
  44699: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ps,
      i: () => xs,
      j: () => Ds
    });
    var ks = ts(44690),
      os = ts(43659),
      Es = ts(43860),
      Ps = ts(43975),
      Os = ts(44692),
      zs = ts(43967),
      hs = ts(40451);
    class ps extends Ps.b {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (ss, Cs) => {
          this.releaseUnlessInstanced(Cs)
        }, this.onLinked = null
      }
      link(ss) {
        var Cs;
        (0, hs.n)(ss), this.model = ss, null === (Cs = this.onLinked) || void 0 === Cs || Cs.call(this, ss)
      }
      relink() {
        this.release();
        const ss = [];
        for (const os of Object.values(this._vertexBuffers))
          if (!os.getIsInstanced()) {
            const {
              byteOffset: Cs,
              byteStride: ts,
              type: ks,
              normalized: Es
            } = os;
            ss.push({
              kind: os.getKind(),
              data: os.getData(),
              offset: Cs,
              stride: ts,
              components: os.getSize(),
              glType: ks,
              isNormalized: Es
            })
          } const Cs = this._indices.length ? this._indices : null,
          {
            minimum: ts,
            maximum: ks
          } = this.extend;
        this.link(new hs.e(ss, Cs, this.getTotalVertices(), new Float64Array(ts.xOs()), new Float64Array(ks.xOs())))
      }
      copy(ss) {
        if (!this.model) return super.copy(ss);
        const Cs = new ps(ss, this.JY()),
          ts = this.DOs(void 0, !0);
        ts && Cs.setIndices(ts);
        let Ps = !1;
        for (const Es in this._vertexBuffers) {
          const ss = this._vertexBuffers[Es],
            ts = ss.getData();
          if (!ts) continue;
          const Os = ss.getSize(),
            {
              type: zs,
              byteOffset: hs,
              byteStride: ps,
              normalized: xs
            } = ss;
          Ps ||= ss.isUpdatable();
          const Ds = ss.getIsInstanced() ? (ts instanceof Array ? 4 * ts.length : ts.byteLength) / ps : this.getTotalVertices(),
            qs = (0, os.r)(ts, Os, zs, hs, ps, Ds, !0),
            fs = {
              updatable: ss.isUpdatable(),
              stride: Os,
              type: zs,
              normalized: xs,
              takeBufferOwnership: !0,
              instanced: ss.getIsInstanced()
            };
          Cs.setVerticesBuffer(new ks.h(this.zH(), qs, Es, fs), Ds)
        }
        return Cs._updatable = Ps, Cs._boundingInfo = new Es.b(this.extend.minimum, this.extend.maximum), Cs.relink(), Cs
      }
      static mergeMeshes(ss, Cs, ts, ks, os, Es) {
        const zs = ss[0].JY(),
          hs = new Os.b(ss[0].name + "_merged", zs),
          xs = new ps(Ps.b.RandomId(), zs, void 0, !1, hs);
        try {
          if (!Os.b.MergeMeshes(ss, Cs, ts, hs, os, Es)) return hs.dispose(), null
        } catch (Ds) {
          throw hs.dispose(), Ds
        }
        return xs.relink(), hs
      }
      removeVerticesData(ss) {
        this.releaseUnlessInstanced(ss), super.removeVerticesData(ss)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(ss) {
        var Cs;
        ss && null !== (Cs = this.getVertexBuffer(ss)) && void 0 !== Cs && Cs.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, hs.v)(this.model), this.model = null)
      }
    }

    function xs(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Os.b(ss, ts);
      const os = (0, hs.j)(Cs),
        {
          positions: Es,
          normals: xs,
          uvs: Ds,
          indices: qs,
          named: fs = {}
        } = Cs,
        Hs = new zs.e;
      Hs.positions = Es, Hs.normals = null !== xs && void 0 !== xs ? xs : null, Hs.uvs = null !== Ds && void 0 !== Ds ? Ds : null, Hs.indices = qs;
      const Ts = new ps(Ps.b.RandomId(), ts, Hs, !1, ks);
      for (const {
          kind: Ps,
          components: Os
        }
        of os.vertexAttributes) Ps in fs && ks.setVerticesData(Ps, fs[Ps], !1, Os);
      return Ts.link(os), ks
    }

    function Ds(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const os = new Os.b(ss, ts),
        {
          positions: Es,
          normals: Ps,
          uvs: hs,
          indices: ps
        } = Cs;
      return Object.assign(new zs.e, {
        positions: Es,
        normals: Ps,
        uvs: hs,
        indices: ps
      }).applyToMesh(os, ks), os
    }
  },
  41899: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ks,
      e: () => Ps,
      h: () => Es,
      k: () => os,
      o: () => Os,
      q: () => hs,
      u: () => ps,
      x: () => zs
    });
    const ks = 16,
      os = 256,
      Es = {
        position: 0,
        time: 3,
        direction: 4,
        lifeTime: 7,
        size: 8,
        seed: 9,
        colour: 12
      },
      Ps = 16,
      Os = 256,
      zs = {
        gravity: 0,
        colorCount: 3,
        colorDead: 4,
        velocityCount: 8,
        remapCount: 9,
        ramp: 10,
        colorPositions: 12,
        color1: 12 + ks,
        color2: 12 + 5 * ks,
        WT: 12 + 9 * ks,
        remap: 12 + 13 * ks
      },
      hs = 12 + 17 * ks,
      ps = [zs.colorCount, zs.velocityCount, zs.remapCount, zs.ramp]
  },
  41890: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ts,
      g: () => Xs
    });
    var ks = ts(40206),
      os = ts(40163),
      Es = ts(40328),
      Ps = ts(41899);
    class Os {
      constructor(ss) {
        this.capacity = ss, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
        const Cs = Math.max(1, ss);
        this.records = new Float32Array(Cs * Ps.e), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(Cs).fill(-1 / 0)
      }
      restart() {
        this.cursor = 0, this.highWater = 0
      }
      clear() {
        this.deaths.fill(-1 / 0), this.restart(), this.uploadFrom = -1, this.wrapTo = 0
      }
      freeSlot(ss) {
        const Cs = this.capacity;
        for (let ts = 0; ts < Cs; ts++) {
          const ts = this.cursor;
          if (this.cursor = ts + 1 === Cs ? 0 : ts + 1, this.deaths[ts] <= ss) return ts
        }
        return -1
      }
      written(ss, Cs) {
        this.deaths[ss] = Cs, ss >= this.highWater && (this.highWater = ss + 1), this.uploadFrom < 0 ? (this.uploadFrom = ss, this.uploadTo = ss + 1) : ss >= this.uploadFrom && 0 === this.wrapTo ? this.uploadTo = Math.max(this.uploadTo, ss + 1) : this.wrapTo = Math.max(this.wrapTo, ss + 1)
      }
      shiftTimes(ss) {
        const Cs = this.records,
          ts = this.highWater * Ps.e;
        for (let ks = Ps.h.time; ks < ts; ks += Ps.e) Cs[ks] -= ss;
        this.highWater > 0 && (this.uploadFrom = 0, this.uploadTo = this.highWater, this.wrapTo = 0)
      }
      takeUploads(ss) {
        this.uploadFrom >= 0 && (ss(this.uploadFrom, this.uploadTo), this.wrapTo > 0 && ss(0, this.wrapTo)), this.uploadFrom = -1, this.wrapTo = 0
      }
      liveCount(ss) {
        let Cs = 0;
        for (let ts = 0; ts < this.highWater; ts++) this.deaths[ts] > ss && Cs++;
        return Cs
      }
      drawCount() {
        return this.highWater
      }
      drawStart() {
        return this.cursor < this.highWater ? this.cursor : 0
      }
    }
    var zs = ts(40275),
      hs = ts(41907),
      ps = ts(41910),
      xs = ts(41915);
    class Ds {
      constructor() {
        this.particleEmitterType = new ps.d, this.texture = null, this.blendMode = xs.i, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = .01, this.gravity = os.pH.Zero(), this.worldOffset = new os.pH(0, 0, 0), this.color1 = new zs.d(1, 1, 1, 1), this.color2 = new zs.d(1, 1, 1, 1), this.colorDead = new zs.d(0, 0, 0, 1), this.useRampGradients = !1, this.disposeOnStop = !1, this.colorGradients = null, this.velocityGradients = null, this.colorRemapGradients = null, this.rampGradients = null
      }
      get direction1() {
        var ss;
        return null !== (ss = qs(this).direction1) && void 0 !== ss ? ss : os.pH.Zero()
      }
      set direction1(ss) {
        const Cs = qs(this);
        Cs.direction1 && (Cs.direction1 = ss)
      }
      get direction2() {
        var ss;
        return null !== (ss = qs(this).direction2) && void 0 !== ss ? ss : os.pH.Zero()
      }
      set direction2(ss) {
        const Cs = qs(this);
        Cs.direction2 && (Cs.direction2 = ss)
      }
      get minEmitBox() {
        var ss;
        return null !== (ss = qs(this).minEmitBox) && void 0 !== ss ? ss : os.pH.Zero()
      }
      set minEmitBox(ss) {
        const Cs = qs(this);
        Cs.minEmitBox && (Cs.minEmitBox = ss)
      }
      get maxEmitBox() {
        var ss;
        return null !== (ss = qs(this).maxEmitBox) && void 0 !== ss ? ss : os.pH.Zero()
      }
      set maxEmitBox(ss) {
        const Cs = qs(this);
        Cs.maxEmitBox && (Cs.maxEmitBox = ss)
      }
      createBoxEmitter(ss, Cs, ts, ks) {
        const os = new ps.d;
        return this.particleEmitterType = os, os.direction1 = ss, os.direction2 = Cs, os.minEmitBox = ts, os.maxEmitBox = ks, os
      }
      addColorGradient(ss, Cs, ts) {
        return this.colorGradients ??= [], this.colorGradients.push(new hs.d(ss, Cs, ts)), this.colorGradients.sort(fs), this
      }
      removeColorGradient(ss) {
        return Hs(this.colorGradients, ss), this
      }
      getColorGradients() {
        return this.colorGradients
      }
      addVelocityGradient(ss, Cs, ts) {
        return this.velocityGradients ??= [], this.velocityGradients.push(new hs.j(ss, Cs, ts)), this.velocityGradients.sort(fs), this
      }
      getVelocityGradients() {
        return this.velocityGradients
      }
      addColorRemapGradient(ss, Cs, ts) {
        return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new hs.j(ss, Cs, ts)), this.colorRemapGradients.sort(fs), this
      }
      getColorRemapGradients() {
        return this.colorRemapGradients
      }
      addRampGradient(ss, Cs) {
        return this.rampGradients ??= [], this.rampGradients.push(new hs.g(ss, Cs)), this.rampGradients.sort(fs), this
      }
      removeRampGradient(ss) {
        return Hs(this.rampGradients, ss), this
      }
      getRampGradients() {
        return this.rampGradients
      }
    }

    function qs(ss) {
      return ss.particleEmitterType
    }

    function fs(ss, Cs) {
      return ss.gradient < Cs.gradient ? -1 : ss.gradient > Cs.gradient ? 1 : 0
    }

    function Hs(ss, Cs) {
      const ts = ss ? ss.findIndex((ss => ss.gradient === Cs)) : -1;
      ts >= 0 && ss.splice(ts, 1)
    }
    class Ts extends Ds {
      constructor(ss, Cs, ts) {
        super(), this.name = ss, this.host = ts, this.onDispose = Ms, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = os.pH.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 / 0, this.newPartsExcess = 0, this.started = !1, this.stopped = !1, this.alive = !1, this.Nf = !1, this.emitterMatrix = new os.Matrix, this.inverseEmitterMatrix = new os.Matrix, this.spawned = {
          position: new os.pH,
          direction: new os.pH
        }, this.ring = new Os(Cs)
      }
      get emitter() {
        return this.emitterValue
      }
      set emitter(ss) {
        var Cs;
        null === (Cs = this.emitterDisposed) || void 0 === Cs || Cs.remove(), this.emitterDisposed = null, this.emitterValue = ss, ss && As(ss) && (this.emitterDisposed = ss.mY.add((() => {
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
        return !this.Nf && null !== this.emitterValue && this.host.canDraw(this)
      }
      dispose() {
        var ss;
        let Cs = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this.Nf || (this.Nf = !0, null === (ss = this.emitterDisposed) || void 0 === ss || ss.remove(), this.emitterDisposed = null, Cs && ((0, Es.C)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
      }
      reset() {
        this.liveUntil = -1 / 0, this.alive = !1, this.ring.clear()
      }
      getActiveCount() {
        return this.ring.liveCount(this.time)
      }
      animateIfActive(ss) {
        const Cs = this.emitter;
        return !!Cs && !(As(Cs) && !Cs.isEnabled()) && this.animate(ss)
      }
      animate(ss) {
        if (!this.started) return !1;
        if (!this.isReady()) return this.endIfSpent(), !1;
        const Cs = this.updateSpeed * ss;
        let ts;
        return this.manualEmitCount > -1 ? (ts = this.manualEmitCount, this.newPartsExcess = 0, this.manualEmitCount = 0) : (ts = this.emitRate * Cs | 0, this.newPartsExcess += this.emitRate * Cs - ts), this.newPartsExcess > 1 && (ts += this.newPartsExcess | 0, this.newPartsExcess -= this.newPartsExcess | 0), this.stopped && (ts = 0), this.alive = this.liveUntil > this.time, this.time += Cs, this.time - this.epoch > 4096 && (this.ring.shiftTimes(this.time - this.epoch), this.epoch = this.time), ts > 0 && this.spawn(ts), !(this.stopped && !this.alive && this.end()) && (0 === this.manualEmitCount && this.disposeOnStop && (this.stopped = !0), !0)
      }
      endIfSpent() {
        this.started && this.stopped && !this.Nf && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
      }
      end() {
        var ss;
        return this.started = !1, null === (ss = this.onAnimationEnd) || void 0 === ss || ss.call(this), !!this.Nf || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
      }
      hasLiveParticles() {
        return this.liveUntil > this.time
      }
      drawOffset(ss, Cs) {
        ss[Cs] = this.anchor[0] + this.shift[0] + this.worldOffset.x, ss[Cs + 1] = this.anchor[1] + this.shift[1] + this.worldOffset.y, ss[Cs + 2] = this.anchor[2] + this.shift[2] + this.worldOffset.z
      }
      drawTime() {
        return this.time - this.epoch
      }
      Fks(ss, Cs) {
        this.emitterValue && As(this.emitterValue) ? (this.shift[0] -= ss[0], this.shift[1] -= ss[1], this.shift[2] -= ss[2]) : this.worldOffset.set(-Cs[0], -Cs[1], -Cs[2])
      }
      spawn(ss) {
        var Cs, ts;
        const Es = this.emitterValue,
          Os = As(Es) ? Es.getWorldMatrix() : os.Matrix.TranslationToRef(Es.x, Es.y, Es.z, this.emitterMatrix);
        Os.invertToRef(this.inverseEmitterMatrix);
        const {
          position: zs,
          direction: hs
        } = this.spawned, ps = this.spawned, xs = this.ring, Ds = this.liveUntil <= this.time;
        Ds && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, xs.restart());
        const {
          records: qs,
          recordBits: fs
        } = xs, Hs = Ps.h, Ts = null === (Cs = this.getColorGradients()) || void 0 === Cs ? void 0 : Cs[0], Ms = Ts ? Ts.color1 : this.color1, ws = Ts ? null !== (ts = Ts.color2) && void 0 !== ts ? ts : Ts.color1 : this.color2;
        for (let os = 0; os < ss; os++) {
          const ss = xs.freeSlot(this.time);
          if (ss < 0) break;
          const Cs = (0, ks.RandomRange)(this.minLifeTime, this.maxLifeTime),
            ts = (0, ks.RandomRange)(this.minEmitPower, this.maxEmitPower);
          this.particleEmitterType.startPositionFunction(Os, zs, ps, !1), this.particleEmitterType.startDirectionFunction(Os, hs, ps, !1, this.inverseEmitterMatrix), 0 === ts ? hs.set(0, 0, 0) : hs.scaleInPlace(ts);
          const Es = (0, ks.RandomRange)(this.minSize, this.maxSize);
          Ds && 0 === os && (this.anchor[0] = zs.x, this.anchor[1] = zs.y, this.anchor[2] = zs.z);
          const Ts = ss * Ps.e;
          qs[Ts + Hs.position] = zs.x - this.anchor[0] - this.shift[0], qs[Ts + Hs.position + 1] = zs.y - this.anchor[1] - this.shift[1], qs[Ts + Hs.position + 2] = zs.z - this.anchor[2] - this.shift[2], qs[Ts + Hs.time] = this.time - this.epoch, qs[Ts + Hs.direction] = hs.x, qs[Ts + Hs.direction + 1] = hs.y, qs[Ts + Hs.direction + 2] = hs.z, qs[Ts + Hs.lifeTime] = Cs, qs[Ts + Hs.size] = Es, fs[Ts + Hs.seed] = 4294967296 * Math.random() >>> 0;
          const Xs = Math.random();
          qs[Ts + Hs.colour] = Ms.r + (ws.r - Ms.r) * Xs, qs[Ts + Hs.colour + 1] = Ms.g + (ws.g - Ms.g) * Xs, qs[Ts + Hs.colour + 2] = Ms.b + (ws.b - Ms.b) * Xs, qs[Ts + Hs.colour + 3] = Ms.a + (ws.a - Ms.a) * Xs;
          const As = this.time + Cs;
          As > this.liveUntil && (this.liveUntil = As), xs.written(ss, As)
        }
      }
    }

    function Ms() {}
    const ws = 5;

    function Xs(ss, Cs) {
      const ts = [];
      let ks = 0;
      for (const os of ss) os.isReady() || (ks++, ts.length < ws && ts.push(`${Cs} particle system ${os.name}`));
      return ks > ts.length && ts.push(`${ks-ts.length} more ${Cs} particle systems`), ts
    }

    function As(ss) {
      return void 0 !== ss.position
    }
  },
  56502: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ts,
      f: () => Os,
      g: () => Ps,
      k: () => hs
    });
    var ks = ts(40275),
      os = ts(41907),
      Es = ts(41899);

    function Ps(ss, Cs, ts, ks) {
      const os = Es.x;
      Cs.fill(0), ss.gravity.toArray(Cs, os.gravity), ss.colorDead.toArray(Cs, os.colorDead), ts[os.ramp] = ss.useRampGradients ? 1 : 0;
      const Ps = ss.getColorGradients(),
        Os = Ds(ss, Ps, "colour", ks);
      ts[os.colorCount] = Os;
      for (let Es = 0; Es < Os; Es++) {
        var zs;
        const ss = Ps[qs(Ps, Es)];
        Cs[os.colorPositions + Es] = ss.gradient, ss.color1.toArray(Cs, os.color1 + 4 * Es), (null !== (zs = ss.color2) && void 0 !== zs ? zs : ss.color1).toArray(Cs, os.color2 + 4 * Es)
      }
      const hs = ss.getVelocityGradients(),
        ps = Ds(ss, hs, "WT", ks);
      ts[os.velocityCount] = ps;
      for (let Es = 0; Es < ps; Es++) ws(Cs, os.WT + 4 * Es, hs[qs(hs, Es)]);
      const xs = ss.useRampGradients ? ss.getColorRemapGradients() : null,
        fs = Ds(ss, xs, "colour remap", ks);
      ts[os.remapCount] = fs;
      for (let Es = 0; Es < fs; Es++) ws(Cs, os.remap + 4 * Es, xs[qs(xs, Es)])
    }

    function Os() {
      return {
        key: [],
        texels: new Uint8Array(4 * Es.k)
      }
    }
    const zs = [];

    function hs(ss, Cs) {
      return ps(ss, zs), !Ms(zs, Cs.key) && (Cs.key.length = 0, Cs.key.push(...zs), Cs.key.length > 0 && function(ss, Cs) {
        for (let ts = 0; ts < Es.k; ts++) os.m.GetCurrentGradient(ts / Es.k, ss, ((ss, Cs, ts) => {
          ks.Color3.LerpToRef(ss.color, Cs.color, ts, xs)
        })), Cs[4 * ts] = 255 * xs.r, Cs[4 * ts + 1] = 255 * xs.g, Cs[4 * ts + 2] = 255 * xs.b, Cs[4 * ts + 3] = 255
      }(ss.getRampGradients(), Cs.texels), !0)
    }

    function ps(ss, Cs) {
      Cs.length = 0;
      const ts = ss.useRampGradients ? ss.getRampGradients() : null;
      if (null !== ts && void 0 !== ts && ts.length) {
        Cs.push(ts.length);
        for (const ss of ts) Cs.push(ss.gradient, ss.color.r, ss.color.g, ss.color.b)
      }
    }
    const xs = new ks.Color3;

    function Ds(ss, Cs, ts, ks) {
      return Cs ? Cs.length > Es.c ? (ks(`particleStops:${ts}`, `GPU particles use the first 2 and last ${Es.c-2} of more than ${Es.c} ${ts} gradient stops (${ss.name})`), Es.c) : Cs.length : 0
    }

    function qs(ss, Cs) {
      return Cs < 2 || ss.length <= Es.c ? Cs : ss.length - Es.c + Cs
    }
    const fs = new Float32Array(Es.q),
      Hs = new Uint32Array(fs.buffer);

    function Ts(ss, Cs, ts) {
      return Ps(ss, fs, Hs, ts), Cs && Ms(Hs, Cs) ? null : Hs.slice()
    }

    function Ms(ss, Cs) {
      if (ss.length !== Cs.length) return !1;
      for (let ts = 0; ts < ss.length; ts++)
        if (ss[ts] !== Cs[ts]) return !1;
      return !0
    }

    function ws(ss, Cs, ts) {
      var ks;
      ss[Cs] = ts.gradient, ss[Cs + 1] = ts.factor1, ss[Cs + 2] = null !== (ks = ts.factor2) && void 0 !== ks ? ks : ts.factor1
    }
  },
  44683: (ss, Cs, ts) => {
    function ks(ss, Cs, ts) {
      const ks = Cs * Cs * 4,
        os = ss[0].layers,
        Es = os * (ss.length - 1) + ss[ss.length - 1].layers,
        Ps = new Uint8Array(Es * ks);
      ss.forEach(((Cs, ts) => {
        const Es = ts + 1 < ss.length ? Math.min(Cs.layers, os) : Cs.layers;
        Ps.set(new Uint8Array(Cs.pixels.buffer, Cs.pixels.byteOffset, Es * ks), ts * os * ks)
      }));
      const Os = Math.max(1, Math.min(Es, ts || Es));
      if (Os === Es) return [{
        pixels: Ps,
        layers: Es
      }];
      const zs = [];
      for (let hs = 0; hs < Es; hs += Os) {
        const ss = Math.min(Es, hs + Os);
        zs.push({
          pixels: Ps.slice(hs * ks, ss * ks),
          layers: ss - hs
        })
      }
      return zs
    }
    ts.d(Cs, {
      e: () => ks,
      h: () => Es
    });
    const os = new WeakMap;

    function Es(ss, Cs, ts) {
      var ks, Es;
      const Ps = null !== (ks = os.get(ss)) && void 0 !== ks ? ks : new Map;
      os.set(ss, Ps);
      const Os = null !== (Es = Ps.get(Cs[0])) && void 0 !== Es ? Es : [];
      Ps.set(Cs[0], Os);
      const zs = Os.find((ss => ss.urls.length === Cs.length && ss.urls.every(((ss, ts) => ss === Cs[ts]))));
      if (zs) return zs.built;
      const hs = {
        urls: [...Cs],
        built: ts()
      };
      return Os.push(hs), hs.built.catch((() => {
        Os.splice(Os.indexOf(hs), 1)
      })), hs.built
    }
  },
  41915: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Es,
      i: () => os,
      j: () => zs,
      l: () => xs
    });
    var ks = ts(40273);
    const os = 0,
      Es = 3,
      Ps = 4,
      Os = new Map([
        [os, ks.c.ALPHA_ONEONE],
        [1, ks.c.ALPHA_COMBINE],
        [2, ks.c.ALPHA_ADD],
        [Es, ks.c.ALPHA_MULTIPLY],
        [-1, ks.c.ALPHA_SUBTRACT]
      ]);

    function zs(ss) {
      var Cs;
      return null !== (Cs = Os.get(ss)) && void 0 !== Cs ? Cs : ss
    }
    const hs = [Es, 2],
      ps = new Map;

    function xs(ss) {
      if (ss === Ps) return hs;
      let Cs = ps.get(ss);
      return Cs || (Cs = [ss], ps.set(ss, Cs)), Cs
    }
  },
  56500: (ss, Cs, ts) => {
    function ks() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const Cs = new Set;
      return (ts, ks) => {
        Cs.has(ts) || (Cs.add(ts), console.warn(ss + ks))
      }
    }
    ts.d(Cs, {
      e: () => ks
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);