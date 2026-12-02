export const id = 0;
export const ids = [0];
export const modules = {
  44230: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      CapeMaterialPlugin: () => YV,
      HueTintMaterialPlugin: () => UV,
      LifeformMaterialPlugin: () => CV,
      OverlayMaterialPlugin: () => lV
    });
    var tV = PV(44234),
      pV = PV(40910);
    class fV extends((0, tV.g)(pV.c)) {}(0, tV.k)(pV.c, fV);
    var IV = PV(40202);
    class SV extends((0, tV.g)(IV.f)) {}(0, tV.k)(IV.f, SV);
    var gV = PV(40727);
    class jV extends((0, tV.g)(gV.g)) {}(0, tV.k)(gV.g, jV);
    var ZV = PV(40225),
      cV = PV(43591),
      bV = PV(40220);
    class kV extends((0, tV.g)(bV.f)) {
      constructor(VV, XV, PV) {
        super(VV, XV, PV), (0, ZV.m)(VV)
      }
      dispose(VV) {
        (0, ZV.n)(this._material), super.dispose(VV)
      }
    }(0, tV.k)(bV.f, kV), (0, bV.i)({
      disableUnusedSpecularTerm: tV.e,
      isLightingDisabled: VV => VV instanceof cV.StandardMaterial && VV.disableLighting
    });
    var LV = PV(41678);
    class TV extends((0, tV.g)(LV.c)) {}(0, tV.k)(LV.c, TV);
    var wV = PV(41765),
      nV = PV(40091),
      eV = PV(41029),
      sV = PV(40215);
    class YV extends((0, tV.g)(wV.b)) {}(0, tV.k)(wV.b, YV);
    class UV extends((0, tV.g)(nV.d)) {}(0, tV.k)(nV.d, UV);
    class CV extends((0, tV.g)(eV.r)) {}(0, tV.k)(eV.r, CV);
    class lV extends((0, tV.g)(sV.d)) {}(0, tV.k)(sV.d, lV)
  },
  55340: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      addBabylonLights: () => KX,
      createSceneParticleSystem: () => aX,
      default: () => zX
    });
    var tV = PV(55342),
      pV = (PV(43309), PV(44225), PV(43797), PV(55355)),
      fV = PV(40082),
      IV = PV(39964),
      SV = PV(55365),
      gV = PV(55367),
      jV = PV(40148),
      ZV = (PV(44234), PV(55377)),
      cV = PV(55369),
      bV = PV(41705),
      kV = PV(55385),
      LV = PV(43189),
      TV = PV(41695);
    const wV = "gpuParticles",
      nV = "gpuParticlesSummed",
      eV = TV.t,
      sV = VV => VV / 4,
      YV = (VV, XV, PV, tV) => Array.from({
        length: XV
      }, ((pV, fV) => `(${((VV,XV,PV)=>0===XV?`${VV} < 1`:XV===PV-1?`${VV} >= ${XV}`:`${VV} == ${XV}`)(VV,fV,XV)} ? ${PV(fV)} : ${tV})`)).join("\n\t\t+ "),
      UV = (VV, XV, PV) => `vec4 ${VV}(int i) {\n\treturn ${YV("i",PV,(VV=>`gpuParticleSystem[${XV+VV}]`),"vec4(0.0)")};\n}\n`,
      CV = `\n${UV("colorPositionsAt",sV(eV.colorPositions),TV.c/4)}\n${UV("color1At",sV(eV.color1),TV.c)}\n${UV("color2At",sV(eV.color2),TV.c)}\n${UV("velocityAt",sV(eV.sw),TV.c)}\n${UV("remapStopAt",sV(eV.remap),TV.c)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${YV("j",4,(VV=>`v[${VV}]`),"0.0")};\n}\n`,
      lV = (VV, XV, PV, tV) => VV ? `${PV}(${tV})` : `gpuParticleSystem[${XV} + ${tV}]`,
      EV = VV => `gpuParticleSystem[${VV>>2}].${"xyzw"[3&VV]}`,
      OV = VV => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${TV.c}\n#define COLOR_POSITIONS ${sV(eV.colorPositions)}\n#define COLOR1 ${sV(eV.color1)}\n#define COLOR2 ${sV(eV.color2)}\n#define VELOCITY ${sV(eV.sw)}\n#define REMAP ${sV(eV.remap)}\n#define RECORDS_PER_ROW ${TV.k}\n\nuniform mat4 gpuParticleView;\nuniform mat4 gpuParticleProjection;\nuniform vec4 gpuParticleSystem[${TV.m/4}];\n// The records' frame offset and the system's clock; the slot drawn first (the oldest) and the slots in use.\nuniform vec4 gpuParticleFrame;\nuniform vec2 gpuParticleRange;\nuniform usampler2D gpuParticleRecords;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvec3 gravity() { return vec3(${EV(eV.gravity)}, ${EV(eV.gravity+1)}, ${EV(eV.gravity+2)}); }\nint colorCount() { return int(${EV(eV.colorCount)}); }\nvec4 colorDead() { return gpuParticleSystem[${sV(eV.colorDead)}]; }\nint velocityCount() { return int(${EV(eV.velocityCount)}); }\nint remapCount() { return int(${EV(eV.remapCount)}); }\n${VV?CV:""}\nuint hash(uint v) {\n\tuint state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tuint top = state >> 28u;\n\tuint bits0 = state >> 4u;\n\tuint bits1 = (top & 1u) != 0u ? bits0 >> 1u : bits0;\n\tuint bits2 = (top & 2u) != 0u ? bits1 >> 2u : bits1;\n\tuint bits3 = (top & 4u) != 0u ? bits2 >> 4u : bits2;\n\tuint word = (((top & 8u) != 0u ? bits3 >> 8u : bits3) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfloat random(uint seed, int stop) {\n\treturn float(hash(seed ^ (uint(stop) * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfloat colourPosition(int i) {\n\treturn ${VV?"componentAt(colorPositionsAt(i / 4), i % 4)":"gpuParticleSystem[COLOR_POSITIONS + i / 4][i % 4]"};\n}\n\nvec4 stopColour(int i, uint seed) {\n\treturn mix(${lV(VV,"COLOR1","color1At","i")}, ${lV(VV,"COLOR2","color2At","i")}, random(seed, i));\n}\n\nfloat velocityFactor(int i, uint seed) {\n\tvec4 stop = ${lV(VV,"VELOCITY","velocityAt","i")};\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\nvec4 colourAt(vec4 colour0, float age, float ratio, uint seed) {\n\tint n = colorCount();\n\tvec4 colour;\n\tif (n == 0) {\n\t\tcolour = mix(colour0, colorDead(), ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0, seed);\n\t} else if (ratio < colourPosition(0)) {\n\t\tcolour = stopColour(min(1, n - 1), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1, seed);\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tfloat a = colourPosition(i);\n\t\t\tfloat b = colourPosition(i + 1);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tfloat scale = b > a ? (ratio - a) / (b - a) : 0.0;\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\nvec3 travel(float alpha, float beta, vec3 d, vec3 g, float s0, float s1) {\n\tfloat ds = s1 - s0;\n\tfloat ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tfloat ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\nvec3 displacement(vec3 d, float age, float life, uint seed) {\n\tvec3 g = gravity();\n\tint n = velocityCount();\n\tif (n == 0) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvec3 total = vec3(0.0);\n\tfloat beforeFirst = min(age, gpuParticleSystem[VELOCITY].x * life);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1, n - 1), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (int i = 0; i + 1 < n; i++) {\n\t\tfloat a = ${lV(VV,"VELOCITY","velocityAt","i")}.x * life;\n\t\tfloat b = ${lV(VV,"VELOCITY","velocityAt","i + 1")}.x * life;\n\t\tfloat lo = max(a, 0.0);\n\t\tfloat hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tfloat fa = velocityFactor(i, seed);\n\t\t\tfloat beta = (velocityFactor(i + 1, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tfloat afterLast = max(${lV(VV,"VELOCITY","velocityAt","n - 1")}.x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\nvec4 remapAt(float age, float ratio) {\n\tint n = remapCount();\n\tif (n == 0 || age == 0.0) {\n\t\treturn vec4(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvec2 stop = ${lV(VV,"REMAP","remapStopAt","n - 1")}.yz;\n\tif (ratio < gpuParticleSystem[REMAP].x) {\n\t\tstop = gpuParticleSystem[REMAP].yz;\n\t} else {\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tvec4 a = ${lV(VV,"REMAP","remapStopAt","i")};\n\t\t\tvec4 b = ${lV(VV,"REMAP","remapStopAt","i + 1")};\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, b.x > a.x ? (ratio - a.x) / (b.x - a.x) : 0.0);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\nvoid main(void) {\n\t// No division by a variable: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 is suspected of dividing by a uniform wrongly\n\tint count = int(gpuParticleRange.y);\n\tint unwrapped = int(gpuParticleRange.x) + gl_InstanceID;\n\t// One wrap, as start < count and the draw's instances are count (gpuParticleRing.ts)\n\tint slot = unwrapped >= count ? unwrapped - count : unwrapped;\n\tivec2 at = ivec2((slot % RECORDS_PER_ROW) * 4, slot / RECORDS_PER_ROW);\n\tvec4 spawn = uintBitsToFloat(texelFetch(gpuParticleRecords, at, 0));\n\tvec4 velocity = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(1, 0), 0));\n\tuvec4 sizeSeed = texelFetch(gpuParticleRecords, at + ivec2(2, 0), 0);\n\tvec4 colour0 = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(3, 0), 0));\n\tfloat age = gpuParticleFrame.w - spawn.w;\n\tfloat life = velocity.w;\n\t// The strip's corners: (0, 0), (1, 0), (0, 1), (1, 1).\n\tvec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));\n\tvUV = corner;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tgl_Position = vec4(0.0, 0.0, 2.0, 1.0);\n\t\tvColor = vec4(0.0);\n\t\tvRemap = vec4(0.0, 1.0, 0.0, 1.0);\n\t\treturn;\n\t}\n\tfloat ratio = age / life;\n\tuint seed = sizeSeed.y;\n\tvec3 centre = gpuParticleFrame.xyz + spawn.xyz + displacement(velocity.xyz, age, life, seed);\n\t// particles.vertex's billboard: the corner offset in view space.\n\tvec3 viewPos = (gpuParticleView * vec4(centre, 1.0)).xyz + vec3((corner - 0.5) * uintBitsToFloat(sizeSeed.x), 0.0);\n\tgl_Position = gpuParticleProjection * vec4(viewPos, 1.0);\n\tvColor = colourAt(colour0, age, ratio, seed);\n\tvRemap = remapAt(age, ratio);\n}\n`,
      FV = "\nprecision highp float;\n\nuniform sampler2D gpuParticleTexture;\nuniform sampler2D gpuParticleRampTexture;\nuniform float gpuParticleRamp;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvoid main(void) {\n\tvec4 textureColour = texture2D(gpuParticleTexture, vUV);\n\tvec4 colour = textureColour * vColor;\n\tif (gpuParticleRamp != 0.0) {\n\t\tfloat alpha = colour.a;\n\t\tfloat index = clamp((alpha - vRemap.x) / vRemap.y, 0.0, 1.0);\n\t\tvec4 rampColour = texture2D(gpuParticleRampTexture, vec2(1.0 - index, 0.0));\n\t\tcolour = vec4(colour.rgb * rampColour.rgb, clamp((alpha * rampColour.a - vRemap.z) / vRemap.w, 0.0, 1.0));\n\t}\n#ifdef MULTIPLY_PASS\n\t// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\n\tfloat sourceAlpha = vColor.a * textureColour.a;\n\tcolour.rgb = colour.rgb * sourceAlpha + vec3(1.0 - sourceAlpha);\n#endif\n\tgl_FragColor = colour;\n}\n";
    LV.d.ShadersStore[`${wV}VertexShader`] = OV(!1), LV.d.ShadersStore[`${wV}PixelShader`] = FV, LV.d.ShadersStore[`${nV}VertexShader`] = OV(!0), LV.d.ShadersStore[`${nV}PixelShader`] = FV;
    const KV = ["gpuParticleView", "gpuParticleProjection", "gpuParticleSystem", "gpuParticleFrame", "gpuParticleRange", "gpuParticleRamp"],
      rV = ["gpuParticleTexture", "gpuParticleRampTexture", "gpuParticleRecords"];
    var WV = PV(41687),
      dV = PV(55393);
    class aV extends WV.c {
      constructor(VV, XV, PV, tV) {
        super(VV, XV, PV), this.renderer = PV, this.RT = tV, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(TV.m), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.rampTexels = (0, dV.f)(), this.engine = void 0, this.animatedFrame = -1, this.uploadSlots = (VV, XV) => {
          const {
            engine: PV
          } = this, tV = PV._gl;
          PV._bindTextureDirectly(tV.TEXTURE_2D, this.records, !0), PV._unpackFlipY(!1);
          const pV = this.ring.recordBits;
          for (let fV = VV; fV < XV;) {
            const VV = Math.floor(fV / TV.k),
              PV = Math.min(XV, (VV + 1) * TV.k);
            tV.texSubImage2D(tV.TEXTURE_2D, 0, fV % TV.k * 4, VV, 4 * (PV - fV), 1, tV.RGBA_INTEGER, tV.UNSIGNED_INT, pV, fV * TV.d), fV = PV
          }
          PV._bindTextureDirectly(tV.TEXTURE_2D, null)
        }, this.id = VV;
        const pV = tV.QL();
        this.engine = pV;
        const fV = Math.max(1, XV),
          IV = Math.min(fV, TV.k);
        this.records = pV.createRawTexture(null, 4 * IV, Math.ceil(fV / IV), ZV.c.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, ZV.c.TEXTURE_NEAREST_SAMPLINGMODE, null, ZV.c.TEXTURETYPE_UNSIGNED_INTEGER)
      }
      animate() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.RT.getAnimationRatio() || 1;
        const XV = this.RT.getFrameId();
        if (XV === this.animatedFrame) return !1;
        const PV = super.animate(VV);
        return PV && (this.animatedFrame = XV, this.ring.takeUploads(this.uploadSlots)), PV
      }
      render() {
        return this.renderer.render(this)
      }
      rebuild() {}
      clone() {
        return null
      }
      prepareDraw(VV) {
        (0, dV.i)(this, this.uniforms, this.uniformBits, VV);
        for (const PV of TV.q) this.uniforms[PV] = this.uniformBits[PV];
        var XV;
        (0, dV.m)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (XV = this.ramp) || void 0 === XV || XV.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = cV.e.CreateRGBATexture(this.rampTexels.texels, TV.i, 1, this.RT, !1, !1, ZV.c.TEXTURE_NEAREST_SAMPLINGMODE))
      }
      releaseGl() {
        var VV;
        this.records.dispose(), null === (VV = this.ramp) || void 0 === VV || VV.dispose(), this.ramp = null
      }
    }
    const iV = "the context was lost before the programs linked";
    class zV {
      constructor(VV, XV) {
        this.RT = VV, this.reportFailure = XV, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = wV, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32Array(4), this.warnOnce = (0, kV.c)(), this.engine = VV.QL(), this.whiteRamp = cV.e.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, VV, !1, !1, ZV.c.TEXTURE_NEAREST_SAMPLINGMODE);
        const PV = this.linkPair(wV),
          tV = null !== PV && PV !== iV ? this.linkPair(nV) : PV;
        null === tV && null !== PV ? (console.warn(`GPU particles link their fallback here: ${PV}`), this.reportFailure(PV, !0)) : null !== tV && this.fail(tV === iV ? iV : null !== PV && void 0 !== PV ? PV : tV)
      }
      gR(VV, XV) {
        const PV = TV.k * this.engine.getCaps().maxTextureSize;
        XV > PV && this.warnOnce(`capacity:${VV}`, `particle system ${VV} holds ${PV} particles, not ${XV}: its records texture's limit`);
        const tV = new aV(VV, Math.min(XV, PV), this, this.RT);
        return this.RT.addParticleSystem(tV), tV
      }
      canDraw(VV) {
        var XV, PV;
        if (this.failed || null === (XV = VV.texture) || void 0 === XV || null === (PV = XV.mirror) || void 0 === PV || !PV.isReady()) return !1;
        for (const tV of (0, bV.m)(VV.blendMode))
          if (!this.effectFor(tV).isReady()) return !1;
        return !0
      }
      disposeStopped(VV) {
        this.RT._toBeDisposed.push(VV)
      }
      remove(VV) {
        this.RT.removeParticleSystem(VV), VV.releaseGl()
      }
      render(VV) {
        var XV;
        if (!VV.isReady() || !VV.hasLiveParticles()) return 0;
        const {
          engine: PV,
          RT: tV,
          frame: pV
        } = this;
        VV.prepareDraw(this.warnOnce), VV.drawOffset(pV, 0), pV[3] = VV.drawTime();
        const fV = VV.ring.drawStart(),
          IV = VV.ring.drawCount(),
          SV = null !== (XV = VV.ramp) && void 0 !== XV ? XV : this.whiteRamp;
        PV.setState(!1);
        for (const gV of (0, bV.m)(VV.blendMode)) {
          const XV = this.effectFor(gV);
          PV.enableEffect(XV), XV.setTexture("gpuParticleTexture", VV.texture.mirror), XV.setTexture("gpuParticleRampTexture", SV), XV._bindTexture("gpuParticleRecords", VV.records), XV.setMatrix("gpuParticleView", tV.getViewMatrix()), XV.setMatrix("gpuParticleProjection", tV.getProjectionMatrix()), XV.setFloatArray4("gpuParticleSystem", VV.uniforms), XV.setFloat4("gpuParticleFrame", pV[0], pV[1], pV[2], pV[3]), XV.setFloat2("gpuParticleRange", fV, IV), XV.setFloat("gpuParticleRamp", VV.uniforms[TV.t.ramp]), PV.bindBuffers(this.vertexBuffers, null, XV), PV.setAlphaMode((0, bV.j)(gV)), PV.drawArraysType(ZV.c.MATERIAL_TriangleStripDrawMode, 0, 4, IV), XV._bindTexture("gpuParticleRecords", null)
        }
        return PV.setAlphaMode(ZV.c.ALPHA_DISABLE), IV
      }
      linkPair(VV) {
        this.shader = VV, this.pairFailure = null, this.linkingPair = !0;
        try {
          return this.effect = this.createEffect(VV, ""), this.multiplyEffect = this.createEffect(VV, "#define MULTIPLY_PASS"), this.awaitLink(this.effect), this.awaitLink(this.multiplyEffect), this.pairFailure
        } finally {
          this.linkingPair = !1
        }
      }
      awaitLink(VV) {
        const XV = VV.getPipelineContext(),
          PV = this.gl();
        PV && null === this.pairFailure && (!XV || XV.isParallelCompiled && !XV.program ? this.warnOnce("asyncProgram", "GPU particles: Babylon made a particle program asynchronously, so a failed link shows only after the first systems are made") : XV.isParallelCompiled && XV.program && (PV.getProgramParameter(XV.program, PV.LINK_STATUS) || this.programFailed(function(VV, XV, PV) {
          if (VV.isContextLost()) return iV;
          for (const [tV, pV] of [
              ["VERTEX SHADER", XV.vertexShader],
              ["FRAGMENT SHADER", XV.fragmentShader]
            ]) {
            const XV = pV && !VV.getShaderParameter(pV, VV.COMPILE_STATUS) ? VV.getShaderInfoLog(pV) : null;
            if (XV) return `${tV} ${XV}`
          }
          return VV.getProgramInfoLog(PV) || "a program did not link"
        }(PV, XV, XV.program))))
      }
      gl() {
        return this.engine._gl
      }
      effectFor(VV) {
        return VV === bV.b ? this.multiplyEffect : this.effect
      }
      createEffect(VV, XV) {
        return this.engine.createEffect(VV, [], KV, rV, XV, void 0, void 0, ((XV, PV) => {
          var tV;
          VV === this.shader && this.programFailed(null !== (tV = this.gl()) && void 0 !== tV && tV.isContextLost() ? iV : function(VV) {
            const XV = VV.split("\n    at ")[0];
            return /^\S*@\S*:\d+:\d+/.test(XV) ? "a program failed, its log not in this browser's stack" : XV.replace(/^Error: /, "")
          }(PV))
        }))
      }
      programFailed(VV) {
        this.linkingPair ? this.pairFailure ??= VV : this.fail(VV)
      }
      fail(VV) {
        if (!this.failed) {
          this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${VV}`), this.reportFailure(VV, !1);
          for (const VV of this.RT.uF.slice()) VV instanceof aV && VV.disposeOnStop && VV.dispose()
        }
      }
    }
    var uV = PV(43156);
    class vV extends uV.d {
      createEffect() {
        const VV = super.createEffect(...arguments);
        return BV(VV), DV.has(VV) || (DV.add(VV), VV.onCompileObservable.add((() => {
          BV(VV)
        }))), VV
      }
    }
    const DV = new WeakSet;

    function BV(VV) {
      VV._vertexSourceCodeBeforeMigration = "", VV._fragmentSourceCodeBeforeMigration = ""
    }
    var QV = PV(43537),
      oV = PV(44214),
      hV = PV(43289),
      qV = PV(43499),
      GV = PV(43496),
      JV = PV(43428),
      NV = PV(44264),
      RV = PV(40409),
      MV = PV(55401),
      AV = PV(55405),
      yV = PV(55410),
      xV = PV(43448),
      HV = PV(4502),
      mV = PV(40295),
      VX = PV(43639),
      XX = PV(40372),
      PX = PV(40323);

    function tX(VV) {
      if (VV.visibility < 1 || !VV.isVisible || !VV.isEnabled() || VV.metadata[PX.e] || !VV.isReady()) return !0;
      const XV = VV.YF;
      if (!XV || 0 === XV.length) return !0;
      for (let PV = 0; PV < XV.length; PV++) {
        const tV = XV[PV],
          pV = tV.NL();
        if (!pV || !pV.isReadyForSubMesh(VV, tV, !1)) return !0
      }
      return !1
    }
    class pX {
      constructor(VV, XV) {
        this.rb = VV, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, XV.onBeforeActiveMeshesEvaluationObservable.add((() => {
          this.armed = !0
        }))
      }
      sc(VV) {
        var XV;
        const PV = this.armed;
        if (this.armed = !1, this.vis = null, !PV) return !1;
        this.culled = 0;
        const {
          rb: tV
        } = this, pV = null === (XV = tV.HO) || void 0 === XV ? void 0 : XV.visibility;
        if (!pV || !VV || tV.Fc.ST) return !1;
        if (!(tV.uc.ZgV[0] >= XX.d)) return !1;
        const fV = VV.getProjectionMatrix().m;
        if (0 !== fV[15]) return !1;
        const IV = tV.Mb,
          SV = VV.globalPosition,
          gV = this.eye;
        return gV[0] = SV.x + IV[0], gV[1] = SV.y + IV[1], gV[2] = SV.z + IV[2], !!pV.eyeClear(gV[0], gV[1], gV[2], VV.minZ, fV, tV.uc) && (this.vis = pV, this.passable.clear(), this.count = 0, !0)
      }
      see(VV, XV) {
        const PV = this.count++;
        if (PV === this.cellSlots.length) {
          const VV = new Int32Array(2 * PV);
          VV.set(this.cellSlots), this.cellSlots = VV
        }
        this.cellSlots[PV] = XV, this.meshes[PV] = VV
      }
      seeThrough(VV) {
        this.passable.add(VV)
      }
      finish(VV, XV) {
        const {
          vis: PV,
          eye: tV,
          meshes: pV,
          count: fV,
          cellSlots: IV
        } = this, {
          uc: SV
        } = this.rb, [gV, jV] = SV.ZgV, ZV = null !== PV && PV.update(tV[0], tV[1], tV[2], SV.nc, gV, jV, this.passable);
        let cV = 0;
        for (let bV = 0; bV < fV; bV++) {
          const tV = pV[bV];
          if (ZV) {
            const VV = 3 * IV[bV];
            if (VV >= 0 && !PV.isDrawn(XV[VV], XV[VV + 1], XV[VV + 2])) {
              cV++;
              continue
            }
          }
          xV.f.prototype.push.call(VV, tV)
        }
        pV.fill(null, 0, fV), this.count = 0, this.vis = null, this.culled = cV
      }
    }
    var fX = PV(40361),
      IX = PV(40312),
      SX = PV(43615),
      gX = PV(55414),
      jX = PV(43622),
      ZX = PV(43549);
    let cX = 1;
    const bX = new WeakSet;

    function kX() {
      return cX
    }

    function LX() {
      cX = cX >= 1073741823 ? 1 : cX + 1
    }

    function TX(VV) {
      const XV = VV.metadata;
      if (!XV || !0 !== XV[mV.l]) return;
      const PV = XV[mV.q],
        tV = null === PV || void 0 === PV ? void 0 : PV._noaStamps;
      if (!PV || !tV) return;
      const pV = PV.entries.indexOf(VV);
      pV >= 0 && (tV[pV] = 0)
    }

    function wX(VV) {
      const XV = VV.YF;
      for (let PV = 0; PV < XV.length; PV++) {
        const VV = XV[PV].NL();
        if (VV && !VV.isFrozen) return !1
      }
      for (let PV = 0; PV < XV.length; PV++) {
        const VV = XV[PV].NL();
        VV && bX.add(VV)
      }
      return !0
    }
    let nX = !1;
    const eX = new WeakSet;

    function sX(VV, XV) {
      const PV = VV[XV];
      if ("function" !== typeof PV) throw new Error(`terrainDrawState: Babylon has no ${XV} to hook`);
      return PV
    }

    function YX(VV, XV, PV, tV, pV) {
      const fV = PV.uc.nc,
        IV = new Map;
      let SV = 0;
      const gV = new pX(PV, VV),
        jV = new fX.e(fV, VV.QL());
      ! function(VV) {
        if (eX.has(VV) || (eX.add(VV), VV.onContextLostObservable.add(LX), VV.BL.add(LX)), nX) return;
        nX = !0;
        const XV = gX.c.prototype,
          PV = sX(XV, "_markSubMeshesAsDirty");
        Object.assign(XV, {
          _markSubMeshesAsDirty(VV) {
            PV.call(this, VV), TX(this)
          }
        });
        const tV = sX(ZX.e.prototype, "_syncParentEnabledState");
        Object.assign(ZX.e.prototype, {
          _syncParentEnabledState() {
            tV.call(this), TX(this)
          }
        });
        const pV = sX(jX.e.prototype, "resetDrawCache");
        jX.e.prototype.resetDrawCache = function(VV, XV) {
          pV.call(this, VV, XV), TX(this.getMesh())
        };
        const fV = SX.e.prototype,
          IV = sX(fV, "markDirty");
        fV.markDirty = function(VV) {
          IV.call(this, VV), bX.has(this) && LX()
        };
        const SV = sX(fV, "_markAllSubMeshesAsDirty");
        Object.assign(fV, {
          _markAllSubMeshesAsDirty(VV) {
            SV.call(this, VV), bX.has(this) && LX()
          }
        })
      }(VV.QL());
      let ZV = new Float64Array(384),
        cV = new Int32Array(64),
        bV = new Uint8Array(64),
        kV = new Float64Array(64),
        LV = new Int32Array(192),
        TV = 0;
      const wV = [],
        nV = new Float64Array(24),
        eV = () => {
          const VV = wV.pop();
          return void 0 !== VV ? (cV[VV] = 0, VV) : (TV === cV.length && (ZV = UX(ZV, new Float64Array(2 * ZV.length)), cV = UX(cV, new Int32Array(2 * cV.length)), bV = UX(bV, new Uint8Array(2 * bV.length)), kV = UX(kV, new Float64Array(2 * kV.length)), LV = UX(LV, new Int32Array(2 * LV.length))), TV++)
        },
        sV = VV => {
          const XV = 6 * VV._noaSlot,
            PV = VV.ngV[0],
            tV = VV.ngV[1];
          ZV[XV] = PV.x, ZV[XV + 1] = PV.y, ZV[XV + 2] = PV.z, ZV[XV + 3] = tV.x, ZV[XV + 4] = tV.y, ZV[XV + 5] = tV.z
        },
        YV = (VV, XV, PV) => {
          if (!PV) return gV.see(VV, -1), !1;
          const tV = tX(VV);
          return tV && gV.seeThrough(kV[XV]), gV.see(VV, XV), !tV
        };
      let UV = -1;
      return VV.getActiveMeshCandidates = () => {
        const PV = VV.frustumPlanes,
          tV = XV._selectionContent;
        tV.reset(), (PV => {
          const tV = VV.frustumPlanes;
          SV = SV + 1 | 0 || 1;
          const pV = XV.blocks,
            fV = gV.sc(VV.activeCamera),
            IV = fV && !0;
          if (IV) {
            const XV = VV.QL().currentRenderPassId;
            XV !== UV && (UV = XV, LX())
          }
          const jV = kX(),
            kV = IV && !1;
          pV.length > 0 && function(VV, XV) {
            for (let PV = 0; PV < 6; PV++) {
              const tV = VV[PV],
                pV = tV.normal;
              XV[4 * PV] = pV.x, XV[4 * PV + 1] = pV.y, XV[4 * PV + 2] = pV.z, XV[4 * PV + 3] = tV.d
            }
          }(tV, nV);
          const TV = ZV,
            wV = cV,
            eV = bV;
          for (let VV = 0; VV < pV.length; VV++) {
            const XV = pV[VV];
            if (!VX.c.IsInFrustum(XV.ngV, tV)) continue;
            const ZV = XV.entries;
            {
              const VV = XV._noaSlots,
                tV = XV._noaStamps,
                pV = XV._noaTerrain;
              for (let XV = 0; XV < ZV.length; XV++) {
                const cV = VV[XV];
                if (wV[cV] !== SV && (wV[cV] = SV, eV[cV] = CX(TV, 6 * cV, nV) ? 1 : 0), 0 === eV[cV]) continue;
                const bV = ZV[XV];
                if (IV && tV[XV] === jV) kV && 1 === pV[XV] && tX(bV) && 0, gV.see(bV, 1 === pV[XV] ? cV : -1);
                else if (IV) {
                  tV[XV] = jV;
                  const VV = !0 === bV.metadata[IX.i];
                  pV[XV] = VV ? 1 : 0;
                  const PV = YV(bV, cV, VV);
                  !VV || PV && wX(bV) || (tV[XV] = 0)
                } else fV ? YV(bV, cV, !0 === bV.metadata[IX.i]) : xV.f.prototype.push.call(PV, bV)
              }
              continue
            }
          }
          fV && gV.finish(PV, LV)
        })(tV), jV.apply(tV, VV.activeCamera);
        const fV = XV.wgV;
        for (let VV = 0; VV < fV.length; VV++) {
          const XV = fV[VV];
          XV.isEnabled() && xV.f.prototype.push.call(tV, XV)
        }
        return pV(tV, PV), tV
      }, {
        egV: () => gV.culled,
        YfV: (VV, XV) => {
          const pV = Math.floor(XV[0] / fV),
            SV = Math.floor(XV[1] / fV),
            gV = Math.floor(XV[2] / fV),
            jV = `${pV}|${SV}|${gV}`;
          let ZV = IV.get(jV);
          if (!ZV) {
            const VV = [0, 0, 0];
            PV.YtV([pV * fV - 1, SV * fV - 1, gV * fV - 1], null, VV), ZV = Object.assign(tV(VV, fV + 2), {
              sgV: jV,
              YgV: 0,
              _selectionId: 0,
              _inFrustum: !1,
              _noaSlot: eV()
            }), sV(ZV), kV[ZV._noaSlot] = (0, HV.h)(pV, SV, gV), LV[3 * ZV._noaSlot] = pV, LV[3 * ZV._noaSlot + 1] = SV, LV[3 * ZV._noaSlot + 2] = gV, IV.set(jV, ZV)
          }
          ZV.YgV++, VV.metadata[mV.s] = ZV
        },
        iN: VV => {
          const XV = VV.metadata[mV.s];
          XV && (XV.YgV--, XV.YgV <= 0 && (IV.delete(XV.sgV), wV.push(XV._noaSlot)), VV.metadata[mV.s] = null)
        },
        TgV: (VV, XV) => {
          const PV = VV,
            tV = XV.metadata[mV.s];
          (PV._noaSlots ??= []).push(tV._noaSlot), (PV._noaStamps ??= []).push(0), (PV._noaTerrain ??= []).push(0), PV.entries.push(XV)
        },
        removeEntry: (VV, XV) => {
          const PV = VV,
            tV = PV.entries,
            pV = tV.indexOf(XV);
          if (pV < 0) return;
          const fV = PV._noaSlots,
            IV = PV._noaStamps,
            SV = PV._noaTerrain,
            gV = tV.length - 1;
          tV[pV] = tV[gV], fV[pV] = fV[gV], IV[pV] = IV[gV], SV[pV] = SV[gV], tV.pop(), fV.pop(), IV.pop(), SV.pop()
        },
        fPV: VV => {
          for (const XV of IV.values()) {
            XV.jgV.UgV(VV), XV.ggV.UgV(VV);
            for (const PV of XV.ngV) PV.UgV(VV);
            sV(XV)
          }
        }
      }
    }

    function UX(VV, XV) {
      return XV.set(VV), XV
    }

    function CX(VV, XV, PV) {
      const tV = VV[XV],
        pV = VV[XV + 1],
        fV = VV[XV + 2],
        IV = VV[XV + 3],
        SV = VV[XV + 4],
        gV = VV[XV + 5];
      for (let jV = 0; jV < 24; jV += 4) {
        const VV = PV[jV],
          XV = PV[jV + 1],
          ZV = PV[jV + 2];
        if (!(VV * (VV >= 0 ? IV : tV) + XV * (XV >= 0 ? SV : pV) + ZV * (ZV >= 0 ? gV : fV) + PV[jV + 3] >= 0)) return !1
      }
      return !0
    }
    var lX = PV(40659);
    class EX {
      constructor(VV, XV) {
        var PV = VV.RT;
        PV.PfV(new yV.e(PV));
        var tV = new MV.e(gV);
        PV.lgV = tV, tV.blocks = [];
        var pV, fV = {},
          SV = [];
        this.textPlanes = SV, this.egV = () => pV.egV(), this.fPV = VV => {
          ZV(tV, VV), pV.fPV(VV)
        }, this.YfV = (XV, PV, IV) => {
          if (!XV.metadata) throw new Error("Mesh should have mesh.metadata property");
          if (!XV.metadata[mV.q] && !XV.metadata[mV.k]) {
            if (!PV) {
              var gV = tV.wgV;
              if (XV.metadata[mV.v] && !XV.parent) {
                gV = SV;
                var ZV = XV.oR().OgV;
                XV.metadata[mV.x] = ZV.center.length() + ZV.radius, XV.oL = !0
              }
              return gV.push(XV), XV.metadata[mV.h] = gV, void(XV.metadata[mV.k] = !0)
            }
            var bV = Math.floor(IV[0] / jV),
              kV = Math.floor(IV[1] / jV),
              LV = Math.floor(IV[2] / jV),
              TV = bV + "|" + kV + "|" + LV,
              wV = fV[TV];
            if (!wV) {
              var nV = [bV * jV, kV * jV, LV * jV],
                eV = [0, 0, 0];
              VV.rb.YtV(nV, null, eV), wV = cV(eV, jV), tV.blocks.push(wV), fV[TV] = wV, wV.sgV = TV
            }
            pV.YfV(XV, IV), pV.TgV(wV, XV), wV.YgV = (wV.YgV || 0) + 1, XV.metadata[mV.q] = wV, XV.metadata[mV.l] = !0, XV.oL = !0
          }
        }, this.iN = VV => {
          if (VV.metadata) {
            VV.metadata[mV.k] && ((0, HV.n)(VV.metadata[mV.h], VV), VV.metadata[mV.k] = !1), VV.metadata[mV.h] === SV && (VV.oL = !1), VV.metadata[mV.h] = void 0, VV.metadata[mV.x] = void 0;
            var XV = VV.metadata[mV.q];
            XV && XV.entries && (VV.metadata[mV.l] && pV.removeEntry(XV, VV), XV.YgV--, XV.YgV <= 0 && (delete fV[XV.sgV], (0, HV.n)(tV.blocks, XV))), pV.iN(VV), VV.metadata[mV.q] = null, VV.metadata[mV.l] = !1
          }
        }, this.QXV = function(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (VV.metadata[mV.q]) {
            if (VV.metadata[mV.l] === XV) return;
            var PV = VV.metadata[mV.q];
            PV && PV.entries && (XV ? pV.TgV(PV, VV) : pV.removeEntry(PV, VV)), VV.metadata[mV.l] = XV
          } else {
            if (VV.metadata[mV.k] === XV) return;
            var fV = VV.metadata[mV.h] || tV.wgV;
            XV ? fV.push(VV) : (0, HV.n)(fV, VV), VV.metadata[mV.k] = XV
          }
        };
        var gV = () => {},
          jV = XV * VV.rb.uc.nc,
          ZV = (VV, XV) => {
            VV.blocks.forEach((VV => {
              VV.jgV.UgV(XV), VV.ggV.UgV(XV), VV.ngV.forEach((VV => VV.UgV(XV))), VV.blocks && ZV(VV, XV)
            }))
          },
          cV = (VV, XV) => {
            var PV = new IV.hL(VV[0], VV[1], VV[2]),
              tV = new IV.hL(VV[0] + XV, VV[1] + XV, VV[2] + XV);
            return new AV.b(PV, tV, void 0, void 0, void 0, gV)
          };
        pV = YX(PV, tV, VV.rb, cV, ((VV, XV) => {
          for (var PV = 0; PV < SV.length; PV++) {
            var tV = SV[PV];
            tV.isEnabled(!1) && ((0, lX.c)(tV, XV) && xV.f.prototype.push.call(VV, tV))
          }
        }))
      }
    }

    function OX(VV) {
      const {
        holderPosition: XV,
        holderRotation: PV,
        sVV: tV,
        fov: pV,
        near: fV,
        far: IV
      } = VV.model.eVV, SV = VV.igV;
      SV.position.IPV(XV[0], XV[1], XV[2]), SV.rotation.IPV(PV[0], PV[1], PV[2]);
      const gV = VV.camera;
      gV.position.IPV(tV[0], tV[1], tV[2]), gV.fov = pV, gV.minZ = fV, gV.maxZ = IV
    }

    function FX(VV) {
      const XV = VV.QL(),
        PV = XV,
        tV = PV._gl;
      if (!tV || PV.LT < 2 || XV.UfV || tV.getParameter(tV.DEPTH_BITS) < 24) return !1;
      const pV = VV._renderingManager,
        fV = pV.getRenderingGroup(-1),
        IV = pV.getRenderingGroup(0),
        SV = qV.c.prototype.render;
      return fV.render = function(VV, XV, PV, tV, pV, fV, gV, jV, ZV) {
        (VV || IV._empty) && SV.call(this, VV, XV, PV, tV, pV, fV, gV, jV, ZV)
      }, IV.render = function(VV, PV, pV, IV) {
        let gV = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          jV = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          cV = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          bV = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          kV = arguments.length > 8 ? arguments[8] : void 0;
        VV ? SV.call(this, VV, PV, pV, IV, gV, jV, cV, bV, kV) : (XV.setAlphaMode(ZV.c.ALPHA_DISABLE), SV.call(this, null, !1, !1, IV, gV, jV, cV, !1), fV._empty || (tV.depthRange(1, 1), SV.call(fV, null, PV, pV, IV, gV, jV, cV, bV, kV), tV.depthRange(0, 1)), SV.call(this, null, PV, pV, IV, !1, !1, !1, bV, kV))
      }, !0
    }

    function KX(VV, XV) {
      return [XV, RV.h].map(((XV, PV) => {
        const tV = new pV.d("light", IV.hL.FromArray(XV), VV);
        return tV.diffuse = fV.Color3.FromArray([1, 1, 1]), tV.specular = fV.Color3.FromArray([1, 1, 1]), tV.intensity = RV.e[PV], tV
      }))
    }
    class rX extends gV.b {
      constructor() {
        super(...arguments), this.heldTexture = null
      }
      get texture() {
        return this.heldTexture
      }
      set texture(VV) {
        var XV;
        this.heldTexture = VV, this.particleTexture = null !== (XV = null === VV || void 0 === VV ? void 0 : VV.mirror) && void 0 !== XV ? XV : null
      }
      isEmitting() {
        return this.isStarted() && !this._stopped
      }
      dispose() {
        let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        VV && (this.particleTexture = null, (0, jV.y)(this.heldTexture), this.heldTexture = null), super.dispose(VV, XV, PV)
      }
    }

    function WX(VV, XV, PV, tV) {
      return XV && !XV.failed ? XV.gR(PV, tV) : new rX(PV, tV, VV)
    }
    const dX = new WeakMap;

    function aX(VV, XV, PV) {
      var tV;
      let pV = null !== (tV = dX.get(VV)) && void 0 !== tV ? tV : null;
      return !pV && VV.QL().LT >= 2 && (pV = new zV(VV, (XV => {
        console.error(`Particle programs failed in scene ${VV.uid}: ${XV}`)
      })), dX.set(VV, pV)), WX(VV, pV, XV, PV)
    }
    const iX = tV.e.Zero();
    const zX = {
      dpV: function(VV, XV) {
        return new vV(VV, XV.eJ, {
          preserveDrawingBuffer: XV.preserveDrawingBuffer,
          powerPreference: "high-performance",
          alpha: !1,
          stencil: !1
        })
      },
      vgV: function(VV, XV) {
        ! function(VV, XV, PV) {
          const tV = new JV.c(VV.engine);
          VV.RT = tV, tV.detachControl(), tV.autoClear = !1, GV.c.MIN_RENDERINGGROUPS = -1;
          for (let fV = GV.c.MIN_RENDERINGGROUPS; fV <= 1; fV++) tV.setRenderingOrder(fV, qV.c.PainterSortCompare, qV.c.PainterSortCompare, qV.c.PainterSortCompare);
          tV.setRenderingAutoClearDepthStencil(0, !1), hV.d.Enabled = !1, VV.WgV = new EX(VV, Math.round(XV.dgV)), VV.igV = new oV.c("camHolder", tV), VV.camera = new QV.b("camera", new IV.hL(0, 0, 0), tV), VV.camera.parent = VV.igV, OX(VV), (0, RV.l)(VV, ((VV, XV, PV) => (0, NV.k)(XV, PV, VV.RT))), tV.clearColor = fV.c.FromArray(XV.clearColor), tV.ambientColor = fV.Color3.FromArray(XV.ambientColor);
          const pV = PV(tV, XV.ugV);
          tV.onNewLightAddedObservable.add((VV => {
            pV.some((XV => XV === VV)) || console.error(`Light "${VV.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
          })), tV.skipPointerMovePicking = !0
        }(VV, XV, KX), FX(VV.RT)
      },
      agV: OX,
      setBabylonFog: function(VV, XV, PV, tV) {
        const pV = VV.RT;
        pV.fogMode = 3, pV.fogStart = XV, pV.fogEnd = PV, pV.fogColor.set(tV[0], tV[1], tV[2])
      },
      BgV: function(VV, XV, PV) {
        return VV.engine.LT >= 2 && !VV.QgV && (VV.QgV = new zV(VV.RT, VV.ogV)), WX(VV.RT, VV.QgV, XV, PV)
      },
      qgV: function(VV, XV) {
        VV.RT.uF.forEach((PV => {
          if (PV instanceof aV) return void PV.fPV(XV, VV.rb.Mb);
          const tV = PV;
          if (tV.emitter.getConnectedParticleSystems)
            for (const VV of tV._particles) VV.position.set(VV.position.x - XV[0], VV.position.y - XV[1], VV.position.z - XV[2]);
          else {
            if (!tV.worldOffset) throw new Error("Particle system has no world offset");
            tV.worldOffset.x = -VV.rb.Mb[0], tV.worldOffset.y = -VV.rb.Mb[1], tV.worldOffset.z = -VV.rb.Mb[2]
          }
        }))
      },
      linesFromArrays: function(VV, XV, PV) {
        const tV = new SV.d(XV, VV.RT, null, void 0, void 0, !1);
        return (0, NV.h)(XV, PV, VV.RT, tV), tV
      },
      MT: TX,
      hgV: function(VV, XV) {
        return iX.origin.oB(XV.origin), iX.direction.oB(XV.direction), iX.length = XV.length, iX.epsilon = XV.epsilon, iX.hgV(VV, !1, void 0, !1, void 0, !0).pickedPoint
      }
    }
  },
  44234: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => qV,
      g: () => sV,
      k: () => yV
    });
    var tV = PV(43591),
      pV = PV(44238),
      fV = PV(44273),
      IV = PV(44241),
      SV = PV(40701),
      gV = PV(40708),
      jV = PV(40712),
      ZV = PV(40721),
      cV = PV(40183),
      bV = PV(40141),
      kV = PV(40148),
      LV = PV(44245),
      TV = PV(40112),
      wV = PV(40125),
      nV = PV(40098);

    function eV(VV, XV) {
      return Object.assign((function(VV, PV, tV, pV) {
        return XV(this.featureState, VV, PV, tV, pV)
      }), {
        Sc: VV
      })
    }

    function sV(VV) {
      const XV = class extends LV.e {
          constructor(XV, PV) {
            const tV = (0, wV.eb)(XV),
              pV = tV && (0, wV.u)(tV, VV.name);
            for (var fV = arguments.length, IV = new Array(fV > 2 ? fV - 2 : 0), SV = 2; SV < fV; SV++) IV[SV - 2] = arguments[SV];
            super(XV, VV.name, VV.priority, pV ? pV.defines : VV.defines(...IV), !1), this.featureState = void 0, this.featureState = PV, this._pluginManager._addPlugin(this), this._enable(!0), (0, wV.w)(this._material, VV, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return VV.className
          }
          isCompatible(VV) {
            return VV === nV.d.GLSL || VV === nV.d.WGSL
          }
        },
        PV = (0, TV.g)(VV);
      for (const [tV, pV] of Object.entries(TV.e)) {
        const fV = VV[tV];
        if (fV) {
          const VV = PV[tV];
          Object.defineProperty(XV.prototype, pV, {
            value: eV(fV, VV),
            writable: !0,
            configurable: !0
          })
        }
      }
      return XV
    }
    class YV extends(sV(SV.d)) {}
    var UV = PV(43156),
      CV = PV(44247),
      lV = PV(44253);

    function EV(VV, XV, PV) {
      return (0, lV.e)(PV, XV.urls, (() => async function(VV, XV, PV) {
        const {
          width: tV
        } = VV[0].getSize(), pV = VV.map(((VV, PV) => {
          var pV;
          const fV = Math.round(VV.getSize().height / tV),
            IV = null === XV || void 0 === XV ? void 0 : XV[PV];
          return {
            pixels: IV && IV.byteLength === tV * tV * fV * 4 ? IV : null !== (pV = OV.get(VV.getInternalTexture())) && void 0 !== pV ? pV : VV._readPixelsSync(),
            layers: fV
          }
        })), fV = Math.min(PV.QL().getCaps().texture2DArrayMaxLayerCount, 256), SV = (0, lV.b)(pV, tV, fV).map((VV => {
          let {
            pixels: XV,
            layers: pV
          } = VV;
          return {
            atlas: new CV.b(XV, tV, tV, pV, UV.d.TEXTUREFORMAT_RGBA, PV, !0, !1, IV.b.NEAREST_NEAREST_MIPLINEAR),
            layers: pV
          }
        }));
        return VV.forEach(((VV, XV) => {
          const tV = VV.getInternalTexture();
          OV.has(tV) || (! function(VV, XV) {
            const PV = XV.createRawTexture(new Uint8Array(4), 1, 1, UV.d.TEXTUREFORMAT_RGBA, !1, !1, IV.b.NEAREST_SAMPLINGMODE);
            VV._hardwareTexture.release(), XV.unbindAllTextures(), PV._swapAndDie(VV, !1)
          }(tV, PV.QL()), OV.set(tV, pV[XV].pixels))
        })), SV
      }(VV, XV.pixels, PV)))
    }
    const OV = new WeakMap;
    var FV = PV(40723);
    class KV extends(sV(gV.e)) {
      constructor(VV, XV) {
        super(VV, XV), this.loaded = new Set, this.mirrors = void 0, this.mirrors = XV.textures.map((VV => VV.mirror)), XV.useWebGL2 && !XV.imagesPerAtlas.length && XV.textureAtlases.splice(0, XV.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((VV, XV) => {
          VV.onLoadObservable.add((VV => {
            this.setTextureArrayData(VV, XV).catch((VV => {
              console.error(`Failed to build the texture arrays, at atlas ${XV}`, VV)
            }))
          }))
        })), (0, FV.i)(XV, VV.shaderLanguage)
      }
      async setTextureArrayData(VV, XV) {
        const PV = this.featureState,
          {
            width: tV,
            height: pV
          } = VV.getSize(),
          fV = this._material.shaderLanguage;
        if (!PV.useWebGL2) return void(0, FV.e)(this._material, PV, XV, tV, Math.round(pV / tV), fV);
        if (this.loaded.add(XV), this.loaded.size < this.mirrors.length) return;
        const IV = await EV(this.mirrors, PV.sources, this._material.xJ());
        (0, FV.b)(this._material, PV, IV, tV, fV)
      }
    }
    var rV = PV(44255),
      WV = PV(43635),
      dV = PV(39964),
      aV = PV(44257),
      iV = PV(43730),
      zV = PV(43622),
      uV = PV(44214),
      vV = PV(40394),
      DV = PV(44264);
    class BV extends rV.d {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const QV = {
      Mesh: aV.d,
      TransformNode: uV.c,
      Vc: rV.d,
      VertexBuffer: rV.e,
      BoundingInfo: WV.e,
      hL: dV.hL,
      ArenaBuffer: BV,
      SubMesh: zV.e,
      VertexData: iV.c,
      MirroredGeometry: DV.e,
      meshFromArrays: DV.h,
      plainMeshFromArrays: DV.k
    };
    (0, vV.c)(QV);
    var oV = PV(40225);
    class hV extends(sV(ZV.h)) {
      constructor(VV, XV) {
        if (super(VV, XV), VV instanceof tV.StandardMaterial && XV.dirLightCount > 0) {
          const XV = VV,
            PV = XV._blockDirtyMechanism;
          XV._blockDirtyMechanism = !0, VV.disableLighting = !0, XV._blockDirtyMechanism = PV;
          const tV = (0, wV.eb)(VV);
          tV && (tV.disableLighting = !0, (0, wV.db)(tV))
        }(0, oV.m)(VV)
      }
      dispose(VV) {
        (0, oV.n)(this._material), super.dispose(VV)
      }
    }

    function qV(VV, XV) {
      if (!(XV instanceof tV.StandardMaterial) || XV.specularTexture) return;
      const {
        r: PV,
        g: pV,
        b: fV
      } = XV.specularColor;
      0 === PV && 0 === pV && 0 === fV && (VV.SPECULARTERM = !1)
    }(0, ZV.g)({
      disableUnusedSpecularTerm: qV
    });
    var GV = PV(40154),
      JV = PV(40400);
    const NV = new RegExp(`^#define ${jV.d}\\s*$`, "m");
    class RV extends(sV(jV.g)) {
      constructor(VV, XV) {
        super(VV, XV), this.KL = !1, XV.ditherOnlyWhileFading && (JV.h.add(VV), this.prewarmDitherTwins(VV))
      }
      prewarmDitherTwins(VV) {
        const XV = new WeakSet;
        VV.onEffectCreatedObservable.add((PV => {
          let {
            effect: tV,
            subMesh: pV
          } = PV;
          if (this.featureState.prewarmingDither || XV.has(tV)) return;
          XV.add(tV);
          const fV = null === pV || void 0 === pV ? void 0 : pV.getMesh();
          fV && !NV.test(tV.defines) && VV.xJ().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(fV) || XV.delete(tV)
          }))
        }))
      }
      prewarmDither(VV) {
        if (this.KL || VV.WK()) return !1;
        const XV = new zV.e(0, 0, 0, 0, 0, VV, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(VV, XV)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== XV.effect
      }
      dispose(VV) {
        this.KL = !0, super.dispose(VV)
      }
    }
    class MV extends(sV(cV.c)) {}
    const AV = new Map;

    function yV(VV, XV) {
      AV.set(VV, XV)
    }
    yV(SV.d, YV), yV(gV.e, KV), yV(jV.g, RV), yV(ZV.h, hV), yV(cV.c, MV), (0, bV.d)({
      create: (VV, XV) => {
        const PV = new tV.StandardMaterial(VV.name, XV);
        return (0, GV.o)(VV, PV), PV.detailMap._pluginDefineNames
      },
      write: (VV, XV, PV) => {
        (0, GV.R)(VV.mirror, XV, PV)
      },
      addFeature: (VV, XV, PV) => {
        const tV = AV.get(XV.feature);
        if (!tV) throw new Error(`${XV.feature.name} has no plugin class (registerPluginClass)`);
        new tV(VV.mirror, XV.state, ...PV)
      },
      texture: (VV, XV, PV) => {
        let {
          url: tV,
          noMipmap: pV,
          invertY: fV,
          samplingMode: SV,
          data: gV,
          sets: jV
        } = PV;
        if (!gV) {
          const PV = new IV.b(tV, XV, pV, fV, SV);
          return Object.assign(PV, jV), void(0, kV.G)(VV, PV)
        }
        const ZV = {},
          cV = new Promise(((VV, XV) => {
            ZV.onLoad = VV, ZV.onError = (VV, PV) => {
              XV(new Error(`${gV.context}: ${(null===PV||void 0===PV?void 0:PV.message)||VV||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: bV,
            bytes: LV,
            label: TV
          } = gV,
          wV = {
            noMipmap: pV,
            invertY: !1,
            samplingMode: SV,
            ...ZV,
            mimeType: bV,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          nV = new IV.b(null, XV, wV);
        GV.q.set(nV, cV), Object.assign(nV, jV), nV.updateURL(tV, LV);
        const eV = nV.getInternalTexture();
        eV && (eV.label = TV), VV.uvSet = nV.coordinatesIndex, VV.matrix.set((0, GV.J)(nV)), (0, kV.G)(VV, nV)
      },
      cube: (VV, XV, PV) => {
        let {
          rootUrl: tV,
          files: fV,
          noMipmap: SV,
          luminance: gV
        } = PV;
        const {
          samplingMode: jV
        } = VV.sampler, ZV = jV === (0, kV.v)(SV) ? null : () => {
          (0, GV.F)(cV, jV)
        }, cV = new pV.d(tV, XV, null, SV, fV, ZV, null, (0, kV.t)(gV));
        cV.coordinatesMode = IV.b.SKYBOX_MODE, (0, kV.G)(VV, cV)
      },
      canvas: (VV, XV, PV) => {
        let {
          width: tV,
          height: pV,
          mipmaps: SV,
          samplingMode: gV,
          hasAlpha: jV = !1,
          wrap: ZV = IV.b.CLAMP_ADDRESSMODE
        } = PV;
        const cV = new fV.b(XV, {
          width: tV,
          height: pV
        }, VV, SV, gV);
        cV.hasAlpha = jV, cV.wrapU = ZV, cV.wrapV = ZV;
        const bV = (0, GV.y)(cV);
        return (0, GV.z)(bV, cV), bV
      }
    })
  },
  44264: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => ZV,
      h: () => cV,
      k: () => bV
    });
    var tV = PV(44255),
      pV = PV(43405),
      fV = PV(43635),
      IV = PV(43736),
      SV = PV(44257),
      gV = PV(43730),
      jV = PV(40289);
    class ZV extends IV.e {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (VV, XV) => {
          this.releaseUnlessInstanced(XV)
        }, this.onLinked = null
      }
      link(VV) {
        var XV;
        (0, jV.m)(VV), this.model = VV, null === (XV = this.onLinked) || void 0 === XV || XV.call(this, VV)
      }
      relink() {
        this.release();
        const VV = [];
        for (const pV of Object.values(this._vertexBuffers))
          if (!pV.getIsInstanced()) {
            const {
              byteOffset: XV,
              byteStride: PV,
              type: tV,
              normalized: fV
            } = pV;
            VV.push({
              kind: pV.getKind(),
              data: pV.getData(),
              offset: XV,
              stride: PV,
              components: pV.getSize(),
              glType: tV,
              isNormalized: fV
            })
          } const XV = this._indices.length ? this._indices : null,
          {
            minimum: PV,
            maximum: tV
          } = this.extend;
        this.link(new jV.e(VV, XV, this.getTotalVertices(), new Float64Array(PV.lfV()), new Float64Array(tV.lfV())))
      }
      copy(VV) {
        if (!this.model) return super.copy(VV);
        const XV = new ZV(VV, this.xJ()),
          PV = this.EfV(void 0, !0);
        PV && XV.setIndices(PV);
        let IV = !1;
        for (const fV in this._vertexBuffers) {
          const VV = this._vertexBuffers[fV],
            PV = VV.getData();
          if (!PV) continue;
          const SV = VV.getSize(),
            {
              type: gV,
              byteOffset: jV,
              byteStride: ZV,
              normalized: cV
            } = VV;
          IV ||= VV.isUpdatable();
          const bV = VV.getIsInstanced() ? (PV instanceof Array ? 4 * PV.length : PV.byteLength) / ZV : this.getTotalVertices(),
            kV = (0, pV.r)(PV, SV, gV, jV, ZV, bV, !0),
            LV = {
              updatable: VV.isUpdatable(),
              stride: SV,
              type: gV,
              normalized: cV,
              takeBufferOwnership: !0,
              instanced: VV.getIsInstanced()
            };
          XV.setVerticesBuffer(new tV.e(this.QL(), kV, fV, LV), bV)
        }
        return XV._updatable = IV, XV._boundingInfo = new fV.e(this.extend.minimum, this.extend.maximum), XV.relink(), XV
      }
      static mergeMeshes(VV, XV, PV, tV, pV, fV) {
        const gV = VV[0].xJ(),
          jV = new SV.d(VV[0].name + "_merged", gV),
          cV = new ZV(IV.e.RandomId(), gV, void 0, !1, jV);
        try {
          if (!SV.d.MergeMeshes(VV, XV, PV, jV, pV, fV)) return jV.dispose(), null
        } catch (bV) {
          throw jV.dispose(), bV
        }
        return cV.relink(), jV
      }
      removeVerticesData(VV) {
        this.releaseUnlessInstanced(VV), super.removeVerticesData(VV)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(VV) {
        var XV;
        VV && null !== (XV = this.getVertexBuffer(VV)) && void 0 !== XV && XV.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, jV.u)(this.model), this.model = null)
      }
    }

    function cV(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new SV.d(VV, PV);
      const pV = (0, jV.j)(XV),
        {
          positions: fV,
          normals: cV,
          uvs: bV,
          indices: kV,
          named: LV = {}
        } = XV,
        TV = new gV.c;
      TV.positions = fV, TV.normals = null !== cV && void 0 !== cV ? cV : null, TV.uvs = null !== bV && void 0 !== bV ? bV : null, TV.indices = kV;
      const wV = new ZV(IV.e.RandomId(), PV, TV, !1, tV);
      for (const {
          kind: IV,
          components: SV
        }
        of pV.vertexAttributes) IV in LV && tV.setVerticesData(IV, LV[IV], !1, SV);
      return wV.link(pV), tV
    }

    function bV(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const pV = new SV.d(VV, PV),
        {
          positions: fV,
          normals: IV,
          uvs: jV,
          indices: ZV
        } = XV;
      return Object.assign(new gV.c, {
        positions: fV,
        normals: IV,
        uvs: jV,
        indices: ZV
      }).applyToMesh(pV, tV), pV
    }
  },
  41695: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV,
      d: () => IV,
      h: () => fV,
      i: () => pV,
      k: () => SV,
      m: () => jV,
      q: () => ZV,
      t: () => gV
    });
    const tV = 16,
      pV = 256,
      fV = {
        position: 0,
        time: 3,
        direction: 4,
        lifeTime: 7,
        size: 8,
        seed: 9,
        colour: 12
      },
      IV = 16,
      SV = 256,
      gV = {
        gravity: 0,
        colorCount: 3,
        colorDead: 4,
        velocityCount: 8,
        remapCount: 9,
        ramp: 10,
        colorPositions: 12,
        color1: 12 + tV,
        color2: 12 + 5 * tV,
        sw: 12 + 9 * tV,
        remap: 12 + 13 * tV
      },
      jV = 12 + 17 * tV,
      ZV = [gV.colorCount, gV.velocityCount, gV.remapCount, gV.ramp]
  },
  41687: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => wV,
      g: () => sV
    });
    var tV = PV(40003),
      pV = PV(39964),
      fV = PV(40148),
      IV = PV(41695);
    class SV {
      constructor(VV) {
        this.yc = VV, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
        const XV = Math.max(1, VV);
        this.records = new Float32Array(XV * IV.d), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(XV).fill(-1 / 0)
      }
      restart() {
        this.cursor = 0, this.highWater = 0
      }
      clear() {
        this.deaths.fill(-1 / 0), this.restart(), this.uploadFrom = -1, this.wrapTo = 0
      }
      freeSlot(VV) {
        const XV = this.yc;
        for (let PV = 0; PV < XV; PV++) {
          const PV = this.cursor;
          if (this.cursor = PV + 1 === XV ? 0 : PV + 1, this.deaths[PV] <= VV) return PV
        }
        return -1
      }
      written(VV, XV) {
        this.deaths[VV] = XV, VV >= this.highWater && (this.highWater = VV + 1), this.uploadFrom < 0 ? (this.uploadFrom = VV, this.uploadTo = VV + 1) : VV >= this.uploadFrom && 0 === this.wrapTo ? this.uploadTo = Math.max(this.uploadTo, VV + 1) : this.wrapTo = Math.max(this.wrapTo, VV + 1)
      }
      shiftTimes(VV) {
        const XV = this.records,
          PV = this.highWater * IV.d;
        for (let tV = IV.h.time; tV < PV; tV += IV.d) XV[tV] -= VV;
        this.highWater > 0 && (this.uploadFrom = 0, this.uploadTo = this.highWater, this.wrapTo = 0)
      }
      takeUploads(VV) {
        this.uploadFrom >= 0 && (VV(this.uploadFrom, this.uploadTo), this.wrapTo > 0 && VV(0, this.wrapTo)), this.uploadFrom = -1, this.wrapTo = 0
      }
      liveCount(VV) {
        let XV = 0;
        for (let PV = 0; PV < this.highWater; PV++) this.deaths[PV] > VV && XV++;
        return XV
      }
      drawCount() {
        return this.highWater
      }
      drawStart() {
        return this.cursor < this.highWater ? this.cursor : 0
      }
    }
    var gV = PV(40082),
      jV = PV(41701),
      ZV = PV(41703),
      cV = PV(41705);
    class bV {
      constructor() {
        this.particleEmitterType = new ZV.d, this.texture = null, this.blendMode = cV.f, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = .01, this.gravity = pV.hL.Zero(), this.worldOffset = new pV.hL(0, 0, 0), this.color1 = new gV.c(1, 1, 1, 1), this.color2 = new gV.c(1, 1, 1, 1), this.colorDead = new gV.c(0, 0, 0, 1), this.useRampGradients = !1, this.disposeOnStop = !1, this.colorGradients = null, this.velocityGradients = null, this.colorRemapGradients = null, this.rampGradients = null
      }
      get direction1() {
        var VV;
        return null !== (VV = kV(this).direction1) && void 0 !== VV ? VV : pV.hL.Zero()
      }
      set direction1(VV) {
        const XV = kV(this);
        XV.direction1 && (XV.direction1 = VV)
      }
      get direction2() {
        var VV;
        return null !== (VV = kV(this).direction2) && void 0 !== VV ? VV : pV.hL.Zero()
      }
      set direction2(VV) {
        const XV = kV(this);
        XV.direction2 && (XV.direction2 = VV)
      }
      get minEmitBox() {
        var VV;
        return null !== (VV = kV(this).minEmitBox) && void 0 !== VV ? VV : pV.hL.Zero()
      }
      set minEmitBox(VV) {
        const XV = kV(this);
        XV.minEmitBox && (XV.minEmitBox = VV)
      }
      get maxEmitBox() {
        var VV;
        return null !== (VV = kV(this).maxEmitBox) && void 0 !== VV ? VV : pV.hL.Zero()
      }
      set maxEmitBox(VV) {
        const XV = kV(this);
        XV.maxEmitBox && (XV.maxEmitBox = VV)
      }
      createBoxEmitter(VV, XV, PV, tV) {
        const pV = new ZV.d;
        return this.particleEmitterType = pV, pV.direction1 = VV, pV.direction2 = XV, pV.minEmitBox = PV, pV.maxEmitBox = tV, pV
      }
      addColorGradient(VV, XV, PV) {
        return this.colorGradients ??= [], this.colorGradients.push(new jV.b(VV, XV, PV)), this.colorGradients.sort(LV), this
      }
      removeColorGradient(VV) {
        return TV(this.colorGradients, VV), this
      }
      getColorGradients() {
        return this.colorGradients
      }
      addVelocityGradient(VV, XV, PV) {
        return this.velocityGradients ??= [], this.velocityGradients.push(new jV.h(VV, XV, PV)), this.velocityGradients.sort(LV), this
      }
      getVelocityGradients() {
        return this.velocityGradients
      }
      addColorRemapGradient(VV, XV, PV) {
        return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new jV.h(VV, XV, PV)), this.colorRemapGradients.sort(LV), this
      }
      getColorRemapGradients() {
        return this.colorRemapGradients
      }
      addRampGradient(VV, XV) {
        return this.rampGradients ??= [], this.rampGradients.push(new jV.e(VV, XV)), this.rampGradients.sort(LV), this
      }
      removeRampGradient(VV) {
        return TV(this.rampGradients, VV), this
      }
      getRampGradients() {
        return this.rampGradients
      }
    }

    function kV(VV) {
      return VV.particleEmitterType
    }

    function LV(VV, XV) {
      return VV.gradient < XV.gradient ? -1 : VV.gradient > XV.gradient ? 1 : 0
    }

    function TV(VV, XV) {
      const PV = VV ? VV.findIndex((VV => VV.gradient === XV)) : -1;
      PV >= 0 && VV.splice(PV, 1)
    }
    class wV extends bV {
      constructor(VV, XV, PV) {
        super(), this.name = VV, this.host = PV, this.onDispose = nV, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = pV.hL.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 / 0, this.newPartsExcess = 0, this.started = !1, this.stopped = !1, this.alive = !1, this.KL = !1, this.emitterMatrix = new pV.Matrix, this.inverseEmitterMatrix = new pV.Matrix, this.spawned = {
          position: new pV.hL,
          direction: new pV.hL
        }, this.ring = new SV(XV)
      }
      get emitter() {
        return this.emitterValue
      }
      set emitter(VV) {
        var XV;
        null === (XV = this.emitterDisposed) || void 0 === XV || XV.remove(), this.emitterDisposed = null, this.emitterValue = VV, VV && YV(VV) && (this.emitterDisposed = VV.HJ.add((() => {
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
        return !this.KL && null !== this.emitterValue && this.host.canDraw(this)
      }
      dispose() {
        var VV;
        let XV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this.KL || (this.KL = !0, null === (VV = this.emitterDisposed) || void 0 === VV || VV.remove(), this.emitterDisposed = null, XV && ((0, fV.y)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
      }
      reset() {
        this.liveUntil = -1 / 0, this.alive = !1, this.ring.clear()
      }
      getActiveCount() {
        return this.ring.liveCount(this.time)
      }
      animateIfActive(VV) {
        const XV = this.emitter;
        return !!XV && !(YV(XV) && !XV.isEnabled()) && this.animate(VV)
      }
      animate(VV) {
        if (!this.started) return !1;
        if (!this.isReady()) return this.endIfSpent(), !1;
        const XV = this.updateSpeed * VV;
        let PV;
        return this.manualEmitCount > -1 ? (PV = this.manualEmitCount, this.newPartsExcess = 0, this.manualEmitCount = 0) : (PV = this.emitRate * XV | 0, this.newPartsExcess += this.emitRate * XV - PV), this.newPartsExcess > 1 && (PV += this.newPartsExcess | 0, this.newPartsExcess -= this.newPartsExcess | 0), this.stopped && (PV = 0), this.alive = this.liveUntil > this.time, this.time += XV, this.time - this.epoch > 4096 && (this.ring.shiftTimes(this.time - this.epoch), this.epoch = this.time), PV > 0 && this.spawn(PV), !(this.stopped && !this.alive && this.end()) && (0 === this.manualEmitCount && this.disposeOnStop && (this.stopped = !0), !0)
      }
      endIfSpent() {
        this.started && this.stopped && !this.KL && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
      }
      end() {
        var VV;
        return this.started = !1, null === (VV = this.onAnimationEnd) || void 0 === VV || VV.call(this), !!this.KL || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
      }
      hasLiveParticles() {
        return this.liveUntil > this.time
      }
      drawOffset(VV, XV) {
        VV[XV] = this.anchor[0] + this.shift[0] + this.worldOffset.x, VV[XV + 1] = this.anchor[1] + this.shift[1] + this.worldOffset.y, VV[XV + 2] = this.anchor[2] + this.shift[2] + this.worldOffset.z
      }
      drawTime() {
        return this.time - this.epoch
      }
      fPV(VV, XV) {
        this.emitterValue && YV(this.emitterValue) ? (this.shift[0] -= VV[0], this.shift[1] -= VV[1], this.shift[2] -= VV[2]) : this.worldOffset.set(-XV[0], -XV[1], -XV[2])
      }
      spawn(VV) {
        var XV, PV;
        const fV = this.emitterValue,
          SV = YV(fV) ? fV.getWorldMatrix() : pV.Matrix.TranslationToRef(fV.x, fV.y, fV.z, this.emitterMatrix);
        SV.invertToRef(this.inverseEmitterMatrix);
        const {
          position: gV,
          direction: jV
        } = this.spawned, ZV = this.spawned, cV = this.ring, bV = this.liveUntil <= this.time;
        bV && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, cV.restart());
        const {
          records: kV,
          recordBits: LV
        } = cV, TV = IV.h, wV = null === (XV = this.getColorGradients()) || void 0 === XV ? void 0 : XV[0], nV = wV ? wV.color1 : this.color1, eV = wV ? null !== (PV = wV.color2) && void 0 !== PV ? PV : wV.color1 : this.color2;
        for (let pV = 0; pV < VV; pV++) {
          const VV = cV.freeSlot(this.time);
          if (VV < 0) break;
          const XV = (0, tV.RandomRange)(this.minLifeTime, this.maxLifeTime),
            PV = (0, tV.RandomRange)(this.minEmitPower, this.maxEmitPower);
          this.particleEmitterType.startPositionFunction(SV, gV, ZV, !1), this.particleEmitterType.startDirectionFunction(SV, jV, ZV, !1, this.inverseEmitterMatrix), 0 === PV ? jV.set(0, 0, 0) : jV.scaleInPlace(PV);
          const fV = (0, tV.RandomRange)(this.minSize, this.maxSize);
          bV && 0 === pV && (this.anchor[0] = gV.x, this.anchor[1] = gV.y, this.anchor[2] = gV.z);
          const wV = VV * IV.d;
          kV[wV + TV.position] = gV.x - this.anchor[0] - this.shift[0], kV[wV + TV.position + 1] = gV.y - this.anchor[1] - this.shift[1], kV[wV + TV.position + 2] = gV.z - this.anchor[2] - this.shift[2], kV[wV + TV.time] = this.time - this.epoch, kV[wV + TV.direction] = jV.x, kV[wV + TV.direction + 1] = jV.y, kV[wV + TV.direction + 2] = jV.z, kV[wV + TV.lifeTime] = XV, kV[wV + TV.size] = fV, LV[wV + TV.seed] = 4294967296 * Math.random() >>> 0;
          const sV = Math.random();
          kV[wV + TV.colour] = nV.r + (eV.r - nV.r) * sV, kV[wV + TV.colour + 1] = nV.g + (eV.g - nV.g) * sV, kV[wV + TV.colour + 2] = nV.b + (eV.b - nV.b) * sV, kV[wV + TV.colour + 3] = nV.a + (eV.a - nV.a) * sV;
          const YV = this.time + XV;
          YV > this.liveUntil && (this.liveUntil = YV), cV.written(VV, YV)
        }
      }
    }

    function nV() {}
    const eV = 5;

    function sV(VV, XV) {
      const PV = [];
      let tV = 0;
      for (const pV of VV) pV.isReady() || (tV++, PV.length < eV && PV.push(`${XV} particle system ${pV.name}`));
      return tV > PV.length && PV.push(`${tV-PV.length} more ${XV} particle systems`), PV
    }

    function YV(VV) {
      return void 0 !== VV.position
    }
  },
  55393: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => wV,
      f: () => SV,
      i: () => IV,
      m: () => jV
    });
    var tV = PV(40082),
      pV = PV(41701),
      fV = PV(41695);

    function IV(VV, XV, PV, tV) {
      const pV = fV.t;
      XV.fill(0), VV.gravity.toArray(XV, pV.gravity), VV.colorDead.toArray(XV, pV.colorDead), PV[pV.ramp] = VV.useRampGradients ? 1 : 0;
      const IV = VV.getColorGradients(),
        SV = bV(VV, IV, "colour", tV);
      PV[pV.colorCount] = SV;
      for (let fV = 0; fV < SV; fV++) {
        var gV;
        const VV = IV[kV(IV, fV)];
        XV[pV.colorPositions + fV] = VV.gradient, VV.color1.toArray(XV, pV.color1 + 4 * fV), (null !== (gV = VV.color2) && void 0 !== gV ? gV : VV.color1).toArray(XV, pV.color2 + 4 * fV)
      }
      const jV = VV.getVelocityGradients(),
        ZV = bV(VV, jV, "sw", tV);
      PV[pV.velocityCount] = ZV;
      for (let fV = 0; fV < ZV; fV++) eV(XV, pV.sw + 4 * fV, jV[kV(jV, fV)]);
      const cV = VV.useRampGradients ? VV.getColorRemapGradients() : null,
        LV = bV(VV, cV, "colour remap", tV);
      PV[pV.remapCount] = LV;
      for (let fV = 0; fV < LV; fV++) eV(XV, pV.remap + 4 * fV, cV[kV(cV, fV)])
    }

    function SV() {
      return {
        key: [],
        texels: new Uint8Array(4 * fV.i)
      }
    }
    const gV = [];

    function jV(VV, XV) {
      return ZV(VV, gV), !nV(gV, XV.key) && (XV.key.length = 0, XV.key.push(...gV), XV.key.length > 0 && function(VV, XV) {
        for (let PV = 0; PV < fV.i; PV++) pV.l.GetCurrentGradient(PV / fV.i, VV, ((VV, XV, PV) => {
          tV.Color3.LerpToRef(VV.color, XV.color, PV, cV)
        })), XV[4 * PV] = 255 * cV.r, XV[4 * PV + 1] = 255 * cV.g, XV[4 * PV + 2] = 255 * cV.b, XV[4 * PV + 3] = 255
      }(VV.getRampGradients(), XV.texels), !0)
    }

    function ZV(VV, XV) {
      XV.length = 0;
      const PV = VV.useRampGradients ? VV.getRampGradients() : null;
      if (null !== PV && void 0 !== PV && PV.length) {
        XV.push(PV.length);
        for (const VV of PV) XV.push(VV.gradient, VV.color.r, VV.color.g, VV.color.b)
      }
    }
    const cV = new tV.Color3;

    function bV(VV, XV, PV, tV) {
      return XV ? XV.length > fV.c ? (tV(`particleStops:${PV}`, `GPU particles use the first 2 and last ${fV.c-2} of more than ${fV.c} ${PV} gradient stops (${VV.name})`), fV.c) : XV.length : 0
    }

    function kV(VV, XV) {
      return XV < 2 || VV.length <= fV.c ? XV : VV.length - fV.c + XV
    }
    const LV = new Float32Array(fV.m),
      TV = new Uint32Array(LV.buffer);

    function wV(VV, XV, PV) {
      return IV(VV, LV, TV, PV), XV && nV(TV, XV) ? null : TV.slice()
    }

    function nV(VV, XV) {
      if (VV.length !== XV.length) return !1;
      for (let PV = 0; PV < VV.length; PV++)
        if (VV[PV] !== XV[PV]) return !1;
      return !0
    }

    function eV(VV, XV, PV) {
      var tV;
      VV[XV] = PV.gradient, VV[XV + 1] = PV.factor1, VV[XV + 2] = null !== (tV = PV.factor2) && void 0 !== tV ? tV : PV.factor1
    }
  },
  44253: (VV, XV, PV) => {
    function tV(VV, XV, PV) {
      const tV = XV * XV * 4,
        pV = VV[0].layers,
        fV = pV * (VV.length - 1) + VV[VV.length - 1].layers,
        IV = new Uint8Array(fV * tV);
      VV.forEach(((XV, PV) => {
        const fV = PV + 1 < VV.length ? Math.min(XV.layers, pV) : XV.layers;
        IV.set(new Uint8Array(XV.pixels.buffer, XV.pixels.byteOffset, fV * tV), PV * pV * tV)
      }));
      const SV = Math.max(1, Math.min(fV, PV || fV));
      if (SV === fV) return [{
        pixels: IV,
        layers: fV
      }];
      const gV = [];
      for (let jV = 0; jV < fV; jV += SV) {
        const VV = Math.min(fV, jV + SV);
        gV.push({
          pixels: IV.slice(jV * tV, VV * tV),
          layers: VV - jV
        })
      }
      return gV
    }
    PV.d(XV, {
      b: () => tV,
      e: () => fV
    });
    const pV = new WeakMap;

    function fV(VV, XV, PV) {
      var tV, fV;
      const IV = null !== (tV = pV.get(VV)) && void 0 !== tV ? tV : new Map;
      pV.set(VV, IV);
      const SV = null !== (fV = IV.get(XV[0])) && void 0 !== fV ? fV : [];
      IV.set(XV[0], SV);
      const gV = SV.find((VV => VV.urls.length === XV.length && VV.urls.every(((VV, PV) => VV === XV[PV]))));
      if (gV) return gV.built;
      const jV = {
        urls: [...XV],
        built: PV()
      };
      return SV.push(jV), jV.built.catch((() => {
        SV.splice(SV.indexOf(jV), 1)
      })), jV.built
    }
  },
  41705: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV,
      f: () => pV,
      j: () => gV,
      m: () => cV
    });
    var tV = PV(40077);
    const pV = 0,
      fV = 3,
      IV = 4,
      SV = new Map([
        [pV, tV.b.ALPHA_ONEONE],
        [1, tV.b.ALPHA_COMBINE],
        [2, tV.b.ALPHA_ADD],
        [fV, tV.b.ALPHA_MULTIPLY],
        [-1, tV.b.ALPHA_SUBTRACT]
      ]);

    function gV(VV) {
      var XV;
      return null !== (XV = SV.get(VV)) && void 0 !== XV ? XV : VV
    }
    const jV = [fV, 2],
      ZV = new Map;

    function cV(VV) {
      if (VV === IV) return jV;
      let XV = ZV.get(VV);
      return XV || (XV = [VV], ZV.set(VV, XV)), XV
    }
  },
  55385: (VV, XV, PV) => {
    function tV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const XV = new Set;
      return (PV, tV) => {
        XV.has(PV) || (XV.add(PV), console.warn(VV + tV))
      }
    }
    PV.d(XV, {
      c: () => tV
    })
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);