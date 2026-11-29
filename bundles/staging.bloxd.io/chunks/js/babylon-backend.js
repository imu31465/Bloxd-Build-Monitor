export const id = 0;
export const ids = [0];
export const modules = {
  43137: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      CapeMaterialPlugin: () => uX,
      HueTintMaterialPlugin: () => jX,
      LifeformMaterialPlugin: () => SX,
      OverlayMaterialPlugin: () => zX
    });
    var fX = CX(43143),
      aX = CX(39541);
    class nX extends((0, fX.e)(aX.c)) {}(0, fX.f)(aX.c, nX);
    var AX = CX(38779);
    class oX extends((0, fX.e)(AX.f)) {}(0, fX.f)(AX.f, oX);
    var iX = CX(39352);
    class LX extends((0, fX.e)(iX.f)) {}(0, fX.f)(iX.f, LX);
    var cX = CX(38801),
      dX = CX(42231),
      hX = CX(38794);
    class PX extends((0, fX.e)(hX.f)) {
      constructor(XX, RX, CX) {
        super(XX, RX, CX), (0, cX.j)(XX)
      }
      dispose(XX) {
        (0, cX.k)(this._material), super.dispose(XX)
      }
    }(0, fX.f)(hX.f, PX), (0, hX.h)({
      disableUnusedSpecularTerm: fX.b,
      isLightingDisabled: XX => XX instanceof dX.StandardMaterial && XX.disableLighting
    });
    var GX = CX(40286);
    class NX extends((0, fX.e)(GX.g)) {}(0, fX.f)(GX.g, NX);
    var eX = CX(40408),
      bX = CX(38670),
      QX = CX(39659),
      TX = CX(38790);
    class uX extends((0, fX.e)(eX.b)) {}(0, fX.f)(eX.b, uX);
    class jX extends((0, fX.e)(bX.b)) {}(0, fX.f)(bX.b, jX);
    class SX extends((0, fX.e)(QX.n)) {}(0, fX.f)(QX.n, SX);
    class zX extends((0, fX.e)(TX.c)) {}(0, fX.f)(TX.c, zX)
  },
  53935: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      addBabylonLights: () => pR,
      createSceneParticleSystem: () => UR,
      default: () => xR
    });
    var fX = CX(53940),
      aX = (CX(41949), CX(43131), CX(42455), CX(53945)),
      nX = CX(38657),
      AX = CX(38542),
      oX = CX(53956),
      iX = CX(53964),
      LX = CX(38717),
      cX = (CX(43143), CX(53972)),
      dX = CX(53970),
      hX = CX(40319),
      PX = CX(53980),
      GX = CX(41826),
      NX = CX(40308);
    const eX = "gpuParticles",
      bX = "gpuParticlesSummed",
      QX = NX.r,
      TX = XX => XX / 4,
      uX = (XX, RX, CX, fX) => Array.from({
        length: RX
      }, ((aX, nX) => `(${((XX,RX,CX)=>0===RX?`${XX} < 1`:RX===CX-1?`${XX} >= ${RX}`:`${XX} == ${RX}`)(XX,nX,RX)} ? ${CX(nX)} : ${fX})`)).join("\n\t\t+ "),
      jX = (XX, RX, CX) => `vec4 ${XX}(int i) {\n\treturn ${uX("i",CX,(XX=>`gpuParticleSystem[${RX+XX}]`),"vec4(0.0)")};\n}\n`,
      SX = `\n${jX("colorPositionsAt",TX(QX.colorPositions),NX.c/4)}\n${jX("color1At",TX(QX.color1),NX.c)}\n${jX("color2At",TX(QX.color2),NX.c)}\n${jX("velocityAt",TX(QX.Ue),NX.c)}\n${jX("remapStopAt",TX(QX.remap),NX.c)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${uX("j",4,(XX=>`v[${XX}]`),"0.0")};\n}\n`,
      zX = (XX, RX, CX, fX) => XX ? `${CX}(${fX})` : `gpuParticleSystem[${RX} + ${fX}]`,
      WX = XX => `gpuParticleSystem[${XX>>2}].${"xyzw"[3&XX]}`,
      ZX = XX => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${NX.c}\n#define COLOR_POSITIONS ${TX(QX.colorPositions)}\n#define COLOR1 ${TX(QX.color1)}\n#define COLOR2 ${TX(QX.color2)}\n#define VELOCITY ${TX(QX.Ue)}\n#define REMAP ${TX(QX.remap)}\n#define RECORDS_PER_ROW ${NX.i}\n\nuniform mat4 gpuParticleView;\nuniform mat4 gpuParticleProjection;\nuniform vec4 gpuParticleSystem[${NX.m/4}];\n// The records' frame offset and the system's clock; the slot drawn first (the oldest) and the slots in use.\nuniform vec4 gpuParticleFrame;\nuniform vec2 gpuParticleRange;\nuniform usampler2D gpuParticleRecords;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvec3 gravity() { return vec3(${WX(QX.gravity)}, ${WX(QX.gravity+1)}, ${WX(QX.gravity+2)}); }\nint colorCount() { return int(${WX(QX.colorCount)}); }\nvec4 colorDead() { return gpuParticleSystem[${TX(QX.colorDead)}]; }\nint velocityCount() { return int(${WX(QX.velocityCount)}); }\nint remapCount() { return int(${WX(QX.remapCount)}); }\n${XX?SX:""}\nuint hash(uint v) {\n\tuint state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tuint top = state >> 28u;\n\tuint bits0 = state >> 4u;\n\tuint bits1 = (top & 1u) != 0u ? bits0 >> 1u : bits0;\n\tuint bits2 = (top & 2u) != 0u ? bits1 >> 2u : bits1;\n\tuint bits3 = (top & 4u) != 0u ? bits2 >> 4u : bits2;\n\tuint word = (((top & 8u) != 0u ? bits3 >> 8u : bits3) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfloat random(uint seed, int stop) {\n\treturn float(hash(seed ^ (uint(stop) * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfloat colourPosition(int i) {\n\treturn ${XX?"componentAt(colorPositionsAt(i / 4), i % 4)":"gpuParticleSystem[COLOR_POSITIONS + i / 4][i % 4]"};\n}\n\nvec4 stopColour(int i, uint seed) {\n\treturn mix(${zX(XX,"COLOR1","color1At","i")}, ${zX(XX,"COLOR2","color2At","i")}, random(seed, i));\n}\n\nfloat velocityFactor(int i, uint seed) {\n\tvec4 stop = ${zX(XX,"VELOCITY","velocityAt","i")};\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\nvec4 colourAt(vec4 colour0, float age, float ratio, uint seed) {\n\tint n = colorCount();\n\tvec4 colour;\n\tif (n == 0) {\n\t\tcolour = mix(colour0, colorDead(), ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0, seed);\n\t} else if (ratio < colourPosition(0)) {\n\t\tcolour = stopColour(min(1, n - 1), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1, seed);\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tfloat a = colourPosition(i);\n\t\t\tfloat b = colourPosition(i + 1);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tfloat scale = b > a ? (ratio - a) / (b - a) : 0.0;\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\nvec3 travel(float alpha, float beta, vec3 d, vec3 g, float s0, float s1) {\n\tfloat ds = s1 - s0;\n\tfloat ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tfloat ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\nvec3 displacement(vec3 d, float age, float life, uint seed) {\n\tvec3 g = gravity();\n\tint n = velocityCount();\n\tif (n == 0) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvec3 total = vec3(0.0);\n\tfloat beforeFirst = min(age, gpuParticleSystem[VELOCITY].x * life);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1, n - 1), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (int i = 0; i + 1 < n; i++) {\n\t\tfloat a = ${zX(XX,"VELOCITY","velocityAt","i")}.x * life;\n\t\tfloat b = ${zX(XX,"VELOCITY","velocityAt","i + 1")}.x * life;\n\t\tfloat lo = max(a, 0.0);\n\t\tfloat hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tfloat fa = velocityFactor(i, seed);\n\t\t\tfloat beta = (velocityFactor(i + 1, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tfloat afterLast = max(${zX(XX,"VELOCITY","velocityAt","n - 1")}.x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\nvec4 remapAt(float age, float ratio) {\n\tint n = remapCount();\n\tif (n == 0 || age == 0.0) {\n\t\treturn vec4(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvec2 stop = ${zX(XX,"REMAP","remapStopAt","n - 1")}.yz;\n\tif (ratio < gpuParticleSystem[REMAP].x) {\n\t\tstop = gpuParticleSystem[REMAP].yz;\n\t} else {\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tvec4 a = ${zX(XX,"REMAP","remapStopAt","i")};\n\t\t\tvec4 b = ${zX(XX,"REMAP","remapStopAt","i + 1")};\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, b.x > a.x ? (ratio - a.x) / (b.x - a.x) : 0.0);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\nvoid main(void) {\n\t// No division by a variable: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 is suspected of dividing by a uniform wrongly\n\tint count = int(gpuParticleRange.y);\n\tint unwrapped = int(gpuParticleRange.x) + gl_InstanceID;\n\t// One wrap, as start < count and the draw's instances are count (gpuParticleRing.ts)\n\tint slot = unwrapped >= count ? unwrapped - count : unwrapped;\n\tivec2 at = ivec2((slot % RECORDS_PER_ROW) * 4, slot / RECORDS_PER_ROW);\n\tvec4 spawn = uintBitsToFloat(texelFetch(gpuParticleRecords, at, 0));\n\tvec4 velocity = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(1, 0), 0));\n\tuvec4 sizeSeed = texelFetch(gpuParticleRecords, at + ivec2(2, 0), 0);\n\tvec4 colour0 = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(3, 0), 0));\n\tfloat age = gpuParticleFrame.w - spawn.w;\n\tfloat life = velocity.w;\n\t// The strip's corners: (0, 0), (1, 0), (0, 1), (1, 1).\n\tvec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));\n\tvUV = corner;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tgl_Position = vec4(0.0, 0.0, 2.0, 1.0);\n\t\tvColor = vec4(0.0);\n\t\tvRemap = vec4(0.0, 1.0, 0.0, 1.0);\n\t\treturn;\n\t}\n\tfloat ratio = age / life;\n\tuint seed = sizeSeed.y;\n\tvec3 centre = gpuParticleFrame.xyz + spawn.xyz + displacement(velocity.xyz, age, life, seed);\n\t// particles.vertex's billboard: the corner offset in view space.\n\tvec3 viewPos = (gpuParticleView * vec4(centre, 1.0)).xyz + vec3((corner - 0.5) * uintBitsToFloat(sizeSeed.x), 0.0);\n\tgl_Position = gpuParticleProjection * vec4(viewPos, 1.0);\n\tvColor = colourAt(colour0, age, ratio, seed);\n\tvRemap = remapAt(age, ratio);\n}\n`,
      JX = "\nprecision highp float;\n\nuniform sampler2D gpuParticleTexture;\nuniform sampler2D gpuParticleRampTexture;\nuniform float gpuParticleRamp;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvoid main(void) {\n\tvec4 textureColour = texture2D(gpuParticleTexture, vUV);\n\tvec4 colour = textureColour * vColor;\n\tif (gpuParticleRamp != 0.0) {\n\t\tfloat alpha = colour.a;\n\t\tfloat index = clamp((alpha - vRemap.x) / vRemap.y, 0.0, 1.0);\n\t\tvec4 rampColour = texture2D(gpuParticleRampTexture, vec2(1.0 - index, 0.0));\n\t\tcolour = vec4(colour.rgb * rampColour.rgb, clamp((alpha * rampColour.a - vRemap.z) / vRemap.w, 0.0, 1.0));\n\t}\n#ifdef MULTIPLY_PASS\n\t// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\n\tfloat sourceAlpha = vColor.a * textureColour.a;\n\tcolour.rgb = colour.rgb * sourceAlpha + vec3(1.0 - sourceAlpha);\n#endif\n\tgl_FragColor = colour;\n}\n";
    GX.d.ShadersStore[`${eX}VertexShader`] = ZX(!1), GX.d.ShadersStore[`${eX}PixelShader`] = JX, GX.d.ShadersStore[`${bX}VertexShader`] = ZX(!0), GX.d.ShadersStore[`${bX}PixelShader`] = JX;
    const pX = ["gpuParticleView", "gpuParticleProjection", "gpuParticleSystem", "gpuParticleFrame", "gpuParticleRange", "gpuParticleRamp"],
      BX = ["gpuParticleTexture", "gpuParticleRampTexture", "gpuParticleRecords"];
    var VX = CX(40303),
      MX = CX(53987);
    class UX extends VX.e {
      constructor(XX, RX, CX, fX) {
        super(XX, RX, CX), this.renderer = CX, this.fe = fX, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(NX.m), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.rampTexels = (0, MX.g)(), this.engine = void 0, this.animatedFrame = -1, this.uploadSlots = (XX, RX) => {
          const {
            engine: CX
          } = this, fX = CX._gl;
          CX._bindTextureDirectly(fX.TEXTURE_2D, this.records, !0), CX._unpackFlipY(!1);
          const aX = this.ring.recordBits;
          for (let nX = XX; nX < RX;) {
            const XX = Math.floor(nX / NX.i),
              CX = Math.min(RX, (XX + 1) * NX.i);
            fX.texSubImage2D(fX.TEXTURE_2D, 0, nX % NX.i * 4, XX, 4 * (CX - nX), 1, fX.RGBA_INTEGER, fX.UNSIGNED_INT, aX, nX * NX.d), nX = CX
          }
          CX._bindTextureDirectly(fX.TEXTURE_2D, null)
        }, this.id = XX;
        const aX = fX.gG();
        this.engine = aX;
        const nX = Math.max(1, RX),
          AX = Math.min(nX, NX.i);
        this.records = aX.createRawTexture(null, 4 * AX, Math.ceil(nX / AX), cX.d.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, cX.d.TEXTURE_NEAREST_SAMPLINGMODE, null, cX.d.TEXTURETYPE_UNSIGNED_INTEGER)
      }
      animate() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.fe.getAnimationRatio() || 1;
        const RX = this.fe.getFrameId();
        if (RX === this.animatedFrame) return !1;
        const CX = super.animate(XX);
        return CX && (this.animatedFrame = RX, this.ring.takeUploads(this.uploadSlots)), CX
      }
      render() {
        return this.renderer.render(this)
      }
      rebuild() {}
      clone() {
        return null
      }
      prepareDraw(XX) {
        (0, MX.i)(this, this.uniforms, this.uniformBits, XX);
        for (const CX of NX.p) this.uniforms[CX] = this.uniformBits[CX];
        var RX;
        (0, MX.k)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (RX = this.ramp) || void 0 === RX || RX.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = dX.e.CreateRGBATexture(this.rampTexels.texels, NX.h, 1, this.fe, !1, !1, cX.d.TEXTURE_NEAREST_SAMPLINGMODE))
      }
      releaseGl() {
        var XX;
        this.records.dispose(), null === (XX = this.ramp) || void 0 === XX || XX.dispose(), this.ramp = null
      }
    }
    const FX = "the context was lost before the programs linked";
    class xX {
      constructor(XX, RX) {
        this.fe = XX, this.reportFailure = RX, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = eX, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32Array(4), this.warnOnce = (0, PX.b)(), this.engine = XX.gG(), this.whiteRamp = dX.e.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, XX, !1, !1, cX.d.TEXTURE_NEAREST_SAMPLINGMODE);
        const CX = this.linkPair(eX),
          fX = null !== CX && CX !== FX ? this.linkPair(bX) : CX;
        null === fX && null !== CX ? (console.warn(`GPU particles link their fallback here: ${CX}`), this.reportFailure(CX, !0)) : null !== fX && this.fail(fX === FX ? FX : null !== CX && void 0 !== CX ? CX : fX)
      }
      Rk(XX, RX) {
        const CX = NX.i * this.engine.getCaps().maxTextureSize;
        RX > CX && this.warnOnce(`capacity:${XX}`, `particle system ${XX} holds ${CX} particles, not ${RX}: its records texture's limit`);
        const fX = new UX(XX, Math.min(RX, CX), this, this.fe);
        return this.fe.addParticleSystem(fX), fX
      }
      canDraw(XX) {
        var RX, CX;
        if (this.failed || null === (RX = XX.texture) || void 0 === RX || null === (CX = RX.mirror) || void 0 === CX || !CX.isReady()) return !1;
        for (const fX of (0, hX.l)(XX.blendMode))
          if (!this.effectFor(fX).isReady()) return !1;
        return !0
      }
      disposeStopped(XX) {
        this.fe._toBeDisposed.push(XX)
      }
      remove(XX) {
        this.fe.removeParticleSystem(XX), XX.releaseGl()
      }
      render(XX) {
        var RX;
        if (!XX.isReady() || !XX.hasLiveParticles()) return 0;
        const {
          engine: CX,
          fe: fX,
          frame: aX
        } = this;
        XX.prepareDraw(this.warnOnce), XX.drawOffset(aX, 0), aX[3] = XX.drawTime();
        const nX = XX.ring.drawStart(),
          AX = XX.ring.drawCount(),
          oX = null !== (RX = XX.ramp) && void 0 !== RX ? RX : this.whiteRamp;
        CX.setState(!1);
        for (const iX of (0, hX.l)(XX.blendMode)) {
          const RX = this.effectFor(iX);
          CX.enableEffect(RX), RX.setTexture("gpuParticleTexture", XX.texture.mirror), RX.setTexture("gpuParticleRampTexture", oX), RX._bindTexture("gpuParticleRecords", XX.records), RX.setMatrix("gpuParticleView", fX.getViewMatrix()), RX.setMatrix("gpuParticleProjection", fX.getProjectionMatrix()), RX.setFloatArray4("gpuParticleSystem", XX.uniforms), RX.setFloat4("gpuParticleFrame", aX[0], aX[1], aX[2], aX[3]), RX.setFloat2("gpuParticleRange", nX, AX), RX.setFloat("gpuParticleRamp", XX.uniforms[NX.r.ramp]), CX.bindBuffers(this.vertexBuffers, null, RX), CX.setAlphaMode((0, hX.h)(iX)), CX.drawArraysType(cX.d.MATERIAL_TriangleStripDrawMode, 0, 4, AX), RX._bindTexture("gpuParticleRecords", null)
        }
        return CX.setAlphaMode(cX.d.ALPHA_DISABLE), AX
      }
      linkPair(XX) {
        this.shader = XX, this.pairFailure = null, this.linkingPair = !0;
        try {
          return this.effect = this.createEffect(XX, ""), this.multiplyEffect = this.createEffect(XX, "#define MULTIPLY_PASS"), this.awaitLink(this.effect), this.awaitLink(this.multiplyEffect), this.pairFailure
        } finally {
          this.linkingPair = !1
        }
      }
      awaitLink(XX) {
        const RX = XX.getPipelineContext(),
          CX = this.gl();
        CX && null === this.pairFailure && (!RX || RX.isParallelCompiled && !RX.program ? this.warnOnce("asyncProgram", "GPU particles: Babylon made a particle program asynchronously, so a failed link shows only after the first systems are made") : RX.isParallelCompiled && RX.program && (CX.getProgramParameter(RX.program, CX.LINK_STATUS) || this.programFailed(function(XX, RX, CX) {
          if (XX.isContextLost()) return FX;
          for (const [fX, aX] of [
              ["VERTEX SHADER", RX.vertexShader],
              ["FRAGMENT SHADER", RX.fragmentShader]
            ]) {
            const RX = aX && !XX.getShaderParameter(aX, XX.COMPILE_STATUS) ? XX.getShaderInfoLog(aX) : null;
            if (RX) return `${fX} ${RX}`
          }
          return XX.getProgramInfoLog(CX) || "a program did not link"
        }(CX, RX, RX.program))))
      }
      gl() {
        return this.engine._gl
      }
      effectFor(XX) {
        return XX === hX.e ? this.multiplyEffect : this.effect
      }
      createEffect(XX, RX) {
        return this.engine.createEffect(XX, [], pX, BX, RX, void 0, void 0, ((RX, CX) => {
          var fX;
          XX === this.shader && this.programFailed(null !== (fX = this.gl()) && void 0 !== fX && fX.isContextLost() ? FX : function(XX) {
            const RX = XX.split("\n    at ")[0];
            return /^\S*@\S*:\d+:\d+/.test(RX) ? "a program failed, its log not in this browser's stack" : RX.replace(/^Error: /, "")
          }(CX))
        }))
      }
      programFailed(XX) {
        this.linkingPair ? this.pairFailure ??= XX : this.fail(XX)
      }
      fail(XX) {
        if (!this.failed) {
          this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${XX}`), this.reportFailure(XX, !1);
          for (const XX of this.fe.mJ.slice()) XX instanceof UX && XX.disposeOnStop && XX.dispose()
        }
      }
    }
    var yX = CX(41789);
    class kX extends yX.c {
      createEffect() {
        const XX = super.createEffect(...arguments);
        return vX(XX), mX.has(XX) || (mX.add(XX), XX.onCompileObservable.add((() => {
          vX(XX)
        }))), XX
      }
    }
    const mX = new WeakSet;

    function vX(XX) {
      XX._vertexSourceCodeBeforeMigration = "", XX._fragmentSourceCodeBeforeMigration = ""
    }
    var KX = CX(42170),
      qX = CX(43121),
      lX = CX(41929),
      YX = CX(42140),
      DX = CX(42131),
      IX = CX(42057),
      wX = CX(43188),
      HX = CX(39011),
      sX = CX(53989),
      OX = CX(53998),
      gX = CX(54004),
      EX = CX(42074),
      tX = CX(3996),
      rX = CX(38880),
      XR = CX(42282),
      RR = CX(38953),
      CR = CX(38903);

    function fR(XX) {
      if (XX.visibility < 1 || !XX.isVisible || !XX.isEnabled() || XX.metadata[CR.h] || !XX.isReady()) return !0;
      const RX = XX.yJ;
      if (!RX || 0 === RX.length) return !0;
      for (let CX = 0; CX < RX.length; CX++) {
        const fX = RX[CX],
          aX = fX.RN();
        if (!aX || !aX.isReadyForSubMesh(XX, fX, !1)) return !0
      }
      return !1
    }
    class aR {
      constructor(XX, RX) {
        this.Hh = XX, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, RX.onBeforeActiveMeshesEvaluationObservable.add((() => {
          this.armed = !0
        }))
      }
      xd(XX) {
        var RX;
        const CX = this.armed;
        if (this.armed = !1, this.vis = null, !CX) return !1;
        this.culled = 0;
        const {
          Hh: fX
        } = this, aX = null === (RX = fX.QJ) || void 0 === RX ? void 0 : RX.visibility;
        if (!aX || !XX || fX.Yd.eN) return !1;
        if (!(fX.Od.oaX[0] >= RR.f)) return !1;
        const nX = XX.getProjectionMatrix().m;
        if (0 !== nX[15]) return !1;
        const AX = fX.cP,
          oX = XX.globalPosition,
          iX = this.eye;
        return iX[0] = oX.x + AX[0], iX[1] = oX.y + AX[1], iX[2] = oX.z + AX[2], !!aX.eyeClear(iX[0], iX[1], iX[2], XX.minZ, nX, fX.Od) && (this.vis = aX, this.passable.clear(), this.count = 0, !0)
      }
      see(XX, RX) {
        const CX = this.count++;
        if (CX === this.cellSlots.length) {
          const XX = new Int32Array(2 * CX);
          XX.set(this.cellSlots), this.cellSlots = XX
        }
        this.cellSlots[CX] = RX, this.meshes[CX] = XX
      }
      seeThrough(XX) {
        this.passable.add(XX)
      }
      finish(XX, RX) {
        const {
          vis: CX,
          eye: fX,
          meshes: aX,
          count: nX,
          cellSlots: AX
        } = this, {
          Od: oX
        } = this.Hh, [iX, LX] = oX.oaX, cX = null !== CX && CX.update(fX[0], fX[1], fX[2], oX.Fd, iX, LX, this.passable);
        let dX = 0;
        for (let hX = 0; hX < nX; hX++) {
          const fX = aX[hX];
          if (cX) {
            const XX = 3 * AX[hX];
            if (XX >= 0 && !CX.isDrawn(RX[XX], RX[XX + 1], RX[XX + 2])) {
              dX++;
              continue
            }
          }
          EX.h.prototype.push.call(XX, fX)
        }
        aX.fill(null, 0, nX), this.count = 0, this.vis = null, this.culled = dX
      }
    }
    var nR = CX(38937),
      AR = CX(38891),
      oR = CX(42258),
      iR = CX(54006),
      LR = CX(42265),
      cR = CX(42184);
    let dR = 1;
    const hR = new WeakSet;

    function PR() {
      return dR
    }

    function GR() {
      dR = dR >= 1073741823 ? 1 : dR + 1
    }

    function NR(XX) {
      const RX = XX.metadata;
      if (!RX || !0 !== RX[rX.q]) return;
      const CX = RX[rX.u],
        fX = null === CX || void 0 === CX ? void 0 : CX._noaStamps;
      if (!CX || !fX) return;
      const aX = CX.entries.indexOf(XX);
      aX >= 0 && (fX[aX] = 0)
    }

    function eR(XX) {
      const RX = XX.yJ;
      for (let CX = 0; CX < RX.length; CX++) {
        const XX = RX[CX].RN();
        if (XX && !XX.isFrozen) return !1
      }
      for (let CX = 0; CX < RX.length; CX++) {
        const XX = RX[CX].RN();
        XX && hR.add(XX)
      }
      return !0
    }
    let bR = !1;
    const QR = new WeakSet;

    function TR(XX, RX) {
      const CX = XX[RX];
      if ("function" !== typeof CX) throw new Error(`terrainDrawState: Babylon has no ${RX} to hook`);
      return CX
    }

    function uR(XX, RX, CX, fX, aX) {
      const nX = CX.Od.Fd,
        AX = new Map;
      let oX = 0;
      const iX = new aR(CX, XX),
        LX = new nR.b(nX, XX.gG());
      ! function(XX) {
        if (QR.has(XX) || (QR.add(XX), XX.onContextLostObservable.add(GR), XX.OG.add(GR)), bR) return;
        bR = !0;
        const RX = iR.b.prototype,
          CX = TR(RX, "_markSubMeshesAsDirty");
        Object.assign(RX, {
          _markSubMeshesAsDirty(XX) {
            CX.call(this, XX), NR(this)
          }
        });
        const fX = TR(cR.e.prototype, "_syncParentEnabledState");
        Object.assign(cR.e.prototype, {
          _syncParentEnabledState() {
            fX.call(this), NR(this)
          }
        });
        const aX = TR(LR.b.prototype, "resetDrawCache");
        LR.b.prototype.resetDrawCache = function(XX, RX) {
          aX.call(this, XX, RX), NR(this.getMesh())
        };
        const nX = oR.e.prototype,
          AX = TR(nX, "markDirty");
        nX.markDirty = function(XX) {
          AX.call(this, XX), hR.has(this) && GR()
        };
        const oX = TR(nX, "_markAllSubMeshesAsDirty");
        Object.assign(nX, {
          _markAllSubMeshesAsDirty(XX) {
            oX.call(this, XX), hR.has(this) && GR()
          }
        })
      }(XX.gG());
      let cX = new Float64Array(384),
        dX = new Int32Array(64),
        hX = new Uint8Array(64),
        PX = new Float64Array(64),
        GX = new Int32Array(192),
        NX = 0;
      const eX = [],
        bX = new Float64Array(24),
        QX = () => {
          const XX = eX.pop();
          return void 0 !== XX ? (dX[XX] = 0, XX) : (NX === dX.length && (cX = jR(cX, new Float64Array(2 * cX.length)), dX = jR(dX, new Int32Array(2 * dX.length)), hX = jR(hX, new Uint8Array(2 * hX.length)), PX = jR(PX, new Float64Array(2 * PX.length)), GX = jR(GX, new Int32Array(2 * GX.length))), NX++)
        },
        TX = XX => {
          const RX = 6 * XX._noaSlot,
            CX = XX.GaX[0],
            fX = XX.GaX[1];
          cX[RX] = CX.x, cX[RX + 1] = CX.y, cX[RX + 2] = CX.z, cX[RX + 3] = fX.x, cX[RX + 4] = fX.y, cX[RX + 5] = fX.z
        },
        uX = (XX, RX, CX) => {
          if (!CX) return iX.see(XX, -1), !1;
          const fX = fR(XX);
          return fX && iX.seeThrough(PX[RX]), iX.see(XX, RX), !fX
        };
      let jX = -1;
      return XX.getActiveMeshCandidates = () => {
        const CX = XX.frustumPlanes,
          fX = RX._selectionContent;
        fX.reset(), (CX => {
          const fX = XX.frustumPlanes;
          oX = oX + 1 | 0 || 1;
          const aX = RX.blocks,
            nX = iX.xd(XX.activeCamera),
            AX = nX && !0;
          if (AX) {
            const RX = XX.gG().currentRenderPassId;
            RX !== jX && (jX = RX, GR())
          }
          const LX = PR(),
            PX = AX && !1;
          aX.length > 0 && function(XX, RX) {
            for (let CX = 0; CX < 6; CX++) {
              const fX = XX[CX],
                aX = fX.normal;
              RX[4 * CX] = aX.x, RX[4 * CX + 1] = aX.y, RX[4 * CX + 2] = aX.z, RX[4 * CX + 3] = fX.d
            }
          }(fX, bX);
          const NX = cX,
            eX = dX,
            QX = hX;
          for (let XX = 0; XX < aX.length; XX++) {
            const RX = aX[XX];
            if (!XR.e.IsInFrustum(RX.GaX, fX)) continue;
            const cX = RX.entries;
            {
              const XX = RX._noaSlots,
                fX = RX._noaStamps,
                aX = RX._noaTerrain;
              for (let RX = 0; RX < cX.length; RX++) {
                const dX = XX[RX];
                if (eX[dX] !== oX && (eX[dX] = oX, QX[dX] = SR(NX, 6 * dX, bX) ? 1 : 0), 0 === QX[dX]) continue;
                const hX = cX[RX];
                if (AX && fX[RX] === LX) PX && 1 === aX[RX] && fR(hX) && 0, iX.see(hX, 1 === aX[RX] ? dX : -1);
                else if (AX) {
                  fX[RX] = LX;
                  const XX = !0 === hX.metadata[AR.i];
                  aX[RX] = XX ? 1 : 0;
                  const CX = uX(hX, dX, XX);
                  !XX || CX && eR(hX) || (fX[RX] = 0)
                } else nX ? uX(hX, dX, !0 === hX.metadata[AR.i]) : EX.h.prototype.push.call(CX, hX)
              }
              continue
            }
          }
          nX && iX.finish(CX, GX)
        })(fX), LX.apply(fX, XX.activeCamera);
        const nX = RX.PaX;
        for (let XX = 0; XX < nX.length; XX++) {
          const RX = nX[XX];
          RX.isEnabled() && EX.h.prototype.push.call(fX, RX)
        }
        return aX(fX, CX), fX
      }, {
        NaX: () => iX.culled,
        AaX: (XX, RX) => {
          const aX = Math.floor(RX[0] / nX),
            oX = Math.floor(RX[1] / nX),
            iX = Math.floor(RX[2] / nX),
            LX = `${aX}|${oX}|${iX}`;
          let cX = AX.get(LX);
          if (!cX) {
            const XX = [0, 0, 0];
            CX.BRX([aX * nX - 1, oX * nX - 1, iX * nX - 1], null, XX), cX = Object.assign(fX(XX, nX + 2), {
              eaX: LX,
              baX: 0,
              _selectionId: 0,
              _inFrustum: !1,
              _noaSlot: QX()
            }), TX(cX), PX[cX._noaSlot] = (0, tX.l)(aX, oX, iX), GX[3 * cX._noaSlot] = aX, GX[3 * cX._noaSlot + 1] = oX, GX[3 * cX._noaSlot + 2] = iX, AX.set(LX, cX)
          }
          cX.baX++, XX.metadata[rX.w] = cX
        },
        Qy: XX => {
          const RX = XX.metadata[rX.w];
          RX && (RX.baX--, RX.baX <= 0 && (AX.delete(RX.eaX), eX.push(RX._noaSlot)), XX.metadata[rX.w] = null)
        },
        haX: (XX, RX) => {
          const CX = XX,
            fX = RX.metadata[rX.w];
          (CX._noaSlots ??= []).push(fX._noaSlot), (CX._noaStamps ??= []).push(0), (CX._noaTerrain ??= []).push(0), CX.entries.push(RX)
        },
        removeEntry: (XX, RX) => {
          const CX = XX,
            fX = CX.entries,
            aX = fX.indexOf(RX);
          if (aX < 0) return;
          const nX = CX._noaSlots,
            AX = CX._noaStamps,
            oX = CX._noaTerrain,
            iX = fX.length - 1;
          fX[aX] = fX[iX], nX[aX] = nX[iX], AX[aX] = AX[iX], oX[aX] = oX[iX], fX.pop(), nX.pop(), AX.pop(), oX.pop()
        },
        iXX: XX => {
          for (const RX of AX.values()) {
            RX.naX.QaX(XX), RX.aaX.QaX(XX);
            for (const CX of RX.GaX) CX.QaX(XX);
            TX(RX)
          }
        }
      }
    }

    function jR(XX, RX) {
      return RX.set(XX), RX
    }

    function SR(XX, RX, CX) {
      const fX = XX[RX],
        aX = XX[RX + 1],
        nX = XX[RX + 2],
        AX = XX[RX + 3],
        oX = XX[RX + 4],
        iX = XX[RX + 5];
      for (let LX = 0; LX < 24; LX += 4) {
        const XX = CX[LX],
          RX = CX[LX + 1],
          cX = CX[LX + 2];
        if (!(XX * (XX >= 0 ? AX : fX) + RX * (RX >= 0 ? oX : aX) + cX * (cX >= 0 ? iX : nX) + CX[LX + 3] >= 0)) return !1
      }
      return !0
    }
    var zR = CX(39270);
    class WR {
      constructor(XX, RX) {
        var CX = XX.fe;
        CX.ifX(new gX.e(CX));
        var fX = new sX.d(iX);
        CX.uaX = fX, fX.blocks = [];
        var aX, nX = {},
          oX = [];
        this.textPlanes = oX, this.NaX = () => aX.NaX(), this.iXX = XX => {
          cX(fX, XX), aX.iXX(XX)
        }, this.AaX = (RX, CX, AX) => {
          if (!RX.metadata) throw new Error("Mesh should have mesh.metadata property");
          if (!RX.metadata[rX.u] && !RX.metadata[rX.o]) {
            if (!CX) {
              var iX = fX.PaX;
              if (RX.metadata[rX.C] && !RX.parent) {
                iX = oX;
                var cX = RX.Zk().SaX;
                RX.metadata[rX.G] = cX.center.length() + cX.radius, RX.EG = !0
              }
              return iX.push(RX), RX.metadata[rX.h] = iX, void(RX.metadata[rX.o] = !0)
            }
            var hX = Math.floor(AX[0] / LX),
              PX = Math.floor(AX[1] / LX),
              GX = Math.floor(AX[2] / LX),
              NX = hX + "|" + PX + "|" + GX,
              eX = nX[NX];
            if (!eX) {
              var bX = [hX * LX, PX * LX, GX * LX],
                QX = [0, 0, 0];
              XX.Hh.BRX(bX, null, QX), eX = dX(QX, LX), fX.blocks.push(eX), nX[NX] = eX, eX.eaX = NX
            }
            aX.AaX(RX, AX), aX.haX(eX, RX), eX.baX = (eX.baX || 0) + 1, RX.metadata[rX.u] = eX, RX.metadata[rX.q] = !0, RX.EG = !0
          }
        }, this.Qy = XX => {
          if (XX.metadata) {
            XX.metadata[rX.o] && ((0, tX.p)(XX.metadata[rX.h], XX), XX.metadata[rX.o] = !1), XX.metadata[rX.h] === oX && (XX.EG = !1), XX.metadata[rX.h] = void 0, XX.metadata[rX.G] = void 0;
            var RX = XX.metadata[rX.u];
            RX && RX.entries && (XX.metadata[rX.q] && aX.removeEntry(RX, XX), RX.baX--, RX.baX <= 0 && (delete nX[RX.eaX], (0, tX.p)(fX.blocks, RX))), aX.Qy(XX), XX.metadata[rX.u] = null, XX.metadata[rX.q] = !1
          }
        }, this.o9 = function(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (XX.metadata[rX.u]) {
            if (XX.metadata[rX.q] === RX) return;
            var CX = XX.metadata[rX.u];
            CX && CX.entries && (RX ? aX.haX(CX, XX) : aX.removeEntry(CX, XX)), XX.metadata[rX.q] = RX
          } else {
            if (XX.metadata[rX.o] === RX) return;
            var nX = XX.metadata[rX.h] || fX.PaX;
            RX ? nX.push(XX) : (0, tX.p)(nX, XX), XX.metadata[rX.o] = RX
          }
        };
        var iX = () => {},
          LX = RX * XX.Hh.Od.Fd,
          cX = (XX, RX) => {
            XX.blocks.forEach((XX => {
              XX.naX.QaX(RX), XX.aaX.QaX(RX), XX.GaX.forEach((XX => XX.QaX(RX))), XX.blocks && cX(XX, RX)
            }))
          },
          dX = (XX, RX) => {
            var CX = new AX.tG(XX[0], XX[1], XX[2]),
              fX = new AX.tG(XX[0] + RX, XX[1] + RX, XX[2] + RX);
            return new OX.b(CX, fX, void 0, void 0, void 0, iX)
          };
        aX = uR(CX, fX, XX.Hh, dX, ((XX, RX) => {
          for (var CX = 0; CX < oX.length; CX++) {
            var fX = oX[CX];
            fX.isEnabled(!1) && ((0, zR.c)(fX, RX) && EX.h.prototype.push.call(XX, fX))
          }
        }))
      }
    }

    function ZR(XX) {
      const {
        holderPosition: RX,
        holderRotation: CX,
        pE: fX,
        fov: aX,
        near: nX,
        far: AX
      } = XX.model.ZE, oX = XX.VaX;
      oX.position.LXX(RX[0], RX[1], RX[2]), oX.rotation.LXX(CX[0], CX[1], CX[2]);
      const iX = XX.camera;
      iX.position.LXX(fX[0], fX[1], fX[2]), iX.fov = aX, iX.minZ = nX, iX.maxZ = AX
    }

    function JR(XX) {
      const RX = XX.gG(),
        CX = RX,
        fX = CX._gl;
      if (!fX || CX.zN < 2 || RX.bfX || fX.getParameter(fX.DEPTH_BITS) < 24) return !1;
      const aX = XX._renderingManager,
        nX = aX.getRenderingGroup(-1),
        AX = aX.getRenderingGroup(0),
        oX = YX.c.prototype.render;
      return nX.render = function(XX, RX, CX, fX, aX, nX, iX, LX, cX) {
        (XX || AX._empty) && oX.call(this, XX, RX, CX, fX, aX, nX, iX, LX, cX)
      }, AX.render = function(XX, CX, aX, AX) {
        let iX = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          LX = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          dX = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          hX = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          PX = arguments.length > 8 ? arguments[8] : void 0;
        XX ? oX.call(this, XX, CX, aX, AX, iX, LX, dX, hX, PX) : (RX.setAlphaMode(cX.d.ALPHA_DISABLE), oX.call(this, null, !1, !1, AX, iX, LX, dX, !1), nX._empty || (fX.depthRange(1, 1), oX.call(nX, null, CX, aX, AX, iX, LX, dX, hX, PX), fX.depthRange(0, 1)), oX.call(this, null, CX, aX, AX, !1, !1, !1, hX, PX))
      }, !0
    }

    function pR(XX, RX) {
      return [RX, HX.d].map(((RX, CX) => {
        const fX = new aX.c("light", AX.tG.FromArray(RX), XX);
        return fX.diffuse = nX.Color3.FromArray([1, 1, 1]), fX.specular = nX.Color3.FromArray([1, 1, 1]), fX.intensity = HX.b[CX], fX
      }))
    }
    class BR extends iX.e {
      constructor() {
        super(...arguments), this.heldTexture = null
      }
      get texture() {
        return this.heldTexture
      }
      set texture(XX) {
        var RX;
        this.heldTexture = XX, this.particleTexture = null !== (RX = null === XX || void 0 === XX ? void 0 : XX.mirror) && void 0 !== RX ? RX : null
      }
      isEmitting() {
        return this.isStarted() && !this._stopped
      }
      dispose() {
        let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        XX && (this.particleTexture = null, (0, LX.u)(this.heldTexture), this.heldTexture = null), super.dispose(XX, RX, CX)
      }
    }

    function VR(XX, RX, CX, fX) {
      return RX && !RX.failed ? RX.Rk(CX, fX) : new BR(CX, fX, XX)
    }
    const MR = new WeakMap;

    function UR(XX, RX, CX) {
      var fX;
      let aX = null !== (fX = MR.get(XX)) && void 0 !== fX ? fX : null;
      return !aX && XX.gG().zN >= 2 && (aX = new xX(XX, (RX => {
        console.error(`Particle programs failed in scene ${XX.uid}: ${RX}`)
      })), MR.set(XX, aX)), VR(XX, aX, RX, CX)
    }
    const FR = fX.c.Zero();
    const xR = {
      mCX: function(XX, RX) {
        return new kX(XX, RX.FCX, {
          preserveDrawingBuffer: RX.preserveDrawingBuffer,
          powerPreference: "high-performance",
          alpha: !1,
          stencil: !1
        })
      },
      FaX: function(XX, RX) {
        ! function(XX, RX, CX) {
          const fX = new IX.c(XX.engine);
          XX.fe = fX, fX.detachControl(), fX.autoClear = !1, DX.c.MIN_RENDERINGGROUPS = -1;
          for (let nX = DX.c.MIN_RENDERINGGROUPS; nX <= 1; nX++) fX.setRenderingOrder(nX, YX.c.PainterSortCompare, YX.c.PainterSortCompare, YX.c.PainterSortCompare);
          fX.setRenderingAutoClearDepthStencil(0, !1), lX.d.Enabled = !1, XX.JaX = new WR(XX, Math.round(RX.paX)), XX.VaX = new qX.b("camHolder", fX), XX.camera = new KX.d("camera", new AX.tG(0, 0, 0), fX), XX.camera.parent = XX.VaX, ZR(XX), (0, HX.h)(XX, ((XX, RX, CX) => (0, wX.h)(RX, CX, XX.fe))), fX.clearColor = nX.d.FromArray(RX.clearColor), fX.ambientColor = nX.Color3.FromArray(RX.ambientColor);
          const aX = CX(fX, RX.UaX);
          fX.onNewLightAddedObservable.add((XX => {
            aX.some((RX => RX === XX)) || console.error(`Light "${XX.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
          })), fX.skipPointerMovePicking = !0
        }(XX, RX, pR), JR(XX.fe)
      },
      BaX: ZR,
      setBabylonFog: function(XX, RX, CX, fX) {
        const aX = XX.fe;
        aX.fogMode = 3, aX.fogStart = RX, aX.fogEnd = CX, aX.fogColor.set(fX[0], fX[1], fX[2])
      },
      yaX: function(XX, RX, CX) {
        return XX.engine.zN >= 2 && !XX.kaX && (XX.kaX = new xX(XX.fe, XX.maX)), VR(XX.fe, XX.kaX, RX, CX)
      },
      KaX: function(XX, RX) {
        XX.fe.mJ.forEach((CX => {
          if (CX instanceof UX) return void CX.iXX(RX, XX.Hh.cP);
          const fX = CX;
          if (fX.emitter.getConnectedParticleSystems)
            for (const XX of fX._particles) XX.position.set(XX.position.x - RX[0], XX.position.y - RX[1], XX.position.z - RX[2]);
          else {
            if (!fX.worldOffset) throw new Error("Particle system has no world offset");
            fX.worldOffset.x = -XX.Hh.cP[0], fX.worldOffset.y = -XX.Hh.cP[1], fX.worldOffset.z = -XX.Hh.cP[2]
          }
        }))
      },
      linesFromArrays: function(XX, RX, CX) {
        const fX = new oX.d(RX, XX.fe, null, void 0, void 0, !1);
        return (0, wX.e)(RX, CX, XX.fe, fX), fX
      },
      ae: NR,
      vaX: function(XX, RX) {
        return FR.origin.YV(RX.origin), FR.direction.YV(RX.direction), FR.length = RX.length, FR.epsilon = RX.epsilon, FR.vaX(XX, !1, void 0, !1, void 0, !0).pickedPoint
      }
    }
  },
  43143: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => YX,
      e: () => TX,
      f: () => gX
    });
    var fX = CX(42231),
      aX = CX(43152),
      nX = CX(43194),
      AX = CX(43158),
      oX = CX(39325),
      iX = CX(39327),
      LX = CX(39335),
      cX = CX(39337),
      dX = CX(38752),
      hX = CX(38715),
      PX = CX(38717),
      GX = CX(43163),
      NX = CX(38684),
      eX = CX(38707),
      bX = CX(38676);

    function QX(XX, RX) {
      return Object.assign((function(XX, CX, fX, aX) {
        return RX(this.featureState, XX, CX, fX, aX)
      }), {
        zd: XX
      })
    }

    function TX(XX) {
      const RX = class extends GX.d {
          constructor(RX, CX) {
            const fX = (0, eX.cb)(RX),
              aX = fX && (0, eX.A)(fX, XX.name);
            for (var nX = arguments.length, AX = new Array(nX > 2 ? nX - 2 : 0), oX = 2; oX < nX; oX++) AX[oX - 2] = arguments[oX];
            super(RX, XX.name, XX.priority, aX ? aX.defines : XX.defines(...AX), !1), this.featureState = void 0, this.featureState = CX, this._pluginManager._addPlugin(this), this._enable(!0), (0, eX.C)(this._material, XX, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return XX.className
          }
          isCompatible(XX) {
            return XX === bX.b.GLSL || XX === bX.b.WGSL
          }
        },
        CX = (0, NX.h)(XX);
      for (const [fX, aX] of Object.entries(NX.b)) {
        const nX = XX[fX];
        if (nX) {
          const XX = CX[fX];
          Object.defineProperty(RX.prototype, aX, {
            value: QX(nX, XX),
            writable: !0,
            configurable: !0
          })
        }
      }
      return RX
    }
    class uX extends(TX(oX.d)) {}
    var jX = CX(41789),
      SX = CX(43169),
      zX = CX(43171);

    function WX(XX, RX, CX) {
      return (0, zX.g)(CX, RX.urls, (() => async function(XX, RX, CX) {
        const {
          width: fX
        } = XX[0].getSize(), aX = XX.map(((XX, CX) => {
          var aX;
          const nX = Math.round(XX.getSize().height / fX),
            AX = null === RX || void 0 === RX ? void 0 : RX[CX];
          return {
            pixels: AX && AX.byteLength === fX * fX * nX * 4 ? AX : null !== (aX = ZX.get(XX.getInternalTexture())) && void 0 !== aX ? aX : XX._readPixelsSync(),
            layers: nX
          }
        })), nX = Math.min(CX.gG().getCaps().texture2DArrayMaxLayerCount, 256), oX = (0, zX.e)(aX, fX, nX).map((XX => {
          let {
            pixels: RX,
            layers: aX
          } = XX;
          return {
            atlas: new SX.b(RX, fX, fX, aX, jX.c.TEXTUREFORMAT_RGBA, CX, !0, !1, AX.d.NEAREST_NEAREST_MIPLINEAR),
            layers: aX
          }
        }));
        return XX.forEach(((XX, RX) => {
          const fX = XX.getInternalTexture();
          ZX.has(fX) || (! function(XX, RX) {
            const CX = RX.createRawTexture(new Uint8Array(4), 1, 1, jX.c.TEXTUREFORMAT_RGBA, !1, !1, AX.d.NEAREST_SAMPLINGMODE);
            XX._hardwareTexture.release(), RX.unbindAllTextures(), CX._swapAndDie(XX, !1)
          }(fX, CX.gG()), ZX.set(fX, aX[RX].pixels))
        })), oX
      }(XX, RX.pixels, CX)))
    }
    const ZX = new WeakMap;
    var JX = CX(39343);
    class pX extends(TX(iX.k)) {
      constructor(XX, RX) {
        super(XX, RX), this.loaded = new Set, this.mirrors = void 0, this.mirrors = RX.textures.map((XX => XX.mirror)), RX.useWebGL2 && !RX.imagesPerAtlas.length && RX.textureAtlases.splice(0, RX.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((XX, RX) => {
          XX.onLoadObservable.add((XX => {
            this.setTextureArrayData(XX, RX).catch((XX => {
              console.error(`Failed to build the texture arrays, at atlas ${RX}`, XX)
            }))
          }))
        })), (0, JX.k)(RX, XX.shaderLanguage)
      }
      async setTextureArrayData(XX, RX) {
        const CX = this.featureState,
          {
            width: fX,
            height: aX
          } = XX.getSize(),
          nX = this._material.shaderLanguage;
        if (!CX.useWebGL2) return void(0, JX.g)(this._material, CX, RX, fX, Math.round(aX / fX), nX);
        if (this.loaded.add(RX), this.loaded.size < this.mirrors.length) return;
        const AX = await WX(this.mirrors, CX.sources, this._material.Bx());
        (0, JX.c)(this._material, CX, AX, fX, nX)
      }
    }
    var BX = CX(43178),
      VX = CX(42279),
      MX = CX(38542),
      UX = CX(43186),
      FX = CX(42393),
      xX = CX(42265),
      yX = CX(43121),
      kX = CX(38984),
      mX = CX(43188);
    class vX extends BX.c {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const KX = {
      Mesh: UX.d,
      TransformNode: yX.b,
      bd: BX.c,
      VertexBuffer: BX.d,
      BoundingInfo: VX.b,
      tG: MX.tG,
      ArenaBuffer: vX,
      SubMesh: xX.b,
      VertexData: FX.b,
      MirroredGeometry: mX.b,
      meshFromArrays: mX.e,
      plainMeshFromArrays: mX.h
    };
    (0, kX.g)(KX);
    var qX = CX(38801);
    class lX extends(TX(cX.g)) {
      constructor(XX, RX) {
        if (super(XX, RX), XX instanceof fX.StandardMaterial && RX.dirLightCount > 0) {
          const RX = XX,
            CX = RX._blockDirtyMechanism;
          RX._blockDirtyMechanism = !0, XX.disableLighting = !0, RX._blockDirtyMechanism = CX;
          const fX = (0, eX.cb)(XX);
          fX && (fX.disableLighting = !0, (0, eX.bb)(fX))
        }(0, qX.j)(XX)
      }
      dispose(XX) {
        (0, qX.k)(this._material), super.dispose(XX)
      }
    }

    function YX(XX, RX) {
      if (!(RX instanceof fX.StandardMaterial) || RX.specularTexture) return;
      const {
        r: CX,
        g: aX,
        b: nX
      } = RX.specularColor;
      0 === CX && 0 === aX && 0 === nX && (XX.SPECULARTERM = !1)
    }(0, cX.d)({
      disableUnusedSpecularTerm: YX
    });
    var DX = CX(38724),
      IX = CX(38996);
    const wX = new RegExp(`^#define ${LX.d}\\s*$`, "m");
    class HX extends(TX(LX.f)) {
      constructor(XX, RX) {
        super(XX, RX), this.vG = !1, RX.ditherOnlyWhileFading && (IX.f.add(XX), this.prewarmDitherTwins(XX))
      }
      prewarmDitherTwins(XX) {
        const RX = new WeakSet;
        XX.onEffectCreatedObservable.add((CX => {
          let {
            effect: fX,
            subMesh: aX
          } = CX;
          if (this.featureState.prewarmingDither || RX.has(fX)) return;
          RX.add(fX);
          const nX = null === aX || void 0 === aX ? void 0 : aX.getMesh();
          nX && !wX.test(fX.defines) && XX.Bx().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(nX) || RX.delete(fX)
          }))
        }))
      }
      prewarmDither(XX) {
        if (this.vG || XX.mp()) return !1;
        const RX = new xX.b(0, 0, 0, 0, 0, XX, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(XX, RX)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== RX.effect
      }
      dispose(XX) {
        this.vG = !0, super.dispose(XX)
      }
    }
    class sX extends(TX(dX.c)) {}
    const OX = new Map;

    function gX(XX, RX) {
      OX.set(XX, RX)
    }
    gX(oX.d, uX), gX(iX.k, pX), gX(LX.f, HX), gX(cX.g, lX), gX(dX.c, sX), (0, hX.c)({
      create: (XX, RX) => {
        const CX = new fX.StandardMaterial(XX.name, RX);
        return (0, DX.r)(XX, CX), CX.detailMap._pluginDefineNames
      },
      write: (XX, RX, CX) => {
        (0, DX.V)(XX.mirror, RX, CX)
      },
      addFeature: (XX, RX, CX) => {
        const fX = OX.get(RX.feature);
        if (!fX) throw new Error(`${RX.feature.name} has no plugin class (registerPluginClass)`);
        new fX(XX.mirror, RX.state, ...CX)
      },
      texture: (XX, RX, CX) => {
        let {
          url: fX,
          noMipmap: aX,
          invertY: nX,
          samplingMode: oX,
          data: iX,
          sets: LX
        } = CX;
        if (!iX) {
          const CX = new AX.d(fX, RX, aX, nX, oX);
          return Object.assign(CX, LX), void(0, PX.A)(XX, CX)
        }
        const cX = {},
          dX = new Promise(((XX, RX) => {
            cX.onLoad = XX, cX.onError = (XX, CX) => {
              RX(new Error(`${iX.context}: ${(null===CX||void 0===CX?void 0:CX.message)||XX||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: hX,
            bytes: GX,
            label: NX
          } = iX,
          eX = {
            noMipmap: aX,
            invertY: !1,
            samplingMode: oX,
            ...cX,
            mimeType: hX,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          bX = new AX.d(null, RX, eX);
        DX.v.set(bX, dX), Object.assign(bX, LX), bX.updateURL(fX, GX);
        const QX = bX.getInternalTexture();
        QX && (QX.label = NX), XX.uvSet = bX.coordinatesIndex, XX.matrix.set((0, DX.R)(bX)), (0, PX.A)(XX, bX)
      },
      cube: (XX, RX, CX) => {
        let {
          rootUrl: fX,
          files: nX,
          noMipmap: oX,
          luminance: iX
        } = CX;
        const {
          samplingMode: LX
        } = XX.sampler, cX = LX === (0, PX.t)(oX) ? null : () => {
          (0, DX.N)(dX, LX)
        }, dX = new aX.b(fX, RX, null, oX, nX, cX, null, (0, PX.s)(iX));
        dX.coordinatesMode = AX.d.SKYBOX_MODE, (0, PX.A)(XX, dX)
      },
      canvas: (XX, RX, CX) => {
        let {
          width: fX,
          height: aX,
          mipmaps: oX,
          samplingMode: iX,
          hasAlpha: LX = !1,
          wrap: cX = AX.d.CLAMP_ADDRESSMODE
        } = CX;
        const dX = new nX.d(RX, {
          width: fX,
          height: aX
        }, XX, oX, iX);
        dX.hasAlpha = LX, dX.wrapU = cX, dX.wrapV = cX;
        const hX = (0, DX.D)(dX);
        return (0, DX.E)(hX, dX), hX
      }
    })
  },
  43188: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => cX,
      e: () => dX,
      h: () => hX
    });
    var fX = CX(43178),
      aX = CX(42042),
      nX = CX(42279),
      AX = CX(42395),
      oX = CX(43186),
      iX = CX(42393),
      LX = CX(38864);
    class cX extends AX.d {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (XX, RX) => {
          this.releaseUnlessInstanced(RX)
        }, this.onLinked = null
      }
      link(XX) {
        var RX;
        (0, LX.l)(XX), this.model = XX, null === (RX = this.onLinked) || void 0 === RX || RX.call(this, XX)
      }
      relink() {
        this.release();
        const XX = [];
        for (const aX of Object.values(this._vertexBuffers))
          if (!aX.getIsInstanced()) {
            const {
              byteOffset: RX,
              byteStride: CX,
              type: fX,
              normalized: nX
            } = aX;
            XX.push({
              kind: aX.getKind(),
              data: aX.getData(),
              offset: RX,
              stride: CX,
              components: aX.getSize(),
              glType: fX,
              isNormalized: nX
            })
          } const RX = this._indices.length ? this._indices : null,
          {
            minimum: CX,
            maximum: fX
          } = this.extend;
        this.link(new LX.e(XX, RX, this.getTotalVertices(), new Float64Array(CX.CaX()), new Float64Array(fX.CaX())))
      }
      copy(XX) {
        if (!this.model) return super.copy(XX);
        const RX = new cX(XX, this.Bx()),
          CX = this.laX(void 0, !0);
        CX && RX.setIndices(CX);
        let AX = !1;
        for (const nX in this._vertexBuffers) {
          const XX = this._vertexBuffers[nX],
            CX = XX.getData();
          if (!CX) continue;
          const oX = XX.getSize(),
            {
              type: iX,
              byteOffset: LX,
              byteStride: cX,
              normalized: dX
            } = XX;
          AX ||= XX.isUpdatable();
          const hX = XX.getIsInstanced() ? (CX instanceof Array ? 4 * CX.length : CX.byteLength) / cX : this.getTotalVertices(),
            PX = (0, aX.s)(CX, oX, iX, LX, cX, hX, !0),
            GX = {
              updatable: XX.isUpdatable(),
              stride: oX,
              type: iX,
              normalized: dX,
              takeBufferOwnership: !0,
              instanced: XX.getIsInstanced()
            };
          RX.setVerticesBuffer(new fX.d(this.gG(), PX, nX, GX), hX)
        }
        return RX._updatable = AX, RX._boundingInfo = new nX.b(this.extend.minimum, this.extend.maximum), RX.relink(), RX
      }
      static mergeMeshes(XX, RX, CX, fX, aX, nX) {
        const iX = XX[0].Bx(),
          LX = new oX.d(XX[0].name + "_merged", iX),
          dX = new cX(AX.d.RandomId(), iX, void 0, !1, LX);
        try {
          if (!oX.d.MergeMeshes(XX, RX, CX, LX, aX, nX)) return LX.dispose(), null
        } catch (hX) {
          throw LX.dispose(), hX
        }
        return dX.relink(), LX
      }
      removeVerticesData(XX) {
        this.releaseUnlessInstanced(XX), super.removeVerticesData(XX)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(XX) {
        var RX;
        XX && null !== (RX = this.getVertexBuffer(XX)) && void 0 !== RX && RX.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, LX.u)(this.model), this.model = null)
      }
    }

    function dX(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new oX.d(XX, CX);
      const aX = (0, LX.h)(RX),
        {
          positions: nX,
          normals: dX,
          uvs: hX,
          indices: PX,
          named: GX = {}
        } = RX,
        NX = new iX.b;
      NX.positions = nX, NX.normals = null !== dX && void 0 !== dX ? dX : null, NX.uvs = null !== hX && void 0 !== hX ? hX : null, NX.indices = PX;
      const eX = new cX(AX.d.RandomId(), CX, NX, !1, fX);
      for (const {
          kind: AX,
          components: oX
        }
        of aX.vertexAttributes) AX in GX && fX.setVerticesData(AX, GX[AX], !1, oX);
      return eX.link(aX), fX
    }

    function hX(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const aX = new oX.d(XX, CX),
        {
          positions: nX,
          normals: AX,
          uvs: LX,
          indices: cX
        } = RX;
      return Object.assign(new iX.b, {
        positions: nX,
        normals: AX,
        uvs: LX,
        indices: cX
      }).applyToMesh(aX, fX), aX
    }
  },
  40308: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX,
      d: () => AX,
      f: () => nX,
      h: () => aX,
      i: () => oX,
      m: () => LX,
      p: () => cX,
      r: () => iX
    });
    const fX = 16,
      aX = 256,
      nX = {
        position: 0,
        time: 3,
        direction: 4,
        lifeTime: 7,
        size: 8,
        seed: 9,
        colour: 12
      },
      AX = 16,
      oX = 256,
      iX = {
        gravity: 0,
        colorCount: 3,
        colorDead: 4,
        velocityCount: 8,
        remapCount: 9,
        ramp: 10,
        colorPositions: 12,
        color1: 12 + fX,
        color2: 12 + 5 * fX,
        Ue: 12 + 9 * fX,
        remap: 12 + 13 * fX
      },
      LX = 12 + 17 * fX,
      cX = [iX.colorCount, iX.velocityCount, iX.remapCount, iX.ramp]
  },
  40303: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => eX,
      g: () => TX
    });
    var fX = CX(38584),
      aX = CX(38542),
      nX = CX(38717),
      AX = CX(40308);
    class oX {
      constructor(XX) {
        this.dh = XX, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
        const RX = Math.max(1, XX);
        this.records = new Float32Array(RX * AX.d), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(RX).fill(-1 / 0)
      }
      restart() {
        this.cursor = 0, this.highWater = 0
      }
      clear() {
        this.deaths.fill(-1 / 0), this.restart(), this.uploadFrom = -1, this.wrapTo = 0
      }
      freeSlot(XX) {
        const RX = this.dh;
        for (let CX = 0; CX < RX; CX++) {
          const CX = this.cursor;
          if (this.cursor = CX + 1 === RX ? 0 : CX + 1, this.deaths[CX] <= XX) return CX
        }
        return -1
      }
      written(XX, RX) {
        this.deaths[XX] = RX, XX >= this.highWater && (this.highWater = XX + 1), this.uploadFrom < 0 ? (this.uploadFrom = XX, this.uploadTo = XX + 1) : XX >= this.uploadFrom && 0 === this.wrapTo ? this.uploadTo = Math.max(this.uploadTo, XX + 1) : this.wrapTo = Math.max(this.wrapTo, XX + 1)
      }
      shiftTimes(XX) {
        const RX = this.records,
          CX = this.highWater * AX.d;
        for (let fX = AX.f.time; fX < CX; fX += AX.d) RX[fX] -= XX;
        this.highWater > 0 && (this.uploadFrom = 0, this.uploadTo = this.highWater, this.wrapTo = 0)
      }
      takeUploads(XX) {
        this.uploadFrom >= 0 && (XX(this.uploadFrom, this.uploadTo), this.wrapTo > 0 && XX(0, this.wrapTo)), this.uploadFrom = -1, this.wrapTo = 0
      }
      liveCount(XX) {
        let RX = 0;
        for (let CX = 0; CX < this.highWater; CX++) this.deaths[CX] > XX && RX++;
        return RX
      }
      drawCount() {
        return this.highWater
      }
      drawStart() {
        return this.cursor < this.highWater ? this.cursor : 0
      }
    }
    var iX = CX(38657),
      LX = CX(40311),
      cX = CX(40317),
      dX = CX(40319);
    class hX {
      constructor() {
        this.particleEmitterType = new cX.e, this.texture = null, this.blendMode = dX.g, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = .01, this.gravity = aX.tG.Zero(), this.worldOffset = new aX.tG(0, 0, 0), this.color1 = new iX.d(1, 1, 1, 1), this.color2 = new iX.d(1, 1, 1, 1), this.colorDead = new iX.d(0, 0, 0, 1), this.useRampGradients = !1, this.disposeOnStop = !1, this.colorGradients = null, this.velocityGradients = null, this.colorRemapGradients = null, this.rampGradients = null
      }
      get direction1() {
        var XX;
        return null !== (XX = PX(this).direction1) && void 0 !== XX ? XX : aX.tG.Zero()
      }
      set direction1(XX) {
        const RX = PX(this);
        RX.direction1 && (RX.direction1 = XX)
      }
      get direction2() {
        var XX;
        return null !== (XX = PX(this).direction2) && void 0 !== XX ? XX : aX.tG.Zero()
      }
      set direction2(XX) {
        const RX = PX(this);
        RX.direction2 && (RX.direction2 = XX)
      }
      get minEmitBox() {
        var XX;
        return null !== (XX = PX(this).minEmitBox) && void 0 !== XX ? XX : aX.tG.Zero()
      }
      set minEmitBox(XX) {
        const RX = PX(this);
        RX.minEmitBox && (RX.minEmitBox = XX)
      }
      get maxEmitBox() {
        var XX;
        return null !== (XX = PX(this).maxEmitBox) && void 0 !== XX ? XX : aX.tG.Zero()
      }
      set maxEmitBox(XX) {
        const RX = PX(this);
        RX.maxEmitBox && (RX.maxEmitBox = XX)
      }
      createBoxEmitter(XX, RX, CX, fX) {
        const aX = new cX.e;
        return this.particleEmitterType = aX, aX.direction1 = XX, aX.direction2 = RX, aX.minEmitBox = CX, aX.maxEmitBox = fX, aX
      }
      addColorGradient(XX, RX, CX) {
        return this.colorGradients ??= [], this.colorGradients.push(new LX.c(XX, RX, CX)), this.colorGradients.sort(GX), this
      }
      removeColorGradient(XX) {
        return NX(this.colorGradients, XX), this
      }
      getColorGradients() {
        return this.colorGradients
      }
      addVelocityGradient(XX, RX, CX) {
        return this.velocityGradients ??= [], this.velocityGradients.push(new LX.i(XX, RX, CX)), this.velocityGradients.sort(GX), this
      }
      getVelocityGradients() {
        return this.velocityGradients
      }
      addColorRemapGradient(XX, RX, CX) {
        return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new LX.i(XX, RX, CX)), this.colorRemapGradients.sort(GX), this
      }
      getColorRemapGradients() {
        return this.colorRemapGradients
      }
      addRampGradient(XX, RX) {
        return this.rampGradients ??= [], this.rampGradients.push(new LX.f(XX, RX)), this.rampGradients.sort(GX), this
      }
      removeRampGradient(XX) {
        return NX(this.rampGradients, XX), this
      }
      getRampGradients() {
        return this.rampGradients
      }
    }

    function PX(XX) {
      return XX.particleEmitterType
    }

    function GX(XX, RX) {
      return XX.gradient < RX.gradient ? -1 : XX.gradient > RX.gradient ? 1 : 0
    }

    function NX(XX, RX) {
      const CX = XX ? XX.findIndex((XX => XX.gradient === RX)) : -1;
      CX >= 0 && XX.splice(CX, 1)
    }
    class eX extends hX {
      constructor(XX, RX, CX) {
        super(), this.name = XX, this.host = CX, this.onDispose = bX, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = aX.tG.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 / 0, this.newPartsExcess = 0, this.started = !1, this.stopped = !1, this.alive = !1, this.vG = !1, this.emitterMatrix = new aX.Matrix, this.inverseEmitterMatrix = new aX.Matrix, this.spawned = {
          position: new aX.tG,
          direction: new aX.tG
        }, this.ring = new oX(RX)
      }
      get emitter() {
        return this.emitterValue
      }
      set emitter(XX) {
        var RX;
        null === (RX = this.emitterDisposed) || void 0 === RX || RX.remove(), this.emitterDisposed = null, this.emitterValue = XX, XX && uX(XX) && (this.emitterDisposed = XX.vx.add((() => {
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
        return !this.vG && null !== this.emitterValue && this.host.canDraw(this)
      }
      dispose() {
        var XX;
        let RX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this.vG || (this.vG = !0, null === (XX = this.emitterDisposed) || void 0 === XX || XX.remove(), this.emitterDisposed = null, RX && ((0, nX.u)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
      }
      reset() {
        this.liveUntil = -1 / 0, this.alive = !1, this.ring.clear()
      }
      getActiveCount() {
        return this.ring.liveCount(this.time)
      }
      animateIfActive(XX) {
        const RX = this.emitter;
        return !!RX && !(uX(RX) && !RX.isEnabled()) && this.animate(XX)
      }
      animate(XX) {
        if (!this.started) return !1;
        if (!this.isReady()) return this.endIfSpent(), !1;
        const RX = this.updateSpeed * XX;
        let CX;
        return this.manualEmitCount > -1 ? (CX = this.manualEmitCount, this.newPartsExcess = 0, this.manualEmitCount = 0) : (CX = this.emitRate * RX | 0, this.newPartsExcess += this.emitRate * RX - CX), this.newPartsExcess > 1 && (CX += this.newPartsExcess | 0, this.newPartsExcess -= this.newPartsExcess | 0), this.stopped && (CX = 0), this.alive = this.liveUntil > this.time, this.time += RX, this.time - this.epoch > 4096 && (this.ring.shiftTimes(this.time - this.epoch), this.epoch = this.time), CX > 0 && this.spawn(CX), !(this.stopped && !this.alive && this.end()) && (0 === this.manualEmitCount && this.disposeOnStop && (this.stopped = !0), !0)
      }
      endIfSpent() {
        this.started && this.stopped && !this.vG && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
      }
      end() {
        var XX;
        return this.started = !1, null === (XX = this.onAnimationEnd) || void 0 === XX || XX.call(this), !!this.vG || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
      }
      hasLiveParticles() {
        return this.liveUntil > this.time
      }
      drawOffset(XX, RX) {
        XX[RX] = this.anchor[0] + this.shift[0] + this.worldOffset.x, XX[RX + 1] = this.anchor[1] + this.shift[1] + this.worldOffset.y, XX[RX + 2] = this.anchor[2] + this.shift[2] + this.worldOffset.z
      }
      drawTime() {
        return this.time - this.epoch
      }
      iXX(XX, RX) {
        this.emitterValue && uX(this.emitterValue) ? (this.shift[0] -= XX[0], this.shift[1] -= XX[1], this.shift[2] -= XX[2]) : this.worldOffset.set(-RX[0], -RX[1], -RX[2])
      }
      spawn(XX) {
        var RX, CX;
        const nX = this.emitterValue,
          oX = uX(nX) ? nX.getWorldMatrix() : aX.Matrix.TranslationToRef(nX.x, nX.y, nX.z, this.emitterMatrix);
        oX.invertToRef(this.inverseEmitterMatrix);
        const {
          position: iX,
          direction: LX
        } = this.spawned, cX = this.spawned, dX = this.ring, hX = this.liveUntil <= this.time;
        hX && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, dX.restart());
        const {
          records: PX,
          recordBits: GX
        } = dX, NX = AX.f, eX = null === (RX = this.getColorGradients()) || void 0 === RX ? void 0 : RX[0], bX = eX ? eX.color1 : this.color1, QX = eX ? null !== (CX = eX.color2) && void 0 !== CX ? CX : eX.color1 : this.color2;
        for (let aX = 0; aX < XX; aX++) {
          const XX = dX.freeSlot(this.time);
          if (XX < 0) break;
          const RX = (0, fX.RandomRange)(this.minLifeTime, this.maxLifeTime),
            CX = (0, fX.RandomRange)(this.minEmitPower, this.maxEmitPower);
          this.particleEmitterType.startPositionFunction(oX, iX, cX, !1), this.particleEmitterType.startDirectionFunction(oX, LX, cX, !1, this.inverseEmitterMatrix), 0 === CX ? LX.set(0, 0, 0) : LX.scaleInPlace(CX);
          const nX = (0, fX.RandomRange)(this.minSize, this.maxSize);
          hX && 0 === aX && (this.anchor[0] = iX.x, this.anchor[1] = iX.y, this.anchor[2] = iX.z);
          const eX = XX * AX.d;
          PX[eX + NX.position] = iX.x - this.anchor[0] - this.shift[0], PX[eX + NX.position + 1] = iX.y - this.anchor[1] - this.shift[1], PX[eX + NX.position + 2] = iX.z - this.anchor[2] - this.shift[2], PX[eX + NX.time] = this.time - this.epoch, PX[eX + NX.direction] = LX.x, PX[eX + NX.direction + 1] = LX.y, PX[eX + NX.direction + 2] = LX.z, PX[eX + NX.lifeTime] = RX, PX[eX + NX.size] = nX, GX[eX + NX.seed] = 4294967296 * Math.random() >>> 0;
          const TX = Math.random();
          PX[eX + NX.colour] = bX.r + (QX.r - bX.r) * TX, PX[eX + NX.colour + 1] = bX.g + (QX.g - bX.g) * TX, PX[eX + NX.colour + 2] = bX.b + (QX.b - bX.b) * TX, PX[eX + NX.colour + 3] = bX.a + (QX.a - bX.a) * TX;
          const uX = this.time + RX;
          uX > this.liveUntil && (this.liveUntil = uX), dX.written(XX, uX)
        }
      }
    }

    function bX() {}
    const QX = 5;

    function TX(XX, RX) {
      const CX = [];
      let fX = 0;
      for (const aX of XX) aX.isReady() || (fX++, CX.length < QX && CX.push(`${RX} particle system ${aX.name}`));
      return fX > CX.length && CX.push(`${fX-CX.length} more ${RX} particle systems`), CX
    }

    function uX(XX) {
      return void 0 !== XX.position
    }
  },
  53987: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => eX,
      g: () => oX,
      i: () => AX,
      k: () => LX
    });
    var fX = CX(38657),
      aX = CX(40311),
      nX = CX(40308);

    function AX(XX, RX, CX, fX) {
      const aX = nX.r;
      RX.fill(0), XX.gravity.toArray(RX, aX.gravity), XX.colorDead.toArray(RX, aX.colorDead), CX[aX.ramp] = XX.useRampGradients ? 1 : 0;
      const AX = XX.getColorGradients(),
        oX = hX(XX, AX, "colour", fX);
      CX[aX.colorCount] = oX;
      for (let nX = 0; nX < oX; nX++) {
        var iX;
        const XX = AX[PX(AX, nX)];
        RX[aX.colorPositions + nX] = XX.gradient, XX.color1.toArray(RX, aX.color1 + 4 * nX), (null !== (iX = XX.color2) && void 0 !== iX ? iX : XX.color1).toArray(RX, aX.color2 + 4 * nX)
      }
      const LX = XX.getVelocityGradients(),
        cX = hX(XX, LX, "Ue", fX);
      CX[aX.velocityCount] = cX;
      for (let nX = 0; nX < cX; nX++) QX(RX, aX.Ue + 4 * nX, LX[PX(LX, nX)]);
      const dX = XX.useRampGradients ? XX.getColorRemapGradients() : null,
        GX = hX(XX, dX, "colour remap", fX);
      CX[aX.remapCount] = GX;
      for (let nX = 0; nX < GX; nX++) QX(RX, aX.remap + 4 * nX, dX[PX(dX, nX)])
    }

    function oX() {
      return {
        key: [],
        texels: new Uint8Array(4 * nX.h)
      }
    }
    const iX = [];

    function LX(XX, RX) {
      return cX(XX, iX), !bX(iX, RX.key) && (RX.key.length = 0, RX.key.push(...iX), RX.key.length > 0 && function(XX, RX) {
        for (let CX = 0; CX < nX.h; CX++) aX.j.GetCurrentGradient(CX / nX.h, XX, ((XX, RX, CX) => {
          fX.Color3.LerpToRef(XX.color, RX.color, CX, dX)
        })), RX[4 * CX] = 255 * dX.r, RX[4 * CX + 1] = 255 * dX.g, RX[4 * CX + 2] = 255 * dX.b, RX[4 * CX + 3] = 255
      }(XX.getRampGradients(), RX.texels), !0)
    }

    function cX(XX, RX) {
      RX.length = 0;
      const CX = XX.useRampGradients ? XX.getRampGradients() : null;
      if (null !== CX && void 0 !== CX && CX.length) {
        RX.push(CX.length);
        for (const XX of CX) RX.push(XX.gradient, XX.color.r, XX.color.g, XX.color.b)
      }
    }
    const dX = new fX.Color3;

    function hX(XX, RX, CX, fX) {
      return RX ? RX.length > nX.c ? (fX(`particleStops:${CX}`, `GPU particles use the first 2 and last ${nX.c-2} of more than ${nX.c} ${CX} gradient stops (${XX.name})`), nX.c) : RX.length : 0
    }

    function PX(XX, RX) {
      return RX < 2 || XX.length <= nX.c ? RX : XX.length - nX.c + RX
    }
    const GX = new Float32Array(nX.m),
      NX = new Uint32Array(GX.buffer);

    function eX(XX, RX, CX) {
      return AX(XX, GX, NX, CX), RX && bX(NX, RX) ? null : NX.slice()
    }

    function bX(XX, RX) {
      if (XX.length !== RX.length) return !1;
      for (let CX = 0; CX < XX.length; CX++)
        if (XX[CX] !== RX[CX]) return !1;
      return !0
    }

    function QX(XX, RX, CX) {
      var fX;
      XX[RX] = CX.gradient, XX[RX + 1] = CX.factor1, XX[RX + 2] = null !== (fX = CX.factor2) && void 0 !== fX ? fX : CX.factor1
    }
  },
  43171: (XX, RX, CX) => {
    function fX(XX, RX, CX) {
      const fX = RX * RX * 4,
        aX = XX[0].layers,
        nX = aX * (XX.length - 1) + XX[XX.length - 1].layers,
        AX = new Uint8Array(nX * fX);
      XX.forEach(((RX, CX) => {
        const nX = CX + 1 < XX.length ? Math.min(RX.layers, aX) : RX.layers;
        AX.set(new Uint8Array(RX.pixels.buffer, RX.pixels.byteOffset, nX * fX), CX * aX * fX)
      }));
      const oX = Math.max(1, Math.min(nX, CX || nX));
      if (oX === nX) return [{
        pixels: AX,
        layers: nX
      }];
      const iX = [];
      for (let LX = 0; LX < nX; LX += oX) {
        const XX = Math.min(nX, LX + oX);
        iX.push({
          pixels: AX.slice(LX * fX, XX * fX),
          layers: XX - LX
        })
      }
      return iX
    }
    CX.d(RX, {
      e: () => fX,
      g: () => nX
    });
    const aX = new WeakMap;

    function nX(XX, RX, CX) {
      var fX, nX;
      const AX = null !== (fX = aX.get(XX)) && void 0 !== fX ? fX : new Map;
      aX.set(XX, AX);
      const oX = null !== (nX = AX.get(RX[0])) && void 0 !== nX ? nX : [];
      AX.set(RX[0], oX);
      const iX = oX.find((XX => XX.urls.length === RX.length && XX.urls.every(((XX, CX) => XX === RX[CX]))));
      if (iX) return iX.built;
      const LX = {
        urls: [...RX],
        built: CX()
      };
      return oX.push(LX), LX.built.catch((() => {
        oX.splice(oX.indexOf(LX), 1)
      })), LX.built
    }
  },
  40319: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX,
      g: () => aX,
      h: () => iX,
      l: () => dX
    });
    var fX = CX(38655);
    const aX = 0,
      nX = 3,
      AX = 4,
      oX = new Map([
        [aX, fX.e.ALPHA_ONEONE],
        [1, fX.e.ALPHA_COMBINE],
        [2, fX.e.ALPHA_ADD],
        [nX, fX.e.ALPHA_MULTIPLY],
        [-1, fX.e.ALPHA_SUBTRACT]
      ]);

    function iX(XX) {
      var RX;
      return null !== (RX = oX.get(XX)) && void 0 !== RX ? RX : XX
    }
    const LX = [nX, 2],
      cX = new Map;

    function dX(XX) {
      if (XX === AX) return LX;
      let RX = cX.get(XX);
      return RX || (RX = [XX], cX.set(XX, RX)), RX
    }
  },
  53980: (XX, RX, CX) => {
    function fX() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const RX = new Set;
      return (CX, fX) => {
        RX.has(CX) || (RX.add(CX), console.warn(XX + fX))
      }
    }
    CX.d(RX, {
      b: () => fX
    })
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);