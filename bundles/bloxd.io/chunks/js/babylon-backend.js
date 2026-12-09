export const id = 0;
export const ids = [0];
export const modules = {
  45538: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      CapeMaterialPlugin: () => ce,
      HueTintMaterialPlugin: () => ve,
      LifeformMaterialPlugin: () => Se,
      OverlayMaterialPlugin: () => he
    });
    var le = je(45544),
      Me = je(41874);
    class ae extends((0, le.f)(Me.e)) {}(0, le.j)(Me.e, ae);
    var Re = je(41170);
    class ne extends((0, le.f)(Re.f)) {}(0, le.j)(Re.f, ne);
    var Ye = je(41725);
    class re extends((0, le.f)(Ye.f)) {}(0, le.j)(Ye.f, re);
    var oe = je(41186),
      Ke = je(44687),
      ie = je(41183);
    class Ae extends((0, le.f)(ie.f)) {
      constructor(ee, Qe, je) {
        super(ee, Qe, je), (0, oe.i)(ee)
      }
      dispose(ee) {
        (0, oe.k)(this._material), super.dispose(ee)
      }
    }(0, le.j)(ie.f, Ae), (0, ie.j)({
      disableUnusedSpecularTerm: le.d,
      isLightingDisabled: ee => ee instanceof Ke.StandardMaterial && ee.disableLighting
    });
    var we = je(42679);
    class fe extends((0, le.f)(we.i)) {}(0, le.j)(we.i, fe);
    var Ne = je(42788),
      Pe = je(41055),
      me = je(41996),
      pe = je(41177);
    class ce extends((0, le.f)(Ne.d)) {}(0, le.j)(Ne.d, ce);
    class ve extends((0, le.f)(Pe.e)) {}(0, le.j)(Pe.e, ve);
    class Se extends((0, le.f)(me.k)) {}(0, le.j)(me.k, Se);
    class he extends((0, le.f)(pe.d)) {}(0, le.j)(pe.d, he)
  },
  57380: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      addBabylonLights: () => tQ,
      createSceneParticleSystem: () => TQ,
      default: () => qQ
    });
    var le = je(57383),
      Me = (je(44392), je(45533), je(44920), je(57399)),
      ae = je(41040),
      Re = je(40907),
      ne = je(57410),
      Ye = je(57416),
      re = je(41099),
      oe = (je(45544), je(57424)),
      Ke = je(57418),
      ie = je(42714),
      Ae = je(57433),
      we = je(44284),
      fe = je(42693);
    const Ne = "gpuParticles",
      Pe = "gpuParticlesSummed",
      me = fe.p,
      pe = ee => ee / 4,
      ce = (ee, Qe, je, le) => Array.from({
        length: Qe
      }, ((Me, ae) => `(${((ee,Qe,je)=>0===Qe?`${ee} < 1`:Qe===je-1?`${ee} >= ${Qe}`:`${ee} == ${Qe}`)(ee,ae,Qe)} ? ${je(ae)} : ${le})`)).join("\n\t\t+ "),
      ve = (ee, Qe, je) => `vec4 ${ee}(int i) {\n\treturn ${ce("i",je,(ee=>`gpuParticleSystem[${Qe+ee}]`),"vec4(0.0)")};\n}\n`,
      Se = `\n${ve("colorPositionsAt",pe(me.colorPositions),fe.b/4)}\n${ve("color1At",pe(me.color1),fe.b)}\n${ve("color2At",pe(me.color2),fe.b)}\n${ve("velocityAt",pe(me.TN),fe.b)}\n${ve("remapStopAt",pe(me.remap),fe.b)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${ce("j",4,(ee=>`v[${ee}]`),"0.0")};\n}\n`,
      he = (ee, Qe, je, le) => ee ? `${je}(${le})` : `gpuParticleSystem[${Qe} + ${le}]`,
      Ge = ee => `gpuParticleSystem[${ee>>2}].${"xyzw"[3&ee]}`,
      Fe = ee => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${fe.b}\n#define COLOR_POSITIONS ${pe(me.colorPositions)}\n#define COLOR1 ${pe(me.color1)}\n#define COLOR2 ${pe(me.color2)}\n#define VELOCITY ${pe(me.TN)}\n#define REMAP ${pe(me.remap)}\n#define RECORDS_PER_ROW ${fe.k}\n\nuniform mat4 gpuParticleView;\nuniform mat4 gpuParticleProjection;\nuniform vec4 gpuParticleSystem[${fe.l/4}];\n// The records' frame offset and the system's clock; the slot drawn first (the oldest) and the slots in use.\nuniform vec4 gpuParticleFrame;\nuniform vec2 gpuParticleRange;\nuniform usampler2D gpuParticleRecords;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvec3 gravity() { return vec3(${Ge(me.gravity)}, ${Ge(me.gravity+1)}, ${Ge(me.gravity+2)}); }\nint colorCount() { return int(${Ge(me.colorCount)}); }\nvec4 colorDead() { return gpuParticleSystem[${pe(me.colorDead)}]; }\nint velocityCount() { return int(${Ge(me.velocityCount)}); }\nint remapCount() { return int(${Ge(me.remapCount)}); }\n${ee?Se:""}\nuint hash(uint v) {\n\tuint state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tuint top = state >> 28u;\n\tuint bits0 = state >> 4u;\n\tuint bits1 = (top & 1u) != 0u ? bits0 >> 1u : bits0;\n\tuint bits2 = (top & 2u) != 0u ? bits1 >> 2u : bits1;\n\tuint bits3 = (top & 4u) != 0u ? bits2 >> 4u : bits2;\n\tuint word = (((top & 8u) != 0u ? bits3 >> 8u : bits3) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfloat random(uint seed, int stop) {\n\treturn float(hash(seed ^ (uint(stop) * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfloat colourPosition(int i) {\n\treturn ${ee?"componentAt(colorPositionsAt(i / 4), i % 4)":"gpuParticleSystem[COLOR_POSITIONS + i / 4][i % 4]"};\n}\n\nvec4 stopColour(int i, uint seed) {\n\treturn mix(${he(ee,"COLOR1","color1At","i")}, ${he(ee,"COLOR2","color2At","i")}, random(seed, i));\n}\n\nfloat velocityFactor(int i, uint seed) {\n\tvec4 stop = ${he(ee,"VELOCITY","velocityAt","i")};\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\nvec4 colourAt(vec4 colour0, float age, float ratio, uint seed) {\n\tint n = colorCount();\n\tvec4 colour;\n\tif (n == 0) {\n\t\tcolour = mix(colour0, colorDead(), ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0, seed);\n\t} else if (ratio < colourPosition(0)) {\n\t\tcolour = stopColour(min(1, n - 1), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1, seed);\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tfloat a = colourPosition(i);\n\t\t\tfloat b = colourPosition(i + 1);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tfloat scale = b > a ? (ratio - a) / (b - a) : 0.0;\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\nvec3 travel(float alpha, float beta, vec3 d, vec3 g, float s0, float s1) {\n\tfloat ds = s1 - s0;\n\tfloat ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tfloat ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\nvec3 displacement(vec3 d, float age, float life, uint seed) {\n\tvec3 g = gravity();\n\tint n = velocityCount();\n\tif (n == 0) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvec3 total = vec3(0.0);\n\tfloat beforeFirst = min(age, gpuParticleSystem[VELOCITY].x * life);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1, n - 1), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (int i = 0; i + 1 < n; i++) {\n\t\tfloat a = ${he(ee,"VELOCITY","velocityAt","i")}.x * life;\n\t\tfloat b = ${he(ee,"VELOCITY","velocityAt","i + 1")}.x * life;\n\t\tfloat lo = max(a, 0.0);\n\t\tfloat hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tfloat fa = velocityFactor(i, seed);\n\t\t\tfloat beta = (velocityFactor(i + 1, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tfloat afterLast = max(${he(ee,"VELOCITY","velocityAt","n - 1")}.x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\nvec4 remapAt(float age, float ratio) {\n\tint n = remapCount();\n\tif (n == 0 || age == 0.0) {\n\t\treturn vec4(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvec2 stop = ${he(ee,"REMAP","remapStopAt","n - 1")}.yz;\n\tif (ratio < gpuParticleSystem[REMAP].x) {\n\t\tstop = gpuParticleSystem[REMAP].yz;\n\t} else {\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tvec4 a = ${he(ee,"REMAP","remapStopAt","i")};\n\t\t\tvec4 b = ${he(ee,"REMAP","remapStopAt","i + 1")};\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, b.x > a.x ? (ratio - a.x) / (b.x - a.x) : 0.0);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\nvoid main(void) {\n\t// No division by a variable: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 is suspected of dividing by a uniform wrongly\n\tint count = int(gpuParticleRange.y);\n\tint unwrapped = int(gpuParticleRange.x) + gl_InstanceID;\n\t// One wrap, as start < count and the draw's instances are count (gpuParticleRing.ts)\n\tint slot = unwrapped >= count ? unwrapped - count : unwrapped;\n\tivec2 at = ivec2((slot % RECORDS_PER_ROW) * 4, slot / RECORDS_PER_ROW);\n\tvec4 spawn = uintBitsToFloat(texelFetch(gpuParticleRecords, at, 0));\n\tvec4 velocity = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(1, 0), 0));\n\tuvec4 sizeSeed = texelFetch(gpuParticleRecords, at + ivec2(2, 0), 0);\n\tvec4 colour0 = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(3, 0), 0));\n\tfloat age = gpuParticleFrame.w - spawn.w;\n\tfloat life = velocity.w;\n\t// The strip's corners: (0, 0), (1, 0), (0, 1), (1, 1).\n\tvec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));\n\tvUV = corner;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tgl_Position = vec4(0.0, 0.0, 2.0, 1.0);\n\t\tvColor = vec4(0.0);\n\t\tvRemap = vec4(0.0, 1.0, 0.0, 1.0);\n\t\treturn;\n\t}\n\tfloat ratio = age / life;\n\tuint seed = sizeSeed.y;\n\tvec3 centre = gpuParticleFrame.xyz + spawn.xyz + displacement(velocity.xyz, age, life, seed);\n\t// particles.vertex's billboard: the corner offset in view space.\n\tvec3 viewPos = (gpuParticleView * vec4(centre, 1.0)).xyz + vec3((corner - 0.5) * uintBitsToFloat(sizeSeed.x), 0.0);\n\tgl_Position = gpuParticleProjection * vec4(viewPos, 1.0);\n\tvColor = colourAt(colour0, age, ratio, seed);\n\tvRemap = remapAt(age, ratio);\n}\n`,
      ge = "\nprecision highp float;\n\nuniform sampler2D gpuParticleTexture;\nuniform sampler2D gpuParticleRampTexture;\nuniform float gpuParticleRamp;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvoid main(void) {\n\tvec4 textureColour = texture2D(gpuParticleTexture, vUV);\n\tvec4 colour = textureColour * vColor;\n\tif (gpuParticleRamp != 0.0) {\n\t\tfloat alpha = colour.a;\n\t\tfloat index = clamp((alpha - vRemap.x) / vRemap.y, 0.0, 1.0);\n\t\tvec4 rampColour = texture2D(gpuParticleRampTexture, vec2(1.0 - index, 0.0));\n\t\tcolour = vec4(colour.rgb * rampColour.rgb, clamp((alpha * rampColour.a - vRemap.z) / vRemap.w, 0.0, 1.0));\n\t}\n#ifdef MULTIPLY_PASS\n\t// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\n\tfloat sourceAlpha = vColor.a * textureColour.a;\n\tcolour.rgb = colour.rgb * sourceAlpha + vec3(1.0 - sourceAlpha);\n#endif\n\tgl_FragColor = colour;\n}\n";
    we.d.ShadersStore[`${Ne}VertexShader`] = Fe(!1), we.d.ShadersStore[`${Ne}PixelShader`] = ge, we.d.ShadersStore[`${Pe}VertexShader`] = Fe(!0), we.d.ShadersStore[`${Pe}PixelShader`] = ge;
    const te = ["gpuParticleView", "gpuParticleProjection", "gpuParticleSystem", "gpuParticleFrame", "gpuParticleRange", "gpuParticleRamp"],
      Be = ["gpuParticleTexture", "gpuParticleRampTexture", "gpuParticleRecords"];
    var ze = je(42689),
      Le = je(57435);
    class Te extends ze.c {
      constructor(ee, Qe, je, le) {
        super(ee, Qe, je), this.renderer = je, this.KN = le, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(fe.l), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.rampTexels = (0, Le.e)(), this.engine = void 0, this.animatedFrame = -1, this.uploadSlots = (ee, Qe) => {
          const {
            engine: je
          } = this, le = je._gl;
          je._bindTextureDirectly(le.TEXTURE_2D, this.records, !0), je._unpackFlipY(!1);
          const Me = this.ring.recordBits;
          for (let ae = ee; ae < Qe;) {
            const ee = Math.floor(ae / fe.k),
              je = Math.min(Qe, (ee + 1) * fe.k);
            le.texSubImage2D(le.TEXTURE_2D, 0, ae % fe.k * 4, ee, 4 * (je - ae), 1, le.RGBA_INTEGER, le.UNSIGNED_INT, Me, ae * fe.c), ae = je
          }
          je._bindTextureDirectly(le.TEXTURE_2D, null)
        }, this.id = ee;
        const Me = le.Dw();
        this.engine = Me;
        const ae = Math.max(1, Qe),
          Re = Math.min(ae, fe.k);
        this.records = Me.createRawTexture(null, 4 * Re, Math.ceil(ae / Re), oe.c.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, oe.c.TEXTURE_NEAREST_SAMPLINGMODE, null, oe.c.TEXTURETYPE_UNSIGNED_INTEGER)
      }
      animate() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.KN.getAnimationRatio() || 1;
        const Qe = this.KN.getFrameId();
        if (Qe === this.animatedFrame) return !1;
        const je = super.animate(ee);
        return je && (this.animatedFrame = Qe, this.ring.takeUploads(this.uploadSlots)), je
      }
      render() {
        return this.renderer.render(this)
      }
      rebuild() {}
      clone() {
        return null
      }
      prepareDraw(ee) {
        (0, Le.i)(this, this.uniforms, this.uniformBits, ee);
        for (const je of fe.m) this.uniforms[je] = this.uniformBits[je];
        var Qe;
        (0, Le.j)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (Qe = this.ramp) || void 0 === Qe || Qe.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = Ke.e.CreateRGBATexture(this.rampTexels.texels, fe.h, 1, this.KN, !1, !1, oe.c.TEXTURE_NEAREST_SAMPLINGMODE))
      }
      releaseGl() {
        var ee;
        this.records.dispose(), null === (ee = this.ramp) || void 0 === ee || ee.dispose(), this.ramp = null
      }
    }
    const Ue = "the context was lost before the programs linked";
    class qe {
      constructor(ee, Qe) {
        this.KN = ee, this.reportFailure = Qe, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = Ne, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32Array(4), this.warnOnce = (0, Ae.c)(), this.engine = ee.Dw(), this.whiteRamp = Ke.e.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, ee, !1, !1, oe.c.TEXTURE_NEAREST_SAMPLINGMODE);
        const je = this.linkPair(Ne),
          le = null !== je && je !== Ue ? this.linkPair(Pe) : je;
        null === le && null !== je ? (console.warn(`GPU particles link their fallback here: ${je}`), this.reportFailure(je, !0)) : null !== le && this.fail(le === Ue ? Ue : null !== je && void 0 !== je ? je : le)
      }
      JV(ee, Qe) {
        const je = fe.k * this.engine.getCaps().maxTextureSize;
        Qe > je && this.warnOnce(`capacity:${ee}`, `particle system ${ee} holds ${je} particles, not ${Qe}: its records texture's limit`);
        const le = new Te(ee, Math.min(Qe, je), this, this.KN);
        return this.KN.addParticleSystem(le), le
      }
      canDraw(ee) {
        var Qe, je;
        if (this.failed || null === (Qe = ee.texture) || void 0 === Qe || null === (je = Qe.mirror) || void 0 === je || !je.isReady()) return !1;
        for (const le of (0, ie.j)(ee.blendMode))
          if (!this.effectFor(le).isReady()) return !1;
        return !0
      }
      disposeStopped(ee) {
        this.KN._toBeDisposed.push(ee)
      }
      remove(ee) {
        this.KN.removeParticleSystem(ee), ee.releaseGl()
      }
      render(ee) {
        var Qe;
        if (!ee.isReady() || !ee.hasLiveParticles()) return 0;
        const {
          engine: je,
          KN: le,
          frame: Me
        } = this;
        ee.prepareDraw(this.warnOnce), ee.drawOffset(Me, 0), Me[3] = ee.drawTime();
        const ae = ee.ring.drawStart(),
          Re = ee.ring.drawCount(),
          ne = null !== (Qe = ee.ramp) && void 0 !== Qe ? Qe : this.whiteRamp;
        je.setState(!1);
        for (const Ye of (0, ie.j)(ee.blendMode)) {
          const Qe = this.effectFor(Ye);
          je.enableEffect(Qe), Qe.setTexture("gpuParticleTexture", ee.texture.mirror), Qe.setTexture("gpuParticleRampTexture", ne), Qe._bindTexture("gpuParticleRecords", ee.records), Qe.setMatrix("gpuParticleView", le.getViewMatrix()), Qe.setMatrix("gpuParticleProjection", le.getProjectionMatrix()), Qe.setFloatArray4("gpuParticleSystem", ee.uniforms), Qe.setFloat4("gpuParticleFrame", Me[0], Me[1], Me[2], Me[3]), Qe.setFloat2("gpuParticleRange", ae, Re), Qe.setFloat("gpuParticleRamp", ee.uniforms[fe.p.ramp]), je.bindBuffers(this.vertexBuffers, null, Qe), je.setAlphaMode((0, ie.f)(Ye)), je.drawArraysType(oe.c.MATERIAL_TriangleStripDrawMode, 0, 4, Re), Qe._bindTexture("gpuParticleRecords", null)
        }
        return je.setAlphaMode(oe.c.ALPHA_DISABLE), Re
      }
      linkPair(ee) {
        this.shader = ee, this.pairFailure = null, this.linkingPair = !0;
        try {
          return this.effect = this.createEffect(ee, ""), this.multiplyEffect = this.createEffect(ee, "#define MULTIPLY_PASS"), this.awaitLink(this.effect), this.awaitLink(this.multiplyEffect), this.pairFailure
        } finally {
          this.linkingPair = !1
        }
      }
      awaitLink(ee) {
        const Qe = ee.getPipelineContext(),
          je = this.gl();
        je && null === this.pairFailure && (!Qe || Qe.isParallelCompiled && !Qe.program ? this.warnOnce("asyncProgram", "GPU particles: Babylon made a particle program asynchronously, so a failed link shows only after the first systems are made") : Qe.isParallelCompiled && Qe.program && (je.getProgramParameter(Qe.program, je.LINK_STATUS) || this.programFailed(function(ee, Qe, je) {
          if (ee.isContextLost()) return Ue;
          for (const [le, Me] of [
              ["VERTEX SHADER", Qe.vertexShader],
              ["FRAGMENT SHADER", Qe.fragmentShader]
            ]) {
            const Qe = Me && !ee.getShaderParameter(Me, ee.COMPILE_STATUS) ? ee.getShaderInfoLog(Me) : null;
            if (Qe) return `${le} ${Qe}`
          }
          return ee.getProgramInfoLog(je) || "a program did not link"
        }(je, Qe, Qe.program))))
      }
      gl() {
        return this.engine._gl
      }
      effectFor(ee) {
        return ee === ie.d ? this.multiplyEffect : this.effect
      }
      createEffect(ee, Qe) {
        return this.engine.createEffect(ee, [], te, Be, Qe, void 0, void 0, ((Qe, je) => {
          var le;
          ee === this.shader && this.programFailed(null !== (le = this.gl()) && void 0 !== le && le.isContextLost() ? Ue : function(ee) {
            const Qe = ee.split("\n    at ")[0];
            return /^\S*@\S*:\d+:\d+/.test(Qe) ? "a program failed, its log not in this browser's stack" : Qe.replace(/^Error: /, "")
          }(je))
        }))
      }
      programFailed(ee) {
        this.linkingPair ? this.pairFailure ??= ee : this.fail(ee)
      }
      fail(ee) {
        if (!this.failed) {
          this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${ee}`), this.reportFailure(ee, !1);
          for (const ee of this.KN.pT.slice()) ee instanceof Te && ee.disposeOnStop && ee.dispose()
        }
      }
    }
    var Je = je(44253);
    class We extends Je.b {
      createEffect() {
        const ee = super.createEffect(...arguments);
        return ye(ee), Ce.has(ee) || (Ce.add(ee), ee.onCompileObservable.add((() => {
          ye(ee)
        }))), ee
      }
    }
    const Ce = new WeakSet;

    function ye(ee) {
      ee._vertexSourceCodeBeforeMigration = "", ee._fragmentSourceCodeBeforeMigration = ""
    }
    var Ie = je(44628),
      He = je(45523),
      se = je(44372),
      be = je(44582),
      de = je(44575),
      ke = je(44504),
      Oe = je(45583),
      Xe = je(41367),
      xe = je(57441),
      Ee = je(57446),
      Ve = je(57449),
      ue = je(44532),
      Ze = je(5080),
      De = je(41245),
      eQ = je(44733),
      QQ = je(41322),
      jQ = je(41267);

    function lQ(ee) {
      if (ee.visibility < 1 || !ee.isVisible || !ee.isEnabled() || ee.metadata[jQ.d] || !ee.isReady()) return !0;
      const Qe = ee.fT;
      if (!Qe || 0 === Qe.length) return !0;
      for (let je = 0; je < Qe.length; je++) {
        const le = Qe[je],
          Me = le.Mf();
        if (!Me || !Me.isReadyForSubMesh(ee, le, !1)) return !0
      }
      return !1
    }
    class MQ {
      constructor(ee, Qe) {
        this.xi = ee, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, Qe.onBeforeActiveMeshesEvaluationObservable.add((() => {
          this.armed = !0
        }))
      }
      zK(ee) {
        var Qe;
        const je = this.armed;
        if (this.armed = !1, this.vis = null, !je) return !1;
        this.culled = 0;
        const {
          xi: le
        } = this, Me = null === (Qe = le.jT) || void 0 === Qe ? void 0 : Qe.visibility;
        if (!Me || !ee || le.CK.hf) return !1;
        if (!(le.dK.Ire[0] >= QQ.e)) return !1;
        const ae = ee.getProjectionMatrix().m;
        if (0 !== ae[15]) return !1;
        const Re = le.oA,
          ne = ee.globalPosition,
          Ye = this.eye;
        return Ye[0] = ne.x + Re[0], Ye[1] = ne.y + Re[1], Ye[2] = ne.z + Re[2], !!Me.eyeClear(Ye[0], Ye[1], Ye[2], ee.minZ, ae, le.dK) && (this.vis = Me, this.passable.clear(), this.count = 0, !0)
      }
      see(ee, Qe) {
        const je = this.count++;
        if (je === this.cellSlots.length) {
          const ee = new Int32Array(2 * je);
          ee.set(this.cellSlots), this.cellSlots = ee
        }
        this.cellSlots[je] = Qe, this.meshes[je] = ee
      }
      seeThrough(ee) {
        this.passable.add(ee)
      }
      finish(ee, Qe) {
        const {
          vis: je,
          eye: le,
          meshes: Me,
          count: ae,
          cellSlots: Re
        } = this, {
          dK: ne
        } = this.xi, [Ye, re] = ne.Ire, oe = null !== je && je.update(le[0], le[1], le[2], ne.BK, Ye, re, this.passable);
        let Ke = 0;
        for (let ie = 0; ie < ae; ie++) {
          const le = Me[ie];
          if (oe) {
            const ee = 3 * Re[ie];
            if (ee >= 0 && !je.isDrawn(Qe[ee], Qe[ee + 1], Qe[ee + 2])) {
              Ke++;
              continue
            }
          }
          ue.i.prototype.push.call(ee, le)
        }
        Me.fill(null, 0, ae), this.count = 0, this.vis = null, this.culled = Ke
      }
    }
    var aQ = je(41303),
      RQ = je(41259),
      nQ = je(44709),
      YQ = je(57454),
      rQ = je(44718),
      oQ = je(44643);
    let KQ = 1;
    const iQ = new WeakSet;

    function AQ() {
      return KQ
    }

    function wQ() {
      KQ = KQ >= 1073741823 ? 1 : KQ + 1
    }

    function fQ(ee) {
      const Qe = ee.metadata;
      if (!Qe || !0 !== Qe[De.t]) return;
      const je = Qe[De.A],
        le = null === je || void 0 === je ? void 0 : je._noaStamps;
      if (!je || !le) return;
      const Me = je.entries.indexOf(ee);
      Me >= 0 && (le[Me] = 0)
    }

    function NQ(ee) {
      const Qe = ee.fT;
      for (let je = 0; je < Qe.length; je++) {
        const ee = Qe[je].Mf();
        if (ee && !ee.isFrozen) return !1
      }
      for (let je = 0; je < Qe.length; je++) {
        const ee = Qe[je].Mf();
        ee && iQ.add(ee)
      }
      return !0
    }
    let PQ = !1;
    const mQ = new WeakSet;

    function pQ(ee, Qe) {
      const je = ee[Qe];
      if ("function" !== typeof je) throw new Error(`terrainDrawState: Babylon has no ${Qe} to hook`);
      return je
    }

    function cQ(ee, Qe, je, le, Me) {
      const ae = je.dK.BK,
        Re = new Map;
      let ne = 0;
      const Ye = new MQ(je, ee),
        re = new aQ.d(ae, ee.Dw());
      ! function(ee) {
        if (mQ.has(ee) || (mQ.add(ee), ee.onContextLostObservable.add(wQ), ee.Zw.add(wQ)), PQ) return;
        PQ = !0;
        const Qe = YQ.e.prototype,
          je = pQ(Qe, "_markSubMeshesAsDirty");
        Object.assign(Qe, {
          _markSubMeshesAsDirty(ee) {
            je.call(this, ee), fQ(this)
          }
        });
        const le = pQ(oQ.b.prototype, "_syncParentEnabledState");
        Object.assign(oQ.b.prototype, {
          _syncParentEnabledState() {
            le.call(this), fQ(this)
          }
        });
        const Me = pQ(rQ.e.prototype, "resetDrawCache");
        rQ.e.prototype.resetDrawCache = function(ee, Qe) {
          Me.call(this, ee, Qe), fQ(this.getMesh())
        };
        const ae = nQ.b.prototype,
          Re = pQ(ae, "markDirty");
        ae.markDirty = function(ee) {
          Re.call(this, ee), iQ.has(this) && wQ()
        };
        const ne = pQ(ae, "_markAllSubMeshesAsDirty");
        Object.assign(ae, {
          _markAllSubMeshesAsDirty(ee) {
            ne.call(this, ee), iQ.has(this) && wQ()
          }
        })
      }(ee.Dw());
      let oe = new Float64Array(384),
        Ke = new Int32Array(64),
        ie = new Uint8Array(64),
        Ae = new Float64Array(64),
        we = new Int32Array(192),
        fe = 0;
      const Ne = [],
        Pe = new Float64Array(24),
        me = () => {
          const ee = Ne.pop();
          return void 0 !== ee ? (Ke[ee] = 0, ee) : (fe === Ke.length && (oe = vQ(oe, new Float64Array(2 * oe.length)), Ke = vQ(Ke, new Int32Array(2 * Ke.length)), ie = vQ(ie, new Uint8Array(2 * ie.length)), Ae = vQ(Ae, new Float64Array(2 * Ae.length)), we = vQ(we, new Int32Array(2 * we.length))), fe++)
        },
        pe = ee => {
          const Qe = 6 * ee._noaSlot,
            je = ee.xre[0],
            le = ee.xre[1];
          oe[Qe] = je.x, oe[Qe + 1] = je.y, oe[Qe + 2] = je.z, oe[Qe + 3] = le.x, oe[Qe + 4] = le.y, oe[Qe + 5] = le.z
        },
        ce = (ee, Qe, je) => {
          if (!je) return Ye.see(ee, -1), !1;
          const le = lQ(ee);
          return le && Ye.seeThrough(Ae[Qe]), Ye.see(ee, Qe), !le
        };
      let ve = -1;
      return ee.getActiveMeshCandidates = () => {
        const je = ee.frustumPlanes,
          le = Qe._selectionContent;
        le.reset(), (je => {
          const le = ee.frustumPlanes;
          ne = ne + 1 | 0 || 1;
          const Me = Qe.blocks,
            ae = Ye.zK(ee.activeCamera),
            Re = ae && !0;
          if (Re) {
            const Qe = ee.Dw().currentRenderPassId;
            Qe !== ve && (ve = Qe, wQ())
          }
          const re = AQ(),
            Ae = Re && !1;
          Me.length > 0 && function(ee, Qe) {
            for (let je = 0; je < 6; je++) {
              const le = ee[je],
                Me = le.normal;
              Qe[4 * je] = Me.x, Qe[4 * je + 1] = Me.y, Qe[4 * je + 2] = Me.z, Qe[4 * je + 3] = le.d
            }
          }(le, Pe);
          const fe = oe,
            Ne = Ke,
            me = ie;
          for (let ee = 0; ee < Me.length; ee++) {
            const Qe = Me[ee];
            if (!eQ.e.IsInFrustum(Qe.xre, le)) continue;
            const oe = Qe.entries;
            {
              const ee = Qe._noaSlots,
                le = Qe._noaStamps,
                Me = Qe._noaTerrain;
              for (let Qe = 0; Qe < oe.length; Qe++) {
                const Ke = ee[Qe];
                if (Ne[Ke] !== ne && (Ne[Ke] = ne, me[Ke] = SQ(fe, 6 * Ke, Pe) ? 1 : 0), 0 === me[Ke]) continue;
                const ie = oe[Qe];
                if (Re && le[Qe] === re) Ae && 1 === Me[Qe] && lQ(ie) && 0, Ye.see(ie, 1 === Me[Qe] ? Ke : -1);
                else if (Re) {
                  le[Qe] = re;
                  const ee = !0 === ie.metadata[RQ.l];
                  Me[Qe] = ee ? 1 : 0;
                  const je = ce(ie, Ke, ee);
                  !ee || je && NQ(ie) || (le[Qe] = 0)
                } else ae ? ce(ie, Ke, !0 === ie.metadata[RQ.l]) : ue.i.prototype.push.call(je, ie)
              }
              continue
            }
          }
          ae && Ye.finish(je, we)
        })(le), re.apply(le, ee.activeCamera);
        const ae = Qe.Xre;
        for (let ee = 0; ee < ae.length; ee++) {
          const Qe = ae[ee];
          Qe.isEnabled() && ue.i.prototype.push.call(le, Qe)
        }
        return Me(le, je), le
      }, {
        Ere: () => Ye.culled,
        dRe: (ee, Qe) => {
          const Me = Math.floor(Qe[0] / ae),
            ne = Math.floor(Qe[1] / ae),
            Ye = Math.floor(Qe[2] / ae),
            re = `${Me}|${ne}|${Ye}`;
          let oe = Re.get(re);
          if (!oe) {
            const ee = [0, 0, 0];
            je.qMe([Me * ae - 1, ne * ae - 1, Ye * ae - 1], null, ee), oe = Object.assign(le(ee, ae + 2), {
              Vre: re,
              ure: 0,
              _selectionId: 0,
              _inFrustum: !1,
              _noaSlot: me()
            }), pe(oe), Ae[oe._noaSlot] = (0, Ze.k)(Me, ne, Ye), we[3 * oe._noaSlot] = Me, we[3 * oe._noaSlot + 1] = ne, we[3 * oe._noaSlot + 2] = Ye, Re.set(re, oe)
          }
          oe.ure++, ee.metadata[De.B] = oe
        },
        RV: ee => {
          const Qe = ee.metadata[De.B];
          Qe && (Qe.ure--, Qe.ure <= 0 && (Re.delete(Qe.Vre), Ne.push(Qe._noaSlot)), ee.metadata[De.B] = null)
        },
        kre: (ee, Qe) => {
          const je = ee,
            le = Qe.metadata[De.B];
          (je._noaSlots ??= []).push(le._noaSlot), (je._noaStamps ??= []).push(0), (je._noaTerrain ??= []).push(0), je.entries.push(Qe)
        },
        removeEntry: (ee, Qe) => {
          const je = ee,
            le = je.entries,
            Me = le.indexOf(Qe);
          if (Me < 0) return;
          const ae = je._noaSlots,
            Re = je._noaStamps,
            ne = je._noaTerrain,
            Ye = le.length - 1;
          le[Me] = le[Ye], ae[Me] = ae[Ye], Re[Me] = Re[Ye], ne[Me] = ne[Ye], le.pop(), ae.pop(), Re.pop(), ne.pop()
        },
        wle: ee => {
          for (const Qe of Re.values()) {
            Qe.yre.Zre(ee), Qe.Jre.Zre(ee);
            for (const je of Qe.xre) je.Zre(ee);
            pe(Qe)
          }
        }
      }
    }

    function vQ(ee, Qe) {
      return Qe.set(ee), Qe
    }

    function SQ(ee, Qe, je) {
      const le = ee[Qe],
        Me = ee[Qe + 1],
        ae = ee[Qe + 2],
        Re = ee[Qe + 3],
        ne = ee[Qe + 4],
        Ye = ee[Qe + 5];
      for (let re = 0; re < 24; re += 4) {
        const ee = je[re],
          Qe = je[re + 1],
          oe = je[re + 2];
        if (!(ee * (ee >= 0 ? Re : le) + Qe * (Qe >= 0 ? ne : Me) + oe * (oe >= 0 ? Ye : ae) + je[re + 3] >= 0)) return !1
      }
      return !0
    }
    var hQ = je(41624);
    class GQ {
      constructor(ee, Qe) {
        var je = ee.KN;
        je.pRe(new Ve.c(je));
        var le = new xe.b(Ye);
        je.eoe = le, le.blocks = [];
        var Me, ae = {},
          ne = [];
        this.textPlanes = ne, this.Ere = () => Me.Ere(), this.wle = ee => {
          oe(le, ee), Me.wle(ee)
        }, this.dRe = (Qe, je, Re) => {
          if (!Qe.metadata) throw new Error("Mesh should have mesh.metadata property");
          if (!Qe.metadata[De.A] && !Qe.metadata[De.p]) {
            if (!je) {
              var Ye = le.Xre;
              if (Qe.metadata[De.G] && !Qe.parent) {
                Ye = ne;
                var oe = Qe.wZ().loe;
                Qe.metadata[De.K] = oe.center.length() + oe.radius, Qe.ef = !0
              }
              return Ye.push(Qe), Qe.metadata[De.k] = Ye, void(Qe.metadata[De.p] = !0)
            }
            var ie = Math.floor(Re[0] / re),
              Ae = Math.floor(Re[1] / re),
              we = Math.floor(Re[2] / re),
              fe = ie + "|" + Ae + "|" + we,
              Ne = ae[fe];
            if (!Ne) {
              var Pe = [ie * re, Ae * re, we * re],
                me = [0, 0, 0];
              ee.xi.qMe(Pe, null, me), Ne = Ke(me, re), le.blocks.push(Ne), ae[fe] = Ne, Ne.Vre = fe
            }
            Me.dRe(Qe, Re), Me.kre(Ne, Qe), Ne.ure = (Ne.ure || 0) + 1, Qe.metadata[De.A] = Ne, Qe.metadata[De.t] = !0, Qe.ef = !0
          }
        }, this.RV = ee => {
          if (ee.metadata) {
            ee.metadata[De.p] && ((0, Ze.p)(ee.metadata[De.k], ee), ee.metadata[De.p] = !1), ee.metadata[De.k] === ne && (ee.ef = !1), ee.metadata[De.k] = void 0, ee.metadata[De.K] = void 0;
            var Qe = ee.metadata[De.A];
            Qe && Qe.entries && (ee.metadata[De.t] && Me.removeEntry(Qe, ee), Qe.ure--, Qe.ure <= 0 && (delete ae[Qe.Vre], (0, Ze.p)(le.blocks, Qe))), Me.RV(ee), ee.metadata[De.A] = null, ee.metadata[De.t] = !1
          }
        }, this.Xje = function(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (ee.metadata[De.A]) {
            if (ee.metadata[De.t] === Qe) return;
            var je = ee.metadata[De.A];
            je && je.entries && (Qe ? Me.kre(je, ee) : Me.removeEntry(je, ee)), ee.metadata[De.t] = Qe
          } else {
            if (ee.metadata[De.p] === Qe) return;
            var ae = ee.metadata[De.k] || le.Xre;
            Qe ? ae.push(ee) : (0, Ze.p)(ae, ee), ee.metadata[De.p] = Qe
          }
        };
        var Ye = () => {},
          re = Qe * ee.xi.dK.BK,
          oe = (ee, Qe) => {
            ee.blocks.forEach((ee => {
              ee.yre.Zre(Qe), ee.Jre.Zre(Qe), ee.xre.forEach((ee => ee.Zre(Qe))), ee.blocks && oe(ee, Qe)
            }))
          },
          Ke = (ee, Qe) => {
            var je = new Re.Qf(ee[0], ee[1], ee[2]),
              le = new Re.Qf(ee[0] + Qe, ee[1] + Qe, ee[2] + Qe);
            return new Ee.b(je, le, void 0, void 0, void 0, Ye)
          };
        Me = cQ(je, le, ee.xi, Ke, ((ee, Qe) => {
          for (var je = 0; je < ne.length; je++) {
            var le = ne[je];
            le.isEnabled(!1) && ((0, hQ.e)(le, Qe) && ue.i.prototype.push.call(ee, le))
          }
        }))
      }
    }

    function FQ(ee) {
      const {
        holderPosition: Qe,
        holderRotation: je,
        LQe: le,
        fov: Me,
        near: ae,
        far: Re
      } = ee.model.zQe, ne = ee.ooe;
      ne.position.fle(Qe[0], Qe[1], Qe[2]), ne.rotation.fle(je[0], je[1], je[2]);
      const Ye = ee.camera;
      Ye.position.fle(le[0], le[1], le[2]), Ye.fov = Me, Ye.minZ = ae, Ye.maxZ = Re
    }

    function gQ(ee) {
      const Qe = ee.Dw(),
        je = Qe,
        le = je._gl;
      if (!le || je.Lf < 2 || Qe.kRe || le.getParameter(le.DEPTH_BITS) < 24) return !1;
      const Me = ee._renderingManager,
        ae = Me.getRenderingGroup(-1),
        Re = Me.getRenderingGroup(0),
        ne = be.c.prototype.render;
      return ae.render = function(ee, Qe, je, le, Me, ae, Ye, re, oe) {
        (ee || Re._empty) && ne.call(this, ee, Qe, je, le, Me, ae, Ye, re, oe)
      }, Re.render = function(ee, je, Me, Re) {
        let Ye = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          re = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Ke = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          ie = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          Ae = arguments.length > 8 ? arguments[8] : void 0;
        ee ? ne.call(this, ee, je, Me, Re, Ye, re, Ke, ie, Ae) : (Qe.setAlphaMode(oe.c.ALPHA_DISABLE), ne.call(this, null, !1, !1, Re, Ye, re, Ke, !1), ae._empty || (le.depthRange(1, 1), ne.call(ae, null, je, Me, Re, Ye, re, Ke, ie, Ae), le.depthRange(0, 1)), ne.call(this, null, je, Me, Re, !1, !1, !1, ie, Ae))
      }, !0
    }

    function tQ(ee, Qe) {
      return [Qe, Xe.e].map(((Qe, je) => {
        const le = new Me.b("light", Re.Qf.FromArray(Qe), ee);
        return le.diffuse = ae.Color3.FromArray([1, 1, 1]), le.specular = ae.Color3.FromArray([1, 1, 1]), le.intensity = Xe.b[je], le
      }))
    }
    class BQ extends Ye.c {
      constructor() {
        super(...arguments), this.heldTexture = null
      }
      get texture() {
        return this.heldTexture
      }
      set texture(ee) {
        var Qe;
        this.heldTexture = ee, this.particleTexture = null !== (Qe = null === ee || void 0 === ee ? void 0 : ee.mirror) && void 0 !== Qe ? Qe : null
      }
      isEmitting() {
        return this.isStarted() && !this._stopped
      }
      dispose() {
        let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        ee && (this.particleTexture = null, (0, re.D)(this.heldTexture), this.heldTexture = null), super.dispose(ee, Qe, je)
      }
    }

    function zQ(ee, Qe, je, le) {
      return Qe && !Qe.failed ? Qe.JV(je, le) : new BQ(je, le, ee)
    }
    const LQ = new WeakMap;

    function TQ(ee, Qe, je) {
      var le;
      let Me = null !== (le = LQ.get(ee)) && void 0 !== le ? le : null;
      return !Me && ee.Dw().Lf >= 2 && (Me = new qe(ee, (Qe => {
        console.error(`Particle programs failed in scene ${ee.uid}: ${Qe}`)
      })), LQ.set(ee, Me)), zQ(ee, Me, Qe, je)
    }
    const UQ = le.e.Zero();
    const qQ = {
      Eae: function(ee, Qe) {
        return new We(ee, Qe.Xk, {
          preserveDrawingBuffer: Qe.preserveDrawingBuffer,
          powerPreference: "high-performance",
          alpha: !1,
          stencil: !1
        })
      },
      Aoe: function(ee, Qe) {
        ! function(ee, Qe, je) {
          const le = new ke.e(ee.engine);
          ee.KN = le, le.detachControl(), le.autoClear = !1, de.b.MIN_RENDERINGGROUPS = -1;
          for (let ae = de.b.MIN_RENDERINGGROUPS; ae <= 1; ae++) le.setRenderingOrder(ae, be.c.PainterSortCompare, be.c.PainterSortCompare, be.c.PainterSortCompare);
          le.setRenderingAutoClearDepthStencil(0, !1), se.b.Enabled = !1, ee.noe = new GQ(ee, Math.round(Qe.Yoe)), ee.ooe = new He.c("camHolder", le), ee.camera = new Ie.d("camera", new Re.Qf(0, 0, 0), le), ee.camera.parent = ee.ooe, FQ(ee), (0, Xe.i)(ee, ((ee, Qe, je) => (0, Oe.i)(Qe, je, ee.KN))), le.clearColor = ae.e.FromArray(Qe.clearColor), le.ambientColor = ae.Color3.FromArray(Qe.ambientColor);
          const Me = je(le, Qe.ioe);
          le.onNewLightAddedObservable.add((ee => {
            Me.some((Qe => Qe === ee)) || console.error(`Light "${ee.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
          })), le.skipPointerMovePicking = !0
        }(ee, Qe, tQ), gQ(ee.KN)
      },
      roe: FQ,
      setBabylonFog: function(ee, Qe, je, le) {
        const Me = ee.KN;
        Me.fogMode = 3, Me.fogStart = Qe, Me.fogEnd = je, Me.fogColor.set(le[0], le[1], le[2])
      },
      Noe: function(ee, Qe, je) {
        return ee.engine.Lf >= 2 && !ee.Poe && (ee.Poe = new qe(ee.KN, ee.moe)), zQ(ee.KN, ee.Poe, Qe, je)
      },
      coe: function(ee, Qe) {
        ee.KN.pT.forEach((je => {
          if (je instanceof Te) return void je.wle(Qe, ee.xi.oA);
          const le = je;
          if (le.emitter.getConnectedParticleSystems)
            for (const ee of le._particles) ee.position.set(ee.position.x - Qe[0], ee.position.y - Qe[1], ee.position.z - Qe[2]);
          else {
            if (!le.worldOffset) throw new Error("Particle system has no world offset");
            le.worldOffset.x = -ee.xi.oA[0], le.worldOffset.y = -ee.xi.oA[1], le.worldOffset.z = -ee.xi.oA[2]
          }
        }))
      },
      linesFromArrays: function(ee, Qe, je) {
        const le = new ne.e(Qe, ee.KN, null, void 0, void 0, !1);
        return (0, Oe.e)(Qe, je, ee.KN, le), le
      },
      iN: fQ,
      poe: function(ee, Qe) {
        return UQ.origin.fC(Qe.origin), UQ.direction.fC(Qe.direction), UQ.length = Qe.length, UQ.epsilon = Qe.epsilon, UQ.poe(ee, !1, void 0, !1, void 0, !0).pickedPoint
      }
    }
  },
  45544: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => be,
      f: () => pe,
      j: () => Ve
    });
    var le = je(44687),
      Me = je(45550),
      ae = je(45585),
      Re = je(45554),
      ne = je(41692),
      Ye = je(41696),
      re = je(41699),
      oe = je(41708),
      Ke = je(41149),
      ie = je(41094),
      Ae = je(41099),
      we = je(45563),
      fe = je(41077),
      Ne = je(41087),
      Pe = je(41069);

    function me(ee, Qe) {
      return Object.assign((function(ee, je, le, Me) {
        return Qe(this.featureState, ee, je, le, Me)
      }), {
        pK: ee
      })
    }

    function pe(ee) {
      const Qe = class extends we.c {
          constructor(Qe, je) {
            const le = (0, Ne.fb)(Qe),
              Me = le && (0, Ne.w)(le, ee.name);
            for (var ae = arguments.length, Re = new Array(ae > 2 ? ae - 2 : 0), ne = 2; ne < ae; ne++) Re[ne - 2] = arguments[ne];
            super(Qe, ee.name, ee.priority, Me ? Me.defines : ee.defines(...Re), !1), this.featureState = void 0, this.featureState = je, this._pluginManager._addPlugin(this), this._enable(!0), (0, Ne.A)(this._material, ee, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return ee.className
          }
          isCompatible(ee) {
            return ee === Pe.c.GLSL || ee === Pe.c.WGSL
          }
        },
        je = (0, fe.g)(ee);
      for (const [le, Me] of Object.entries(fe.d)) {
        const ae = ee[le];
        if (ae) {
          const ee = je[le];
          Object.defineProperty(Qe.prototype, Me, {
            value: me(ae, ee),
            writable: !0,
            configurable: !0
          })
        }
      }
      return Qe
    }
    class ce extends(pe(ne.b)) {}
    var ve = je(44253),
      Se = je(45565),
      he = je(45572);

    function Ge(ee, Qe, je) {
      return (0, he.f)(je, Qe.urls, (() => async function(ee, Qe, je) {
        const {
          width: le
        } = ee[0].getSize(), Me = ee.map(((ee, je) => {
          var Me;
          const ae = Math.round(ee.getSize().height / le),
            Re = null === Qe || void 0 === Qe ? void 0 : Qe[je];
          return {
            pixels: Re && Re.byteLength === le * le * ae * 4 ? Re : null !== (Me = Fe.get(ee.getInternalTexture())) && void 0 !== Me ? Me : ee._readPixelsSync(),
            layers: ae
          }
        })), ae = Math.min(je.Dw().getCaps().texture2DArrayMaxLayerCount, 256), ne = (0, he.c)(Me, le, ae).map((ee => {
          let {
            pixels: Qe,
            layers: Me
          } = ee;
          return {
            atlas: new Se.e(Qe, le, le, Me, ve.b.TEXTUREFORMAT_RGBA, je, !0, !1, Re.c.NEAREST_NEAREST_MIPLINEAR),
            layers: Me
          }
        }));
        return ee.forEach(((ee, Qe) => {
          const le = ee.getInternalTexture();
          Fe.has(le) || (! function(ee, Qe) {
            const je = Qe.createRawTexture(new Uint8Array(4), 1, 1, ve.b.TEXTUREFORMAT_RGBA, !1, !1, Re.c.NEAREST_SAMPLINGMODE);
            ee._hardwareTexture.release(), Qe.unbindAllTextures(), je._swapAndDie(ee, !1)
          }(le, je.Dw()), Fe.set(le, Me[Qe].pixels))
        })), ne
      }(ee, Qe.pixels, je)))
    }
    const Fe = new WeakMap;
    var ge = je(41717);
    class te extends(pe(Ye.g)) {
      constructor(ee, Qe) {
        super(ee, Qe), this.loaded = new Set, this.mirrors = void 0, this.mirrors = Qe.textures.map((ee => ee.mirror)), Qe.useWebGL2 && !Qe.imagesPerAtlas.length && Qe.textureAtlases.splice(0, Qe.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((ee, Qe) => {
          ee.onLoadObservable.add((ee => {
            this.setTextureArrayData(ee, Qe).catch((ee => {
              console.error(`Failed to build the texture arrays, at atlas ${Qe}`, ee)
            }))
          }))
        })), (0, ge.l)(Qe, ee.shaderLanguage)
      }
      async setTextureArrayData(ee, Qe) {
        const je = this.featureState,
          {
            width: le,
            height: Me
          } = ee.getSize(),
          ae = this._material.shaderLanguage;
        if (!je.useWebGL2) return void(0, ge.e)(this._material, je, Qe, le, Math.round(Me / le), ae);
        if (this.loaded.add(Qe), this.loaded.size < this.mirrors.length) return;
        const Re = await Ge(this.mirrors, je.sources, this._material.yE());
        (0, ge.c)(this._material, je, Re, le, ae)
      }
    }
    var Be = je(45576),
      ze = je(44725),
      Le = je(40907),
      Te = je(45580),
      Ue = je(44852),
      qe = je(44718),
      Je = je(45523),
      We = je(41346),
      Ce = je(45583);
    class ye extends Be.b {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const Ie = {
      Mesh: Te.e,
      TransformNode: Je.c,
      AK: Be.b,
      VertexBuffer: Be.d,
      BoundingInfo: ze.d,
      Qf: Le.Qf,
      ArenaBuffer: ye,
      SubMesh: qe.e,
      VertexData: Ue.b,
      MirroredGeometry: Ce.b,
      meshFromArrays: Ce.e,
      plainMeshFromArrays: Ce.i
    };
    (0, We.h)(Ie);
    var He = je(41186);
    class se extends(pe(oe.g)) {
      constructor(ee, Qe) {
        if (super(ee, Qe), ee instanceof le.StandardMaterial && Qe.dirLightCount > 0) {
          const Qe = ee,
            je = Qe._blockDirtyMechanism;
          Qe._blockDirtyMechanism = !0, ee.disableLighting = !0, Qe._blockDirtyMechanism = je;
          const le = (0, Ne.fb)(ee);
          le && (le.disableLighting = !0, (0, Ne.bb)(le))
        }(0, He.i)(ee)
      }
      dispose(ee) {
        (0, He.k)(this._material), super.dispose(ee)
      }
    }

    function be(ee, Qe) {
      if (!(Qe instanceof le.StandardMaterial) || Qe.specularTexture) return;
      const {
        r: je,
        g: Me,
        b: ae
      } = Qe.specularColor;
      0 === je && 0 === Me && 0 === ae && (ee.SPECULARTERM = !1)
    }(0, oe.f)({
      disableUnusedSpecularTerm: be
    });
    var de = je(41113),
      ke = je(41354);
    const Oe = new RegExp(`^#define ${re.e}\\s*$`, "m");
    class Xe extends(pe(re.i)) {
      constructor(ee, Qe) {
        super(ee, Qe), this.sw = !1, Qe.ditherOnlyWhileFading && (ke.e.add(ee), this.prewarmDitherTwins(ee))
      }
      prewarmDitherTwins(ee) {
        const Qe = new WeakSet;
        ee.onEffectCreatedObservable.add((je => {
          let {
            effect: le,
            subMesh: Me
          } = je;
          if (this.featureState.prewarmingDither || Qe.has(le)) return;
          Qe.add(le);
          const ae = null === Me || void 0 === Me ? void 0 : Me.getMesh();
          ae && !Oe.test(le.defines) && ee.yE().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(ae) || Qe.delete(le)
          }))
        }))
      }
      prewarmDither(ee) {
        if (this.sw || ee.mq()) return !1;
        const Qe = new qe.e(0, 0, 0, 0, 0, ee, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(ee, Qe)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== Qe.effect
      }
      dispose(ee) {
        this.sw = !0, super.dispose(ee)
      }
    }
    class xe extends(pe(Ke.b)) {}
    const Ee = new Map;

    function Ve(ee, Qe) {
      Ee.set(ee, Qe)
    }
    Ve(ne.b, ce), Ve(Ye.g, te), Ve(re.i, Xe), Ve(oe.g, se), Ve(Ke.b, xe), (0, ie.d)({
      create: (ee, Qe) => {
        const je = new le.StandardMaterial(ee.name, Qe);
        return (0, de.p)(ee, je), je.detailMap._pluginDefineNames
      },
      write: (ee, Qe, je) => {
        (0, de.P)(ee.mirror, Qe, je)
      },
      addFeature: (ee, Qe, je) => {
        const le = Ee.get(Qe.feature);
        if (!le) throw new Error(`${Qe.feature.name} has no plugin class (registerPluginClass)`);
        new le(ee.mirror, Qe.state, ...je)
      },
      texture: (ee, Qe, je) => {
        let {
          url: le,
          noMipmap: Me,
          invertY: ae,
          samplingMode: ne,
          data: Ye,
          sets: re
        } = je;
        if (!Ye) {
          const je = new Re.c(le, Qe, Me, ae, ne, null, ((ee, Qe) => {
            (0, Ae.T)(le, (0, Ae.gb)(ee, Qe))
          }));
          return Object.assign(je, re), void(0, Ae.J)(ee, je)
        }
        const oe = {},
          Ke = new Promise(((ee, Qe) => {
            oe.onLoad = ee, oe.onError = (ee, je) => {
              Qe(new Error(`${Ye.context}: ${(null===je||void 0===je?void 0:je.message)||ee||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: ie,
            bytes: we,
            label: fe
          } = Ye,
          Ne = {
            noMipmap: Me,
            invertY: !1,
            samplingMode: ne,
            ...oe,
            mimeType: ie,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          Pe = new Re.c(null, Qe, Ne);
        de.s.set(Pe, Ke), Object.assign(Pe, re), Pe.updateURL(le, we);
        const me = Pe.getInternalTexture();
        me && (me.label = fe), ee.uvSet = Pe.coordinatesIndex, ee.matrix.set((0, de.H)(Pe)), (0, Ae.J)(ee, Pe)
      },
      cube: (ee, Qe, je) => {
        let {
          rootUrl: le,
          files: ae,
          noMipmap: ne,
          luminance: Ye
        } = je;
        const {
          samplingMode: re
        } = ee.sampler, oe = re === (0, Ae.z)(ne) ? null : () => {
          (0, de.G)(Ke, re)
        }, Ke = new Me.c(le, Qe, null, ne, ae, oe, null, (0, Ae.x)(Ye));
        Ke.coordinatesMode = Re.c.SKYBOX_MODE, (0, Ae.J)(ee, Ke)
      },
      canvas: (ee, Qe, je) => {
        let {
          width: le,
          height: Me,
          mipmaps: ne,
          samplingMode: Ye,
          hasAlpha: re = !1,
          wrap: oe = Re.c.CLAMP_ADDRESSMODE
        } = je;
        const Ke = new ae.b(Qe, {
          width: le,
          height: Me
        }, ee, ne, Ye);
        Ke.hasAlpha = re, Ke.wrapU = oe, Ke.wrapV = oe;
        const ie = (0, de.x)(Ke);
        return (0, de.A)(ie, Ke), ie
      }
    })
  },
  45583: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => oe,
      e: () => Ke,
      i: () => ie
    });
    var le = je(45576),
      Me = je(44487),
      ae = je(44725),
      Re = je(44859),
      ne = je(45580),
      Ye = je(44852),
      re = je(41238);
    class oe extends Re.b {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (ee, Qe) => {
          this.releaseUnlessInstanced(Qe)
        }, this.onLinked = null
      }
      link(ee) {
        var Qe;
        (0, re.i)(ee), this.model = ee, null === (Qe = this.onLinked) || void 0 === Qe || Qe.call(this, ee)
      }
      relink() {
        this.release();
        const ee = [];
        for (const Me of Object.values(this._vertexBuffers))
          if (!Me.getIsInstanced()) {
            const {
              byteOffset: Qe,
              byteStride: je,
              type: le,
              normalized: ae
            } = Me;
            ee.push({
              kind: Me.getKind(),
              data: Me.getData(),
              offset: Qe,
              stride: je,
              components: Me.getSize(),
              glType: le,
              isNormalized: ae
            })
          } const Qe = this._indices.length ? this._indices : null,
          {
            minimum: je,
            maximum: le
          } = this.extend;
        this.link(new re.d(ee, Qe, this.getTotalVertices(), new Float64Array(je.XRe()), new Float64Array(le.XRe())))
      }
      copy(ee) {
        if (!this.model) return super.copy(ee);
        const Qe = new oe(ee, this.yE()),
          je = this.xRe(void 0, !0);
        je && Qe.setIndices(je);
        let Re = !1;
        for (const ae in this._vertexBuffers) {
          const ee = this._vertexBuffers[ae],
            je = ee.getData();
          if (!je) continue;
          const ne = ee.getSize(),
            {
              type: Ye,
              byteOffset: re,
              byteStride: oe,
              normalized: Ke
            } = ee;
          Re ||= ee.isUpdatable();
          const ie = ee.getIsInstanced() ? (je instanceof Array ? 4 * je.length : je.byteLength) / oe : this.getTotalVertices(),
            Ae = (0, Me.q)(je, ne, Ye, re, oe, ie, !0),
            we = {
              updatable: ee.isUpdatable(),
              stride: ne,
              type: Ye,
              normalized: Ke,
              takeBufferOwnership: !0,
              instanced: ee.getIsInstanced()
            };
          Qe.setVerticesBuffer(new le.d(this.Dw(), Ae, ae, we), ie)
        }
        return Qe._updatable = Re, Qe._boundingInfo = new ae.d(this.extend.minimum, this.extend.maximum), Qe.relink(), Qe
      }
      static mergeMeshes(ee, Qe, je, le, Me, ae) {
        const Ye = ee[0].yE(),
          re = new ne.e(ee[0].name + "_merged", Ye),
          Ke = new oe(Re.b.RandomId(), Ye, void 0, !1, re);
        try {
          if (!ne.e.MergeMeshes(ee, Qe, je, re, Me, ae)) return re.dispose(), null
        } catch (ie) {
          throw re.dispose(), ie
        }
        return Ke.relink(), re
      }
      removeVerticesData(ee) {
        this.releaseUnlessInstanced(ee), super.removeVerticesData(ee)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(ee) {
        var Qe;
        ee && null !== (Qe = this.getVertexBuffer(ee)) && void 0 !== Qe && Qe.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, re.r)(this.model), this.model = null)
      }
    }

    function Ke(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new ne.e(ee, je);
      const Me = (0, re.h)(Qe),
        {
          positions: ae,
          normals: Ke,
          uvs: ie,
          indices: Ae,
          named: we = {}
        } = Qe,
        fe = new Ye.b;
      fe.positions = ae, fe.normals = null !== Ke && void 0 !== Ke ? Ke : null, fe.uvs = null !== ie && void 0 !== ie ? ie : null, fe.indices = Ae;
      const Ne = new oe(Re.b.RandomId(), je, fe, !1, le);
      for (const {
          kind: Re,
          components: ne
        }
        of Me.vertexAttributes) Re in we && le.setVerticesData(Re, we[Re], !1, ne);
      return Ne.link(Me), le
    }

    function ie(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Me = new ne.e(ee, je),
        {
          positions: ae,
          normals: Re,
          uvs: re,
          indices: oe
        } = Qe;
      return Object.assign(new Ye.b, {
        positions: ae,
        normals: Re,
        uvs: re,
        indices: oe
      }).applyToMesh(Me, le), Me
    }
  },
  42693: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => le,
      c: () => Re,
      e: () => ae,
      h: () => Me,
      k: () => ne,
      l: () => re,
      m: () => oe,
      p: () => Ye
    });
    const le = 16,
      Me = 256,
      ae = {
        position: 0,
        time: 3,
        direction: 4,
        lifeTime: 7,
        size: 8,
        seed: 9,
        colour: 12
      },
      Re = 16,
      ne = 256,
      Ye = {
        gravity: 0,
        colorCount: 3,
        colorDead: 4,
        velocityCount: 8,
        remapCount: 9,
        ramp: 10,
        colorPositions: 12,
        color1: 12 + le,
        color2: 12 + 5 * le,
        TN: 12 + 9 * le,
        remap: 12 + 13 * le
      },
      re = 12 + 17 * le,
      oe = [Ye.colorCount, Ye.velocityCount, Ye.remapCount, Ye.ramp]
  },
  42689: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ne,
      d: () => pe
    });
    var le = je(40951),
      Me = je(40907),
      ae = je(41099),
      Re = je(42693);
    class ne {
      constructor(ee) {
        this.capacity = ee, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
        const Qe = Math.max(1, ee);
        this.records = new Float32Array(Qe * Re.c), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(Qe).fill(-1 / 0)
      }
      restart() {
        this.cursor = 0, this.highWater = 0
      }
      clear() {
        this.deaths.fill(-1 / 0), this.restart(), this.uploadFrom = -1, this.wrapTo = 0
      }
      freeSlot(ee) {
        const Qe = this.capacity;
        for (let je = 0; je < Qe; je++) {
          const je = this.cursor;
          if (this.cursor = je + 1 === Qe ? 0 : je + 1, this.deaths[je] <= ee) return je
        }
        return -1
      }
      written(ee, Qe) {
        this.deaths[ee] = Qe, ee >= this.highWater && (this.highWater = ee + 1), this.uploadFrom < 0 ? (this.uploadFrom = ee, this.uploadTo = ee + 1) : ee >= this.uploadFrom && 0 === this.wrapTo ? this.uploadTo = Math.max(this.uploadTo, ee + 1) : this.wrapTo = Math.max(this.wrapTo, ee + 1)
      }
      shiftTimes(ee) {
        const Qe = this.records,
          je = this.highWater * Re.c;
        for (let le = Re.e.time; le < je; le += Re.c) Qe[le] -= ee;
        this.highWater > 0 && (this.uploadFrom = 0, this.uploadTo = this.highWater, this.wrapTo = 0)
      }
      takeUploads(ee) {
        this.uploadFrom >= 0 && (ee(this.uploadFrom, this.uploadTo), this.wrapTo > 0 && ee(0, this.wrapTo)), this.uploadFrom = -1, this.wrapTo = 0
      }
      liveCount(ee) {
        let Qe = 0;
        for (let je = 0; je < this.highWater; je++) this.deaths[je] > ee && Qe++;
        return Qe
      }
      drawCount() {
        return this.highWater
      }
      drawStart() {
        return this.cursor < this.highWater ? this.cursor : 0
      }
    }
    var Ye = je(41040),
      re = je(42697),
      oe = je(42705),
      Ke = je(42714);
    class ie {
      constructor() {
        this.particleEmitterType = new oe.e, this.texture = null, this.blendMode = Ke.e, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = .01, this.gravity = Me.Qf.Zero(), this.worldOffset = new Me.Qf(0, 0, 0), this.color1 = new Ye.e(1, 1, 1, 1), this.color2 = new Ye.e(1, 1, 1, 1), this.colorDead = new Ye.e(0, 0, 0, 1), this.useRampGradients = !1, this.disposeOnStop = !1, this.colorGradients = null, this.velocityGradients = null, this.colorRemapGradients = null, this.rampGradients = null
      }
      get direction1() {
        var ee;
        return null !== (ee = Ae(this).direction1) && void 0 !== ee ? ee : Me.Qf.Zero()
      }
      set direction1(ee) {
        const Qe = Ae(this);
        Qe.direction1 && (Qe.direction1 = ee)
      }
      get direction2() {
        var ee;
        return null !== (ee = Ae(this).direction2) && void 0 !== ee ? ee : Me.Qf.Zero()
      }
      set direction2(ee) {
        const Qe = Ae(this);
        Qe.direction2 && (Qe.direction2 = ee)
      }
      get minEmitBox() {
        var ee;
        return null !== (ee = Ae(this).minEmitBox) && void 0 !== ee ? ee : Me.Qf.Zero()
      }
      set minEmitBox(ee) {
        const Qe = Ae(this);
        Qe.minEmitBox && (Qe.minEmitBox = ee)
      }
      get maxEmitBox() {
        var ee;
        return null !== (ee = Ae(this).maxEmitBox) && void 0 !== ee ? ee : Me.Qf.Zero()
      }
      set maxEmitBox(ee) {
        const Qe = Ae(this);
        Qe.maxEmitBox && (Qe.maxEmitBox = ee)
      }
      createBoxEmitter(ee, Qe, je, le) {
        const Me = new oe.e;
        return this.particleEmitterType = Me, Me.direction1 = ee, Me.direction2 = Qe, Me.minEmitBox = je, Me.maxEmitBox = le, Me
      }
      addColorGradient(ee, Qe, je) {
        return this.colorGradients ??= [], this.colorGradients.push(new re.b(ee, Qe, je)), this.colorGradients.sort(we), this
      }
      removeColorGradient(ee) {
        return fe(this.colorGradients, ee), this
      }
      getColorGradients() {
        return this.colorGradients
      }
      addVelocityGradient(ee, Qe, je) {
        return this.velocityGradients ??= [], this.velocityGradients.push(new re.e(ee, Qe, je)), this.velocityGradients.sort(we), this
      }
      getVelocityGradients() {
        return this.velocityGradients
      }
      addColorRemapGradient(ee, Qe, je) {
        return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new re.e(ee, Qe, je)), this.colorRemapGradients.sort(we), this
      }
      getColorRemapGradients() {
        return this.colorRemapGradients
      }
      addRampGradient(ee, Qe) {
        return this.rampGradients ??= [], this.rampGradients.push(new re.c(ee, Qe)), this.rampGradients.sort(we), this
      }
      removeRampGradient(ee) {
        return fe(this.rampGradients, ee), this
      }
      getRampGradients() {
        return this.rampGradients
      }
    }

    function Ae(ee) {
      return ee.particleEmitterType
    }

    function we(ee, Qe) {
      return ee.gradient < Qe.gradient ? -1 : ee.gradient > Qe.gradient ? 1 : 0
    }

    function fe(ee, Qe) {
      const je = ee ? ee.findIndex((ee => ee.gradient === Qe)) : -1;
      je >= 0 && ee.splice(je, 1)
    }
    class Ne extends ie {
      constructor(ee, Qe, je) {
        super(), this.name = ee, this.host = je, this.onDispose = Pe, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = Me.Qf.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 / 0, this.newPartsExcess = 0, this.started = !1, this.stopped = !1, this.alive = !1, this.sw = !1, this.emitterMatrix = new Me.Matrix, this.inverseEmitterMatrix = new Me.Matrix, this.spawned = {
          position: new Me.Qf,
          direction: new Me.Qf
        }, this.ring = new ne(Qe)
      }
      get emitter() {
        return this.emitterValue
      }
      set emitter(ee) {
        var Qe;
        null === (Qe = this.emitterDisposed) || void 0 === Qe || Qe.remove(), this.emitterDisposed = null, this.emitterValue = ee, ee && ce(ee) && (this.emitterDisposed = ee.sE.add((() => {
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
        return !this.sw && null !== this.emitterValue && this.host.canDraw(this)
      }
      dispose() {
        var ee;
        let Qe = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this.sw || (this.sw = !0, null === (ee = this.emitterDisposed) || void 0 === ee || ee.remove(), this.emitterDisposed = null, Qe && ((0, ae.D)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
      }
      reset() {
        this.liveUntil = -1 / 0, this.alive = !1, this.ring.clear()
      }
      getActiveCount() {
        return this.ring.liveCount(this.time)
      }
      animateIfActive(ee) {
        const Qe = this.emitter;
        return !!Qe && !(ce(Qe) && !Qe.isEnabled()) && this.animate(ee)
      }
      animate(ee) {
        if (!this.started) return !1;
        if (!this.isReady()) return this.endIfSpent(), !1;
        const Qe = this.updateSpeed * ee;
        let je;
        return this.manualEmitCount > -1 ? (je = this.manualEmitCount, this.newPartsExcess = 0, this.manualEmitCount = 0) : (je = this.emitRate * Qe | 0, this.newPartsExcess += this.emitRate * Qe - je), this.newPartsExcess > 1 && (je += this.newPartsExcess | 0, this.newPartsExcess -= this.newPartsExcess | 0), this.stopped && (je = 0), this.alive = this.liveUntil > this.time, this.time += Qe, this.time - this.epoch > 4096 && (this.ring.shiftTimes(this.time - this.epoch), this.epoch = this.time), je > 0 && this.spawn(je), !(this.stopped && !this.alive && this.end()) && (0 === this.manualEmitCount && this.disposeOnStop && (this.stopped = !0), !0)
      }
      endIfSpent() {
        this.started && this.stopped && !this.sw && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
      }
      end() {
        var ee;
        return this.started = !1, null === (ee = this.onAnimationEnd) || void 0 === ee || ee.call(this), !!this.sw || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
      }
      hasLiveParticles() {
        return this.liveUntil > this.time
      }
      drawOffset(ee, Qe) {
        ee[Qe] = this.anchor[0] + this.shift[0] + this.worldOffset.x, ee[Qe + 1] = this.anchor[1] + this.shift[1] + this.worldOffset.y, ee[Qe + 2] = this.anchor[2] + this.shift[2] + this.worldOffset.z
      }
      drawTime() {
        return this.time - this.epoch
      }
      wle(ee, Qe) {
        this.emitterValue && ce(this.emitterValue) ? (this.shift[0] -= ee[0], this.shift[1] -= ee[1], this.shift[2] -= ee[2]) : this.worldOffset.set(-Qe[0], -Qe[1], -Qe[2])
      }
      spawn(ee) {
        var Qe, je;
        const ae = this.emitterValue,
          ne = ce(ae) ? ae.getWorldMatrix() : Me.Matrix.TranslationToRef(ae.x, ae.y, ae.z, this.emitterMatrix);
        ne.invertToRef(this.inverseEmitterMatrix);
        const {
          position: Ye,
          direction: re
        } = this.spawned, oe = this.spawned, Ke = this.ring, ie = this.liveUntil <= this.time;
        ie && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, Ke.restart());
        const {
          records: Ae,
          recordBits: we
        } = Ke, fe = Re.e, Ne = null === (Qe = this.getColorGradients()) || void 0 === Qe ? void 0 : Qe[0], Pe = Ne ? Ne.color1 : this.color1, me = Ne ? null !== (je = Ne.color2) && void 0 !== je ? je : Ne.color1 : this.color2;
        for (let Me = 0; Me < ee; Me++) {
          const ee = Ke.freeSlot(this.time);
          if (ee < 0) break;
          const Qe = (0, le.RandomRange)(this.minLifeTime, this.maxLifeTime),
            je = (0, le.RandomRange)(this.minEmitPower, this.maxEmitPower);
          this.particleEmitterType.startPositionFunction(ne, Ye, oe, !1), this.particleEmitterType.startDirectionFunction(ne, re, oe, !1, this.inverseEmitterMatrix), 0 === je ? re.set(0, 0, 0) : re.scaleInPlace(je);
          const ae = (0, le.RandomRange)(this.minSize, this.maxSize);
          ie && 0 === Me && (this.anchor[0] = Ye.x, this.anchor[1] = Ye.y, this.anchor[2] = Ye.z);
          const Ne = ee * Re.c;
          Ae[Ne + fe.position] = Ye.x - this.anchor[0] - this.shift[0], Ae[Ne + fe.position + 1] = Ye.y - this.anchor[1] - this.shift[1], Ae[Ne + fe.position + 2] = Ye.z - this.anchor[2] - this.shift[2], Ae[Ne + fe.time] = this.time - this.epoch, Ae[Ne + fe.direction] = re.x, Ae[Ne + fe.direction + 1] = re.y, Ae[Ne + fe.direction + 2] = re.z, Ae[Ne + fe.lifeTime] = Qe, Ae[Ne + fe.size] = ae, we[Ne + fe.seed] = 4294967296 * Math.random() >>> 0;
          const pe = Math.random();
          Ae[Ne + fe.colour] = Pe.r + (me.r - Pe.r) * pe, Ae[Ne + fe.colour + 1] = Pe.g + (me.g - Pe.g) * pe, Ae[Ne + fe.colour + 2] = Pe.b + (me.b - Pe.b) * pe, Ae[Ne + fe.colour + 3] = Pe.a + (me.a - Pe.a) * pe;
          const ce = this.time + Qe;
          ce > this.liveUntil && (this.liveUntil = ce), Ke.written(ee, ce)
        }
      }
    }

    function Pe() {}
    const me = 5;

    function pe(ee, Qe) {
      const je = [];
      let le = 0;
      for (const Me of ee) Me.isReady() || (le++, je.length < me && je.push(`${Qe} particle system ${Me.name}`));
      return le > je.length && je.push(`${le-je.length} more ${Qe} particle systems`), je
    }

    function ce(ee) {
      return void 0 !== ee.position
    }
  },
  57435: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ne,
      e: () => ne,
      i: () => Re,
      j: () => re
    });
    var le = je(41040),
      Me = je(42697),
      ae = je(42693);

    function Re(ee, Qe, je, le) {
      const Me = ae.p;
      Qe.fill(0), ee.gravity.toArray(Qe, Me.gravity), ee.colorDead.toArray(Qe, Me.colorDead), je[Me.ramp] = ee.useRampGradients ? 1 : 0;
      const Re = ee.getColorGradients(),
        ne = ie(ee, Re, "colour", le);
      je[Me.colorCount] = ne;
      for (let ae = 0; ae < ne; ae++) {
        var Ye;
        const ee = Re[Ae(Re, ae)];
        Qe[Me.colorPositions + ae] = ee.gradient, ee.color1.toArray(Qe, Me.color1 + 4 * ae), (null !== (Ye = ee.color2) && void 0 !== Ye ? Ye : ee.color1).toArray(Qe, Me.color2 + 4 * ae)
      }
      const re = ee.getVelocityGradients(),
        oe = ie(ee, re, "TN", le);
      je[Me.velocityCount] = oe;
      for (let ae = 0; ae < oe; ae++) me(Qe, Me.TN + 4 * ae, re[Ae(re, ae)]);
      const Ke = ee.useRampGradients ? ee.getColorRemapGradients() : null,
        we = ie(ee, Ke, "colour remap", le);
      je[Me.remapCount] = we;
      for (let ae = 0; ae < we; ae++) me(Qe, Me.remap + 4 * ae, Ke[Ae(Ke, ae)])
    }

    function ne() {
      return {
        key: [],
        texels: new Uint8Array(4 * ae.h)
      }
    }
    const Ye = [];

    function re(ee, Qe) {
      return oe(ee, Ye), !Pe(Ye, Qe.key) && (Qe.key.length = 0, Qe.key.push(...Ye), Qe.key.length > 0 && function(ee, Qe) {
        for (let je = 0; je < ae.h; je++) Me.h.GetCurrentGradient(je / ae.h, ee, ((ee, Qe, je) => {
          le.Color3.LerpToRef(ee.color, Qe.color, je, Ke)
        })), Qe[4 * je] = 255 * Ke.r, Qe[4 * je + 1] = 255 * Ke.g, Qe[4 * je + 2] = 255 * Ke.b, Qe[4 * je + 3] = 255
      }(ee.getRampGradients(), Qe.texels), !0)
    }

    function oe(ee, Qe) {
      Qe.length = 0;
      const je = ee.useRampGradients ? ee.getRampGradients() : null;
      if (null !== je && void 0 !== je && je.length) {
        Qe.push(je.length);
        for (const ee of je) Qe.push(ee.gradient, ee.color.r, ee.color.g, ee.color.b)
      }
    }
    const Ke = new le.Color3;

    function ie(ee, Qe, je, le) {
      return Qe ? Qe.length > ae.b ? (le(`particleStops:${je}`, `GPU particles use the first 2 and last ${ae.b-2} of more than ${ae.b} ${je} gradient stops (${ee.name})`), ae.b) : Qe.length : 0
    }

    function Ae(ee, Qe) {
      return Qe < 2 || ee.length <= ae.b ? Qe : ee.length - ae.b + Qe
    }
    const we = new Float32Array(ae.l),
      fe = new Uint32Array(we.buffer);

    function Ne(ee, Qe, je) {
      return Re(ee, we, fe, je), Qe && Pe(fe, Qe) ? null : fe.slice()
    }

    function Pe(ee, Qe) {
      if (ee.length !== Qe.length) return !1;
      for (let je = 0; je < ee.length; je++)
        if (ee[je] !== Qe[je]) return !1;
      return !0
    }

    function me(ee, Qe, je) {
      var le;
      ee[Qe] = je.gradient, ee[Qe + 1] = je.factor1, ee[Qe + 2] = null !== (le = je.factor2) && void 0 !== le ? le : je.factor1
    }
  },
  45572: (ee, Qe, je) => {
    function le(ee, Qe, je) {
      const le = Qe * Qe * 4,
        Me = ee[0].layers,
        ae = Me * (ee.length - 1) + ee[ee.length - 1].layers,
        Re = new Uint8Array(ae * le);
      ee.forEach(((Qe, je) => {
        const ae = je + 1 < ee.length ? Math.min(Qe.layers, Me) : Qe.layers;
        Re.set(new Uint8Array(Qe.pixels.buffer, Qe.pixels.byteOffset, ae * le), je * Me * le)
      }));
      const ne = Math.max(1, Math.min(ae, je || ae));
      if (ne === ae) return [{
        pixels: Re,
        layers: ae
      }];
      const Ye = [];
      for (let re = 0; re < ae; re += ne) {
        const ee = Math.min(ae, re + ne);
        Ye.push({
          pixels: Re.slice(re * le, ee * le),
          layers: ee - re
        })
      }
      return Ye
    }
    je.d(Qe, {
      c: () => le,
      f: () => ae
    });
    const Me = new WeakMap;

    function ae(ee, Qe, je) {
      var le, ae;
      const Re = null !== (le = Me.get(ee)) && void 0 !== le ? le : new Map;
      Me.set(ee, Re);
      const ne = null !== (ae = Re.get(Qe[0])) && void 0 !== ae ? ae : [];
      Re.set(Qe[0], ne);
      const Ye = ne.find((ee => ee.urls.length === Qe.length && ee.urls.every(((ee, je) => ee === Qe[je]))));
      if (Ye) return Ye.built;
      const re = {
        urls: [...Qe],
        built: je()
      };
      return ne.push(re), re.built.catch((() => {
        ne.splice(ne.indexOf(re), 1)
      })), re.built
    }
  },
  42714: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae,
      e: () => Me,
      f: () => Ye,
      j: () => Ke
    });
    var le = je(41032);
    const Me = 0,
      ae = 3,
      Re = 4,
      ne = new Map([
        [Me, le.e.ALPHA_ONEONE],
        [1, le.e.ALPHA_COMBINE],
        [2, le.e.ALPHA_ADD],
        [ae, le.e.ALPHA_MULTIPLY],
        [-1, le.e.ALPHA_SUBTRACT]
      ]);

    function Ye(ee) {
      var Qe;
      return null !== (Qe = ne.get(ee)) && void 0 !== Qe ? Qe : ee
    }
    const re = [ae, 2],
      oe = new Map;

    function Ke(ee) {
      if (ee === Re) return re;
      let Qe = oe.get(ee);
      return Qe || (Qe = [ee], oe.set(ee, Qe)), Qe
    }
  },
  57433: (ee, Qe, je) => {
    function le() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const Qe = new Set;
      return (je, le) => {
        Qe.has(je) || (Qe.add(je), console.warn(ee + le))
      }
    }
    je.d(Qe, {
      c: () => le
    })
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);