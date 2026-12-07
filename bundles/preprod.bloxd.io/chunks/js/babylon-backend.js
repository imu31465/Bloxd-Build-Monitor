export const id = 0;
export const ids = [0];
export const modules = {
  45227: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      CapeMaterialPlugin: () => Nb,
      HueTintMaterialPlugin: () => sb,
      LifeformMaterialPlugin: () => xb,
      OverlayMaterialPlugin: () => zb
    });
    var Yb = Qb(45233),
      Vb = Qb(41601);
    class Hb extends((0, Yb.c)(Vb.d)) {}(0, Yb.f)(Vb.d, Hb);
    var Sb = Qb(40857);
    class rb extends((0, Yb.c)(Sb.d)) {}(0, Yb.f)(Sb.d, rb);
    var fb = Qb(41442);
    class mb extends((0, Yb.c)(fb.g)) {}(0, Yb.f)(fb.g, mb);
    var Ab = Qb(40872),
      Fb = Qb(44453),
      wb = Qb(40868);
    class Xb extends((0, Yb.c)(wb.f)) {
      constructor(bb, Lb, Qb) {
        super(bb, Lb, Qb), (0, Ab.j)(bb)
      }
      dispose(bb) {
        (0, Ab.n)(this._material), super.dispose(bb)
      }
    }(0, Yb.f)(wb.f, Xb), (0, wb.h)({
      disableUnusedSpecularTerm: Yb.b,
      isLightingDisabled: bb => bb instanceof Fb.StandardMaterial && bb.disableLighting
    });
    var Gb = Qb(42371);
    class Tb extends((0, Yb.c)(Gb.f)) {}(0, Yb.f)(Gb.f, Tb);
    var kb = Qb(42478),
      ib = Qb(40756),
      ab = Qb(41714),
      lb = Qb(40866);
    class Nb extends((0, Yb.c)(kb.b)) {}(0, Yb.f)(kb.b, Nb);
    class sb extends((0, Yb.c)(ib.e)) {}(0, Yb.f)(ib.e, sb);
    class xb extends((0, Yb.c)(ab.l)) {}(0, Yb.f)(ab.l, xb);
    class zb extends((0, Yb.c)(lb.c)) {}(0, Yb.f)(lb.c, zb)
  },
  57184: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      addBabylonLights: () => eL,
      createSceneParticleSystem: () => oL,
      default: () => IL
    });
    var Yb = Qb(57189),
      Vb = (Qb(44165), Qb(45222), Qb(44679), Qb(57197)),
      Hb = Qb(40741),
      Sb = Qb(40620),
      rb = Qb(57208),
      fb = Qb(57211),
      mb = Qb(40811),
      Ab = (Qb(45233), Qb(57216)),
      Fb = Qb(57213),
      wb = Qb(42398),
      Xb = Qb(57223),
      Gb = Qb(44028),
      Tb = Qb(42385);
    const kb = "gpuParticles",
      ib = "gpuParticlesSummed",
      ab = Tb.r,
      lb = bb => bb / 4,
      Nb = (bb, Lb, Qb, Yb) => Array.from({
        length: Lb
      }, ((Vb, Hb) => `(${((bb,Lb,Qb)=>0===Lb?`${bb} < 1`:Lb===Qb-1?`${bb} >= ${Lb}`:`${bb} == ${Lb}`)(bb,Hb,Lb)} ? ${Qb(Hb)} : ${Yb})`)).join("\n\t\t+ "),
      sb = (bb, Lb, Qb) => `vec4 ${bb}(int i) {\n\treturn ${Nb("i",Qb,(bb=>`gpuParticleSystem[${Lb+bb}]`),"vec4(0.0)")};\n}\n`,
      xb = `\n${sb("colorPositionsAt",lb(ab.colorPositions),Tb.c/4)}\n${sb("color1At",lb(ab.color1),Tb.c)}\n${sb("color2At",lb(ab.color2),Tb.c)}\n${sb("velocityAt",lb(ab.Xk),Tb.c)}\n${sb("remapStopAt",lb(ab.remap),Tb.c)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${Nb("j",4,(bb=>`v[${bb}]`),"0.0")};\n}\n`,
      zb = (bb, Lb, Qb, Yb) => bb ? `${Qb}(${Yb})` : `gpuParticleSystem[${Lb} + ${Yb}]`,
      Pb = bb => `gpuParticleSystem[${bb>>2}].${"xyzw"[3&bb]}`,
      gb = bb => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${Tb.c}\n#define COLOR_POSITIONS ${lb(ab.colorPositions)}\n#define COLOR1 ${lb(ab.color1)}\n#define COLOR2 ${lb(ab.color2)}\n#define VELOCITY ${lb(ab.Xk)}\n#define REMAP ${lb(ab.remap)}\n#define RECORDS_PER_ROW ${Tb.n}\n\nuniform mat4 gpuParticleView;\nuniform mat4 gpuParticleProjection;\nuniform vec4 gpuParticleSystem[${Tb.p/4}];\n// The records' frame offset and the system's clock; the slot drawn first (the oldest) and the slots in use.\nuniform vec4 gpuParticleFrame;\nuniform vec2 gpuParticleRange;\nuniform usampler2D gpuParticleRecords;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvec3 gravity() { return vec3(${Pb(ab.gravity)}, ${Pb(ab.gravity+1)}, ${Pb(ab.gravity+2)}); }\nint colorCount() { return int(${Pb(ab.colorCount)}); }\nvec4 colorDead() { return gpuParticleSystem[${lb(ab.colorDead)}]; }\nint velocityCount() { return int(${Pb(ab.velocityCount)}); }\nint remapCount() { return int(${Pb(ab.remapCount)}); }\n${bb?xb:""}\nuint hash(uint v) {\n\tuint state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tuint top = state >> 28u;\n\tuint bits0 = state >> 4u;\n\tuint bits1 = (top & 1u) != 0u ? bits0 >> 1u : bits0;\n\tuint bits2 = (top & 2u) != 0u ? bits1 >> 2u : bits1;\n\tuint bits3 = (top & 4u) != 0u ? bits2 >> 4u : bits2;\n\tuint word = (((top & 8u) != 0u ? bits3 >> 8u : bits3) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfloat random(uint seed, int stop) {\n\treturn float(hash(seed ^ (uint(stop) * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfloat colourPosition(int i) {\n\treturn ${bb?"componentAt(colorPositionsAt(i / 4), i % 4)":"gpuParticleSystem[COLOR_POSITIONS + i / 4][i % 4]"};\n}\n\nvec4 stopColour(int i, uint seed) {\n\treturn mix(${zb(bb,"COLOR1","color1At","i")}, ${zb(bb,"COLOR2","color2At","i")}, random(seed, i));\n}\n\nfloat velocityFactor(int i, uint seed) {\n\tvec4 stop = ${zb(bb,"VELOCITY","velocityAt","i")};\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\nvec4 colourAt(vec4 colour0, float age, float ratio, uint seed) {\n\tint n = colorCount();\n\tvec4 colour;\n\tif (n == 0) {\n\t\tcolour = mix(colour0, colorDead(), ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0, seed);\n\t} else if (ratio < colourPosition(0)) {\n\t\tcolour = stopColour(min(1, n - 1), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1, seed);\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tfloat a = colourPosition(i);\n\t\t\tfloat b = colourPosition(i + 1);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tfloat scale = b > a ? (ratio - a) / (b - a) : 0.0;\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\nvec3 travel(float alpha, float beta, vec3 d, vec3 g, float s0, float s1) {\n\tfloat ds = s1 - s0;\n\tfloat ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tfloat ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\nvec3 displacement(vec3 d, float age, float life, uint seed) {\n\tvec3 g = gravity();\n\tint n = velocityCount();\n\tif (n == 0) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvec3 total = vec3(0.0);\n\tfloat beforeFirst = min(age, gpuParticleSystem[VELOCITY].x * life);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1, n - 1), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (int i = 0; i + 1 < n; i++) {\n\t\tfloat a = ${zb(bb,"VELOCITY","velocityAt","i")}.x * life;\n\t\tfloat b = ${zb(bb,"VELOCITY","velocityAt","i + 1")}.x * life;\n\t\tfloat lo = max(a, 0.0);\n\t\tfloat hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tfloat fa = velocityFactor(i, seed);\n\t\t\tfloat beta = (velocityFactor(i + 1, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tfloat afterLast = max(${zb(bb,"VELOCITY","velocityAt","n - 1")}.x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\nvec4 remapAt(float age, float ratio) {\n\tint n = remapCount();\n\tif (n == 0 || age == 0.0) {\n\t\treturn vec4(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvec2 stop = ${zb(bb,"REMAP","remapStopAt","n - 1")}.yz;\n\tif (ratio < gpuParticleSystem[REMAP].x) {\n\t\tstop = gpuParticleSystem[REMAP].yz;\n\t} else {\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tvec4 a = ${zb(bb,"REMAP","remapStopAt","i")};\n\t\t\tvec4 b = ${zb(bb,"REMAP","remapStopAt","i + 1")};\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, b.x > a.x ? (ratio - a.x) / (b.x - a.x) : 0.0);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\nvoid main(void) {\n\t// No division by a variable: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 is suspected of dividing by a uniform wrongly\n\tint count = int(gpuParticleRange.y);\n\tint unwrapped = int(gpuParticleRange.x) + gl_InstanceID;\n\t// One wrap, as start < count and the draw's instances are count (gpuParticleRing.ts)\n\tint slot = unwrapped >= count ? unwrapped - count : unwrapped;\n\tivec2 at = ivec2((slot % RECORDS_PER_ROW) * 4, slot / RECORDS_PER_ROW);\n\tvec4 spawn = uintBitsToFloat(texelFetch(gpuParticleRecords, at, 0));\n\tvec4 velocity = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(1, 0), 0));\n\tuvec4 sizeSeed = texelFetch(gpuParticleRecords, at + ivec2(2, 0), 0);\n\tvec4 colour0 = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(3, 0), 0));\n\tfloat age = gpuParticleFrame.w - spawn.w;\n\tfloat life = velocity.w;\n\t// The strip's corners: (0, 0), (1, 0), (0, 1), (1, 1).\n\tvec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));\n\tvUV = corner;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tgl_Position = vec4(0.0, 0.0, 2.0, 1.0);\n\t\tvColor = vec4(0.0);\n\t\tvRemap = vec4(0.0, 1.0, 0.0, 1.0);\n\t\treturn;\n\t}\n\tfloat ratio = age / life;\n\tuint seed = sizeSeed.y;\n\tvec3 centre = gpuParticleFrame.xyz + spawn.xyz + displacement(velocity.xyz, age, life, seed);\n\t// particles.vertex's billboard: the corner offset in view space.\n\tvec3 viewPos = (gpuParticleView * vec4(centre, 1.0)).xyz + vec3((corner - 0.5) * uintBitsToFloat(sizeSeed.x), 0.0);\n\tgl_Position = gpuParticleProjection * vec4(viewPos, 1.0);\n\tvColor = colourAt(colour0, age, ratio, seed);\n\tvRemap = remapAt(age, ratio);\n}\n`,
      Jb = "\nprecision highp float;\n\nuniform sampler2D gpuParticleTexture;\nuniform sampler2D gpuParticleRampTexture;\nuniform float gpuParticleRamp;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvoid main(void) {\n\tvec4 textureColour = texture2D(gpuParticleTexture, vUV);\n\tvec4 colour = textureColour * vColor;\n\tif (gpuParticleRamp != 0.0) {\n\t\tfloat alpha = colour.a;\n\t\tfloat index = clamp((alpha - vRemap.x) / vRemap.y, 0.0, 1.0);\n\t\tvec4 rampColour = texture2D(gpuParticleRampTexture, vec2(1.0 - index, 0.0));\n\t\tcolour = vec4(colour.rgb * rampColour.rgb, clamp((alpha * rampColour.a - vRemap.z) / vRemap.w, 0.0, 1.0));\n\t}\n#ifdef MULTIPLY_PASS\n\t// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\n\tfloat sourceAlpha = vColor.a * textureColour.a;\n\tcolour.rgb = colour.rgb * sourceAlpha + vec3(1.0 - sourceAlpha);\n#endif\n\tgl_FragColor = colour;\n}\n";
    Gb.e.ShadersStore[`${kb}VertexShader`] = gb(!1), Gb.e.ShadersStore[`${kb}PixelShader`] = Jb, Gb.e.ShadersStore[`${ib}VertexShader`] = gb(!0), Gb.e.ShadersStore[`${ib}PixelShader`] = Jb;
    const eb = ["gpuParticleView", "gpuParticleProjection", "gpuParticleSystem", "gpuParticleFrame", "gpuParticleRange", "gpuParticleRamp"],
      Kb = ["gpuParticleTexture", "gpuParticleRampTexture", "gpuParticleRecords"];
    var pb = Qb(42378),
      Mb = Qb(57226);
    class ob extends pb.c {
      constructor(bb, Lb, Qb, Yb) {
        super(bb, Lb, Qb), this.renderer = Qb, this.hT = Yb, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(Tb.p), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.rampTexels = (0, Mb.c)(), this.engine = void 0, this.animatedFrame = -1, this.uploadSlots = (bb, Lb) => {
          const {
            engine: Qb
          } = this, Yb = Qb._gl;
          Qb._bindTextureDirectly(Yb.TEXTURE_2D, this.records, !0), Qb._unpackFlipY(!1);
          const Vb = this.ring.recordBits;
          for (let Hb = bb; Hb < Lb;) {
            const bb = Math.floor(Hb / Tb.n),
              Qb = Math.min(Lb, (bb + 1) * Tb.n);
            Yb.texSubImage2D(Yb.TEXTURE_2D, 0, Hb % Tb.n * 4, bb, 4 * (Qb - Hb), 1, Yb.RGBA_INTEGER, Yb.UNSIGNED_INT, Vb, Hb * Tb.g), Hb = Qb
          }
          Qb._bindTextureDirectly(Yb.TEXTURE_2D, null)
        }, this.id = bb;
        const Vb = Yb.MG();
        this.engine = Vb;
        const Hb = Math.max(1, Lb),
          Sb = Math.min(Hb, Tb.n);
        this.records = Vb.createRawTexture(null, 4 * Sb, Math.ceil(Hb / Sb), Ab.c.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, Ab.c.TEXTURE_NEAREST_SAMPLINGMODE, null, Ab.c.TEXTURETYPE_UNSIGNED_INTEGER)
      }
      animate() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.hT.getAnimationRatio() || 1;
        const Lb = this.hT.getFrameId();
        if (Lb === this.animatedFrame) return !1;
        const Qb = super.animate(bb);
        return Qb && (this.animatedFrame = Lb, this.ring.takeUploads(this.uploadSlots)), Qb
      }
      render() {
        return this.renderer.render(this)
      }
      rebuild() {}
      clone() {
        return null
      }
      prepareDraw(bb) {
        (0, Mb.e)(this, this.uniforms, this.uniformBits, bb);
        for (const Qb of Tb.q) this.uniforms[Qb] = this.uniformBits[Qb];
        var Lb;
        (0, Mb.g)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (Lb = this.ramp) || void 0 === Lb || Lb.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = Fb.b.CreateRGBATexture(this.rampTexels.texels, Tb.m, 1, this.hT, !1, !1, Ab.c.TEXTURE_NEAREST_SAMPLINGMODE))
      }
      releaseGl() {
        var bb;
        this.records.dispose(), null === (bb = this.ramp) || void 0 === bb || bb.dispose(), this.ramp = null
      }
    }
    const jb = "the context was lost before the programs linked";
    class Ib {
      constructor(bb, Lb) {
        this.hT = bb, this.reportFailure = Lb, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = kb, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32Array(4), this.warnOnce = (0, Xb.e)(), this.engine = bb.MG(), this.whiteRamp = Fb.b.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, bb, !1, !1, Ab.c.TEXTURE_NEAREST_SAMPLINGMODE);
        const Qb = this.linkPair(kb),
          Yb = null !== Qb && Qb !== jb ? this.linkPair(ib) : Qb;
        null === Yb && null !== Qb ? (console.warn(`GPU particles link their fallback here: ${Qb}`), this.reportFailure(Qb, !0)) : null !== Yb && this.fail(Yb === jb ? jb : null !== Qb && void 0 !== Qb ? Qb : Yb)
      }
      B5(bb, Lb) {
        const Qb = Tb.n * this.engine.getCaps().maxTextureSize;
        Lb > Qb && this.warnOnce(`capacity:${bb}`, `particle system ${bb} holds ${Qb} particles, not ${Lb}: its records texture's limit`);
        const Yb = new ob(bb, Math.min(Lb, Qb), this, this.hT);
        return this.hT.addParticleSystem(Yb), Yb
      }
      canDraw(bb) {
        var Lb, Qb;
        if (this.failed || null === (Lb = bb.texture) || void 0 === Lb || null === (Qb = Lb.mirror) || void 0 === Qb || !Qb.isReady()) return !1;
        for (const Yb of (0, wb.n)(bb.blendMode))
          if (!this.effectFor(Yb).isReady()) return !1;
        return !0
      }
      disposeStopped(bb) {
        this.hT._toBeDisposed.push(bb)
      }
      remove(bb) {
        this.hT.removeParticleSystem(bb), bb.releaseGl()
      }
      render(bb) {
        var Lb;
        if (!bb.isReady() || !bb.hasLiveParticles()) return 0;
        const {
          engine: Qb,
          hT: Yb,
          frame: Vb
        } = this;
        bb.prepareDraw(this.warnOnce), bb.drawOffset(Vb, 0), Vb[3] = bb.drawTime();
        const Hb = bb.ring.drawStart(),
          Sb = bb.ring.drawCount(),
          rb = null !== (Lb = bb.ramp) && void 0 !== Lb ? Lb : this.whiteRamp;
        Qb.setState(!1);
        for (const fb of (0, wb.n)(bb.blendMode)) {
          const Lb = this.effectFor(fb);
          Qb.enableEffect(Lb), Lb.setTexture("gpuParticleTexture", bb.texture.mirror), Lb.setTexture("gpuParticleRampTexture", rb), Lb._bindTexture("gpuParticleRecords", bb.records), Lb.setMatrix("gpuParticleView", Yb.getViewMatrix()), Lb.setMatrix("gpuParticleProjection", Yb.getProjectionMatrix()), Lb.setFloatArray4("gpuParticleSystem", bb.uniforms), Lb.setFloat4("gpuParticleFrame", Vb[0], Vb[1], Vb[2], Vb[3]), Lb.setFloat2("gpuParticleRange", Hb, Sb), Lb.setFloat("gpuParticleRamp", bb.uniforms[Tb.r.ramp]), Qb.bindBuffers(this.vertexBuffers, null, Lb), Qb.setAlphaMode((0, wb.j)(fb)), Qb.drawArraysType(Ab.c.MATERIAL_TriangleStripDrawMode, 0, 4, Sb), Lb._bindTexture("gpuParticleRecords", null)
        }
        return Qb.setAlphaMode(Ab.c.ALPHA_DISABLE), Sb
      }
      linkPair(bb) {
        this.shader = bb, this.pairFailure = null, this.linkingPair = !0;
        try {
          return this.effect = this.createEffect(bb, ""), this.multiplyEffect = this.createEffect(bb, "#define MULTIPLY_PASS"), this.awaitLink(this.effect), this.awaitLink(this.multiplyEffect), this.pairFailure
        } finally {
          this.linkingPair = !1
        }
      }
      awaitLink(bb) {
        const Lb = bb.getPipelineContext(),
          Qb = this.gl();
        Qb && null === this.pairFailure && (!Lb || Lb.isParallelCompiled && !Lb.program ? this.warnOnce("asyncProgram", "GPU particles: Babylon made a particle program asynchronously, so a failed link shows only after the first systems are made") : Lb.isParallelCompiled && Lb.program && (Qb.getProgramParameter(Lb.program, Qb.LINK_STATUS) || this.programFailed(function(bb, Lb, Qb) {
          if (bb.isContextLost()) return jb;
          for (const [Yb, Vb] of [
              ["VERTEX SHADER", Lb.vertexShader],
              ["FRAGMENT SHADER", Lb.fragmentShader]
            ]) {
            const Lb = Vb && !bb.getShaderParameter(Vb, bb.COMPILE_STATUS) ? bb.getShaderInfoLog(Vb) : null;
            if (Lb) return `${Yb} ${Lb}`
          }
          return bb.getProgramInfoLog(Qb) || "a program did not link"
        }(Qb, Lb, Lb.program))))
      }
      gl() {
        return this.engine._gl
      }
      effectFor(bb) {
        return bb === wb.e ? this.multiplyEffect : this.effect
      }
      createEffect(bb, Lb) {
        return this.engine.createEffect(bb, [], eb, Kb, Lb, void 0, void 0, ((Lb, Qb) => {
          var Yb;
          bb === this.shader && this.programFailed(null !== (Yb = this.gl()) && void 0 !== Yb && Yb.isContextLost() ? jb : function(bb) {
            const Lb = bb.split("\n    at ")[0];
            return /^\S*@\S*:\d+:\d+/.test(Lb) ? "a program failed, its log not in this browser's stack" : Lb.replace(/^Error: /, "")
          }(Qb))
        }))
      }
      programFailed(bb) {
        this.linkingPair ? this.pairFailure ??= bb : this.fail(bb)
      }
      fail(bb) {
        if (!this.failed) {
          this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${bb}`), this.reportFailure(bb, !1);
          for (const bb of this.hT.YC.slice()) bb instanceof ob && bb.disposeOnStop && bb.dispose()
        }
      }
    }
    var Eb = Qb(43994);
    class Ob extends Eb.e {
      createEffect() {
        const bb = super.createEffect(...arguments);
        return hb(bb), Bb.has(bb) || (Bb.add(bb), bb.onCompileObservable.add((() => {
          hb(bb)
        }))), bb
      }
    }
    const Bb = new WeakSet;

    function hb(bb) {
      bb._vertexSourceCodeBeforeMigration = "", bb._fragmentSourceCodeBeforeMigration = ""
    }
    var tb = Qb(44397),
      Cb = Qb(45212),
      qb = Qb(44137),
      ub = Qb(44367),
      cb = Qb(44362),
      yb = Qb(44275),
      Wb = Qb(45280),
      Db = Qb(41076),
      Ub = Qb(57234),
      Zb = Qb(57241),
      nb = Qb(57249),
      vb = Qb(44306),
      Rb = Qb(4962),
      db = Qb(40936),
      bL = Qb(44500),
      LL = Qb(41028),
      QL = Qb(40970);

    function YL(bb) {
      if (bb.visibility < 1 || !bb.isVisible || !bb.isEnabled() || bb.metadata[QL.f] || !bb.isReady()) return !0;
      const Lb = bb.bC;
      if (!Lb || 0 === Lb.length) return !0;
      for (let Qb = 0; Qb < Lb.length; Qb++) {
        const Yb = Lb[Qb],
          Vb = Yb.OG();
        if (!Vb || !Vb.isReadyForSubMesh(bb, Yb, !1)) return !0
      }
      return !1
    }
    class VL {
      constructor(bb, Lb) {
        this.gw = bb, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, Lb.onBeforeActiveMeshesEvaluationObservable.add((() => {
          this.armed = !0
        }))
      }
      NF(bb) {
        var Lb;
        const Qb = this.armed;
        if (this.armed = !1, this.vis = null, !Qb) return !1;
        this.culled = 0;
        const {
          gw: Yb
        } = this, Vb = null === (Lb = Yb.LO) || void 0 === Lb ? void 0 : Lb.visibility;
        if (!Vb || !bb || Yb.eF.dG) return !1;
        if (!(Yb.IF.zAb[0] >= LL.f)) return !1;
        const Hb = bb.getProjectionMatrix().m;
        if (0 !== Hb[15]) return !1;
        const Sb = Yb.uw,
          rb = bb.globalPosition,
          fb = this.eye;
        return fb[0] = rb.x + Sb[0], fb[1] = rb.y + Sb[1], fb[2] = rb.z + Sb[2], !!Vb.eyeClear(fb[0], fb[1], fb[2], bb.minZ, Hb, Yb.IF) && (this.vis = Vb, this.passable.clear(), this.count = 0, !0)
      }
      see(bb, Lb) {
        const Qb = this.count++;
        if (Qb === this.cellSlots.length) {
          const bb = new Int32Array(2 * Qb);
          bb.set(this.cellSlots), this.cellSlots = bb
        }
        this.cellSlots[Qb] = Lb, this.meshes[Qb] = bb
      }
      seeThrough(bb) {
        this.passable.add(bb)
      }
      finish(bb, Lb) {
        const {
          vis: Qb,
          eye: Yb,
          meshes: Vb,
          count: Hb,
          cellSlots: Sb
        } = this, {
          IF: rb
        } = this.gw, [fb, mb] = rb.zAb, Ab = null !== Qb && Qb.update(Yb[0], Yb[1], Yb[2], rb.lF, fb, mb, this.passable);
        let Fb = 0;
        for (let wb = 0; wb < Hb; wb++) {
          const Yb = Vb[wb];
          if (Ab) {
            const bb = 3 * Sb[wb];
            if (bb >= 0 && !Qb.isDrawn(Lb[bb], Lb[bb + 1], Lb[bb + 2])) {
              Fb++;
              continue
            }
          }
          vb.f.prototype.push.call(bb, Yb)
        }
        Vb.fill(null, 0, Hb), this.count = 0, this.vis = null, this.culled = Fb
      }
    }
    var HL = Qb(41008),
      SL = Qb(40953),
      rL = Qb(44475),
      fL = Qb(57256),
      mL = Qb(44484),
      AL = Qb(44415);
    let FL = 1;
    const wL = new WeakSet;

    function XL() {
      return FL
    }

    function GL() {
      FL = FL >= 1073741823 ? 1 : FL + 1
    }

    function TL(bb) {
      const Lb = bb.metadata;
      if (!Lb || !0 !== Lb[db.o]) return;
      const Qb = Lb[db.s],
        Yb = null === Qb || void 0 === Qb ? void 0 : Qb._noaStamps;
      if (!Qb || !Yb) return;
      const Vb = Qb.entries.indexOf(bb);
      Vb >= 0 && (Yb[Vb] = 0)
    }

    function kL(bb) {
      const Lb = bb.bC;
      for (let Qb = 0; Qb < Lb.length; Qb++) {
        const bb = Lb[Qb].OG();
        if (bb && !bb.isFrozen) return !1
      }
      for (let Qb = 0; Qb < Lb.length; Qb++) {
        const bb = Lb[Qb].OG();
        bb && wL.add(bb)
      }
      return !0
    }
    let iL = !1;
    const aL = new WeakSet;

    function lL(bb, Lb) {
      const Qb = bb[Lb];
      if ("function" !== typeof Qb) throw new Error(`terrainDrawState: Babylon has no ${Lb} to hook`);
      return Qb
    }

    function NL(bb, Lb, Qb, Yb, Vb) {
      const Hb = Qb.IF.lF,
        Sb = new Map;
      let rb = 0;
      const fb = new VL(Qb, bb),
        mb = new HL.e(Hb, bb.MG());
      ! function(bb) {
        if (aL.has(bb) || (aL.add(bb), bb.onContextLostObservable.add(GL), bb.pG.add(GL)), iL) return;
        iL = !0;
        const Lb = fL.c.prototype,
          Qb = lL(Lb, "_markSubMeshesAsDirty");
        Object.assign(Lb, {
          _markSubMeshesAsDirty(bb) {
            Qb.call(this, bb), TL(this)
          }
        });
        const Yb = lL(AL.d.prototype, "_syncParentEnabledState");
        Object.assign(AL.d.prototype, {
          _syncParentEnabledState() {
            Yb.call(this), TL(this)
          }
        });
        const Vb = lL(mL.b.prototype, "resetDrawCache");
        mL.b.prototype.resetDrawCache = function(bb, Lb) {
          Vb.call(this, bb, Lb), TL(this.getMesh())
        };
        const Hb = rL.c.prototype,
          Sb = lL(Hb, "markDirty");
        Hb.markDirty = function(bb) {
          Sb.call(this, bb), wL.has(this) && GL()
        };
        const rb = lL(Hb, "_markAllSubMeshesAsDirty");
        Object.assign(Hb, {
          _markAllSubMeshesAsDirty(bb) {
            rb.call(this, bb), wL.has(this) && GL()
          }
        })
      }(bb.MG());
      let Ab = new Float64Array(384),
        Fb = new Int32Array(64),
        wb = new Uint8Array(64),
        Xb = new Float64Array(64),
        Gb = new Int32Array(192),
        Tb = 0;
      const kb = [],
        ib = new Float64Array(24),
        ab = () => {
          const bb = kb.pop();
          return void 0 !== bb ? (Fb[bb] = 0, bb) : (Tb === Fb.length && (Ab = sL(Ab, new Float64Array(2 * Ab.length)), Fb = sL(Fb, new Int32Array(2 * Fb.length)), wb = sL(wb, new Uint8Array(2 * wb.length)), Xb = sL(Xb, new Float64Array(2 * Xb.length)), Gb = sL(Gb, new Int32Array(2 * Gb.length))), Tb++)
        },
        lb = bb => {
          const Lb = 6 * bb._noaSlot,
            Qb = bb.MAb[0],
            Yb = bb.MAb[1];
          Ab[Lb] = Qb.x, Ab[Lb + 1] = Qb.y, Ab[Lb + 2] = Qb.z, Ab[Lb + 3] = Yb.x, Ab[Lb + 4] = Yb.y, Ab[Lb + 5] = Yb.z
        },
        Nb = (bb, Lb, Qb) => {
          if (!Qb) return fb.see(bb, -1), !1;
          const Yb = YL(bb);
          return Yb && fb.seeThrough(Xb[Lb]), fb.see(bb, Lb), !Yb
        };
      let sb = -1;
      return bb.getActiveMeshCandidates = () => {
        const Qb = bb.frustumPlanes,
          Yb = Lb._selectionContent;
        Yb.reset(), (Qb => {
          const Yb = bb.frustumPlanes;
          rb = rb + 1 | 0 || 1;
          const Vb = Lb.blocks,
            Hb = fb.NF(bb.activeCamera),
            Sb = Hb && !0;
          if (Sb) {
            const Lb = bb.MG().currentRenderPassId;
            Lb !== sb && (sb = Lb, GL())
          }
          const mb = XL(),
            Xb = Sb && !1;
          Vb.length > 0 && function(bb, Lb) {
            for (let Qb = 0; Qb < 6; Qb++) {
              const Yb = bb[Qb],
                Vb = Yb.normal;
              Lb[4 * Qb] = Vb.x, Lb[4 * Qb + 1] = Vb.y, Lb[4 * Qb + 2] = Vb.z, Lb[4 * Qb + 3] = Yb.d
            }
          }(Yb, ib);
          const Tb = Ab,
            kb = Fb,
            ab = wb;
          for (let bb = 0; bb < Vb.length; bb++) {
            const Lb = Vb[bb];
            if (!bL.e.IsInFrustum(Lb.MAb, Yb)) continue;
            const Ab = Lb.entries;
            {
              const bb = Lb._noaSlots,
                Yb = Lb._noaStamps,
                Vb = Lb._noaTerrain;
              for (let Lb = 0; Lb < Ab.length; Lb++) {
                const Fb = bb[Lb];
                if (kb[Fb] !== rb && (kb[Fb] = rb, ab[Fb] = xL(Tb, 6 * Fb, ib) ? 1 : 0), 0 === ab[Fb]) continue;
                const wb = Ab[Lb];
                if (Sb && Yb[Lb] === mb) Xb && 1 === Vb[Lb] && YL(wb) && 0, fb.see(wb, 1 === Vb[Lb] ? Fb : -1);
                else if (Sb) {
                  Yb[Lb] = mb;
                  const bb = !0 === wb.metadata[SL.i];
                  Vb[Lb] = bb ? 1 : 0;
                  const Qb = Nb(wb, Fb, bb);
                  !bb || Qb && kL(wb) || (Yb[Lb] = 0)
                } else Hb ? Nb(wb, Fb, !0 === wb.metadata[SL.i]) : vb.f.prototype.push.call(Qb, wb)
              }
              continue
            }
          }
          Hb && fb.finish(Qb, Gb)
        })(Yb), mb.apply(Yb, bb.activeCamera);
        const Hb = Lb.pAb;
        for (let bb = 0; bb < Hb.length; bb++) {
          const Lb = Hb[bb];
          Lb.isEnabled() && vb.f.prototype.push.call(Yb, Lb)
        }
        return Vb(Yb, Qb), Yb
      }, {
        oAb: () => fb.culled,
        Mrb: (bb, Lb) => {
          const Vb = Math.floor(Lb[0] / Hb),
            rb = Math.floor(Lb[1] / Hb),
            fb = Math.floor(Lb[2] / Hb),
            mb = `${Vb}|${rb}|${fb}`;
          let Ab = Sb.get(mb);
          if (!Ab) {
            const bb = [0, 0, 0];
            Qb.THb([Vb * Hb - 1, rb * Hb - 1, fb * Hb - 1], null, bb), Ab = Object.assign(Yb(bb, Hb + 2), {
              jAb: mb,
              IAb: 0,
              _selectionId: 0,
              _inFrustum: !1,
              _noaSlot: ab()
            }), lb(Ab), Xb[Ab._noaSlot] = (0, Rb.f)(Vb, rb, fb), Gb[3 * Ab._noaSlot] = Vb, Gb[3 * Ab._noaSlot + 1] = rb, Gb[3 * Ab._noaSlot + 2] = fb, Sb.set(mb, Ab)
          }
          Ab.IAb++, bb.metadata[db.t] = Ab
        },
        h_: bb => {
          const Lb = bb.metadata[db.t];
          Lb && (Lb.IAb--, Lb.IAb <= 0 && (Sb.delete(Lb.jAb), kb.push(Lb._noaSlot)), bb.metadata[db.t] = null)
        },
        KAb: (bb, Lb) => {
          const Qb = bb,
            Yb = Lb.metadata[db.t];
          (Qb._noaSlots ??= []).push(Yb._noaSlot), (Qb._noaStamps ??= []).push(0), (Qb._noaTerrain ??= []).push(0), Qb.entries.push(Lb)
        },
        removeEntry: (bb, Lb) => {
          const Qb = bb,
            Yb = Qb.entries,
            Vb = Yb.indexOf(Lb);
          if (Vb < 0) return;
          const Hb = Qb._noaSlots,
            Sb = Qb._noaStamps,
            rb = Qb._noaTerrain,
            fb = Yb.length - 1;
          Yb[Vb] = Yb[fb], Hb[Vb] = Hb[fb], Sb[Vb] = Sb[fb], rb[Vb] = rb[fb], Yb.pop(), Hb.pop(), Sb.pop(), rb.pop()
        },
        nYb: bb => {
          for (const Lb of Sb.values()) {
            Lb.xAb.EAb(bb), Lb.sAb.EAb(bb);
            for (const Qb of Lb.MAb) Qb.EAb(bb);
            lb(Lb)
          }
        }
      }
    }

    function sL(bb, Lb) {
      return Lb.set(bb), Lb
    }

    function xL(bb, Lb, Qb) {
      const Yb = bb[Lb],
        Vb = bb[Lb + 1],
        Hb = bb[Lb + 2],
        Sb = bb[Lb + 3],
        rb = bb[Lb + 4],
        fb = bb[Lb + 5];
      for (let mb = 0; mb < 24; mb += 4) {
        const bb = Qb[mb],
          Lb = Qb[mb + 1],
          Ab = Qb[mb + 2];
        if (!(bb * (bb >= 0 ? Sb : Yb) + Lb * (Lb >= 0 ? rb : Vb) + Ab * (Ab >= 0 ? fb : Hb) + Qb[mb + 3] >= 0)) return !1
      }
      return !0
    }
    var zL = Qb(41355);
    class PL {
      constructor(bb, Lb) {
        var Qb = bb.hT;
        Qb.Hrb(new nb.b(Qb));
        var Yb = new Ub.e(fb);
        Qb.BAb = Yb, Yb.blocks = [];
        var Vb, Hb = {},
          rb = [];
        this.textPlanes = rb, this.oAb = () => Vb.oAb(), this.nYb = bb => {
          Ab(Yb, bb), Vb.nYb(bb)
        }, this.Mrb = (Lb, Qb, Sb) => {
          if (!Lb.metadata) throw new Error("Mesh should have mesh.metadata property");
          if (!Lb.metadata[db.s] && !Lb.metadata[db.m]) {
            if (!Qb) {
              var fb = Yb.pAb;
              if (Lb.metadata[db.y] && !Lb.parent) {
                fb = rb;
                var Ab = Lb.W9().tAb;
                Lb.metadata[db.A] = Ab.center.length() + Ab.radius, Lb.oG = !0
              }
              return fb.push(Lb), Lb.metadata[db.i] = fb, void(Lb.metadata[db.m] = !0)
            }
            var wb = Math.floor(Sb[0] / mb),
              Xb = Math.floor(Sb[1] / mb),
              Gb = Math.floor(Sb[2] / mb),
              Tb = wb + "|" + Xb + "|" + Gb,
              kb = Hb[Tb];
            if (!kb) {
              var ib = [wb * mb, Xb * mb, Gb * mb],
                ab = [0, 0, 0];
              bb.gw.THb(ib, null, ab), kb = Fb(ab, mb), Yb.blocks.push(kb), Hb[Tb] = kb, kb.jAb = Tb
            }
            Vb.Mrb(Lb, Sb), Vb.KAb(kb, Lb), kb.IAb = (kb.IAb || 0) + 1, Lb.metadata[db.s] = kb, Lb.metadata[db.o] = !0, Lb.oG = !0
          }
        }, this.h_ = bb => {
          if (bb.metadata) {
            bb.metadata[db.m] && ((0, Rb.m)(bb.metadata[db.i], bb), bb.metadata[db.m] = !1), bb.metadata[db.i] === rb && (bb.oG = !1), bb.metadata[db.i] = void 0, bb.metadata[db.A] = void 0;
            var Lb = bb.metadata[db.s];
            Lb && Lb.entries && (bb.metadata[db.o] && Vb.removeEntry(Lb, bb), Lb.IAb--, Lb.IAb <= 0 && (delete Hb[Lb.jAb], (0, Rb.m)(Yb.blocks, Lb))), Vb.h_(bb), bb.metadata[db.s] = null, bb.metadata[db.o] = !1
          }
        }, this.MYb = function(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (bb.metadata[db.s]) {
            if (bb.metadata[db.o] === Lb) return;
            var Qb = bb.metadata[db.s];
            Qb && Qb.entries && (Lb ? Vb.KAb(Qb, bb) : Vb.removeEntry(Qb, bb)), bb.metadata[db.o] = Lb
          } else {
            if (bb.metadata[db.m] === Lb) return;
            var Hb = bb.metadata[db.i] || Yb.pAb;
            Lb ? Hb.push(bb) : (0, Rb.m)(Hb, bb), bb.metadata[db.m] = Lb
          }
        };
        var fb = () => {},
          mb = Lb * bb.gw.IF.lF,
          Ab = (bb, Lb) => {
            bb.blocks.forEach((bb => {
              bb.xAb.EAb(Lb), bb.sAb.EAb(Lb), bb.MAb.forEach((bb => bb.EAb(Lb))), bb.blocks && Ab(bb, Lb)
            }))
          },
          Fb = (bb, Lb) => {
            var Qb = new Sb.jG(bb[0], bb[1], bb[2]),
              Yb = new Sb.jG(bb[0] + Lb, bb[1] + Lb, bb[2] + Lb);
            return new Zb.d(Qb, Yb, void 0, void 0, void 0, fb)
          };
        Vb = NL(Qb, Yb, bb.gw, Fb, ((bb, Lb) => {
          for (var Qb = 0; Qb < rb.length; Qb++) {
            var Yb = rb[Qb];
            Yb.isEnabled(!1) && ((0, zL.b)(Yb, Lb) && vb.f.prototype.push.call(bb, Yb))
          }
        }))
      }
    }

    function gL(bb) {
      const {
        holderPosition: Lb,
        holderRotation: Qb,
        GQb: Yb,
        fov: Vb,
        near: Hb,
        far: Sb
      } = bb.model.XQb, rb = bb.DAb;
      rb.position.vYb(Lb[0], Lb[1], Lb[2]), rb.rotation.vYb(Qb[0], Qb[1], Qb[2]);
      const fb = bb.camera;
      fb.position.vYb(Yb[0], Yb[1], Yb[2]), fb.fov = Vb, fb.minZ = Hb, fb.maxZ = Sb
    }

    function JL(bb) {
      const Lb = bb.MG(),
        Qb = Lb,
        Yb = Qb._gl;
      if (!Yb || Qb.ST < 2 || Lb.Irb || Yb.getParameter(Yb.DEPTH_BITS) < 24) return !1;
      const Vb = bb._renderingManager,
        Hb = Vb.getRenderingGroup(-1),
        Sb = Vb.getRenderingGroup(0),
        rb = ub.d.prototype.render;
      return Hb.render = function(bb, Lb, Qb, Yb, Vb, Hb, fb, mb, Ab) {
        (bb || Sb._empty) && rb.call(this, bb, Lb, Qb, Yb, Vb, Hb, fb, mb, Ab)
      }, Sb.render = function(bb, Qb, Vb, Sb) {
        let fb = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          mb = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Fb = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          wb = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          Xb = arguments.length > 8 ? arguments[8] : void 0;
        bb ? rb.call(this, bb, Qb, Vb, Sb, fb, mb, Fb, wb, Xb) : (Lb.setAlphaMode(Ab.c.ALPHA_DISABLE), rb.call(this, null, !1, !1, Sb, fb, mb, Fb, !1), Hb._empty || (Yb.depthRange(1, 1), rb.call(Hb, null, Qb, Vb, Sb, fb, mb, Fb, wb, Xb), Yb.depthRange(0, 1)), rb.call(this, null, Qb, Vb, Sb, !1, !1, !1, wb, Xb))
      }, !0
    }

    function eL(bb, Lb) {
      return [Lb, Db.h].map(((Lb, Qb) => {
        const Yb = new Vb.e("light", Sb.jG.FromArray(Lb), bb);
        return Yb.diffuse = Hb.Color3.FromArray([1, 1, 1]), Yb.specular = Hb.Color3.FromArray([1, 1, 1]), Yb.intensity = Db.d[Qb], Yb
      }))
    }
    class KL extends fb.c {
      constructor() {
        super(...arguments), this.heldTexture = null
      }
      get texture() {
        return this.heldTexture
      }
      set texture(bb) {
        var Lb;
        this.heldTexture = bb, this.particleTexture = null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.mirror) && void 0 !== Lb ? Lb : null
      }
      isEmitting() {
        return this.isStarted() && !this._stopped
      }
      dispose() {
        let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        bb && (this.particleTexture = null, (0, mb.K)(this.heldTexture), this.heldTexture = null), super.dispose(bb, Lb, Qb)
      }
    }

    function pL(bb, Lb, Qb, Yb) {
      return Lb && !Lb.failed ? Lb.B5(Qb, Yb) : new KL(Qb, Yb, bb)
    }
    const ML = new WeakMap;

    function oL(bb, Lb, Qb) {
      var Yb;
      let Vb = null !== (Yb = ML.get(bb)) && void 0 !== Yb ? Yb : null;
      return !Vb && bb.MG().ST >= 2 && (Vb = new Ib(bb, (Lb => {
        console.error(`Particle programs failed in scene ${bb.uid}: ${Lb}`)
      })), ML.set(bb, Vb)), pL(bb, Vb, Lb, Qb)
    }
    const jL = Yb.e.Zero();
    const IL = {
      eSb: function(bb, Lb) {
        return new Ob(bb, Lb.K4, {
          preserveDrawingBuffer: Lb.preserveDrawingBuffer,
          powerPreference: "high-performance",
          alpha: !1,
          stencil: !1
        })
      },
      nAb: function(bb, Lb) {
        ! function(bb, Lb, Qb) {
          const Yb = new yb.c(bb.engine);
          bb.hT = Yb, Yb.detachControl(), Yb.autoClear = !1, cb.d.MIN_RENDERINGGROUPS = -1;
          for (let Hb = cb.d.MIN_RENDERINGGROUPS; Hb <= 1; Hb++) Yb.setRenderingOrder(Hb, ub.d.PainterSortCompare, ub.d.PainterSortCompare, ub.d.PainterSortCompare);
          Yb.setRenderingAutoClearDepthStencil(0, !1), qb.e.Enabled = !1, bb.cAb = new PL(bb, Math.round(Lb.yAb)), bb.DAb = new Cb.b("camHolder", Yb), bb.camera = new tb.e("camera", new Sb.jG(0, 0, 0), Yb), bb.camera.parent = bb.DAb, gL(bb), (0, Db.j)(bb, ((bb, Lb, Qb) => (0, Wb.d)(Lb, Qb, bb.hT))), Yb.clearColor = Hb.c.FromArray(Lb.clearColor), Yb.ambientColor = Hb.Color3.FromArray(Lb.ambientColor);
          const Vb = Qb(Yb, Lb.ZAb);
          Yb.onNewLightAddedObservable.add((bb => {
            Vb.some((Lb => Lb === bb)) || console.error(`Light "${bb.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
          })), Yb.skipPointerMovePicking = !0
        }(bb, Lb, eL), JL(bb.hT)
      },
      WAb: gL,
      setBabylonFog: function(bb, Lb, Qb, Yb) {
        const Vb = bb.hT;
        Vb.fogMode = 3, Vb.fogStart = Lb, Vb.fogEnd = Qb, Vb.fogColor.set(Yb[0], Yb[1], Yb[2])
      },
      RAb: function(bb, Lb, Qb) {
        return bb.engine.ST >= 2 && !bb.dAb && (bb.dAb = new Ib(bb.hT, bb.LFb)), pL(bb.hT, bb.dAb, Lb, Qb)
      },
      YFb: function(bb, Lb) {
        bb.hT.YC.forEach((Qb => {
          if (Qb instanceof ob) return void Qb.nYb(Lb, bb.gw.uw);
          const Yb = Qb;
          if (Yb.emitter.getConnectedParticleSystems)
            for (const bb of Yb._particles) bb.position.set(bb.position.x - Lb[0], bb.position.y - Lb[1], bb.position.z - Lb[2]);
          else {
            if (!Yb.worldOffset) throw new Error("Particle system has no world offset");
            Yb.worldOffset.x = -bb.gw.uw[0], Yb.worldOffset.y = -bb.gw.uw[1], Yb.worldOffset.z = -bb.gw.uw[2]
          }
        }))
      },
      linesFromArrays: function(bb, Lb, Qb) {
        const Yb = new rb.d(Lb, bb.hT, null, void 0, void 0, !1);
        return (0, Wb.c)(Lb, Qb, bb.hT, Yb), Yb
      },
      tT: TL,
      QFb: function(bb, Lb) {
        return jL.origin.qD(Lb.origin), jL.direction.qD(Lb.direction), jL.length = Lb.length, jL.epsilon = Lb.epsilon, jL.QFb(bb, !1, void 0, !1, void 0, !0).pickedPoint
      }
    }
  },
  45233: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => ub,
      c: () => lb,
      f: () => nb
    });
    var Yb = Qb(44453),
      Vb = Qb(45239),
      Hb = Qb(45284),
      Sb = Qb(45242),
      rb = Qb(41415),
      fb = Qb(41420),
      mb = Qb(41424),
      Ab = Qb(41432),
      Fb = Qb(40841),
      wb = Qb(40806),
      Xb = Qb(40811),
      Gb = Qb(45250),
      Tb = Qb(40775),
      kb = Qb(40792),
      ib = Qb(40765);

    function ab(bb, Lb) {
      return Object.assign((function(bb, Qb, Yb, Vb) {
        return Lb(this.featureState, bb, Qb, Yb, Vb)
      }), {
        AF: bb
      })
    }

    function lb(bb) {
      const Lb = class extends Gb.c {
          constructor(Lb, Qb) {
            const Yb = (0, kb.cb)(Lb),
              Vb = Yb && (0, kb.z)(Yb, bb.name);
            for (var Hb = arguments.length, Sb = new Array(Hb > 2 ? Hb - 2 : 0), rb = 2; rb < Hb; rb++) Sb[rb - 2] = arguments[rb];
            super(Lb, bb.name, bb.priority, Vb ? Vb.defines : bb.defines(...Sb), !1), this.featureState = void 0, this.featureState = Qb, this._pluginManager._addPlugin(this), this._enable(!0), (0, kb.B)(this._material, bb, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return bb.className
          }
          isCompatible(bb) {
            return bb === ib.d.GLSL || bb === ib.d.WGSL
          }
        },
        Qb = (0, Tb.g)(bb);
      for (const [Yb, Vb] of Object.entries(Tb.b)) {
        const Hb = bb[Yb];
        if (Hb) {
          const bb = Qb[Yb];
          Object.defineProperty(Lb.prototype, Vb, {
            value: ab(Hb, bb),
            writable: !0,
            configurable: !0
          })
        }
      }
      return Lb
    }
    class Nb extends(lb(rb.b)) {}
    var sb = Qb(43994),
      xb = Qb(45254),
      zb = Qb(45262);

    function Pb(bb, Lb, Qb) {
      return (0, zb.e)(Qb, Lb.urls, (() => async function(bb, Lb, Qb) {
        const {
          width: Yb
        } = bb[0].getSize(), Vb = bb.map(((bb, Qb) => {
          var Vb;
          const Hb = Math.round(bb.getSize().height / Yb),
            Sb = null === Lb || void 0 === Lb ? void 0 : Lb[Qb];
          return {
            pixels: Sb && Sb.byteLength === Yb * Yb * Hb * 4 ? Sb : null !== (Vb = gb.get(bb.getInternalTexture())) && void 0 !== Vb ? Vb : bb._readPixelsSync(),
            layers: Hb
          }
        })), Hb = Math.min(Qb.MG().getCaps().texture2DArrayMaxLayerCount, 256), rb = (0, zb.b)(Vb, Yb, Hb).map((bb => {
          let {
            pixels: Lb,
            layers: Vb
          } = bb;
          return {
            atlas: new xb.d(Lb, Yb, Yb, Vb, sb.e.TEXTUREFORMAT_RGBA, Qb, !0, !1, Sb.c.NEAREST_NEAREST_MIPLINEAR),
            layers: Vb
          }
        }));
        return bb.forEach(((bb, Lb) => {
          const Yb = bb.getInternalTexture();
          gb.has(Yb) || (! function(bb, Lb) {
            const Qb = Lb.createRawTexture(new Uint8Array(4), 1, 1, sb.e.TEXTUREFORMAT_RGBA, !1, !1, Sb.c.NEAREST_SAMPLINGMODE);
            bb._hardwareTexture.release(), Lb.unbindAllTextures(), Qb._swapAndDie(bb, !1)
          }(Yb, Qb.MG()), gb.set(Yb, Vb[Lb].pixels))
        })), rb
      }(bb, Lb.pixels, Qb)))
    }
    const gb = new WeakMap;
    var Jb = Qb(41437);
    class eb extends(lb(fb.f)) {
      constructor(bb, Lb) {
        super(bb, Lb), this.loaded = new Set, this.mirrors = void 0, this.mirrors = Lb.textures.map((bb => bb.mirror)), Lb.useWebGL2 && !Lb.imagesPerAtlas.length && Lb.textureAtlases.splice(0, Lb.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((bb, Lb) => {
          bb.onLoadObservable.add((bb => {
            this.setTextureArrayData(bb, Lb).catch((bb => {
              console.error(`Failed to build the texture arrays, at atlas ${Lb}`, bb)
            }))
          }))
        })), (0, Jb.g)(Lb, bb.shaderLanguage)
      }
      async setTextureArrayData(bb, Lb) {
        const Qb = this.featureState,
          {
            width: Yb,
            height: Vb
          } = bb.getSize(),
          Hb = this._material.shaderLanguage;
        if (!Qb.useWebGL2) return void(0, Jb.d)(this._material, Qb, Lb, Yb, Math.round(Vb / Yb), Hb);
        if (this.loaded.add(Lb), this.loaded.size < this.mirrors.length) return;
        const Sb = await Pb(this.mirrors, Qb.sources, this._material.N_());
        (0, Jb.b)(this._material, Qb, Sb, Yb, Hb)
      }
    }
    var Kb = Qb(45270),
      pb = Qb(44495),
      Mb = Qb(40620),
      ob = Qb(45277),
      jb = Qb(44613),
      Ib = Qb(44484),
      Eb = Qb(45212),
      Ob = Qb(41056),
      Bb = Qb(45280);
    class hb extends Kb.e {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const tb = {
      Mesh: ob.d,
      TransformNode: Eb.b,
      VF: Kb.e,
      VertexBuffer: Kb.h,
      BoundingInfo: pb.b,
      jG: Mb.jG,
      ArenaBuffer: hb,
      SubMesh: Ib.b,
      VertexData: jb.c,
      MirroredGeometry: Bb.b,
      meshFromArrays: Bb.c,
      plainMeshFromArrays: Bb.d
    };
    (0, Ob.f)(tb);
    var Cb = Qb(40872);
    class qb extends(lb(Ab.g)) {
      constructor(bb, Lb) {
        if (super(bb, Lb), bb instanceof Yb.StandardMaterial && Lb.dirLightCount > 0) {
          const Lb = bb,
            Qb = Lb._blockDirtyMechanism;
          Lb._blockDirtyMechanism = !0, bb.disableLighting = !0, Lb._blockDirtyMechanism = Qb;
          const Yb = (0, kb.cb)(bb);
          Yb && (Yb.disableLighting = !0, (0, kb.bb)(Yb))
        }(0, Cb.j)(bb)
      }
      dispose(bb) {
        (0, Cb.n)(this._material), super.dispose(bb)
      }
    }

    function ub(bb, Lb) {
      if (!(Lb instanceof Yb.StandardMaterial) || Lb.specularTexture) return;
      const {
        r: Qb,
        g: Vb,
        b: Hb
      } = Lb.specularColor;
      0 === Qb && 0 === Vb && 0 === Hb && (bb.SPECULARTERM = !1)
    }(0, Ab.f)({
      disableUnusedSpecularTerm: ub
    });
    var cb = Qb(40822),
      yb = Qb(41069);
    const Wb = new RegExp(`^#define ${mb.c}\\s*$`, "m");
    class Db extends(lb(mb.e)) {
      constructor(bb, Lb) {
        super(bb, Lb), this.lG = !1, Lb.ditherOnlyWhileFading && (yb.d.add(bb), this.prewarmDitherTwins(bb))
      }
      prewarmDitherTwins(bb) {
        const Lb = new WeakSet;
        bb.onEffectCreatedObservable.add((Qb => {
          let {
            effect: Yb,
            subMesh: Vb
          } = Qb;
          if (this.featureState.prewarmingDither || Lb.has(Yb)) return;
          Lb.add(Yb);
          const Hb = null === Vb || void 0 === Vb ? void 0 : Vb.getMesh();
          Hb && !Wb.test(Yb.defines) && bb.N_().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(Hb) || Lb.delete(Yb)
          }))
        }))
      }
      prewarmDither(bb) {
        if (this.lG || bb.nC()) return !1;
        const Lb = new Ib.b(0, 0, 0, 0, 0, bb, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(bb, Lb)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== Lb.effect
      }
      dispose(bb) {
        this.lG = !0, super.dispose(bb)
      }
    }
    class Ub extends(lb(Fb.c)) {}
    const Zb = new Map;

    function nb(bb, Lb) {
      Zb.set(bb, Lb)
    }
    nb(rb.b, Nb), nb(fb.f, eb), nb(mb.e, Db), nb(Ab.g, qb), nb(Fb.c, Ub), (0, wb.b)({
      create: (bb, Lb) => {
        const Qb = new Yb.StandardMaterial(bb.name, Lb);
        return (0, cb.n)(bb, Qb), Qb.detailMap._pluginDefineNames
      },
      write: (bb, Lb, Qb) => {
        (0, cb.P)(bb.mirror, Lb, Qb)
      },
      addFeature: (bb, Lb, Qb) => {
        const Yb = Zb.get(Lb.feature);
        if (!Yb) throw new Error(`${Lb.feature.name} has no plugin class (registerPluginClass)`);
        new Yb(bb.mirror, Lb.state, ...Qb)
      },
      texture: (bb, Lb, Qb) => {
        let {
          url: Yb,
          noMipmap: Vb,
          invertY: Hb,
          samplingMode: rb,
          data: fb,
          sets: mb
        } = Qb;
        if (!fb) {
          const Qb = new Sb.c(Yb, Lb, Vb, Hb, rb, null, ((bb, Lb) => {
            (0, Xb.ab)(Yb, (0, Xb.pb)(bb, Lb))
          }));
          return Object.assign(Qb, mb), void(0, Xb.R)(bb, Qb)
        }
        const Ab = {},
          Fb = new Promise(((bb, Lb) => {
            Ab.onLoad = bb, Ab.onError = (bb, Qb) => {
              Lb(new Error(`${fb.context}: ${(null===Qb||void 0===Qb?void 0:Qb.message)||bb||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: wb,
            bytes: Gb,
            label: Tb
          } = fb,
          kb = {
            noMipmap: Vb,
            invertY: !1,
            samplingMode: rb,
            ...Ab,
            mimeType: wb,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          ib = new Sb.c(null, Lb, kb);
        cb.q.set(ib, Fb), Object.assign(ib, mb), ib.updateURL(Yb, Gb);
        const ab = ib.getInternalTexture();
        ab && (ab.label = Tb), bb.uvSet = ib.coordinatesIndex, bb.matrix.set((0, cb.K)(ib)), (0, Xb.R)(bb, ib)
      },
      cube: (bb, Lb, Qb) => {
        let {
          rootUrl: Yb,
          files: Hb,
          noMipmap: rb,
          luminance: fb
        } = Qb;
        const {
          samplingMode: mb
        } = bb.sampler, Ab = mb === (0, Xb.I)(rb) ? null : () => {
          (0, cb.J)(Fb, mb)
        }, Fb = new Vb.c(Yb, Lb, null, rb, Hb, Ab, null, (0, Xb.E)(fb));
        Fb.coordinatesMode = Sb.c.SKYBOX_MODE, (0, Xb.R)(bb, Fb)
      },
      canvas: (bb, Lb, Qb) => {
        let {
          width: Yb,
          height: Vb,
          mipmaps: rb,
          samplingMode: fb,
          hasAlpha: mb = !1,
          wrap: Ab = Sb.c.CLAMP_ADDRESSMODE
        } = Qb;
        const Fb = new Hb.b(Lb, {
          width: Yb,
          height: Vb
        }, bb, rb, fb);
        Fb.hasAlpha = mb, Fb.wrapU = Ab, Fb.wrapV = Ab;
        const wb = (0, cb.y)(Fb);
        return (0, cb.z)(wb, Fb), wb
      }
    })
  },
  45280: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Ab,
      c: () => Fb,
      d: () => wb
    });
    var Yb = Qb(45270),
      Vb = Qb(44258),
      Hb = Qb(44495),
      Sb = Qb(44617),
      rb = Qb(45277),
      fb = Qb(44613),
      mb = Qb(40919);
    class Ab extends Sb.b {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (bb, Lb) => {
          this.releaseUnlessInstanced(Lb)
        }, this.onLinked = null
      }
      link(bb) {
        var Lb;
        (0, mb.n)(bb), this.model = bb, null === (Lb = this.onLinked) || void 0 === Lb || Lb.call(this, bb)
      }
      relink() {
        this.release();
        const bb = [];
        for (const Vb of Object.values(this._vertexBuffers))
          if (!Vb.getIsInstanced()) {
            const {
              byteOffset: Lb,
              byteStride: Qb,
              type: Yb,
              normalized: Hb
            } = Vb;
            bb.push({
              kind: Vb.getKind(),
              data: Vb.getData(),
              offset: Lb,
              stride: Qb,
              components: Vb.getSize(),
              glType: Yb,
              isNormalized: Hb
            })
          } const Lb = this._indices.length ? this._indices : null,
          {
            minimum: Qb,
            maximum: Yb
          } = this.extend;
        this.link(new mb.e(bb, Lb, this.getTotalVertices(), new Float64Array(Qb.hrb()), new Float64Array(Yb.hrb())))
      }
      copy(bb) {
        if (!this.model) return super.copy(bb);
        const Lb = new Ab(bb, this.N_()),
          Qb = this.trb(void 0, !0);
        Qb && Lb.setIndices(Qb);
        let Sb = !1;
        for (const Hb in this._vertexBuffers) {
          const bb = this._vertexBuffers[Hb],
            Qb = bb.getData();
          if (!Qb) continue;
          const rb = bb.getSize(),
            {
              type: fb,
              byteOffset: mb,
              byteStride: Ab,
              normalized: Fb
            } = bb;
          Sb ||= bb.isUpdatable();
          const wb = bb.getIsInstanced() ? (Qb instanceof Array ? 4 * Qb.length : Qb.byteLength) / Ab : this.getTotalVertices(),
            Xb = (0, Vb.u)(Qb, rb, fb, mb, Ab, wb, !0),
            Gb = {
              updatable: bb.isUpdatable(),
              stride: rb,
              type: fb,
              normalized: Fb,
              takeBufferOwnership: !0,
              instanced: bb.getIsInstanced()
            };
          Lb.setVerticesBuffer(new Yb.h(this.MG(), Xb, Hb, Gb), wb)
        }
        return Lb._updatable = Sb, Lb._boundingInfo = new Hb.b(this.extend.minimum, this.extend.maximum), Lb.relink(), Lb
      }
      static mergeMeshes(bb, Lb, Qb, Yb, Vb, Hb) {
        const fb = bb[0].N_(),
          mb = new rb.d(bb[0].name + "_merged", fb),
          Fb = new Ab(Sb.b.RandomId(), fb, void 0, !1, mb);
        try {
          if (!rb.d.MergeMeshes(bb, Lb, Qb, mb, Vb, Hb)) return mb.dispose(), null
        } catch (wb) {
          throw mb.dispose(), wb
        }
        return Fb.relink(), mb
      }
      removeVerticesData(bb) {
        this.releaseUnlessInstanced(bb), super.removeVerticesData(bb)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(bb) {
        var Lb;
        bb && null !== (Lb = this.getVertexBuffer(bb)) && void 0 !== Lb && Lb.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, mb.u)(this.model), this.model = null)
      }
    }

    function Fb(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new rb.d(bb, Qb);
      const Vb = (0, mb.j)(Lb),
        {
          positions: Hb,
          normals: Fb,
          uvs: wb,
          indices: Xb,
          named: Gb = {}
        } = Lb,
        Tb = new fb.c;
      Tb.positions = Hb, Tb.normals = null !== Fb && void 0 !== Fb ? Fb : null, Tb.uvs = null !== wb && void 0 !== wb ? wb : null, Tb.indices = Xb;
      const kb = new Ab(Sb.b.RandomId(), Qb, Tb, !1, Yb);
      for (const {
          kind: Sb,
          components: rb
        }
        of Vb.vertexAttributes) Sb in Gb && Yb.setVerticesData(Sb, Gb[Sb], !1, rb);
      return kb.link(Vb), Yb
    }

    function wb(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Vb = new rb.d(bb, Qb),
        {
          positions: Hb,
          normals: Sb,
          uvs: mb,
          indices: Ab
        } = Lb;
      return Object.assign(new fb.c, {
        positions: Hb,
        normals: Sb,
        uvs: mb,
        indices: Ab
      }).applyToMesh(Vb, Yb), Vb
    }
  },
  42385: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Yb,
      g: () => Sb,
      j: () => Hb,
      m: () => Vb,
      n: () => rb,
      p: () => mb,
      q: () => Ab,
      r: () => fb
    });
    const Yb = 16,
      Vb = 256,
      Hb = {
        position: 0,
        time: 3,
        direction: 4,
        lifeTime: 7,
        size: 8,
        seed: 9,
        colour: 12
      },
      Sb = 16,
      rb = 256,
      fb = {
        gravity: 0,
        colorCount: 3,
        colorDead: 4,
        velocityCount: 8,
        remapCount: 9,
        ramp: 10,
        colorPositions: 12,
        color1: 12 + Yb,
        color2: 12 + 5 * Yb,
        Xk: 12 + 9 * Yb,
        remap: 12 + 13 * Yb
      },
      mb = 12 + 17 * Yb,
      Ab = [fb.colorCount, fb.velocityCount, fb.remapCount, fb.ramp]
  },
  42378: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => kb,
      e: () => lb
    });
    var Yb = Qb(40659),
      Vb = Qb(40620),
      Hb = Qb(40811),
      Sb = Qb(42385);
    class rb {
      constructor(bb) {
        this.capacity = bb, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
        const Lb = Math.max(1, bb);
        this.records = new Float32Array(Lb * Sb.g), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(Lb).fill(-1 / 0)
      }
      restart() {
        this.cursor = 0, this.highWater = 0
      }
      clear() {
        this.deaths.fill(-1 / 0), this.restart(), this.uploadFrom = -1, this.wrapTo = 0
      }
      freeSlot(bb) {
        const Lb = this.capacity;
        for (let Qb = 0; Qb < Lb; Qb++) {
          const Qb = this.cursor;
          if (this.cursor = Qb + 1 === Lb ? 0 : Qb + 1, this.deaths[Qb] <= bb) return Qb
        }
        return -1
      }
      written(bb, Lb) {
        this.deaths[bb] = Lb, bb >= this.highWater && (this.highWater = bb + 1), this.uploadFrom < 0 ? (this.uploadFrom = bb, this.uploadTo = bb + 1) : bb >= this.uploadFrom && 0 === this.wrapTo ? this.uploadTo = Math.max(this.uploadTo, bb + 1) : this.wrapTo = Math.max(this.wrapTo, bb + 1)
      }
      shiftTimes(bb) {
        const Lb = this.records,
          Qb = this.highWater * Sb.g;
        for (let Yb = Sb.j.time; Yb < Qb; Yb += Sb.g) Lb[Yb] -= bb;
        this.highWater > 0 && (this.uploadFrom = 0, this.uploadTo = this.highWater, this.wrapTo = 0)
      }
      takeUploads(bb) {
        this.uploadFrom >= 0 && (bb(this.uploadFrom, this.uploadTo), this.wrapTo > 0 && bb(0, this.wrapTo)), this.uploadFrom = -1, this.wrapTo = 0
      }
      liveCount(bb) {
        let Lb = 0;
        for (let Qb = 0; Qb < this.highWater; Qb++) this.deaths[Qb] > bb && Lb++;
        return Lb
      }
      drawCount() {
        return this.highWater
      }
      drawStart() {
        return this.cursor < this.highWater ? this.cursor : 0
      }
    }
    var fb = Qb(40741),
      mb = Qb(42390),
      Ab = Qb(42392),
      Fb = Qb(42398);
    class wb {
      constructor() {
        this.particleEmitterType = new Ab.d, this.texture = null, this.blendMode = Fb.g, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = .01, this.gravity = Vb.jG.Zero(), this.worldOffset = new Vb.jG(0, 0, 0), this.color1 = new fb.c(1, 1, 1, 1), this.color2 = new fb.c(1, 1, 1, 1), this.colorDead = new fb.c(0, 0, 0, 1), this.useRampGradients = !1, this.disposeOnStop = !1, this.colorGradients = null, this.velocityGradients = null, this.colorRemapGradients = null, this.rampGradients = null
      }
      get direction1() {
        var bb;
        return null !== (bb = Xb(this).direction1) && void 0 !== bb ? bb : Vb.jG.Zero()
      }
      set direction1(bb) {
        const Lb = Xb(this);
        Lb.direction1 && (Lb.direction1 = bb)
      }
      get direction2() {
        var bb;
        return null !== (bb = Xb(this).direction2) && void 0 !== bb ? bb : Vb.jG.Zero()
      }
      set direction2(bb) {
        const Lb = Xb(this);
        Lb.direction2 && (Lb.direction2 = bb)
      }
      get minEmitBox() {
        var bb;
        return null !== (bb = Xb(this).minEmitBox) && void 0 !== bb ? bb : Vb.jG.Zero()
      }
      set minEmitBox(bb) {
        const Lb = Xb(this);
        Lb.minEmitBox && (Lb.minEmitBox = bb)
      }
      get maxEmitBox() {
        var bb;
        return null !== (bb = Xb(this).maxEmitBox) && void 0 !== bb ? bb : Vb.jG.Zero()
      }
      set maxEmitBox(bb) {
        const Lb = Xb(this);
        Lb.maxEmitBox && (Lb.maxEmitBox = bb)
      }
      createBoxEmitter(bb, Lb, Qb, Yb) {
        const Vb = new Ab.d;
        return this.particleEmitterType = Vb, Vb.direction1 = bb, Vb.direction2 = Lb, Vb.minEmitBox = Qb, Vb.maxEmitBox = Yb, Vb
      }
      addColorGradient(bb, Lb, Qb) {
        return this.colorGradients ??= [], this.colorGradients.push(new mb.c(bb, Lb, Qb)), this.colorGradients.sort(Gb), this
      }
      removeColorGradient(bb) {
        return Tb(this.colorGradients, bb), this
      }
      getColorGradients() {
        return this.colorGradients
      }
      addVelocityGradient(bb, Lb, Qb) {
        return this.velocityGradients ??= [], this.velocityGradients.push(new mb.f(bb, Lb, Qb)), this.velocityGradients.sort(Gb), this
      }
      getVelocityGradients() {
        return this.velocityGradients
      }
      addColorRemapGradient(bb, Lb, Qb) {
        return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new mb.f(bb, Lb, Qb)), this.colorRemapGradients.sort(Gb), this
      }
      getColorRemapGradients() {
        return this.colorRemapGradients
      }
      addRampGradient(bb, Lb) {
        return this.rampGradients ??= [], this.rampGradients.push(new mb.d(bb, Lb)), this.rampGradients.sort(Gb), this
      }
      removeRampGradient(bb) {
        return Tb(this.rampGradients, bb), this
      }
      getRampGradients() {
        return this.rampGradients
      }
    }

    function Xb(bb) {
      return bb.particleEmitterType
    }

    function Gb(bb, Lb) {
      return bb.gradient < Lb.gradient ? -1 : bb.gradient > Lb.gradient ? 1 : 0
    }

    function Tb(bb, Lb) {
      const Qb = bb ? bb.findIndex((bb => bb.gradient === Lb)) : -1;
      Qb >= 0 && bb.splice(Qb, 1)
    }
    class kb extends wb {
      constructor(bb, Lb, Qb) {
        super(), this.name = bb, this.host = Qb, this.onDispose = ib, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = Vb.jG.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 / 0, this.newPartsExcess = 0, this.started = !1, this.stopped = !1, this.alive = !1, this.lG = !1, this.emitterMatrix = new Vb.Matrix, this.inverseEmitterMatrix = new Vb.Matrix, this.spawned = {
          position: new Vb.jG,
          direction: new Vb.jG
        }, this.ring = new rb(Lb)
      }
      get emitter() {
        return this.emitterValue
      }
      set emitter(bb) {
        var Lb;
        null === (Lb = this.emitterDisposed) || void 0 === Lb || Lb.remove(), this.emitterDisposed = null, this.emitterValue = bb, bb && Nb(bb) && (this.emitterDisposed = bb.x_.add((() => {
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
        return !this.lG && null !== this.emitterValue && this.host.canDraw(this)
      }
      dispose() {
        var bb;
        let Lb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this.lG || (this.lG = !0, null === (bb = this.emitterDisposed) || void 0 === bb || bb.remove(), this.emitterDisposed = null, Lb && ((0, Hb.K)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
      }
      reset() {
        this.liveUntil = -1 / 0, this.alive = !1, this.ring.clear()
      }
      getActiveCount() {
        return this.ring.liveCount(this.time)
      }
      animateIfActive(bb) {
        const Lb = this.emitter;
        return !!Lb && !(Nb(Lb) && !Lb.isEnabled()) && this.animate(bb)
      }
      animate(bb) {
        if (!this.started) return !1;
        if (!this.isReady()) return this.endIfSpent(), !1;
        const Lb = this.updateSpeed * bb;
        let Qb;
        return this.manualEmitCount > -1 ? (Qb = this.manualEmitCount, this.newPartsExcess = 0, this.manualEmitCount = 0) : (Qb = this.emitRate * Lb | 0, this.newPartsExcess += this.emitRate * Lb - Qb), this.newPartsExcess > 1 && (Qb += this.newPartsExcess | 0, this.newPartsExcess -= this.newPartsExcess | 0), this.stopped && (Qb = 0), this.alive = this.liveUntil > this.time, this.time += Lb, this.time - this.epoch > 4096 && (this.ring.shiftTimes(this.time - this.epoch), this.epoch = this.time), Qb > 0 && this.spawn(Qb), !(this.stopped && !this.alive && this.end()) && (0 === this.manualEmitCount && this.disposeOnStop && (this.stopped = !0), !0)
      }
      endIfSpent() {
        this.started && this.stopped && !this.lG && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
      }
      end() {
        var bb;
        return this.started = !1, null === (bb = this.onAnimationEnd) || void 0 === bb || bb.call(this), !!this.lG || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
      }
      hasLiveParticles() {
        return this.liveUntil > this.time
      }
      drawOffset(bb, Lb) {
        bb[Lb] = this.anchor[0] + this.shift[0] + this.worldOffset.x, bb[Lb + 1] = this.anchor[1] + this.shift[1] + this.worldOffset.y, bb[Lb + 2] = this.anchor[2] + this.shift[2] + this.worldOffset.z
      }
      drawTime() {
        return this.time - this.epoch
      }
      nYb(bb, Lb) {
        this.emitterValue && Nb(this.emitterValue) ? (this.shift[0] -= bb[0], this.shift[1] -= bb[1], this.shift[2] -= bb[2]) : this.worldOffset.set(-Lb[0], -Lb[1], -Lb[2])
      }
      spawn(bb) {
        var Lb, Qb;
        const Hb = this.emitterValue,
          rb = Nb(Hb) ? Hb.getWorldMatrix() : Vb.Matrix.TranslationToRef(Hb.x, Hb.y, Hb.z, this.emitterMatrix);
        rb.invertToRef(this.inverseEmitterMatrix);
        const {
          position: fb,
          direction: mb
        } = this.spawned, Ab = this.spawned, Fb = this.ring, wb = this.liveUntil <= this.time;
        wb && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, Fb.restart());
        const {
          records: Xb,
          recordBits: Gb
        } = Fb, Tb = Sb.j, kb = null === (Lb = this.getColorGradients()) || void 0 === Lb ? void 0 : Lb[0], ib = kb ? kb.color1 : this.color1, ab = kb ? null !== (Qb = kb.color2) && void 0 !== Qb ? Qb : kb.color1 : this.color2;
        for (let Vb = 0; Vb < bb; Vb++) {
          const bb = Fb.freeSlot(this.time);
          if (bb < 0) break;
          const Lb = (0, Yb.RandomRange)(this.minLifeTime, this.maxLifeTime),
            Qb = (0, Yb.RandomRange)(this.minEmitPower, this.maxEmitPower);
          this.particleEmitterType.startPositionFunction(rb, fb, Ab, !1), this.particleEmitterType.startDirectionFunction(rb, mb, Ab, !1, this.inverseEmitterMatrix), 0 === Qb ? mb.set(0, 0, 0) : mb.scaleInPlace(Qb);
          const Hb = (0, Yb.RandomRange)(this.minSize, this.maxSize);
          wb && 0 === Vb && (this.anchor[0] = fb.x, this.anchor[1] = fb.y, this.anchor[2] = fb.z);
          const kb = bb * Sb.g;
          Xb[kb + Tb.position] = fb.x - this.anchor[0] - this.shift[0], Xb[kb + Tb.position + 1] = fb.y - this.anchor[1] - this.shift[1], Xb[kb + Tb.position + 2] = fb.z - this.anchor[2] - this.shift[2], Xb[kb + Tb.time] = this.time - this.epoch, Xb[kb + Tb.direction] = mb.x, Xb[kb + Tb.direction + 1] = mb.y, Xb[kb + Tb.direction + 2] = mb.z, Xb[kb + Tb.lifeTime] = Lb, Xb[kb + Tb.size] = Hb, Gb[kb + Tb.seed] = 4294967296 * Math.random() >>> 0;
          const lb = Math.random();
          Xb[kb + Tb.colour] = ib.r + (ab.r - ib.r) * lb, Xb[kb + Tb.colour + 1] = ib.g + (ab.g - ib.g) * lb, Xb[kb + Tb.colour + 2] = ib.b + (ab.b - ib.b) * lb, Xb[kb + Tb.colour + 3] = ib.a + (ab.a - ib.a) * lb;
          const Nb = this.time + Lb;
          Nb > this.liveUntil && (this.liveUntil = Nb), Fb.written(bb, Nb)
        }
      }
    }

    function ib() {}
    const ab = 5;

    function lb(bb, Lb) {
      const Qb = [];
      let Yb = 0;
      for (const Vb of bb) Vb.isReady() || (Yb++, Qb.length < ab && Qb.push(`${Lb} particle system ${Vb.name}`));
      return Yb > Qb.length && Qb.push(`${Yb-Qb.length} more ${Lb} particle systems`), Qb
    }

    function Nb(bb) {
      return void 0 !== bb.position
    }
  },
  57226: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => kb,
      c: () => rb,
      e: () => Sb,
      g: () => mb
    });
    var Yb = Qb(40741),
      Vb = Qb(42390),
      Hb = Qb(42385);

    function Sb(bb, Lb, Qb, Yb) {
      const Vb = Hb.r;
      Lb.fill(0), bb.gravity.toArray(Lb, Vb.gravity), bb.colorDead.toArray(Lb, Vb.colorDead), Qb[Vb.ramp] = bb.useRampGradients ? 1 : 0;
      const Sb = bb.getColorGradients(),
        rb = wb(bb, Sb, "colour", Yb);
      Qb[Vb.colorCount] = rb;
      for (let Hb = 0; Hb < rb; Hb++) {
        var fb;
        const bb = Sb[Xb(Sb, Hb)];
        Lb[Vb.colorPositions + Hb] = bb.gradient, bb.color1.toArray(Lb, Vb.color1 + 4 * Hb), (null !== (fb = bb.color2) && void 0 !== fb ? fb : bb.color1).toArray(Lb, Vb.color2 + 4 * Hb)
      }
      const mb = bb.getVelocityGradients(),
        Ab = wb(bb, mb, "Xk", Yb);
      Qb[Vb.velocityCount] = Ab;
      for (let Hb = 0; Hb < Ab; Hb++) ab(Lb, Vb.Xk + 4 * Hb, mb[Xb(mb, Hb)]);
      const Fb = bb.useRampGradients ? bb.getColorRemapGradients() : null,
        Gb = wb(bb, Fb, "colour remap", Yb);
      Qb[Vb.remapCount] = Gb;
      for (let Hb = 0; Hb < Gb; Hb++) ab(Lb, Vb.remap + 4 * Hb, Fb[Xb(Fb, Hb)])
    }

    function rb() {
      return {
        key: [],
        texels: new Uint8Array(4 * Hb.m)
      }
    }
    const fb = [];

    function mb(bb, Lb) {
      return Ab(bb, fb), !ib(fb, Lb.key) && (Lb.key.length = 0, Lb.key.push(...fb), Lb.key.length > 0 && function(bb, Lb) {
        for (let Qb = 0; Qb < Hb.m; Qb++) Vb.j.GetCurrentGradient(Qb / Hb.m, bb, ((bb, Lb, Qb) => {
          Yb.Color3.LerpToRef(bb.color, Lb.color, Qb, Fb)
        })), Lb[4 * Qb] = 255 * Fb.r, Lb[4 * Qb + 1] = 255 * Fb.g, Lb[4 * Qb + 2] = 255 * Fb.b, Lb[4 * Qb + 3] = 255
      }(bb.getRampGradients(), Lb.texels), !0)
    }

    function Ab(bb, Lb) {
      Lb.length = 0;
      const Qb = bb.useRampGradients ? bb.getRampGradients() : null;
      if (null !== Qb && void 0 !== Qb && Qb.length) {
        Lb.push(Qb.length);
        for (const bb of Qb) Lb.push(bb.gradient, bb.color.r, bb.color.g, bb.color.b)
      }
    }
    const Fb = new Yb.Color3;

    function wb(bb, Lb, Qb, Yb) {
      return Lb ? Lb.length > Hb.c ? (Yb(`particleStops:${Qb}`, `GPU particles use the first 2 and last ${Hb.c-2} of more than ${Hb.c} ${Qb} gradient stops (${bb.name})`), Hb.c) : Lb.length : 0
    }

    function Xb(bb, Lb) {
      return Lb < 2 || bb.length <= Hb.c ? Lb : bb.length - Hb.c + Lb
    }
    const Gb = new Float32Array(Hb.p),
      Tb = new Uint32Array(Gb.buffer);

    function kb(bb, Lb, Qb) {
      return Sb(bb, Gb, Tb, Qb), Lb && ib(Tb, Lb) ? null : Tb.slice()
    }

    function ib(bb, Lb) {
      if (bb.length !== Lb.length) return !1;
      for (let Qb = 0; Qb < bb.length; Qb++)
        if (bb[Qb] !== Lb[Qb]) return !1;
      return !0
    }

    function ab(bb, Lb, Qb) {
      var Yb;
      bb[Lb] = Qb.gradient, bb[Lb + 1] = Qb.factor1, bb[Lb + 2] = null !== (Yb = Qb.factor2) && void 0 !== Yb ? Yb : Qb.factor1
    }
  },
  45262: (bb, Lb, Qb) => {
    function Yb(bb, Lb, Qb) {
      const Yb = Lb * Lb * 4,
        Vb = bb[0].layers,
        Hb = Vb * (bb.length - 1) + bb[bb.length - 1].layers,
        Sb = new Uint8Array(Hb * Yb);
      bb.forEach(((Lb, Qb) => {
        const Hb = Qb + 1 < bb.length ? Math.min(Lb.layers, Vb) : Lb.layers;
        Sb.set(new Uint8Array(Lb.pixels.buffer, Lb.pixels.byteOffset, Hb * Yb), Qb * Vb * Yb)
      }));
      const rb = Math.max(1, Math.min(Hb, Qb || Hb));
      if (rb === Hb) return [{
        pixels: Sb,
        layers: Hb
      }];
      const fb = [];
      for (let mb = 0; mb < Hb; mb += rb) {
        const bb = Math.min(Hb, mb + rb);
        fb.push({
          pixels: Sb.slice(mb * Yb, bb * Yb),
          layers: bb - mb
        })
      }
      return fb
    }
    Qb.d(Lb, {
      b: () => Yb,
      e: () => Hb
    });
    const Vb = new WeakMap;

    function Hb(bb, Lb, Qb) {
      var Yb, Hb;
      const Sb = null !== (Yb = Vb.get(bb)) && void 0 !== Yb ? Yb : new Map;
      Vb.set(bb, Sb);
      const rb = null !== (Hb = Sb.get(Lb[0])) && void 0 !== Hb ? Hb : [];
      Sb.set(Lb[0], rb);
      const fb = rb.find((bb => bb.urls.length === Lb.length && bb.urls.every(((bb, Qb) => bb === Lb[Qb]))));
      if (fb) return fb.built;
      const mb = {
        urls: [...Lb],
        built: Qb()
      };
      return rb.push(mb), mb.built.catch((() => {
        rb.splice(rb.indexOf(mb), 1)
      })), mb.built
    }
  },
  42398: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb,
      g: () => Vb,
      j: () => fb,
      n: () => Fb
    });
    var Yb = Qb(40736);
    const Vb = 0,
      Hb = 3,
      Sb = 4,
      rb = new Map([
        [Vb, Yb.b.ALPHA_ONEONE],
        [1, Yb.b.ALPHA_COMBINE],
        [2, Yb.b.ALPHA_ADD],
        [Hb, Yb.b.ALPHA_MULTIPLY],
        [-1, Yb.b.ALPHA_SUBTRACT]
      ]);

    function fb(bb) {
      var Lb;
      return null !== (Lb = rb.get(bb)) && void 0 !== Lb ? Lb : bb
    }
    const mb = [Hb, 2],
      Ab = new Map;

    function Fb(bb) {
      if (bb === Sb) return mb;
      let Lb = Ab.get(bb);
      return Lb || (Lb = [bb], Ab.set(bb, Lb)), Lb
    }
  },
  57223: (bb, Lb, Qb) => {
    function Yb() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const Lb = new Set;
      return (Qb, Yb) => {
        Lb.has(Qb) || (Lb.add(Qb), console.warn(bb + Yb))
      }
    }
    Qb.d(Lb, {
      e: () => Yb
    })
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);