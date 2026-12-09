export const id = 0;
export const ids = [0];
export const modules = {
  45922: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      CapeMaterialPlugin: () => It,
      HueTintMaterialPlugin: () => Qt,
      LifeformMaterialPlugin: () => Yt,
      OverlayMaterialPlugin: () => Bt
    });
    var Lt = ht(45927),
      Rt = ht(42218);
    class At extends((0, Lt.d)(Rt.e)) {}(0, Lt.f)(Rt.e, At);
    var bt = ht(41455);
    class Ut extends((0, Lt.d)(bt.h)) {}(0, Lt.f)(bt.h, Ut);
    var Gt = ht(42044);
    class et extends((0, Lt.d)(Gt.h)) {}(0, Lt.f)(Gt.h, et);
    var kt = ht(41478),
      mt = ht(45088),
      Tt = ht(41470);
    class Ot extends((0, Lt.d)(Tt.g)) {
      constructor(tt, pt, ht) {
        super(tt, pt, ht), (0, kt.j)(tt)
      }
      dispose(tt) {
        (0, kt.m)(this._material), super.dispose(tt)
      }
    }(0, Lt.f)(Tt.g, Ot), (0, Tt.j)({
      disableUnusedSpecularTerm: Lt.c,
      isLightingDisabled: tt => tt instanceof mt.StandardMaterial && tt.disableLighting
    });
    var rt = ht(42979);
    class ft extends((0, Lt.d)(rt.f)) {}(0, Lt.f)(rt.f, ft);
    var Kt = ht(43098),
      it = ht(41332),
      qt = ht(42326),
      ot = ht(41465);
    class It extends((0, Lt.d)(Kt.e)) {}(0, Lt.f)(Kt.e, It);
    class Qt extends((0, Lt.d)(it.b)) {}(0, Lt.f)(it.b, Qt);
    class Yt extends((0, Lt.d)(qt.k)) {}(0, Lt.f)(qt.k, Yt);
    class Bt extends((0, Lt.d)(ot.b)) {}(0, Lt.f)(ot.b, Bt)
  },
  57714: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      addBabylonLights: () => lp,
      createSceneParticleSystem: () => Wp,
      default: () => gp
    });
    var Lt = ht(57720),
      Rt = (ht(44809), ht(45915), ht(45324), ht(57737)),
      At = ht(41327),
      bt = ht(41223),
      Ut = ht(57743),
      Gt = ht(57750),
      et = ht(41388),
      kt = (ht(45927), ht(57762)),
      mt = ht(57758),
      Tt = ht(43022),
      Ot = ht(57766),
      rt = ht(44701),
      ft = ht(43e3);
    const Kt = "gpuParticles",
      it = "gpuParticlesSummed",
      qt = ft.w,
      ot = tt => tt / 4,
      It = (tt, pt, ht, Lt) => Array.from({
        length: pt
      }, ((Rt, At) => `(${((tt,pt,ht)=>0===pt?`${tt} < 1`:pt===ht-1?`${tt} >= ${pt}`:`${tt} == ${pt}`)(tt,At,pt)} ? ${ht(At)} : ${Lt})`)).join("\n\t\t+ "),
      Qt = (tt, pt, ht) => `vec4 ${tt}(int i) {\n\treturn ${It("i",ht,(tt=>`gpuParticleSystem[${pt+tt}]`),"vec4(0.0)")};\n}\n`,
      Yt = `\n${Qt("colorPositionsAt",ot(qt.colorPositions),ft.d/4)}\n${Qt("color1At",ot(qt.color1),ft.d)}\n${Qt("color2At",ot(qt.color2),ft.d)}\n${Qt("velocityAt",ot(qt.sK),ft.d)}\n${Qt("remapStopAt",ot(qt.remap),ft.d)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${It("j",4,(tt=>`v[${tt}]`),"0.0")};\n}\n`,
      Bt = (tt, pt, ht, Lt) => tt ? `${ht}(${Lt})` : `gpuParticleSystem[${pt} + ${Lt}]`,
      Dt = tt => `gpuParticleSystem[${tt>>2}].${"xyzw"[3&tt]}`,
      Mt = tt => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${ft.d}\n#define COLOR_POSITIONS ${ot(qt.colorPositions)}\n#define COLOR1 ${ot(qt.color1)}\n#define COLOR2 ${ot(qt.color2)}\n#define VELOCITY ${ot(qt.sK)}\n#define REMAP ${ot(qt.remap)}\n#define RECORDS_PER_ROW ${ft.p}\n\nuniform mat4 gpuParticleView;\nuniform mat4 gpuParticleProjection;\nuniform vec4 gpuParticleSystem[${ft.s/4}];\n// The records' frame offset and the system's clock; the slot drawn first (the oldest) and the slots in use.\nuniform vec4 gpuParticleFrame;\nuniform vec2 gpuParticleRange;\nuniform usampler2D gpuParticleRecords;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvec3 gravity() { return vec3(${Dt(qt.gravity)}, ${Dt(qt.gravity+1)}, ${Dt(qt.gravity+2)}); }\nint colorCount() { return int(${Dt(qt.colorCount)}); }\nvec4 colorDead() { return gpuParticleSystem[${ot(qt.colorDead)}]; }\nint velocityCount() { return int(${Dt(qt.velocityCount)}); }\nint remapCount() { return int(${Dt(qt.remapCount)}); }\n${tt?Yt:""}\nuint hash(uint v) {\n\tuint state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tuint top = state >> 28u;\n\tuint bits0 = state >> 4u;\n\tuint bits1 = (top & 1u) != 0u ? bits0 >> 1u : bits0;\n\tuint bits2 = (top & 2u) != 0u ? bits1 >> 2u : bits1;\n\tuint bits3 = (top & 4u) != 0u ? bits2 >> 4u : bits2;\n\tuint word = (((top & 8u) != 0u ? bits3 >> 8u : bits3) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfloat random(uint seed, int stop) {\n\treturn float(hash(seed ^ (uint(stop) * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfloat colourPosition(int i) {\n\treturn ${tt?"componentAt(colorPositionsAt(i / 4), i % 4)":"gpuParticleSystem[COLOR_POSITIONS + i / 4][i % 4]"};\n}\n\nvec4 stopColour(int i, uint seed) {\n\treturn mix(${Bt(tt,"COLOR1","color1At","i")}, ${Bt(tt,"COLOR2","color2At","i")}, random(seed, i));\n}\n\nfloat velocityFactor(int i, uint seed) {\n\tvec4 stop = ${Bt(tt,"VELOCITY","velocityAt","i")};\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\nvec4 colourAt(vec4 colour0, float age, float ratio, uint seed) {\n\tint n = colorCount();\n\tvec4 colour;\n\tif (n == 0) {\n\t\tcolour = mix(colour0, colorDead(), ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0, seed);\n\t} else if (ratio < colourPosition(0)) {\n\t\tcolour = stopColour(min(1, n - 1), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1, seed);\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tfloat a = colourPosition(i);\n\t\t\tfloat b = colourPosition(i + 1);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tfloat scale = b > a ? (ratio - a) / (b - a) : 0.0;\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\nvec3 travel(float alpha, float beta, vec3 d, vec3 g, float s0, float s1) {\n\tfloat ds = s1 - s0;\n\tfloat ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tfloat ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\nvec3 displacement(vec3 d, float age, float life, uint seed) {\n\tvec3 g = gravity();\n\tint n = velocityCount();\n\tif (n == 0) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvec3 total = vec3(0.0);\n\tfloat beforeFirst = min(age, gpuParticleSystem[VELOCITY].x * life);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1, n - 1), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (int i = 0; i + 1 < n; i++) {\n\t\tfloat a = ${Bt(tt,"VELOCITY","velocityAt","i")}.x * life;\n\t\tfloat b = ${Bt(tt,"VELOCITY","velocityAt","i + 1")}.x * life;\n\t\tfloat lo = max(a, 0.0);\n\t\tfloat hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tfloat fa = velocityFactor(i, seed);\n\t\t\tfloat beta = (velocityFactor(i + 1, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tfloat afterLast = max(${Bt(tt,"VELOCITY","velocityAt","n - 1")}.x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\nvec4 remapAt(float age, float ratio) {\n\tint n = remapCount();\n\tif (n == 0 || age == 0.0) {\n\t\treturn vec4(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvec2 stop = ${Bt(tt,"REMAP","remapStopAt","n - 1")}.yz;\n\tif (ratio < gpuParticleSystem[REMAP].x) {\n\t\tstop = gpuParticleSystem[REMAP].yz;\n\t} else {\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tvec4 a = ${Bt(tt,"REMAP","remapStopAt","i")};\n\t\t\tvec4 b = ${Bt(tt,"REMAP","remapStopAt","i + 1")};\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, b.x > a.x ? (ratio - a.x) / (b.x - a.x) : 0.0);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\nvoid main(void) {\n\t// No division by a variable: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 is suspected of dividing by a uniform wrongly\n\tint count = int(gpuParticleRange.y);\n\tint unwrapped = int(gpuParticleRange.x) + gl_InstanceID;\n\t// One wrap, as start < count and the draw's instances are count (gpuParticleRing.ts)\n\tint slot = unwrapped >= count ? unwrapped - count : unwrapped;\n\tivec2 at = ivec2((slot % RECORDS_PER_ROW) * 4, slot / RECORDS_PER_ROW);\n\tvec4 spawn = uintBitsToFloat(texelFetch(gpuParticleRecords, at, 0));\n\tvec4 velocity = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(1, 0), 0));\n\tuvec4 sizeSeed = texelFetch(gpuParticleRecords, at + ivec2(2, 0), 0);\n\tvec4 colour0 = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(3, 0), 0));\n\tfloat age = gpuParticleFrame.w - spawn.w;\n\tfloat life = velocity.w;\n\t// The strip's corners: (0, 0), (1, 0), (0, 1), (1, 1).\n\tvec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));\n\tvUV = corner;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tgl_Position = vec4(0.0, 0.0, 2.0, 1.0);\n\t\tvColor = vec4(0.0);\n\t\tvRemap = vec4(0.0, 1.0, 0.0, 1.0);\n\t\treturn;\n\t}\n\tfloat ratio = age / life;\n\tuint seed = sizeSeed.y;\n\tvec3 centre = gpuParticleFrame.xyz + spawn.xyz + displacement(velocity.xyz, age, life, seed);\n\t// particles.vertex's billboard: the corner offset in view space.\n\tvec3 viewPos = (gpuParticleView * vec4(centre, 1.0)).xyz + vec3((corner - 0.5) * uintBitsToFloat(sizeSeed.x), 0.0);\n\tgl_Position = gpuParticleProjection * vec4(viewPos, 1.0);\n\tvColor = colourAt(colour0, age, ratio, seed);\n\tvRemap = remapAt(age, ratio);\n}\n`,
      Ct = "\nprecision highp float;\n\nuniform sampler2D gpuParticleTexture;\nuniform sampler2D gpuParticleRampTexture;\nuniform float gpuParticleRamp;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvoid main(void) {\n\tvec4 textureColour = texture2D(gpuParticleTexture, vUV);\n\tvec4 colour = textureColour * vColor;\n\tif (gpuParticleRamp != 0.0) {\n\t\tfloat alpha = colour.a;\n\t\tfloat index = clamp((alpha - vRemap.x) / vRemap.y, 0.0, 1.0);\n\t\tvec4 rampColour = texture2D(gpuParticleRampTexture, vec2(1.0 - index, 0.0));\n\t\tcolour = vec4(colour.rgb * rampColour.rgb, clamp((alpha * rampColour.a - vRemap.z) / vRemap.w, 0.0, 1.0));\n\t}\n#ifdef MULTIPLY_PASS\n\t// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\n\tfloat sourceAlpha = vColor.a * textureColour.a;\n\tcolour.rgb = colour.rgb * sourceAlpha + vec3(1.0 - sourceAlpha);\n#endif\n\tgl_FragColor = colour;\n}\n";
    rt.d.ShadersStore[`${Kt}VertexShader`] = Mt(!1), rt.d.ShadersStore[`${Kt}PixelShader`] = Ct, rt.d.ShadersStore[`${it}VertexShader`] = Mt(!0), rt.d.ShadersStore[`${it}PixelShader`] = Ct;
    const jt = ["gpuParticleView", "gpuParticleProjection", "gpuParticleSystem", "gpuParticleFrame", "gpuParticleRange", "gpuParticleRamp"],
      lt = ["gpuParticleTexture", "gpuParticleRampTexture", "gpuParticleRecords"];
    var Xt = ht(42992),
      st = ht(57772);
    class dt extends Xt.b {
      constructor(tt, pt, ht, Lt) {
        super(tt, pt, ht), this.renderer = ht, this.bK = Lt, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(ft.s), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.rampTexels = (0, st.g)(), this.engine = void 0, this.animatedFrame = -1, this.uploadSlots = (tt, pt) => {
          const {
            engine: ht
          } = this, Lt = ht._gl;
          ht._bindTextureDirectly(Lt.TEXTURE_2D, this.records, !0), ht._unpackFlipY(!1);
          const Rt = this.ring.recordBits;
          for (let At = tt; At < pt;) {
            const tt = Math.floor(At / ft.p),
              ht = Math.min(pt, (tt + 1) * ft.p);
            Lt.texSubImage2D(Lt.TEXTURE_2D, 0, At % ft.p * 4, tt, 4 * (ht - At), 1, Lt.RGBA_INTEGER, Lt.UNSIGNED_INT, Rt, At * ft.f), At = ht
          }
          ht._bindTextureDirectly(Lt.TEXTURE_2D, null)
        }, this.id = tt;
        const Rt = Lt.Vr();
        this.engine = Rt;
        const At = Math.max(1, pt),
          bt = Math.min(At, ft.p);
        this.records = Rt.createRawTexture(null, 4 * bt, Math.ceil(At / bt), kt.d.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, kt.d.TEXTURE_NEAREST_SAMPLINGMODE, null, kt.d.TEXTURETYPE_UNSIGNED_INTEGER)
      }
      animate() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.bK.getAnimationRatio() || 1;
        const pt = this.bK.getFrameId();
        if (pt === this.animatedFrame) return !1;
        const ht = super.animate(tt);
        return ht && (this.animatedFrame = pt, this.ring.takeUploads(this.uploadSlots)), ht
      }
      render() {
        return this.renderer.render(this)
      }
      rebuild() {}
      clone() {
        return null
      }
      prepareDraw(tt) {
        (0, st.i)(this, this.uniforms, this.uniformBits, tt);
        for (const ht of ft.v) this.uniforms[ht] = this.uniformBits[ht];
        var pt;
        (0, st.m)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (pt = this.ramp) || void 0 === pt || pt.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = mt.d.CreateRGBATexture(this.rampTexels.texels, ft.m, 1, this.bK, !1, !1, kt.d.TEXTURE_NEAREST_SAMPLINGMODE))
      }
      releaseGl() {
        var tt;
        this.records.dispose(), null === (tt = this.ramp) || void 0 === tt || tt.dispose(), this.ramp = null
      }
    }
    const Wt = "the context was lost before the programs linked";
    class ut {
      constructor(tt, pt) {
        this.bK = tt, this.reportFailure = pt, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = Kt, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32Array(4), this.warnOnce = (0, Ot.c)(), this.engine = tt.Vr(), this.whiteRamp = mt.d.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, tt, !1, !1, kt.d.TEXTURE_NEAREST_SAMPLINGMODE);
        const ht = this.linkPair(Kt),
          Lt = null !== ht && ht !== Wt ? this.linkPair(it) : ht;
        null === Lt && null !== ht ? (console.warn(`GPU particles link their fallback here: ${ht}`), this.reportFailure(ht, !0)) : null !== Lt && this.fail(Lt === Wt ? Wt : null !== ht && void 0 !== ht ? ht : Lt)
      }
      Z2(tt, pt) {
        const ht = ft.p * this.engine.getCaps().maxTextureSize;
        pt > ht && this.warnOnce(`capacity:${tt}`, `particle system ${tt} holds ${ht} particles, not ${pt}: its records texture's limit`);
        const Lt = new dt(tt, Math.min(pt, ht), this, this.bK);
        return this.bK.addParticleSystem(Lt), Lt
      }
      canDraw(tt) {
        var pt, ht;
        if (this.failed || null === (pt = tt.texture) || void 0 === pt || null === (ht = pt.mirror) || void 0 === ht || !ht.isReady()) return !1;
        for (const Lt of (0, Tt.i)(tt.blendMode))
          if (!this.effectFor(Lt).isReady()) return !1;
        return !0
      }
      disposeStopped(tt) {
        this.bK._toBeDisposed.push(tt)
      }
      remove(tt) {
        this.bK.removeParticleSystem(tt), tt.releaseGl()
      }
      render(tt) {
        var pt;
        if (!tt.isReady() || !tt.hasLiveParticles()) return 0;
        const {
          engine: ht,
          bK: Lt,
          frame: Rt
        } = this;
        tt.prepareDraw(this.warnOnce), tt.drawOffset(Rt, 0), Rt[3] = tt.drawTime();
        const At = tt.ring.drawStart(),
          bt = tt.ring.drawCount(),
          Ut = null !== (pt = tt.ramp) && void 0 !== pt ? pt : this.whiteRamp;
        ht.setState(!1);
        for (const Gt of (0, Tt.i)(tt.blendMode)) {
          const pt = this.effectFor(Gt);
          ht.enableEffect(pt), pt.setTexture("gpuParticleTexture", tt.texture.mirror), pt.setTexture("gpuParticleRampTexture", Ut), pt._bindTexture("gpuParticleRecords", tt.records), pt.setMatrix("gpuParticleView", Lt.getViewMatrix()), pt.setMatrix("gpuParticleProjection", Lt.getProjectionMatrix()), pt.setFloatArray4("gpuParticleSystem", tt.uniforms), pt.setFloat4("gpuParticleFrame", Rt[0], Rt[1], Rt[2], Rt[3]), pt.setFloat2("gpuParticleRange", At, bt), pt.setFloat("gpuParticleRamp", tt.uniforms[ft.w.ramp]), ht.bindBuffers(this.vertexBuffers, null, pt), ht.setAlphaMode((0, Tt.f)(Gt)), ht.drawArraysType(kt.d.MATERIAL_TriangleStripDrawMode, 0, 4, bt), pt._bindTexture("gpuParticleRecords", null)
        }
        return ht.setAlphaMode(kt.d.ALPHA_DISABLE), bt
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
        const pt = tt.getPipelineContext(),
          ht = this.gl();
        ht && null === this.pairFailure && (!pt || pt.isParallelCompiled && !pt.program ? this.warnOnce("asyncProgram", "GPU particles: Babylon made a particle program asynchronously, so a failed link shows only after the first systems are made") : pt.isParallelCompiled && pt.program && (ht.getProgramParameter(pt.program, ht.LINK_STATUS) || this.programFailed(function(tt, pt, ht) {
          if (tt.isContextLost()) return Wt;
          for (const [Lt, Rt] of [
              ["VERTEX SHADER", pt.vertexShader],
              ["FRAGMENT SHADER", pt.fragmentShader]
            ]) {
            const pt = Rt && !tt.getShaderParameter(Rt, tt.COMPILE_STATUS) ? tt.getShaderInfoLog(Rt) : null;
            if (pt) return `${Lt} ${pt}`
          }
          return tt.getProgramInfoLog(ht) || "a program did not link"
        }(ht, pt, pt.program))))
      }
      gl() {
        return this.engine._gl
      }
      effectFor(tt) {
        return tt === Tt.d ? this.multiplyEffect : this.effect
      }
      createEffect(tt, pt) {
        return this.engine.createEffect(tt, [], jt, lt, pt, void 0, void 0, ((pt, ht) => {
          var Lt;
          tt === this.shader && this.programFailed(null !== (Lt = this.gl()) && void 0 !== Lt && Lt.isContextLost() ? Wt : function(tt) {
            const pt = tt.split("\n    at ")[0];
            return /^\S*@\S*:\d+:\d+/.test(pt) ? "a program failed, its log not in this browser's stack" : pt.replace(/^Error: /, "")
          }(ht))
        }))
      }
      programFailed(tt) {
        this.linkingPair ? this.pairFailure ??= tt : this.fail(tt)
      }
      fail(tt) {
        if (!this.failed) {
          this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${tt}`), this.reportFailure(tt, !1);
          for (const tt of this.bK.eW.slice()) tt instanceof dt && tt.disposeOnStop && tt.dispose()
        }
      }
    }
    var Pt = ht(44670);
    class gt extends Pt.c {
      createEffect() {
        const tt = super.createEffect(...arguments);
        return nt(tt), Ft.has(tt) || (Ft.add(tt), tt.onCompileObservable.add((() => {
          nt(tt)
        }))), tt
      }
    }
    const Ft = new WeakSet;

    function nt(tt) {
      tt._vertexSourceCodeBeforeMigration = "", tt._fragmentSourceCodeBeforeMigration = ""
    }
    var vt = ht(45033),
      Zt = ht(45901),
      yt = ht(44788),
      Nt = ht(44997),
      wt = ht(44993),
      xt = ht(44918),
      Ht = ht(45978),
      Vt = ht(41689),
      ct = ht(57779),
      zt = ht(57788),
      Et = ht(57794),
      St = ht(44943),
      Jt = ht(5297),
      tp = ht(41543),
      pp = ht(45146),
      hp = ht(41635),
      Lp = ht(41568);

    function Rp(tt) {
      if (tt.visibility < 1 || !tt.isVisible || !tt.isEnabled() || tt.metadata[Lp.f] || !tt.isReady()) return !0;
      const pt = tt.FX;
      if (!pt || 0 === pt.length) return !0;
      for (let ht = 0; ht < pt.length; ht++) {
        const Lt = pt[ht],
          Rt = Lt.Jr();
        if (!Rt || !Rt.isReadyForSubMesh(tt, Lt, !1)) return !0
      }
      return !1
    }
    class Ap {
      constructor(tt, pt) {
        this.FT = tt, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, pt.onBeforeActiveMeshesEvaluationObservable.add((() => {
          this.armed = !0
        }))
      }
      Mm(tt) {
        var pt;
        const ht = this.armed;
        if (this.armed = !1, this.vis = null, !ht) return !1;
        this.culled = 0;
        const {
          FT: Lt
        } = this, Rt = null === (pt = Lt.nC) || void 0 === pt ? void 0 : pt.visibility;
        if (!Rt || !tt || Lt.Wm.ff) return !1;
        if (!(Lt.Zm.ekt[0] >= hp.i)) return !1;
        const At = tt.getProjectionMatrix().m;
        if (0 !== At[15]) return !1;
        const bt = Lt.tO,
          Ut = tt.globalPosition,
          Gt = this.eye;
        return Gt[0] = Ut.x + bt[0], Gt[1] = Ut.y + bt[1], Gt[2] = Ut.z + bt[2], !!Rt.eyeClear(Gt[0], Gt[1], Gt[2], tt.minZ, At, Lt.Zm) && (this.vis = Rt, this.passable.clear(), this.count = 0, !0)
      }
      see(tt, pt) {
        const ht = this.count++;
        if (ht === this.cellSlots.length) {
          const tt = new Int32Array(2 * ht);
          tt.set(this.cellSlots), this.cellSlots = tt
        }
        this.cellSlots[ht] = pt, this.meshes[ht] = tt
      }
      seeThrough(tt) {
        this.passable.add(tt)
      }
      finish(tt, pt) {
        const {
          vis: ht,
          eye: Lt,
          meshes: Rt,
          count: At,
          cellSlots: bt
        } = this, {
          Zm: Ut
        } = this.FT, [Gt, et] = Ut.ekt, kt = null !== ht && ht.update(Lt[0], Lt[1], Lt[2], Ut.Dm, Gt, et, this.passable);
        let mt = 0;
        for (let Tt = 0; Tt < At; Tt++) {
          const Lt = Rt[Tt];
          if (kt) {
            const tt = 3 * bt[Tt];
            if (tt >= 0 && !ht.isDrawn(pt[tt], pt[tt + 1], pt[tt + 2])) {
              mt++;
              continue
            }
          }
          St.f.prototype.push.call(tt, Lt)
        }
        Rt.fill(null, 0, At), this.count = 0, this.vis = null, this.culled = mt
      }
    }
    var bp = ht(41615),
      Up = ht(41555),
      Gp = ht(45120),
      ep = ht(57798),
      kp = ht(45129),
      mp = ht(45047);
    let Tp = 1;
    const Op = new WeakSet;

    function rp() {
      return Tp
    }

    function fp() {
      Tp = Tp >= 1073741823 ? 1 : Tp + 1
    }

    function Kp(tt) {
      const pt = tt.metadata;
      if (!pt || !0 !== pt[tp.u]) return;
      const ht = pt[tp.A],
        Lt = null === ht || void 0 === ht ? void 0 : ht._noaStamps;
      if (!ht || !Lt) return;
      const Rt = ht.entries.indexOf(tt);
      Rt >= 0 && (Lt[Rt] = 0)
    }

    function ip(tt) {
      const pt = tt.FX;
      for (let ht = 0; ht < pt.length; ht++) {
        const tt = pt[ht].Jr();
        if (tt && !tt.isFrozen) return !1
      }
      for (let ht = 0; ht < pt.length; ht++) {
        const tt = pt[ht].Jr();
        tt && Op.add(tt)
      }
      return !0
    }
    let qp = !1;
    const op = new WeakSet;

    function Ip(tt, pt) {
      const ht = tt[pt];
      if ("function" !== typeof ht) throw new Error(`terrainDrawState: Babylon has no ${pt} to hook`);
      return ht
    }

    function Qp(tt, pt, ht, Lt, Rt) {
      const At = ht.Zm.Dm,
        bt = new Map;
      let Ut = 0;
      const Gt = new Ap(ht, tt),
        et = new bp.e(At, tt.Vr());
      ! function(tt) {
        if (op.has(tt) || (op.add(tt), tt.onContextLostObservable.add(fp), tt.Hr.add(fp)), qp) return;
        qp = !0;
        const pt = ep.d.prototype,
          ht = Ip(pt, "_markSubMeshesAsDirty");
        Object.assign(pt, {
          _markSubMeshesAsDirty(tt) {
            ht.call(this, tt), Kp(this)
          }
        });
        const Lt = Ip(mp.c.prototype, "_syncParentEnabledState");
        Object.assign(mp.c.prototype, {
          _syncParentEnabledState() {
            Lt.call(this), Kp(this)
          }
        });
        const Rt = Ip(kp.d.prototype, "resetDrawCache");
        kp.d.prototype.resetDrawCache = function(tt, pt) {
          Rt.call(this, tt, pt), Kp(this.getMesh())
        };
        const At = Gp.b.prototype,
          bt = Ip(At, "markDirty");
        At.markDirty = function(tt) {
          bt.call(this, tt), Op.has(this) && fp()
        };
        const Ut = Ip(At, "_markAllSubMeshesAsDirty");
        Object.assign(At, {
          _markAllSubMeshesAsDirty(tt) {
            Ut.call(this, tt), Op.has(this) && fp()
          }
        })
      }(tt.Vr());
      let kt = new Float64Array(384),
        mt = new Int32Array(64),
        Tt = new Uint8Array(64),
        Ot = new Float64Array(64),
        rt = new Int32Array(192),
        ft = 0;
      const Kt = [],
        it = new Float64Array(24),
        qt = () => {
          const tt = Kt.pop();
          return void 0 !== tt ? (mt[tt] = 0, tt) : (ft === mt.length && (kt = Yp(kt, new Float64Array(2 * kt.length)), mt = Yp(mt, new Int32Array(2 * mt.length)), Tt = Yp(Tt, new Uint8Array(2 * Tt.length)), Ot = Yp(Ot, new Float64Array(2 * Ot.length)), rt = Yp(rt, new Int32Array(2 * rt.length))), ft++)
        },
        ot = tt => {
          const pt = 6 * tt._noaSlot,
            ht = tt.Kkt[0],
            Lt = tt.Kkt[1];
          kt[pt] = ht.x, kt[pt + 1] = ht.y, kt[pt + 2] = ht.z, kt[pt + 3] = Lt.x, kt[pt + 4] = Lt.y, kt[pt + 5] = Lt.z
        },
        It = (tt, pt, ht) => {
          if (!ht) return Gt.see(tt, -1), !1;
          const Lt = Rp(tt);
          return Lt && Gt.seeThrough(Ot[pt]), Gt.see(tt, pt), !Lt
        };
      let Qt = -1;
      return tt.getActiveMeshCandidates = () => {
        const ht = tt.frustumPlanes,
          Lt = pt._selectionContent;
        Lt.reset(), (ht => {
          const Lt = tt.frustumPlanes;
          Ut = Ut + 1 | 0 || 1;
          const Rt = pt.blocks,
            At = Gt.Mm(tt.activeCamera),
            bt = At && !0;
          if (bt) {
            const pt = tt.Vr().currentRenderPassId;
            pt !== Qt && (Qt = pt, fp())
          }
          const et = rp(),
            Ot = bt && !1;
          Rt.length > 0 && function(tt, pt) {
            for (let ht = 0; ht < 6; ht++) {
              const Lt = tt[ht],
                Rt = Lt.normal;
              pt[4 * ht] = Rt.x, pt[4 * ht + 1] = Rt.y, pt[4 * ht + 2] = Rt.z, pt[4 * ht + 3] = Lt.d
            }
          }(Lt, it);
          const ft = kt,
            Kt = mt,
            qt = Tt;
          for (let tt = 0; tt < Rt.length; tt++) {
            const pt = Rt[tt];
            if (!pp.e.IsInFrustum(pt.Kkt, Lt)) continue;
            const kt = pt.entries;
            {
              const tt = pt._noaSlots,
                Lt = pt._noaStamps,
                Rt = pt._noaTerrain;
              for (let pt = 0; pt < kt.length; pt++) {
                const mt = tt[pt];
                if (Kt[mt] !== Ut && (Kt[mt] = Ut, qt[mt] = Bp(ft, 6 * mt, it) ? 1 : 0), 0 === qt[mt]) continue;
                const Tt = kt[pt];
                if (bt && Lt[pt] === et) Ot && 1 === Rt[pt] && Rp(Tt) && 0, Gt.see(Tt, 1 === Rt[pt] ? mt : -1);
                else if (bt) {
                  Lt[pt] = et;
                  const tt = !0 === Tt.metadata[Up.j];
                  Rt[pt] = tt ? 1 : 0;
                  const ht = It(Tt, mt, tt);
                  !tt || ht && ip(Tt) || (Lt[pt] = 0)
                } else At ? It(Tt, mt, !0 === Tt.metadata[Up.j]) : St.f.prototype.push.call(ht, Tt)
              }
              continue
            }
          }
          At && Gt.finish(ht, rt)
        })(Lt), et.apply(Lt, tt.activeCamera);
        const At = pt.fkt;
        for (let tt = 0; tt < At.length; tt++) {
          const pt = At[tt];
          pt.isEnabled() && St.f.prototype.push.call(Lt, pt)
        }
        return Rt(Lt, ht), Lt
      }, {
        ikt: () => Gt.culled,
        LUt: (tt, pt) => {
          const Rt = Math.floor(pt[0] / At),
            Ut = Math.floor(pt[1] / At),
            Gt = Math.floor(pt[2] / At),
            et = `${Rt}|${Ut}|${Gt}`;
          let kt = bt.get(et);
          if (!kt) {
            const tt = [0, 0, 0];
            ht.ZRt([Rt * At - 1, Ut * At - 1, Gt * At - 1], null, tt), kt = Object.assign(Lt(tt, At + 2), {
              qkt: et,
              okt: 0,
              _selectionId: 0,
              _inFrustum: !1,
              _noaSlot: qt()
            }), ot(kt), Ot[kt._noaSlot] = (0, Jt.g)(Rt, Ut, Gt), rt[3 * kt._noaSlot] = Rt, rt[3 * kt._noaSlot + 1] = Ut, rt[3 * kt._noaSlot + 2] = Gt, bt.set(et, kt)
          }
          kt.okt++, tt.metadata[tp.D] = kt
        },
        xJ: tt => {
          const pt = tt.metadata[tp.D];
          pt && (pt.okt--, pt.okt <= 0 && (bt.delete(pt.qkt), Kt.push(pt._noaSlot)), tt.metadata[tp.D] = null)
        },
        rkt: (tt, pt) => {
          const ht = tt,
            Lt = pt.metadata[tp.D];
          (ht._noaSlots ??= []).push(Lt._noaSlot), (ht._noaStamps ??= []).push(0), (ht._noaTerrain ??= []).push(0), ht.entries.push(pt)
        },
        removeEntry: (tt, pt) => {
          const ht = tt,
            Lt = ht.entries,
            Rt = Lt.indexOf(pt);
          if (Rt < 0) return;
          const At = ht._noaSlots,
            bt = ht._noaStamps,
            Ut = ht._noaTerrain,
            Gt = Lt.length - 1;
          Lt[Rt] = Lt[Gt], At[Rt] = At[Gt], bt[Rt] = bt[Gt], Ut[Rt] = Ut[Gt], Lt.pop(), At.pop(), bt.pop(), Ut.pop()
        },
        DLt: tt => {
          for (const pt of bt.values()) {
            pt.Ukt.Ikt(tt), pt.bkt.Ikt(tt);
            for (const ht of pt.Kkt) ht.Ikt(tt);
            ot(pt)
          }
        }
      }
    }

    function Yp(tt, pt) {
      return pt.set(tt), pt
    }

    function Bp(tt, pt, ht) {
      const Lt = tt[pt],
        Rt = tt[pt + 1],
        At = tt[pt + 2],
        bt = tt[pt + 3],
        Ut = tt[pt + 4],
        Gt = tt[pt + 5];
      for (let et = 0; et < 24; et += 4) {
        const tt = ht[et],
          pt = ht[et + 1],
          kt = ht[et + 2];
        if (!(tt * (tt >= 0 ? bt : Lt) + pt * (pt >= 0 ? Ut : Rt) + kt * (kt >= 0 ? Gt : At) + ht[et + 3] >= 0)) return !1
      }
      return !0
    }
    var Dp = ht(41964);
    class Mp {
      constructor(tt, pt) {
        var ht = tt.bK;
        ht.sbt(new Et.c(ht));
        var Lt = new ct.e(Gt);
        ht.Ykt = Lt, Lt.blocks = [];
        var Rt, At = {},
          Ut = [];
        this.textPlanes = Ut, this.ikt = () => Rt.ikt(), this.DLt = tt => {
          kt(Lt, tt), Rt.DLt(tt)
        }, this.LUt = (pt, ht, bt) => {
          if (!pt.metadata) throw new Error("Mesh should have mesh.metadata property");
          if (!pt.metadata[tp.A] && !pt.metadata[tp.r]) {
            if (!ht) {
              var Gt = Lt.fkt;
              if (pt.metadata[tp.H] && !pt.parent) {
                Gt = Ut;
                var kt = pt.I6().Dkt;
                pt.metadata[tp.I] = kt.center.length() + kt.radius, pt.zr = !0
              }
              return Gt.push(pt), pt.metadata[tp.m] = Gt, void(pt.metadata[tp.r] = !0)
            }
            var Tt = Math.floor(bt[0] / et),
              Ot = Math.floor(bt[1] / et),
              rt = Math.floor(bt[2] / et),
              ft = Tt + "|" + Ot + "|" + rt,
              Kt = At[ft];
            if (!Kt) {
              var it = [Tt * et, Ot * et, rt * et],
                qt = [0, 0, 0];
              tt.FT.ZRt(it, null, qt), Kt = mt(qt, et), Lt.blocks.push(Kt), At[ft] = Kt, Kt.qkt = ft
            }
            Rt.LUt(pt, bt), Rt.rkt(Kt, pt), Kt.okt = (Kt.okt || 0) + 1, pt.metadata[tp.A] = Kt, pt.metadata[tp.u] = !0, pt.zr = !0
          }
        }, this.xJ = tt => {
          if (tt.metadata) {
            tt.metadata[tp.r] && ((0, Jt.m)(tt.metadata[tp.m], tt), tt.metadata[tp.r] = !1), tt.metadata[tp.m] === Ut && (tt.zr = !1), tt.metadata[tp.m] = void 0, tt.metadata[tp.I] = void 0;
            var pt = tt.metadata[tp.A];
            pt && pt.entries && (tt.metadata[tp.u] && Rt.removeEntry(pt, tt), pt.okt--, pt.okt <= 0 && (delete At[pt.qkt], (0, Jt.m)(Lt.blocks, pt))), Rt.xJ(tt), tt.metadata[tp.A] = null, tt.metadata[tp.u] = !1
          }
        }, this.ALt = function(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (tt.metadata[tp.A]) {
            if (tt.metadata[tp.u] === pt) return;
            var ht = tt.metadata[tp.A];
            ht && ht.entries && (pt ? Rt.rkt(ht, tt) : Rt.removeEntry(ht, tt)), tt.metadata[tp.u] = pt
          } else {
            if (tt.metadata[tp.r] === pt) return;
            var At = tt.metadata[tp.m] || Lt.fkt;
            pt ? At.push(tt) : (0, Jt.m)(At, tt), tt.metadata[tp.r] = pt
          }
        };
        var Gt = () => {},
          et = pt * tt.FT.Zm.Dm,
          kt = (tt, pt) => {
            tt.blocks.forEach((tt => {
              tt.Ukt.Ikt(pt), tt.bkt.Ikt(pt), tt.Kkt.forEach((tt => tt.Ikt(pt))), tt.blocks && kt(tt, pt)
            }))
          },
          mt = (tt, pt) => {
            var ht = new bt.ar(tt[0], tt[1], tt[2]),
              Lt = new bt.ar(tt[0] + pt, tt[1] + pt, tt[2] + pt);
            return new zt.c(ht, Lt, void 0, void 0, void 0, Gt)
          };
        Rt = Qp(ht, Lt, tt.FT, mt, ((tt, pt) => {
          for (var ht = 0; ht < Ut.length; ht++) {
            var Lt = Ut[ht];
            Lt.isEnabled(!1) && ((0, Dp.e)(Lt, pt) && St.f.prototype.push.call(tt, Lt))
          }
        }))
      }
    }

    function Cp(tt) {
      const {
        holderPosition: pt,
        holderRotation: ht,
        Zpt: Lt,
        fov: Rt,
        near: At,
        far: bt
      } = tt.model.vpt, Ut = tt.Wkt;
      Ut.position.MLt(pt[0], pt[1], pt[2]), Ut.rotation.MLt(ht[0], ht[1], ht[2]);
      const Gt = tt.camera;
      Gt.position.MLt(Lt[0], Lt[1], Lt[2]), Gt.fov = Rt, Gt.minZ = At, Gt.maxZ = bt
    }

    function jp(tt) {
      const pt = tt.Vr(),
        ht = pt,
        Lt = ht._gl;
      if (!Lt || ht.Mf < 2 || pt.RUt || Lt.getParameter(Lt.DEPTH_BITS) < 24) return !1;
      const Rt = tt._renderingManager,
        At = Rt.getRenderingGroup(-1),
        bt = Rt.getRenderingGroup(0),
        Ut = Nt.e.prototype.render;
      return At.render = function(tt, pt, ht, Lt, Rt, At, Gt, et, kt) {
        (tt || bt._empty) && Ut.call(this, tt, pt, ht, Lt, Rt, At, Gt, et, kt)
      }, bt.render = function(tt, ht, Rt, bt) {
        let Gt = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          et = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          mt = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          Tt = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          Ot = arguments.length > 8 ? arguments[8] : void 0;
        tt ? Ut.call(this, tt, ht, Rt, bt, Gt, et, mt, Tt, Ot) : (pt.setAlphaMode(kt.d.ALPHA_DISABLE), Ut.call(this, null, !1, !1, bt, Gt, et, mt, !1), At._empty || (Lt.depthRange(1, 1), Ut.call(At, null, ht, Rt, bt, Gt, et, mt, Tt, Ot), Lt.depthRange(0, 1)), Ut.call(this, null, ht, Rt, bt, !1, !1, !1, Tt, Ot))
      }, !0
    }

    function lp(tt, pt) {
      return [pt, Vt.g].map(((pt, ht) => {
        const Lt = new Rt.c("light", bt.ar.FromArray(pt), tt);
        return Lt.diffuse = At.Color3.FromArray([1, 1, 1]), Lt.specular = At.Color3.FromArray([1, 1, 1]), Lt.intensity = Vt.e[ht], Lt
      }))
    }
    class Xp extends Gt.e {
      constructor() {
        super(...arguments), this.heldTexture = null
      }
      get texture() {
        return this.heldTexture
      }
      set texture(tt) {
        var pt;
        this.heldTexture = tt, this.particleTexture = null !== (pt = null === tt || void 0 === tt ? void 0 : tt.mirror) && void 0 !== pt ? pt : null
      }
      isEmitting() {
        return this.isStarted() && !this._stopped
      }
      dispose() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        tt && (this.particleTexture = null, (0, et.y)(this.heldTexture), this.heldTexture = null), super.dispose(tt, pt, ht)
      }
    }

    function sp(tt, pt, ht, Lt) {
      return pt && !pt.failed ? pt.Z2(ht, Lt) : new Xp(ht, Lt, tt)
    }
    const dp = new WeakMap;

    function Wp(tt, pt, ht) {
      var Lt;
      let Rt = null !== (Lt = dp.get(tt)) && void 0 !== Lt ? Lt : null;
      return !Rt && tt.Vr().Mf >= 2 && (Rt = new ut(tt, (pt => {
        console.error(`Particle programs failed in scene ${tt.uid}: ${pt}`)
      })), dp.set(tt, Rt)), sp(tt, Rt, pt, ht)
    }
    const Pp = Lt.c.Zero();
    const gp = {
      pbt: function(tt, pt) {
        return new gt(tt, pt.JV, {
          preserveDrawingBuffer: pt.preserveDrawingBuffer,
          powerPreference: "high-performance",
          alpha: !1,
          stencil: !1
        })
      },
      gkt: function(tt, pt) {
        ! function(tt, pt, ht) {
          const Lt = new xt.c(tt.engine);
          tt.bK = Lt, Lt.detachControl(), Lt.autoClear = !1, wt.b.MIN_RENDERINGGROUPS = -1;
          for (let At = wt.b.MIN_RENDERINGGROUPS; At <= 1; At++) Lt.setRenderingOrder(At, Nt.e.PainterSortCompare, Nt.e.PainterSortCompare, Nt.e.PainterSortCompare);
          Lt.setRenderingAutoClearDepthStencil(0, !1), yt.b.Enabled = !1, tt.lkt = new Mp(tt, Math.round(pt.skt)), tt.Wkt = new Zt.e("camHolder", Lt), tt.camera = new vt.b("camera", new bt.ar(0, 0, 0), Lt), tt.camera.parent = tt.Wkt, Cp(tt), (0, Vt.h)(tt, ((tt, pt, ht) => (0, Ht.e)(pt, ht, tt.bK))), Lt.clearColor = At.d.FromArray(pt.clearColor), Lt.ambientColor = At.Color3.FromArray(pt.ambientColor);
          const Rt = ht(Lt, pt.Pkt);
          Lt.onNewLightAddedObservable.add((tt => {
            Rt.some((pt => pt === tt)) || console.error(`Light "${tt.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
          })), Lt.skipPointerMovePicking = !0
        }(tt, pt, lp), jp(tt.bK)
      },
      dkt: Cp,
      setBabylonFog: function(tt, pt, ht, Lt) {
        const Rt = tt.bK;
        Rt.fogMode = 3, Rt.fogStart = pt, Rt.fogEnd = ht, Rt.fogColor.set(Lt[0], Lt[1], Lt[2])
      },
      nkt: function(tt, pt, ht) {
        return tt.engine.Mf >= 2 && !tt.vkt && (tt.vkt = new ut(tt.bK, tt.Zkt)), sp(tt.bK, tt.vkt, pt, ht)
      },
      wkt: function(tt, pt) {
        tt.bK.eW.forEach((ht => {
          if (ht instanceof dt) return void ht.DLt(pt, tt.FT.tO);
          const Lt = ht;
          if (Lt.emitter.getConnectedParticleSystems)
            for (const tt of Lt._particles) tt.position.set(tt.position.x - pt[0], tt.position.y - pt[1], tt.position.z - pt[2]);
          else {
            if (!Lt.worldOffset) throw new Error("Particle system has no world offset");
            Lt.worldOffset.x = -tt.FT.tO[0], Lt.worldOffset.y = -tt.FT.tO[1], Lt.worldOffset.z = -tt.FT.tO[2]
          }
        }))
      },
      linesFromArrays: function(tt, pt, ht) {
        const Lt = new Ut.d(pt, tt.bK, null, void 0, void 0, !1);
        return (0, Ht.c)(pt, ht, tt.bK, Lt), Lt
      },
      UK: Kp,
      Nkt: function(tt, pt) {
        return Pp.origin.Jw(pt.origin), Pp.direction.Jw(pt.direction), Pp.length = pt.length, Pp.epsilon = pt.epsilon, Pp.Nkt(tt, !1, void 0, !1, void 0, !0).pickedPoint
      }
    }
  },
  45927: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Nt,
      d: () => ot,
      f: () => Et
    });
    var Lt = ht(45088),
      Rt = ht(45931),
      At = ht(45983),
      bt = ht(45939),
      Ut = ht(42021),
      Gt = ht(42024),
      et = ht(42029),
      kt = ht(42033),
      mt = ht(41430),
      Tt = ht(41384),
      Ot = ht(41388),
      rt = ht(45947),
      ft = ht(41356),
      Kt = ht(41376),
      it = ht(41342);

    function qt(tt, pt) {
      return Object.assign((function(tt, ht, Lt, Rt) {
        return pt(this.featureState, tt, ht, Lt, Rt)
      }), {
        fm: tt
      })
    }

    function ot(tt) {
      const pt = class extends rt.e {
          constructor(pt, ht) {
            const Lt = (0, Kt.$)(pt),
              Rt = Lt && (0, Kt.r)(Lt, tt.name);
            for (var At = arguments.length, bt = new Array(At > 2 ? At - 2 : 0), Ut = 2; Ut < At; Ut++) bt[Ut - 2] = arguments[Ut];
            super(pt, tt.name, tt.priority, Rt ? Rt.defines : tt.defines(...bt), !1), this.featureState = void 0, this.featureState = ht, this._pluginManager._addPlugin(this), this._enable(!0), (0, Kt.v)(this._material, tt, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return tt.className
          }
          isCompatible(tt) {
            return tt === it.c.GLSL || tt === it.c.WGSL
          }
        },
        ht = (0, ft.f)(tt);
      for (const [Lt, Rt] of Object.entries(ft.c)) {
        const At = tt[Lt];
        if (At) {
          const tt = ht[Lt];
          Object.defineProperty(pt.prototype, Rt, {
            value: qt(At, tt),
            writable: !0,
            configurable: !0
          })
        }
      }
      return pt
    }
    class It extends(ot(Ut.b)) {}
    var Qt = ht(44670),
      Yt = ht(45954),
      Bt = ht(45962);

    function Dt(tt, pt, ht) {
      return (0, Bt.f)(ht, pt.urls, (() => async function(tt, pt, ht) {
        const {
          width: Lt
        } = tt[0].getSize(), Rt = tt.map(((tt, ht) => {
          var Rt;
          const At = Math.round(tt.getSize().height / Lt),
            bt = null === pt || void 0 === pt ? void 0 : pt[ht];
          return {
            pixels: bt && bt.byteLength === Lt * Lt * At * 4 ? bt : null !== (Rt = Mt.get(tt.getInternalTexture())) && void 0 !== Rt ? Rt : tt._readPixelsSync(),
            layers: At
          }
        })), At = Math.min(ht.Vr().getCaps().texture2DArrayMaxLayerCount, 256), Ut = (0, Bt.e)(Rt, Lt, At).map((tt => {
          let {
            pixels: pt,
            layers: Rt
          } = tt;
          return {
            atlas: new Yt.e(pt, Lt, Lt, Rt, Qt.c.TEXTUREFORMAT_RGBA, ht, !0, !1, bt.b.NEAREST_NEAREST_MIPLINEAR),
            layers: Rt
          }
        }));
        return tt.forEach(((tt, pt) => {
          const Lt = tt.getInternalTexture();
          Mt.has(Lt) || (! function(tt, pt) {
            const ht = pt.createRawTexture(new Uint8Array(4), 1, 1, Qt.c.TEXTUREFORMAT_RGBA, !1, !1, bt.b.NEAREST_SAMPLINGMODE);
            tt._hardwareTexture.release(), pt.unbindAllTextures(), ht._swapAndDie(tt, !1)
          }(Lt, ht.Vr()), Mt.set(Lt, Rt[pt].pixels))
        })), Ut
      }(tt, pt.pixels, ht)))
    }
    const Mt = new WeakMap;
    var Ct = ht(42038);
    class jt extends(ot(Gt.e)) {
      constructor(tt, pt) {
        super(tt, pt), this.loaded = new Set, this.mirrors = void 0, this.mirrors = pt.textures.map((tt => tt.mirror)), pt.useWebGL2 && !pt.imagesPerAtlas.length && pt.textureAtlases.splice(0, pt.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((tt, pt) => {
          tt.onLoadObservable.add((tt => {
            this.setTextureArrayData(tt, pt).catch((tt => {
              console.error(`Failed to build the texture arrays, at atlas ${pt}`, tt)
            }))
          }))
        })), (0, Ct.j)(pt, tt.shaderLanguage)
      }
      async setTextureArrayData(tt, pt) {
        const ht = this.featureState,
          {
            width: Lt,
            height: Rt
          } = tt.getSize(),
          At = this._material.shaderLanguage;
        if (!ht.useWebGL2) return void(0, Ct.h)(this._material, ht, pt, Lt, Math.round(Rt / Lt), At);
        if (this.loaded.add(pt), this.loaded.size < this.mirrors.length) return;
        const bt = await Dt(this.mirrors, ht.sources, this._material.bJ());
        (0, Ct.d)(this._material, ht, bt, Lt, At)
      }
    }
    var lt = ht(45968),
      Xt = ht(45141),
      st = ht(41223),
      dt = ht(45972),
      Wt = ht(45254),
      ut = ht(45129),
      Pt = ht(45901),
      gt = ht(41665),
      Ft = ht(45978);
    class nt extends lt.c {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const vt = {
      Mesh: dt.d,
      TransformNode: Pt.e,
      Um: lt.c,
      VertexBuffer: lt.g,
      BoundingInfo: Xt.b,
      ar: st.ar,
      ArenaBuffer: nt,
      SubMesh: ut.d,
      VertexData: Wt.b,
      MirroredGeometry: Ft.b,
      meshFromArrays: Ft.c,
      plainMeshFromArrays: Ft.e
    };
    (0, gt.f)(vt);
    var Zt = ht(41478);
    class yt extends(ot(kt.i)) {
      constructor(tt, pt) {
        if (super(tt, pt), tt instanceof Lt.StandardMaterial && pt.dirLightCount > 0) {
          const pt = tt,
            ht = pt._blockDirtyMechanism;
          pt._blockDirtyMechanism = !0, tt.disableLighting = !0, pt._blockDirtyMechanism = ht;
          const Lt = (0, Kt.$)(tt);
          Lt && (Lt.disableLighting = !0, (0, Kt.Z)(Lt))
        }(0, Zt.j)(tt)
      }
      dispose(tt) {
        (0, Zt.m)(this._material), super.dispose(tt)
      }
    }

    function Nt(tt, pt) {
      if (!(pt instanceof Lt.StandardMaterial) || pt.specularTexture) return;
      const {
        r: ht,
        g: Rt,
        b: At
      } = pt.specularColor;
      0 === ht && 0 === Rt && 0 === At && (tt.SPECULARTERM = !1)
    }(0, kt.f)({
      disableUnusedSpecularTerm: Nt
    });
    var wt = ht(41398),
      xt = ht(41680);
    const Ht = new RegExp(`^#define ${et.b}\\s*$`, "m");
    class Vt extends(ot(et.d)) {
      constructor(tt, pt) {
        super(tt, pt), this.Wr = !1, pt.ditherOnlyWhileFading && (xt.e.add(tt), this.prewarmDitherTwins(tt))
      }
      prewarmDitherTwins(tt) {
        const pt = new WeakSet;
        tt.onEffectCreatedObservable.add((ht => {
          let {
            effect: Lt,
            subMesh: Rt
          } = ht;
          if (this.featureState.prewarmingDither || pt.has(Lt)) return;
          pt.add(Lt);
          const At = null === Rt || void 0 === Rt ? void 0 : Rt.getMesh();
          At && !Ht.test(Lt.defines) && tt.bJ().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(At) || pt.delete(Lt)
          }))
        }))
      }
      prewarmDither(tt) {
        if (this.Wr || tt.mF()) return !1;
        const pt = new ut.d(0, 0, 0, 0, 0, tt, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(tt, pt)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== pt.effect
      }
      dispose(tt) {
        this.Wr = !0, super.dispose(tt)
      }
    }
    class ct extends(ot(mt.c)) {}
    const zt = new Map;

    function Et(tt, pt) {
      zt.set(tt, pt)
    }
    Et(Ut.b, It), Et(Gt.e, jt), Et(et.d, Vt), Et(kt.i, yt), Et(mt.c, ct), (0, Tt.b)({
      create: (tt, pt) => {
        const ht = new Lt.StandardMaterial(tt.name, pt);
        return (0, wt.m)(tt, ht), ht.detailMap._pluginDefineNames
      },
      write: (tt, pt, ht) => {
        (0, wt.V)(tt.mirror, pt, ht)
      },
      addFeature: (tt, pt, ht) => {
        const Lt = zt.get(pt.feature);
        if (!Lt) throw new Error(`${pt.feature.name} has no plugin class (registerPluginClass)`);
        new Lt(tt.mirror, pt.state, ...ht)
      },
      texture: (tt, pt, ht) => {
        let {
          url: Lt,
          noMipmap: Rt,
          invertY: At,
          samplingMode: Ut,
          data: Gt,
          sets: et
        } = ht;
        if (!Gt) {
          const ht = new bt.b(Lt, pt, Rt, At, Ut, null, ((tt, pt) => {
            (0, Ot.Q)(Lt, (0, Ot.ab)(tt, pt))
          }));
          return Object.assign(ht, et), void(0, Ot.F)(tt, ht)
        }
        const kt = {},
          mt = new Promise(((tt, pt) => {
            kt.onLoad = tt, kt.onError = (tt, ht) => {
              pt(new Error(`${Gt.context}: ${(null===ht||void 0===ht?void 0:ht.message)||tt||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: Tt,
            bytes: rt,
            label: ft
          } = Gt,
          Kt = {
            noMipmap: Rt,
            invertY: !1,
            samplingMode: Ut,
            ...kt,
            mimeType: Tt,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          it = new bt.b(null, pt, Kt);
        wt.q.set(it, mt), Object.assign(it, et), it.updateURL(Lt, rt);
        const qt = it.getInternalTexture();
        qt && (qt.label = ft), tt.uvSet = it.coordinatesIndex, tt.matrix.set((0, wt.M)(it)), (0, Ot.F)(tt, it)
      },
      cube: (tt, pt, ht) => {
        let {
          rootUrl: Lt,
          files: At,
          noMipmap: Ut,
          luminance: Gt
        } = ht;
        const {
          samplingMode: et
        } = tt.sampler, kt = et === (0, Ot.x)(Ut) ? null : () => {
          (0, wt.L)(mt, et)
        }, mt = new Rt.d(Lt, pt, null, Ut, At, kt, null, (0, Ot.v)(Gt));
        mt.coordinatesMode = bt.b.SKYBOX_MODE, (0, Ot.F)(tt, mt)
      },
      canvas: (tt, pt, ht) => {
        let {
          width: Lt,
          height: Rt,
          mipmaps: Ut,
          samplingMode: Gt,
          hasAlpha: et = !1,
          wrap: kt = bt.b.CLAMP_ADDRESSMODE
        } = ht;
        const mt = new At.d(pt, {
          width: Lt,
          height: Rt
        }, tt, Ut, Gt);
        mt.hasAlpha = et, mt.wrapU = kt, mt.wrapV = kt;
        const Tt = (0, wt.z)(mt);
        return (0, wt.A)(Tt, mt), Tt
      }
    })
  },
  45978: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => kt,
      c: () => mt,
      e: () => Tt
    });
    var Lt = ht(45968),
      Rt = ht(44897),
      At = ht(45141),
      bt = ht(45261),
      Ut = ht(45972),
      Gt = ht(45254),
      et = ht(41533);
    class kt extends bt.c {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (tt, pt) => {
          this.releaseUnlessInstanced(pt)
        }, this.onLinked = null
      }
      link(tt) {
        var pt;
        (0, et.m)(tt), this.model = tt, null === (pt = this.onLinked) || void 0 === pt || pt.call(this, tt)
      }
      relink() {
        this.release();
        const tt = [];
        for (const Rt of Object.values(this._vertexBuffers))
          if (!Rt.getIsInstanced()) {
            const {
              byteOffset: pt,
              byteStride: ht,
              type: Lt,
              normalized: At
            } = Rt;
            tt.push({
              kind: Rt.getKind(),
              data: Rt.getData(),
              offset: pt,
              stride: ht,
              components: Rt.getSize(),
              glType: Lt,
              isNormalized: At
            })
          } const pt = this._indices.length ? this._indices : null,
          {
            minimum: ht,
            maximum: Lt
          } = this.extend;
        this.link(new et.g(tt, pt, this.getTotalVertices(), new Float64Array(ht.bUt()), new Float64Array(Lt.bUt())))
      }
      copy(tt) {
        if (!this.model) return super.copy(tt);
        const pt = new kt(tt, this.bJ()),
          ht = this.UUt(void 0, !0);
        ht && pt.setIndices(ht);
        let bt = !1;
        for (const At in this._vertexBuffers) {
          const tt = this._vertexBuffers[At],
            ht = tt.getData();
          if (!ht) continue;
          const Ut = tt.getSize(),
            {
              type: Gt,
              byteOffset: et,
              byteStride: kt,
              normalized: mt
            } = tt;
          bt ||= tt.isUpdatable();
          const Tt = tt.getIsInstanced() ? (ht instanceof Array ? 4 * ht.length : ht.byteLength) / kt : this.getTotalVertices(),
            Ot = (0, Rt.t)(ht, Ut, Gt, et, kt, Tt, !0),
            rt = {
              updatable: tt.isUpdatable(),
              stride: Ut,
              type: Gt,
              normalized: mt,
              takeBufferOwnership: !0,
              instanced: tt.getIsInstanced()
            };
          pt.setVerticesBuffer(new Lt.g(this.Vr(), Ot, At, rt), Tt)
        }
        return pt._updatable = bt, pt._boundingInfo = new At.b(this.extend.minimum, this.extend.maximum), pt.relink(), pt
      }
      static mergeMeshes(tt, pt, ht, Lt, Rt, At) {
        const Gt = tt[0].bJ(),
          et = new Ut.d(tt[0].name + "_merged", Gt),
          mt = new kt(bt.c.RandomId(), Gt, void 0, !1, et);
        try {
          if (!Ut.d.MergeMeshes(tt, pt, ht, et, Rt, At)) return et.dispose(), null
        } catch (Tt) {
          throw et.dispose(), Tt
        }
        return mt.relink(), et
      }
      removeVerticesData(tt) {
        this.releaseUnlessInstanced(tt), super.removeVerticesData(tt)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(tt) {
        var pt;
        tt && null !== (pt = this.getVertexBuffer(tt)) && void 0 !== pt && pt.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, et.q)(this.model), this.model = null)
      }
    }

    function mt(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Ut.d(tt, ht);
      const Rt = (0, et.k)(pt),
        {
          positions: At,
          normals: mt,
          uvs: Tt,
          indices: Ot,
          named: rt = {}
        } = pt,
        ft = new Gt.b;
      ft.positions = At, ft.normals = null !== mt && void 0 !== mt ? mt : null, ft.uvs = null !== Tt && void 0 !== Tt ? Tt : null, ft.indices = Ot;
      const Kt = new kt(bt.c.RandomId(), ht, ft, !1, Lt);
      for (const {
          kind: bt,
          components: Ut
        }
        of Rt.vertexAttributes) bt in rt && Lt.setVerticesData(bt, rt[bt], !1, Ut);
      return Kt.link(Rt), Lt
    }

    function Tt(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Rt = new Ut.d(tt, ht),
        {
          positions: At,
          normals: bt,
          uvs: et,
          indices: kt
        } = pt;
      return Object.assign(new Gt.b, {
        positions: At,
        normals: bt,
        uvs: et,
        indices: kt
      }).applyToMesh(Rt, Lt), Rt
    }
  },
  43e3: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt,
      f: () => bt,
      i: () => At,
      m: () => Rt,
      p: () => Ut,
      s: () => et,
      v: () => kt,
      w: () => Gt
    });
    const Lt = 16,
      Rt = 256,
      At = {
        position: 0,
        time: 3,
        direction: 4,
        lifeTime: 7,
        size: 8,
        seed: 9,
        colour: 12
      },
      bt = 16,
      Ut = 256,
      Gt = {
        gravity: 0,
        colorCount: 3,
        colorDead: 4,
        velocityCount: 8,
        remapCount: 9,
        ramp: 10,
        colorPositions: 12,
        color1: 12 + Lt,
        color2: 12 + 5 * Lt,
        sK: 12 + 9 * Lt,
        remap: 12 + 13 * Lt
      },
      et = 12 + 17 * Lt,
      kt = [Gt.colorCount, Gt.velocityCount, Gt.remapCount, Gt.ramp]
  },
  42992: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Kt,
      d: () => ot
    });
    var Lt = ht(41267),
      Rt = ht(41223),
      At = ht(41388),
      bt = ht(43e3);
    class Ut {
      constructor(tt) {
        this.capacity = tt, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
        const pt = Math.max(1, tt);
        this.records = new Float32Array(pt * bt.f), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(pt).fill(-1 / 0)
      }
      restart() {
        this.cursor = 0, this.highWater = 0
      }
      clear() {
        this.deaths.fill(-1 / 0), this.restart(), this.uploadFrom = -1, this.wrapTo = 0
      }
      freeSlot(tt) {
        const pt = this.capacity;
        for (let ht = 0; ht < pt; ht++) {
          const ht = this.cursor;
          if (this.cursor = ht + 1 === pt ? 0 : ht + 1, this.deaths[ht] <= tt) return ht
        }
        return -1
      }
      written(tt, pt) {
        this.deaths[tt] = pt, tt >= this.highWater && (this.highWater = tt + 1), this.uploadFrom < 0 ? (this.uploadFrom = tt, this.uploadTo = tt + 1) : tt >= this.uploadFrom && 0 === this.wrapTo ? this.uploadTo = Math.max(this.uploadTo, tt + 1) : this.wrapTo = Math.max(this.wrapTo, tt + 1)
      }
      shiftTimes(tt) {
        const pt = this.records,
          ht = this.highWater * bt.f;
        for (let Lt = bt.i.time; Lt < ht; Lt += bt.f) pt[Lt] -= tt;
        this.highWater > 0 && (this.uploadFrom = 0, this.uploadTo = this.highWater, this.wrapTo = 0)
      }
      takeUploads(tt) {
        this.uploadFrom >= 0 && (tt(this.uploadFrom, this.uploadTo), this.wrapTo > 0 && tt(0, this.wrapTo)), this.uploadFrom = -1, this.wrapTo = 0
      }
      liveCount(tt) {
        let pt = 0;
        for (let ht = 0; ht < this.highWater; ht++) this.deaths[ht] > tt && pt++;
        return pt
      }
      drawCount() {
        return this.highWater
      }
      drawStart() {
        return this.cursor < this.highWater ? this.cursor : 0
      }
    }
    var Gt = ht(41327),
      et = ht(43006),
      kt = ht(43015),
      mt = ht(43022);
    class Tt {
      constructor() {
        this.particleEmitterType = new kt.c, this.texture = null, this.blendMode = mt.e, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = .01, this.gravity = Rt.ar.Zero(), this.worldOffset = new Rt.ar(0, 0, 0), this.color1 = new Gt.d(1, 1, 1, 1), this.color2 = new Gt.d(1, 1, 1, 1), this.colorDead = new Gt.d(0, 0, 0, 1), this.useRampGradients = !1, this.disposeOnStop = !1, this.colorGradients = null, this.velocityGradients = null, this.colorRemapGradients = null, this.rampGradients = null
      }
      get direction1() {
        var tt;
        return null !== (tt = Ot(this).direction1) && void 0 !== tt ? tt : Rt.ar.Zero()
      }
      set direction1(tt) {
        const pt = Ot(this);
        pt.direction1 && (pt.direction1 = tt)
      }
      get direction2() {
        var tt;
        return null !== (tt = Ot(this).direction2) && void 0 !== tt ? tt : Rt.ar.Zero()
      }
      set direction2(tt) {
        const pt = Ot(this);
        pt.direction2 && (pt.direction2 = tt)
      }
      get minEmitBox() {
        var tt;
        return null !== (tt = Ot(this).minEmitBox) && void 0 !== tt ? tt : Rt.ar.Zero()
      }
      set minEmitBox(tt) {
        const pt = Ot(this);
        pt.minEmitBox && (pt.minEmitBox = tt)
      }
      get maxEmitBox() {
        var tt;
        return null !== (tt = Ot(this).maxEmitBox) && void 0 !== tt ? tt : Rt.ar.Zero()
      }
      set maxEmitBox(tt) {
        const pt = Ot(this);
        pt.maxEmitBox && (pt.maxEmitBox = tt)
      }
      createBoxEmitter(tt, pt, ht, Lt) {
        const Rt = new kt.c;
        return this.particleEmitterType = Rt, Rt.direction1 = tt, Rt.direction2 = pt, Rt.minEmitBox = ht, Rt.maxEmitBox = Lt, Rt
      }
      addColorGradient(tt, pt, ht) {
        return this.colorGradients ??= [], this.colorGradients.push(new et.c(tt, pt, ht)), this.colorGradients.sort(rt), this
      }
      removeColorGradient(tt) {
        return ft(this.colorGradients, tt), this
      }
      getColorGradients() {
        return this.colorGradients
      }
      addVelocityGradient(tt, pt, ht) {
        return this.velocityGradients ??= [], this.velocityGradients.push(new et.e(tt, pt, ht)), this.velocityGradients.sort(rt), this
      }
      getVelocityGradients() {
        return this.velocityGradients
      }
      addColorRemapGradient(tt, pt, ht) {
        return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new et.e(tt, pt, ht)), this.colorRemapGradients.sort(rt), this
      }
      getColorRemapGradients() {
        return this.colorRemapGradients
      }
      addRampGradient(tt, pt) {
        return this.rampGradients ??= [], this.rampGradients.push(new et.d(tt, pt)), this.rampGradients.sort(rt), this
      }
      removeRampGradient(tt) {
        return ft(this.rampGradients, tt), this
      }
      getRampGradients() {
        return this.rampGradients
      }
    }

    function Ot(tt) {
      return tt.particleEmitterType
    }

    function rt(tt, pt) {
      return tt.gradient < pt.gradient ? -1 : tt.gradient > pt.gradient ? 1 : 0
    }

    function ft(tt, pt) {
      const ht = tt ? tt.findIndex((tt => tt.gradient === pt)) : -1;
      ht >= 0 && tt.splice(ht, 1)
    }
    class Kt extends Tt {
      constructor(tt, pt, ht) {
        super(), this.name = tt, this.host = ht, this.onDispose = it, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = Rt.ar.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 / 0, this.newPartsExcess = 0, this.started = !1, this.stopped = !1, this.alive = !1, this.Wr = !1, this.emitterMatrix = new Rt.Matrix, this.inverseEmitterMatrix = new Rt.Matrix, this.spawned = {
          position: new Rt.ar,
          direction: new Rt.ar
        }, this.ring = new Ut(pt)
      }
      get emitter() {
        return this.emitterValue
      }
      set emitter(tt) {
        var pt;
        null === (pt = this.emitterDisposed) || void 0 === pt || pt.remove(), this.emitterDisposed = null, this.emitterValue = tt, tt && It(tt) && (this.emitterDisposed = tt.iJ.add((() => {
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
        return !this.Wr && null !== this.emitterValue && this.host.canDraw(this)
      }
      dispose() {
        var tt;
        let pt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this.Wr || (this.Wr = !0, null === (tt = this.emitterDisposed) || void 0 === tt || tt.remove(), this.emitterDisposed = null, pt && ((0, At.y)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
      }
      reset() {
        this.liveUntil = -1 / 0, this.alive = !1, this.ring.clear()
      }
      getActiveCount() {
        return this.ring.liveCount(this.time)
      }
      animateIfActive(tt) {
        const pt = this.emitter;
        return !!pt && !(It(pt) && !pt.isEnabled()) && this.animate(tt)
      }
      animate(tt) {
        if (!this.started) return !1;
        if (!this.isReady()) return this.endIfSpent(), !1;
        const pt = this.updateSpeed * tt;
        let ht;
        return this.manualEmitCount > -1 ? (ht = this.manualEmitCount, this.newPartsExcess = 0, this.manualEmitCount = 0) : (ht = this.emitRate * pt | 0, this.newPartsExcess += this.emitRate * pt - ht), this.newPartsExcess > 1 && (ht += this.newPartsExcess | 0, this.newPartsExcess -= this.newPartsExcess | 0), this.stopped && (ht = 0), this.alive = this.liveUntil > this.time, this.time += pt, this.time - this.epoch > 4096 && (this.ring.shiftTimes(this.time - this.epoch), this.epoch = this.time), ht > 0 && this.spawn(ht), !(this.stopped && !this.alive && this.end()) && (0 === this.manualEmitCount && this.disposeOnStop && (this.stopped = !0), !0)
      }
      endIfSpent() {
        this.started && this.stopped && !this.Wr && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
      }
      end() {
        var tt;
        return this.started = !1, null === (tt = this.onAnimationEnd) || void 0 === tt || tt.call(this), !!this.Wr || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
      }
      hasLiveParticles() {
        return this.liveUntil > this.time
      }
      drawOffset(tt, pt) {
        tt[pt] = this.anchor[0] + this.shift[0] + this.worldOffset.x, tt[pt + 1] = this.anchor[1] + this.shift[1] + this.worldOffset.y, tt[pt + 2] = this.anchor[2] + this.shift[2] + this.worldOffset.z
      }
      drawTime() {
        return this.time - this.epoch
      }
      DLt(tt, pt) {
        this.emitterValue && It(this.emitterValue) ? (this.shift[0] -= tt[0], this.shift[1] -= tt[1], this.shift[2] -= tt[2]) : this.worldOffset.set(-pt[0], -pt[1], -pt[2])
      }
      spawn(tt) {
        var pt, ht;
        const At = this.emitterValue,
          Ut = It(At) ? At.getWorldMatrix() : Rt.Matrix.TranslationToRef(At.x, At.y, At.z, this.emitterMatrix);
        Ut.invertToRef(this.inverseEmitterMatrix);
        const {
          position: Gt,
          direction: et
        } = this.spawned, kt = this.spawned, mt = this.ring, Tt = this.liveUntil <= this.time;
        Tt && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, mt.restart());
        const {
          records: Ot,
          recordBits: rt
        } = mt, ft = bt.i, Kt = null === (pt = this.getColorGradients()) || void 0 === pt ? void 0 : pt[0], it = Kt ? Kt.color1 : this.color1, qt = Kt ? null !== (ht = Kt.color2) && void 0 !== ht ? ht : Kt.color1 : this.color2;
        for (let Rt = 0; Rt < tt; Rt++) {
          const tt = mt.freeSlot(this.time);
          if (tt < 0) break;
          const pt = (0, Lt.RandomRange)(this.minLifeTime, this.maxLifeTime),
            ht = (0, Lt.RandomRange)(this.minEmitPower, this.maxEmitPower);
          this.particleEmitterType.startPositionFunction(Ut, Gt, kt, !1), this.particleEmitterType.startDirectionFunction(Ut, et, kt, !1, this.inverseEmitterMatrix), 0 === ht ? et.set(0, 0, 0) : et.scaleInPlace(ht);
          const At = (0, Lt.RandomRange)(this.minSize, this.maxSize);
          Tt && 0 === Rt && (this.anchor[0] = Gt.x, this.anchor[1] = Gt.y, this.anchor[2] = Gt.z);
          const Kt = tt * bt.f;
          Ot[Kt + ft.position] = Gt.x - this.anchor[0] - this.shift[0], Ot[Kt + ft.position + 1] = Gt.y - this.anchor[1] - this.shift[1], Ot[Kt + ft.position + 2] = Gt.z - this.anchor[2] - this.shift[2], Ot[Kt + ft.time] = this.time - this.epoch, Ot[Kt + ft.direction] = et.x, Ot[Kt + ft.direction + 1] = et.y, Ot[Kt + ft.direction + 2] = et.z, Ot[Kt + ft.lifeTime] = pt, Ot[Kt + ft.size] = At, rt[Kt + ft.seed] = 4294967296 * Math.random() >>> 0;
          const ot = Math.random();
          Ot[Kt + ft.colour] = it.r + (qt.r - it.r) * ot, Ot[Kt + ft.colour + 1] = it.g + (qt.g - it.g) * ot, Ot[Kt + ft.colour + 2] = it.b + (qt.b - it.b) * ot, Ot[Kt + ft.colour + 3] = it.a + (qt.a - it.a) * ot;
          const It = this.time + pt;
          It > this.liveUntil && (this.liveUntil = It), mt.written(tt, It)
        }
      }
    }

    function it() {}
    const qt = 5;

    function ot(tt, pt) {
      const ht = [];
      let Lt = 0;
      for (const Rt of tt) Rt.isReady() || (Lt++, ht.length < qt && ht.push(`${pt} particle system ${Rt.name}`));
      return Lt > ht.length && ht.push(`${Lt-ht.length} more ${pt} particle systems`), ht
    }

    function It(tt) {
      return void 0 !== tt.position
    }
  },
  57772: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Kt,
      g: () => Ut,
      i: () => bt,
      m: () => et
    });
    var Lt = ht(41327),
      Rt = ht(43006),
      At = ht(43e3);

    function bt(tt, pt, ht, Lt) {
      const Rt = At.w;
      pt.fill(0), tt.gravity.toArray(pt, Rt.gravity), tt.colorDead.toArray(pt, Rt.colorDead), ht[Rt.ramp] = tt.useRampGradients ? 1 : 0;
      const bt = tt.getColorGradients(),
        Ut = Tt(tt, bt, "colour", Lt);
      ht[Rt.colorCount] = Ut;
      for (let At = 0; At < Ut; At++) {
        var Gt;
        const tt = bt[Ot(bt, At)];
        pt[Rt.colorPositions + At] = tt.gradient, tt.color1.toArray(pt, Rt.color1 + 4 * At), (null !== (Gt = tt.color2) && void 0 !== Gt ? Gt : tt.color1).toArray(pt, Rt.color2 + 4 * At)
      }
      const et = tt.getVelocityGradients(),
        kt = Tt(tt, et, "sK", Lt);
      ht[Rt.velocityCount] = kt;
      for (let At = 0; At < kt; At++) qt(pt, Rt.sK + 4 * At, et[Ot(et, At)]);
      const mt = tt.useRampGradients ? tt.getColorRemapGradients() : null,
        rt = Tt(tt, mt, "colour remap", Lt);
      ht[Rt.remapCount] = rt;
      for (let At = 0; At < rt; At++) qt(pt, Rt.remap + 4 * At, mt[Ot(mt, At)])
    }

    function Ut() {
      return {
        key: [],
        texels: new Uint8Array(4 * At.m)
      }
    }
    const Gt = [];

    function et(tt, pt) {
      return kt(tt, Gt), !it(Gt, pt.key) && (pt.key.length = 0, pt.key.push(...Gt), pt.key.length > 0 && function(tt, pt) {
        for (let ht = 0; ht < At.m; ht++) Rt.i.GetCurrentGradient(ht / At.m, tt, ((tt, pt, ht) => {
          Lt.Color3.LerpToRef(tt.color, pt.color, ht, mt)
        })), pt[4 * ht] = 255 * mt.r, pt[4 * ht + 1] = 255 * mt.g, pt[4 * ht + 2] = 255 * mt.b, pt[4 * ht + 3] = 255
      }(tt.getRampGradients(), pt.texels), !0)
    }

    function kt(tt, pt) {
      pt.length = 0;
      const ht = tt.useRampGradients ? tt.getRampGradients() : null;
      if (null !== ht && void 0 !== ht && ht.length) {
        pt.push(ht.length);
        for (const tt of ht) pt.push(tt.gradient, tt.color.r, tt.color.g, tt.color.b)
      }
    }
    const mt = new Lt.Color3;

    function Tt(tt, pt, ht, Lt) {
      return pt ? pt.length > At.d ? (Lt(`particleStops:${ht}`, `GPU particles use the first 2 and last ${At.d-2} of more than ${At.d} ${ht} gradient stops (${tt.name})`), At.d) : pt.length : 0
    }

    function Ot(tt, pt) {
      return pt < 2 || tt.length <= At.d ? pt : tt.length - At.d + pt
    }
    const rt = new Float32Array(At.s),
      ft = new Uint32Array(rt.buffer);

    function Kt(tt, pt, ht) {
      return bt(tt, rt, ft, ht), pt && it(ft, pt) ? null : ft.slice()
    }

    function it(tt, pt) {
      if (tt.length !== pt.length) return !1;
      for (let ht = 0; ht < tt.length; ht++)
        if (tt[ht] !== pt[ht]) return !1;
      return !0
    }

    function qt(tt, pt, ht) {
      var Lt;
      tt[pt] = ht.gradient, tt[pt + 1] = ht.factor1, tt[pt + 2] = null !== (Lt = ht.factor2) && void 0 !== Lt ? Lt : ht.factor1
    }
  },
  45962: (tt, pt, ht) => {
    function Lt(tt, pt, ht) {
      const Lt = pt * pt * 4,
        Rt = tt[0].layers,
        At = Rt * (tt.length - 1) + tt[tt.length - 1].layers,
        bt = new Uint8Array(At * Lt);
      tt.forEach(((pt, ht) => {
        const At = ht + 1 < tt.length ? Math.min(pt.layers, Rt) : pt.layers;
        bt.set(new Uint8Array(pt.pixels.buffer, pt.pixels.byteOffset, At * Lt), ht * Rt * Lt)
      }));
      const Ut = Math.max(1, Math.min(At, ht || At));
      if (Ut === At) return [{
        pixels: bt,
        layers: At
      }];
      const Gt = [];
      for (let et = 0; et < At; et += Ut) {
        const tt = Math.min(At, et + Ut);
        Gt.push({
          pixels: bt.slice(et * Lt, tt * Lt),
          layers: tt - et
        })
      }
      return Gt
    }
    ht.d(pt, {
      e: () => Lt,
      f: () => At
    });
    const Rt = new WeakMap;

    function At(tt, pt, ht) {
      var Lt, At;
      const bt = null !== (Lt = Rt.get(tt)) && void 0 !== Lt ? Lt : new Map;
      Rt.set(tt, bt);
      const Ut = null !== (At = bt.get(pt[0])) && void 0 !== At ? At : [];
      bt.set(pt[0], Ut);
      const Gt = Ut.find((tt => tt.urls.length === pt.length && tt.urls.every(((tt, ht) => tt === pt[ht]))));
      if (Gt) return Gt.built;
      const et = {
        urls: [...pt],
        built: ht()
      };
      return Ut.push(et), et.built.catch((() => {
        Ut.splice(Ut.indexOf(et), 1)
      })), et.built
    }
  },
  43022: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => At,
      e: () => Rt,
      f: () => Gt,
      i: () => mt
    });
    var Lt = ht(41323);
    const Rt = 0,
      At = 3,
      bt = 4,
      Ut = new Map([
        [Rt, Lt.b.ALPHA_ONEONE],
        [1, Lt.b.ALPHA_COMBINE],
        [2, Lt.b.ALPHA_ADD],
        [At, Lt.b.ALPHA_MULTIPLY],
        [-1, Lt.b.ALPHA_SUBTRACT]
      ]);

    function Gt(tt) {
      var pt;
      return null !== (pt = Ut.get(tt)) && void 0 !== pt ? pt : tt
    }
    const et = [At, 2],
      kt = new Map;

    function mt(tt) {
      if (tt === bt) return et;
      let pt = kt.get(tt);
      return pt || (pt = [tt], kt.set(tt, pt)), pt
    }
  },
  57766: (tt, pt, ht) => {
    function Lt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const pt = new Set;
      return (ht, Lt) => {
        pt.has(ht) || (pt.add(ht), console.warn(tt + Lt))
      }
    }
    ht.d(pt, {
      c: () => Lt
    })
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);