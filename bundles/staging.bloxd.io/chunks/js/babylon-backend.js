export const id = 0;
export const ids = [0];
export const modules = {
  45838: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      CapeMaterialPlugin: () => YN,
      HueTintMaterialPlugin: () => gN,
      LifeformMaterialPlugin: () => JN,
      OverlayMaterialPlugin: () => iN
    });
    var tN = eN(45842),
      ON = eN(42226);
    class VN extends((0, tN.h)(ON.b)) {}(0, tN.l)(ON.b, VN);
    var uN = eN(41509);
    class KN extends((0, tN.h)(uN.f)) {}(0, tN.l)(uN.f, KN);
    var HN = eN(42061);
    class FN extends((0, tN.h)(HN.f)) {}(0, tN.l)(HN.f, FN);
    var fN = eN(41533),
      rN = eN(45038),
      dN = eN(41524);
    class LN extends((0, tN.h)(dN.f)) {
      constructor(NN, nN, eN) {
        super(NN, nN, eN), (0, fN.f)(NN)
      }
      dispose(NN) {
        (0, fN.h)(this._material), super.dispose(NN)
      }
    }(0, tN.l)(dN.f, LN), (0, dN.i)({
      disableUnusedSpecularTerm: tN.e,
      isLightingDisabled: NN => NN instanceof rN.StandardMaterial && NN.disableLighting
    });
    var BN = eN(43003);
    class jN extends((0, tN.h)(BN.d)) {}(0, tN.l)(BN.d, jN);
    var TN = eN(43104),
      hN = eN(41373),
      RN = eN(42329),
      XN = eN(41516);
    class YN extends((0, tN.h)(TN.d)) {}(0, tN.l)(TN.d, YN);
    class gN extends((0, tN.h)(hN.e)) {}(0, tN.l)(hN.e, gN);
    class JN extends((0, tN.h)(RN.l)) {}(0, tN.l)(RN.l, JN);
    class iN extends((0, tN.h)(XN.e)) {}(0, tN.l)(XN.e, iN)
  },
  57796: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      addBabylonLights: () => sn,
      createSceneParticleSystem: () => Mn,
      default: () => pn
    });
    var tN = eN(57798),
      ON = (eN(44759), eN(45836), eN(45240), eN(57809)),
      VN = eN(41361),
      uN = eN(41252),
      KN = eN(57814),
      HN = eN(57816),
      FN = eN(41437),
      fN = (eN(45842), eN(57827)),
      rN = eN(57819),
      dN = eN(43040),
      LN = eN(57836),
      BN = eN(44633),
      jN = eN(43026);
    const TN = "gpuParticles",
      hN = "gpuParticlesSummed",
      RN = jN.t,
      XN = NN => NN / 4,
      YN = (NN, nN, eN, tN) => Array.from({
        length: nN
      }, ((ON, VN) => `(${((NN,nN,eN)=>0===nN?`${NN} < 1`:nN===eN-1?`${NN} >= ${nN}`:`${NN} == ${nN}`)(NN,VN,nN)} ? ${eN(VN)} : ${tN})`)).join("\n\t\t+ "),
      gN = (NN, nN, eN) => `vec4 ${NN}(int i) {\n\treturn ${YN("i",eN,(NN=>`gpuParticleSystem[${nN+NN}]`),"vec4(0.0)")};\n}\n`,
      JN = `\n${gN("colorPositionsAt",XN(RN.colorPositions),jN.b/4)}\n${gN("color1At",XN(RN.color1),jN.b)}\n${gN("color2At",XN(RN.color2),jN.b)}\n${gN("velocityAt",XN(RN.oT),jN.b)}\n${gN("remapStopAt",XN(RN.remap),jN.b)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${YN("j",4,(NN=>`v[${NN}]`),"0.0")};\n}\n`,
      iN = (NN, nN, eN, tN) => NN ? `${eN}(${tN})` : `gpuParticleSystem[${nN} + ${tN}]`,
      wN = NN => `gpuParticleSystem[${NN>>2}].${"xyzw"[3&NN]}`,
      ZN = NN => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${jN.b}\n#define COLOR_POSITIONS ${XN(RN.colorPositions)}\n#define COLOR1 ${XN(RN.color1)}\n#define COLOR2 ${XN(RN.color2)}\n#define VELOCITY ${XN(RN.oT)}\n#define REMAP ${XN(RN.remap)}\n#define RECORDS_PER_ROW ${jN.k}\n\nuniform mat4 gpuParticleView;\nuniform mat4 gpuParticleProjection;\nuniform vec4 gpuParticleSystem[${jN.n/4}];\n// The records' frame offset and the system's clock; the slot drawn first (the oldest) and the slots in use.\nuniform vec4 gpuParticleFrame;\nuniform vec2 gpuParticleRange;\nuniform usampler2D gpuParticleRecords;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvec3 gravity() { return vec3(${wN(RN.gravity)}, ${wN(RN.gravity+1)}, ${wN(RN.gravity+2)}); }\nint colorCount() { return int(${wN(RN.colorCount)}); }\nvec4 colorDead() { return gpuParticleSystem[${XN(RN.colorDead)}]; }\nint velocityCount() { return int(${wN(RN.velocityCount)}); }\nint remapCount() { return int(${wN(RN.remapCount)}); }\n${NN?JN:""}\nuint hash(uint v) {\n\tuint state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tuint top = state >> 28u;\n\tuint bits0 = state >> 4u;\n\tuint bits1 = (top & 1u) != 0u ? bits0 >> 1u : bits0;\n\tuint bits2 = (top & 2u) != 0u ? bits1 >> 2u : bits1;\n\tuint bits3 = (top & 4u) != 0u ? bits2 >> 4u : bits2;\n\tuint word = (((top & 8u) != 0u ? bits3 >> 8u : bits3) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfloat random(uint seed, int stop) {\n\treturn float(hash(seed ^ (uint(stop) * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfloat colourPosition(int i) {\n\treturn ${NN?"componentAt(colorPositionsAt(i / 4), i % 4)":"gpuParticleSystem[COLOR_POSITIONS + i / 4][i % 4]"};\n}\n\nvec4 stopColour(int i, uint seed) {\n\treturn mix(${iN(NN,"COLOR1","color1At","i")}, ${iN(NN,"COLOR2","color2At","i")}, random(seed, i));\n}\n\nfloat velocityFactor(int i, uint seed) {\n\tvec4 stop = ${iN(NN,"VELOCITY","velocityAt","i")};\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\nvec4 colourAt(vec4 colour0, float age, float ratio, uint seed) {\n\tint n = colorCount();\n\tvec4 colour;\n\tif (n == 0) {\n\t\tcolour = mix(colour0, colorDead(), ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0, seed);\n\t} else if (ratio < colourPosition(0)) {\n\t\tcolour = stopColour(min(1, n - 1), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1, seed);\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tfloat a = colourPosition(i);\n\t\t\tfloat b = colourPosition(i + 1);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tfloat scale = b > a ? (ratio - a) / (b - a) : 0.0;\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\nvec3 travel(float alpha, float beta, vec3 d, vec3 g, float s0, float s1) {\n\tfloat ds = s1 - s0;\n\tfloat ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tfloat ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\nvec3 displacement(vec3 d, float age, float life, uint seed) {\n\tvec3 g = gravity();\n\tint n = velocityCount();\n\tif (n == 0) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvec3 total = vec3(0.0);\n\tfloat beforeFirst = min(age, gpuParticleSystem[VELOCITY].x * life);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1, n - 1), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (int i = 0; i + 1 < n; i++) {\n\t\tfloat a = ${iN(NN,"VELOCITY","velocityAt","i")}.x * life;\n\t\tfloat b = ${iN(NN,"VELOCITY","velocityAt","i + 1")}.x * life;\n\t\tfloat lo = max(a, 0.0);\n\t\tfloat hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tfloat fa = velocityFactor(i, seed);\n\t\t\tfloat beta = (velocityFactor(i + 1, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tfloat afterLast = max(${iN(NN,"VELOCITY","velocityAt","n - 1")}.x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\nvec4 remapAt(float age, float ratio) {\n\tint n = remapCount();\n\tif (n == 0 || age == 0.0) {\n\t\treturn vec4(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvec2 stop = ${iN(NN,"REMAP","remapStopAt","n - 1")}.yz;\n\tif (ratio < gpuParticleSystem[REMAP].x) {\n\t\tstop = gpuParticleSystem[REMAP].yz;\n\t} else {\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tvec4 a = ${iN(NN,"REMAP","remapStopAt","i")};\n\t\t\tvec4 b = ${iN(NN,"REMAP","remapStopAt","i + 1")};\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, b.x > a.x ? (ratio - a.x) / (b.x - a.x) : 0.0);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\nvoid main(void) {\n\t// No division by a variable: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 is suspected of dividing by a uniform wrongly\n\tint count = int(gpuParticleRange.y);\n\tint unwrapped = int(gpuParticleRange.x) + gl_InstanceID;\n\t// One wrap, as start < count and the draw's instances are count (gpuParticleRing.ts)\n\tint slot = unwrapped >= count ? unwrapped - count : unwrapped;\n\tivec2 at = ivec2((slot % RECORDS_PER_ROW) * 4, slot / RECORDS_PER_ROW);\n\tvec4 spawn = uintBitsToFloat(texelFetch(gpuParticleRecords, at, 0));\n\tvec4 velocity = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(1, 0), 0));\n\tuvec4 sizeSeed = texelFetch(gpuParticleRecords, at + ivec2(2, 0), 0);\n\tvec4 colour0 = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(3, 0), 0));\n\tfloat age = gpuParticleFrame.w - spawn.w;\n\tfloat life = velocity.w;\n\t// The strip's corners: (0, 0), (1, 0), (0, 1), (1, 1).\n\tvec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));\n\tvUV = corner;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tgl_Position = vec4(0.0, 0.0, 2.0, 1.0);\n\t\tvColor = vec4(0.0);\n\t\tvRemap = vec4(0.0, 1.0, 0.0, 1.0);\n\t\treturn;\n\t}\n\tfloat ratio = age / life;\n\tuint seed = sizeSeed.y;\n\tvec3 centre = gpuParticleFrame.xyz + spawn.xyz + displacement(velocity.xyz, age, life, seed);\n\t// particles.vertex's billboard: the corner offset in view space.\n\tvec3 viewPos = (gpuParticleView * vec4(centre, 1.0)).xyz + vec3((corner - 0.5) * uintBitsToFloat(sizeSeed.x), 0.0);\n\tgl_Position = gpuParticleProjection * vec4(viewPos, 1.0);\n\tvColor = colourAt(colour0, age, ratio, seed);\n\tvRemap = remapAt(age, ratio);\n}\n`,
      bN = "\nprecision highp float;\n\nuniform sampler2D gpuParticleTexture;\nuniform sampler2D gpuParticleRampTexture;\nuniform float gpuParticleRamp;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvoid main(void) {\n\tvec4 textureColour = texture2D(gpuParticleTexture, vUV);\n\tvec4 colour = textureColour * vColor;\n\tif (gpuParticleRamp != 0.0) {\n\t\tfloat alpha = colour.a;\n\t\tfloat index = clamp((alpha - vRemap.x) / vRemap.y, 0.0, 1.0);\n\t\tvec4 rampColour = texture2D(gpuParticleRampTexture, vec2(1.0 - index, 0.0));\n\t\tcolour = vec4(colour.rgb * rampColour.rgb, clamp((alpha * rampColour.a - vRemap.z) / vRemap.w, 0.0, 1.0));\n\t}\n#ifdef MULTIPLY_PASS\n\t// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\n\tfloat sourceAlpha = vColor.a * textureColour.a;\n\tcolour.rgb = colour.rgb * sourceAlpha + vec3(1.0 - sourceAlpha);\n#endif\n\tgl_FragColor = colour;\n}\n";
    BN.d.ShadersStore[`${TN}VertexShader`] = ZN(!1), BN.d.ShadersStore[`${TN}PixelShader`] = bN, BN.d.ShadersStore[`${hN}VertexShader`] = ZN(!0), BN.d.ShadersStore[`${hN}PixelShader`] = bN;
    const GN = ["gpuParticleView", "gpuParticleProjection", "gpuParticleSystem", "gpuParticleFrame", "gpuParticleRange", "gpuParticleRamp"],
      sN = ["gpuParticleTexture", "gpuParticleRampTexture", "gpuParticleRecords"];
    var cN = eN(43019),
      oN = eN(57842);
    class yN extends cN.e {
      constructor(NN, nN, eN, tN) {
        super(NN, nN, eN), this.renderer = eN, this.VT = tN, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(jN.n), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.rampTexels = (0, oN.g)(), this.engine = void 0, this.animatedFrame = -1, this.uploadSlots = (NN, nN) => {
          const {
            engine: eN
          } = this, tN = eN._gl;
          eN._bindTextureDirectly(tN.TEXTURE_2D, this.records, !0), eN._unpackFlipY(!1);
          const ON = this.ring.recordBits;
          for (let VN = NN; VN < nN;) {
            const NN = Math.floor(VN / jN.k),
              eN = Math.min(nN, (NN + 1) * jN.k);
            tN.texSubImage2D(tN.TEXTURE_2D, 0, VN % jN.k * 4, NN, 4 * (eN - VN), 1, tN.RGBA_INTEGER, tN.UNSIGNED_INT, ON, VN * jN.f), VN = eN
          }
          eN._bindTextureDirectly(tN.TEXTURE_2D, null)
        }, this.id = NN;
        const ON = tN.zB();
        this.engine = ON;
        const VN = Math.max(1, nN),
          uN = Math.min(VN, jN.k);
        this.records = ON.createRawTexture(null, 4 * uN, Math.ceil(VN / uN), fN.b.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, fN.b.TEXTURE_NEAREST_SAMPLINGMODE, null, fN.b.TEXTURETYPE_UNSIGNED_INTEGER)
      }
      animate() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.VT.getAnimationRatio() || 1;
        const nN = this.VT.getFrameId();
        if (nN === this.animatedFrame) return !1;
        const eN = super.animate(NN);
        return eN && (this.animatedFrame = nN, this.ring.takeUploads(this.uploadSlots)), eN
      }
      render() {
        return this.renderer.render(this)
      }
      rebuild() {}
      clone() {
        return null
      }
      prepareDraw(NN) {
        (0, oN.j)(this, this.uniforms, this.uniformBits, NN);
        for (const eN of jN.r) this.uniforms[eN] = this.uniformBits[eN];
        var nN;
        (0, oN.k)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (nN = this.ramp) || void 0 === nN || nN.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = rN.b.CreateRGBATexture(this.rampTexels.texels, jN.i, 1, this.VT, !1, !1, fN.b.TEXTURE_NEAREST_SAMPLINGMODE))
      }
      releaseGl() {
        var NN;
        this.records.dispose(), null === (NN = this.ramp) || void 0 === NN || NN.dispose(), this.ramp = null
      }
    }
    const CN = "the context was lost before the programs linked";
    class MN {
      constructor(NN, nN) {
        this.VT = NN, this.reportFailure = nN, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = TN, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32Array(4), this.warnOnce = (0, LN.b)(), this.engine = NN.zB(), this.whiteRamp = rN.b.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, NN, !1, !1, fN.b.TEXTURE_NEAREST_SAMPLINGMODE);
        const eN = this.linkPair(TN),
          tN = null !== eN && eN !== CN ? this.linkPair(hN) : eN;
        null === tN && null !== eN ? (console.warn(`GPU particles link their fallback here: ${eN}`), this.reportFailure(eN, !0)) : null !== tN && this.fail(tN === CN ? CN : null !== eN && void 0 !== eN ? eN : tN)
      }
      e_(NN, nN) {
        const eN = jN.k * this.engine.getCaps().maxTextureSize;
        nN > eN && this.warnOnce(`capacity:${NN}`, `particle system ${NN} holds ${eN} particles, not ${nN}: its records texture's limit`);
        const tN = new yN(NN, Math.min(nN, eN), this, this.VT);
        return this.VT.addParticleSystem(tN), tN
      }
      canDraw(NN) {
        var nN, eN;
        if (this.failed || null === (nN = NN.texture) || void 0 === nN || null === (eN = nN.mirror) || void 0 === eN || !eN.isReady()) return !1;
        for (const tN of (0, dN.j)(NN.blendMode))
          if (!this.effectFor(tN).isReady()) return !1;
        return !0
      }
      disposeStopped(NN) {
        this.VT._toBeDisposed.push(NN)
      }
      remove(NN) {
        this.VT.removeParticleSystem(NN), NN.releaseGl()
      }
      render(NN) {
        var nN;
        if (!NN.isReady() || !NN.hasLiveParticles()) return 0;
        const {
          engine: eN,
          VT: tN,
          frame: ON
        } = this;
        NN.prepareDraw(this.warnOnce), NN.drawOffset(ON, 0), ON[3] = NN.drawTime();
        const VN = NN.ring.drawStart(),
          uN = NN.ring.drawCount(),
          KN = null !== (nN = NN.ramp) && void 0 !== nN ? nN : this.whiteRamp;
        eN.setState(!1);
        for (const HN of (0, dN.j)(NN.blendMode)) {
          const nN = this.effectFor(HN);
          eN.enableEffect(nN), nN.setTexture("gpuParticleTexture", NN.texture.mirror), nN.setTexture("gpuParticleRampTexture", KN), nN._bindTexture("gpuParticleRecords", NN.records), nN.setMatrix("gpuParticleView", tN.getViewMatrix()), nN.setMatrix("gpuParticleProjection", tN.getProjectionMatrix()), nN.setFloatArray4("gpuParticleSystem", NN.uniforms), nN.setFloat4("gpuParticleFrame", ON[0], ON[1], ON[2], ON[3]), nN.setFloat2("gpuParticleRange", VN, uN), nN.setFloat("gpuParticleRamp", NN.uniforms[jN.t.ramp]), eN.bindBuffers(this.vertexBuffers, null, nN), eN.setAlphaMode((0, dN.f)(HN)), eN.drawArraysType(fN.b.MATERIAL_TriangleStripDrawMode, 0, 4, uN), nN._bindTexture("gpuParticleRecords", null)
        }
        return eN.setAlphaMode(fN.b.ALPHA_DISABLE), uN
      }
      linkPair(NN) {
        this.shader = NN, this.pairFailure = null, this.linkingPair = !0;
        try {
          return this.effect = this.createEffect(NN, ""), this.multiplyEffect = this.createEffect(NN, "#define MULTIPLY_PASS"), this.awaitLink(this.effect), this.awaitLink(this.multiplyEffect), this.pairFailure
        } finally {
          this.linkingPair = !1
        }
      }
      awaitLink(NN) {
        const nN = NN.getPipelineContext(),
          eN = this.gl();
        eN && null === this.pairFailure && (!nN || nN.isParallelCompiled && !nN.program ? this.warnOnce("asyncProgram", "GPU particles: Babylon made a particle program asynchronously, so a failed link shows only after the first systems are made") : nN.isParallelCompiled && nN.program && (eN.getProgramParameter(nN.program, eN.LINK_STATUS) || this.programFailed(function(NN, nN, eN) {
          if (NN.isContextLost()) return CN;
          for (const [tN, ON] of [
              ["VERTEX SHADER", nN.vertexShader],
              ["FRAGMENT SHADER", nN.fragmentShader]
            ]) {
            const nN = ON && !NN.getShaderParameter(ON, NN.COMPILE_STATUS) ? NN.getShaderInfoLog(ON) : null;
            if (nN) return `${tN} ${nN}`
          }
          return NN.getProgramInfoLog(eN) || "a program did not link"
        }(eN, nN, nN.program))))
      }
      gl() {
        return this.engine._gl
      }
      effectFor(NN) {
        return NN === dN.c ? this.multiplyEffect : this.effect
      }
      createEffect(NN, nN) {
        return this.engine.createEffect(NN, [], GN, sN, nN, void 0, void 0, ((nN, eN) => {
          var tN;
          NN === this.shader && this.programFailed(null !== (tN = this.gl()) && void 0 !== tN && tN.isContextLost() ? CN : function(NN) {
            const nN = NN.split("\n    at ")[0];
            return /^\S*@\S*:\d+:\d+/.test(nN) ? "a program failed, its log not in this browser's stack" : nN.replace(/^Error: /, "")
          }(eN))
        }))
      }
      programFailed(NN) {
        this.linkingPair ? this.pairFailure ??= NN : this.fail(NN)
      }
      fail(NN) {
        if (!this.failed) {
          this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${NN}`), this.reportFailure(NN, !1);
          for (const NN of this.VT.Sy.slice()) NN instanceof yN && NN.disposeOnStop && NN.dispose()
        }
      }
    }
    var DN = eN(44605);
    class pN extends DN.b {
      createEffect() {
        const NN = super.createEffect(...arguments);
        return IN(NN), vN.has(NN) || (vN.add(NN), NN.onCompileObservable.add((() => {
          IN(NN)
        }))), NN
      }
    }
    const vN = new WeakSet;

    function IN(NN) {
      NN._vertexSourceCodeBeforeMigration = "", NN._fragmentSourceCodeBeforeMigration = ""
    }
    var SN = eN(44976),
      kN = eN(45829),
      UN = eN(44732),
      QN = eN(44935),
      lN = eN(44930),
      xN = eN(44862),
      aN = eN(45889),
      PN = eN(41703),
      EN = eN(57847),
      mN = eN(57850),
      WN = eN(57859),
      zN = eN(44880),
      qN = eN(5390),
      AN = eN(41582),
      Nn = eN(45091),
      nn = eN(41654),
      en = eN(41605);

    function tn(NN) {
      if (NN.visibility < 1 || !NN.isVisible || !NN.isEnabled() || NN.metadata[en.f] || !NN.isReady()) return !0;
      const nN = NN.vy;
      if (!nN || 0 === nN.length) return !0;
      for (let eN = 0; eN < nN.length; eN++) {
        const tN = nN[eN],
          ON = tN.ej();
        if (!ON || !ON.isReadyForSubMesh(NN, tN, !1)) return !0
      }
      return !1
    }
    class On {
      constructor(NN, nN) {
        this.Qd = NN, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, nN.onBeforeActiveMeshesEvaluationObservable.add((() => {
          this.armed = !0
        }))
      }
      cr(NN) {
        var nN;
        const eN = this.armed;
        if (this.armed = !1, this.vis = null, !eN) return !1;
        this.culled = 0;
        const {
          Qd: tN
        } = this, ON = null === (nN = tN.lG) || void 0 === nN ? void 0 : nN.visibility;
        if (!ON || !NN || tN.Ir.Rj) return !1;
        if (!(tN.ar.bFN[0] >= nn.g)) return !1;
        const VN = NN.getProjectionMatrix().m;
        if (0 !== VN[15]) return !1;
        const uN = tN.KL,
          KN = NN.globalPosition,
          HN = this.eye;
        return HN[0] = KN.x + uN[0], HN[1] = KN.y + uN[1], HN[2] = KN.z + uN[2], !!ON.eyeClear(HN[0], HN[1], HN[2], NN.minZ, VN, tN.ar) && (this.vis = ON, this.passable.clear(), this.count = 0, !0)
      }
      see(NN, nN) {
        const eN = this.count++;
        if (eN === this.cellSlots.length) {
          const NN = new Int32Array(2 * eN);
          NN.set(this.cellSlots), this.cellSlots = NN
        }
        this.cellSlots[eN] = nN, this.meshes[eN] = NN
      }
      seeThrough(NN) {
        this.passable.add(NN)
      }
      finish(NN, nN) {
        const {
          vis: eN,
          eye: tN,
          meshes: ON,
          count: VN,
          cellSlots: uN
        } = this, {
          ar: KN
        } = this.Qd, [HN, FN] = KN.bFN, fN = null !== eN && eN.update(tN[0], tN[1], tN[2], KN.sr, HN, FN, this.passable);
        let rN = 0;
        for (let dN = 0; dN < VN; dN++) {
          const tN = ON[dN];
          if (fN) {
            const NN = 3 * uN[dN];
            if (NN >= 0 && !eN.isDrawn(nN[NN], nN[NN + 1], nN[NN + 2])) {
              rN++;
              continue
            }
          }
          zN.e.prototype.push.call(NN, tN)
        }
        ON.fill(null, 0, VN), this.count = 0, this.vis = null, this.culled = rN
      }
    }
    var Vn = eN(41644),
      un = eN(41592),
      Kn = eN(45063),
      Hn = eN(57866),
      Fn = eN(45069),
      fn = eN(44993);
    let rn = 1;
    const dn = new WeakSet;

    function Ln() {
      return rn
    }

    function Bn() {
      rn = rn >= 1073741823 ? 1 : rn + 1
    }

    function jn(NN) {
      const nN = NN.metadata;
      if (!nN || !0 !== nN[AN.q]) return;
      const eN = nN[AN.t],
        tN = null === eN || void 0 === eN ? void 0 : eN._noaStamps;
      if (!eN || !tN) return;
      const ON = eN.entries.indexOf(NN);
      ON >= 0 && (tN[ON] = 0)
    }

    function Tn(NN) {
      const nN = NN.vy;
      for (let eN = 0; eN < nN.length; eN++) {
        const NN = nN[eN].ej();
        if (NN && !NN.isFrozen) return !1
      }
      for (let eN = 0; eN < nN.length; eN++) {
        const NN = nN[eN].ej();
        NN && dn.add(NN)
      }
      return !0
    }
    let hn = !1;
    const Rn = new WeakSet;

    function Xn(NN, nN) {
      const eN = NN[nN];
      if ("function" !== typeof eN) throw new Error(`terrainDrawState: Babylon has no ${nN} to hook`);
      return eN
    }

    function Yn(NN, nN, eN, tN, ON) {
      const VN = eN.ar.sr,
        uN = new Map;
      let KN = 0;
      const HN = new On(eN, NN),
        FN = new Vn.c(VN, NN.zB());
      ! function(NN) {
        if (Rn.has(NN) || (Rn.add(NN), NN.onContextLostObservable.add(Bn), NN.WB.add(Bn)), hn) return;
        hn = !0;
        const nN = Hn.d.prototype,
          eN = Xn(nN, "_markSubMeshesAsDirty");
        Object.assign(nN, {
          _markSubMeshesAsDirty(NN) {
            eN.call(this, NN), jn(this)
          }
        });
        const tN = Xn(fn.e.prototype, "_syncParentEnabledState");
        Object.assign(fn.e.prototype, {
          _syncParentEnabledState() {
            tN.call(this), jn(this)
          }
        });
        const ON = Xn(Fn.d.prototype, "resetDrawCache");
        Fn.d.prototype.resetDrawCache = function(NN, nN) {
          ON.call(this, NN, nN), jn(this.getMesh())
        };
        const VN = Kn.c.prototype,
          uN = Xn(VN, "markDirty");
        VN.markDirty = function(NN) {
          uN.call(this, NN), dn.has(this) && Bn()
        };
        const KN = Xn(VN, "_markAllSubMeshesAsDirty");
        Object.assign(VN, {
          _markAllSubMeshesAsDirty(NN) {
            KN.call(this, NN), dn.has(this) && Bn()
          }
        })
      }(NN.zB());
      let fN = new Float64Array(384),
        rN = new Int32Array(64),
        dN = new Uint8Array(64),
        LN = new Float64Array(64),
        BN = new Int32Array(192),
        jN = 0;
      const TN = [],
        hN = new Float64Array(24),
        RN = () => {
          const NN = TN.pop();
          return void 0 !== NN ? (rN[NN] = 0, NN) : (jN === rN.length && (fN = gn(fN, new Float64Array(2 * fN.length)), rN = gn(rN, new Int32Array(2 * rN.length)), dN = gn(dN, new Uint8Array(2 * dN.length)), LN = gn(LN, new Float64Array(2 * LN.length)), BN = gn(BN, new Int32Array(2 * BN.length))), jN++)
        },
        XN = NN => {
          const nN = 6 * NN._noaSlot,
            eN = NN.MFN[0],
            tN = NN.MFN[1];
          fN[nN] = eN.x, fN[nN + 1] = eN.y, fN[nN + 2] = eN.z, fN[nN + 3] = tN.x, fN[nN + 4] = tN.y, fN[nN + 5] = tN.z
        },
        YN = (NN, nN, eN) => {
          if (!eN) return HN.see(NN, -1), !1;
          const tN = tn(NN);
          return tN && HN.seeThrough(LN[nN]), HN.see(NN, nN), !tN
        };
      let gN = -1;
      return NN.getActiveMeshCandidates = () => {
        const eN = NN.frustumPlanes,
          tN = nN._selectionContent;
        tN.reset(), (eN => {
          const tN = NN.frustumPlanes;
          KN = KN + 1 | 0 || 1;
          const ON = nN.blocks,
            VN = HN.cr(NN.activeCamera),
            uN = VN && !0;
          if (uN) {
            const nN = NN.zB().currentRenderPassId;
            nN !== gN && (gN = nN, Bn())
          }
          const FN = Ln(),
            LN = uN && !1;
          ON.length > 0 && function(NN, nN) {
            for (let eN = 0; eN < 6; eN++) {
              const tN = NN[eN],
                ON = tN.normal;
              nN[4 * eN] = ON.x, nN[4 * eN + 1] = ON.y, nN[4 * eN + 2] = ON.z, nN[4 * eN + 3] = tN.d
            }
          }(tN, hN);
          const jN = fN,
            TN = rN,
            RN = dN;
          for (let NN = 0; NN < ON.length; NN++) {
            const nN = ON[NN];
            if (!Nn.c.IsInFrustum(nN.MFN, tN)) continue;
            const fN = nN.entries;
            {
              const NN = nN._noaSlots,
                tN = nN._noaStamps,
                ON = nN._noaTerrain;
              for (let nN = 0; nN < fN.length; nN++) {
                const rN = NN[nN];
                if (TN[rN] !== KN && (TN[rN] = KN, RN[rN] = Jn(jN, 6 * rN, hN) ? 1 : 0), 0 === RN[rN]) continue;
                const dN = fN[nN];
                if (uN && tN[nN] === FN) LN && 1 === ON[nN] && tn(dN) && 0, HN.see(dN, 1 === ON[nN] ? rN : -1);
                else if (uN) {
                  tN[nN] = FN;
                  const NN = !0 === dN.metadata[un.k];
                  ON[nN] = NN ? 1 : 0;
                  const eN = YN(dN, rN, NN);
                  !NN || eN && Tn(dN) || (tN[nN] = 0)
                } else VN ? YN(dN, rN, !0 === dN.metadata[un.k]) : zN.e.prototype.push.call(eN, dN)
              }
              continue
            }
          }
          VN && HN.finish(eN, BN)
        })(tN), FN.apply(tN, NN.activeCamera);
        const VN = nN.CFN;
        for (let NN = 0; NN < VN.length; NN++) {
          const nN = VN[NN];
          nN.isEnabled() && zN.e.prototype.push.call(tN, nN)
        }
        return ON(tN, eN), tN
      }, {
        DFN: () => HN.culled,
        auN: (NN, nN) => {
          const ON = Math.floor(nN[0] / VN),
            KN = Math.floor(nN[1] / VN),
            HN = Math.floor(nN[2] / VN),
            FN = `${ON}|${KN}|${HN}`;
          let fN = uN.get(FN);
          if (!fN) {
            const NN = [0, 0, 0];
            eN.vON([ON * VN - 1, KN * VN - 1, HN * VN - 1], null, NN), fN = Object.assign(tN(NN, VN + 2), {
              pFN: FN,
              vFN: 0,
              _selectionId: 0,
              _inFrustum: !1,
              _noaSlot: RN()
            }), XN(fN), LN[fN._noaSlot] = (0, qN.f)(ON, KN, HN), BN[3 * fN._noaSlot] = ON, BN[3 * fN._noaSlot + 1] = KN, BN[3 * fN._noaSlot + 2] = HN, uN.set(FN, fN)
          }
          fN.vFN++, NN.metadata[AN.u] = fN
        },
        Qq: NN => {
          const nN = NN.metadata[AN.u];
          nN && (nN.vFN--, nN.vFN <= 0 && (uN.delete(nN.pFN), TN.push(nN._noaSlot)), NN.metadata[AN.u] = null)
        },
        yFN: (NN, nN) => {
          const eN = NN,
            tN = nN.metadata[AN.u];
          (eN._noaSlots ??= []).push(tN._noaSlot), (eN._noaStamps ??= []).push(0), (eN._noaTerrain ??= []).push(0), eN.entries.push(nN)
        },
        removeEntry: (NN, nN) => {
          const eN = NN,
            tN = eN.entries,
            ON = tN.indexOf(nN);
          if (ON < 0) return;
          const VN = eN._noaSlots,
            uN = eN._noaStamps,
            KN = eN._noaTerrain,
            HN = tN.length - 1;
          tN[ON] = tN[HN], VN[ON] = VN[HN], uN[ON] = uN[HN], KN[ON] = KN[HN], tN.pop(), VN.pop(), uN.pop(), KN.pop()
        },
        htN: NN => {
          for (const nN of uN.values()) {
            nN.ZFN.IFN(NN), nN.wFN.IFN(NN);
            for (const eN of nN.MFN) eN.IFN(NN);
            XN(nN)
          }
        }
      }
    }

    function gn(NN, nN) {
      return nN.set(NN), nN
    }

    function Jn(NN, nN, eN) {
      const tN = NN[nN],
        ON = NN[nN + 1],
        VN = NN[nN + 2],
        uN = NN[nN + 3],
        KN = NN[nN + 4],
        HN = NN[nN + 5];
      for (let FN = 0; FN < 24; FN += 4) {
        const NN = eN[FN],
          nN = eN[FN + 1],
          fN = eN[FN + 2];
        if (!(NN * (NN >= 0 ? uN : tN) + nN * (nN >= 0 ? KN : ON) + fN * (fN >= 0 ? HN : VN) + eN[FN + 3] >= 0)) return !1
      }
      return !0
    }
    var wn = eN(41972);
    class Zn {
      constructor(NN, nN) {
        var eN = NN.VT;
        eN.YuN(new WN.b(eN));
        var tN = new EN.c(HN);
        eN.UFN = tN, tN.blocks = [];
        var ON, VN = {},
          KN = [];
        this.textPlanes = KN, this.DFN = () => ON.DFN(), this.htN = NN => {
          fN(tN, NN), ON.htN(NN)
        }, this.auN = (nN, eN, uN) => {
          if (!nN.metadata) throw new Error("Mesh should have mesh.metadata property");
          if (!nN.metadata[AN.t] && !nN.metadata[AN.p]) {
            if (!eN) {
              var HN = tN.CFN;
              if (nN.metadata[AN.A] && !nN.parent) {
                HN = KN;
                var fN = nN.L_().xFN;
                nN.metadata[AN.B] = fN.center.length() + fN.radius, nN.qB = !0
              }
              return HN.push(nN), nN.metadata[AN.i] = HN, void(nN.metadata[AN.p] = !0)
            }
            var dN = Math.floor(uN[0] / FN),
              LN = Math.floor(uN[1] / FN),
              BN = Math.floor(uN[2] / FN),
              jN = dN + "|" + LN + "|" + BN,
              TN = VN[jN];
            if (!TN) {
              var hN = [dN * FN, LN * FN, BN * FN],
                RN = [0, 0, 0];
              NN.Qd.vON(hN, null, RN), TN = rN(RN, FN), tN.blocks.push(TN), VN[jN] = TN, TN.pFN = jN
            }
            ON.auN(nN, uN), ON.yFN(TN, nN), TN.vFN = (TN.vFN || 0) + 1, nN.metadata[AN.t] = TN, nN.metadata[AN.q] = !0, nN.qB = !0
          }
        }, this.Qq = NN => {
          if (NN.metadata) {
            NN.metadata[AN.p] && ((0, qN.k)(NN.metadata[AN.i], NN), NN.metadata[AN.p] = !1), NN.metadata[AN.i] === KN && (NN.qB = !1), NN.metadata[AN.i] = void 0, NN.metadata[AN.B] = void 0;
            var nN = NN.metadata[AN.t];
            nN && nN.entries && (NN.metadata[AN.q] && ON.removeEntry(nN, NN), nN.vFN--, nN.vFN <= 0 && (delete VN[nN.pFN], (0, qN.k)(tN.blocks, nN))), ON.Qq(NN), NN.metadata[AN.t] = null, NN.metadata[AN.q] = !1
          }
        }, this.qeN = function(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (NN.metadata[AN.t]) {
            if (NN.metadata[AN.q] === nN) return;
            var eN = NN.metadata[AN.t];
            eN && eN.entries && (nN ? ON.yFN(eN, NN) : ON.removeEntry(eN, NN)), NN.metadata[AN.q] = nN
          } else {
            if (NN.metadata[AN.p] === nN) return;
            var VN = NN.metadata[AN.i] || tN.CFN;
            nN ? VN.push(NN) : (0, qN.k)(VN, NN), NN.metadata[AN.p] = nN
          }
        };
        var HN = () => {},
          FN = nN * NN.Qd.ar.sr,
          fN = (NN, nN) => {
            NN.blocks.forEach((NN => {
              NN.ZFN.IFN(nN), NN.wFN.IFN(nN), NN.MFN.forEach((NN => NN.IFN(nN))), NN.blocks && fN(NN, nN)
            }))
          },
          rN = (NN, nN) => {
            var eN = new uN.AB(NN[0], NN[1], NN[2]),
              tN = new uN.AB(NN[0] + nN, NN[1] + nN, NN[2] + nN);
            return new mN.c(eN, tN, void 0, void 0, void 0, HN)
          };
        ON = Yn(eN, tN, NN.Qd, rN, ((NN, nN) => {
          for (var eN = 0; eN < KN.length; eN++) {
            var tN = KN[eN];
            tN.isEnabled(!1) && ((0, wn.b)(tN, nN) && zN.e.prototype.push.call(NN, tN))
          }
        }))
      }
    }

    function bn(NN) {
      const {
        holderPosition: nN,
        holderRotation: eN,
        MnN: tN,
        fov: ON,
        near: VN,
        far: uN
      } = NN.model.CnN, KN = NN.qFN;
      KN.position.RtN(nN[0], nN[1], nN[2]), KN.rotation.RtN(eN[0], eN[1], eN[2]);
      const HN = NN.camera;
      HN.position.RtN(tN[0], tN[1], tN[2]), HN.fov = ON, HN.minZ = VN, HN.maxZ = uN
    }

    function Gn(NN) {
      const nN = NN.zB(),
        eN = nN,
        tN = eN._gl;
      if (!tN || eN.Zj < 2 || nN.PuN || tN.getParameter(tN.DEPTH_BITS) < 24) return !1;
      const ON = NN._renderingManager,
        VN = ON.getRenderingGroup(-1),
        uN = ON.getRenderingGroup(0),
        KN = QN.d.prototype.render;
      return VN.render = function(NN, nN, eN, tN, ON, VN, HN, FN, fN) {
        (NN || uN._empty) && KN.call(this, NN, nN, eN, tN, ON, VN, HN, FN, fN)
      }, uN.render = function(NN, eN, ON, uN) {
        let HN = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          FN = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          rN = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          dN = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          LN = arguments.length > 8 ? arguments[8] : void 0;
        NN ? KN.call(this, NN, eN, ON, uN, HN, FN, rN, dN, LN) : (nN.setAlphaMode(fN.b.ALPHA_DISABLE), KN.call(this, null, !1, !1, uN, HN, FN, rN, !1), VN._empty || (tN.depthRange(1, 1), KN.call(VN, null, eN, ON, uN, HN, FN, rN, dN, LN), tN.depthRange(0, 1)), KN.call(this, null, eN, ON, uN, !1, !1, !1, dN, LN))
      }, !0
    }

    function sn(NN, nN) {
      return [nN, PN.e].map(((nN, eN) => {
        const tN = new ON.b("light", uN.AB.FromArray(nN), NN);
        return tN.diffuse = VN.Color3.FromArray([1, 1, 1]), tN.specular = VN.Color3.FromArray([1, 1, 1]), tN.intensity = PN.b[eN], tN
      }))
    }
    class cn extends HN.b {
      constructor() {
        super(...arguments), this.heldTexture = null
      }
      get texture() {
        return this.heldTexture
      }
      set texture(NN) {
        var nN;
        this.heldTexture = NN, this.particleTexture = null !== (nN = null === NN || void 0 === NN ? void 0 : NN.mirror) && void 0 !== nN ? nN : null
      }
      isEmitting() {
        return this.isStarted() && !this._stopped
      }
      dispose() {
        let NN = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        NN && (this.particleTexture = null, (0, FN.y)(this.heldTexture), this.heldTexture = null), super.dispose(NN, nN, eN)
      }
    }

    function yn(NN, nN, eN, tN) {
      return nN && !nN.failed ? nN.e_(eN, tN) : new cn(eN, tN, NN)
    }
    const Cn = new WeakMap;

    function Mn(NN, nN, eN) {
      var tN;
      let ON = null !== (tN = Cn.get(NN)) && void 0 !== tN ? tN : null;
      return !ON && NN.zB().Zj >= 2 && (ON = new MN(NN, (nN => {
        console.error(`Particle programs failed in scene ${NN.uid}: ${nN}`)
      })), Cn.set(NN, ON)), yn(NN, ON, nN, eN)
    }
    const Dn = tN.c.Zero();
    const pn = {
      EVN: function(NN, nN) {
        return new pN(NN, nN.Rm, {
          preserveDrawingBuffer: nN.preserveDrawingBuffer,
          powerPreference: "high-performance",
          alpha: !1,
          stencil: !1
        })
      },
      efN: function(NN, nN) {
        ! function(NN, nN, eN) {
          const tN = new xN.e(NN.engine);
          NN.VT = tN, tN.detachControl(), tN.autoClear = !1, lN.e.MIN_RENDERINGGROUPS = -1;
          for (let VN = lN.e.MIN_RENDERINGGROUPS; VN <= 1; VN++) tN.setRenderingOrder(VN, QN.d.PainterSortCompare, QN.d.PainterSortCompare, QN.d.PainterSortCompare);
          tN.setRenderingAutoClearDepthStencil(0, !1), UN.e.Enabled = !1, NN.mFN = new Zn(NN, Math.round(nN.WFN)), NN.qFN = new kN.c("camHolder", tN), NN.camera = new SN.e("camera", new uN.AB(0, 0, 0), tN), NN.camera.parent = NN.qFN, bn(NN), (0, PN.f)(NN, ((NN, nN, eN) => (0, aN.g)(nN, eN, NN.VT))), tN.clearColor = VN.c.FromArray(nN.clearColor), tN.ambientColor = VN.Color3.FromArray(nN.ambientColor);
          const ON = eN(tN, nN.nfN);
          tN.onNewLightAddedObservable.add((NN => {
            ON.some((nN => nN === NN)) || console.error(`Light "${NN.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
          })), tN.skipPointerMovePicking = !0
        }(NN, nN, sn), Gn(NN.VT)
      },
      zFN: bn,
      setBabylonFog: function(NN, nN, eN, tN) {
        const ON = NN.VT;
        ON.fogMode = 3, ON.fogStart = nN, ON.fogEnd = eN, ON.fogColor.set(tN[0], tN[1], tN[2])
      },
      OfN: function(NN, nN, eN) {
        return NN.engine.Zj >= 2 && !NN.VfN && (NN.VfN = new MN(NN.VT, NN.ufN)), yn(NN.VT, NN.VfN, nN, eN)
      },
      HfN: function(NN, nN) {
        NN.VT.Sy.forEach((eN => {
          if (eN instanceof yN) return void eN.htN(nN, NN.Qd.KL);
          const tN = eN;
          if (tN.emitter.getConnectedParticleSystems)
            for (const NN of tN._particles) NN.position.set(NN.position.x - nN[0], NN.position.y - nN[1], NN.position.z - nN[2]);
          else {
            if (!tN.worldOffset) throw new Error("Particle system has no world offset");
            tN.worldOffset.x = -NN.Qd.KL[0], tN.worldOffset.y = -NN.Qd.KL[1], tN.worldOffset.z = -NN.Qd.KL[2]
          }
        }))
      },
      linesFromArrays: function(NN, nN, eN) {
        const tN = new KN.e(nN, NN.VT, null, void 0, void 0, !1);
        return (0, aN.e)(nN, eN, NN.VT, tN), tN
      },
      uT: jn,
      KfN: function(NN, nN) {
        return Dn.origin.bS(nN.origin), Dn.direction.bS(nN.direction), Dn.length = nN.length, Dn.epsilon = nN.epsilon, Dn.KfN(NN, !1, void 0, !1, void 0, !0).pickedPoint
      }
    }
  },
  45842: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => QN,
      h: () => XN,
      l: () => WN
    });
    var tN = eN(45038),
      ON = eN(45848),
      VN = eN(45894),
      uN = eN(45852),
      KN = eN(42032),
      HN = eN(42034),
      FN = eN(42037),
      fN = eN(42045),
      rN = eN(41488),
      dN = eN(41431),
      LN = eN(41437),
      BN = eN(45861),
      jN = eN(41397),
      TN = eN(41416),
      hN = eN(41385);

    function RN(NN, nN) {
      return Object.assign((function(NN, eN, tN, ON) {
        return nN(this.featureState, NN, eN, tN, ON)
      }), {
        Xr: NN
      })
    }

    function XN(NN) {
      const nN = class extends BN.e {
          constructor(nN, eN) {
            const tN = (0, TN.lb)(nN),
              ON = tN && (0, TN.u)(tN, NN.name);
            for (var VN = arguments.length, uN = new Array(VN > 2 ? VN - 2 : 0), KN = 2; KN < VN; KN++) uN[KN - 2] = arguments[KN];
            super(nN, NN.name, NN.priority, ON ? ON.defines : NN.defines(...uN), !1), this.featureState = void 0, this.featureState = eN, this._pluginManager._addPlugin(this), this._enable(!0), (0, TN.y)(this._material, NN, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return NN.className
          }
          isCompatible(NN) {
            return NN === hN.e.GLSL || NN === hN.e.WGSL
          }
        },
        eN = (0, jN.f)(NN);
      for (const [tN, ON] of Object.entries(jN.b)) {
        const VN = NN[tN];
        if (VN) {
          const NN = eN[tN];
          Object.defineProperty(nN.prototype, ON, {
            value: RN(VN, NN),
            writable: !0,
            configurable: !0
          })
        }
      }
      return nN
    }
    class YN extends(XN(KN.c)) {}
    var gN = eN(44605),
      JN = eN(45867),
      iN = eN(45871);

    function wN(NN, nN, eN) {
      return (0, iN.d)(eN, nN.urls, (() => async function(NN, nN, eN) {
        const {
          width: tN
        } = NN[0].getSize(), ON = NN.map(((NN, eN) => {
          var ON;
          const VN = Math.round(NN.getSize().height / tN),
            uN = null === nN || void 0 === nN ? void 0 : nN[eN];
          return {
            pixels: uN && uN.byteLength === tN * tN * VN * 4 ? uN : null !== (ON = ZN.get(NN.getInternalTexture())) && void 0 !== ON ? ON : NN._readPixelsSync(),
            layers: VN
          }
        })), VN = Math.min(eN.zB().getCaps().texture2DArrayMaxLayerCount, 256), KN = (0, iN.b)(ON, tN, VN).map((NN => {
          let {
            pixels: nN,
            layers: ON
          } = NN;
          return {
            atlas: new JN.b(nN, tN, tN, ON, gN.b.TEXTUREFORMAT_RGBA, eN, !0, !1, uN.c.NEAREST_NEAREST_MIPLINEAR),
            layers: ON
          }
        }));
        return NN.forEach(((NN, nN) => {
          const tN = NN.getInternalTexture();
          ZN.has(tN) || (! function(NN, nN) {
            const eN = nN.createRawTexture(new Uint8Array(4), 1, 1, gN.b.TEXTUREFORMAT_RGBA, !1, !1, uN.c.NEAREST_SAMPLINGMODE);
            NN._hardwareTexture.release(), nN.unbindAllTextures(), eN._swapAndDie(NN, !1)
          }(tN, eN.zB()), ZN.set(tN, ON[nN].pixels))
        })), KN
      }(NN, nN.pixels, eN)))
    }
    const ZN = new WeakMap;
    var bN = eN(42054);
    class GN extends(XN(HN.g)) {
      constructor(NN, nN) {
        super(NN, nN), this.loaded = new Set, this.mirrors = void 0, this.mirrors = nN.textures.map((NN => NN.mirror)), nN.useWebGL2 && !nN.imagesPerAtlas.length && nN.textureAtlases.splice(0, nN.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((NN, nN) => {
          NN.onLoadObservable.add((NN => {
            this.setTextureArrayData(NN, nN).catch((NN => {
              console.error(`Failed to build the texture arrays, at atlas ${nN}`, NN)
            }))
          }))
        })), (0, bN.l)(nN, NN.shaderLanguage)
      }
      async setTextureArrayData(NN, nN) {
        const eN = this.featureState,
          {
            width: tN,
            height: ON
          } = NN.getSize(),
          VN = this._material.shaderLanguage;
        if (!eN.useWebGL2) return void(0, bN.f)(this._material, eN, nN, tN, Math.round(ON / tN), VN);
        if (this.loaded.add(nN), this.loaded.size < this.mirrors.length) return;
        const uN = await wN(this.mirrors, eN.sources, this._material.UW());
        (0, bN.e)(this._material, eN, uN, tN, VN)
      }
    }
    var sN = eN(45878),
      cN = eN(45083),
      oN = eN(41252),
      yN = eN(45884),
      CN = eN(45179),
      MN = eN(45069),
      DN = eN(45829),
      pN = eN(41679),
      vN = eN(45889);
    class IN extends sN.c {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const SN = {
      Mesh: yN.c,
      TransformNode: DN.c,
      Lr: sN.c,
      VertexBuffer: sN.d,
      BoundingInfo: cN.c,
      AB: oN.AB,
      ArenaBuffer: IN,
      SubMesh: MN.d,
      VertexData: CN.b,
      MirroredGeometry: vN.b,
      meshFromArrays: vN.e,
      plainMeshFromArrays: vN.g
    };
    (0, pN.g)(SN);
    var kN = eN(41533);
    class UN extends(XN(fN.l)) {
      constructor(NN, nN) {
        if (super(NN, nN), NN instanceof tN.StandardMaterial && nN.dirLightCount > 0) {
          const nN = NN,
            eN = nN._blockDirtyMechanism;
          nN._blockDirtyMechanism = !0, NN.disableLighting = !0, nN._blockDirtyMechanism = eN;
          const tN = (0, TN.lb)(NN);
          tN && (tN.disableLighting = !0, (0, TN.hb)(tN))
        }(0, kN.f)(NN)
      }
      dispose(NN) {
        (0, kN.h)(this._material), super.dispose(NN)
      }
    }

    function QN(NN, nN) {
      if (!(nN instanceof tN.StandardMaterial) || nN.specularTexture) return;
      const {
        r: eN,
        g: ON,
        b: VN
      } = nN.specularColor;
      0 === eN && 0 === ON && 0 === VN && (NN.SPECULARTERM = !1)
    }(0, fN.h)({
      disableUnusedSpecularTerm: QN
    });
    var lN = eN(41448),
      xN = eN(41693);
    const aN = new RegExp(`^#define ${FN.c}\\s*$`, "m");
    class PN extends(XN(FN.e)) {
      constructor(NN, nN) {
        super(NN, nN), this.SB = !1, nN.ditherOnlyWhileFading && (xN.g.add(NN), this.prewarmDitherTwins(NN))
      }
      prewarmDitherTwins(NN) {
        const nN = new WeakSet;
        NN.onEffectCreatedObservable.add((eN => {
          let {
            effect: tN,
            subMesh: ON
          } = eN;
          if (this.featureState.prewarmingDither || nN.has(tN)) return;
          nN.add(tN);
          const VN = null === ON || void 0 === ON ? void 0 : ON.getMesh();
          VN && !aN.test(tN.defines) && NN.UW().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(VN) || nN.delete(tN)
          }))
        }))
      }
      prewarmDither(NN) {
        if (this.SB || NN.pC()) return !1;
        const nN = new MN.d(0, 0, 0, 0, 0, NN, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(NN, nN)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== nN.effect
      }
      dispose(NN) {
        this.SB = !0, super.dispose(NN)
      }
    }
    class EN extends(XN(rN.c)) {}
    const mN = new Map;

    function WN(NN, nN) {
      mN.set(NN, nN)
    }
    WN(KN.c, YN), WN(HN.g, GN), WN(FN.e, PN), WN(fN.l, UN), WN(rN.c, EN), (0, dN.e)({
      create: (NN, nN) => {
        const eN = new tN.StandardMaterial(NN.name, nN);
        return (0, lN.r)(NN, eN), eN.detailMap._pluginDefineNames
      },
      write: (NN, nN, eN) => {
        (0, lN.X)(NN.mirror, nN, eN)
      },
      addFeature: (NN, nN, eN) => {
        const tN = mN.get(nN.feature);
        if (!tN) throw new Error(`${nN.feature.name} has no plugin class (registerPluginClass)`);
        new tN(NN.mirror, nN.state, ...eN)
      },
      texture: (NN, nN, eN) => {
        let {
          url: tN,
          noMipmap: ON,
          invertY: VN,
          samplingMode: KN,
          data: HN,
          sets: FN
        } = eN;
        if (!HN) {
          const eN = new uN.c(tN, nN, ON, VN, KN, null, ((NN, nN) => {
            (0, LN.M)(tN, (0, LN._)(NN, nN))
          }));
          return Object.assign(eN, FN), void(0, LN.E)(NN, eN)
        }
        const fN = {},
          rN = new Promise(((NN, nN) => {
            fN.onLoad = NN, fN.onError = (NN, eN) => {
              nN(new Error(`${HN.context}: ${(null===eN||void 0===eN?void 0:eN.message)||NN||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: dN,
            bytes: BN,
            label: jN
          } = HN,
          TN = {
            noMipmap: ON,
            invertY: !1,
            samplingMode: KN,
            ...fN,
            mimeType: dN,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          hN = new uN.c(null, nN, TN);
        lN.t.set(hN, rN), Object.assign(hN, FN), hN.updateURL(tN, BN);
        const RN = hN.getInternalTexture();
        RN && (RN.label = jN), NN.uvSet = hN.coordinatesIndex, NN.matrix.set((0, lN.L)(hN)), (0, LN.E)(NN, hN)
      },
      cube: (NN, nN, eN) => {
        let {
          rootUrl: tN,
          files: VN,
          noMipmap: KN,
          luminance: HN
        } = eN;
        const {
          samplingMode: FN
        } = NN.sampler, fN = FN === (0, LN.u)(KN) ? null : () => {
          (0, lN.K)(rN, FN)
        }, rN = new ON.c(tN, nN, null, KN, VN, fN, null, (0, LN.s)(HN));
        rN.coordinatesMode = uN.c.SKYBOX_MODE, (0, LN.E)(NN, rN)
      },
      canvas: (NN, nN, eN) => {
        let {
          width: tN,
          height: ON,
          mipmaps: KN,
          samplingMode: HN,
          hasAlpha: FN = !1,
          wrap: fN = uN.c.CLAMP_ADDRESSMODE
        } = eN;
        const rN = new VN.d(nN, {
          width: tN,
          height: ON
        }, NN, KN, HN);
        rN.hasAlpha = FN, rN.wrapU = fN, rN.wrapV = fN;
        const dN = (0, lN.A)(rN);
        return (0, lN.C)(dN, rN), dN
      }
    })
  },
  45889: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => fN,
      e: () => rN,
      g: () => dN
    });
    var tN = eN(45878),
      ON = eN(44833),
      VN = eN(45083),
      uN = eN(45187),
      KN = eN(45884),
      HN = eN(45179),
      FN = eN(41577);
    class fN extends uN.c {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (NN, nN) => {
          this.releaseUnlessInstanced(nN)
        }, this.onLinked = null
      }
      link(NN) {
        var nN;
        (0, FN.n)(NN), this.model = NN, null === (nN = this.onLinked) || void 0 === nN || nN.call(this, NN)
      }
      relink() {
        this.release();
        const NN = [];
        for (const ON of Object.values(this._vertexBuffers))
          if (!ON.getIsInstanced()) {
            const {
              byteOffset: nN,
              byteStride: eN,
              type: tN,
              normalized: VN
            } = ON;
            NN.push({
              kind: ON.getKind(),
              data: ON.getData(),
              offset: nN,
              stride: eN,
              components: ON.getSize(),
              glType: tN,
              isNormalized: VN
            })
          } const nN = this._indices.length ? this._indices : null,
          {
            minimum: eN,
            maximum: tN
          } = this.extend;
        this.link(new FN.e(NN, nN, this.getTotalVertices(), new Float64Array(eN.muN()), new Float64Array(tN.muN())))
      }
      copy(NN) {
        if (!this.model) return super.copy(NN);
        const nN = new fN(NN, this.UW()),
          eN = this.WuN(void 0, !0);
        eN && nN.setIndices(eN);
        let uN = !1;
        for (const VN in this._vertexBuffers) {
          const NN = this._vertexBuffers[VN],
            eN = NN.getData();
          if (!eN) continue;
          const KN = NN.getSize(),
            {
              type: HN,
              byteOffset: FN,
              byteStride: fN,
              normalized: rN
            } = NN;
          uN ||= NN.isUpdatable();
          const dN = NN.getIsInstanced() ? (eN instanceof Array ? 4 * eN.length : eN.byteLength) / fN : this.getTotalVertices(),
            LN = (0, ON.v)(eN, KN, HN, FN, fN, dN, !0),
            BN = {
              updatable: NN.isUpdatable(),
              stride: KN,
              type: HN,
              normalized: rN,
              takeBufferOwnership: !0,
              instanced: NN.getIsInstanced()
            };
          nN.setVerticesBuffer(new tN.d(this.zB(), LN, VN, BN), dN)
        }
        return nN._updatable = uN, nN._boundingInfo = new VN.c(this.extend.minimum, this.extend.maximum), nN.relink(), nN
      }
      static mergeMeshes(NN, nN, eN, tN, ON, VN) {
        const HN = NN[0].UW(),
          FN = new KN.c(NN[0].name + "_merged", HN),
          rN = new fN(uN.c.RandomId(), HN, void 0, !1, FN);
        try {
          if (!KN.c.MergeMeshes(NN, nN, eN, FN, ON, VN)) return FN.dispose(), null
        } catch (dN) {
          throw FN.dispose(), dN
        }
        return rN.relink(), FN
      }
      removeVerticesData(NN) {
        this.releaseUnlessInstanced(NN), super.removeVerticesData(NN)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(NN) {
        var nN;
        NN && null !== (nN = this.getVertexBuffer(NN)) && void 0 !== nN && nN.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, FN.v)(this.model), this.model = null)
      }
    }

    function rN(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new KN.c(NN, eN);
      const ON = (0, FN.l)(nN),
        {
          positions: VN,
          normals: rN,
          uvs: dN,
          indices: LN,
          named: BN = {}
        } = nN,
        jN = new HN.b;
      jN.positions = VN, jN.normals = null !== rN && void 0 !== rN ? rN : null, jN.uvs = null !== dN && void 0 !== dN ? dN : null, jN.indices = LN;
      const TN = new fN(uN.c.RandomId(), eN, jN, !1, tN);
      for (const {
          kind: uN,
          components: KN
        }
        of ON.vertexAttributes) uN in BN && tN.setVerticesData(uN, BN[uN], !1, KN);
      return TN.link(ON), tN
    }

    function dN(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const ON = new KN.c(NN, eN),
        {
          positions: VN,
          normals: uN,
          uvs: FN,
          indices: fN
        } = nN;
      return Object.assign(new HN.b, {
        positions: VN,
        normals: uN,
        uvs: FN,
        indices: fN
      }).applyToMesh(ON, tN), ON
    }
  },
  43026: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN,
      f: () => uN,
      h: () => VN,
      i: () => ON,
      k: () => KN,
      n: () => FN,
      r: () => fN,
      t: () => HN
    });
    const tN = 16,
      ON = 256,
      VN = {
        position: 0,
        time: 3,
        direction: 4,
        lifeTime: 7,
        size: 8,
        seed: 9,
        colour: 12
      },
      uN = 16,
      KN = 256,
      HN = {
        gravity: 0,
        colorCount: 3,
        colorDead: 4,
        velocityCount: 8,
        remapCount: 9,
        ramp: 10,
        colorPositions: 12,
        color1: 12 + tN,
        color2: 12 + 5 * tN,
        oT: 12 + 9 * tN,
        remap: 12 + 13 * tN
      },
      FN = 12 + 17 * tN,
      fN = [HN.colorCount, HN.velocityCount, HN.remapCount, HN.ramp]
  },
  43019: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => TN,
      i: () => XN
    });
    var tN = eN(41289),
      ON = eN(41252),
      VN = eN(41437),
      uN = eN(43026);
    class KN {
      constructor(NN) {
        this.capacity = NN, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
        const nN = Math.max(1, NN);
        this.records = new Float32Array(nN * uN.f), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(nN).fill(-1 / 0)
      }
      restart() {
        this.cursor = 0, this.highWater = 0
      }
      clear() {
        this.deaths.fill(-1 / 0), this.restart(), this.uploadFrom = -1, this.wrapTo = 0
      }
      freeSlot(NN) {
        const nN = this.capacity;
        for (let eN = 0; eN < nN; eN++) {
          const eN = this.cursor;
          if (this.cursor = eN + 1 === nN ? 0 : eN + 1, this.deaths[eN] <= NN) return eN
        }
        return -1
      }
      written(NN, nN) {
        this.deaths[NN] = nN, NN >= this.highWater && (this.highWater = NN + 1), this.uploadFrom < 0 ? (this.uploadFrom = NN, this.uploadTo = NN + 1) : NN >= this.uploadFrom && 0 === this.wrapTo ? this.uploadTo = Math.max(this.uploadTo, NN + 1) : this.wrapTo = Math.max(this.wrapTo, NN + 1)
      }
      shiftTimes(NN) {
        const nN = this.records,
          eN = this.highWater * uN.f;
        for (let tN = uN.h.time; tN < eN; tN += uN.f) nN[tN] -= NN;
        this.highWater > 0 && (this.uploadFrom = 0, this.uploadTo = this.highWater, this.wrapTo = 0)
      }
      takeUploads(NN) {
        this.uploadFrom >= 0 && (NN(this.uploadFrom, this.uploadTo), this.wrapTo > 0 && NN(0, this.wrapTo)), this.uploadFrom = -1, this.wrapTo = 0
      }
      liveCount(NN) {
        let nN = 0;
        for (let eN = 0; eN < this.highWater; eN++) this.deaths[eN] > NN && nN++;
        return nN
      }
      drawCount() {
        return this.highWater
      }
      drawStart() {
        return this.cursor < this.highWater ? this.cursor : 0
      }
    }
    var HN = eN(41361),
      FN = eN(43031),
      fN = eN(43033),
      rN = eN(43040);
    class dN {
      constructor() {
        this.particleEmitterType = new fN.c, this.texture = null, this.blendMode = rN.d, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = .01, this.gravity = ON.AB.Zero(), this.worldOffset = new ON.AB(0, 0, 0), this.color1 = new HN.c(1, 1, 1, 1), this.color2 = new HN.c(1, 1, 1, 1), this.colorDead = new HN.c(0, 0, 0, 1), this.useRampGradients = !1, this.disposeOnStop = !1, this.colorGradients = null, this.velocityGradients = null, this.colorRemapGradients = null, this.rampGradients = null
      }
      get direction1() {
        var NN;
        return null !== (NN = LN(this).direction1) && void 0 !== NN ? NN : ON.AB.Zero()
      }
      set direction1(NN) {
        const nN = LN(this);
        nN.direction1 && (nN.direction1 = NN)
      }
      get direction2() {
        var NN;
        return null !== (NN = LN(this).direction2) && void 0 !== NN ? NN : ON.AB.Zero()
      }
      set direction2(NN) {
        const nN = LN(this);
        nN.direction2 && (nN.direction2 = NN)
      }
      get minEmitBox() {
        var NN;
        return null !== (NN = LN(this).minEmitBox) && void 0 !== NN ? NN : ON.AB.Zero()
      }
      set minEmitBox(NN) {
        const nN = LN(this);
        nN.minEmitBox && (nN.minEmitBox = NN)
      }
      get maxEmitBox() {
        var NN;
        return null !== (NN = LN(this).maxEmitBox) && void 0 !== NN ? NN : ON.AB.Zero()
      }
      set maxEmitBox(NN) {
        const nN = LN(this);
        nN.maxEmitBox && (nN.maxEmitBox = NN)
      }
      createBoxEmitter(NN, nN, eN, tN) {
        const ON = new fN.c;
        return this.particleEmitterType = ON, ON.direction1 = NN, ON.direction2 = nN, ON.minEmitBox = eN, ON.maxEmitBox = tN, ON
      }
      addColorGradient(NN, nN, eN) {
        return this.colorGradients ??= [], this.colorGradients.push(new FN.c(NN, nN, eN)), this.colorGradients.sort(BN), this
      }
      removeColorGradient(NN) {
        return jN(this.colorGradients, NN), this
      }
      getColorGradients() {
        return this.colorGradients
      }
      addVelocityGradient(NN, nN, eN) {
        return this.velocityGradients ??= [], this.velocityGradients.push(new FN.h(NN, nN, eN)), this.velocityGradients.sort(BN), this
      }
      getVelocityGradients() {
        return this.velocityGradients
      }
      addColorRemapGradient(NN, nN, eN) {
        return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new FN.h(NN, nN, eN)), this.colorRemapGradients.sort(BN), this
      }
      getColorRemapGradients() {
        return this.colorRemapGradients
      }
      addRampGradient(NN, nN) {
        return this.rampGradients ??= [], this.rampGradients.push(new FN.g(NN, nN)), this.rampGradients.sort(BN), this
      }
      removeRampGradient(NN) {
        return jN(this.rampGradients, NN), this
      }
      getRampGradients() {
        return this.rampGradients
      }
    }

    function LN(NN) {
      return NN.particleEmitterType
    }

    function BN(NN, nN) {
      return NN.gradient < nN.gradient ? -1 : NN.gradient > nN.gradient ? 1 : 0
    }

    function jN(NN, nN) {
      const eN = NN ? NN.findIndex((NN => NN.gradient === nN)) : -1;
      eN >= 0 && NN.splice(eN, 1)
    }
    class TN extends dN {
      constructor(NN, nN, eN) {
        super(), this.name = NN, this.host = eN, this.onDispose = hN, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = ON.AB.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 / 0, this.newPartsExcess = 0, this.started = !1, this.stopped = !1, this.alive = !1, this.SB = !1, this.emitterMatrix = new ON.Matrix, this.inverseEmitterMatrix = new ON.Matrix, this.spawned = {
          position: new ON.AB,
          direction: new ON.AB
        }, this.ring = new KN(nN)
      }
      get emitter() {
        return this.emitterValue
      }
      set emitter(NN) {
        var nN;
        null === (nN = this.emitterDisposed) || void 0 === nN || nN.remove(), this.emitterDisposed = null, this.emitterValue = NN, NN && YN(NN) && (this.emitterDisposed = NN.xW.add((() => {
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
        return !this.SB && null !== this.emitterValue && this.host.canDraw(this)
      }
      dispose() {
        var NN;
        let nN = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this.SB || (this.SB = !0, null === (NN = this.emitterDisposed) || void 0 === NN || NN.remove(), this.emitterDisposed = null, nN && ((0, VN.y)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
      }
      reset() {
        this.liveUntil = -1 / 0, this.alive = !1, this.ring.clear()
      }
      getActiveCount() {
        return this.ring.liveCount(this.time)
      }
      animateIfActive(NN) {
        const nN = this.emitter;
        return !!nN && !(YN(nN) && !nN.isEnabled()) && this.animate(NN)
      }
      animate(NN) {
        if (!this.started) return !1;
        if (!this.isReady()) return this.endIfSpent(), !1;
        const nN = this.updateSpeed * NN;
        let eN;
        return this.manualEmitCount > -1 ? (eN = this.manualEmitCount, this.newPartsExcess = 0, this.manualEmitCount = 0) : (eN = this.emitRate * nN | 0, this.newPartsExcess += this.emitRate * nN - eN), this.newPartsExcess > 1 && (eN += this.newPartsExcess | 0, this.newPartsExcess -= this.newPartsExcess | 0), this.stopped && (eN = 0), this.alive = this.liveUntil > this.time, this.time += nN, this.time - this.epoch > 4096 && (this.ring.shiftTimes(this.time - this.epoch), this.epoch = this.time), eN > 0 && this.spawn(eN), !(this.stopped && !this.alive && this.end()) && (0 === this.manualEmitCount && this.disposeOnStop && (this.stopped = !0), !0)
      }
      endIfSpent() {
        this.started && this.stopped && !this.SB && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
      }
      end() {
        var NN;
        return this.started = !1, null === (NN = this.onAnimationEnd) || void 0 === NN || NN.call(this), !!this.SB || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
      }
      hasLiveParticles() {
        return this.liveUntil > this.time
      }
      drawOffset(NN, nN) {
        NN[nN] = this.anchor[0] + this.shift[0] + this.worldOffset.x, NN[nN + 1] = this.anchor[1] + this.shift[1] + this.worldOffset.y, NN[nN + 2] = this.anchor[2] + this.shift[2] + this.worldOffset.z
      }
      drawTime() {
        return this.time - this.epoch
      }
      htN(NN, nN) {
        this.emitterValue && YN(this.emitterValue) ? (this.shift[0] -= NN[0], this.shift[1] -= NN[1], this.shift[2] -= NN[2]) : this.worldOffset.set(-nN[0], -nN[1], -nN[2])
      }
      spawn(NN) {
        var nN, eN;
        const VN = this.emitterValue,
          KN = YN(VN) ? VN.getWorldMatrix() : ON.Matrix.TranslationToRef(VN.x, VN.y, VN.z, this.emitterMatrix);
        KN.invertToRef(this.inverseEmitterMatrix);
        const {
          position: HN,
          direction: FN
        } = this.spawned, fN = this.spawned, rN = this.ring, dN = this.liveUntil <= this.time;
        dN && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, rN.restart());
        const {
          records: LN,
          recordBits: BN
        } = rN, jN = uN.h, TN = null === (nN = this.getColorGradients()) || void 0 === nN ? void 0 : nN[0], hN = TN ? TN.color1 : this.color1, RN = TN ? null !== (eN = TN.color2) && void 0 !== eN ? eN : TN.color1 : this.color2;
        for (let ON = 0; ON < NN; ON++) {
          const NN = rN.freeSlot(this.time);
          if (NN < 0) break;
          const nN = (0, tN.RandomRange)(this.minLifeTime, this.maxLifeTime),
            eN = (0, tN.RandomRange)(this.minEmitPower, this.maxEmitPower);
          this.particleEmitterType.startPositionFunction(KN, HN, fN, !1), this.particleEmitterType.startDirectionFunction(KN, FN, fN, !1, this.inverseEmitterMatrix), 0 === eN ? FN.set(0, 0, 0) : FN.scaleInPlace(eN);
          const VN = (0, tN.RandomRange)(this.minSize, this.maxSize);
          dN && 0 === ON && (this.anchor[0] = HN.x, this.anchor[1] = HN.y, this.anchor[2] = HN.z);
          const TN = NN * uN.f;
          LN[TN + jN.position] = HN.x - this.anchor[0] - this.shift[0], LN[TN + jN.position + 1] = HN.y - this.anchor[1] - this.shift[1], LN[TN + jN.position + 2] = HN.z - this.anchor[2] - this.shift[2], LN[TN + jN.time] = this.time - this.epoch, LN[TN + jN.direction] = FN.x, LN[TN + jN.direction + 1] = FN.y, LN[TN + jN.direction + 2] = FN.z, LN[TN + jN.lifeTime] = nN, LN[TN + jN.size] = VN, BN[TN + jN.seed] = 4294967296 * Math.random() >>> 0;
          const XN = Math.random();
          LN[TN + jN.colour] = hN.r + (RN.r - hN.r) * XN, LN[TN + jN.colour + 1] = hN.g + (RN.g - hN.g) * XN, LN[TN + jN.colour + 2] = hN.b + (RN.b - hN.b) * XN, LN[TN + jN.colour + 3] = hN.a + (RN.a - hN.a) * XN;
          const YN = this.time + nN;
          YN > this.liveUntil && (this.liveUntil = YN), rN.written(NN, YN)
        }
      }
    }

    function hN() {}
    const RN = 5;

    function XN(NN, nN) {
      const eN = [];
      let tN = 0;
      for (const ON of NN) ON.isReady() || (tN++, eN.length < RN && eN.push(`${nN} particle system ${ON.name}`));
      return tN > eN.length && eN.push(`${tN-eN.length} more ${nN} particle systems`), eN
    }

    function YN(NN) {
      return void 0 !== NN.position
    }
  },
  57842: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => TN,
      g: () => KN,
      j: () => uN,
      k: () => FN
    });
    var tN = eN(41361),
      ON = eN(43031),
      VN = eN(43026);

    function uN(NN, nN, eN, tN) {
      const ON = VN.t;
      nN.fill(0), NN.gravity.toArray(nN, ON.gravity), NN.colorDead.toArray(nN, ON.colorDead), eN[ON.ramp] = NN.useRampGradients ? 1 : 0;
      const uN = NN.getColorGradients(),
        KN = dN(NN, uN, "colour", tN);
      eN[ON.colorCount] = KN;
      for (let VN = 0; VN < KN; VN++) {
        var HN;
        const NN = uN[LN(uN, VN)];
        nN[ON.colorPositions + VN] = NN.gradient, NN.color1.toArray(nN, ON.color1 + 4 * VN), (null !== (HN = NN.color2) && void 0 !== HN ? HN : NN.color1).toArray(nN, ON.color2 + 4 * VN)
      }
      const FN = NN.getVelocityGradients(),
        fN = dN(NN, FN, "oT", tN);
      eN[ON.velocityCount] = fN;
      for (let VN = 0; VN < fN; VN++) RN(nN, ON.oT + 4 * VN, FN[LN(FN, VN)]);
      const rN = NN.useRampGradients ? NN.getColorRemapGradients() : null,
        BN = dN(NN, rN, "colour remap", tN);
      eN[ON.remapCount] = BN;
      for (let VN = 0; VN < BN; VN++) RN(nN, ON.remap + 4 * VN, rN[LN(rN, VN)])
    }

    function KN() {
      return {
        key: [],
        texels: new Uint8Array(4 * VN.i)
      }
    }
    const HN = [];

    function FN(NN, nN) {
      return fN(NN, HN), !hN(HN, nN.key) && (nN.key.length = 0, nN.key.push(...HN), nN.key.length > 0 && function(NN, nN) {
        for (let eN = 0; eN < VN.i; eN++) ON.l.GetCurrentGradient(eN / VN.i, NN, ((NN, nN, eN) => {
          tN.Color3.LerpToRef(NN.color, nN.color, eN, rN)
        })), nN[4 * eN] = 255 * rN.r, nN[4 * eN + 1] = 255 * rN.g, nN[4 * eN + 2] = 255 * rN.b, nN[4 * eN + 3] = 255
      }(NN.getRampGradients(), nN.texels), !0)
    }

    function fN(NN, nN) {
      nN.length = 0;
      const eN = NN.useRampGradients ? NN.getRampGradients() : null;
      if (null !== eN && void 0 !== eN && eN.length) {
        nN.push(eN.length);
        for (const NN of eN) nN.push(NN.gradient, NN.color.r, NN.color.g, NN.color.b)
      }
    }
    const rN = new tN.Color3;

    function dN(NN, nN, eN, tN) {
      return nN ? nN.length > VN.b ? (tN(`particleStops:${eN}`, `GPU particles use the first 2 and last ${VN.b-2} of more than ${VN.b} ${eN} gradient stops (${NN.name})`), VN.b) : nN.length : 0
    }

    function LN(NN, nN) {
      return nN < 2 || NN.length <= VN.b ? nN : NN.length - VN.b + nN
    }
    const BN = new Float32Array(VN.n),
      jN = new Uint32Array(BN.buffer);

    function TN(NN, nN, eN) {
      return uN(NN, BN, jN, eN), nN && hN(jN, nN) ? null : jN.slice()
    }

    function hN(NN, nN) {
      if (NN.length !== nN.length) return !1;
      for (let eN = 0; eN < NN.length; eN++)
        if (NN[eN] !== nN[eN]) return !1;
      return !0
    }

    function RN(NN, nN, eN) {
      var tN;
      NN[nN] = eN.gradient, NN[nN + 1] = eN.factor1, NN[nN + 2] = null !== (tN = eN.factor2) && void 0 !== tN ? tN : eN.factor1
    }
  },
  45871: (NN, nN, eN) => {
    function tN(NN, nN, eN) {
      const tN = nN * nN * 4,
        ON = NN[0].layers,
        VN = ON * (NN.length - 1) + NN[NN.length - 1].layers,
        uN = new Uint8Array(VN * tN);
      NN.forEach(((nN, eN) => {
        const VN = eN + 1 < NN.length ? Math.min(nN.layers, ON) : nN.layers;
        uN.set(new Uint8Array(nN.pixels.buffer, nN.pixels.byteOffset, VN * tN), eN * ON * tN)
      }));
      const KN = Math.max(1, Math.min(VN, eN || VN));
      if (KN === VN) return [{
        pixels: uN,
        layers: VN
      }];
      const HN = [];
      for (let FN = 0; FN < VN; FN += KN) {
        const NN = Math.min(VN, FN + KN);
        HN.push({
          pixels: uN.slice(FN * tN, NN * tN),
          layers: NN - FN
        })
      }
      return HN
    }
    eN.d(nN, {
      b: () => tN,
      d: () => VN
    });
    const ON = new WeakMap;

    function VN(NN, nN, eN) {
      var tN, VN;
      const uN = null !== (tN = ON.get(NN)) && void 0 !== tN ? tN : new Map;
      ON.set(NN, uN);
      const KN = null !== (VN = uN.get(nN[0])) && void 0 !== VN ? VN : [];
      uN.set(nN[0], KN);
      const HN = KN.find((NN => NN.urls.length === nN.length && NN.urls.every(((NN, eN) => NN === nN[eN]))));
      if (HN) return HN.built;
      const FN = {
        urls: [...nN],
        built: eN()
      };
      return KN.push(FN), FN.built.catch((() => {
        KN.splice(KN.indexOf(FN), 1)
      })), FN.built
    }
  },
  43040: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN,
      d: () => ON,
      f: () => HN,
      j: () => rN
    });
    var tN = eN(41356);
    const ON = 0,
      VN = 3,
      uN = 4,
      KN = new Map([
        [ON, tN.e.ALPHA_ONEONE],
        [1, tN.e.ALPHA_COMBINE],
        [2, tN.e.ALPHA_ADD],
        [VN, tN.e.ALPHA_MULTIPLY],
        [-1, tN.e.ALPHA_SUBTRACT]
      ]);

    function HN(NN) {
      var nN;
      return null !== (nN = KN.get(NN)) && void 0 !== nN ? nN : NN
    }
    const FN = [VN, 2],
      fN = new Map;

    function rN(NN) {
      if (NN === uN) return FN;
      let nN = fN.get(NN);
      return nN || (nN = [NN], fN.set(NN, nN)), nN
    }
  },
  57836: (NN, nN, eN) => {
    function tN() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const nN = new Set;
      return (eN, tN) => {
        nN.has(eN) || (nN.add(eN), console.warn(NN + tN))
      }
    }
    eN.d(nN, {
      b: () => tN
    })
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);