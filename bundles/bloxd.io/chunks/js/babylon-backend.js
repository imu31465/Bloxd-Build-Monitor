export const id = 0;
export const ids = [0];
export const modules = {
  42963: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      CapeMaterialPlugin: () => zt,
      HueTintMaterialPlugin: () => lt,
      LifeformMaterialPlugin: () => Bt,
      OverlayMaterialPlugin: () => Yt
    });
    var dt = bt(42972),
      qt = bt(39522);
    class Kt extends((0, dt.e)(qt.e)) {}(0, dt.i)(qt.e, Kt);
    var Wt = bt(38788);
    class Dt extends((0, dt.e)(Wt.e)) {}(0, dt.i)(Wt.e, Dt);
    var Qt = bt(39354);
    class Ct extends((0, dt.e)(Qt.f)) {}(0, dt.i)(Qt.f, Ct);
    var Jt = bt(38806),
      Vt = bt(42075),
      pt = bt(38801);
    class It extends((0, dt.e)(pt.f)) {
      constructor(tt, jt, bt) {
        super(tt, jt, bt), (0, Jt.k)(tt)
      }
      dispose(tt) {
        (0, Jt.n)(this._material), super.dispose(tt)
      }
    }(0, dt.i)(pt.f, It), (0, pt.g)({
      disableUnusedSpecularTerm: dt.d,
      isLightingDisabled: tt => tt instanceof Vt.StandardMaterial && tt.disableLighting
    });
    var Tt = bt(40198);
    class nt extends((0, dt.e)(Tt.f)) {}(0, dt.i)(Tt.f, nt);
    var ot = bt(40298),
      rt = bt(38667),
      it = bt(39657),
      Rt = bt(38795);
    class zt extends((0, dt.e)(ot.e)) {}(0, dt.i)(ot.e, zt);
    class lt extends((0, dt.e)(rt.d)) {}(0, dt.i)(rt.d, lt);
    class Bt extends((0, dt.e)(it.o)) {}(0, dt.i)(it.o, Bt);
    class Yt extends((0, dt.e)(Rt.e)) {}(0, dt.i)(Rt.e, Yt)
  },
  53900: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      addBabylonLights: () => Sj,
      createSceneParticleSystem: () => sj,
      default: () => ej
    });
    var dt = bt(53907),
      qt = (bt(41781), bt(42960), bt(42303), bt(53915)),
      Kt = bt(38660),
      Wt = bt(38543),
      Dt = bt(53929),
      Qt = bt(53938),
      Ct = bt(38736),
      Jt = (bt(42972), bt(53951)),
      Vt = bt(53946),
      pt = bt(40229),
      It = bt(53955),
      Tt = bt(41674),
      nt = bt(40213);
    const ot = "gpuParticles",
      rt = "gpuParticlesSummed",
      it = nt.z,
      Rt = tt => tt / 4,
      zt = (tt, jt, bt, dt) => Array.from({
        length: jt
      }, ((qt, Kt) => `(${((tt,jt,bt)=>0===jt?`${tt} < 1`:jt===bt-1?`${tt} >= ${jt}`:`${tt} == ${jt}`)(tt,Kt,jt)} ? ${bt(Kt)} : ${dt})`)).join("\n\t\t+ "),
      lt = (tt, jt, bt) => `vec4 ${tt}(int i) {\n\treturn ${zt("i",bt,(tt=>`gpuParticleSystem[${jt+tt}]`),"vec4(0.0)")};\n}\n`,
      Bt = `\n${lt("colorPositionsAt",Rt(it.colorPositions),nt.d/4)}\n${lt("color1At",Rt(it.color1),nt.d)}\n${lt("color2At",Rt(it.color2),nt.d)}\n${lt("velocityAt",Rt(it.Vn),nt.d)}\n${lt("remapStopAt",Rt(it.remap),nt.d)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${zt("j",4,(tt=>`v[${tt}]`),"0.0")};\n}\n`,
      Yt = (tt, jt, bt, dt) => tt ? `${bt}(${dt})` : `gpuParticleSystem[${jt} + ${dt}]`,
      Nt = tt => `gpuParticleSystem[${tt>>2}].${"xyzw"[3&tt]}`,
      vt = tt => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${nt.d}\n#define COLOR_POSITIONS ${Rt(it.colorPositions)}\n#define COLOR1 ${Rt(it.color1)}\n#define COLOR2 ${Rt(it.color2)}\n#define VELOCITY ${Rt(it.Vn)}\n#define REMAP ${Rt(it.remap)}\n#define RECORDS_PER_ROW ${nt.o}\n\nuniform mat4 gpuParticleView;\nuniform mat4 gpuParticleProjection;\nuniform vec4 gpuParticleSystem[${nt.s/4}];\n// The records' frame offset and the system's clock; the slot drawn first (the oldest) and the slots in use.\nuniform vec4 gpuParticleFrame;\nuniform vec2 gpuParticleRange;\nuniform usampler2D gpuParticleRecords;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvec3 gravity() { return vec3(${Nt(it.gravity)}, ${Nt(it.gravity+1)}, ${Nt(it.gravity+2)}); }\nint colorCount() { return int(${Nt(it.colorCount)}); }\nvec4 colorDead() { return gpuParticleSystem[${Rt(it.colorDead)}]; }\nint velocityCount() { return int(${Nt(it.velocityCount)}); }\nint remapCount() { return int(${Nt(it.remapCount)}); }\n${tt?Bt:""}\nuint hash(uint v) {\n\tuint state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tuint top = state >> 28u;\n\tuint bits0 = state >> 4u;\n\tuint bits1 = (top & 1u) != 0u ? bits0 >> 1u : bits0;\n\tuint bits2 = (top & 2u) != 0u ? bits1 >> 2u : bits1;\n\tuint bits3 = (top & 4u) != 0u ? bits2 >> 4u : bits2;\n\tuint word = (((top & 8u) != 0u ? bits3 >> 8u : bits3) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfloat random(uint seed, int stop) {\n\treturn float(hash(seed ^ (uint(stop) * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfloat colourPosition(int i) {\n\treturn ${tt?"componentAt(colorPositionsAt(i / 4), i % 4)":"gpuParticleSystem[COLOR_POSITIONS + i / 4][i % 4]"};\n}\n\nvec4 stopColour(int i, uint seed) {\n\treturn mix(${Yt(tt,"COLOR1","color1At","i")}, ${Yt(tt,"COLOR2","color2At","i")}, random(seed, i));\n}\n\nfloat velocityFactor(int i, uint seed) {\n\tvec4 stop = ${Yt(tt,"VELOCITY","velocityAt","i")};\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\nvec4 colourAt(vec4 colour0, float age, float ratio, uint seed) {\n\tint n = colorCount();\n\tvec4 colour;\n\tif (n == 0) {\n\t\tcolour = mix(colour0, colorDead(), ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0, seed);\n\t} else if (ratio < colourPosition(0)) {\n\t\tcolour = stopColour(min(1, n - 1), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1, seed);\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tfloat a = colourPosition(i);\n\t\t\tfloat b = colourPosition(i + 1);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tfloat scale = b > a ? (ratio - a) / (b - a) : 0.0;\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\nvec3 travel(float alpha, float beta, vec3 d, vec3 g, float s0, float s1) {\n\tfloat ds = s1 - s0;\n\tfloat ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tfloat ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\nvec3 displacement(vec3 d, float age, float life, uint seed) {\n\tvec3 g = gravity();\n\tint n = velocityCount();\n\tif (n == 0) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvec3 total = vec3(0.0);\n\tfloat beforeFirst = min(age, gpuParticleSystem[VELOCITY].x * life);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1, n - 1), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (int i = 0; i + 1 < n; i++) {\n\t\tfloat a = ${Yt(tt,"VELOCITY","velocityAt","i")}.x * life;\n\t\tfloat b = ${Yt(tt,"VELOCITY","velocityAt","i + 1")}.x * life;\n\t\tfloat lo = max(a, 0.0);\n\t\tfloat hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tfloat fa = velocityFactor(i, seed);\n\t\t\tfloat beta = (velocityFactor(i + 1, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tfloat afterLast = max(${Yt(tt,"VELOCITY","velocityAt","n - 1")}.x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\nvec4 remapAt(float age, float ratio) {\n\tint n = remapCount();\n\tif (n == 0 || age == 0.0) {\n\t\treturn vec4(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvec2 stop = ${Yt(tt,"REMAP","remapStopAt","n - 1")}.yz;\n\tif (ratio < gpuParticleSystem[REMAP].x) {\n\t\tstop = gpuParticleSystem[REMAP].yz;\n\t} else {\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tvec4 a = ${Yt(tt,"REMAP","remapStopAt","i")};\n\t\t\tvec4 b = ${Yt(tt,"REMAP","remapStopAt","i + 1")};\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, b.x > a.x ? (ratio - a.x) / (b.x - a.x) : 0.0);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\nvoid main(void) {\n\t// No division by a variable: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 is suspected of dividing by a uniform wrongly\n\tint count = int(gpuParticleRange.y);\n\tint unwrapped = int(gpuParticleRange.x) + gl_InstanceID;\n\t// One wrap, as start < count and the draw's instances are count (gpuParticleRing.ts)\n\tint slot = unwrapped >= count ? unwrapped - count : unwrapped;\n\tivec2 at = ivec2((slot % RECORDS_PER_ROW) * 4, slot / RECORDS_PER_ROW);\n\tvec4 spawn = uintBitsToFloat(texelFetch(gpuParticleRecords, at, 0));\n\tvec4 velocity = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(1, 0), 0));\n\tuvec4 sizeSeed = texelFetch(gpuParticleRecords, at + ivec2(2, 0), 0);\n\tvec4 colour0 = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(3, 0), 0));\n\tfloat age = gpuParticleFrame.w - spawn.w;\n\tfloat life = velocity.w;\n\t// The strip's corners: (0, 0), (1, 0), (0, 1), (1, 1).\n\tvec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));\n\tvUV = corner;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tgl_Position = vec4(0.0, 0.0, 2.0, 1.0);\n\t\tvColor = vec4(0.0);\n\t\tvRemap = vec4(0.0, 1.0, 0.0, 1.0);\n\t\treturn;\n\t}\n\tfloat ratio = age / life;\n\tuint seed = sizeSeed.y;\n\tvec3 centre = gpuParticleFrame.xyz + spawn.xyz + displacement(velocity.xyz, age, life, seed);\n\t// particles.vertex's billboard: the corner offset in view space.\n\tvec3 viewPos = (gpuParticleView * vec4(centre, 1.0)).xyz + vec3((corner - 0.5) * uintBitsToFloat(sizeSeed.x), 0.0);\n\tgl_Position = gpuParticleProjection * vec4(viewPos, 1.0);\n\tvColor = colourAt(colour0, age, ratio, seed);\n\tvRemap = remapAt(age, ratio);\n}\n`,
      Ot = "\nprecision highp float;\n\nuniform sampler2D gpuParticleTexture;\nuniform sampler2D gpuParticleRampTexture;\nuniform float gpuParticleRamp;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvoid main(void) {\n\tvec4 textureColour = texture2D(gpuParticleTexture, vUV);\n\tvec4 colour = textureColour * vColor;\n\tif (gpuParticleRamp != 0.0) {\n\t\tfloat alpha = colour.a;\n\t\tfloat index = clamp((alpha - vRemap.x) / vRemap.y, 0.0, 1.0);\n\t\tvec4 rampColour = texture2D(gpuParticleRampTexture, vec2(1.0 - index, 0.0));\n\t\tcolour = vec4(colour.rgb * rampColour.rgb, clamp((alpha * rampColour.a - vRemap.z) / vRemap.w, 0.0, 1.0));\n\t}\n#ifdef MULTIPLY_PASS\n\t// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\n\tfloat sourceAlpha = vColor.a * textureColour.a;\n\tcolour.rgb = colour.rgb * sourceAlpha + vec3(1.0 - sourceAlpha);\n#endif\n\tgl_FragColor = colour;\n}\n";
    Tt.b.ShadersStore[`${ot}VertexShader`] = vt(!1), Tt.b.ShadersStore[`${ot}PixelShader`] = Ot, Tt.b.ShadersStore[`${rt}VertexShader`] = vt(!0), Tt.b.ShadersStore[`${rt}PixelShader`] = Ot;
    const St = ["gpuParticleView", "gpuParticleProjection", "gpuParticleSystem", "gpuParticleFrame", "gpuParticleRange", "gpuParticleRamp"],
      Mt = ["gpuParticleTexture", "gpuParticleRampTexture", "gpuParticleRecords"];
    var Ht = bt(40208),
      ct = bt(53957);
    class st extends Ht.e {
      constructor(tt, jt, bt, dt) {
        super(tt, jt, bt), this.renderer = bt, this.xT = dt, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(nt.s), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.rampTexels = (0, ct.f)(), this.engine = void 0, this.animatedFrame = -1, this.uploadSlots = (tt, jt) => {
          const {
            engine: bt
          } = this, dt = bt._gl;
          bt._bindTextureDirectly(dt.TEXTURE_2D, this.records, !0), bt._unpackFlipY(!1);
          const qt = this.ring.recordBits;
          for (let Kt = tt; Kt < jt;) {
            const tt = Math.floor(Kt / nt.o),
              bt = Math.min(jt, (tt + 1) * nt.o);
            dt.texSubImage2D(dt.TEXTURE_2D, 0, Kt % nt.o * 4, tt, 4 * (bt - Kt), 1, dt.RGBA_INTEGER, dt.UNSIGNED_INT, qt, Kt * nt.h), Kt = bt
          }
          bt._bindTextureDirectly(dt.TEXTURE_2D, null)
        }, this.id = tt;
        const qt = dt.HI();
        this.engine = qt;
        const Kt = Math.max(1, jt),
          Wt = Math.min(Kt, nt.o);
        this.records = qt.createRawTexture(null, 4 * Wt, Math.ceil(Kt / Wt), Jt.c.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, Jt.c.TEXTURE_NEAREST_SAMPLINGMODE, null, Jt.c.TEXTURETYPE_UNSIGNED_INTEGER)
      }
      animate() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.xT.getAnimationRatio() || 1;
        const jt = this.xT.getFrameId();
        if (jt === this.animatedFrame) return !1;
        const bt = super.animate(tt);
        return bt && (this.animatedFrame = jt, this.ring.takeUploads(this.uploadSlots)), bt
      }
      render() {
        return this.renderer.render(this)
      }
      rebuild() {}
      clone() {
        return null
      }
      prepareDraw(tt) {
        (0, ct.j)(this, this.uniforms, this.uniformBits, tt);
        for (const bt of nt.v) this.uniforms[bt] = this.uniformBits[bt];
        var jt;
        (0, ct.n)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (jt = this.ramp) || void 0 === jt || jt.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = Vt.d.CreateRGBATexture(this.rampTexels.texels, nt.m, 1, this.xT, !1, !1, Jt.c.TEXTURE_NEAREST_SAMPLINGMODE))
      }
      releaseGl() {
        var tt;
        this.records.dispose(), null === (tt = this.ramp) || void 0 === tt || tt.dispose(), this.ramp = null
      }
    }
    const mt = "the context was lost before the programs linked";
    class et {
      constructor(tt, jt) {
        this.xT = tt, this.reportFailure = jt, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = ot, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32Array(4), this.warnOnce = (0, It.e)(), this.engine = tt.HI(), this.whiteRamp = Vt.d.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, tt, !1, !1, Jt.c.TEXTURE_NEAREST_SAMPLINGMODE);
        const bt = this.linkPair(ot),
          dt = null !== bt && bt !== mt ? this.linkPair(rt) : bt;
        null === dt && null !== bt ? (console.warn(`GPU particles link their fallback here: ${bt}`), this.reportFailure(bt, !0)) : null !== dt && this.fail(dt === mt ? mt : null !== bt && void 0 !== bt ? bt : dt)
      }
      EX(tt, jt) {
        const bt = nt.o * this.engine.getCaps().maxTextureSize;
        jt > bt && this.warnOnce(`capacity:${tt}`, `particle system ${tt} holds ${bt} particles, not ${jt}: its records texture's limit`);
        const dt = new st(tt, Math.min(jt, bt), this, this.xT);
        return this.xT.addParticleSystem(dt), dt
      }
      canDraw(tt) {
        var jt, bt;
        if (this.failed || null === (jt = tt.texture) || void 0 === jt || null === (bt = jt.mirror) || void 0 === bt || !bt.isReady()) return !1;
        for (const dt of (0, pt.k)(tt.blendMode))
          if (!this.effectFor(dt).isReady()) return !1;
        return !0
      }
      disposeStopped(tt) {
        this.xT._toBeDisposed.push(tt)
      }
      remove(tt) {
        this.xT.removeParticleSystem(tt), tt.releaseGl()
      }
      render(tt) {
        var jt;
        if (!tt.isReady() || !tt.hasLiveParticles()) return 0;
        const {
          engine: bt,
          xT: dt,
          frame: qt
        } = this;
        tt.prepareDraw(this.warnOnce), tt.drawOffset(qt, 0), qt[3] = tt.drawTime();
        const Kt = tt.ring.drawStart(),
          Wt = tt.ring.drawCount(),
          Dt = null !== (jt = tt.ramp) && void 0 !== jt ? jt : this.whiteRamp;
        bt.setState(!1);
        for (const Qt of (0, pt.k)(tt.blendMode)) {
          const jt = this.effectFor(Qt);
          bt.enableEffect(jt), jt.setTexture("gpuParticleTexture", tt.texture.mirror), jt.setTexture("gpuParticleRampTexture", Dt), jt._bindTexture("gpuParticleRecords", tt.records), jt.setMatrix("gpuParticleView", dt.getViewMatrix()), jt.setMatrix("gpuParticleProjection", dt.getProjectionMatrix()), jt.setFloatArray4("gpuParticleSystem", tt.uniforms), jt.setFloat4("gpuParticleFrame", qt[0], qt[1], qt[2], qt[3]), jt.setFloat2("gpuParticleRange", Kt, Wt), jt.setFloat("gpuParticleRamp", tt.uniforms[nt.z.ramp]), bt.bindBuffers(this.vertexBuffers, null, jt), bt.setAlphaMode((0, pt.i)(Qt)), bt.drawArraysType(Jt.c.MATERIAL_TriangleStripDrawMode, 0, 4, Wt), jt._bindTexture("gpuParticleRecords", null)
        }
        return bt.setAlphaMode(Jt.c.ALPHA_DISABLE), Wt
      }
      linkPair(tt) {
        this.shader = tt, this.pairFailure = null, this.linkingPair = !0;
        try {
          return this.effect = this.createEffect(tt, ""), this.multiplyEffect = this.createEffect(tt, "#define MULTIPLY_PASS"), this.awaitLink(this.effect), this.awaitLink(this.multiplyEffect), this.pairFailure
        } finally {
          this.linkingPair = !1
        }
      }
      awaitLink(tt) {
        const jt = tt.getPipelineContext(),
          bt = this.gl();
        bt && null === this.pairFailure && (!jt || jt.isParallelCompiled && !jt.program ? this.warnOnce("asyncProgram", "GPU particles: Babylon made a particle program asynchronously, so a failed link shows only after the first systems are made") : jt.isParallelCompiled && jt.program && (bt.getProgramParameter(jt.program, bt.LINK_STATUS) || this.programFailed(function(tt, jt, bt) {
          if (tt.isContextLost()) return mt;
          for (const [dt, qt] of [
              ["VERTEX SHADER", jt.vertexShader],
              ["FRAGMENT SHADER", jt.fragmentShader]
            ]) {
            const jt = qt && !tt.getShaderParameter(qt, tt.COMPILE_STATUS) ? tt.getShaderInfoLog(qt) : null;
            if (jt) return `${dt} ${jt}`
          }
          return tt.getProgramInfoLog(bt) || "a program did not link"
        }(bt, jt, jt.program))))
      }
      gl() {
        return this.engine._gl
      }
      effectFor(tt) {
        return tt === pt.c ? this.multiplyEffect : this.effect
      }
      createEffect(tt, jt) {
        return this.engine.createEffect(tt, [], St, Mt, jt, void 0, void 0, ((jt, bt) => {
          var dt;
          tt === this.shader && this.programFailed(null !== (dt = this.gl()) && void 0 !== dt && dt.isContextLost() ? mt : function(tt) {
            const jt = tt.split("\n    at ")[0];
            return /^\S*@\S*:\d+:\d+/.test(jt) ? "a program failed, its log not in this browser's stack" : jt.replace(/^Error: /, "")
          }(bt))
        }))
      }
      programFailed(tt) {
        this.linkingPair ? this.pairFailure ??= tt : this.fail(tt)
      }
      fail(tt) {
        if (!this.failed) {
          this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${tt}`), this.reportFailure(tt, !1);
          for (const tt of this.xT.Dv.slice()) tt instanceof st && tt.disposeOnStop && tt.dispose()
        }
      }
    }
    var Ut = bt(41641);
    class Gt extends Ut.c {
      createEffect() {
        const tt = super.createEffect(...arguments);
        return ht(tt), xt.has(tt) || (xt.add(tt), tt.onCompileObservable.add((() => {
          ht(tt)
        }))), tt
      }
    }
    const xt = new WeakSet;

    function ht(tt) {
      tt._vertexSourceCodeBeforeMigration = "", tt._fragmentSourceCodeBeforeMigration = ""
    }
    var Zt = bt(42017),
      Pt = bt(42942),
      ut = bt(41768),
      gt = bt(41978),
      Xt = bt(41972),
      Et = bt(41896),
      Ft = bt(43008),
      yt = bt(38989),
      Lt = bt(53961),
      kt = bt(53965),
      ft = bt(53968),
      wt = bt(41921),
      At = bt(3985),
      tj = bt(38862),
      jj = bt(42122),
      bj = bt(38938),
      dj = bt(38886);

    function qj(tt) {
      if (tt.visibility < 1 || !tt.isVisible || !tt.isEnabled() || tt.metadata[dj.e] || !tt.isReady()) return !0;
      const jt = tt.kN;
      if (!jt || 0 === jt.length) return !0;
      for (let bt = 0; bt < jt.length; bt++) {
        const dt = jt[bt],
          qt = dt.UI();
        if (!qt || !qt.isReadyForSubMesh(tt, dt, !1)) return !0
      }
      return !1
    }
    class Kj {
      constructor(tt, jt) {
        this.BV = tt, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, jt.onBeforeActiveMeshesEvaluationObservable.add((() => {
          this.armed = !0
        }))
      }
      IJ(tt) {
        var jt;
        const bt = this.armed;
        if (this.armed = !1, this.vis = null, !bt) return !1;
        this.culled = 0;
        const {
          BV: dt
        } = this, qt = null === (jt = dt.ZN) || void 0 === jt ? void 0 : jt.visibility;
        if (!qt || !tt || dt.zJ.AI) return !1;
        if (!(dt.OJ.NKt[0] >= bj.e)) return !1;
        const Kt = tt.getProjectionMatrix().m;
        if (0 !== Kt[15]) return !1;
        const Wt = dt.ZV,
          Dt = tt.globalPosition,
          Qt = this.eye;
        return Qt[0] = Dt.x + Wt[0], Qt[1] = Dt.y + Wt[1], Qt[2] = Dt.z + Wt[2], !!qt.eyeClear(Qt[0], Qt[1], Qt[2], tt.minZ, Kt, dt.OJ) && (this.vis = qt, this.passable.clear(), this.count = 0, !0)
      }
      see(tt, jt) {
        const bt = this.count++;
        if (bt === this.cellSlots.length) {
          const tt = new Int32Array(2 * bt);
          tt.set(this.cellSlots), this.cellSlots = tt
        }
        this.cellSlots[bt] = jt, this.meshes[bt] = tt
      }
      seeThrough(tt) {
        this.passable.add(tt)
      }
      finish(tt, jt) {
        const {
          vis: bt,
          eye: dt,
          meshes: qt,
          count: Kt,
          cellSlots: Wt
        } = this, {
          OJ: Dt
        } = this.BV, [Qt, Ct] = Dt.NKt, Jt = null !== bt && bt.update(dt[0], dt[1], dt[2], Dt.pJ, Qt, Ct, this.passable);
        let Vt = 0;
        for (let pt = 0; pt < Kt; pt++) {
          const dt = qt[pt];
          if (Jt) {
            const tt = 3 * Wt[pt];
            if (tt >= 0 && !bt.isDrawn(jt[tt], jt[tt + 1], jt[tt + 2])) {
              Vt++;
              continue
            }
          }
          wt.g.prototype.push.call(tt, dt)
        }
        qt.fill(null, 0, Kt), this.count = 0, this.vis = null, this.culled = Vt
      }
    }
    var Wj = bt(38923),
      Dj = bt(38872),
      aj = bt(42101),
      Qj = bt(53972),
      Cj = bt(42106),
      Jj = bt(42037);
    let Vj = 1;
    const pj = new WeakSet;

    function Ij() {
      return Vj
    }

    function Tj() {
      Vj = Vj >= 1073741823 ? 1 : Vj + 1
    }

    function nj(tt) {
      const jt = tt.metadata;
      if (!jt || !0 !== jt[tj.s]) return;
      const bt = jt[tj.w],
        dt = null === bt || void 0 === bt ? void 0 : bt._noaStamps;
      if (!bt || !dt) return;
      const qt = bt.entries.indexOf(tt);
      qt >= 0 && (dt[qt] = 0)
    }

    function oj(tt) {
      const jt = tt.kN;
      for (let bt = 0; bt < jt.length; bt++) {
        const tt = jt[bt].UI();
        if (tt && !tt.isFrozen) return !1
      }
      for (let bt = 0; bt < jt.length; bt++) {
        const tt = jt[bt].UI();
        tt && pj.add(tt)
      }
      return !0
    }
    let rj = !1;
    const ij = new WeakSet;

    function Rj(tt, jt) {
      const bt = tt[jt];
      if ("function" !== typeof bt) throw new Error(`terrainDrawState: Babylon has no ${jt} to hook`);
      return bt
    }

    function zj(tt, jt, bt, dt, qt) {
      const Kt = bt.OJ.pJ,
        Wt = new Map;
      let Dt = 0;
      const Qt = new Kj(bt, tt),
        Ct = new Wj.c(Kt, tt.HI());
      ! function(tt) {
        if (ij.has(tt) || (ij.add(tt), tt.onContextLostObservable.add(Tj), tt.MI.add(Tj)), rj) return;
        rj = !0;
        const jt = Qj.e.prototype,
          bt = Rj(jt, "_markSubMeshesAsDirty");
        Object.assign(jt, {
          _markSubMeshesAsDirty(tt) {
            bt.call(this, tt), nj(this)
          }
        });
        const dt = Rj(Jj.b.prototype, "_syncParentEnabledState");
        Object.assign(Jj.b.prototype, {
          _syncParentEnabledState() {
            dt.call(this), nj(this)
          }
        });
        const qt = Rj(Cj.e.prototype, "resetDrawCache");
        Cj.e.prototype.resetDrawCache = function(tt, jt) {
          qt.call(this, tt, jt), nj(this.getMesh())
        };
        const Kt = aj.e.prototype,
          Wt = Rj(Kt, "markDirty");
        Kt.markDirty = function(tt) {
          Wt.call(this, tt), pj.has(this) && Tj()
        };
        const Dt = Rj(Kt, "_markAllSubMeshesAsDirty");
        Object.assign(Kt, {
          _markAllSubMeshesAsDirty(tt) {
            Dt.call(this, tt), pj.has(this) && Tj()
          }
        })
      }(tt.HI());
      let Jt = new Float64Array(384),
        Vt = new Int32Array(64),
        pt = new Uint8Array(64),
        It = new Float64Array(64),
        Tt = new Int32Array(192),
        nt = 0;
      const ot = [],
        rt = new Float64Array(24),
        it = () => {
          const tt = ot.pop();
          return void 0 !== tt ? (Vt[tt] = 0, tt) : (nt === Vt.length && (Jt = lj(Jt, new Float64Array(2 * Jt.length)), Vt = lj(Vt, new Int32Array(2 * Vt.length)), pt = lj(pt, new Uint8Array(2 * pt.length)), It = lj(It, new Float64Array(2 * It.length)), Tt = lj(Tt, new Int32Array(2 * Tt.length))), nt++)
        },
        Rt = tt => {
          const jt = 6 * tt._noaSlot,
            bt = tt.sKt[0],
            dt = tt.sKt[1];
          Jt[jt] = bt.x, Jt[jt + 1] = bt.y, Jt[jt + 2] = bt.z, Jt[jt + 3] = dt.x, Jt[jt + 4] = dt.y, Jt[jt + 5] = dt.z
        },
        zt = (tt, jt, bt) => {
          if (!bt) return Qt.see(tt, -1), !1;
          const dt = qj(tt);
          return dt && Qt.seeThrough(It[jt]), Qt.see(tt, jt), !dt
        };
      let lt = -1;
      return tt.getActiveMeshCandidates = () => {
        const bt = tt.frustumPlanes,
          dt = jt._selectionContent;
        dt.reset(), (bt => {
          const dt = tt.frustumPlanes;
          Dt = Dt + 1 | 0 || 1;
          const qt = jt.blocks,
            Kt = Qt.IJ(tt.activeCamera),
            Wt = Kt && !0;
          if (Wt) {
            const jt = tt.HI().currentRenderPassId;
            jt !== lt && (lt = jt, Tj())
          }
          const Ct = Ij(),
            It = Wt && !1;
          qt.length > 0 && function(tt, jt) {
            for (let bt = 0; bt < 6; bt++) {
              const dt = tt[bt],
                qt = dt.normal;
              jt[4 * bt] = qt.x, jt[4 * bt + 1] = qt.y, jt[4 * bt + 2] = qt.z, jt[4 * bt + 3] = dt.d
            }
          }(dt, rt);
          const nt = Jt,
            ot = Vt,
            it = pt;
          for (let tt = 0; tt < qt.length; tt++) {
            const jt = qt[tt];
            if (!jj.d.IsInFrustum(jt.sKt, dt)) continue;
            const Jt = jt.entries;
            {
              const tt = jt._noaSlots,
                dt = jt._noaStamps,
                qt = jt._noaTerrain;
              for (let jt = 0; jt < Jt.length; jt++) {
                const Vt = tt[jt];
                if (ot[Vt] !== Dt && (ot[Vt] = Dt, it[Vt] = Bj(nt, 6 * Vt, rt) ? 1 : 0), 0 === it[Vt]) continue;
                const pt = Jt[jt];
                if (Wt && dt[jt] === Ct) It && 1 === qt[jt] && qj(pt) && 0, Qt.see(pt, 1 === qt[jt] ? Vt : -1);
                else if (Wt) {
                  dt[jt] = Ct;
                  const tt = !0 === pt.metadata[Dj.h];
                  qt[jt] = tt ? 1 : 0;
                  const bt = zt(pt, Vt, tt);
                  !tt || bt && oj(pt) || (dt[jt] = 0)
                } else Kt ? zt(pt, Vt, !0 === pt.metadata[Dj.h]) : wt.g.prototype.push.call(bt, pt)
              }
              continue
            }
          }
          Kt && Qt.finish(bt, Tt)
        })(dt), Ct.apply(dt, tt.activeCamera);
        const Kt = jt.cKt;
        for (let tt = 0; tt < Kt.length; tt++) {
          const jt = Kt[tt];
          jt.isEnabled() && wt.g.prototype.push.call(dt, jt)
        }
        return qt(dt, bt), dt
      }, {
        mKt: () => Qt.culled,
        YKt: (tt, jt) => {
          const qt = Math.floor(jt[0] / Kt),
            Dt = Math.floor(jt[1] / Kt),
            Qt = Math.floor(jt[2] / Kt),
            Ct = `${qt}|${Dt}|${Qt}`;
          let Jt = Wt.get(Ct);
          if (!Jt) {
            const tt = [0, 0, 0];
            bt.Ebt([qt * Kt - 1, Dt * Kt - 1, Qt * Kt - 1], null, tt), Jt = Object.assign(dt(tt, Kt + 2), {
              eKt: Ct,
              UKt: 0,
              _selectionId: 0,
              _inFrustum: !1,
              _noaSlot: it()
            }), Rt(Jt), It[Jt._noaSlot] = (0, At.g)(qt, Dt, Qt), Tt[3 * Jt._noaSlot] = qt, Tt[3 * Jt._noaSlot + 1] = Dt, Tt[3 * Jt._noaSlot + 2] = Qt, Wt.set(Ct, Jt)
          }
          Jt.UKt++, tt.metadata[tj.x] = Jt
        },
        sZ: tt => {
          const jt = tt.metadata[tj.x];
          jt && (jt.UKt--, jt.UKt <= 0 && (Wt.delete(jt.eKt), ot.push(jt._noaSlot)), tt.metadata[tj.x] = null)
        },
        HKt: (tt, jt) => {
          const bt = tt,
            dt = jt.metadata[tj.x];
          (bt._noaSlots ??= []).push(dt._noaSlot), (bt._noaStamps ??= []).push(0), (bt._noaTerrain ??= []).push(0), bt.entries.push(jt)
        },
        removeEntry: (tt, jt) => {
          const bt = tt,
            dt = bt.entries,
            qt = dt.indexOf(jt);
          if (qt < 0) return;
          const Kt = bt._noaSlots,
            Wt = bt._noaStamps,
            Dt = bt._noaTerrain,
            Qt = dt.length - 1;
          dt[qt] = dt[Qt], Kt[qt] = Kt[Qt], Wt[qt] = Wt[Qt], Dt[qt] = Dt[Qt], dt.pop(), Kt.pop(), Wt.pop(), Dt.pop()
        },
        zjt: tt => {
          for (const jt of Wt.values()) {
            jt.BKt.GKt(tt), jt.zKt.GKt(tt);
            for (const bt of jt.sKt) bt.GKt(tt);
            Rt(jt)
          }
        }
      }
    }

    function lj(tt, jt) {
      return jt.set(tt), jt
    }

    function Bj(tt, jt, bt) {
      const dt = tt[jt],
        qt = tt[jt + 1],
        Kt = tt[jt + 2],
        Wt = tt[jt + 3],
        Dt = tt[jt + 4],
        Qt = tt[jt + 5];
      for (let Ct = 0; Ct < 24; Ct += 4) {
        const tt = bt[Ct],
          jt = bt[Ct + 1],
          Jt = bt[Ct + 2];
        if (!(tt * (tt >= 0 ? Wt : dt) + jt * (jt >= 0 ? Dt : qt) + Jt * (Jt >= 0 ? Qt : Kt) + bt[Ct + 3] >= 0)) return !1
      }
      return !0
    }
    var Yj = bt(39246);
    class Nj {
      constructor(tt, jt) {
        var bt = tt.xT;
        bt.cqt(new ft.e(bt));
        var dt = new Lt.e(Qt);
        bt.hKt = dt, dt.blocks = [];
        var qt, Kt = {},
          Dt = [];
        this.textPlanes = Dt, this.mKt = () => qt.mKt(), this.zjt = tt => {
          Jt(dt, tt), qt.zjt(tt)
        }, this.YKt = (jt, bt, Wt) => {
          if (!jt.metadata) throw new Error("Mesh should have mesh.metadata property");
          if (!jt.metadata[tj.w] && !jt.metadata[tj.o]) {
            if (!bt) {
              var Qt = dt.cKt;
              if (jt.metadata[tj.B] && !jt.parent) {
                Qt = Dt;
                var Jt = jt.aE().PKt;
                jt.metadata[tj.C] = Jt.center.length() + Jt.radius, jt.cI = !0
              }
              return Qt.push(jt), jt.metadata[tj.j] = Qt, void(jt.metadata[tj.o] = !0)
            }
            var pt = Math.floor(Wt[0] / Ct),
              It = Math.floor(Wt[1] / Ct),
              Tt = Math.floor(Wt[2] / Ct),
              nt = pt + "|" + It + "|" + Tt,
              ot = Kt[nt];
            if (!ot) {
              var rt = [pt * Ct, It * Ct, Tt * Ct],
                it = [0, 0, 0];
              tt.BV.Ebt(rt, null, it), ot = Vt(it, Ct), dt.blocks.push(ot), Kt[nt] = ot, ot.eKt = nt
            }
            qt.YKt(jt, Wt), qt.HKt(ot, jt), ot.UKt = (ot.UKt || 0) + 1, jt.metadata[tj.w] = ot, jt.metadata[tj.s] = !0, jt.cI = !0
          }
        }, this.sZ = tt => {
          if (tt.metadata) {
            tt.metadata[tj.o] && ((0, At.m)(tt.metadata[tj.j], tt), tt.metadata[tj.o] = !1), tt.metadata[tj.j] === Dt && (tt.cI = !1), tt.metadata[tj.j] = void 0, tt.metadata[tj.C] = void 0;
            var jt = tt.metadata[tj.w];
            jt && jt.entries && (tt.metadata[tj.s] && qt.removeEntry(jt, tt), jt.UKt--, jt.UKt <= 0 && (delete Kt[jt.eKt], (0, At.m)(dt.blocks, jt))), qt.sZ(tt), tt.metadata[tj.w] = null, tt.metadata[tj.s] = !1
          }
        }, this.bjt = function(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (tt.metadata[tj.w]) {
            if (tt.metadata[tj.s] === jt) return;
            var bt = tt.metadata[tj.w];
            bt && bt.entries && (jt ? qt.HKt(bt, tt) : qt.removeEntry(bt, tt)), tt.metadata[tj.s] = jt
          } else {
            if (tt.metadata[tj.o] === jt) return;
            var Kt = tt.metadata[tj.j] || dt.cKt;
            jt ? Kt.push(tt) : (0, At.m)(Kt, tt), tt.metadata[tj.o] = jt
          }
        };
        var Qt = () => {},
          Ct = jt * tt.BV.OJ.pJ,
          Jt = (tt, jt) => {
            tt.blocks.forEach((tt => {
              tt.BKt.GKt(jt), tt.zKt.GKt(jt), tt.sKt.forEach((tt => tt.GKt(jt))), tt.blocks && Jt(tt, jt)
            }))
          },
          Vt = (tt, jt) => {
            var bt = new Wt.sI(tt[0], tt[1], tt[2]),
              dt = new Wt.sI(tt[0] + jt, tt[1] + jt, tt[2] + jt);
            return new kt.c(bt, dt, void 0, void 0, void 0, Qt)
          };
        qt = zj(bt, dt, tt.BV, Vt, ((tt, jt) => {
          for (var bt = 0; bt < Dt.length; bt++) {
            var dt = Dt[bt];
            dt.isEnabled(!1) && ((0, Yj.e)(dt, jt) && wt.g.prototype.push.call(tt, dt))
          }
        }))
      }
    }

    function vj(tt) {
      const {
        holderPosition: jt,
        holderRotation: bt,
        J9: dt,
        fov: qt,
        near: Kt,
        far: Wt
      } = tt.model.W9, Dt = tt.LKt;
      Dt.position.ljt(jt[0], jt[1], jt[2]), Dt.rotation.ljt(bt[0], bt[1], bt[2]);
      const Qt = tt.camera;
      Qt.position.ljt(dt[0], dt[1], dt[2]), Qt.fov = qt, Qt.minZ = Kt, Qt.maxZ = Wt
    }

    function Oj(tt) {
      const jt = tt.HI(),
        bt = jt,
        dt = bt._gl;
      if (!dt || bt.WT < 2 || jt.Pqt || dt.getParameter(dt.DEPTH_BITS) < 24) return !1;
      const qt = tt._renderingManager,
        Kt = qt.getRenderingGroup(-1),
        Wt = qt.getRenderingGroup(0),
        Dt = gt.b.prototype.render;
      return Kt.render = function(tt, jt, bt, dt, qt, Kt, Qt, Ct, Jt) {
        (tt || Wt._empty) && Dt.call(this, tt, jt, bt, dt, qt, Kt, Qt, Ct, Jt)
      }, Wt.render = function(tt, bt, qt, Wt) {
        let Qt = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Ct = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Vt = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          pt = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          It = arguments.length > 8 ? arguments[8] : void 0;
        tt ? Dt.call(this, tt, bt, qt, Wt, Qt, Ct, Vt, pt, It) : (jt.setAlphaMode(Jt.c.ALPHA_DISABLE), Dt.call(this, null, !1, !1, Wt, Qt, Ct, Vt, !1), Kt._empty || (dt.depthRange(1, 1), Dt.call(Kt, null, bt, qt, Wt, Qt, Ct, Vt, pt, It), dt.depthRange(0, 1)), Dt.call(this, null, bt, qt, Wt, !1, !1, !1, pt, It))
      }, !0
    }

    function Sj(tt, jt) {
      return [jt, yt.c].map(((jt, bt) => {
        const dt = new qt.d("light", Wt.sI.FromArray(jt), tt);
        return dt.diffuse = Kt.Color3.FromArray([1, 1, 1]), dt.specular = Kt.Color3.FromArray([1, 1, 1]), dt.intensity = yt.b[bt], dt
      }))
    }
    class Mj extends Qt.c {
      constructor() {
        super(...arguments), this.heldTexture = null
      }
      get texture() {
        return this.heldTexture
      }
      set texture(tt) {
        var jt;
        this.heldTexture = tt, this.particleTexture = null !== (jt = null === tt || void 0 === tt ? void 0 : tt.mirror) && void 0 !== jt ? jt : null
      }
      isEmitting() {
        return this.isStarted() && !this._stopped
      }
      dispose() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        tt && (this.particleTexture = null, (0, Ct.B)(this.heldTexture), this.heldTexture = null), super.dispose(tt, jt, bt)
      }
    }

    function Hj(tt, jt, bt, dt) {
      return jt && !jt.failed ? jt.EX(bt, dt) : new Mj(bt, dt, tt)
    }
    const cj = new WeakMap;

    function sj(tt, jt, bt) {
      var dt;
      let qt = null !== (dt = cj.get(tt)) && void 0 !== dt ? dt : null;
      return !qt && tt.HI().WT >= 2 && (qt = new et(tt, (jt => {
        console.error(`Particle programs failed in scene ${tt.uid}: ${jt}`)
      })), cj.set(tt, qt)), Hj(tt, qt, jt, bt)
    }
    const mj = dt.b.Zero();
    const ej = {
      Dqt: function(tt, jt) {
        return new Gt(tt, jt.dqt, {
          preserveDrawingBuffer: jt.preserveDrawingBuffer,
          powerPreference: "high-performance",
          alpha: !1,
          stencil: !1
        })
      },
      wKt: function(tt, jt) {
        ! function(tt, jt, bt) {
          const dt = new Et.c(tt.engine);
          tt.xT = dt, dt.detachControl(), dt.autoClear = !1, Xt.b.MIN_RENDERINGGROUPS = -1;
          for (let Kt = Xt.b.MIN_RENDERINGGROUPS; Kt <= 1; Kt++) dt.setRenderingOrder(Kt, gt.b.PainterSortCompare, gt.b.PainterSortCompare, gt.b.PainterSortCompare);
          dt.setRenderingAutoClearDepthStencil(0, !1), ut.c.Enabled = !1, tt.EKt = new Nj(tt, Math.round(jt.FKt)), tt.LKt = new Pt.c("camHolder", dt), tt.camera = new Zt.d("camera", new Wt.sI(0, 0, 0), dt), tt.camera.parent = tt.LKt, vj(tt), (0, yt.f)(tt, ((tt, jt, bt) => (0, Ft.h)(jt, bt, tt.xT))), dt.clearColor = Kt.d.FromArray(jt.clearColor), dt.ambientColor = Kt.Color3.FromArray(jt.ambientColor);
          const qt = bt(dt, jt.fKt);
          dt.onNewLightAddedObservable.add((tt => {
            qt.some((jt => jt === tt)) || console.error(`Light "${tt.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
          })), dt.skipPointerMovePicking = !0
        }(tt, jt, Sj), Oj(tt.xT)
      },
      yKt: vj,
      setBabylonFog: function(tt, jt, bt, dt) {
        const qt = tt.xT;
        qt.fogMode = 3, qt.fogStart = jt, qt.fogEnd = bt, qt.fogColor.set(dt[0], dt[1], dt[2])
      },
      tWt: function(tt, jt, bt) {
        return tt.engine.WT >= 2 && !tt.jWt && (tt.jWt = new et(tt.xT, tt.bWt)), Hj(tt.xT, tt.jWt, jt, bt)
      },
      qWt: function(tt, jt) {
        tt.xT.Dv.forEach((bt => {
          if (bt instanceof st) return void bt.zjt(jt, tt.BV.ZV);
          const dt = bt;
          if (dt.emitter.getConnectedParticleSystems)
            for (const tt of dt._particles) tt.position.set(tt.position.x - jt[0], tt.position.y - jt[1], tt.position.z - jt[2]);
          else {
            if (!dt.worldOffset) throw new Error("Particle system has no world offset");
            dt.worldOffset.x = -tt.BV.ZV[0], dt.worldOffset.y = -tt.BV.ZV[1], dt.worldOffset.z = -tt.BV.ZV[2]
          }
        }))
      },
      linesFromArrays: function(tt, jt, bt) {
        const dt = new Dt.c(jt, tt.xT, null, void 0, void 0, !1);
        return (0, Ft.e)(jt, bt, tt.xT, dt), dt
      },
      hT: nj,
      dWt: function(tt, jt) {
        return mj.origin.Tm(jt.origin), mj.direction.Tm(jt.direction), mj.length = jt.length, mj.epsilon = jt.epsilon, mj.dWt(tt, !1, void 0, !1, void 0, !0).pickedPoint
      }
    }
  },
  42972: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => gt,
      e: () => Rt,
      i: () => ft
    });
    var dt = bt(42075),
      qt = bt(42974),
      Kt = bt(43010),
      Wt = bt(42979),
      Dt = bt(39315),
      Qt = bt(39324),
      Ct = bt(39332),
      Jt = bt(39336),
      Vt = bt(38766),
      pt = bt(38729),
      It = bt(38736),
      Tt = bt(42981),
      nt = bt(38694),
      ot = bt(38715),
      rt = bt(38681);

    function it(tt, jt) {
      return Object.assign((function(tt, bt, dt, qt) {
        return jt(this.featureState, tt, bt, dt, qt)
      }), {
        qJ: tt
      })
    }

    function Rt(tt) {
      const jt = class extends Tt.d {
          constructor(jt, bt) {
            const dt = (0, ot.ab)(jt),
              qt = dt && (0, ot.A)(dt, tt.name);
            for (var Kt = arguments.length, Wt = new Array(Kt > 2 ? Kt - 2 : 0), Dt = 2; Dt < Kt; Dt++) Wt[Dt - 2] = arguments[Dt];
            super(jt, tt.name, tt.priority, qt ? qt.defines : tt.defines(...Wt), !1), this.featureState = void 0, this.featureState = bt, this._pluginManager._addPlugin(this), this._enable(!0), (0, ot.C)(this._material, tt, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return tt.className
          }
          isCompatible(tt) {
            return tt === rt.e.GLSL || tt === rt.e.WGSL
          }
        },
        bt = (0, nt.i)(tt);
      for (const [dt, qt] of Object.entries(nt.c)) {
        const Kt = tt[dt];
        if (Kt) {
          const tt = bt[dt];
          Object.defineProperty(jt.prototype, qt, {
            value: it(Kt, tt),
            writable: !0,
            configurable: !0
          })
        }
      }
      return jt
    }
    class zt extends(Rt(Dt.b)) {}
    var lt = bt(41641),
      Bt = bt(42985),
      Yt = bt(42987);

    function Nt(tt, jt, bt) {
      return (0, Yt.g)(bt, jt.urls, (() => async function(tt, jt, bt) {
        const {
          width: dt
        } = tt[0].getSize(), qt = tt.map(((tt, bt) => {
          var qt;
          const Kt = Math.round(tt.getSize().height / dt),
            Wt = null === jt || void 0 === jt ? void 0 : jt[bt];
          return {
            pixels: Wt && Wt.byteLength === dt * dt * Kt * 4 ? Wt : null !== (qt = vt.get(tt.getInternalTexture())) && void 0 !== qt ? qt : tt._readPixelsSync(),
            layers: Kt
          }
        })), Kt = Math.min(bt.HI().getCaps().texture2DArrayMaxLayerCount, 256), Dt = (0, Yt.c)(qt, dt, Kt).map((tt => {
          let {
            pixels: jt,
            layers: qt
          } = tt;
          return {
            atlas: new Bt.b(jt, dt, dt, qt, lt.c.TEXTUREFORMAT_RGBA, bt, !0, !1, Wt.b.NEAREST_NEAREST_MIPLINEAR),
            layers: qt
          }
        }));
        return tt.forEach(((tt, jt) => {
          const dt = tt.getInternalTexture();
          vt.has(dt) || (! function(tt, jt) {
            const bt = jt.createRawTexture(new Uint8Array(4), 1, 1, lt.c.TEXTUREFORMAT_RGBA, !1, !1, Wt.b.NEAREST_SAMPLINGMODE);
            tt._hardwareTexture.release(), jt.unbindAllTextures(), bt._swapAndDie(tt, !1)
          }(dt, bt.HI()), vt.set(dt, qt[jt].pixels))
        })), Dt
      }(tt, jt.pixels, bt)))
    }
    const vt = new WeakMap;
    var Ot = bt(39345);
    class St extends(Rt(Qt.g)) {
      constructor(tt, jt) {
        super(tt, jt), this.loaded = new Set, this.mirrors = void 0, this.mirrors = jt.textures.map((tt => tt.mirror)), jt.useWebGL2 && !jt.imagesPerAtlas.length && jt.textureAtlases.splice(0, jt.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((tt, jt) => {
          tt.onLoadObservable.add((tt => {
            this.setTextureArrayData(tt, jt).catch((tt => {
              console.error(`Failed to build the texture arrays, at atlas ${jt}`, tt)
            }))
          }))
        })), (0, Ot.k)(jt, tt.shaderLanguage)
      }
      async setTextureArrayData(tt, jt) {
        const bt = this.featureState,
          {
            width: dt,
            height: qt
          } = tt.getSize(),
          Kt = this._material.shaderLanguage;
        if (!bt.useWebGL2) return void(0, Ot.g)(this._material, bt, jt, dt, Math.round(qt / dt), Kt);
        if (this.loaded.add(jt), this.loaded.size < this.mirrors.length) return;
        const Wt = await Nt(this.mirrors, bt.sources, this._material.Hx());
        (0, Ot.e)(this._material, bt, Wt, dt, Kt)
      }
    }
    var Mt = bt(42994),
      Ht = bt(42113),
      ct = bt(38543),
      st = bt(42999),
      mt = bt(42237),
      et = bt(42106),
      Ut = bt(42942),
      Gt = bt(38965),
      xt = bt(43008);
    class ht extends Mt.d {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const Zt = {
      Mesh: st.c,
      TransformNode: Ut.c,
      fC: Mt.d,
      VertexBuffer: Mt.g,
      BoundingInfo: Ht.d,
      sI: ct.sI,
      ArenaBuffer: ht,
      SubMesh: et.e,
      VertexData: mt.d,
      MirroredGeometry: xt.b,
      meshFromArrays: xt.e,
      plainMeshFromArrays: xt.h
    };
    (0, Gt.g)(Zt);
    var Pt = bt(38806);
    class ut extends(Rt(Jt.j)) {
      constructor(tt, jt) {
        if (super(tt, jt), tt instanceof dt.StandardMaterial && jt.dirLightCount > 0) {
          const jt = tt,
            bt = jt._blockDirtyMechanism;
          jt._blockDirtyMechanism = !0, tt.disableLighting = !0, jt._blockDirtyMechanism = bt;
          const dt = (0, ot.ab)(tt);
          dt && (dt.disableLighting = !0, (0, ot.$)(dt))
        }(0, Pt.k)(tt)
      }
      dispose(tt) {
        (0, Pt.n)(this._material), super.dispose(tt)
      }
    }

    function gt(tt, jt) {
      if (!(jt instanceof dt.StandardMaterial) || jt.specularTexture) return;
      const {
        r: bt,
        g: qt,
        b: Kt
      } = jt.specularColor;
      0 === bt && 0 === qt && 0 === Kt && (tt.SPECULARTERM = !1)
    }(0, Jt.g)({
      disableUnusedSpecularTerm: gt
    });
    var Xt = bt(38739),
      Et = bt(38974);
    const Ft = new RegExp(`^#define ${Ct.b}\\s*$`, "m");
    class yt extends(Rt(Ct.j)) {
      constructor(tt, jt) {
        super(tt, jt), this.iI = !1, jt.ditherOnlyWhileFading && (Et.g.add(tt), this.prewarmDitherTwins(tt))
      }
      prewarmDitherTwins(tt) {
        const jt = new WeakSet;
        tt.onEffectCreatedObservable.add((bt => {
          let {
            effect: dt,
            subMesh: qt
          } = bt;
          if (this.featureState.prewarmingDither || jt.has(dt)) return;
          jt.add(dt);
          const Kt = null === qt || void 0 === qt ? void 0 : qt.getMesh();
          Kt && !Ft.test(dt.defines) && tt.Hx().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(Kt) || jt.delete(dt)
          }))
        }))
      }
      prewarmDither(tt) {
        if (this.iI || tt.bM()) return !1;
        const jt = new et.e(0, 0, 0, 0, 0, tt, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(tt, jt)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== jt.effect
      }
      dispose(tt) {
        this.iI = !0, super.dispose(tt)
      }
    }
    class Lt extends(Rt(Vt.e)) {}
    const kt = new Map;

    function ft(tt, jt) {
      kt.set(tt, jt)
    }
    ft(Dt.b, zt), ft(Qt.g, St), ft(Ct.j, yt), ft(Jt.j, ut), ft(Vt.e, Lt), (0, pt.c)({
      create: (tt, jt) => {
        const bt = new dt.StandardMaterial(tt.name, jt);
        return (0, Xt.m)(tt, bt), bt.detailMap._pluginDefineNames
      },
      write: (tt, jt, bt) => {
        (0, Xt.P)(tt.mirror, jt, bt)
      },
      addFeature: (tt, jt, bt) => {
        const dt = kt.get(jt.feature);
        if (!dt) throw new Error(`${jt.feature.name} has no plugin class (registerPluginClass)`);
        new dt(tt.mirror, jt.state, ...bt)
      },
      texture: (tt, jt, bt) => {
        let {
          url: dt,
          noMipmap: qt,
          invertY: Kt,
          samplingMode: Dt,
          data: Qt,
          sets: Ct
        } = bt;
        if (!Qt) {
          const bt = new Wt.b(dt, jt, qt, Kt, Dt);
          return Object.assign(bt, Ct), void(0, It.M)(tt, bt)
        }
        const Jt = {},
          Vt = new Promise(((tt, jt) => {
            Jt.onLoad = tt, Jt.onError = (tt, bt) => {
              jt(new Error(`${Qt.context}: ${(null===bt||void 0===bt?void 0:bt.message)||tt||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: pt,
            bytes: Tt,
            label: nt
          } = Qt,
          ot = {
            noMipmap: qt,
            invertY: !1,
            samplingMode: Dt,
            ...Jt,
            mimeType: pt,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          rt = new Wt.b(null, jt, ot);
        Xt.o.set(rt, Vt), Object.assign(rt, Ct), rt.updateURL(dt, Tt);
        const it = rt.getInternalTexture();
        it && (it.label = nt), tt.uvSet = rt.coordinatesIndex, tt.matrix.set((0, Xt.J)(rt)), (0, It.M)(tt, rt)
      },
      cube: (tt, jt, bt) => {
        let {
          rootUrl: dt,
          files: Kt,
          noMipmap: Dt,
          luminance: Qt
        } = bt;
        const {
          samplingMode: Ct
        } = tt.sampler, Jt = Ct === (0, It.x)(Dt) ? null : () => {
          (0, Xt.H)(Vt, Ct)
        }, Vt = new qt.c(dt, jt, null, Dt, Kt, Jt, null, (0, It.t)(Qt));
        Vt.coordinatesMode = Wt.b.SKYBOX_MODE, (0, It.M)(tt, Vt)
      },
      canvas: (tt, jt, bt) => {
        let {
          width: dt,
          height: qt,
          mipmaps: Dt,
          samplingMode: Qt,
          hasAlpha: Ct = !1,
          wrap: Jt = Wt.b.CLAMP_ADDRESSMODE
        } = bt;
        const Vt = new Kt.d(jt, {
          width: dt,
          height: qt
        }, tt, Dt, Qt);
        Vt.hasAlpha = Ct, Vt.wrapU = Jt, Vt.wrapV = Jt;
        const pt = (0, Xt.x)(Vt);
        return (0, Xt.z)(pt, Vt), pt
      }
    })
  },
  43008: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Jt,
      e: () => Vt,
      h: () => pt
    });
    var dt = bt(42994),
      qt = bt(41873),
      Kt = bt(42113),
      Wt = bt(42244),
      Dt = bt(42999),
      Qt = bt(42237),
      Ct = bt(38853);
    class Jt extends Wt.c {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (tt, jt) => {
          this.releaseUnlessInstanced(jt)
        }, this.onLinked = null
      }
      link(tt) {
        var jt;
        (0, Ct.r)(tt), this.model = tt, null === (jt = this.onLinked) || void 0 === jt || jt.call(this, tt)
      }
      relink() {
        this.release();
        const tt = [];
        for (const qt of Object.values(this._vertexBuffers))
          if (!qt.getIsInstanced()) {
            const {
              byteOffset: jt,
              byteStride: bt,
              type: dt,
              normalized: Kt
            } = qt;
            tt.push({
              kind: qt.getKind(),
              data: qt.getData(),
              offset: jt,
              stride: bt,
              components: qt.getSize(),
              glType: dt,
              isNormalized: Kt
            })
          } const jt = this._indices.length ? this._indices : null,
          {
            minimum: bt,
            maximum: dt
          } = this.extend;
        this.link(new Ct.g(tt, jt, this.getTotalVertices(), new Float64Array(bt.RKt()), new Float64Array(dt.RKt())))
      }
      copy(tt) {
        if (!this.model) return super.copy(tt);
        const jt = new Jt(tt, this.Hx()),
          bt = this.WWt(void 0, !0);
        bt && jt.setIndices(bt);
        let Wt = !1;
        for (const Kt in this._vertexBuffers) {
          const tt = this._vertexBuffers[Kt],
            bt = tt.getData();
          if (!bt) continue;
          const Dt = tt.getSize(),
            {
              type: Qt,
              byteOffset: Ct,
              byteStride: Jt,
              normalized: Vt
            } = tt;
          Wt ||= tt.isUpdatable();
          const pt = tt.getIsInstanced() ? (bt instanceof Array ? 4 * bt.length : bt.byteLength) / Jt : this.getTotalVertices(),
            It = (0, qt.r)(bt, Dt, Qt, Ct, Jt, pt, !0),
            Tt = {
              updatable: tt.isUpdatable(),
              stride: Dt,
              type: Qt,
              normalized: Vt,
              takeBufferOwnership: !0,
              instanced: tt.getIsInstanced()
            };
          jt.setVerticesBuffer(new dt.g(this.HI(), It, Kt, Tt), pt)
        }
        return jt._updatable = Wt, jt._boundingInfo = new Kt.d(this.extend.minimum, this.extend.maximum), jt.relink(), jt
      }
      static mergeMeshes(tt, jt, bt, dt, qt, Kt) {
        const Qt = tt[0].Hx(),
          Ct = new Dt.c(tt[0].name + "_merged", Qt),
          Vt = new Jt(Wt.c.RandomId(), Qt, void 0, !1, Ct);
        try {
          if (!Dt.c.MergeMeshes(tt, jt, bt, Ct, qt, Kt)) return Ct.dispose(), null
        } catch (pt) {
          throw Ct.dispose(), pt
        }
        return Vt.relink(), Ct
      }
      removeVerticesData(tt) {
        this.releaseUnlessInstanced(tt), super.removeVerticesData(tt)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(tt) {
        var jt;
        tt && null !== (jt = this.getVertexBuffer(tt)) && void 0 !== jt && jt.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, Ct.z)(this.model), this.model = null)
      }
    }

    function Vt(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Dt.c(tt, bt);
      const qt = (0, Ct.o)(jt),
        {
          positions: Kt,
          normals: Vt,
          uvs: pt,
          indices: It,
          named: Tt = {}
        } = jt,
        nt = new Qt.d;
      nt.positions = Kt, nt.normals = null !== Vt && void 0 !== Vt ? Vt : null, nt.uvs = null !== pt && void 0 !== pt ? pt : null, nt.indices = It;
      const ot = new Jt(Wt.c.RandomId(), bt, nt, !1, dt);
      for (const {
          kind: Wt,
          components: Dt
        }
        of qt.vertexAttributes) Wt in Tt && dt.setVerticesData(Wt, Tt[Wt], !1, Dt);
      return ot.link(qt), dt
    }

    function pt(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const qt = new Dt.c(tt, bt),
        {
          positions: Kt,
          normals: Wt,
          uvs: Ct,
          indices: Jt
        } = jt;
      return Object.assign(new Qt.d, {
        positions: Kt,
        normals: Wt,
        uvs: Ct,
        indices: Jt
      }).applyToMesh(qt, dt), qt
    }
  },
  40213: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt,
      h: () => Wt,
      k: () => Kt,
      m: () => qt,
      o: () => Dt,
      s: () => Ct,
      v: () => Jt,
      z: () => Qt
    });
    const dt = 16,
      qt = 256,
      Kt = {
        position: 0,
        time: 3,
        direction: 4,
        lifeTime: 7,
        size: 8,
        seed: 9,
        colour: 12
      },
      Wt = 16,
      Dt = 256,
      Qt = {
        gravity: 0,
        colorCount: 3,
        colorDead: 4,
        velocityCount: 8,
        remapCount: 9,
        ramp: 10,
        colorPositions: 12,
        color1: 12 + dt,
        color2: 12 + 5 * dt,
        Vn: 12 + 9 * dt,
        remap: 12 + 13 * dt
      },
      Ct = 12 + 17 * dt,
      Jt = [Qt.colorCount, Qt.velocityCount, Qt.remapCount, Qt.ramp]
  },
  40208: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => ot,
      g: () => Rt
    });
    var dt = bt(38584),
      qt = bt(38543),
      Kt = bt(38736),
      Wt = bt(40213);
    class Dt {
      constructor(tt) {
        this.EJ = tt, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
        const jt = Math.max(1, tt);
        this.records = new Float32Array(jt * Wt.h), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(jt).fill(-1 / 0)
      }
      restart() {
        this.cursor = 0, this.highWater = 0
      }
      clear() {
        this.deaths.fill(-1 / 0), this.restart(), this.uploadFrom = -1, this.wrapTo = 0
      }
      freeSlot(tt) {
        const jt = this.EJ;
        for (let bt = 0; bt < jt; bt++) {
          const bt = this.cursor;
          if (this.cursor = bt + 1 === jt ? 0 : bt + 1, this.deaths[bt] <= tt) return bt
        }
        return -1
      }
      written(tt, jt) {
        this.deaths[tt] = jt, tt >= this.highWater && (this.highWater = tt + 1), this.uploadFrom < 0 ? (this.uploadFrom = tt, this.uploadTo = tt + 1) : tt >= this.uploadFrom && 0 === this.wrapTo ? this.uploadTo = Math.max(this.uploadTo, tt + 1) : this.wrapTo = Math.max(this.wrapTo, tt + 1)
      }
      shiftTimes(tt) {
        const jt = this.records,
          bt = this.highWater * Wt.h;
        for (let dt = Wt.k.time; dt < bt; dt += Wt.h) jt[dt] -= tt;
        this.highWater > 0 && (this.uploadFrom = 0, this.uploadTo = this.highWater, this.wrapTo = 0)
      }
      takeUploads(tt) {
        this.uploadFrom >= 0 && (tt(this.uploadFrom, this.uploadTo), this.wrapTo > 0 && tt(0, this.wrapTo)), this.uploadFrom = -1, this.wrapTo = 0
      }
      liveCount(tt) {
        let jt = 0;
        for (let bt = 0; bt < this.highWater; bt++) this.deaths[bt] > tt && jt++;
        return jt
      }
      drawCount() {
        return this.highWater
      }
      drawStart() {
        return this.cursor < this.highWater ? this.cursor : 0
      }
    }
    var Qt = bt(38660),
      Ct = bt(40221),
      Jt = bt(40223),
      Vt = bt(40229);
    class pt {
      constructor() {
        this.particleEmitterType = new Jt.d, this.texture = null, this.blendMode = Vt.g, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = .01, this.gravity = qt.sI.Zero(), this.worldOffset = new qt.sI(0, 0, 0), this.color1 = new Qt.d(1, 1, 1, 1), this.color2 = new Qt.d(1, 1, 1, 1), this.colorDead = new Qt.d(0, 0, 0, 1), this.useRampGradients = !1, this.disposeOnStop = !1, this.colorGradients = null, this.velocityGradients = null, this.colorRemapGradients = null, this.rampGradients = null
      }
      get direction1() {
        var tt;
        return null !== (tt = It(this).direction1) && void 0 !== tt ? tt : qt.sI.Zero()
      }
      set direction1(tt) {
        const jt = It(this);
        jt.direction1 && (jt.direction1 = tt)
      }
      get direction2() {
        var tt;
        return null !== (tt = It(this).direction2) && void 0 !== tt ? tt : qt.sI.Zero()
      }
      set direction2(tt) {
        const jt = It(this);
        jt.direction2 && (jt.direction2 = tt)
      }
      get minEmitBox() {
        var tt;
        return null !== (tt = It(this).minEmitBox) && void 0 !== tt ? tt : qt.sI.Zero()
      }
      set minEmitBox(tt) {
        const jt = It(this);
        jt.minEmitBox && (jt.minEmitBox = tt)
      }
      get maxEmitBox() {
        var tt;
        return null !== (tt = It(this).maxEmitBox) && void 0 !== tt ? tt : qt.sI.Zero()
      }
      set maxEmitBox(tt) {
        const jt = It(this);
        jt.maxEmitBox && (jt.maxEmitBox = tt)
      }
      createBoxEmitter(tt, jt, bt, dt) {
        const qt = new Jt.d;
        return this.particleEmitterType = qt, qt.direction1 = tt, qt.direction2 = jt, qt.minEmitBox = bt, qt.maxEmitBox = dt, qt
      }
      addColorGradient(tt, jt, bt) {
        return this.colorGradients ??= [], this.colorGradients.push(new Ct.d(tt, jt, bt)), this.colorGradients.sort(Tt), this
      }
      removeColorGradient(tt) {
        return nt(this.colorGradients, tt), this
      }
      getColorGradients() {
        return this.colorGradients
      }
      addVelocityGradient(tt, jt, bt) {
        return this.velocityGradients ??= [], this.velocityGradients.push(new Ct.i(tt, jt, bt)), this.velocityGradients.sort(Tt), this
      }
      getVelocityGradients() {
        return this.velocityGradients
      }
      addColorRemapGradient(tt, jt, bt) {
        return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new Ct.i(tt, jt, bt)), this.colorRemapGradients.sort(Tt), this
      }
      getColorRemapGradients() {
        return this.colorRemapGradients
      }
      addRampGradient(tt, jt) {
        return this.rampGradients ??= [], this.rampGradients.push(new Ct.e(tt, jt)), this.rampGradients.sort(Tt), this
      }
      removeRampGradient(tt) {
        return nt(this.rampGradients, tt), this
      }
      getRampGradients() {
        return this.rampGradients
      }
    }

    function It(tt) {
      return tt.particleEmitterType
    }

    function Tt(tt, jt) {
      return tt.gradient < jt.gradient ? -1 : tt.gradient > jt.gradient ? 1 : 0
    }

    function nt(tt, jt) {
      const bt = tt ? tt.findIndex((tt => tt.gradient === jt)) : -1;
      bt >= 0 && tt.splice(bt, 1)
    }
    class ot extends pt {
      constructor(tt, jt, bt) {
        super(), this.name = tt, this.host = bt, this.onDispose = rt, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = qt.sI.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 / 0, this.newPartsExcess = 0, this.started = !1, this.stopped = !1, this.alive = !1, this.iI = !1, this.emitterMatrix = new qt.Matrix, this.inverseEmitterMatrix = new qt.Matrix, this.spawned = {
          position: new qt.sI,
          direction: new qt.sI
        }, this.ring = new Dt(jt)
      }
      get emitter() {
        return this.emitterValue
      }
      set emitter(tt) {
        var jt;
        null === (jt = this.emitterDisposed) || void 0 === jt || jt.remove(), this.emitterDisposed = null, this.emitterValue = tt, tt && zt(tt) && (this.emitterDisposed = tt.Zx.add((() => {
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
        return !this.iI && null !== this.emitterValue && this.host.canDraw(this)
      }
      dispose() {
        var tt;
        let jt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this.iI || (this.iI = !0, null === (tt = this.emitterDisposed) || void 0 === tt || tt.remove(), this.emitterDisposed = null, jt && ((0, Kt.B)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
      }
      reset() {
        this.liveUntil = -1 / 0, this.alive = !1, this.ring.clear()
      }
      getActiveCount() {
        return this.ring.liveCount(this.time)
      }
      animateIfActive(tt) {
        const jt = this.emitter;
        return !!jt && !(zt(jt) && !jt.isEnabled()) && this.animate(tt)
      }
      animate(tt) {
        if (!this.started) return !1;
        if (!this.isReady()) return this.endIfSpent(), !1;
        const jt = this.updateSpeed * tt;
        let bt;
        return this.manualEmitCount > -1 ? (bt = this.manualEmitCount, this.newPartsExcess = 0, this.manualEmitCount = 0) : (bt = this.emitRate * jt | 0, this.newPartsExcess += this.emitRate * jt - bt), this.newPartsExcess > 1 && (bt += this.newPartsExcess | 0, this.newPartsExcess -= this.newPartsExcess | 0), this.stopped && (bt = 0), this.alive = this.liveUntil > this.time, this.time += jt, this.time - this.epoch > 4096 && (this.ring.shiftTimes(this.time - this.epoch), this.epoch = this.time), bt > 0 && this.spawn(bt), !(this.stopped && !this.alive && this.end()) && (0 === this.manualEmitCount && this.disposeOnStop && (this.stopped = !0), !0)
      }
      endIfSpent() {
        this.started && this.stopped && !this.iI && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
      }
      end() {
        var tt;
        return this.started = !1, null === (tt = this.onAnimationEnd) || void 0 === tt || tt.call(this), !!this.iI || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
      }
      hasLiveParticles() {
        return this.liveUntil > this.time
      }
      drawOffset(tt, jt) {
        tt[jt] = this.anchor[0] + this.shift[0] + this.worldOffset.x, tt[jt + 1] = this.anchor[1] + this.shift[1] + this.worldOffset.y, tt[jt + 2] = this.anchor[2] + this.shift[2] + this.worldOffset.z
      }
      drawTime() {
        return this.time - this.epoch
      }
      zjt(tt, jt) {
        this.emitterValue && zt(this.emitterValue) ? (this.shift[0] -= tt[0], this.shift[1] -= tt[1], this.shift[2] -= tt[2]) : this.worldOffset.set(-jt[0], -jt[1], -jt[2])
      }
      spawn(tt) {
        var jt, bt;
        const Kt = this.emitterValue,
          Dt = zt(Kt) ? Kt.getWorldMatrix() : qt.Matrix.TranslationToRef(Kt.x, Kt.y, Kt.z, this.emitterMatrix);
        Dt.invertToRef(this.inverseEmitterMatrix);
        const {
          position: Qt,
          direction: Ct
        } = this.spawned, Jt = this.spawned, Vt = this.ring, pt = this.liveUntil <= this.time;
        pt && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, Vt.restart());
        const {
          records: It,
          recordBits: Tt
        } = Vt, nt = Wt.k, ot = null === (jt = this.getColorGradients()) || void 0 === jt ? void 0 : jt[0], rt = ot ? ot.color1 : this.color1, it = ot ? null !== (bt = ot.color2) && void 0 !== bt ? bt : ot.color1 : this.color2;
        for (let qt = 0; qt < tt; qt++) {
          const tt = Vt.freeSlot(this.time);
          if (tt < 0) break;
          const jt = (0, dt.RandomRange)(this.minLifeTime, this.maxLifeTime),
            bt = (0, dt.RandomRange)(this.minEmitPower, this.maxEmitPower);
          this.particleEmitterType.startPositionFunction(Dt, Qt, Jt, !1), this.particleEmitterType.startDirectionFunction(Dt, Ct, Jt, !1, this.inverseEmitterMatrix), 0 === bt ? Ct.set(0, 0, 0) : Ct.scaleInPlace(bt);
          const Kt = (0, dt.RandomRange)(this.minSize, this.maxSize);
          pt && 0 === qt && (this.anchor[0] = Qt.x, this.anchor[1] = Qt.y, this.anchor[2] = Qt.z);
          const ot = tt * Wt.h;
          It[ot + nt.position] = Qt.x - this.anchor[0] - this.shift[0], It[ot + nt.position + 1] = Qt.y - this.anchor[1] - this.shift[1], It[ot + nt.position + 2] = Qt.z - this.anchor[2] - this.shift[2], It[ot + nt.time] = this.time - this.epoch, It[ot + nt.direction] = Ct.x, It[ot + nt.direction + 1] = Ct.y, It[ot + nt.direction + 2] = Ct.z, It[ot + nt.lifeTime] = jt, It[ot + nt.size] = Kt, Tt[ot + nt.seed] = 4294967296 * Math.random() >>> 0;
          const Rt = Math.random();
          It[ot + nt.colour] = rt.r + (it.r - rt.r) * Rt, It[ot + nt.colour + 1] = rt.g + (it.g - rt.g) * Rt, It[ot + nt.colour + 2] = rt.b + (it.b - rt.b) * Rt, It[ot + nt.colour + 3] = rt.a + (it.a - rt.a) * Rt;
          const zt = this.time + jt;
          zt > this.liveUntil && (this.liveUntil = zt), Vt.written(tt, zt)
        }
      }
    }

    function rt() {}
    const it = 5;

    function Rt(tt, jt) {
      const bt = [];
      let dt = 0;
      for (const qt of tt) qt.isReady() || (dt++, bt.length < it && bt.push(`${jt} particle system ${qt.name}`));
      return dt > bt.length && bt.push(`${dt-bt.length} more ${jt} particle systems`), bt
    }

    function zt(tt) {
      return void 0 !== tt.position
    }
  },
  53957: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => ot,
      f: () => Dt,
      j: () => Wt,
      n: () => Ct
    });
    var dt = bt(38660),
      qt = bt(40221),
      Kt = bt(40213);

    function Wt(tt, jt, bt, dt) {
      const qt = Kt.z;
      jt.fill(0), tt.gravity.toArray(jt, qt.gravity), tt.colorDead.toArray(jt, qt.colorDead), bt[qt.ramp] = tt.useRampGradients ? 1 : 0;
      const Wt = tt.getColorGradients(),
        Dt = pt(tt, Wt, "colour", dt);
      bt[qt.colorCount] = Dt;
      for (let Kt = 0; Kt < Dt; Kt++) {
        var Qt;
        const tt = Wt[It(Wt, Kt)];
        jt[qt.colorPositions + Kt] = tt.gradient, tt.color1.toArray(jt, qt.color1 + 4 * Kt), (null !== (Qt = tt.color2) && void 0 !== Qt ? Qt : tt.color1).toArray(jt, qt.color2 + 4 * Kt)
      }
      const Ct = tt.getVelocityGradients(),
        Jt = pt(tt, Ct, "Vn", dt);
      bt[qt.velocityCount] = Jt;
      for (let Kt = 0; Kt < Jt; Kt++) it(jt, qt.Vn + 4 * Kt, Ct[It(Ct, Kt)]);
      const Vt = tt.useRampGradients ? tt.getColorRemapGradients() : null,
        Tt = pt(tt, Vt, "colour remap", dt);
      bt[qt.remapCount] = Tt;
      for (let Kt = 0; Kt < Tt; Kt++) it(jt, qt.remap + 4 * Kt, Vt[It(Vt, Kt)])
    }

    function Dt() {
      return {
        key: [],
        texels: new Uint8Array(4 * Kt.m)
      }
    }
    const Qt = [];

    function Ct(tt, jt) {
      return Jt(tt, Qt), !rt(Qt, jt.key) && (jt.key.length = 0, jt.key.push(...Qt), jt.key.length > 0 && function(tt, jt) {
        for (let bt = 0; bt < Kt.m; bt++) qt.k.GetCurrentGradient(bt / Kt.m, tt, ((tt, jt, bt) => {
          dt.Color3.LerpToRef(tt.color, jt.color, bt, Vt)
        })), jt[4 * bt] = 255 * Vt.r, jt[4 * bt + 1] = 255 * Vt.g, jt[4 * bt + 2] = 255 * Vt.b, jt[4 * bt + 3] = 255
      }(tt.getRampGradients(), jt.texels), !0)
    }

    function Jt(tt, jt) {
      jt.length = 0;
      const bt = tt.useRampGradients ? tt.getRampGradients() : null;
      if (null !== bt && void 0 !== bt && bt.length) {
        jt.push(bt.length);
        for (const tt of bt) jt.push(tt.gradient, tt.color.r, tt.color.g, tt.color.b)
      }
    }
    const Vt = new dt.Color3;

    function pt(tt, jt, bt, dt) {
      return jt ? jt.length > Kt.d ? (dt(`particleStops:${bt}`, `GPU particles use the first 2 and last ${Kt.d-2} of more than ${Kt.d} ${bt} gradient stops (${tt.name})`), Kt.d) : jt.length : 0
    }

    function It(tt, jt) {
      return jt < 2 || tt.length <= Kt.d ? jt : tt.length - Kt.d + jt
    }
    const Tt = new Float32Array(Kt.s),
      nt = new Uint32Array(Tt.buffer);

    function ot(tt, jt, bt) {
      return Wt(tt, Tt, nt, bt), jt && rt(nt, jt) ? null : nt.slice()
    }

    function rt(tt, jt) {
      if (tt.length !== jt.length) return !1;
      for (let bt = 0; bt < tt.length; bt++)
        if (tt[bt] !== jt[bt]) return !1;
      return !0
    }

    function it(tt, jt, bt) {
      var dt;
      tt[jt] = bt.gradient, tt[jt + 1] = bt.factor1, tt[jt + 2] = null !== (dt = bt.factor2) && void 0 !== dt ? dt : bt.factor1
    }
  },
  42987: (tt, jt, bt) => {
    function dt(tt, jt, bt) {
      const dt = jt * jt * 4,
        qt = tt[0].layers,
        Kt = qt * (tt.length - 1) + tt[tt.length - 1].layers,
        Wt = new Uint8Array(Kt * dt);
      tt.forEach(((jt, bt) => {
        const Kt = bt + 1 < tt.length ? Math.min(jt.layers, qt) : jt.layers;
        Wt.set(new Uint8Array(jt.pixels.buffer, jt.pixels.byteOffset, Kt * dt), bt * qt * dt)
      }));
      const Dt = Math.max(1, Math.min(Kt, bt || Kt));
      if (Dt === Kt) return [{
        pixels: Wt,
        layers: Kt
      }];
      const Qt = [];
      for (let Ct = 0; Ct < Kt; Ct += Dt) {
        const tt = Math.min(Kt, Ct + Dt);
        Qt.push({
          pixels: Wt.slice(Ct * dt, tt * dt),
          layers: tt - Ct
        })
      }
      return Qt
    }
    bt.d(jt, {
      c: () => dt,
      g: () => Kt
    });
    const qt = new WeakMap;

    function Kt(tt, jt, bt) {
      var dt, Kt;
      const Wt = null !== (dt = qt.get(tt)) && void 0 !== dt ? dt : new Map;
      qt.set(tt, Wt);
      const Dt = null !== (Kt = Wt.get(jt[0])) && void 0 !== Kt ? Kt : [];
      Wt.set(jt[0], Dt);
      const Qt = Dt.find((tt => tt.urls.length === jt.length && tt.urls.every(((tt, bt) => tt === jt[bt]))));
      if (Qt) return Qt.built;
      const Ct = {
        urls: [...jt],
        built: bt()
      };
      return Dt.push(Ct), Ct.built.catch((() => {
        Dt.splice(Dt.indexOf(Ct), 1)
      })), Ct.built
    }
  },
  40229: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt,
      g: () => qt,
      i: () => Qt,
      k: () => Vt
    });
    var dt = bt(38654);
    const qt = 0,
      Kt = 3,
      Wt = 4,
      Dt = new Map([
        [qt, dt.b.ALPHA_ONEONE],
        [1, dt.b.ALPHA_COMBINE],
        [2, dt.b.ALPHA_ADD],
        [Kt, dt.b.ALPHA_MULTIPLY],
        [-1, dt.b.ALPHA_SUBTRACT]
      ]);

    function Qt(tt) {
      var jt;
      return null !== (jt = Dt.get(tt)) && void 0 !== jt ? jt : tt
    }
    const Ct = [Kt, 2],
      Jt = new Map;

    function Vt(tt) {
      if (tt === Wt) return Ct;
      let jt = Jt.get(tt);
      return jt || (jt = [tt], Jt.set(tt, jt)), jt
    }
  },
  53955: (tt, jt, bt) => {
    function dt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const jt = new Set;
      return (bt, dt) => {
        jt.has(bt) || (jt.add(bt), console.warn(tt + dt))
      }
    }
    bt.d(jt, {
      e: () => dt
    })
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);