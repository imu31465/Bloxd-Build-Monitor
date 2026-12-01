export const id = 0;
export const ids = [0];
export const modules = {
  43723: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      CapeMaterialPlugin: () => xr,
      HueTintMaterialPlugin: () => jr,
      LifeformMaterialPlugin: () => gr,
      OverlayMaterialPlugin: () => cr
    });
    var pr = tr(43730),
      sr = tr(40242);
    class Kr extends((0, pr.i)(sr.c)) {}(0, pr.k)(sr.c, Kr);
    var Cr = tr(39538);
    class br extends((0, pr.i)(Cr.h)) {}(0, pr.k)(Cr.h, br);
    var kr = tr(40086);
    class Sr extends((0, pr.i)(kr.g)) {}(0, pr.k)(kr.g, Sr);
    var Rr = tr(39559),
      Nr = tr(43050),
      yr = tr(39553);
    class qr extends((0, pr.i)(yr.g)) {
      constructor(rr, Lr, tr) {
        super(rr, Lr, tr), (0, Rr.i)(rr)
      }
      dispose(rr) {
        (0, Rr.l)(this._material), super.dispose(rr)
      }
    }(0, pr.k)(yr.g, qr), (0, yr.j)({
      disableUnusedSpecularTerm: pr.e,
      isLightingDisabled: rr => rr instanceof Nr.StandardMaterial && rr.disableLighting
    });
    var Br = tr(41039);
    class ar extends((0, pr.i)(Br.i)) {}(0, pr.k)(Br.i, ar);
    var er = tr(41143),
      Zr = tr(39415),
      vr = tr(40357),
      wr = tr(39547);
    class xr extends((0, pr.i)(er.b)) {}(0, pr.k)(er.b, xr);
    class jr extends((0, pr.i)(Zr.b)) {}(0, pr.k)(Zr.b, jr);
    class gr extends((0, pr.i)(vr.k)) {}(0, pr.k)(vr.k, gr);
    class cr extends((0, pr.i)(wr.b)) {}(0, pr.k)(wr.b, cr)
  },
  54841: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      addBabylonLights: () => HL,
      createSceneParticleSystem: () => iL,
      default: () => DL
    });
    var pr = tr(54843),
      sr = (tr(42752), tr(43720), tr(43258), tr(54855)),
      Kr = tr(39402),
      Cr = tr(39277),
      br = tr(54865),
      kr = tr(54871),
      Sr = tr(39483),
      Rr = (tr(43730), tr(54882)),
      Nr = tr(54880),
      yr = tr(41070),
      qr = tr(54890),
      Br = tr(42634),
      ar = tr(41048);
    const er = "gpuParticles",
      Zr = "gpuParticlesSummed",
      vr = ar.A,
      wr = rr => rr / 4,
      xr = (rr, Lr, tr, pr) => Array.from({
        length: Lr
      }, ((sr, Kr) => `(${((rr,Lr,tr)=>0===Lr?`${rr} < 1`:Lr===tr-1?`${rr} >= ${Lr}`:`${rr} == ${Lr}`)(rr,Kr,Lr)} ? ${tr(Kr)} : ${pr})`)).join("\n\t\t+ "),
      jr = (rr, Lr, tr) => `vec4 ${rr}(int i) {\n\treturn ${xr("i",tr,(rr=>`gpuParticleSystem[${Lr+rr}]`),"vec4(0.0)")};\n}\n`,
      gr = `\n${jr("colorPositionsAt",wr(vr.colorPositions),ar.e/4)}\n${jr("color1At",wr(vr.color1),ar.e)}\n${jr("color2At",wr(vr.color2),ar.e)}\n${jr("velocityAt",wr(vr.De),ar.e)}\n${jr("remapStopAt",wr(vr.remap),ar.e)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${xr("j",4,(rr=>`v[${rr}]`),"0.0")};\n}\n`,
      cr = (rr, Lr, tr, pr) => rr ? `${tr}(${pr})` : `gpuParticleSystem[${Lr} + ${pr}]`,
      lr = rr => `gpuParticleSystem[${rr>>2}].${"xyzw"[3&rr]}`,
      fr = rr => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${ar.e}\n#define COLOR_POSITIONS ${wr(vr.colorPositions)}\n#define COLOR1 ${wr(vr.color1)}\n#define COLOR2 ${wr(vr.color2)}\n#define VELOCITY ${wr(vr.De)}\n#define REMAP ${wr(vr.remap)}\n#define RECORDS_PER_ROW ${ar.q}\n\nuniform mat4 gpuParticleView;\nuniform mat4 gpuParticleProjection;\nuniform vec4 gpuParticleSystem[${ar.u/4}];\n// The records' frame offset and the system's clock; the slot drawn first (the oldest) and the slots in use.\nuniform vec4 gpuParticleFrame;\nuniform vec2 gpuParticleRange;\nuniform usampler2D gpuParticleRecords;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvec3 gravity() { return vec3(${lr(vr.gravity)}, ${lr(vr.gravity+1)}, ${lr(vr.gravity+2)}); }\nint colorCount() { return int(${lr(vr.colorCount)}); }\nvec4 colorDead() { return gpuParticleSystem[${wr(vr.colorDead)}]; }\nint velocityCount() { return int(${lr(vr.velocityCount)}); }\nint remapCount() { return int(${lr(vr.remapCount)}); }\n${rr?gr:""}\nuint hash(uint v) {\n\tuint state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tuint top = state >> 28u;\n\tuint bits0 = state >> 4u;\n\tuint bits1 = (top & 1u) != 0u ? bits0 >> 1u : bits0;\n\tuint bits2 = (top & 2u) != 0u ? bits1 >> 2u : bits1;\n\tuint bits3 = (top & 4u) != 0u ? bits2 >> 4u : bits2;\n\tuint word = (((top & 8u) != 0u ? bits3 >> 8u : bits3) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfloat random(uint seed, int stop) {\n\treturn float(hash(seed ^ (uint(stop) * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfloat colourPosition(int i) {\n\treturn ${rr?"componentAt(colorPositionsAt(i / 4), i % 4)":"gpuParticleSystem[COLOR_POSITIONS + i / 4][i % 4]"};\n}\n\nvec4 stopColour(int i, uint seed) {\n\treturn mix(${cr(rr,"COLOR1","color1At","i")}, ${cr(rr,"COLOR2","color2At","i")}, random(seed, i));\n}\n\nfloat velocityFactor(int i, uint seed) {\n\tvec4 stop = ${cr(rr,"VELOCITY","velocityAt","i")};\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\nvec4 colourAt(vec4 colour0, float age, float ratio, uint seed) {\n\tint n = colorCount();\n\tvec4 colour;\n\tif (n == 0) {\n\t\tcolour = mix(colour0, colorDead(), ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0, seed);\n\t} else if (ratio < colourPosition(0)) {\n\t\tcolour = stopColour(min(1, n - 1), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1, seed);\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tfloat a = colourPosition(i);\n\t\t\tfloat b = colourPosition(i + 1);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tfloat scale = b > a ? (ratio - a) / (b - a) : 0.0;\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\nvec3 travel(float alpha, float beta, vec3 d, vec3 g, float s0, float s1) {\n\tfloat ds = s1 - s0;\n\tfloat ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tfloat ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\nvec3 displacement(vec3 d, float age, float life, uint seed) {\n\tvec3 g = gravity();\n\tint n = velocityCount();\n\tif (n == 0) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvec3 total = vec3(0.0);\n\tfloat beforeFirst = min(age, gpuParticleSystem[VELOCITY].x * life);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1, n - 1), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (int i = 0; i + 1 < n; i++) {\n\t\tfloat a = ${cr(rr,"VELOCITY","velocityAt","i")}.x * life;\n\t\tfloat b = ${cr(rr,"VELOCITY","velocityAt","i + 1")}.x * life;\n\t\tfloat lo = max(a, 0.0);\n\t\tfloat hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tfloat fa = velocityFactor(i, seed);\n\t\t\tfloat beta = (velocityFactor(i + 1, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tfloat afterLast = max(${cr(rr,"VELOCITY","velocityAt","n - 1")}.x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\nvec4 remapAt(float age, float ratio) {\n\tint n = remapCount();\n\tif (n == 0 || age == 0.0) {\n\t\treturn vec4(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvec2 stop = ${cr(rr,"REMAP","remapStopAt","n - 1")}.yz;\n\tif (ratio < gpuParticleSystem[REMAP].x) {\n\t\tstop = gpuParticleSystem[REMAP].yz;\n\t} else {\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tvec4 a = ${cr(rr,"REMAP","remapStopAt","i")};\n\t\t\tvec4 b = ${cr(rr,"REMAP","remapStopAt","i + 1")};\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, b.x > a.x ? (ratio - a.x) / (b.x - a.x) : 0.0);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\nvoid main(void) {\n\t// No division by a variable: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 is suspected of dividing by a uniform wrongly\n\tint count = int(gpuParticleRange.y);\n\tint unwrapped = int(gpuParticleRange.x) + gl_InstanceID;\n\t// One wrap, as start < count and the draw's instances are count (gpuParticleRing.ts)\n\tint slot = unwrapped >= count ? unwrapped - count : unwrapped;\n\tivec2 at = ivec2((slot % RECORDS_PER_ROW) * 4, slot / RECORDS_PER_ROW);\n\tvec4 spawn = uintBitsToFloat(texelFetch(gpuParticleRecords, at, 0));\n\tvec4 velocity = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(1, 0), 0));\n\tuvec4 sizeSeed = texelFetch(gpuParticleRecords, at + ivec2(2, 0), 0);\n\tvec4 colour0 = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(3, 0), 0));\n\tfloat age = gpuParticleFrame.w - spawn.w;\n\tfloat life = velocity.w;\n\t// The strip's corners: (0, 0), (1, 0), (0, 1), (1, 1).\n\tvec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));\n\tvUV = corner;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tgl_Position = vec4(0.0, 0.0, 2.0, 1.0);\n\t\tvColor = vec4(0.0);\n\t\tvRemap = vec4(0.0, 1.0, 0.0, 1.0);\n\t\treturn;\n\t}\n\tfloat ratio = age / life;\n\tuint seed = sizeSeed.y;\n\tvec3 centre = gpuParticleFrame.xyz + spawn.xyz + displacement(velocity.xyz, age, life, seed);\n\t// particles.vertex's billboard: the corner offset in view space.\n\tvec3 viewPos = (gpuParticleView * vec4(centre, 1.0)).xyz + vec3((corner - 0.5) * uintBitsToFloat(sizeSeed.x), 0.0);\n\tgl_Position = gpuParticleProjection * vec4(viewPos, 1.0);\n\tvColor = colourAt(colour0, age, ratio, seed);\n\tvRemap = remapAt(age, ratio);\n}\n`,
      ur = "\nprecision highp float;\n\nuniform sampler2D gpuParticleTexture;\nuniform sampler2D gpuParticleRampTexture;\nuniform float gpuParticleRamp;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvoid main(void) {\n\tvec4 textureColour = texture2D(gpuParticleTexture, vUV);\n\tvec4 colour = textureColour * vColor;\n\tif (gpuParticleRamp != 0.0) {\n\t\tfloat alpha = colour.a;\n\t\tfloat index = clamp((alpha - vRemap.x) / vRemap.y, 0.0, 1.0);\n\t\tvec4 rampColour = texture2D(gpuParticleRampTexture, vec2(1.0 - index, 0.0));\n\t\tcolour = vec4(colour.rgb * rampColour.rgb, clamp((alpha * rampColour.a - vRemap.z) / vRemap.w, 0.0, 1.0));\n\t}\n#ifdef MULTIPLY_PASS\n\t// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\n\tfloat sourceAlpha = vColor.a * textureColour.a;\n\tcolour.rgb = colour.rgb * sourceAlpha + vec3(1.0 - sourceAlpha);\n#endif\n\tgl_FragColor = colour;\n}\n";
    Br.b.ShadersStore[`${er}VertexShader`] = fr(!1), Br.b.ShadersStore[`${er}PixelShader`] = ur, Br.b.ShadersStore[`${Zr}VertexShader`] = fr(!0), Br.b.ShadersStore[`${Zr}PixelShader`] = ur;
    const Hr = ["gpuParticleView", "gpuParticleProjection", "gpuParticleSystem", "gpuParticleFrame", "gpuParticleRange", "gpuParticleRamp"],
      Er = ["gpuParticleTexture", "gpuParticleRampTexture", "gpuParticleRecords"];
    var Yr = tr(41046),
      Fr = tr(54894);
    class ir extends Yr.b {
      constructor(rr, Lr, tr, pr) {
        super(rr, Lr, tr), this.renderer = tr, this.Se = pr, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(ar.u), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.rampTexels = (0, Fr.d)(), this.engine = void 0, this.animatedFrame = -1, this.uploadSlots = (rr, Lr) => {
          const {
            engine: tr
          } = this, pr = tr._gl;
          tr._bindTextureDirectly(pr.TEXTURE_2D, this.records, !0), tr._unpackFlipY(!1);
          const sr = this.ring.recordBits;
          for (let Kr = rr; Kr < Lr;) {
            const rr = Math.floor(Kr / ar.q),
              tr = Math.min(Lr, (rr + 1) * ar.q);
            pr.texSubImage2D(pr.TEXTURE_2D, 0, Kr % ar.q * 4, rr, 4 * (tr - Kr), 1, pr.RGBA_INTEGER, pr.UNSIGNED_INT, sr, Kr * ar.i), Kr = tr
          }
          tr._bindTextureDirectly(pr.TEXTURE_2D, null)
        }, this.id = rr;
        const sr = pr.zB();
        this.engine = sr;
        const Kr = Math.max(1, Lr),
          Cr = Math.min(Kr, ar.q);
        this.records = sr.createRawTexture(null, 4 * Cr, Math.ceil(Kr / Cr), Rr.d.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, Rr.d.TEXTURE_NEAREST_SAMPLINGMODE, null, Rr.d.TEXTURETYPE_UNSIGNED_INTEGER)
      }
      animate() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.Se.getAnimationRatio() || 1;
        const Lr = this.Se.getFrameId();
        if (Lr === this.animatedFrame) return !1;
        const tr = super.animate(rr);
        return tr && (this.animatedFrame = Lr, this.ring.takeUploads(this.uploadSlots)), tr
      }
      render() {
        return this.renderer.render(this)
      }
      rebuild() {}
      clone() {
        return null
      }
      prepareDraw(rr) {
        (0, Fr.f)(this, this.uniforms, this.uniformBits, rr);
        for (const tr of ar.w) this.uniforms[tr] = this.uniformBits[tr];
        var Lr;
        (0, Fr.g)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (Lr = this.ramp) || void 0 === Lr || Lr.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = Nr.c.CreateRGBATexture(this.rampTexels.texels, ar.p, 1, this.Se, !1, !1, Rr.d.TEXTURE_NEAREST_SAMPLINGMODE))
      }
      releaseGl() {
        var rr;
        this.records.dispose(), null === (rr = this.ramp) || void 0 === rr || rr.dispose(), this.ramp = null
      }
    }
    const nr = "the context was lost before the programs linked";
    class Dr {
      constructor(rr, Lr) {
        this.Se = rr, this.reportFailure = Lr, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = er, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32Array(4), this.warnOnce = (0, qr.b)(), this.engine = rr.zB(), this.whiteRamp = Nr.c.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, rr, !1, !1, Rr.d.TEXTURE_NEAREST_SAMPLINGMODE);
        const tr = this.linkPair(er),
          pr = null !== tr && tr !== nr ? this.linkPair(Zr) : tr;
        null === pr && null !== tr ? (console.warn(`GPU particles link their fallback here: ${tr}`), this.reportFailure(tr, !0)) : null !== pr && this.fail(pr === nr ? nr : null !== tr && void 0 !== tr ? tr : pr)
      }
      yG(rr, Lr) {
        const tr = ar.q * this.engine.getCaps().maxTextureSize;
        Lr > tr && this.warnOnce(`capacity:${rr}`, `particle system ${rr} holds ${tr} particles, not ${Lr}: its records texture's limit`);
        const pr = new ir(rr, Math.min(Lr, tr), this, this.Se);
        return this.Se.addParticleSystem(pr), pr
      }
      canDraw(rr) {
        var Lr, tr;
        if (this.failed || null === (Lr = rr.texture) || void 0 === Lr || null === (tr = Lr.mirror) || void 0 === tr || !tr.isReady()) return !1;
        for (const pr of (0, yr.k)(rr.blendMode))
          if (!this.effectFor(pr).isReady()) return !1;
        return !0
      }
      disposeStopped(rr) {
        this.Se._toBeDisposed.push(rr)
      }
      remove(rr) {
        this.Se.removeParticleSystem(rr), rr.releaseGl()
      }
      render(rr) {
        var Lr;
        if (!rr.isReady() || !rr.hasLiveParticles()) return 0;
        const {
          engine: tr,
          Se: pr,
          frame: sr
        } = this;
        rr.prepareDraw(this.warnOnce), rr.drawOffset(sr, 0), sr[3] = rr.drawTime();
        const Kr = rr.ring.drawStart(),
          Cr = rr.ring.drawCount(),
          br = null !== (Lr = rr.ramp) && void 0 !== Lr ? Lr : this.whiteRamp;
        tr.setState(!1);
        for (const kr of (0, yr.k)(rr.blendMode)) {
          const Lr = this.effectFor(kr);
          tr.enableEffect(Lr), Lr.setTexture("gpuParticleTexture", rr.texture.mirror), Lr.setTexture("gpuParticleRampTexture", br), Lr._bindTexture("gpuParticleRecords", rr.records), Lr.setMatrix("gpuParticleView", pr.getViewMatrix()), Lr.setMatrix("gpuParticleProjection", pr.getProjectionMatrix()), Lr.setFloatArray4("gpuParticleSystem", rr.uniforms), Lr.setFloat4("gpuParticleFrame", sr[0], sr[1], sr[2], sr[3]), Lr.setFloat2("gpuParticleRange", Kr, Cr), Lr.setFloat("gpuParticleRamp", rr.uniforms[ar.A.ramp]), tr.bindBuffers(this.vertexBuffers, null, Lr), tr.setAlphaMode((0, yr.h)(kr)), tr.drawArraysType(Rr.d.MATERIAL_TriangleStripDrawMode, 0, 4, Cr), Lr._bindTexture("gpuParticleRecords", null)
        }
        return tr.setAlphaMode(Rr.d.ALPHA_DISABLE), Cr
      }
      linkPair(rr) {
        this.shader = rr, this.pairFailure = null, this.linkingPair = !0;
        try {
          return this.effect = this.createEffect(rr, ""), this.multiplyEffect = this.createEffect(rr, "#define MULTIPLY_PASS"), this.awaitLink(this.effect), this.awaitLink(this.multiplyEffect), this.pairFailure
        } finally {
          this.linkingPair = !1
        }
      }
      awaitLink(rr) {
        const Lr = rr.getPipelineContext(),
          tr = this.gl();
        tr && null === this.pairFailure && (!Lr || Lr.isParallelCompiled && !Lr.program ? this.warnOnce("asyncProgram", "GPU particles: Babylon made a particle program asynchronously, so a failed link shows only after the first systems are made") : Lr.isParallelCompiled && Lr.program && (tr.getProgramParameter(Lr.program, tr.LINK_STATUS) || this.programFailed(function(rr, Lr, tr) {
          if (rr.isContextLost()) return nr;
          for (const [pr, sr] of [
              ["VERTEX SHADER", Lr.vertexShader],
              ["FRAGMENT SHADER", Lr.fragmentShader]
            ]) {
            const Lr = sr && !rr.getShaderParameter(sr, rr.COMPILE_STATUS) ? rr.getShaderInfoLog(sr) : null;
            if (Lr) return `${pr} ${Lr}`
          }
          return rr.getProgramInfoLog(tr) || "a program did not link"
        }(tr, Lr, Lr.program))))
      }
      gl() {
        return this.engine._gl
      }
      effectFor(rr) {
        return rr === yr.c ? this.multiplyEffect : this.effect
      }
      createEffect(rr, Lr) {
        return this.engine.createEffect(rr, [], Hr, Er, Lr, void 0, void 0, ((Lr, tr) => {
          var pr;
          rr === this.shader && this.programFailed(null !== (pr = this.gl()) && void 0 !== pr && pr.isContextLost() ? nr : function(rr) {
            const Lr = rr.split("\n    at ")[0];
            return /^\S*@\S*:\d+:\d+/.test(Lr) ? "a program failed, its log not in this browser's stack" : Lr.replace(/^Error: /, "")
          }(tr))
        }))
      }
      programFailed(rr) {
        this.linkingPair ? this.pairFailure ??= rr : this.fail(rr)
      }
      fail(rr) {
        if (!this.failed) {
          this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${rr}`), this.reportFailure(rr, !1);
          for (const rr of this.Se.mY.slice()) rr instanceof ir && rr.disposeOnStop && rr.dispose()
        }
      }
    }
    var Tr = tr(42601);
    class Jr extends Tr.e {
      createEffect() {
        const rr = super.createEffect(...arguments);
        return Pr(rr), Wr.has(rr) || (Wr.add(rr), rr.onCompileObservable.add((() => {
          Pr(rr)
        }))), rr
      }
    }
    const Wr = new WeakSet;

    function Pr(rr) {
      rr._vertexSourceCodeBeforeMigration = "", rr._fragmentSourceCodeBeforeMigration = ""
    }
    var or = tr(42970),
      Or = tr(43712),
      Ar = tr(42726),
      dr = tr(42929),
      Ir = tr(42925),
      Xr = tr(42860),
      Mr = tr(43774),
      hr = tr(39749),
      mr = tr(54898),
      Gr = tr(54901),
      Qr = tr(54908),
      Vr = tr(42879),
      zr = tr(4265),
      Ur = tr(39620),
      rL = tr(43100),
      LL = tr(39708),
      tL = tr(39649);

    function pL(rr) {
      if (rr.visibility < 1 || !rr.isVisible || !rr.isEnabled() || rr.metadata[tL.c] || !rr.isReady()) return !0;
      const Lr = rr.hY;
      if (!Lr || 0 === Lr.length) return !0;
      for (let tr = 0; tr < Lr.length; tr++) {
        const pr = Lr[tr],
          sr = pr.Ka();
        if (!sr || !sr.isReadyForSubMesh(rr, pr, !1)) return !0
      }
      return !1
    }
    class sL {
      constructor(rr, Lr) {
        this.My = rr, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, Lr.onBeforeActiveMeshesEvaluationObservable.add((() => {
          this.armed = !0
        }))
      }
      FN(rr) {
        var Lr;
        const tr = this.armed;
        if (this.armed = !1, this.vis = null, !tr) return !1;
        this.culled = 0;
        const {
          My: pr
        } = this, sr = null === (Lr = pr.FY) || void 0 === Lr ? void 0 : Lr.visibility;
        if (!sr || !rr || pr.PN.ja) return !1;
        if (!(pr.hN.dkr[0] >= LL.f)) return !1;
        const Kr = rr.getProjectionMatrix().m;
        if (0 !== Kr[15]) return !1;
        const Cr = pr.Sq,
          br = rr.globalPosition,
          kr = this.eye;
        return kr[0] = br.x + Cr[0], kr[1] = br.y + Cr[1], kr[2] = br.z + Cr[2], !!sr.eyeClear(kr[0], kr[1], kr[2], rr.minZ, Kr, pr.hN) && (this.vis = sr, this.passable.clear(), this.count = 0, !0)
      }
      see(rr, Lr) {
        const tr = this.count++;
        if (tr === this.cellSlots.length) {
          const rr = new Int32Array(2 * tr);
          rr.set(this.cellSlots), this.cellSlots = rr
        }
        this.cellSlots[tr] = Lr, this.meshes[tr] = rr
      }
      seeThrough(rr) {
        this.passable.add(rr)
      }
      finish(rr, Lr) {
        const {
          vis: tr,
          eye: pr,
          meshes: sr,
          count: Kr,
          cellSlots: Cr
        } = this, {
          hN: br
        } = this.My, [kr, Sr] = br.dkr, Rr = null !== tr && tr.update(pr[0], pr[1], pr[2], br.YN, kr, Sr, this.passable);
        let Nr = 0;
        for (let yr = 0; yr < Kr; yr++) {
          const pr = sr[yr];
          if (Rr) {
            const rr = 3 * Cr[yr];
            if (rr >= 0 && !tr.isDrawn(Lr[rr], Lr[rr + 1], Lr[rr + 2])) {
              Nr++;
              continue
            }
          }
          Vr.f.prototype.push.call(rr, pr)
        }
        sr.fill(null, 0, Kr), this.count = 0, this.vis = null, this.culled = Nr
      }
    }
    var KL = tr(39693),
      CL = tr(39636),
      bL = tr(43077),
      kL = tr(54913),
      SL = tr(43079),
      RL = tr(42988);
    let NL = 1;
    const yL = new WeakSet;

    function qL() {
      return NL
    }

    function BL() {
      NL = NL >= 1073741823 ? 1 : NL + 1
    }

    function aL(rr) {
      const Lr = rr.metadata;
      if (!Lr || !0 !== Lr[Ur.n]) return;
      const tr = Lr[Ur.v],
        pr = null === tr || void 0 === tr ? void 0 : tr._noaStamps;
      if (!tr || !pr) return;
      const sr = tr.entries.indexOf(rr);
      sr >= 0 && (pr[sr] = 0)
    }

    function eL(rr) {
      const Lr = rr.hY;
      for (let tr = 0; tr < Lr.length; tr++) {
        const rr = Lr[tr].Ka();
        if (rr && !rr.isFrozen) return !1
      }
      for (let tr = 0; tr < Lr.length; tr++) {
        const rr = Lr[tr].Ka();
        rr && yL.add(rr)
      }
      return !0
    }
    let ZL = !1;
    const vL = new WeakSet;

    function wL(rr, Lr) {
      const tr = rr[Lr];
      if ("function" !== typeof tr) throw new Error(`terrainDrawState: Babylon has no ${Lr} to hook`);
      return tr
    }

    function xL(rr, Lr, tr, pr, sr) {
      const Kr = tr.hN.YN,
        Cr = new Map;
      let br = 0;
      const kr = new sL(tr, rr),
        Sr = new KL.e(Kr, rr.zB());
      ! function(rr) {
        if (vL.has(rr) || (vL.add(rr), rr.onContextLostObservable.add(BL), rr.VB.add(BL)), ZL) return;
        ZL = !0;
        const Lr = kL.b.prototype,
          tr = wL(Lr, "_markSubMeshesAsDirty");
        Object.assign(Lr, {
          _markSubMeshesAsDirty(rr) {
            tr.call(this, rr), aL(this)
          }
        });
        const pr = wL(RL.d.prototype, "_syncParentEnabledState");
        Object.assign(RL.d.prototype, {
          _syncParentEnabledState() {
            pr.call(this), aL(this)
          }
        });
        const sr = wL(SL.e.prototype, "resetDrawCache");
        SL.e.prototype.resetDrawCache = function(rr, Lr) {
          sr.call(this, rr, Lr), aL(this.getMesh())
        };
        const Kr = bL.c.prototype,
          Cr = wL(Kr, "markDirty");
        Kr.markDirty = function(rr) {
          Cr.call(this, rr), yL.has(this) && BL()
        };
        const br = wL(Kr, "_markAllSubMeshesAsDirty");
        Object.assign(Kr, {
          _markAllSubMeshesAsDirty(rr) {
            br.call(this, rr), yL.has(this) && BL()
          }
        })
      }(rr.zB());
      let Rr = new Float64Array(384),
        Nr = new Int32Array(64),
        yr = new Uint8Array(64),
        qr = new Float64Array(64),
        Br = new Int32Array(192),
        ar = 0;
      const er = [],
        Zr = new Float64Array(24),
        vr = () => {
          const rr = er.pop();
          return void 0 !== rr ? (Nr[rr] = 0, rr) : (ar === Nr.length && (Rr = jL(Rr, new Float64Array(2 * Rr.length)), Nr = jL(Nr, new Int32Array(2 * Nr.length)), yr = jL(yr, new Uint8Array(2 * yr.length)), qr = jL(qr, new Float64Array(2 * qr.length)), Br = jL(Br, new Int32Array(2 * Br.length))), ar++)
        },
        wr = rr => {
          const Lr = 6 * rr._noaSlot,
            tr = rr.Qkr[0],
            pr = rr.Qkr[1];
          Rr[Lr] = tr.x, Rr[Lr + 1] = tr.y, Rr[Lr + 2] = tr.z, Rr[Lr + 3] = pr.x, Rr[Lr + 4] = pr.y, Rr[Lr + 5] = pr.z
        },
        xr = (rr, Lr, tr) => {
          if (!tr) return kr.see(rr, -1), !1;
          const pr = pL(rr);
          return pr && kr.seeThrough(qr[Lr]), kr.see(rr, Lr), !pr
        };
      let jr = -1;
      return rr.getActiveMeshCandidates = () => {
        const tr = rr.frustumPlanes,
          pr = Lr._selectionContent;
        pr.reset(), (tr => {
          const pr = rr.frustumPlanes;
          br = br + 1 | 0 || 1;
          const sr = Lr.blocks,
            Kr = kr.FN(rr.activeCamera),
            Cr = Kr && !0;
          if (Cr) {
            const Lr = rr.zB().currentRenderPassId;
            Lr !== jr && (jr = Lr, BL())
          }
          const Sr = qL(),
            qr = Cr && !1;
          sr.length > 0 && function(rr, Lr) {
            for (let tr = 0; tr < 6; tr++) {
              const pr = rr[tr],
                sr = pr.normal;
              Lr[4 * tr] = sr.x, Lr[4 * tr + 1] = sr.y, Lr[4 * tr + 2] = sr.z, Lr[4 * tr + 3] = pr.d
            }
          }(pr, Zr);
          const ar = Rr,
            er = Nr,
            vr = yr;
          for (let rr = 0; rr < sr.length; rr++) {
            const Lr = sr[rr];
            if (!rL.c.IsInFrustum(Lr.Qkr, pr)) continue;
            const Rr = Lr.entries;
            {
              const rr = Lr._noaSlots,
                pr = Lr._noaStamps,
                sr = Lr._noaTerrain;
              for (let Lr = 0; Lr < Rr.length; Lr++) {
                const Nr = rr[Lr];
                if (er[Nr] !== br && (er[Nr] = br, vr[Nr] = gL(ar, 6 * Nr, Zr) ? 1 : 0), 0 === vr[Nr]) continue;
                const yr = Rr[Lr];
                if (Cr && pr[Lr] === Sr) qr && 1 === sr[Lr] && pL(yr) && 0, kr.see(yr, 1 === sr[Lr] ? Nr : -1);
                else if (Cr) {
                  pr[Lr] = Sr;
                  const rr = !0 === yr.metadata[CL.k];
                  sr[Lr] = rr ? 1 : 0;
                  const tr = xr(yr, Nr, rr);
                  !rr || tr && eL(yr) || (pr[Lr] = 0)
                } else Kr ? xr(yr, Nr, !0 === yr.metadata[CL.k]) : Vr.f.prototype.push.call(tr, yr)
              }
              continue
            }
          }
          Kr && kr.finish(tr, Br)
        })(pr), Sr.apply(pr, rr.activeCamera);
        const Kr = Lr.Gkr;
        for (let rr = 0; rr < Kr.length; rr++) {
          const Lr = Kr[rr];
          Lr.isEnabled() && Vr.f.prototype.push.call(pr, Lr)
        }
        return sr(pr, tr), pr
      }, {
        Vkr: () => kr.culled,
        mKr: (rr, Lr) => {
          const sr = Math.floor(Lr[0] / Kr),
            br = Math.floor(Lr[1] / Kr),
            kr = Math.floor(Lr[2] / Kr),
            Sr = `${sr}|${br}|${kr}`;
          let Rr = Cr.get(Sr);
          if (!Rr) {
            const rr = [0, 0, 0];
            tr.hpr([sr * Kr - 1, br * Kr - 1, kr * Kr - 1], null, rr), Rr = Object.assign(pr(rr, Kr + 2), {
              zkr: Sr,
              Ukr: 0,
              _selectionId: 0,
              _inFrustum: !1,
              _noaSlot: vr()
            }), wr(Rr), qr[Rr._noaSlot] = (0, zr.g)(sr, br, kr), Br[3 * Rr._noaSlot] = sr, Br[3 * Rr._noaSlot + 1] = br, Br[3 * Rr._noaSlot + 2] = kr, Cr.set(Sr, Rr)
          }
          Rr.Ukr++, rr.metadata[Ur.x] = Rr
        },
        Tm: rr => {
          const Lr = rr.metadata[Ur.x];
          Lr && (Lr.Ukr--, Lr.Ukr <= 0 && (Cr.delete(Lr.zkr), er.push(Lr._noaSlot)), rr.metadata[Ur.x] = null)
        },
        mkr: (rr, Lr) => {
          const tr = rr,
            pr = Lr.metadata[Ur.x];
          (tr._noaSlots ??= []).push(pr._noaSlot), (tr._noaStamps ??= []).push(0), (tr._noaTerrain ??= []).push(0), tr.entries.push(Lr)
        },
        removeEntry: (rr, Lr) => {
          const tr = rr,
            pr = tr.entries,
            sr = pr.indexOf(Lr);
          if (sr < 0) return;
          const Kr = tr._noaSlots,
            Cr = tr._noaStamps,
            br = tr._noaTerrain,
            kr = pr.length - 1;
          pr[sr] = pr[kr], Kr[sr] = Kr[kr], Cr[sr] = Cr[kr], br[sr] = br[kr], pr.pop(), Kr.pop(), Cr.pop(), br.pop()
        },
        xtr: rr => {
          for (const Lr of Cr.values()) {
            Lr.Akr.rSr(rr), Lr.Okr.rSr(rr);
            for (const tr of Lr.Qkr) tr.rSr(rr);
            wr(Lr)
          }
        }
      }
    }

    function jL(rr, Lr) {
      return Lr.set(rr), Lr
    }

    function gL(rr, Lr, tr) {
      const pr = rr[Lr],
        sr = rr[Lr + 1],
        Kr = rr[Lr + 2],
        Cr = rr[Lr + 3],
        br = rr[Lr + 4],
        kr = rr[Lr + 5];
      for (let Sr = 0; Sr < 24; Sr += 4) {
        const rr = tr[Sr],
          Lr = tr[Sr + 1],
          Rr = tr[Sr + 2];
        if (!(rr * (rr >= 0 ? Cr : pr) + Lr * (Lr >= 0 ? br : sr) + Rr * (Rr >= 0 ? kr : Kr) + tr[Sr + 3] >= 0)) return !1
      }
      return !0
    }
    var cL = tr(40002);
    class lL {
      constructor(rr, Lr) {
        var tr = rr.Se;
        tr.EKr(new Qr.d(tr));
        var pr = new mr.e(kr);
        tr.tSr = pr, pr.blocks = [];
        var sr, Kr = {},
          br = [];
        this.textPlanes = br, this.Vkr = () => sr.Vkr(), this.xtr = rr => {
          Rr(pr, rr), sr.xtr(rr)
        }, this.mKr = (Lr, tr, Cr) => {
          if (!Lr.metadata) throw new Error("Mesh should have mesh.metadata property");
          if (!Lr.metadata[Ur.v] && !Lr.metadata[Ur.l]) {
            if (!tr) {
              var kr = pr.Gkr;
              if (Lr.metadata[Ur.C] && !Lr.parent) {
                kr = br;
                var Rr = Lr.YG().sSr;
                Lr.metadata[Ur.D] = Rr.center.length() + Rr.radius, Lr.UB = !0
              }
              return kr.push(Lr), Lr.metadata[Ur.i] = kr, void(Lr.metadata[Ur.l] = !0)
            }
            var yr = Math.floor(Cr[0] / Sr),
              qr = Math.floor(Cr[1] / Sr),
              Br = Math.floor(Cr[2] / Sr),
              ar = yr + "|" + qr + "|" + Br,
              er = Kr[ar];
            if (!er) {
              var Zr = [yr * Sr, qr * Sr, Br * Sr],
                vr = [0, 0, 0];
              rr.My.hpr(Zr, null, vr), er = Nr(vr, Sr), pr.blocks.push(er), Kr[ar] = er, er.zkr = ar
            }
            sr.mKr(Lr, Cr), sr.mkr(er, Lr), er.Ukr = (er.Ukr || 0) + 1, Lr.metadata[Ur.v] = er, Lr.metadata[Ur.n] = !0, Lr.UB = !0
          }
        }, this.Tm = rr => {
          if (rr.metadata) {
            rr.metadata[Ur.l] && ((0, zr.k)(rr.metadata[Ur.i], rr), rr.metadata[Ur.l] = !1), rr.metadata[Ur.i] === br && (rr.UB = !1), rr.metadata[Ur.i] = void 0, rr.metadata[Ur.D] = void 0;
            var Lr = rr.metadata[Ur.v];
            Lr && Lr.entries && (rr.metadata[Ur.n] && sr.removeEntry(Lr, rr), Lr.Ukr--, Lr.Ukr <= 0 && (delete Kr[Lr.zkr], (0, zr.k)(pr.blocks, Lr))), sr.Tm(rr), rr.metadata[Ur.v] = null, rr.metadata[Ur.n] = !1
          }
        }, this.ULr = function(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (rr.metadata[Ur.v]) {
            if (rr.metadata[Ur.n] === Lr) return;
            var tr = rr.metadata[Ur.v];
            tr && tr.entries && (Lr ? sr.mkr(tr, rr) : sr.removeEntry(tr, rr)), rr.metadata[Ur.n] = Lr
          } else {
            if (rr.metadata[Ur.l] === Lr) return;
            var Kr = rr.metadata[Ur.i] || pr.Gkr;
            Lr ? Kr.push(rr) : (0, zr.k)(Kr, rr), rr.metadata[Ur.l] = Lr
          }
        };
        var kr = () => {},
          Sr = Lr * rr.My.hN.YN,
          Rr = (rr, Lr) => {
            rr.blocks.forEach((rr => {
              rr.Akr.rSr(Lr), rr.Okr.rSr(Lr), rr.Qkr.forEach((rr => rr.rSr(Lr))), rr.blocks && Rr(rr, Lr)
            }))
          },
          Nr = (rr, Lr) => {
            var tr = new Cr.ra(rr[0], rr[1], rr[2]),
              pr = new Cr.ra(rr[0] + Lr, rr[1] + Lr, rr[2] + Lr);
            return new Gr.e(tr, pr, void 0, void 0, void 0, kr)
          };
        sr = xL(tr, pr, rr.My, Nr, ((rr, Lr) => {
          for (var tr = 0; tr < br.length; tr++) {
            var pr = br[tr];
            pr.isEnabled(!1) && ((0, cL.b)(pr, Lr) && Vr.f.prototype.push.call(rr, pr))
          }
        }))
      }
    }

    function fL(rr) {
      const {
        holderPosition: Lr,
        holderRotation: tr,
        Drr: pr,
        fov: sr,
        near: Kr,
        far: Cr
      } = rr.model.nrr, br = rr.ySr;
      br.position.jtr(Lr[0], Lr[1], Lr[2]), br.rotation.jtr(tr[0], tr[1], tr[2]);
      const kr = rr.camera;
      kr.position.jtr(pr[0], pr[1], pr[2]), kr.fov = sr, kr.minZ = Kr, kr.maxZ = Cr
    }

    function uL(rr) {
      const Lr = rr.zB(),
        tr = Lr,
        pr = tr._gl;
      if (!pr || tr.Ea < 2 || Lr.GKr || pr.getParameter(pr.DEPTH_BITS) < 24) return !1;
      const sr = rr._renderingManager,
        Kr = sr.getRenderingGroup(-1),
        Cr = sr.getRenderingGroup(0),
        br = dr.c.prototype.render;
      return Kr.render = function(rr, Lr, tr, pr, sr, Kr, kr, Sr, Rr) {
        (rr || Cr._empty) && br.call(this, rr, Lr, tr, pr, sr, Kr, kr, Sr, Rr)
      }, Cr.render = function(rr, tr, sr, Cr) {
        let kr = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Sr = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Nr = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          yr = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          qr = arguments.length > 8 ? arguments[8] : void 0;
        rr ? br.call(this, rr, tr, sr, Cr, kr, Sr, Nr, yr, qr) : (Lr.setAlphaMode(Rr.d.ALPHA_DISABLE), br.call(this, null, !1, !1, Cr, kr, Sr, Nr, !1), Kr._empty || (pr.depthRange(1, 1), br.call(Kr, null, tr, sr, Cr, kr, Sr, Nr, yr, qr), pr.depthRange(0, 1)), br.call(this, null, tr, sr, Cr, !1, !1, !1, yr, qr))
      }, !0
    }

    function HL(rr, Lr) {
      return [Lr, hr.f].map(((Lr, tr) => {
        const pr = new sr.c("light", Cr.ra.FromArray(Lr), rr);
        return pr.diffuse = Kr.Color3.FromArray([1, 1, 1]), pr.specular = Kr.Color3.FromArray([1, 1, 1]), pr.intensity = hr.b[tr], pr
      }))
    }
    class EL extends kr.c {
      constructor() {
        super(...arguments), this.heldTexture = null
      }
      get texture() {
        return this.heldTexture
      }
      set texture(rr) {
        var Lr;
        this.heldTexture = rr, this.particleTexture = null !== (Lr = null === rr || void 0 === rr ? void 0 : rr.mirror) && void 0 !== Lr ? Lr : null
      }
      isEmitting() {
        return this.isStarted() && !this._stopped
      }
      dispose() {
        let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        rr && (this.particleTexture = null, (0, Sr.x)(this.heldTexture), this.heldTexture = null), super.dispose(rr, Lr, tr)
      }
    }

    function YL(rr, Lr, tr, pr) {
      return Lr && !Lr.failed ? Lr.yG(tr, pr) : new EL(tr, pr, rr)
    }
    const FL = new WeakMap;

    function iL(rr, Lr, tr) {
      var pr;
      let sr = null !== (pr = FL.get(rr)) && void 0 !== pr ? pr : null;
      return !sr && rr.zB().Ea >= 2 && (sr = new Dr(rr, (Lr => {
        console.error(`Particle programs failed in scene ${rr.uid}: ${Lr}`)
      })), FL.set(rr, sr)), YL(rr, sr, Lr, tr)
    }
    const nL = pr.d.Zero();
    const DL = {
      sKr: function(rr, Lr) {
        return new Jr(rr, Lr.HA, {
          preserveDrawingBuffer: Lr.preserveDrawingBuffer,
          powerPreference: "high-performance",
          alpha: !1,
          stencil: !1
        })
      },
      aSr: function(rr, Lr) {
        ! function(rr, Lr, tr) {
          const pr = new Xr.d(rr.engine);
          rr.Se = pr, pr.detachControl(), pr.autoClear = !1, Ir.b.MIN_RENDERINGGROUPS = -1;
          for (let Kr = Ir.b.MIN_RENDERINGGROUPS; Kr <= 1; Kr++) pr.setRenderingOrder(Kr, dr.c.PainterSortCompare, dr.c.PainterSortCompare, dr.c.PainterSortCompare);
          pr.setRenderingAutoClearDepthStencil(0, !1), Ar.b.Enabled = !1, rr.kSr = new lL(rr, Math.round(Lr.RSr)), rr.ySr = new Or.e("camHolder", pr), rr.camera = new or.d("camera", new Cr.ra(0, 0, 0), pr), rr.camera.parent = rr.ySr, fL(rr), (0, hr.h)(rr, ((rr, Lr, tr) => (0, Mr.i)(Lr, tr, rr.Se))), pr.clearColor = Kr.d.FromArray(Lr.clearColor), pr.ambientColor = Kr.Color3.FromArray(Lr.ambientColor);
          const sr = tr(pr, Lr.BSr);
          pr.onNewLightAddedObservable.add((rr => {
            sr.some((Lr => Lr === rr)) || console.error(`Light "${rr.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
          })), pr.skipPointerMovePicking = !0
        }(rr, Lr, HL), uL(rr.Se)
      },
      NSr: fL,
      setBabylonFog: function(rr, Lr, tr, pr) {
        const sr = rr.Se;
        sr.fogMode = 3, sr.fogStart = Lr, sr.fogEnd = tr, sr.fogColor.set(pr[0], pr[1], pr[2])
      },
      ZSr: function(rr, Lr, tr) {
        return rr.engine.Ea >= 2 && !rr.vSr && (rr.vSr = new Dr(rr.Se, rr.wSr)), YL(rr.Se, rr.vSr, Lr, tr)
      },
      jSr: function(rr, Lr) {
        rr.Se.mY.forEach((tr => {
          if (tr instanceof ir) return void tr.xtr(Lr, rr.My.Sq);
          const pr = tr;
          if (pr.emitter.getConnectedParticleSystems)
            for (const rr of pr._particles) rr.position.set(rr.position.x - Lr[0], rr.position.y - Lr[1], rr.position.z - Lr[2]);
          else {
            if (!pr.worldOffset) throw new Error("Particle system has no world offset");
            pr.worldOffset.x = -rr.My.Sq[0], pr.worldOffset.y = -rr.My.Sq[1], pr.worldOffset.z = -rr.My.Sq[2]
          }
        }))
      },
      linesFromArrays: function(rr, Lr, tr) {
        const pr = new br.b(Lr, rr.Se, null, void 0, void 0, !1);
        return (0, Mr.h)(Lr, tr, rr.Se, pr), pr
      },
      Ne: aL,
      xSr: function(rr, Lr) {
        return nL.origin.gJ(Lr.origin), nL.direction.gJ(Lr.direction), nL.length = Lr.length, nL.epsilon = Lr.epsilon, nL.xSr(rr, !1, void 0, !1, void 0, !0).pickedPoint
      }
    }
  },
  43730: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => dr,
      i: () => wr,
      k: () => Qr
    });
    var pr = tr(43050),
      sr = tr(43736),
      Kr = tr(43779),
      Cr = tr(43740),
      br = tr(40057),
      kr = tr(40065),
      Sr = tr(40070),
      Rr = tr(40075),
      Nr = tr(39519),
      yr = tr(39474),
      qr = tr(39483),
      Br = tr(43747),
      ar = tr(39439),
      er = tr(39457),
      Zr = tr(39423);

    function vr(rr, Lr) {
      return Object.assign((function(rr, tr, pr, sr) {
        return Lr(this.featureState, rr, tr, pr, sr)
      }), {
        xN: rr
      })
    }

    function wr(rr) {
      const Lr = class extends Br.d {
          constructor(Lr, tr) {
            const pr = (0, er.db)(Lr),
              sr = pr && (0, er.B)(pr, rr.name);
            for (var Kr = arguments.length, Cr = new Array(Kr > 2 ? Kr - 2 : 0), br = 2; br < Kr; br++) Cr[br - 2] = arguments[br];
            super(Lr, rr.name, rr.priority, sr ? sr.defines : rr.defines(...Cr), !1), this.featureState = void 0, this.featureState = tr, this._pluginManager._addPlugin(this), this._enable(!0), (0, er.E)(this._material, rr, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return rr.className
          }
          isCompatible(rr) {
            return rr === Zr.d.GLSL || rr === Zr.d.WGSL
          }
        },
        tr = (0, ar.i)(rr);
      for (const [pr, sr] of Object.entries(ar.d)) {
        const Kr = rr[pr];
        if (Kr) {
          const rr = tr[pr];
          Object.defineProperty(Lr.prototype, sr, {
            value: vr(Kr, rr),
            writable: !0,
            configurable: !0
          })
        }
      }
      return Lr
    }
    class xr extends(wr(br.c)) {}
    var jr = tr(42601),
      gr = tr(43750),
      cr = tr(43759);

    function lr(rr, Lr, tr) {
      return (0, cr.i)(tr, Lr.urls, (() => async function(rr, Lr, tr) {
        const {
          width: pr
        } = rr[0].getSize(), sr = rr.map(((rr, tr) => {
          var sr;
          const Kr = Math.round(rr.getSize().height / pr),
            Cr = null === Lr || void 0 === Lr ? void 0 : Lr[tr];
          return {
            pixels: Cr && Cr.byteLength === pr * pr * Kr * 4 ? Cr : null !== (sr = fr.get(rr.getInternalTexture())) && void 0 !== sr ? sr : rr._readPixelsSync(),
            layers: Kr
          }
        })), Kr = Math.min(tr.zB().getCaps().texture2DArrayMaxLayerCount, 256), br = (0, cr.e)(sr, pr, Kr).map((rr => {
          let {
            pixels: Lr,
            layers: sr
          } = rr;
          return {
            atlas: new gr.e(Lr, pr, pr, sr, jr.e.TEXTUREFORMAT_RGBA, tr, !0, !1, Cr.b.NEAREST_NEAREST_MIPLINEAR),
            layers: sr
          }
        }));
        return rr.forEach(((rr, Lr) => {
          const pr = rr.getInternalTexture();
          fr.has(pr) || (! function(rr, Lr) {
            const tr = Lr.createRawTexture(new Uint8Array(4), 1, 1, jr.e.TEXTUREFORMAT_RGBA, !1, !1, Cr.b.NEAREST_SAMPLINGMODE);
            rr._hardwareTexture.release(), Lr.unbindAllTextures(), tr._swapAndDie(rr, !1)
          }(pr, tr.zB()), fr.set(pr, sr[Lr].pixels))
        })), br
      }(rr, Lr.pixels, tr)))
    }
    const fr = new WeakMap;
    var ur = tr(40080);
    class Hr extends(wr(kr.i)) {
      constructor(rr, Lr) {
        super(rr, Lr), this.loaded = new Set, this.mirrors = void 0, this.mirrors = Lr.textures.map((rr => rr.mirror)), Lr.useWebGL2 && !Lr.imagesPerAtlas.length && Lr.textureAtlases.splice(0, Lr.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((rr, Lr) => {
          rr.onLoadObservable.add((rr => {
            this.setTextureArrayData(rr, Lr).catch((rr => {
              console.error(`Failed to build the texture arrays, at atlas ${Lr}`, rr)
            }))
          }))
        })), (0, ur.h)(Lr, rr.shaderLanguage)
      }
      async setTextureArrayData(rr, Lr) {
        const tr = this.featureState,
          {
            width: pr,
            height: sr
          } = rr.getSize(),
          Kr = this._material.shaderLanguage;
        if (!tr.useWebGL2) return void(0, ur.e)(this._material, tr, Lr, pr, Math.round(sr / pr), Kr);
        if (this.loaded.add(Lr), this.loaded.size < this.mirrors.length) return;
        const Cr = await lr(this.mirrors, tr.sources, this._material.rM());
        (0, ur.d)(this._material, tr, Cr, pr, Kr)
      }
    }
    var Er = tr(43761),
      Yr = tr(43092),
      Fr = tr(39277),
      ir = tr(43767),
      nr = tr(43195),
      Dr = tr(43079),
      Tr = tr(43712),
      Jr = tr(39726),
      Wr = tr(43774);
    class Pr extends Er.e {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const or = {
      Mesh: ir.c,
      TransformNode: Tr.e,
      BN: Er.e,
      VertexBuffer: Er.f,
      BoundingInfo: Yr.b,
      ra: Fr.ra,
      ArenaBuffer: Pr,
      SubMesh: Dr.e,
      VertexData: nr.b,
      MirroredGeometry: Wr.d,
      meshFromArrays: Wr.h,
      plainMeshFromArrays: Wr.i
    };
    (0, Jr.i)(or);
    var Or = tr(39559);
    class Ar extends(wr(Rr.k)) {
      constructor(rr, Lr) {
        if (super(rr, Lr), rr instanceof pr.StandardMaterial && Lr.dirLightCount > 0) {
          const Lr = rr,
            tr = Lr._blockDirtyMechanism;
          Lr._blockDirtyMechanism = !0, rr.disableLighting = !0, Lr._blockDirtyMechanism = tr;
          const pr = (0, er.db)(rr);
          pr && (pr.disableLighting = !0, (0, er.bb)(pr))
        }(0, Or.i)(rr)
      }
      dispose(rr) {
        (0, Or.l)(this._material), super.dispose(rr)
      }
    }

    function dr(rr, Lr) {
      if (!(Lr instanceof pr.StandardMaterial) || Lr.specularTexture) return;
      const {
        r: tr,
        g: sr,
        b: Kr
      } = Lr.specularColor;
      0 === tr && 0 === sr && 0 === Kr && (rr.SPECULARTERM = !1)
    }(0, Rr.g)({
      disableUnusedSpecularTerm: dr
    });
    var Ir = tr(39492),
      Xr = tr(39742);
    const Mr = new RegExp(`^#define ${Sr.c}\\s*$`, "m");
    class hr extends(wr(Sr.h)) {
      constructor(rr, Lr) {
        super(rr, Lr), this.oB = !1, Lr.ditherOnlyWhileFading && (Xr.d.add(rr), this.prewarmDitherTwins(rr))
      }
      prewarmDitherTwins(rr) {
        const Lr = new WeakSet;
        rr.onEffectCreatedObservable.add((tr => {
          let {
            effect: pr,
            subMesh: sr
          } = tr;
          if (this.featureState.prewarmingDither || Lr.has(pr)) return;
          Lr.add(pr);
          const Kr = null === sr || void 0 === sr ? void 0 : sr.getMesh();
          Kr && !Mr.test(pr.defines) && rr.rM().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(Kr) || Lr.delete(pr)
          }))
        }))
      }
      prewarmDither(rr) {
        if (this.oB || rr.fn()) return !1;
        const Lr = new Dr.e(0, 0, 0, 0, 0, rr, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(rr, Lr)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== Lr.effect
      }
      dispose(rr) {
        this.oB = !0, super.dispose(rr)
      }
    }
    class mr extends(wr(Nr.b)) {}
    const Gr = new Map;

    function Qr(rr, Lr) {
      Gr.set(rr, Lr)
    }
    Qr(br.c, xr), Qr(kr.i, Hr), Qr(Sr.h, hr), Qr(Rr.k, Ar), Qr(Nr.b, mr), (0, yr.e)({
      create: (rr, Lr) => {
        const tr = new pr.StandardMaterial(rr.name, Lr);
        return (0, Ir.l)(rr, tr), tr.detailMap._pluginDefineNames
      },
      write: (rr, Lr, tr) => {
        (0, Ir.P)(rr.mirror, Lr, tr)
      },
      addFeature: (rr, Lr, tr) => {
        const pr = Gr.get(Lr.feature);
        if (!pr) throw new Error(`${Lr.feature.name} has no plugin class (registerPluginClass)`);
        new pr(rr.mirror, Lr.state, ...tr)
      },
      texture: (rr, Lr, tr) => {
        let {
          url: pr,
          noMipmap: sr,
          invertY: Kr,
          samplingMode: br,
          data: kr,
          sets: Sr
        } = tr;
        if (!kr) {
          const tr = new Cr.b(pr, Lr, sr, Kr, br);
          return Object.assign(tr, Sr), void(0, qr.G)(rr, tr)
        }
        const Rr = {},
          Nr = new Promise(((rr, Lr) => {
            Rr.onLoad = rr, Rr.onError = (rr, tr) => {
              Lr(new Error(`${kr.context}: ${(null===tr||void 0===tr?void 0:tr.message)||rr||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: yr,
            bytes: Br,
            label: ar
          } = kr,
          er = {
            noMipmap: sr,
            invertY: !1,
            samplingMode: br,
            ...Rr,
            mimeType: yr,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          Zr = new Cr.b(null, Lr, er);
        Ir.p.set(Zr, Nr), Object.assign(Zr, Sr), Zr.updateURL(pr, Br);
        const vr = Zr.getInternalTexture();
        vr && (vr.label = ar), rr.uvSet = Zr.coordinatesIndex, rr.matrix.set((0, Ir.G)(Zr)), (0, qr.G)(rr, Zr)
      },
      cube: (rr, Lr, tr) => {
        let {
          rootUrl: pr,
          files: Kr,
          noMipmap: br,
          luminance: kr
        } = tr;
        const {
          samplingMode: Sr
        } = rr.sampler, Rr = Sr === (0, qr.w)(br) ? null : () => {
          (0, Ir.F)(Nr, Sr)
        }, Nr = new sr.b(pr, Lr, null, br, Kr, Rr, null, (0, qr.s)(kr));
        Nr.coordinatesMode = Cr.b.SKYBOX_MODE, (0, qr.G)(rr, Nr)
      },
      canvas: (rr, Lr, tr) => {
        let {
          width: pr,
          height: sr,
          mipmaps: br,
          samplingMode: kr,
          hasAlpha: Sr = !1,
          wrap: Rr = Cr.b.CLAMP_ADDRESSMODE
        } = tr;
        const Nr = new Kr.b(Lr, {
          width: pr,
          height: sr
        }, rr, br, kr);
        Nr.hasAlpha = Sr, Nr.wrapU = Rr, Nr.wrapV = Rr;
        const yr = (0, Ir.u)(Nr);
        return (0, Ir.x)(yr, Nr), yr
      }
    })
  },
  43774: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Rr,
      h: () => Nr,
      i: () => yr
    });
    var pr = tr(43761),
      sr = tr(42830),
      Kr = tr(43092),
      Cr = tr(43197),
      br = tr(43767),
      kr = tr(43195),
      Sr = tr(39610);
    class Rr extends Cr.b {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (rr, Lr) => {
          this.releaseUnlessInstanced(Lr)
        }, this.onLinked = null
      }
      link(rr) {
        var Lr;
        (0, Sr.r)(rr), this.model = rr, null === (Lr = this.onLinked) || void 0 === Lr || Lr.call(this, rr)
      }
      relink() {
        this.release();
        const rr = [];
        for (const sr of Object.values(this._vertexBuffers))
          if (!sr.getIsInstanced()) {
            const {
              byteOffset: Lr,
              byteStride: tr,
              type: pr,
              normalized: Kr
            } = sr;
            rr.push({
              kind: sr.getKind(),
              data: sr.getData(),
              offset: Lr,
              stride: tr,
              components: sr.getSize(),
              glType: pr,
              isNormalized: Kr
            })
          } const Lr = this._indices.length ? this._indices : null,
          {
            minimum: tr,
            maximum: pr
          } = this.extend;
        this.link(new Sr.i(rr, Lr, this.getTotalVertices(), new Float64Array(tr.VKr()), new Float64Array(pr.VKr())))
      }
      copy(rr) {
        if (!this.model) return super.copy(rr);
        const Lr = new Rr(rr, this.rM()),
          tr = this.zKr(void 0, !0);
        tr && Lr.setIndices(tr);
        let Cr = !1;
        for (const Kr in this._vertexBuffers) {
          const rr = this._vertexBuffers[Kr],
            tr = rr.getData();
          if (!tr) continue;
          const br = rr.getSize(),
            {
              type: kr,
              byteOffset: Sr,
              byteStride: Rr,
              normalized: Nr
            } = rr;
          Cr ||= rr.isUpdatable();
          const yr = rr.getIsInstanced() ? (tr instanceof Array ? 4 * tr.length : tr.byteLength) / Rr : this.getTotalVertices(),
            qr = (0, sr.v)(tr, br, kr, Sr, Rr, yr, !0),
            Br = {
              updatable: rr.isUpdatable(),
              stride: br,
              type: kr,
              normalized: Nr,
              takeBufferOwnership: !0,
              instanced: rr.getIsInstanced()
            };
          Lr.setVerticesBuffer(new pr.f(this.zB(), qr, Kr, Br), yr)
        }
        return Lr._updatable = Cr, Lr._boundingInfo = new Kr.b(this.extend.minimum, this.extend.maximum), Lr.relink(), Lr
      }
      static mergeMeshes(rr, Lr, tr, pr, sr, Kr) {
        const kr = rr[0].rM(),
          Sr = new br.c(rr[0].name + "_merged", kr),
          Nr = new Rr(Cr.b.RandomId(), kr, void 0, !1, Sr);
        try {
          if (!br.c.MergeMeshes(rr, Lr, tr, Sr, sr, Kr)) return Sr.dispose(), null
        } catch (yr) {
          throw Sr.dispose(), yr
        }
        return Nr.relink(), Sr
      }
      removeVerticesData(rr) {
        this.releaseUnlessInstanced(rr), super.removeVerticesData(rr)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(rr) {
        var Lr;
        rr && null !== (Lr = this.getVertexBuffer(rr)) && void 0 !== Lr && Lr.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, Sr.B)(this.model), this.model = null)
      }
    }

    function Nr(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new br.c(rr, tr);
      const sr = (0, Sr.n)(Lr),
        {
          positions: Kr,
          normals: Nr,
          uvs: yr,
          indices: qr,
          named: Br = {}
        } = Lr,
        ar = new kr.b;
      ar.positions = Kr, ar.normals = null !== Nr && void 0 !== Nr ? Nr : null, ar.uvs = null !== yr && void 0 !== yr ? yr : null, ar.indices = qr;
      const er = new Rr(Cr.b.RandomId(), tr, ar, !1, pr);
      for (const {
          kind: Cr,
          components: br
        }
        of sr.vertexAttributes) Cr in Br && pr.setVerticesData(Cr, Br[Cr], !1, br);
      return er.link(sr), pr
    }

    function yr(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const sr = new br.c(rr, tr),
        {
          positions: Kr,
          normals: Cr,
          uvs: Sr,
          indices: Rr
        } = Lr;
      return Object.assign(new kr.b, {
        positions: Kr,
        normals: Cr,
        uvs: Sr,
        indices: Rr
      }).applyToMesh(sr, pr), sr
    }
  },
  41048: (rr, Lr, tr) => {
    tr.d(Lr, {
      A: () => kr,
      e: () => pr,
      i: () => Cr,
      m: () => Kr,
      p: () => sr,
      q: () => br,
      u: () => Sr,
      w: () => Rr
    });
    const pr = 16,
      sr = 256,
      Kr = {
        position: 0,
        time: 3,
        direction: 4,
        lifeTime: 7,
        size: 8,
        seed: 9,
        colour: 12
      },
      Cr = 16,
      br = 256,
      kr = {
        gravity: 0,
        colorCount: 3,
        colorDead: 4,
        velocityCount: 8,
        remapCount: 9,
        ramp: 10,
        colorPositions: 12,
        color1: 12 + pr,
        color2: 12 + 5 * pr,
        De: 12 + 9 * pr,
        remap: 12 + 13 * pr
      },
      Sr = 12 + 17 * pr,
      Rr = [kr.colorCount, kr.velocityCount, kr.remapCount, kr.ramp]
  },
  41046: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => er,
      d: () => wr
    });
    var pr = tr(39319),
      sr = tr(39277),
      Kr = tr(39483),
      Cr = tr(41048);
    class br {
      constructor(rr) {
        this.Ky = rr, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
        const Lr = Math.max(1, rr);
        this.records = new Float32Array(Lr * Cr.i), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(Lr).fill(-1 / 0)
      }
      restart() {
        this.cursor = 0, this.highWater = 0
      }
      clear() {
        this.deaths.fill(-1 / 0), this.restart(), this.uploadFrom = -1, this.wrapTo = 0
      }
      freeSlot(rr) {
        const Lr = this.Ky;
        for (let tr = 0; tr < Lr; tr++) {
          const tr = this.cursor;
          if (this.cursor = tr + 1 === Lr ? 0 : tr + 1, this.deaths[tr] <= rr) return tr
        }
        return -1
      }
      written(rr, Lr) {
        this.deaths[rr] = Lr, rr >= this.highWater && (this.highWater = rr + 1), this.uploadFrom < 0 ? (this.uploadFrom = rr, this.uploadTo = rr + 1) : rr >= this.uploadFrom && 0 === this.wrapTo ? this.uploadTo = Math.max(this.uploadTo, rr + 1) : this.wrapTo = Math.max(this.wrapTo, rr + 1)
      }
      shiftTimes(rr) {
        const Lr = this.records,
          tr = this.highWater * Cr.i;
        for (let pr = Cr.m.time; pr < tr; pr += Cr.i) Lr[pr] -= rr;
        this.highWater > 0 && (this.uploadFrom = 0, this.uploadTo = this.highWater, this.wrapTo = 0)
      }
      takeUploads(rr) {
        this.uploadFrom >= 0 && (rr(this.uploadFrom, this.uploadTo), this.wrapTo > 0 && rr(0, this.wrapTo)), this.uploadFrom = -1, this.wrapTo = 0
      }
      liveCount(rr) {
        let Lr = 0;
        for (let tr = 0; tr < this.highWater; tr++) this.deaths[tr] > rr && Lr++;
        return Lr
      }
      drawCount() {
        return this.highWater
      }
      drawStart() {
        return this.cursor < this.highWater ? this.cursor : 0
      }
    }
    var kr = tr(39402),
      Sr = tr(41056),
      Rr = tr(41064),
      Nr = tr(41070);
    class yr {
      constructor() {
        this.particleEmitterType = new Rr.e, this.texture = null, this.blendMode = Nr.g, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = .01, this.gravity = sr.ra.Zero(), this.worldOffset = new sr.ra(0, 0, 0), this.color1 = new kr.d(1, 1, 1, 1), this.color2 = new kr.d(1, 1, 1, 1), this.colorDead = new kr.d(0, 0, 0, 1), this.useRampGradients = !1, this.disposeOnStop = !1, this.colorGradients = null, this.velocityGradients = null, this.colorRemapGradients = null, this.rampGradients = null
      }
      get direction1() {
        var rr;
        return null !== (rr = qr(this).direction1) && void 0 !== rr ? rr : sr.ra.Zero()
      }
      set direction1(rr) {
        const Lr = qr(this);
        Lr.direction1 && (Lr.direction1 = rr)
      }
      get direction2() {
        var rr;
        return null !== (rr = qr(this).direction2) && void 0 !== rr ? rr : sr.ra.Zero()
      }
      set direction2(rr) {
        const Lr = qr(this);
        Lr.direction2 && (Lr.direction2 = rr)
      }
      get minEmitBox() {
        var rr;
        return null !== (rr = qr(this).minEmitBox) && void 0 !== rr ? rr : sr.ra.Zero()
      }
      set minEmitBox(rr) {
        const Lr = qr(this);
        Lr.minEmitBox && (Lr.minEmitBox = rr)
      }
      get maxEmitBox() {
        var rr;
        return null !== (rr = qr(this).maxEmitBox) && void 0 !== rr ? rr : sr.ra.Zero()
      }
      set maxEmitBox(rr) {
        const Lr = qr(this);
        Lr.maxEmitBox && (Lr.maxEmitBox = rr)
      }
      createBoxEmitter(rr, Lr, tr, pr) {
        const sr = new Rr.e;
        return this.particleEmitterType = sr, sr.direction1 = rr, sr.direction2 = Lr, sr.minEmitBox = tr, sr.maxEmitBox = pr, sr
      }
      addColorGradient(rr, Lr, tr) {
        return this.colorGradients ??= [], this.colorGradients.push(new Sr.b(rr, Lr, tr)), this.colorGradients.sort(Br), this
      }
      removeColorGradient(rr) {
        return ar(this.colorGradients, rr), this
      }
      getColorGradients() {
        return this.colorGradients
      }
      addVelocityGradient(rr, Lr, tr) {
        return this.velocityGradients ??= [], this.velocityGradients.push(new Sr.e(rr, Lr, tr)), this.velocityGradients.sort(Br), this
      }
      getVelocityGradients() {
        return this.velocityGradients
      }
      addColorRemapGradient(rr, Lr, tr) {
        return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new Sr.e(rr, Lr, tr)), this.colorRemapGradients.sort(Br), this
      }
      getColorRemapGradients() {
        return this.colorRemapGradients
      }
      addRampGradient(rr, Lr) {
        return this.rampGradients ??= [], this.rampGradients.push(new Sr.c(rr, Lr)), this.rampGradients.sort(Br), this
      }
      removeRampGradient(rr) {
        return ar(this.rampGradients, rr), this
      }
      getRampGradients() {
        return this.rampGradients
      }
    }

    function qr(rr) {
      return rr.particleEmitterType
    }

    function Br(rr, Lr) {
      return rr.gradient < Lr.gradient ? -1 : rr.gradient > Lr.gradient ? 1 : 0
    }

    function ar(rr, Lr) {
      const tr = rr ? rr.findIndex((rr => rr.gradient === Lr)) : -1;
      tr >= 0 && rr.splice(tr, 1)
    }
    class er extends yr {
      constructor(rr, Lr, tr) {
        super(), this.name = rr, this.host = tr, this.onDispose = Zr, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = sr.ra.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 / 0, this.newPartsExcess = 0, this.started = !1, this.stopped = !1, this.alive = !1, this.oB = !1, this.emitterMatrix = new sr.Matrix, this.inverseEmitterMatrix = new sr.Matrix, this.spawned = {
          position: new sr.ra,
          direction: new sr.ra
        }, this.ring = new br(Lr)
      }
      get emitter() {
        return this.emitterValue
      }
      set emitter(rr) {
        var Lr;
        null === (Lr = this.emitterDisposed) || void 0 === Lr || Lr.remove(), this.emitterDisposed = null, this.emitterValue = rr, rr && xr(rr) && (this.emitterDisposed = rr.pM.add((() => {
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
        return !this.oB && null !== this.emitterValue && this.host.canDraw(this)
      }
      dispose() {
        var rr;
        let Lr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this.oB || (this.oB = !0, null === (rr = this.emitterDisposed) || void 0 === rr || rr.remove(), this.emitterDisposed = null, Lr && ((0, Kr.x)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
      }
      reset() {
        this.liveUntil = -1 / 0, this.alive = !1, this.ring.clear()
      }
      getActiveCount() {
        return this.ring.liveCount(this.time)
      }
      animateIfActive(rr) {
        const Lr = this.emitter;
        return !!Lr && !(xr(Lr) && !Lr.isEnabled()) && this.animate(rr)
      }
      animate(rr) {
        if (!this.started) return !1;
        if (!this.isReady()) return this.endIfSpent(), !1;
        const Lr = this.updateSpeed * rr;
        let tr;
        return this.manualEmitCount > -1 ? (tr = this.manualEmitCount, this.newPartsExcess = 0, this.manualEmitCount = 0) : (tr = this.emitRate * Lr | 0, this.newPartsExcess += this.emitRate * Lr - tr), this.newPartsExcess > 1 && (tr += this.newPartsExcess | 0, this.newPartsExcess -= this.newPartsExcess | 0), this.stopped && (tr = 0), this.alive = this.liveUntil > this.time, this.time += Lr, this.time - this.epoch > 4096 && (this.ring.shiftTimes(this.time - this.epoch), this.epoch = this.time), tr > 0 && this.spawn(tr), !(this.stopped && !this.alive && this.end()) && (0 === this.manualEmitCount && this.disposeOnStop && (this.stopped = !0), !0)
      }
      endIfSpent() {
        this.started && this.stopped && !this.oB && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
      }
      end() {
        var rr;
        return this.started = !1, null === (rr = this.onAnimationEnd) || void 0 === rr || rr.call(this), !!this.oB || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
      }
      hasLiveParticles() {
        return this.liveUntil > this.time
      }
      drawOffset(rr, Lr) {
        rr[Lr] = this.anchor[0] + this.shift[0] + this.worldOffset.x, rr[Lr + 1] = this.anchor[1] + this.shift[1] + this.worldOffset.y, rr[Lr + 2] = this.anchor[2] + this.shift[2] + this.worldOffset.z
      }
      drawTime() {
        return this.time - this.epoch
      }
      xtr(rr, Lr) {
        this.emitterValue && xr(this.emitterValue) ? (this.shift[0] -= rr[0], this.shift[1] -= rr[1], this.shift[2] -= rr[2]) : this.worldOffset.set(-Lr[0], -Lr[1], -Lr[2])
      }
      spawn(rr) {
        var Lr, tr;
        const Kr = this.emitterValue,
          br = xr(Kr) ? Kr.getWorldMatrix() : sr.Matrix.TranslationToRef(Kr.x, Kr.y, Kr.z, this.emitterMatrix);
        br.invertToRef(this.inverseEmitterMatrix);
        const {
          position: kr,
          direction: Sr
        } = this.spawned, Rr = this.spawned, Nr = this.ring, yr = this.liveUntil <= this.time;
        yr && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, Nr.restart());
        const {
          records: qr,
          recordBits: Br
        } = Nr, ar = Cr.m, er = null === (Lr = this.getColorGradients()) || void 0 === Lr ? void 0 : Lr[0], Zr = er ? er.color1 : this.color1, vr = er ? null !== (tr = er.color2) && void 0 !== tr ? tr : er.color1 : this.color2;
        for (let sr = 0; sr < rr; sr++) {
          const rr = Nr.freeSlot(this.time);
          if (rr < 0) break;
          const Lr = (0, pr.RandomRange)(this.minLifeTime, this.maxLifeTime),
            tr = (0, pr.RandomRange)(this.minEmitPower, this.maxEmitPower);
          this.particleEmitterType.startPositionFunction(br, kr, Rr, !1), this.particleEmitterType.startDirectionFunction(br, Sr, Rr, !1, this.inverseEmitterMatrix), 0 === tr ? Sr.set(0, 0, 0) : Sr.scaleInPlace(tr);
          const Kr = (0, pr.RandomRange)(this.minSize, this.maxSize);
          yr && 0 === sr && (this.anchor[0] = kr.x, this.anchor[1] = kr.y, this.anchor[2] = kr.z);
          const er = rr * Cr.i;
          qr[er + ar.position] = kr.x - this.anchor[0] - this.shift[0], qr[er + ar.position + 1] = kr.y - this.anchor[1] - this.shift[1], qr[er + ar.position + 2] = kr.z - this.anchor[2] - this.shift[2], qr[er + ar.time] = this.time - this.epoch, qr[er + ar.direction] = Sr.x, qr[er + ar.direction + 1] = Sr.y, qr[er + ar.direction + 2] = Sr.z, qr[er + ar.lifeTime] = Lr, qr[er + ar.size] = Kr, Br[er + ar.seed] = 4294967296 * Math.random() >>> 0;
          const wr = Math.random();
          qr[er + ar.colour] = Zr.r + (vr.r - Zr.r) * wr, qr[er + ar.colour + 1] = Zr.g + (vr.g - Zr.g) * wr, qr[er + ar.colour + 2] = Zr.b + (vr.b - Zr.b) * wr, qr[er + ar.colour + 3] = Zr.a + (vr.a - Zr.a) * wr;
          const xr = this.time + Lr;
          xr > this.liveUntil && (this.liveUntil = xr), Nr.written(rr, xr)
        }
      }
    }

    function Zr() {}
    const vr = 5;

    function wr(rr, Lr) {
      const tr = [];
      let pr = 0;
      for (const sr of rr) sr.isReady() || (pr++, tr.length < vr && tr.push(`${Lr} particle system ${sr.name}`));
      return pr > tr.length && tr.push(`${pr-tr.length} more ${Lr} particle systems`), tr
    }

    function xr(rr) {
      return void 0 !== rr.position
    }
  },
  54894: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => er,
      d: () => br,
      f: () => Cr,
      g: () => Sr
    });
    var pr = tr(39402),
      sr = tr(41056),
      Kr = tr(41048);

    function Cr(rr, Lr, tr, pr) {
      const sr = Kr.A;
      Lr.fill(0), rr.gravity.toArray(Lr, sr.gravity), rr.colorDead.toArray(Lr, sr.colorDead), tr[sr.ramp] = rr.useRampGradients ? 1 : 0;
      const Cr = rr.getColorGradients(),
        br = yr(rr, Cr, "colour", pr);
      tr[sr.colorCount] = br;
      for (let Kr = 0; Kr < br; Kr++) {
        var kr;
        const rr = Cr[qr(Cr, Kr)];
        Lr[sr.colorPositions + Kr] = rr.gradient, rr.color1.toArray(Lr, sr.color1 + 4 * Kr), (null !== (kr = rr.color2) && void 0 !== kr ? kr : rr.color1).toArray(Lr, sr.color2 + 4 * Kr)
      }
      const Sr = rr.getVelocityGradients(),
        Rr = yr(rr, Sr, "De", pr);
      tr[sr.velocityCount] = Rr;
      for (let Kr = 0; Kr < Rr; Kr++) vr(Lr, sr.De + 4 * Kr, Sr[qr(Sr, Kr)]);
      const Nr = rr.useRampGradients ? rr.getColorRemapGradients() : null,
        Br = yr(rr, Nr, "colour remap", pr);
      tr[sr.remapCount] = Br;
      for (let Kr = 0; Kr < Br; Kr++) vr(Lr, sr.remap + 4 * Kr, Nr[qr(Nr, Kr)])
    }

    function br() {
      return {
        key: [],
        texels: new Uint8Array(4 * Kr.p)
      }
    }
    const kr = [];

    function Sr(rr, Lr) {
      return Rr(rr, kr), !Zr(kr, Lr.key) && (Lr.key.length = 0, Lr.key.push(...kr), Lr.key.length > 0 && function(rr, Lr) {
        for (let tr = 0; tr < Kr.p; tr++) sr.g.GetCurrentGradient(tr / Kr.p, rr, ((rr, Lr, tr) => {
          pr.Color3.LerpToRef(rr.color, Lr.color, tr, Nr)
        })), Lr[4 * tr] = 255 * Nr.r, Lr[4 * tr + 1] = 255 * Nr.g, Lr[4 * tr + 2] = 255 * Nr.b, Lr[4 * tr + 3] = 255
      }(rr.getRampGradients(), Lr.texels), !0)
    }

    function Rr(rr, Lr) {
      Lr.length = 0;
      const tr = rr.useRampGradients ? rr.getRampGradients() : null;
      if (null !== tr && void 0 !== tr && tr.length) {
        Lr.push(tr.length);
        for (const rr of tr) Lr.push(rr.gradient, rr.color.r, rr.color.g, rr.color.b)
      }
    }
    const Nr = new pr.Color3;

    function yr(rr, Lr, tr, pr) {
      return Lr ? Lr.length > Kr.e ? (pr(`particleStops:${tr}`, `GPU particles use the first 2 and last ${Kr.e-2} of more than ${Kr.e} ${tr} gradient stops (${rr.name})`), Kr.e) : Lr.length : 0
    }

    function qr(rr, Lr) {
      return Lr < 2 || rr.length <= Kr.e ? Lr : rr.length - Kr.e + Lr
    }
    const Br = new Float32Array(Kr.u),
      ar = new Uint32Array(Br.buffer);

    function er(rr, Lr, tr) {
      return Cr(rr, Br, ar, tr), Lr && Zr(ar, Lr) ? null : ar.slice()
    }

    function Zr(rr, Lr) {
      if (rr.length !== Lr.length) return !1;
      for (let tr = 0; tr < rr.length; tr++)
        if (rr[tr] !== Lr[tr]) return !1;
      return !0
    }

    function vr(rr, Lr, tr) {
      var pr;
      rr[Lr] = tr.gradient, rr[Lr + 1] = tr.factor1, rr[Lr + 2] = null !== (pr = tr.factor2) && void 0 !== pr ? pr : tr.factor1
    }
  },
  43759: (rr, Lr, tr) => {
    function pr(rr, Lr, tr) {
      const pr = Lr * Lr * 4,
        sr = rr[0].layers,
        Kr = sr * (rr.length - 1) + rr[rr.length - 1].layers,
        Cr = new Uint8Array(Kr * pr);
      rr.forEach(((Lr, tr) => {
        const Kr = tr + 1 < rr.length ? Math.min(Lr.layers, sr) : Lr.layers;
        Cr.set(new Uint8Array(Lr.pixels.buffer, Lr.pixels.byteOffset, Kr * pr), tr * sr * pr)
      }));
      const br = Math.max(1, Math.min(Kr, tr || Kr));
      if (br === Kr) return [{
        pixels: Cr,
        layers: Kr
      }];
      const kr = [];
      for (let Sr = 0; Sr < Kr; Sr += br) {
        const rr = Math.min(Kr, Sr + br);
        kr.push({
          pixels: Cr.slice(Sr * pr, rr * pr),
          layers: rr - Sr
        })
      }
      return kr
    }
    tr.d(Lr, {
      e: () => pr,
      i: () => Kr
    });
    const sr = new WeakMap;

    function Kr(rr, Lr, tr) {
      var pr, Kr;
      const Cr = null !== (pr = sr.get(rr)) && void 0 !== pr ? pr : new Map;
      sr.set(rr, Cr);
      const br = null !== (Kr = Cr.get(Lr[0])) && void 0 !== Kr ? Kr : [];
      Cr.set(Lr[0], br);
      const kr = br.find((rr => rr.urls.length === Lr.length && rr.urls.every(((rr, tr) => rr === Lr[tr]))));
      if (kr) return kr.built;
      const Sr = {
        urls: [...Lr],
        built: tr()
      };
      return br.push(Sr), Sr.built.catch((() => {
        br.splice(br.indexOf(Sr), 1)
      })), Sr.built
    }
  },
  41070: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Kr,
      g: () => sr,
      h: () => kr,
      k: () => Nr
    });
    var pr = tr(39399);
    const sr = 0,
      Kr = 3,
      Cr = 4,
      br = new Map([
        [sr, pr.d.ALPHA_ONEONE],
        [1, pr.d.ALPHA_COMBINE],
        [2, pr.d.ALPHA_ADD],
        [Kr, pr.d.ALPHA_MULTIPLY],
        [-1, pr.d.ALPHA_SUBTRACT]
      ]);

    function kr(rr) {
      var Lr;
      return null !== (Lr = br.get(rr)) && void 0 !== Lr ? Lr : rr
    }
    const Sr = [Kr, 2],
      Rr = new Map;

    function Nr(rr) {
      if (rr === Cr) return Sr;
      let Lr = Rr.get(rr);
      return Lr || (Lr = [rr], Rr.set(rr, Lr)), Lr
    }
  },
  54890: (rr, Lr, tr) => {
    function pr() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const Lr = new Set;
      return (tr, pr) => {
        Lr.has(tr) || (Lr.add(tr), console.warn(rr + pr))
      }
    }
    tr.d(Lr, {
      b: () => pr
    })
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);