export const id = 0;
export const ids = [0];
export const modules = {
  44847: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      CapeMaterialPlugin: () => us,
      HueTintMaterialPlugin: () => gs,
      LifeformMaterialPlugin: () => es,
      OverlayMaterialPlugin: () => Rs
    });
    var fs = xs(44855),
      Bs = xs(41253);
    class Gs extends((0, fs.g)(Bs.d)) {}(0, fs.i)(Bs.d, Gs);
    var Ys = xs(40505);
    class Xs extends((0, fs.g)(Ys.f)) {}(0, fs.i)(Ys.f, Xs);
    var rs = xs(41086);
    class Es extends((0, fs.g)(rs.c)) {}(0, fs.i)(rs.c, Es);
    var qs = xs(40527),
      Ns = xs(43983),
      Ks = xs(40522);
    class ws extends((0, fs.g)(Ks.e)) {
      constructor(ss, ds, xs) {
        super(ss, ds, xs), (0, qs.f)(ss)
      }
      dispose(ss) {
        (0, qs.h)(this._material), super.dispose(ss)
      }
    }(0, fs.i)(Ks.e, ws), (0, Ks.h)({
      disableUnusedSpecularTerm: fs.c,
      isLightingDisabled: ss => ss instanceof Ns.StandardMaterial && ss.disableLighting
    });
    var Ls = xs(42016);
    class Vs extends((0, fs.g)(Ls.e)) {}(0, fs.i)(Ls.e, Vs);
    var Fs = xs(42119),
      is = xs(40398),
      Os = xs(41372),
      ps = xs(40517);
    class us extends((0, fs.g)(Fs.b)) {}(0, fs.i)(Fs.b, us);
    class gs extends((0, fs.g)(is.d)) {}(0, fs.i)(is.d, gs);
    class es extends((0, fs.g)(Os.o)) {}(0, fs.i)(Os.o, es);
    class Rs extends((0, fs.g)(ps.d)) {}(0, fs.i)(ps.d, Rs)
  },
  56452: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      addBabylonLights: () => cj,
      createSceneParticleSystem: () => Tj,
      default: () => Zj
    });
    var fs = xs(56455),
      Bs = (xs(43695), xs(44842), xs(44231), xs(56470)),
      Gs = xs(40387),
      Ys = xs(40271),
      Xs = xs(56481),
      rs = xs(56487),
      Es = xs(40451),
      qs = (xs(44855), xs(56500)),
      Ns = xs(56493),
      Ks = xs(42047),
      ws = xs(56504),
      Ls = xs(43583),
      Vs = xs(42029);
    const Fs = "gpuParticles",
      is = "gpuParticlesSummed",
      Os = Vs.q,
      ps = ss => ss / 4,
      us = (ss, ds, xs, fs) => Array.from({
        length: ds
      }, ((Bs, Gs) => `(${((ss,ds,xs)=>0===ds?`${ss} < 1`:ds===xs-1?`${ss} >= ${ds}`:`${ss} == ${ds}`)(ss,Gs,ds)} ? ${xs(Gs)} : ${fs})`)).join("\n\t\t+ "),
      gs = (ss, ds, xs) => `vec4 ${ss}(int i) {\n\treturn ${us("i",xs,(ss=>`gpuParticleSystem[${ds+ss}]`),"vec4(0.0)")};\n}\n`,
      es = `\n${gs("colorPositionsAt",ps(Os.colorPositions),Vs.b/4)}\n${gs("color1At",ps(Os.color1),Vs.b)}\n${gs("color2At",ps(Os.color2),Vs.b)}\n${gs("velocityAt",ps(Os.RL),Vs.b)}\n${gs("remapStopAt",ps(Os.remap),Vs.b)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${us("j",4,(ss=>`v[${ss}]`),"0.0")};\n}\n`,
      Rs = (ss, ds, xs, fs) => ss ? `${xs}(${fs})` : `gpuParticleSystem[${ds} + ${fs}]`,
      Ss = ss => `gpuParticleSystem[${ss>>2}].${"xyzw"[3&ss]}`,
      bs = ss => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${Vs.b}\n#define COLOR_POSITIONS ${ps(Os.colorPositions)}\n#define COLOR1 ${ps(Os.color1)}\n#define COLOR2 ${ps(Os.color2)}\n#define VELOCITY ${ps(Os.RL)}\n#define REMAP ${ps(Os.remap)}\n#define RECORDS_PER_ROW ${Vs.k}\n\nuniform mat4 gpuParticleView;\nuniform mat4 gpuParticleProjection;\nuniform vec4 gpuParticleSystem[${Vs.l/4}];\n// The records' frame offset and the system's clock; the slot drawn first (the oldest) and the slots in use.\nuniform vec4 gpuParticleFrame;\nuniform vec2 gpuParticleRange;\nuniform usampler2D gpuParticleRecords;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvec3 gravity() { return vec3(${Ss(Os.gravity)}, ${Ss(Os.gravity+1)}, ${Ss(Os.gravity+2)}); }\nint colorCount() { return int(${Ss(Os.colorCount)}); }\nvec4 colorDead() { return gpuParticleSystem[${ps(Os.colorDead)}]; }\nint velocityCount() { return int(${Ss(Os.velocityCount)}); }\nint remapCount() { return int(${Ss(Os.remapCount)}); }\n${ss?es:""}\nuint hash(uint v) {\n\tuint state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tuint top = state >> 28u;\n\tuint bits0 = state >> 4u;\n\tuint bits1 = (top & 1u) != 0u ? bits0 >> 1u : bits0;\n\tuint bits2 = (top & 2u) != 0u ? bits1 >> 2u : bits1;\n\tuint bits3 = (top & 4u) != 0u ? bits2 >> 4u : bits2;\n\tuint word = (((top & 8u) != 0u ? bits3 >> 8u : bits3) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfloat random(uint seed, int stop) {\n\treturn float(hash(seed ^ (uint(stop) * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfloat colourPosition(int i) {\n\treturn ${ss?"componentAt(colorPositionsAt(i / 4), i % 4)":"gpuParticleSystem[COLOR_POSITIONS + i / 4][i % 4]"};\n}\n\nvec4 stopColour(int i, uint seed) {\n\treturn mix(${Rs(ss,"COLOR1","color1At","i")}, ${Rs(ss,"COLOR2","color2At","i")}, random(seed, i));\n}\n\nfloat velocityFactor(int i, uint seed) {\n\tvec4 stop = ${Rs(ss,"VELOCITY","velocityAt","i")};\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\nvec4 colourAt(vec4 colour0, float age, float ratio, uint seed) {\n\tint n = colorCount();\n\tvec4 colour;\n\tif (n == 0) {\n\t\tcolour = mix(colour0, colorDead(), ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0, seed);\n\t} else if (ratio < colourPosition(0)) {\n\t\tcolour = stopColour(min(1, n - 1), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1, seed);\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tfloat a = colourPosition(i);\n\t\t\tfloat b = colourPosition(i + 1);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tfloat scale = b > a ? (ratio - a) / (b - a) : 0.0;\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\nvec3 travel(float alpha, float beta, vec3 d, vec3 g, float s0, float s1) {\n\tfloat ds = s1 - s0;\n\tfloat ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tfloat ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\nvec3 displacement(vec3 d, float age, float life, uint seed) {\n\tvec3 g = gravity();\n\tint n = velocityCount();\n\tif (n == 0) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvec3 total = vec3(0.0);\n\tfloat beforeFirst = min(age, gpuParticleSystem[VELOCITY].x * life);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1, n - 1), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (int i = 0; i + 1 < n; i++) {\n\t\tfloat a = ${Rs(ss,"VELOCITY","velocityAt","i")}.x * life;\n\t\tfloat b = ${Rs(ss,"VELOCITY","velocityAt","i + 1")}.x * life;\n\t\tfloat lo = max(a, 0.0);\n\t\tfloat hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tfloat fa = velocityFactor(i, seed);\n\t\t\tfloat beta = (velocityFactor(i + 1, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tfloat afterLast = max(${Rs(ss,"VELOCITY","velocityAt","n - 1")}.x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\nvec4 remapAt(float age, float ratio) {\n\tint n = remapCount();\n\tif (n == 0 || age == 0.0) {\n\t\treturn vec4(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvec2 stop = ${Rs(ss,"REMAP","remapStopAt","n - 1")}.yz;\n\tif (ratio < gpuParticleSystem[REMAP].x) {\n\t\tstop = gpuParticleSystem[REMAP].yz;\n\t} else {\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tvec4 a = ${Rs(ss,"REMAP","remapStopAt","i")};\n\t\t\tvec4 b = ${Rs(ss,"REMAP","remapStopAt","i + 1")};\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, b.x > a.x ? (ratio - a.x) / (b.x - a.x) : 0.0);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\nvoid main(void) {\n\t// No division by a variable: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 is suspected of dividing by a uniform wrongly\n\tint count = int(gpuParticleRange.y);\n\tint unwrapped = int(gpuParticleRange.x) + gl_InstanceID;\n\t// One wrap, as start < count and the draw's instances are count (gpuParticleRing.ts)\n\tint slot = unwrapped >= count ? unwrapped - count : unwrapped;\n\tivec2 at = ivec2((slot % RECORDS_PER_ROW) * 4, slot / RECORDS_PER_ROW);\n\tvec4 spawn = uintBitsToFloat(texelFetch(gpuParticleRecords, at, 0));\n\tvec4 velocity = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(1, 0), 0));\n\tuvec4 sizeSeed = texelFetch(gpuParticleRecords, at + ivec2(2, 0), 0);\n\tvec4 colour0 = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(3, 0), 0));\n\tfloat age = gpuParticleFrame.w - spawn.w;\n\tfloat life = velocity.w;\n\t// The strip's corners: (0, 0), (1, 0), (0, 1), (1, 1).\n\tvec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));\n\tvUV = corner;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tgl_Position = vec4(0.0, 0.0, 2.0, 1.0);\n\t\tvColor = vec4(0.0);\n\t\tvRemap = vec4(0.0, 1.0, 0.0, 1.0);\n\t\treturn;\n\t}\n\tfloat ratio = age / life;\n\tuint seed = sizeSeed.y;\n\tvec3 centre = gpuParticleFrame.xyz + spawn.xyz + displacement(velocity.xyz, age, life, seed);\n\t// particles.vertex's billboard: the corner offset in view space.\n\tvec3 viewPos = (gpuParticleView * vec4(centre, 1.0)).xyz + vec3((corner - 0.5) * uintBitsToFloat(sizeSeed.x), 0.0);\n\tgl_Position = gpuParticleProjection * vec4(viewPos, 1.0);\n\tvColor = colourAt(colour0, age, ratio, seed);\n\tvRemap = remapAt(age, ratio);\n}\n`,
      Ws = "\nprecision highp float;\n\nuniform sampler2D gpuParticleTexture;\nuniform sampler2D gpuParticleRampTexture;\nuniform float gpuParticleRamp;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvoid main(void) {\n\tvec4 textureColour = texture2D(gpuParticleTexture, vUV);\n\tvec4 colour = textureColour * vColor;\n\tif (gpuParticleRamp != 0.0) {\n\t\tfloat alpha = colour.a;\n\t\tfloat index = clamp((alpha - vRemap.x) / vRemap.y, 0.0, 1.0);\n\t\tvec4 rampColour = texture2D(gpuParticleRampTexture, vec2(1.0 - index, 0.0));\n\t\tcolour = vec4(colour.rgb * rampColour.rgb, clamp((alpha * rampColour.a - vRemap.z) / vRemap.w, 0.0, 1.0));\n\t}\n#ifdef MULTIPLY_PASS\n\t// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\n\tfloat sourceAlpha = vColor.a * textureColour.a;\n\tcolour.rgb = colour.rgb * sourceAlpha + vec3(1.0 - sourceAlpha);\n#endif\n\tgl_FragColor = colour;\n}\n";
    Ls.d.ShadersStore[`${Fs}VertexShader`] = bs(!1), Ls.d.ShadersStore[`${Fs}PixelShader`] = Ws, Ls.d.ShadersStore[`${is}VertexShader`] = bs(!0), Ls.d.ShadersStore[`${is}PixelShader`] = Ws;
    const cs = ["gpuParticleView", "gpuParticleProjection", "gpuParticleSystem", "gpuParticleFrame", "gpuParticleRange", "gpuParticleRamp"],
      Hs = ["gpuParticleTexture", "gpuParticleRampTexture", "gpuParticleRecords"];
    var vs = xs(42027),
      Us = xs(56509);
    class Ts extends vs.e {
      constructor(ss, ds, xs, fs) {
        super(ss, ds, xs), this.renderer = xs, this.Dw = fs, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(Vs.l), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.rampTexels = (0, Us.g)(), this.engine = void 0, this.animatedFrame = -1, this.uploadSlots = (ss, ds) => {
          const {
            engine: xs
          } = this, fs = xs._gl;
          xs._bindTextureDirectly(fs.TEXTURE_2D, this.records, !0), xs._unpackFlipY(!1);
          const Bs = this.ring.recordBits;
          for (let Gs = ss; Gs < ds;) {
            const ss = Math.floor(Gs / Vs.k),
              xs = Math.min(ds, (ss + 1) * Vs.k);
            fs.texSubImage2D(fs.TEXTURE_2D, 0, Gs % Vs.k * 4, ss, 4 * (xs - Gs), 1, fs.RGBA_INTEGER, fs.UNSIGNED_INT, Bs, Gs * Vs.d), Gs = xs
          }
          xs._bindTextureDirectly(fs.TEXTURE_2D, null)
        }, this.id = ss;
        const Bs = fs.IK();
        this.engine = Bs;
        const Gs = Math.max(1, ds),
          Ys = Math.min(Gs, Vs.k);
        this.records = Bs.createRawTexture(null, 4 * Ys, Math.ceil(Gs / Ys), qs.b.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, qs.b.TEXTURE_NEAREST_SAMPLINGMODE, null, qs.b.TEXTURETYPE_UNSIGNED_INTEGER)
      }
      animate() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.Dw.getAnimationRatio() || 1;
        const ds = this.Dw.getFrameId();
        if (ds === this.animatedFrame) return !1;
        const xs = super.animate(ss);
        return xs && (this.animatedFrame = ds, this.ring.takeUploads(this.uploadSlots)), xs
      }
      render() {
        return this.renderer.render(this)
      }
      rebuild() {}
      clone() {
        return null
      }
      prepareDraw(ss) {
        (0, Us.h)(this, this.uniforms, this.uniformBits, ss);
        for (const xs of Vs.p) this.uniforms[xs] = this.uniformBits[xs];
        var ds;
        (0, Us.l)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (ds = this.ramp) || void 0 === ds || ds.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = Ns.c.CreateRGBATexture(this.rampTexels.texels, Vs.i, 1, this.Dw, !1, !1, qs.b.TEXTURE_NEAREST_SAMPLINGMODE))
      }
      releaseGl() {
        var ss;
        this.records.dispose(), null === (ss = this.ramp) || void 0 === ss || ss.dispose(), this.ramp = null
      }
    }
    const ys = "the context was lost before the programs linked";
    class Zs {
      constructor(ss, ds) {
        this.Dw = ss, this.reportFailure = ds, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = Fs, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32Array(4), this.warnOnce = (0, ws.c)(), this.engine = ss.IK(), this.whiteRamp = Ns.c.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, ss, !1, !1, qs.b.TEXTURE_NEAREST_SAMPLINGMODE);
        const xs = this.linkPair(Fs),
          fs = null !== xs && xs !== ys ? this.linkPair(is) : xs;
        null === fs && null !== xs ? (console.warn(`GPU particles link their fallback here: ${xs}`), this.reportFailure(xs, !0)) : null !== fs && this.fail(fs === ys ? ys : null !== xs && void 0 !== xs ? xs : fs)
      }
      v_(ss, ds) {
        const xs = Vs.k * this.engine.getCaps().maxTextureSize;
        ds > xs && this.warnOnce(`capacity:${ss}`, `particle system ${ss} holds ${xs} particles, not ${ds}: its records texture's limit`);
        const fs = new Ts(ss, Math.min(ds, xs), this, this.Dw);
        return this.Dw.addParticleSystem(fs), fs
      }
      canDraw(ss) {
        var ds, xs;
        if (this.failed || null === (ds = ss.texture) || void 0 === ds || null === (xs = ds.mirror) || void 0 === xs || !xs.isReady()) return !1;
        for (const fs of (0, Ks.h)(ss.blendMode))
          if (!this.effectFor(fs).isReady()) return !1;
        return !0
      }
      disposeStopped(ss) {
        this.Dw._toBeDisposed.push(ss)
      }
      remove(ss) {
        this.Dw.removeParticleSystem(ss), ss.releaseGl()
      }
      render(ss) {
        var ds;
        if (!ss.isReady() || !ss.hasLiveParticles()) return 0;
        const {
          engine: xs,
          Dw: fs,
          frame: Bs
        } = this;
        ss.prepareDraw(this.warnOnce), ss.drawOffset(Bs, 0), Bs[3] = ss.drawTime();
        const Gs = ss.ring.drawStart(),
          Ys = ss.ring.drawCount(),
          Xs = null !== (ds = ss.ramp) && void 0 !== ds ? ds : this.whiteRamp;
        xs.setState(!1);
        for (const rs of (0, Ks.h)(ss.blendMode)) {
          const ds = this.effectFor(rs);
          xs.enableEffect(ds), ds.setTexture("gpuParticleTexture", ss.texture.mirror), ds.setTexture("gpuParticleRampTexture", Xs), ds._bindTexture("gpuParticleRecords", ss.records), ds.setMatrix("gpuParticleView", fs.getViewMatrix()), ds.setMatrix("gpuParticleProjection", fs.getProjectionMatrix()), ds.setFloatArray4("gpuParticleSystem", ss.uniforms), ds.setFloat4("gpuParticleFrame", Bs[0], Bs[1], Bs[2], Bs[3]), ds.setFloat2("gpuParticleRange", Gs, Ys), ds.setFloat("gpuParticleRamp", ss.uniforms[Vs.q.ramp]), xs.bindBuffers(this.vertexBuffers, null, ds), xs.setAlphaMode((0, Ks.g)(rs)), xs.drawArraysType(qs.b.MATERIAL_TriangleStripDrawMode, 0, 4, Ys), ds._bindTexture("gpuParticleRecords", null)
        }
        return xs.setAlphaMode(qs.b.ALPHA_DISABLE), Ys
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
        const ds = ss.getPipelineContext(),
          xs = this.gl();
        xs && null === this.pairFailure && (!ds || ds.isParallelCompiled && !ds.program ? this.warnOnce("asyncProgram", "GPU particles: Babylon made a particle program asynchronously, so a failed link shows only after the first systems are made") : ds.isParallelCompiled && ds.program && (xs.getProgramParameter(ds.program, xs.LINK_STATUS) || this.programFailed(function(ss, ds, xs) {
          if (ss.isContextLost()) return ys;
          for (const [fs, Bs] of [
              ["VERTEX SHADER", ds.vertexShader],
              ["FRAGMENT SHADER", ds.fragmentShader]
            ]) {
            const ds = Bs && !ss.getShaderParameter(Bs, ss.COMPILE_STATUS) ? ss.getShaderInfoLog(Bs) : null;
            if (ds) return `${fs} ${ds}`
          }
          return ss.getProgramInfoLog(xs) || "a program did not link"
        }(xs, ds, ds.program))))
      }
      gl() {
        return this.engine._gl
      }
      effectFor(ss) {
        return ss === Ks.b ? this.multiplyEffect : this.effect
      }
      createEffect(ss, ds) {
        return this.engine.createEffect(ss, [], cs, Hs, ds, void 0, void 0, ((ds, xs) => {
          var fs;
          ss === this.shader && this.programFailed(null !== (fs = this.gl()) && void 0 !== fs && fs.isContextLost() ? ys : function(ss) {
            const ds = ss.split("\n    at ")[0];
            return /^\S*@\S*:\d+:\d+/.test(ds) ? "a program failed, its log not in this browser's stack" : ds.replace(/^Error: /, "")
          }(xs))
        }))
      }
      programFailed(ss) {
        this.linkingPair ? this.pairFailure ??= ss : this.fail(ss)
      }
      fail(ss) {
        if (!this.failed) {
          this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${ss}`), this.reportFailure(ss, !1);
          for (const ss of this.Dw.pU.slice()) ss instanceof Ts && ss.disposeOnStop && ss.dispose()
        }
      }
    }
    var Cs = xs(43550);
    class As extends Cs.b {
      createEffect() {
        const ss = super.createEffect(...arguments);
        return as(ss), zs.has(ss) || (zs.add(ss), ss.onCompileObservable.add((() => {
          as(ss)
        }))), ss
      }
    }
    const zs = new WeakSet;

    function as(ss) {
      ss._vertexSourceCodeBeforeMigration = "", ss._fragmentSourceCodeBeforeMigration = ""
    }
    var ls = xs(43921),
      os = xs(44827),
      ms = xs(43671),
      Is = xs(43888),
      Qs = xs(43886),
      ks = xs(43812),
      Ps = xs(44906),
      ns = xs(40730),
      Ms = xs(56512),
      ts = xs(56518),
      hs = xs(56526),
      Ds = xs(43834),
      sj = xs(4594),
      jj = xs(40579),
      dj = xs(44047),
      xj = xs(40679),
      fj = xs(40605);

    function Jj(ss) {
      if (ss.visibility < 1 || !ss.isVisible || !ss.isEnabled() || ss.metadata[fj.e] || !ss.isReady()) return !0;
      const ds = ss.KU;
      if (!ds || 0 === ds.length) return !0;
      for (let xs = 0; xs < ds.length; xs++) {
        const fs = ds[xs],
          Bs = fs.MK();
        if (!Bs || !Bs.isReadyForSubMesh(ss, fs, !1)) return !0
      }
      return !1
    }
    class Bj {
      constructor(ss, ds) {
        this.lq = ss, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, ds.onBeforeActiveMeshesEvaluationObservable.add((() => {
          this.armed = !0
        }))
      }
      WE(ss) {
        var ds;
        const xs = this.armed;
        if (this.armed = !1, this.vis = null, !xs) return !1;
        this.culled = 0;
        const {
          lq: fs
        } = this, Bs = null === (ds = fs.DH) || void 0 === ds ? void 0 : ds.visibility;
        if (!Bs || !ss || fs.CE.Ew) return !1;
        if (!(fs.mE.Vrs[0] >= xj.e)) return !1;
        const Gs = ss.getProjectionMatrix().m;
        if (0 !== Gs[15]) return !1;
        const Ys = fs.fN,
          Xs = ss.globalPosition,
          rs = this.eye;
        return rs[0] = Xs.x + Ys[0], rs[1] = Xs.y + Ys[1], rs[2] = Xs.z + Ys[2], !!Bs.eyeClear(rs[0], rs[1], rs[2], ss.minZ, Gs, fs.mE) && (this.vis = Bs, this.passable.clear(), this.count = 0, !0)
      }
      see(ss, ds) {
        const xs = this.count++;
        if (xs === this.cellSlots.length) {
          const ss = new Int32Array(2 * xs);
          ss.set(this.cellSlots), this.cellSlots = ss
        }
        this.cellSlots[xs] = ds, this.meshes[xs] = ss
      }
      seeThrough(ss) {
        this.passable.add(ss)
      }
      finish(ss, ds) {
        const {
          vis: xs,
          eye: fs,
          meshes: Bs,
          count: Gs,
          cellSlots: Ys
        } = this, {
          mE: Xs
        } = this.lq, [rs, Es] = Xs.Vrs, qs = null !== xs && xs.update(fs[0], fs[1], fs[2], Xs.bE, rs, Es, this.passable);
        let Ns = 0;
        for (let Ks = 0; Ks < Gs; Ks++) {
          const fs = Bs[Ks];
          if (qs) {
            const ss = 3 * Ys[Ks];
            if (ss >= 0 && !xs.isDrawn(ds[ss], ds[ss + 1], ds[ss + 2])) {
              Ns++;
              continue
            }
          }
          Ds.c.prototype.push.call(ss, fs)
        }
        Bs.fill(null, 0, Gs), this.count = 0, this.vis = null, this.culled = Ns
      }
    }
    var Gj = xs(40656),
      Yj = xs(40595),
      Xj = xs(44014),
      rj = xs(56531),
      Ej = xs(44023),
      qj = xs(43930);
    let Nj = 1;
    const Kj = new WeakSet;

    function wj() {
      return Nj
    }

    function Lj() {
      Nj = Nj >= 1073741823 ? 1 : Nj + 1
    }

    function Vj(ss) {
      const ds = ss.metadata;
      if (!ds || !0 !== ds[jj.o]) return;
      const xs = ds[jj.v],
        fs = null === xs || void 0 === xs ? void 0 : xs._noaStamps;
      if (!xs || !fs) return;
      const Bs = xs.entries.indexOf(ss);
      Bs >= 0 && (fs[Bs] = 0)
    }

    function Fj(ss) {
      const ds = ss.KU;
      for (let xs = 0; xs < ds.length; xs++) {
        const ss = ds[xs].MK();
        if (ss && !ss.isFrozen) return !1
      }
      for (let xs = 0; xs < ds.length; xs++) {
        const ss = ds[xs].MK();
        ss && Kj.add(ss)
      }
      return !0
    }
    let ij = !1;
    const Oj = new WeakSet;

    function pj(ss, ds) {
      const xs = ss[ds];
      if ("function" !== typeof xs) throw new Error(`terrainDrawState: Babylon has no ${ds} to hook`);
      return xs
    }

    function uj(ss, ds, xs, fs, Bs) {
      const Gs = xs.mE.bE,
        Ys = new Map;
      let Xs = 0;
      const rs = new Bj(xs, ss),
        Es = new Gj.e(Gs, ss.IK());
      ! function(ss) {
        if (Oj.has(ss) || (Oj.add(ss), ss.onContextLostObservable.add(Lj), ss.mK.add(Lj)), ij) return;
        ij = !0;
        const ds = rj.c.prototype,
          xs = pj(ds, "_markSubMeshesAsDirty");
        Object.assign(ds, {
          _markSubMeshesAsDirty(ss) {
            xs.call(this, ss), Vj(this)
          }
        });
        const fs = pj(qj.e.prototype, "_syncParentEnabledState");
        Object.assign(qj.e.prototype, {
          _syncParentEnabledState() {
            fs.call(this), Vj(this)
          }
        });
        const Bs = pj(Ej.c.prototype, "resetDrawCache");
        Ej.c.prototype.resetDrawCache = function(ss, ds) {
          Bs.call(this, ss, ds), Vj(this.getMesh())
        };
        const Gs = Xj.d.prototype,
          Ys = pj(Gs, "markDirty");
        Gs.markDirty = function(ss) {
          Ys.call(this, ss), Kj.has(this) && Lj()
        };
        const Xs = pj(Gs, "_markAllSubMeshesAsDirty");
        Object.assign(Gs, {
          _markAllSubMeshesAsDirty(ss) {
            Xs.call(this, ss), Kj.has(this) && Lj()
          }
        })
      }(ss.IK());
      let qs = new Float64Array(384),
        Ns = new Int32Array(64),
        Ks = new Uint8Array(64),
        ws = new Float64Array(64),
        Ls = new Int32Array(192),
        Vs = 0;
      const Fs = [],
        is = new Float64Array(24),
        Os = () => {
          const ss = Fs.pop();
          return void 0 !== ss ? (Ns[ss] = 0, ss) : (Vs === Ns.length && (qs = gj(qs, new Float64Array(2 * qs.length)), Ns = gj(Ns, new Int32Array(2 * Ns.length)), Ks = gj(Ks, new Uint8Array(2 * Ks.length)), ws = gj(ws, new Float64Array(2 * ws.length)), Ls = gj(Ls, new Int32Array(2 * Ls.length))), Vs++)
        },
        ps = ss => {
          const ds = 6 * ss._noaSlot,
            xs = ss.Hrs[0],
            fs = ss.Hrs[1];
          qs[ds] = xs.x, qs[ds + 1] = xs.y, qs[ds + 2] = xs.z, qs[ds + 3] = fs.x, qs[ds + 4] = fs.y, qs[ds + 5] = fs.z
        },
        us = (ss, ds, xs) => {
          if (!xs) return rs.see(ss, -1), !1;
          const fs = Jj(ss);
          return fs && rs.seeThrough(ws[ds]), rs.see(ss, ds), !fs
        };
      let gs = -1;
      return ss.getActiveMeshCandidates = () => {
        const xs = ss.frustumPlanes,
          fs = ds._selectionContent;
        fs.reset(), (xs => {
          const fs = ss.frustumPlanes;
          Xs = Xs + 1 | 0 || 1;
          const Bs = ds.blocks,
            Gs = rs.WE(ss.activeCamera),
            Ys = Gs && !0;
          if (Ys) {
            const ds = ss.IK().currentRenderPassId;
            ds !== gs && (gs = ds, Lj())
          }
          const Es = wj(),
            ws = Ys && !1;
          Bs.length > 0 && function(ss, ds) {
            for (let xs = 0; xs < 6; xs++) {
              const fs = ss[xs],
                Bs = fs.normal;
              ds[4 * xs] = Bs.x, ds[4 * xs + 1] = Bs.y, ds[4 * xs + 2] = Bs.z, ds[4 * xs + 3] = fs.d
            }
          }(fs, is);
          const Vs = qs,
            Fs = Ns,
            Os = Ks;
          for (let ss = 0; ss < Bs.length; ss++) {
            const ds = Bs[ss];
            if (!dj.e.IsInFrustum(ds.Hrs, fs)) continue;
            const qs = ds.entries;
            {
              const ss = ds._noaSlots,
                fs = ds._noaStamps,
                Bs = ds._noaTerrain;
              for (let ds = 0; ds < qs.length; ds++) {
                const Ns = ss[ds];
                if (Fs[Ns] !== Xs && (Fs[Ns] = Xs, Os[Ns] = ej(Vs, 6 * Ns, is) ? 1 : 0), 0 === Os[Ns]) continue;
                const Ks = qs[ds];
                if (Ys && fs[ds] === Es) ws && 1 === Bs[ds] && Jj(Ks) && 0, rs.see(Ks, 1 === Bs[ds] ? Ns : -1);
                else if (Ys) {
                  fs[ds] = Es;
                  const ss = !0 === Ks.metadata[Yj.i];
                  Bs[ds] = ss ? 1 : 0;
                  const xs = us(Ks, Ns, ss);
                  !ss || xs && Fj(Ks) || (fs[ds] = 0)
                } else Gs ? us(Ks, Ns, !0 === Ks.metadata[Yj.i]) : Ds.c.prototype.push.call(xs, Ks)
              }
              continue
            }
          }
          Gs && rs.finish(xs, Ls)
        })(fs), Es.apply(fs, ss.activeCamera);
        const Gs = ds.crs;
        for (let ss = 0; ss < Gs.length; ss++) {
          const ds = Gs[ss];
          ds.isEnabled() && Ds.c.prototype.push.call(fs, ds)
        }
        return Bs(fs, xs), fs
      }, {
        vrs: () => rs.culled,
        SGs: (ss, ds) => {
          const Bs = Math.floor(ds[0] / Gs),
            Xs = Math.floor(ds[1] / Gs),
            rs = Math.floor(ds[2] / Gs),
            Es = `${Bs}|${Xs}|${rs}`;
          let qs = Ys.get(Es);
          if (!qs) {
            const ss = [0, 0, 0];
            xs.gJs([Bs * Gs - 1, Xs * Gs - 1, rs * Gs - 1], null, ss), qs = Object.assign(fs(ss, Gs + 2), {
              Urs: Es,
              Trs: 0,
              _selectionId: 0,
              _inFrustum: !1,
              _noaSlot: Os()
            }), ps(qs), ws[qs._noaSlot] = (0, sj.g)(Bs, Xs, rs), Ls[3 * qs._noaSlot] = Bs, Ls[3 * qs._noaSlot + 1] = Xs, Ls[3 * qs._noaSlot + 2] = rs, Ys.set(Es, qs)
          }
          qs.Trs++, ss.metadata[jj.y] = qs
        },
        N_: ss => {
          const ds = ss.metadata[jj.y];
          ds && (ds.Trs--, ds.Trs <= 0 && (Ys.delete(ds.Urs), Fs.push(ds._noaSlot)), ss.metadata[jj.y] = null)
        },
        Wrs: (ss, ds) => {
          const xs = ss,
            fs = ds.metadata[jj.y];
          (xs._noaSlots ??= []).push(fs._noaSlot), (xs._noaStamps ??= []).push(0), (xs._noaTerrain ??= []).push(0), xs.entries.push(ds)
        },
        removeEntry: (ss, ds) => {
          const xs = ss,
            fs = xs.entries,
            Bs = fs.indexOf(ds);
          if (Bs < 0) return;
          const Gs = xs._noaSlots,
            Ys = xs._noaStamps,
            Xs = xs._noaTerrain,
            rs = fs.length - 1;
          fs[Bs] = fs[rs], Gs[Bs] = Gs[rs], Ys[Bs] = Ys[rs], Xs[Bs] = Xs[rs], fs.pop(), Gs.pop(), Ys.pop(), Xs.pop()
        },
        Jfs: ss => {
          for (const ds of Ys.values()) {
            ds.Lrs.yrs(ss), ds.wrs.yrs(ss);
            for (const xs of ds.Hrs) xs.yrs(ss);
            ps(ds)
          }
        }
      }
    }

    function gj(ss, ds) {
      return ds.set(ss), ds
    }

    function ej(ss, ds, xs) {
      const fs = ss[ds],
        Bs = ss[ds + 1],
        Gs = ss[ds + 2],
        Ys = ss[ds + 3],
        Xs = ss[ds + 4],
        rs = ss[ds + 5];
      for (let Es = 0; Es < 24; Es += 4) {
        const ss = xs[Es],
          ds = xs[Es + 1],
          qs = xs[Es + 2];
        if (!(ss * (ss >= 0 ? Ys : fs) + ds * (ds >= 0 ? Xs : Bs) + qs * (qs >= 0 ? rs : Gs) + xs[Es + 3] >= 0)) return !1
      }
      return !0
    }
    var Rj = xs(41003);
    class Sj {
      constructor(ss, ds) {
        var xs = ss.Dw;
        xs.GGs(new hs.c(xs));
        var fs = new Ms.e(rs);
        xs.lrs = fs, fs.blocks = [];
        var Bs, Gs = {},
          Xs = [];
        this.textPlanes = Xs, this.vrs = () => Bs.vrs(), this.Jfs = ss => {
          qs(fs, ss), Bs.Jfs(ss)
        }, this.SGs = (ds, xs, Ys) => {
          if (!ds.metadata) throw new Error("Mesh should have mesh.metadata property");
          if (!ds.metadata[jj.v] && !ds.metadata[jj.k]) {
            if (!xs) {
              var rs = fs.crs;
              if (ds.metadata[jj.F] && !ds.parent) {
                rs = Xs;
                var qs = ds.A_().Irs;
                ds.metadata[jj.I] = qs.center.length() + qs.radius, ds.QK = !0
              }
              return rs.push(ds), ds.metadata[jj.i] = rs, void(ds.metadata[jj.k] = !0)
            }
            var Ks = Math.floor(Ys[0] / Es),
              ws = Math.floor(Ys[1] / Es),
              Ls = Math.floor(Ys[2] / Es),
              Vs = Ks + "|" + ws + "|" + Ls,
              Fs = Gs[Vs];
            if (!Fs) {
              var is = [Ks * Es, ws * Es, Ls * Es],
                Os = [0, 0, 0];
              ss.lq.gJs(is, null, Os), Fs = Ns(Os, Es), fs.blocks.push(Fs), Gs[Vs] = Fs, Fs.Urs = Vs
            }
            Bs.SGs(ds, Ys), Bs.Wrs(Fs, ds), Fs.Trs = (Fs.Trs || 0) + 1, ds.metadata[jj.v] = Fs, ds.metadata[jj.o] = !0, ds.QK = !0
          }
        }, this.N_ = ss => {
          if (ss.metadata) {
            ss.metadata[jj.k] && ((0, sj.l)(ss.metadata[jj.i], ss), ss.metadata[jj.k] = !1), ss.metadata[jj.i] === Xs && (ss.QK = !1), ss.metadata[jj.i] = void 0, ss.metadata[jj.I] = void 0;
            var ds = ss.metadata[jj.v];
            ds && ds.entries && (ss.metadata[jj.o] && Bs.removeEntry(ds, ss), ds.Trs--, ds.Trs <= 0 && (delete Gs[ds.Urs], (0, sj.l)(fs.blocks, ds))), Bs.N_(ss), ss.metadata[jj.v] = null, ss.metadata[jj.o] = !1
          }
        }, this.axs = function(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (ss.metadata[jj.v]) {
            if (ss.metadata[jj.o] === ds) return;
            var xs = ss.metadata[jj.v];
            xs && xs.entries && (ds ? Bs.Wrs(xs, ss) : Bs.removeEntry(xs, ss)), ss.metadata[jj.o] = ds
          } else {
            if (ss.metadata[jj.k] === ds) return;
            var Gs = ss.metadata[jj.i] || fs.crs;
            ds ? Gs.push(ss) : (0, sj.l)(Gs, ss), ss.metadata[jj.k] = ds
          }
        };
        var rs = () => {},
          Es = ds * ss.lq.mE.bE,
          qs = (ss, ds) => {
            ss.blocks.forEach((ss => {
              ss.Lrs.yrs(ds), ss.wrs.yrs(ds), ss.Hrs.forEach((ss => ss.yrs(ds))), ss.blocks && qs(ss, ds)
            }))
          },
          Ns = (ss, ds) => {
            var xs = new Ys.kK(ss[0], ss[1], ss[2]),
              fs = new Ys.kK(ss[0] + ds, ss[1] + ds, ss[2] + ds);
            return new ts.e(xs, fs, void 0, void 0, void 0, rs)
          };
        Bs = uj(xs, fs, ss.lq, Ns, ((ss, ds) => {
          for (var xs = 0; xs < Xs.length; xs++) {
            var fs = Xs[xs];
            fs.isEnabled(!1) && ((0, Rj.d)(fs, ds) && Ds.c.prototype.push.call(ss, fs))
          }
        }))
      }
    }

    function bj(ss) {
      const {
        holderPosition: ds,
        holderRotation: xs,
        Vds: fs,
        fov: Bs,
        near: Gs,
        far: Ys
      } = ss.model.Lds, Xs = ss.fEs;
      Xs.position.Bfs(ds[0], ds[1], ds[2]), Xs.rotation.Bfs(xs[0], xs[1], xs[2]);
      const rs = ss.camera;
      rs.position.Bfs(fs[0], fs[1], fs[2]), rs.fov = Bs, rs.minZ = Gs, rs.maxZ = Ys
    }

    function Wj(ss) {
      const ds = ss.IK(),
        xs = ds,
        fs = xs._gl;
      if (!fs || xs.Fw < 2 || ds.bGs || fs.getParameter(fs.DEPTH_BITS) < 24) return !1;
      const Bs = ss._renderingManager,
        Gs = Bs.getRenderingGroup(-1),
        Ys = Bs.getRenderingGroup(0),
        Xs = Is.d.prototype.render;
      return Gs.render = function(ss, ds, xs, fs, Bs, Gs, rs, Es, qs) {
        (ss || Ys._empty) && Xs.call(this, ss, ds, xs, fs, Bs, Gs, rs, Es, qs)
      }, Ys.render = function(ss, xs, Bs, Ys) {
        let rs = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Es = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Ns = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          Ks = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          ws = arguments.length > 8 ? arguments[8] : void 0;
        ss ? Xs.call(this, ss, xs, Bs, Ys, rs, Es, Ns, Ks, ws) : (ds.setAlphaMode(qs.b.ALPHA_DISABLE), Xs.call(this, null, !1, !1, Ys, rs, Es, Ns, !1), Gs._empty || (fs.depthRange(1, 1), Xs.call(Gs, null, xs, Bs, Ys, rs, Es, Ns, Ks, ws), fs.depthRange(0, 1)), Xs.call(this, null, xs, Bs, Ys, !1, !1, !1, Ks, ws))
      }, !0
    }

    function cj(ss, ds) {
      return [ds, ns.f].map(((ds, xs) => {
        const fs = new Bs.d("light", Ys.kK.FromArray(ds), ss);
        return fs.diffuse = Gs.Color3.FromArray([1, 1, 1]), fs.specular = Gs.Color3.FromArray([1, 1, 1]), fs.intensity = ns.d[xs], fs
      }))
    }
    class Hj extends rs.e {
      constructor() {
        super(...arguments), this.heldTexture = null
      }
      get texture() {
        return this.heldTexture
      }
      set texture(ss) {
        var ds;
        this.heldTexture = ss, this.particleTexture = null !== (ds = null === ss || void 0 === ss ? void 0 : ss.mirror) && void 0 !== ds ? ds : null
      }
      isEmitting() {
        return this.isStarted() && !this._stopped
      }
      dispose() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        ss && (this.particleTexture = null, (0, Es.z)(this.heldTexture), this.heldTexture = null), super.dispose(ss, ds, xs)
      }
    }

    function vj(ss, ds, xs, fs) {
      return ds && !ds.failed ? ds.v_(xs, fs) : new Hj(xs, fs, ss)
    }
    const Uj = new WeakMap;

    function Tj(ss, ds, xs) {
      var fs;
      let Bs = null !== (fs = Uj.get(ss)) && void 0 !== fs ? fs : null;
      return !Bs && ss.IK().Fw >= 2 && (Bs = new Zs(ss, (ds => {
        console.error(`Particle programs failed in scene ${ss.uid}: ${ds}`)
      })), Uj.set(ss, Bs)), vj(ss, Bs, ds, xs)
    }
    const yj = fs.e.Zero();
    const Zj = {
      UBs: function(ss, ds) {
        return new As(ss, ds.i4, {
          preserveDrawingBuffer: ds.preserveDrawingBuffer,
          powerPreference: "high-performance",
          alpha: !1,
          stencil: !1
        })
      },
      GEs: function(ss, ds) {
        ! function(ss, ds, xs) {
          const fs = new ks.d(ss.engine);
          ss.Dw = fs, fs.detachControl(), fs.autoClear = !1, Qs.b.MIN_RENDERINGGROUPS = -1;
          for (let Gs = Qs.b.MIN_RENDERINGGROUPS; Gs <= 1; Gs++) fs.setRenderingOrder(Gs, Is.d.PainterSortCompare, Is.d.PainterSortCompare, Is.d.PainterSortCompare);
          fs.setRenderingAutoClearDepthStencil(0, !1), ms.e.Enabled = !1, ss.jEs = new Sj(ss, Math.round(ds.dEs)), ss.fEs = new os.d("camHolder", fs), ss.camera = new ls.c("camera", new Ys.kK(0, 0, 0), fs), ss.camera.parent = ss.fEs, bj(ss), (0, ns.j)(ss, ((ss, ds, xs) => (0, Ps.i)(ds, xs, ss.Dw))), fs.clearColor = Gs.b.FromArray(ds.clearColor), fs.ambientColor = Gs.Color3.FromArray(ds.ambientColor);
          const Bs = xs(fs, ds.BEs);
          fs.onNewLightAddedObservable.add((ss => {
            Bs.some((ds => ds === ss)) || console.error(`Light "${ss.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
          })), fs.skipPointerMovePicking = !0
        }(ss, ds, cj), Wj(ss.Dw)
      },
      xEs: bj,
      setBabylonFog: function(ss, ds, xs, fs) {
        const Bs = ss.Dw;
        Bs.fogMode = 3, Bs.fogStart = ds, Bs.fogEnd = xs, Bs.fogColor.set(fs[0], fs[1], fs[2])
      },
      XEs: function(ss, ds, xs) {
        return ss.engine.Fw >= 2 && !ss.rEs && (ss.rEs = new Zs(ss.Dw, ss.EEs)), vj(ss.Dw, ss.rEs, ds, xs)
      },
      NEs: function(ss, ds) {
        ss.Dw.pU.forEach((xs => {
          if (xs instanceof Ts) return void xs.Jfs(ds, ss.lq.fN);
          const fs = xs;
          if (fs.emitter.getConnectedParticleSystems)
            for (const ss of fs._particles) ss.position.set(ss.position.x - ds[0], ss.position.y - ds[1], ss.position.z - ds[2]);
          else {
            if (!fs.worldOffset) throw new Error("Particle system has no world offset");
            fs.worldOffset.x = -ss.lq.fN[0], fs.worldOffset.y = -ss.lq.fN[1], fs.worldOffset.z = -ss.lq.fN[2]
          }
        }))
      },
      linesFromArrays: function(ss, ds, xs) {
        const fs = new Xs.b(ds, ss.Dw, null, void 0, void 0, !1);
        return (0, Ps.f)(ds, xs, ss.Dw, fs), fs
      },
      sL: Vj,
      qEs: function(ss, ds) {
        return yj.origin.Xk(ds.origin), yj.direction.Xk(ds.direction), yj.length = ds.length, yj.epsilon = ds.epsilon, yj.qEs(ss, !1, void 0, !1, void 0, !0).pickedPoint
      }
    }
  },
  44855: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Is,
      g: () => ps,
      i: () => hs
    });
    var fs = xs(43983),
      Bs = xs(44862),
      Gs = xs(44909),
      Ys = xs(44870),
      Xs = xs(41064),
      rs = xs(41070),
      Es = xs(41073),
      qs = xs(41079),
      Ns = xs(40478),
      Ks = xs(40445),
      ws = xs(40451),
      Ls = xs(44879),
      Vs = xs(40418),
      Fs = xs(40434),
      is = xs(40406);

    function Os(ss, ds) {
      return Object.assign((function(ss, xs, fs, Bs) {
        return ds(this.featureState, ss, xs, fs, Bs)
      }), {
        FE: ss
      })
    }

    function ps(ss) {
      const ds = class extends Ls.e {
          constructor(ds, xs) {
            const fs = (0, Fs.jb)(ds),
              Bs = fs && (0, Fs.C)(fs, ss.name);
            for (var Gs = arguments.length, Ys = new Array(Gs > 2 ? Gs - 2 : 0), Xs = 2; Xs < Gs; Xs++) Ys[Xs - 2] = arguments[Xs];
            super(ds, ss.name, ss.priority, Bs ? Bs.defines : ss.defines(...Ys), !1), this.featureState = void 0, this.featureState = xs, this._pluginManager._addPlugin(this), this._enable(!0), (0, Fs.D)(this._material, ss, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return ss.className
          }
          isCompatible(ss) {
            return ss === is.c.GLSL || ss === is.c.WGSL
          }
        },
        xs = (0, Vs.g)(ss);
      for (const [fs, Bs] of Object.entries(Vs.b)) {
        const Gs = ss[fs];
        if (Gs) {
          const ss = xs[fs];
          Object.defineProperty(ds.prototype, Bs, {
            value: Os(Gs, ss),
            writable: !0,
            configurable: !0
          })
        }
      }
      return ds
    }
    class us extends(ps(Xs.c)) {}
    var gs = xs(43550),
      es = xs(44883),
      Rs = xs(44891);

    function Ss(ss, ds, xs) {
      return (0, Rs.i)(xs, ds.urls, (() => async function(ss, ds, xs) {
        const {
          width: fs
        } = ss[0].getSize(), Bs = ss.map(((ss, xs) => {
          var Bs;
          const Gs = Math.round(ss.getSize().height / fs),
            Ys = null === ds || void 0 === ds ? void 0 : ds[xs];
          return {
            pixels: Ys && Ys.byteLength === fs * fs * Gs * 4 ? Ys : null !== (Bs = bs.get(ss.getInternalTexture())) && void 0 !== Bs ? Bs : ss._readPixelsSync(),
            layers: Gs
          }
        })), Gs = Math.min(xs.IK().getCaps().texture2DArrayMaxLayerCount, 256), Xs = (0, Rs.e)(Bs, fs, Gs).map((ss => {
          let {
            pixels: ds,
            layers: Bs
          } = ss;
          return {
            atlas: new es.d(ds, fs, fs, Bs, gs.b.TEXTUREFORMAT_RGBA, xs, !0, !1, Ys.e.NEAREST_NEAREST_MIPLINEAR),
            layers: Bs
          }
        }));
        return ss.forEach(((ss, ds) => {
          const fs = ss.getInternalTexture();
          bs.has(fs) || (! function(ss, ds) {
            const xs = ds.createRawTexture(new Uint8Array(4), 1, 1, gs.b.TEXTUREFORMAT_RGBA, !1, !1, Ys.e.NEAREST_SAMPLINGMODE);
            ss._hardwareTexture.release(), ds.unbindAllTextures(), xs._swapAndDie(ss, !1)
          }(fs, xs.IK()), bs.set(fs, Bs[ds].pixels))
        })), Xs
      }(ss, ds.pixels, xs)))
    }
    const bs = new WeakMap;
    var Ws = xs(41083);
    class cs extends(ps(rs.k)) {
      constructor(ss, ds) {
        super(ss, ds), this.loaded = new Set, this.mirrors = void 0, this.mirrors = ds.textures.map((ss => ss.mirror)), ds.useWebGL2 && !ds.imagesPerAtlas.length && ds.textureAtlases.splice(0, ds.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((ss, ds) => {
          ss.onLoadObservable.add((ss => {
            this.setTextureArrayData(ss, ds).catch((ss => {
              console.error(`Failed to build the texture arrays, at atlas ${ds}`, ss)
            }))
          }))
        })), (0, Ws.p)(ds, ss.shaderLanguage)
      }
      async setTextureArrayData(ss, ds) {
        const xs = this.featureState,
          {
            width: fs,
            height: Bs
          } = ss.getSize(),
          Gs = this._material.shaderLanguage;
        if (!xs.useWebGL2) return void(0, Ws.i)(this._material, xs, ds, fs, Math.round(Bs / fs), Gs);
        if (this.loaded.add(ds), this.loaded.size < this.mirrors.length) return;
        const Ys = await Ss(this.mirrors, xs.sources, this._material.x_());
        (0, Ws.e)(this._material, xs, Ys, fs, Gs)
      }
    }
    var Hs = xs(44897),
      vs = xs(44038),
      Us = xs(40271),
      Ts = xs(44904),
      ys = xs(44152),
      Zs = xs(44023),
      Cs = xs(44827),
      As = xs(40704),
      zs = xs(44906);
    class as extends Hs.d {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const ls = {
      Mesh: Ts.e,
      TransformNode: Cs.d,
      qE: Hs.d,
      VertexBuffer: Hs.f,
      BoundingInfo: vs.e,
      kK: Us.kK,
      ArenaBuffer: as,
      SubMesh: Zs.c,
      VertexData: ys.d,
      MirroredGeometry: zs.b,
      meshFromArrays: zs.f,
      plainMeshFromArrays: zs.i
    };
    (0, As.i)(ls);
    var os = xs(40527);
    class ms extends(ps(qs.f)) {
      constructor(ss, ds) {
        if (super(ss, ds), ss instanceof fs.StandardMaterial && ds.dirLightCount > 0) {
          const ds = ss,
            xs = ds._blockDirtyMechanism;
          ds._blockDirtyMechanism = !0, ss.disableLighting = !0, ds._blockDirtyMechanism = xs;
          const fs = (0, Fs.jb)(ss);
          fs && (fs.disableLighting = !0, (0, Fs.hb)(fs))
        }(0, os.f)(ss)
      }
      dispose(ss) {
        (0, os.h)(this._material), super.dispose(ss)
      }
    }

    function Is(ss, ds) {
      if (!(ds instanceof fs.StandardMaterial) || ds.specularTexture) return;
      const {
        r: xs,
        g: Bs,
        b: Gs
      } = ds.specularColor;
      0 === xs && 0 === Bs && 0 === Gs && (ss.SPECULARTERM = !1)
    }(0, qs.d)({
      disableUnusedSpecularTerm: Is
    });
    var Qs = xs(40455),
      ks = xs(40715);
    const Ps = new RegExp(`^#define ${Es.d}\\s*$`, "m");
    class ns extends(ps(Es.i)) {
      constructor(ss, ds) {
        super(ss, ds), this.UK = !1, ds.ditherOnlyWhileFading && (ks.e.add(ss), this.prewarmDitherTwins(ss))
      }
      prewarmDitherTwins(ss) {
        const ds = new WeakSet;
        ss.onEffectCreatedObservable.add((xs => {
          let {
            effect: fs,
            subMesh: Bs
          } = xs;
          if (this.featureState.prewarmingDither || ds.has(fs)) return;
          ds.add(fs);
          const Gs = null === Bs || void 0 === Bs ? void 0 : Bs.getMesh();
          Gs && !Ps.test(fs.defines) && ss.x_().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(Gs) || ds.delete(fs)
          }))
        }))
      }
      prewarmDither(ss) {
        if (this.UK || ss.vy()) return !1;
        const ds = new Zs.c(0, 0, 0, 0, 0, ss, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(ss, ds)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== ds.effect
      }
      dispose(ss) {
        this.UK = !0, super.dispose(ss)
      }
    }
    class Ms extends(ps(Ns.b)) {}
    const ts = new Map;

    function hs(ss, ds) {
      ts.set(ss, ds)
    }
    hs(Xs.c, us), hs(rs.k, cs), hs(Es.i, ns), hs(qs.f, ms), hs(Ns.b, Ms), (0, Ks.c)({
      create: (ss, ds) => {
        const xs = new fs.StandardMaterial(ss.name, ds);
        return (0, Qs.j)(ss, xs), xs.detailMap._pluginDefineNames
      },
      write: (ss, ds, xs) => {
        (0, Qs.K)(ss.mirror, ds, xs)
      },
      addFeature: (ss, ds, xs) => {
        const fs = ts.get(ds.feature);
        if (!fs) throw new Error(`${ds.feature.name} has no plugin class (registerPluginClass)`);
        new fs(ss.mirror, ds.state, ...xs)
      },
      texture: (ss, ds, xs) => {
        let {
          url: fs,
          noMipmap: Bs,
          invertY: Gs,
          samplingMode: Xs,
          data: rs,
          sets: Es
        } = xs;
        if (!rs) {
          const xs = new Ys.e(fs, ds, Bs, Gs, Xs);
          return Object.assign(xs, Es), void(0, ws.H)(ss, xs)
        }
        const qs = {},
          Ns = new Promise(((ss, ds) => {
            qs.onLoad = ss, qs.onError = (ss, xs) => {
              ds(new Error(`${rs.context}: ${(null===xs||void 0===xs?void 0:xs.message)||ss||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: Ks,
            bytes: Ls,
            label: Vs
          } = rs,
          Fs = {
            noMipmap: Bs,
            invertY: !1,
            samplingMode: Xs,
            ...qs,
            mimeType: Ks,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          is = new Ys.e(null, ds, Fs);
        Qs.l.set(is, Ns), Object.assign(is, Es), is.updateURL(fs, Ls);
        const Os = is.getInternalTexture();
        Os && (Os.label = Vs), ss.uvSet = is.coordinatesIndex, ss.matrix.set((0, Qs.F)(is)), (0, ws.H)(ss, is)
      },
      cube: (ss, ds, xs) => {
        let {
          rootUrl: fs,
          files: Gs,
          noMipmap: Xs,
          luminance: rs
        } = xs;
        const {
          samplingMode: Es
        } = ss.sampler, qs = Es === (0, ws.v)(Xs) ? null : () => {
          (0, Qs.B)(Ns, Es)
        }, Ns = new Bs.b(fs, ds, null, Xs, Gs, qs, null, (0, ws.u)(rs));
        Ns.coordinatesMode = Ys.e.SKYBOX_MODE, (0, ws.H)(ss, Ns)
      },
      canvas: (ss, ds, xs) => {
        let {
          width: fs,
          height: Bs,
          mipmaps: Xs,
          samplingMode: rs,
          hasAlpha: Es = !1,
          wrap: qs = Ys.e.CLAMP_ADDRESSMODE
        } = xs;
        const Ns = new Gs.b(ds, {
          width: fs,
          height: Bs
        }, ss, Xs, rs);
        Ns.hasAlpha = Es, Ns.wrapU = qs, Ns.wrapV = qs;
        const Ks = (0, Qs.q)(Ns);
        return (0, Qs.u)(Ks, Ns), Ks
      }
    })
  },
  44906: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => qs,
      f: () => Ns,
      i: () => Ks
    });
    var fs = xs(44897),
      Bs = xs(43784),
      Gs = xs(44038),
      Ys = xs(44161),
      Xs = xs(44904),
      rs = xs(44152),
      Es = xs(40569);
    class qs extends Ys.e {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (ss, ds) => {
          this.releaseUnlessInstanced(ds)
        }, this.onLinked = null
      }
      link(ss) {
        var ds;
        (0, Es.m)(ss), this.model = ss, null === (ds = this.onLinked) || void 0 === ds || ds.call(this, ss)
      }
      relink() {
        this.release();
        const ss = [];
        for (const Bs of Object.values(this._vertexBuffers))
          if (!Bs.getIsInstanced()) {
            const {
              byteOffset: ds,
              byteStride: xs,
              type: fs,
              normalized: Gs
            } = Bs;
            ss.push({
              kind: Bs.getKind(),
              data: Bs.getData(),
              offset: ds,
              stride: xs,
              components: Bs.getSize(),
              glType: fs,
              isNormalized: Gs
            })
          } const ds = this._indices.length ? this._indices : null,
          {
            minimum: xs,
            maximum: fs
          } = this.extend;
        this.link(new Es.f(ss, ds, this.getTotalVertices(), new Float64Array(xs.cGs()), new Float64Array(fs.cGs())))
      }
      copy(ss) {
        if (!this.model) return super.copy(ss);
        const ds = new qs(ss, this.x_()),
          xs = this.HGs(void 0, !0);
        xs && ds.setIndices(xs);
        let Ys = !1;
        for (const Gs in this._vertexBuffers) {
          const ss = this._vertexBuffers[Gs],
            xs = ss.getData();
          if (!xs) continue;
          const Xs = ss.getSize(),
            {
              type: rs,
              byteOffset: Es,
              byteStride: qs,
              normalized: Ns
            } = ss;
          Ys ||= ss.isUpdatable();
          const Ks = ss.getIsInstanced() ? (xs instanceof Array ? 4 * xs.length : xs.byteLength) / qs : this.getTotalVertices(),
            ws = (0, Bs.u)(xs, Xs, rs, Es, qs, Ks, !0),
            Ls = {
              updatable: ss.isUpdatable(),
              stride: Xs,
              type: rs,
              normalized: Ns,
              takeBufferOwnership: !0,
              instanced: ss.getIsInstanced()
            };
          ds.setVerticesBuffer(new fs.f(this.IK(), ws, Gs, Ls), Ks)
        }
        return ds._updatable = Ys, ds._boundingInfo = new Gs.e(this.extend.minimum, this.extend.maximum), ds.relink(), ds
      }
      static mergeMeshes(ss, ds, xs, fs, Bs, Gs) {
        const rs = ss[0].x_(),
          Es = new Xs.e(ss[0].name + "_merged", rs),
          Ns = new qs(Ys.e.RandomId(), rs, void 0, !1, Es);
        try {
          if (!Xs.e.MergeMeshes(ss, ds, xs, Es, Bs, Gs)) return Es.dispose(), null
        } catch (Ks) {
          throw Es.dispose(), Ks
        }
        return Ns.relink(), Es
      }
      removeVerticesData(ss) {
        this.releaseUnlessInstanced(ss), super.removeVerticesData(ss)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(ss) {
        var ds;
        ss && null !== (ds = this.getVertexBuffer(ss)) && void 0 !== ds && ds.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, Es.u)(this.model), this.model = null)
      }
    }

    function Ns(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Xs.e(ss, xs);
      const Bs = (0, Es.j)(ds),
        {
          positions: Gs,
          normals: Ns,
          uvs: Ks,
          indices: ws,
          named: Ls = {}
        } = ds,
        Vs = new rs.d;
      Vs.positions = Gs, Vs.normals = null !== Ns && void 0 !== Ns ? Ns : null, Vs.uvs = null !== Ks && void 0 !== Ks ? Ks : null, Vs.indices = ws;
      const Fs = new qs(Ys.e.RandomId(), xs, Vs, !1, fs);
      for (const {
          kind: Ys,
          components: Xs
        }
        of Bs.vertexAttributes) Ys in Ls && fs.setVerticesData(Ys, Ls[Ys], !1, Xs);
      return Fs.link(Bs), fs
    }

    function Ks(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Bs = new Xs.e(ss, xs),
        {
          positions: Gs,
          normals: Ys,
          uvs: Es,
          indices: qs
        } = ds;
      return Object.assign(new rs.d, {
        positions: Gs,
        normals: Ys,
        uvs: Es,
        indices: qs
      }).applyToMesh(Bs, fs), Bs
    }
  },
  42029: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => fs,
      d: () => Ys,
      h: () => Gs,
      i: () => Bs,
      k: () => Xs,
      l: () => Es,
      p: () => qs,
      q: () => rs
    });
    const fs = 16,
      Bs = 256,
      Gs = {
        position: 0,
        time: 3,
        direction: 4,
        lifeTime: 7,
        size: 8,
        seed: 9,
        colour: 12
      },
      Ys = 16,
      Xs = 256,
      rs = {
        gravity: 0,
        colorCount: 3,
        colorDead: 4,
        velocityCount: 8,
        remapCount: 9,
        ramp: 10,
        colorPositions: 12,
        color1: 12 + fs,
        color2: 12 + 5 * fs,
        RL: 12 + 9 * fs,
        remap: 12 + 13 * fs
      },
      Es = 12 + 17 * fs,
      qs = [rs.colorCount, rs.velocityCount, rs.remapCount, rs.ramp]
  },
  42027: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Fs,
      h: () => ps
    });
    var fs = xs(40301),
      Bs = xs(40271),
      Gs = xs(40451),
      Ys = xs(42029);
    class Xs {
      constructor(ss) {
        this.capacity = ss, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
        const ds = Math.max(1, ss);
        this.records = new Float32Array(ds * Ys.d), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(ds).fill(-1 / 0)
      }
      restart() {
        this.cursor = 0, this.highWater = 0
      }
      clear() {
        this.deaths.fill(-1 / 0), this.restart(), this.uploadFrom = -1, this.wrapTo = 0
      }
      freeSlot(ss) {
        const ds = this.capacity;
        for (let xs = 0; xs < ds; xs++) {
          const xs = this.cursor;
          if (this.cursor = xs + 1 === ds ? 0 : xs + 1, this.deaths[xs] <= ss) return xs
        }
        return -1
      }
      written(ss, ds) {
        this.deaths[ss] = ds, ss >= this.highWater && (this.highWater = ss + 1), this.uploadFrom < 0 ? (this.uploadFrom = ss, this.uploadTo = ss + 1) : ss >= this.uploadFrom && 0 === this.wrapTo ? this.uploadTo = Math.max(this.uploadTo, ss + 1) : this.wrapTo = Math.max(this.wrapTo, ss + 1)
      }
      shiftTimes(ss) {
        const ds = this.records,
          xs = this.highWater * Ys.d;
        for (let fs = Ys.h.time; fs < xs; fs += Ys.d) ds[fs] -= ss;
        this.highWater > 0 && (this.uploadFrom = 0, this.uploadTo = this.highWater, this.wrapTo = 0)
      }
      takeUploads(ss) {
        this.uploadFrom >= 0 && (ss(this.uploadFrom, this.uploadTo), this.wrapTo > 0 && ss(0, this.wrapTo)), this.uploadFrom = -1, this.wrapTo = 0
      }
      liveCount(ss) {
        let ds = 0;
        for (let xs = 0; xs < this.highWater; xs++) this.deaths[xs] > ss && ds++;
        return ds
      }
      drawCount() {
        return this.highWater
      }
      drawStart() {
        return this.cursor < this.highWater ? this.cursor : 0
      }
    }
    var rs = xs(40387),
      Es = xs(42036),
      qs = xs(42044),
      Ns = xs(42047);
    class Ks {
      constructor() {
        this.particleEmitterType = new qs.c, this.texture = null, this.blendMode = Ns.c, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = .01, this.gravity = Bs.kK.Zero(), this.worldOffset = new Bs.kK(0, 0, 0), this.color1 = new rs.b(1, 1, 1, 1), this.color2 = new rs.b(1, 1, 1, 1), this.colorDead = new rs.b(0, 0, 0, 1), this.useRampGradients = !1, this.disposeOnStop = !1, this.colorGradients = null, this.velocityGradients = null, this.colorRemapGradients = null, this.rampGradients = null
      }
      get direction1() {
        var ss;
        return null !== (ss = ws(this).direction1) && void 0 !== ss ? ss : Bs.kK.Zero()
      }
      set direction1(ss) {
        const ds = ws(this);
        ds.direction1 && (ds.direction1 = ss)
      }
      get direction2() {
        var ss;
        return null !== (ss = ws(this).direction2) && void 0 !== ss ? ss : Bs.kK.Zero()
      }
      set direction2(ss) {
        const ds = ws(this);
        ds.direction2 && (ds.direction2 = ss)
      }
      get minEmitBox() {
        var ss;
        return null !== (ss = ws(this).minEmitBox) && void 0 !== ss ? ss : Bs.kK.Zero()
      }
      set minEmitBox(ss) {
        const ds = ws(this);
        ds.minEmitBox && (ds.minEmitBox = ss)
      }
      get maxEmitBox() {
        var ss;
        return null !== (ss = ws(this).maxEmitBox) && void 0 !== ss ? ss : Bs.kK.Zero()
      }
      set maxEmitBox(ss) {
        const ds = ws(this);
        ds.maxEmitBox && (ds.maxEmitBox = ss)
      }
      createBoxEmitter(ss, ds, xs, fs) {
        const Bs = new qs.c;
        return this.particleEmitterType = Bs, Bs.direction1 = ss, Bs.direction2 = ds, Bs.minEmitBox = xs, Bs.maxEmitBox = fs, Bs
      }
      addColorGradient(ss, ds, xs) {
        return this.colorGradients ??= [], this.colorGradients.push(new Es.c(ss, ds, xs)), this.colorGradients.sort(Ls), this
      }
      removeColorGradient(ss) {
        return Vs(this.colorGradients, ss), this
      }
      getColorGradients() {
        return this.colorGradients
      }
      addVelocityGradient(ss, ds, xs) {
        return this.velocityGradients ??= [], this.velocityGradients.push(new Es.g(ss, ds, xs)), this.velocityGradients.sort(Ls), this
      }
      getVelocityGradients() {
        return this.velocityGradients
      }
      addColorRemapGradient(ss, ds, xs) {
        return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new Es.g(ss, ds, xs)), this.colorRemapGradients.sort(Ls), this
      }
      getColorRemapGradients() {
        return this.colorRemapGradients
      }
      addRampGradient(ss, ds) {
        return this.rampGradients ??= [], this.rampGradients.push(new Es.e(ss, ds)), this.rampGradients.sort(Ls), this
      }
      removeRampGradient(ss) {
        return Vs(this.rampGradients, ss), this
      }
      getRampGradients() {
        return this.rampGradients
      }
    }

    function ws(ss) {
      return ss.particleEmitterType
    }

    function Ls(ss, ds) {
      return ss.gradient < ds.gradient ? -1 : ss.gradient > ds.gradient ? 1 : 0
    }

    function Vs(ss, ds) {
      const xs = ss ? ss.findIndex((ss => ss.gradient === ds)) : -1;
      xs >= 0 && ss.splice(xs, 1)
    }
    class Fs extends Ks {
      constructor(ss, ds, xs) {
        super(), this.name = ss, this.host = xs, this.onDispose = is, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = Bs.kK.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 / 0, this.newPartsExcess = 0, this.started = !1, this.stopped = !1, this.alive = !1, this.UK = !1, this.emitterMatrix = new Bs.Matrix, this.inverseEmitterMatrix = new Bs.Matrix, this.spawned = {
          position: new Bs.kK,
          direction: new Bs.kK
        }, this.ring = new Xs(ds)
      }
      get emitter() {
        return this.emitterValue
      }
      set emitter(ss) {
        var ds;
        null === (ds = this.emitterDisposed) || void 0 === ds || ds.remove(), this.emitterDisposed = null, this.emitterValue = ss, ss && us(ss) && (this.emitterDisposed = ss.f_.add((() => {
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
        return !this.UK && null !== this.emitterValue && this.host.canDraw(this)
      }
      dispose() {
        var ss;
        let ds = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this.UK || (this.UK = !0, null === (ss = this.emitterDisposed) || void 0 === ss || ss.remove(), this.emitterDisposed = null, ds && ((0, Gs.z)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
      }
      reset() {
        this.liveUntil = -1 / 0, this.alive = !1, this.ring.clear()
      }
      getActiveCount() {
        return this.ring.liveCount(this.time)
      }
      animateIfActive(ss) {
        const ds = this.emitter;
        return !!ds && !(us(ds) && !ds.isEnabled()) && this.animate(ss)
      }
      animate(ss) {
        if (!this.started) return !1;
        if (!this.isReady()) return this.endIfSpent(), !1;
        const ds = this.updateSpeed * ss;
        let xs;
        return this.manualEmitCount > -1 ? (xs = this.manualEmitCount, this.newPartsExcess = 0, this.manualEmitCount = 0) : (xs = this.emitRate * ds | 0, this.newPartsExcess += this.emitRate * ds - xs), this.newPartsExcess > 1 && (xs += this.newPartsExcess | 0, this.newPartsExcess -= this.newPartsExcess | 0), this.stopped && (xs = 0), this.alive = this.liveUntil > this.time, this.time += ds, this.time - this.epoch > 4096 && (this.ring.shiftTimes(this.time - this.epoch), this.epoch = this.time), xs > 0 && this.spawn(xs), !(this.stopped && !this.alive && this.end()) && (0 === this.manualEmitCount && this.disposeOnStop && (this.stopped = !0), !0)
      }
      endIfSpent() {
        this.started && this.stopped && !this.UK && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
      }
      end() {
        var ss;
        return this.started = !1, null === (ss = this.onAnimationEnd) || void 0 === ss || ss.call(this), !!this.UK || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
      }
      hasLiveParticles() {
        return this.liveUntil > this.time
      }
      drawOffset(ss, ds) {
        ss[ds] = this.anchor[0] + this.shift[0] + this.worldOffset.x, ss[ds + 1] = this.anchor[1] + this.shift[1] + this.worldOffset.y, ss[ds + 2] = this.anchor[2] + this.shift[2] + this.worldOffset.z
      }
      drawTime() {
        return this.time - this.epoch
      }
      Jfs(ss, ds) {
        this.emitterValue && us(this.emitterValue) ? (this.shift[0] -= ss[0], this.shift[1] -= ss[1], this.shift[2] -= ss[2]) : this.worldOffset.set(-ds[0], -ds[1], -ds[2])
      }
      spawn(ss) {
        var ds, xs;
        const Gs = this.emitterValue,
          Xs = us(Gs) ? Gs.getWorldMatrix() : Bs.Matrix.TranslationToRef(Gs.x, Gs.y, Gs.z, this.emitterMatrix);
        Xs.invertToRef(this.inverseEmitterMatrix);
        const {
          position: rs,
          direction: Es
        } = this.spawned, qs = this.spawned, Ns = this.ring, Ks = this.liveUntil <= this.time;
        Ks && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, Ns.restart());
        const {
          records: ws,
          recordBits: Ls
        } = Ns, Vs = Ys.h, Fs = null === (ds = this.getColorGradients()) || void 0 === ds ? void 0 : ds[0], is = Fs ? Fs.color1 : this.color1, Os = Fs ? null !== (xs = Fs.color2) && void 0 !== xs ? xs : Fs.color1 : this.color2;
        for (let Bs = 0; Bs < ss; Bs++) {
          const ss = Ns.freeSlot(this.time);
          if (ss < 0) break;
          const ds = (0, fs.RandomRange)(this.minLifeTime, this.maxLifeTime),
            xs = (0, fs.RandomRange)(this.minEmitPower, this.maxEmitPower);
          this.particleEmitterType.startPositionFunction(Xs, rs, qs, !1), this.particleEmitterType.startDirectionFunction(Xs, Es, qs, !1, this.inverseEmitterMatrix), 0 === xs ? Es.set(0, 0, 0) : Es.scaleInPlace(xs);
          const Gs = (0, fs.RandomRange)(this.minSize, this.maxSize);
          Ks && 0 === Bs && (this.anchor[0] = rs.x, this.anchor[1] = rs.y, this.anchor[2] = rs.z);
          const Fs = ss * Ys.d;
          ws[Fs + Vs.position] = rs.x - this.anchor[0] - this.shift[0], ws[Fs + Vs.position + 1] = rs.y - this.anchor[1] - this.shift[1], ws[Fs + Vs.position + 2] = rs.z - this.anchor[2] - this.shift[2], ws[Fs + Vs.time] = this.time - this.epoch, ws[Fs + Vs.direction] = Es.x, ws[Fs + Vs.direction + 1] = Es.y, ws[Fs + Vs.direction + 2] = Es.z, ws[Fs + Vs.lifeTime] = ds, ws[Fs + Vs.size] = Gs, Ls[Fs + Vs.seed] = 4294967296 * Math.random() >>> 0;
          const ps = Math.random();
          ws[Fs + Vs.colour] = is.r + (Os.r - is.r) * ps, ws[Fs + Vs.colour + 1] = is.g + (Os.g - is.g) * ps, ws[Fs + Vs.colour + 2] = is.b + (Os.b - is.b) * ps, ws[Fs + Vs.colour + 3] = is.a + (Os.a - is.a) * ps;
          const us = this.time + ds;
          us > this.liveUntil && (this.liveUntil = us), Ns.written(ss, us)
        }
      }
    }

    function is() {}
    const Os = 5;

    function ps(ss, ds) {
      const xs = [];
      let fs = 0;
      for (const Bs of ss) Bs.isReady() || (fs++, xs.length < Os && xs.push(`${ds} particle system ${Bs.name}`));
      return fs > xs.length && xs.push(`${fs-xs.length} more ${ds} particle systems`), xs
    }

    function us(ss) {
      return void 0 !== ss.position
    }
  },
  56509: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Fs,
      g: () => Xs,
      h: () => Ys,
      l: () => Es
    });
    var fs = xs(40387),
      Bs = xs(42036),
      Gs = xs(42029);

    function Ys(ss, ds, xs, fs) {
      const Bs = Gs.q;
      ds.fill(0), ss.gravity.toArray(ds, Bs.gravity), ss.colorDead.toArray(ds, Bs.colorDead), xs[Bs.ramp] = ss.useRampGradients ? 1 : 0;
      const Ys = ss.getColorGradients(),
        Xs = Ks(ss, Ys, "colour", fs);
      xs[Bs.colorCount] = Xs;
      for (let Gs = 0; Gs < Xs; Gs++) {
        var rs;
        const ss = Ys[ws(Ys, Gs)];
        ds[Bs.colorPositions + Gs] = ss.gradient, ss.color1.toArray(ds, Bs.color1 + 4 * Gs), (null !== (rs = ss.color2) && void 0 !== rs ? rs : ss.color1).toArray(ds, Bs.color2 + 4 * Gs)
      }
      const Es = ss.getVelocityGradients(),
        qs = Ks(ss, Es, "RL", fs);
      xs[Bs.velocityCount] = qs;
      for (let Gs = 0; Gs < qs; Gs++) Os(ds, Bs.RL + 4 * Gs, Es[ws(Es, Gs)]);
      const Ns = ss.useRampGradients ? ss.getColorRemapGradients() : null,
        Ls = Ks(ss, Ns, "colour remap", fs);
      xs[Bs.remapCount] = Ls;
      for (let Gs = 0; Gs < Ls; Gs++) Os(ds, Bs.remap + 4 * Gs, Ns[ws(Ns, Gs)])
    }

    function Xs() {
      return {
        key: [],
        texels: new Uint8Array(4 * Gs.i)
      }
    }
    const rs = [];

    function Es(ss, ds) {
      return qs(ss, rs), !is(rs, ds.key) && (ds.key.length = 0, ds.key.push(...rs), ds.key.length > 0 && function(ss, ds) {
        for (let xs = 0; xs < Gs.i; xs++) Bs.i.GetCurrentGradient(xs / Gs.i, ss, ((ss, ds, xs) => {
          fs.Color3.LerpToRef(ss.color, ds.color, xs, Ns)
        })), ds[4 * xs] = 255 * Ns.r, ds[4 * xs + 1] = 255 * Ns.g, ds[4 * xs + 2] = 255 * Ns.b, ds[4 * xs + 3] = 255
      }(ss.getRampGradients(), ds.texels), !0)
    }

    function qs(ss, ds) {
      ds.length = 0;
      const xs = ss.useRampGradients ? ss.getRampGradients() : null;
      if (null !== xs && void 0 !== xs && xs.length) {
        ds.push(xs.length);
        for (const ss of xs) ds.push(ss.gradient, ss.color.r, ss.color.g, ss.color.b)
      }
    }
    const Ns = new fs.Color3;

    function Ks(ss, ds, xs, fs) {
      return ds ? ds.length > Gs.b ? (fs(`particleStops:${xs}`, `GPU particles use the first 2 and last ${Gs.b-2} of more than ${Gs.b} ${xs} gradient stops (${ss.name})`), Gs.b) : ds.length : 0
    }

    function ws(ss, ds) {
      return ds < 2 || ss.length <= Gs.b ? ds : ss.length - Gs.b + ds
    }
    const Ls = new Float32Array(Gs.l),
      Vs = new Uint32Array(Ls.buffer);

    function Fs(ss, ds, xs) {
      return Ys(ss, Ls, Vs, xs), ds && is(Vs, ds) ? null : Vs.slice()
    }

    function is(ss, ds) {
      if (ss.length !== ds.length) return !1;
      for (let xs = 0; xs < ss.length; xs++)
        if (ss[xs] !== ds[xs]) return !1;
      return !0
    }

    function Os(ss, ds, xs) {
      var fs;
      ss[ds] = xs.gradient, ss[ds + 1] = xs.factor1, ss[ds + 2] = null !== (fs = xs.factor2) && void 0 !== fs ? fs : xs.factor1
    }
  },
  44891: (ss, ds, xs) => {
    function fs(ss, ds, xs) {
      const fs = ds * ds * 4,
        Bs = ss[0].layers,
        Gs = Bs * (ss.length - 1) + ss[ss.length - 1].layers,
        Ys = new Uint8Array(Gs * fs);
      ss.forEach(((ds, xs) => {
        const Gs = xs + 1 < ss.length ? Math.min(ds.layers, Bs) : ds.layers;
        Ys.set(new Uint8Array(ds.pixels.buffer, ds.pixels.byteOffset, Gs * fs), xs * Bs * fs)
      }));
      const Xs = Math.max(1, Math.min(Gs, xs || Gs));
      if (Xs === Gs) return [{
        pixels: Ys,
        layers: Gs
      }];
      const rs = [];
      for (let Es = 0; Es < Gs; Es += Xs) {
        const ss = Math.min(Gs, Es + Xs);
        rs.push({
          pixels: Ys.slice(Es * fs, ss * fs),
          layers: ss - Es
        })
      }
      return rs
    }
    xs.d(ds, {
      e: () => fs,
      i: () => Gs
    });
    const Bs = new WeakMap;

    function Gs(ss, ds, xs) {
      var fs, Gs;
      const Ys = null !== (fs = Bs.get(ss)) && void 0 !== fs ? fs : new Map;
      Bs.set(ss, Ys);
      const Xs = null !== (Gs = Ys.get(ds[0])) && void 0 !== Gs ? Gs : [];
      Ys.set(ds[0], Xs);
      const rs = Xs.find((ss => ss.urls.length === ds.length && ss.urls.every(((ss, xs) => ss === ds[xs]))));
      if (rs) return rs.built;
      const Es = {
        urls: [...ds],
        built: xs()
      };
      return Xs.push(Es), Es.built.catch((() => {
        Xs.splice(Xs.indexOf(Es), 1)
      })), Es.built
    }
  },
  42047: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs,
      c: () => Bs,
      g: () => rs,
      h: () => Ns
    });
    var fs = xs(40380);
    const Bs = 0,
      Gs = 3,
      Ys = 4,
      Xs = new Map([
        [Bs, fs.b.ALPHA_ONEONE],
        [1, fs.b.ALPHA_COMBINE],
        [2, fs.b.ALPHA_ADD],
        [Gs, fs.b.ALPHA_MULTIPLY],
        [-1, fs.b.ALPHA_SUBTRACT]
      ]);

    function rs(ss) {
      var ds;
      return null !== (ds = Xs.get(ss)) && void 0 !== ds ? ds : ss
    }
    const Es = [Gs, 2],
      qs = new Map;

    function Ns(ss) {
      if (ss === Ys) return Es;
      let ds = qs.get(ss);
      return ds || (ds = [ss], qs.set(ss, ds)), ds
    }
  },
  56504: (ss, ds, xs) => {
    function fs() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const ds = new Set;
      return (xs, fs) => {
        ds.has(xs) || (ds.add(xs), console.warn(ss + fs))
      }
    }
    xs.d(ds, {
      c: () => fs
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);