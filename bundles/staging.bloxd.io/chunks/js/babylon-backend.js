export const id = 0;
export const ids = [0];
export const modules = {
  45194: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      CapeMaterialPlugin: () => Yx,
      HueTintMaterialPlugin: () => qx,
      LifeformMaterialPlugin: () => hx,
      OverlayMaterialPlugin: () => nx
    });
    var Zx = gx(45202),
      Px = gx(41641);
    class Ux extends((0, Zx.c)(Px.c)) {}(0, Zx.e)(Px.c, Ux);
    var bx = gx(40900);
    class Fx extends((0, Zx.c)(bx.f)) {}(0, Zx.e)(bx.f, Fx);
    var fx = gx(41465);
    class zx extends((0, Zx.c)(fx.f)) {}(0, Zx.e)(fx.f, zx);
    var kx = gx(40926),
      sx = gx(44367),
      ax = gx(40919);
    class wx extends((0, Zx.c)(ax.f)) {
      constructor(xx, px, gx) {
        super(xx, px, gx), (0, kx.k)(xx)
      }
      dispose(xx) {
        (0, kx.n)(this._material), super.dispose(xx)
      }
    }(0, Zx.e)(ax.f, wx), (0, ax.g)({
      disableUnusedSpecularTerm: Zx.b,
      isLightingDisabled: xx => xx instanceof sx.StandardMaterial && xx.disableLighting
    });
    var Nx = gx(42416);
    class lx extends((0, Zx.c)(Nx.d)) {}(0, Zx.e)(Nx.d, lx);
    var Ix = gx(42529),
      cx = gx(40785),
      vx = gx(41759),
      dx = gx(40911);
    class Yx extends((0, Zx.c)(Ix.e)) {}(0, Zx.e)(Ix.e, Yx);
    class qx extends((0, Zx.c)(cx.b)) {}(0, Zx.e)(cx.b, qx);
    class hx extends((0, Zx.c)(vx.l)) {}(0, Zx.e)(vx.l, hx);
    class nx extends((0, Zx.c)(dx.b)) {}(0, Zx.e)(dx.b, nx)
  },
  56978: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      addBabylonLights: () => Cp,
      createSceneParticleSystem: () => Xp,
      default: () => Dp
    });
    var Zx = gx(56983),
      Px = (gx(44092), gx(45191), gx(44574), gx(56995)),
      Ux = gx(40777),
      bx = gx(40660),
      Fx = gx(57008),
      fx = gx(57014),
      zx = gx(40835),
      kx = (gx(45202), gx(57021)),
      sx = gx(57018),
      ax = gx(42454),
      wx = gx(57027),
      Nx = gx(43975),
      lx = gx(42435);
    const Ix = "gpuParticles",
      cx = "gpuParticlesSummed",
      vx = lx.t,
      dx = xx => xx / 4,
      Yx = (xx, px, gx, Zx) => Array.from({
        length: px
      }, ((Px, Ux) => `(${((xx,px,gx)=>0===px?`${xx} < 1`:px===gx-1?`${xx} >= ${px}`:`${xx} == ${px}`)(xx,Ux,px)} ? ${gx(Ux)} : ${Zx})`)).join("\n\t\t+ "),
      qx = (xx, px, gx) => `vec4 ${xx}(int i) {\n\treturn ${Yx("i",gx,(xx=>`gpuParticleSystem[${px+xx}]`),"vec4(0.0)")};\n}\n`,
      hx = `\n${qx("colorPositionsAt",dx(vx.colorPositions),lx.c/4)}\n${qx("color1At",dx(vx.color1),lx.c)}\n${qx("color2At",dx(vx.color2),lx.c)}\n${qx("velocityAt",dx(vx.TI),lx.c)}\n${qx("remapStopAt",dx(vx.remap),lx.c)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${Yx("j",4,(xx=>`v[${xx}]`),"0.0")};\n}\n`,
      nx = (xx, px, gx, Zx) => xx ? `${gx}(${Zx})` : `gpuParticleSystem[${px} + ${Zx}]`,
      ox = xx => `gpuParticleSystem[${xx>>2}].${"xyzw"[3&xx]}`,
      Lx = xx => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${lx.c}\n#define COLOR_POSITIONS ${dx(vx.colorPositions)}\n#define COLOR1 ${dx(vx.color1)}\n#define COLOR2 ${dx(vx.color2)}\n#define VELOCITY ${dx(vx.TI)}\n#define REMAP ${dx(vx.remap)}\n#define RECORDS_PER_ROW ${lx.l}\n\nuniform mat4 gpuParticleView;\nuniform mat4 gpuParticleProjection;\nuniform vec4 gpuParticleSystem[${lx.n/4}];\n// The records' frame offset and the system's clock; the slot drawn first (the oldest) and the slots in use.\nuniform vec4 gpuParticleFrame;\nuniform vec2 gpuParticleRange;\nuniform usampler2D gpuParticleRecords;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvec3 gravity() { return vec3(${ox(vx.gravity)}, ${ox(vx.gravity+1)}, ${ox(vx.gravity+2)}); }\nint colorCount() { return int(${ox(vx.colorCount)}); }\nvec4 colorDead() { return gpuParticleSystem[${dx(vx.colorDead)}]; }\nint velocityCount() { return int(${ox(vx.velocityCount)}); }\nint remapCount() { return int(${ox(vx.remapCount)}); }\n${xx?hx:""}\nuint hash(uint v) {\n\tuint state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tuint top = state >> 28u;\n\tuint bits0 = state >> 4u;\n\tuint bits1 = (top & 1u) != 0u ? bits0 >> 1u : bits0;\n\tuint bits2 = (top & 2u) != 0u ? bits1 >> 2u : bits1;\n\tuint bits3 = (top & 4u) != 0u ? bits2 >> 4u : bits2;\n\tuint word = (((top & 8u) != 0u ? bits3 >> 8u : bits3) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfloat random(uint seed, int stop) {\n\treturn float(hash(seed ^ (uint(stop) * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfloat colourPosition(int i) {\n\treturn ${xx?"componentAt(colorPositionsAt(i / 4), i % 4)":"gpuParticleSystem[COLOR_POSITIONS + i / 4][i % 4]"};\n}\n\nvec4 stopColour(int i, uint seed) {\n\treturn mix(${nx(xx,"COLOR1","color1At","i")}, ${nx(xx,"COLOR2","color2At","i")}, random(seed, i));\n}\n\nfloat velocityFactor(int i, uint seed) {\n\tvec4 stop = ${nx(xx,"VELOCITY","velocityAt","i")};\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\nvec4 colourAt(vec4 colour0, float age, float ratio, uint seed) {\n\tint n = colorCount();\n\tvec4 colour;\n\tif (n == 0) {\n\t\tcolour = mix(colour0, colorDead(), ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0, seed);\n\t} else if (ratio < colourPosition(0)) {\n\t\tcolour = stopColour(min(1, n - 1), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1, seed);\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tfloat a = colourPosition(i);\n\t\t\tfloat b = colourPosition(i + 1);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tfloat scale = b > a ? (ratio - a) / (b - a) : 0.0;\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\nvec3 travel(float alpha, float beta, vec3 d, vec3 g, float s0, float s1) {\n\tfloat ds = s1 - s0;\n\tfloat ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tfloat ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\nvec3 displacement(vec3 d, float age, float life, uint seed) {\n\tvec3 g = gravity();\n\tint n = velocityCount();\n\tif (n == 0) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvec3 total = vec3(0.0);\n\tfloat beforeFirst = min(age, gpuParticleSystem[VELOCITY].x * life);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1, n - 1), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (int i = 0; i + 1 < n; i++) {\n\t\tfloat a = ${nx(xx,"VELOCITY","velocityAt","i")}.x * life;\n\t\tfloat b = ${nx(xx,"VELOCITY","velocityAt","i + 1")}.x * life;\n\t\tfloat lo = max(a, 0.0);\n\t\tfloat hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tfloat fa = velocityFactor(i, seed);\n\t\t\tfloat beta = (velocityFactor(i + 1, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tfloat afterLast = max(${nx(xx,"VELOCITY","velocityAt","n - 1")}.x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\nvec4 remapAt(float age, float ratio) {\n\tint n = remapCount();\n\tif (n == 0 || age == 0.0) {\n\t\treturn vec4(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvec2 stop = ${nx(xx,"REMAP","remapStopAt","n - 1")}.yz;\n\tif (ratio < gpuParticleSystem[REMAP].x) {\n\t\tstop = gpuParticleSystem[REMAP].yz;\n\t} else {\n\t\tfor (int i = 0; i + 1 < n; i++) {\n\t\t\tvec4 a = ${nx(xx,"REMAP","remapStopAt","i")};\n\t\t\tvec4 b = ${nx(xx,"REMAP","remapStopAt","i + 1")};\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, b.x > a.x ? (ratio - a.x) / (b.x - a.x) : 0.0);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\nvoid main(void) {\n\t// No division by a variable: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 is suspected of dividing by a uniform wrongly\n\tint count = int(gpuParticleRange.y);\n\tint unwrapped = int(gpuParticleRange.x) + gl_InstanceID;\n\t// One wrap, as start < count and the draw's instances are count (gpuParticleRing.ts)\n\tint slot = unwrapped >= count ? unwrapped - count : unwrapped;\n\tivec2 at = ivec2((slot % RECORDS_PER_ROW) * 4, slot / RECORDS_PER_ROW);\n\tvec4 spawn = uintBitsToFloat(texelFetch(gpuParticleRecords, at, 0));\n\tvec4 velocity = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(1, 0), 0));\n\tuvec4 sizeSeed = texelFetch(gpuParticleRecords, at + ivec2(2, 0), 0);\n\tvec4 colour0 = uintBitsToFloat(texelFetch(gpuParticleRecords, at + ivec2(3, 0), 0));\n\tfloat age = gpuParticleFrame.w - spawn.w;\n\tfloat life = velocity.w;\n\t// The strip's corners: (0, 0), (1, 0), (0, 1), (1, 1).\n\tvec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));\n\tvUV = corner;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tgl_Position = vec4(0.0, 0.0, 2.0, 1.0);\n\t\tvColor = vec4(0.0);\n\t\tvRemap = vec4(0.0, 1.0, 0.0, 1.0);\n\t\treturn;\n\t}\n\tfloat ratio = age / life;\n\tuint seed = sizeSeed.y;\n\tvec3 centre = gpuParticleFrame.xyz + spawn.xyz + displacement(velocity.xyz, age, life, seed);\n\t// particles.vertex's billboard: the corner offset in view space.\n\tvec3 viewPos = (gpuParticleView * vec4(centre, 1.0)).xyz + vec3((corner - 0.5) * uintBitsToFloat(sizeSeed.x), 0.0);\n\tgl_Position = gpuParticleProjection * vec4(viewPos, 1.0);\n\tvColor = colourAt(colour0, age, ratio, seed);\n\tvRemap = remapAt(age, ratio);\n}\n`,
      Tx = "\nprecision highp float;\n\nuniform sampler2D gpuParticleTexture;\nuniform sampler2D gpuParticleRampTexture;\nuniform float gpuParticleRamp;\n\nvarying vec2 vUV;\nvarying vec4 vColor;\nvarying vec4 vRemap;\n\nvoid main(void) {\n\tvec4 textureColour = texture2D(gpuParticleTexture, vUV);\n\tvec4 colour = textureColour * vColor;\n\tif (gpuParticleRamp != 0.0) {\n\t\tfloat alpha = colour.a;\n\t\tfloat index = clamp((alpha - vRemap.x) / vRemap.y, 0.0, 1.0);\n\t\tvec4 rampColour = texture2D(gpuParticleRampTexture, vec2(1.0 - index, 0.0));\n\t\tcolour = vec4(colour.rgb * rampColour.rgb, clamp((alpha * rampColour.a - vRemap.z) / vRemap.w, 0.0, 1.0));\n\t}\n#ifdef MULTIPLY_PASS\n\t// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\n\tfloat sourceAlpha = vColor.a * textureColour.a;\n\tcolour.rgb = colour.rgb * sourceAlpha + vec3(1.0 - sourceAlpha);\n#endif\n\tgl_FragColor = colour;\n}\n";
    Nx.e.ShadersStore[`${Ix}VertexShader`] = Lx(!1), Nx.e.ShadersStore[`${Ix}PixelShader`] = Tx, Nx.e.ShadersStore[`${cx}VertexShader`] = Lx(!0), Nx.e.ShadersStore[`${cx}PixelShader`] = Tx;
    const Cx = ["gpuParticleView", "gpuParticleProjection", "gpuParticleSystem", "gpuParticleFrame", "gpuParticleRange", "gpuParticleRamp"],
      Hx = ["gpuParticleTexture", "gpuParticleRampTexture", "gpuParticleRecords"];
    var Bx = gx(42432),
      ex = gx(57036);
    class Xx extends Bx.e {
      constructor(xx, px, gx, Zx) {
        super(xx, px, gx), this.renderer = gx, this.Rl = Zx, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(lx.n), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.rampTexels = (0, ex.e)(), this.engine = void 0, this.animatedFrame = -1, this.uploadSlots = (xx, px) => {
          const {
            engine: gx
          } = this, Zx = gx._gl;
          gx._bindTextureDirectly(Zx.TEXTURE_2D, this.records, !0), gx._unpackFlipY(!1);
          const Px = this.ring.recordBits;
          for (let Ux = xx; Ux < px;) {
            const xx = Math.floor(Ux / lx.l),
              gx = Math.min(px, (xx + 1) * lx.l);
            Zx.texSubImage2D(Zx.TEXTURE_2D, 0, Ux % lx.l * 4, xx, 4 * (gx - Ux), 1, Zx.RGBA_INTEGER, Zx.UNSIGNED_INT, Px, Ux * lx.g), Ux = gx
          }
          gx._bindTextureDirectly(Zx.TEXTURE_2D, null)
        }, this.id = xx;
        const Px = Zx.uN();
        this.engine = Px;
        const Ux = Math.max(1, px),
          bx = Math.min(Ux, lx.l);
        this.records = Px.createRawTexture(null, 4 * bx, Math.ceil(Ux / bx), kx.e.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, kx.e.TEXTURE_NEAREST_SAMPLINGMODE, null, kx.e.TEXTURETYPE_UNSIGNED_INTEGER)
      }
      animate() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.Rl.getAnimationRatio() || 1;
        const px = this.Rl.getFrameId();
        if (px === this.animatedFrame) return !1;
        const gx = super.animate(xx);
        return gx && (this.animatedFrame = px, this.ring.takeUploads(this.uploadSlots)), gx
      }
      render() {
        return this.renderer.render(this)
      }
      rebuild() {}
      clone() {
        return null
      }
      prepareDraw(xx) {
        (0, ex.h)(this, this.uniforms, this.uniformBits, xx);
        for (const gx of lx.p) this.uniforms[gx] = this.uniformBits[gx];
        var px;
        (0, ex.i)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (px = this.ramp) || void 0 === px || px.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = sx.e.CreateRGBATexture(this.rampTexels.texels, lx.k, 1, this.Rl, !1, !1, kx.e.TEXTURE_NEAREST_SAMPLINGMODE))
      }
      releaseGl() {
        var xx;
        this.records.dispose(), null === (xx = this.ramp) || void 0 === xx || xx.dispose(), this.ramp = null
      }
    }
    const yx = "the context was lost before the programs linked";
    class Dx {
      constructor(xx, px) {
        this.Rl = xx, this.reportFailure = px, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = Ix, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32Array(4), this.warnOnce = (0, wx.b)(), this.engine = xx.uN(), this.whiteRamp = sx.e.CreateRGBATexture(new Uint8Array([255, 255, 255, 255]), 1, 1, xx, !1, !1, kx.e.TEXTURE_NEAREST_SAMPLINGMODE);
        const gx = this.linkPair(Ix),
          Zx = null !== gx && gx !== yx ? this.linkPair(cx) : gx;
        null === Zx && null !== gx ? (console.warn(`GPU particles link their fallback here: ${gx}`), this.reportFailure(gx, !0)) : null !== Zx && this.fail(Zx === yx ? yx : null !== gx && void 0 !== gx ? gx : Zx)
      }
      kS(xx, px) {
        const gx = lx.l * this.engine.getCaps().maxTextureSize;
        px > gx && this.warnOnce(`capacity:${xx}`, `particle system ${xx} holds ${gx} particles, not ${px}: its records texture's limit`);
        const Zx = new Xx(xx, Math.min(px, gx), this, this.Rl);
        return this.Rl.addParticleSystem(Zx), Zx
      }
      canDraw(xx) {
        var px, gx;
        if (this.failed || null === (px = xx.texture) || void 0 === px || null === (gx = px.mirror) || void 0 === gx || !gx.isReady()) return !1;
        for (const Zx of (0, ax.j)(xx.blendMode))
          if (!this.effectFor(Zx).isReady()) return !1;
        return !0
      }
      disposeStopped(xx) {
        this.Rl._toBeDisposed.push(xx)
      }
      remove(xx) {
        this.Rl.removeParticleSystem(xx), xx.releaseGl()
      }
      render(xx) {
        var px;
        if (!xx.isReady() || !xx.hasLiveParticles()) return 0;
        const {
          engine: gx,
          Rl: Zx,
          frame: Px
        } = this;
        xx.prepareDraw(this.warnOnce), xx.drawOffset(Px, 0), Px[3] = xx.drawTime();
        const Ux = xx.ring.drawStart(),
          bx = xx.ring.drawCount(),
          Fx = null !== (px = xx.ramp) && void 0 !== px ? px : this.whiteRamp;
        gx.setState(!1);
        for (const fx of (0, ax.j)(xx.blendMode)) {
          const px = this.effectFor(fx);
          gx.enableEffect(px), px.setTexture("gpuParticleTexture", xx.texture.mirror), px.setTexture("gpuParticleRampTexture", Fx), px._bindTexture("gpuParticleRecords", xx.records), px.setMatrix("gpuParticleView", Zx.getViewMatrix()), px.setMatrix("gpuParticleProjection", Zx.getProjectionMatrix()), px.setFloatArray4("gpuParticleSystem", xx.uniforms), px.setFloat4("gpuParticleFrame", Px[0], Px[1], Px[2], Px[3]), px.setFloat2("gpuParticleRange", Ux, bx), px.setFloat("gpuParticleRamp", xx.uniforms[lx.t.ramp]), gx.bindBuffers(this.vertexBuffers, null, px), gx.setAlphaMode((0, ax.g)(fx)), gx.drawArraysType(kx.e.MATERIAL_TriangleStripDrawMode, 0, 4, bx), px._bindTexture("gpuParticleRecords", null)
        }
        return gx.setAlphaMode(kx.e.ALPHA_DISABLE), bx
      }
      linkPair(xx) {
        this.shader = xx, this.pairFailure = null, this.linkingPair = !0;
        try {
          return this.effect = this.createEffect(xx, ""), this.multiplyEffect = this.createEffect(xx, "#define MULTIPLY_PASS"), this.awaitLink(this.effect), this.awaitLink(this.multiplyEffect), this.pairFailure
        } finally {
          this.linkingPair = !1
        }
      }
      awaitLink(xx) {
        const px = xx.getPipelineContext(),
          gx = this.gl();
        gx && null === this.pairFailure && (!px || px.isParallelCompiled && !px.program ? this.warnOnce("asyncProgram", "GPU particles: Babylon made a particle program asynchronously, so a failed link shows only after the first systems are made") : px.isParallelCompiled && px.program && (gx.getProgramParameter(px.program, gx.LINK_STATUS) || this.programFailed(function(xx, px, gx) {
          if (xx.isContextLost()) return yx;
          for (const [Zx, Px] of [
              ["VERTEX SHADER", px.vertexShader],
              ["FRAGMENT SHADER", px.fragmentShader]
            ]) {
            const px = Px && !xx.getShaderParameter(Px, xx.COMPILE_STATUS) ? xx.getShaderInfoLog(Px) : null;
            if (px) return `${Zx} ${px}`
          }
          return xx.getProgramInfoLog(gx) || "a program did not link"
        }(gx, px, px.program))))
      }
      gl() {
        return this.engine._gl
      }
      effectFor(xx) {
        return xx === ax.c ? this.multiplyEffect : this.effect
      }
      createEffect(xx, px) {
        return this.engine.createEffect(xx, [], Cx, Hx, px, void 0, void 0, ((px, gx) => {
          var Zx;
          xx === this.shader && this.programFailed(null !== (Zx = this.gl()) && void 0 !== Zx && Zx.isContextLost() ? yx : function(xx) {
            const px = xx.split("\n    at ")[0];
            return /^\S*@\S*:\d+:\d+/.test(px) ? "a program failed, its log not in this browser's stack" : px.replace(/^Error: /, "")
          }(gx))
        }))
      }
      programFailed(xx) {
        this.linkingPair ? this.pairFailure ??= xx : this.fail(xx)
      }
      fail(xx) {
        if (!this.failed) {
          this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${xx}`), this.reportFailure(xx, !1);
          for (const xx of this.Rl.jH.slice()) xx instanceof Xx && xx.disposeOnStop && xx.dispose()
        }
      }
    }
    var Jx = gx(43953);
    class Qx extends Jx.c {
      createEffect() {
        const xx = super.createEffect(...arguments);
        return Wx(xx), Kx.has(xx) || (Kx.add(xx), xx.onCompileObservable.add((() => {
          Wx(xx)
        }))), xx
      }
    }
    const Kx = new WeakSet;

    function Wx(xx) {
      xx._vertexSourceCodeBeforeMigration = "", xx._fragmentSourceCodeBeforeMigration = ""
    }
    var tx = gx(44310),
      Ox = gx(45179),
      Vx = gx(44065),
      Mx = gx(44275),
      Gx = gx(44271),
      Sx = gx(44206),
      ux = gx(45256),
      ix = gx(41127),
      rx = gx(57045),
      mx = gx(57051),
      Ex = gx(57054),
      jx = gx(44223),
      Rx = gx(4980),
      Ax = gx(41002),
      xp = gx(44408),
      pp = gx(41083),
      gp = gx(41026);

    function Zp(xx) {
      if (xx.visibility < 1 || !xx.isVisible || !xx.isEnabled() || xx.metadata[gp.e] || !xx.isReady()) return !0;
      const px = xx.iH;
      if (!px || 0 === px.length) return !0;
      for (let gx = 0; gx < px.length; gx++) {
        const Zx = px[gx],
          Px = Zx.jN();
        if (!Px || !Px.isReadyForSubMesh(xx, Zx, !1)) return !0
      }
      return !1
    }
    class Pp {
      constructor(xx, px) {
        this.Va = xx, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, px.onBeforeActiveMeshesEvaluationObservable.add((() => {
          this.armed = !0
        }))
      }
      vs(xx) {
        var px;
        const gx = this.armed;
        if (this.armed = !1, this.vis = null, !gx) return !1;
        this.culled = 0;
        const {
          Va: Zx
        } = this, Px = null === (px = Zx.YH) || void 0 === px ? void 0 : px.visibility;
        if (!Px || !xx || Zx.Ts.al) return !1;
        if (!(Zx.ys.gzx[0] >= pp.e)) return !1;
        const Ux = xx.getProjectionMatrix().m;
        if (0 !== Ux[15]) return !1;
        const bx = Zx.Pw,
          Fx = xx.globalPosition,
          fx = this.eye;
        return fx[0] = Fx.x + bx[0], fx[1] = Fx.y + bx[1], fx[2] = Fx.z + bx[2], !!Px.eyeClear(fx[0], fx[1], fx[2], xx.minZ, Ux, Zx.ys) && (this.vis = Px, this.passable.clear(), this.count = 0, !0)
      }
      see(xx, px) {
        const gx = this.count++;
        if (gx === this.cellSlots.length) {
          const xx = new Int32Array(2 * gx);
          xx.set(this.cellSlots), this.cellSlots = xx
        }
        this.cellSlots[gx] = px, this.meshes[gx] = xx
      }
      seeThrough(xx) {
        this.passable.add(xx)
      }
      finish(xx, px) {
        const {
          vis: gx,
          eye: Zx,
          meshes: Px,
          count: Ux,
          cellSlots: bx
        } = this, {
          ys: Fx
        } = this.Va, [fx, zx] = Fx.gzx, kx = null !== gx && gx.update(Zx[0], Zx[1], Zx[2], Fx.cs, fx, zx, this.passable);
        let sx = 0;
        for (let ax = 0; ax < Ux; ax++) {
          const Zx = Px[ax];
          if (kx) {
            const xx = 3 * bx[ax];
            if (xx >= 0 && !gx.isDrawn(px[xx], px[xx + 1], px[xx + 2])) {
              sx++;
              continue
            }
          }
          jx.i.prototype.push.call(xx, Zx)
        }
        Px.fill(null, 0, Ux), this.count = 0, this.vis = null, this.culled = sx
      }
    }
    var Up = gx(41069),
      bp = gx(41019),
      Fp = gx(44391),
      fp = gx(57060),
      zp = gx(44397),
      kp = gx(44328);
    let sp = 1;
    const ap = new WeakSet;

    function wp() {
      return sp
    }

    function Np() {
      sp = sp >= 1073741823 ? 1 : sp + 1
    }

    function lp(xx) {
      const px = xx.metadata;
      if (!px || !0 !== px[Ax.j]) return;
      const gx = px[Ax.o],
        Zx = null === gx || void 0 === gx ? void 0 : gx._noaStamps;
      if (!gx || !Zx) return;
      const Px = gx.entries.indexOf(xx);
      Px >= 0 && (Zx[Px] = 0)
    }

    function Ip(xx) {
      const px = xx.iH;
      for (let gx = 0; gx < px.length; gx++) {
        const xx = px[gx].jN();
        if (xx && !xx.isFrozen) return !1
      }
      for (let gx = 0; gx < px.length; gx++) {
        const xx = px[gx].jN();
        xx && ap.add(xx)
      }
      return !0
    }
    let cp = !1;
    const vp = new WeakSet;

    function dp(xx, px) {
      const gx = xx[px];
      if ("function" !== typeof gx) throw new Error(`terrainDrawState: Babylon has no ${px} to hook`);
      return gx
    }

    function Yp(xx, px, gx, Zx, Px) {
      const Ux = gx.ys.cs,
        bx = new Map;
      let Fx = 0;
      const fx = new Pp(gx, xx),
        zx = new Up.b(Ux, xx.uN());
      ! function(xx) {
        if (vp.has(xx) || (vp.add(xx), xx.onContextLostObservable.add(Np), xx.SN.add(Np)), cp) return;
        cp = !0;
        const px = fp.e.prototype,
          gx = dp(px, "_markSubMeshesAsDirty");
        Object.assign(px, {
          _markSubMeshesAsDirty(xx) {
            gx.call(this, xx), lp(this)
          }
        });
        const Zx = dp(kp.b.prototype, "_syncParentEnabledState");
        Object.assign(kp.b.prototype, {
          _syncParentEnabledState() {
            Zx.call(this), lp(this)
          }
        });
        const Px = dp(zp.e.prototype, "resetDrawCache");
        zp.e.prototype.resetDrawCache = function(xx, px) {
          Px.call(this, xx, px), lp(this.getMesh())
        };
        const Ux = Fp.b.prototype,
          bx = dp(Ux, "markDirty");
        Ux.markDirty = function(xx) {
          bx.call(this, xx), ap.has(this) && Np()
        };
        const Fx = dp(Ux, "_markAllSubMeshesAsDirty");
        Object.assign(Ux, {
          _markAllSubMeshesAsDirty(xx) {
            Fx.call(this, xx), ap.has(this) && Np()
          }
        })
      }(xx.uN());
      let kx = new Float64Array(384),
        sx = new Int32Array(64),
        ax = new Uint8Array(64),
        wx = new Float64Array(64),
        Nx = new Int32Array(192),
        lx = 0;
      const Ix = [],
        cx = new Float64Array(24),
        vx = () => {
          const xx = Ix.pop();
          return void 0 !== xx ? (sx[xx] = 0, xx) : (lx === sx.length && (kx = qp(kx, new Float64Array(2 * kx.length)), sx = qp(sx, new Int32Array(2 * sx.length)), ax = qp(ax, new Uint8Array(2 * ax.length)), wx = qp(wx, new Float64Array(2 * wx.length)), Nx = qp(Nx, new Int32Array(2 * Nx.length))), lx++)
        },
        dx = xx => {
          const px = 6 * xx._noaSlot,
            gx = xx.zzx[0],
            Zx = xx.zzx[1];
          kx[px] = gx.x, kx[px + 1] = gx.y, kx[px + 2] = gx.z, kx[px + 3] = Zx.x, kx[px + 4] = Zx.y, kx[px + 5] = Zx.z
        },
        Yx = (xx, px, gx) => {
          if (!gx) return fx.see(xx, -1), !1;
          const Zx = Zp(xx);
          return Zx && fx.seeThrough(wx[px]), fx.see(xx, px), !Zx
        };
      let qx = -1;
      return xx.getActiveMeshCandidates = () => {
        const gx = xx.frustumPlanes,
          Zx = px._selectionContent;
        Zx.reset(), (gx => {
          const Zx = xx.frustumPlanes;
          Fx = Fx + 1 | 0 || 1;
          const Px = px.blocks,
            Ux = fx.vs(xx.activeCamera),
            bx = Ux && !0;
          if (bx) {
            const px = xx.uN().currentRenderPassId;
            px !== qx && (qx = px, Np())
          }
          const zx = wp(),
            wx = bx && !1;
          Px.length > 0 && function(xx, px) {
            for (let gx = 0; gx < 6; gx++) {
              const Zx = xx[gx],
                Px = Zx.normal;
              px[4 * gx] = Px.x, px[4 * gx + 1] = Px.y, px[4 * gx + 2] = Px.z, px[4 * gx + 3] = Zx.d
            }
          }(Zx, cx);
          const lx = kx,
            Ix = sx,
            vx = ax;
          for (let xx = 0; xx < Px.length; xx++) {
            const px = Px[xx];
            if (!xp.b.IsInFrustum(px.zzx, Zx)) continue;
            const kx = px.entries;
            {
              const xx = px._noaSlots,
                Zx = px._noaStamps,
                Px = px._noaTerrain;
              for (let px = 0; px < kx.length; px++) {
                const sx = xx[px];
                if (Ix[sx] !== Fx && (Ix[sx] = Fx, vx[sx] = hp(lx, 6 * sx, cx) ? 1 : 0), 0 === vx[sx]) continue;
                const ax = kx[px];
                if (bx && Zx[px] === zx) wx && 1 === Px[px] && Zp(ax) && 0, fx.see(ax, 1 === Px[px] ? sx : -1);
                else if (bx) {
                  Zx[px] = zx;
                  const xx = !0 === ax.metadata[bp.l];
                  Px[px] = xx ? 1 : 0;
                  const gx = Yx(ax, sx, xx);
                  !xx || gx && Ip(ax) || (Zx[px] = 0)
                } else Ux ? Yx(ax, sx, !0 === ax.metadata[bp.l]) : jx.i.prototype.push.call(gx, ax)
              }
              continue
            }
          }
          Ux && fx.finish(gx, Nx)
        })(Zx), zx.apply(Zx, xx.activeCamera);
        const Ux = px.fzx;
        for (let xx = 0; xx < Ux.length; xx++) {
          const px = Ux[xx];
          px.isEnabled() && jx.i.prototype.push.call(Zx, px)
        }
        return Px(Zx, gx), Zx
      }, {
        kzx: () => fx.culled,
        Ibx: (xx, px) => {
          const Px = Math.floor(px[0] / Ux),
            Fx = Math.floor(px[1] / Ux),
            fx = Math.floor(px[2] / Ux),
            zx = `${Px}|${Fx}|${fx}`;
          let kx = bx.get(zx);
          if (!kx) {
            const xx = [0, 0, 0];
            gx.aPx([Px * Ux - 1, Fx * Ux - 1, fx * Ux - 1], null, xx), kx = Object.assign(Zx(xx, Ux + 2), {
              szx: zx,
              azx: 0,
              _selectionId: 0,
              _inFrustum: !1,
              _noaSlot: vx()
            }), dx(kx), wx[kx._noaSlot] = (0, Rx.m)(Px, Fx, fx), Nx[3 * kx._noaSlot] = Px, Nx[3 * kx._noaSlot + 1] = Fx, Nx[3 * kx._noaSlot + 2] = fx, bx.set(zx, kx)
          }
          kx.azx++, xx.metadata[Ax.s] = kx
        },
        nG: xx => {
          const px = xx.metadata[Ax.s];
          px && (px.azx--, px.azx <= 0 && (bx.delete(px.szx), Ix.push(px._noaSlot)), xx.metadata[Ax.s] = null)
        },
        Fzx: (xx, px) => {
          const gx = xx,
            Zx = px.metadata[Ax.s];
          (gx._noaSlots ??= []).push(Zx._noaSlot), (gx._noaStamps ??= []).push(0), (gx._noaTerrain ??= []).push(0), gx.entries.push(px)
        },
        removeEntry: (xx, px) => {
          const gx = xx,
            Zx = gx.entries,
            Px = Zx.indexOf(px);
          if (Px < 0) return;
          const Ux = gx._noaSlots,
            bx = gx._noaStamps,
            Fx = gx._noaTerrain,
            fx = Zx.length - 1;
          Zx[Px] = Zx[fx], Ux[Px] = Ux[fx], bx[Px] = bx[fx], Fx[Px] = Fx[fx], Zx.pop(), Ux.pop(), bx.pop(), Fx.pop()
        },
        mgx: xx => {
          for (const px of bx.values()) {
            px.pzx.wzx(xx), px.xzx.wzx(xx);
            for (const gx of px.zzx) gx.wzx(xx);
            dx(px)
          }
        }
      }
    }

    function qp(xx, px) {
      return px.set(xx), px
    }

    function hp(xx, px, gx) {
      const Zx = xx[px],
        Px = xx[px + 1],
        Ux = xx[px + 2],
        bx = xx[px + 3],
        Fx = xx[px + 4],
        fx = xx[px + 5];
      for (let zx = 0; zx < 24; zx += 4) {
        const xx = gx[zx],
          px = gx[zx + 1],
          kx = gx[zx + 2];
        if (!(xx * (xx >= 0 ? bx : Zx) + px * (px >= 0 ? Fx : Px) + kx * (kx >= 0 ? fx : Ux) + gx[zx + 3] >= 0)) return !1
      }
      return !0
    }
    var np = gx(41380);
    class op {
      constructor(xx, px) {
        var gx = xx.Rl;
        gx.iUx(new Ex.c(gx));
        var Zx = new rx.d(fx);
        gx.Izx = Zx, Zx.blocks = [];
        var Px, Ux = {},
          Fx = [];
        this.textPlanes = Fx, this.kzx = () => Px.kzx(), this.mgx = xx => {
          kx(Zx, xx), Px.mgx(xx)
        }, this.Ibx = (px, gx, bx) => {
          if (!px.metadata) throw new Error("Mesh should have mesh.metadata property");
          if (!px.metadata[Ax.o] && !px.metadata[Ax.i]) {
            if (!gx) {
              var fx = Zx.fzx;
              if (px.metadata[Ax.z] && !px.parent) {
                fx = Fx;
                var kx = px.Wm().vzx;
                px.metadata[Ax.C] = kx.center.length() + kx.radius, px.iN = !0
              }
              return fx.push(px), px.metadata[Ax.f] = fx, void(px.metadata[Ax.i] = !0)
            }
            var ax = Math.floor(bx[0] / zx),
              wx = Math.floor(bx[1] / zx),
              Nx = Math.floor(bx[2] / zx),
              lx = ax + "|" + wx + "|" + Nx,
              Ix = Ux[lx];
            if (!Ix) {
              var cx = [ax * zx, wx * zx, Nx * zx],
                vx = [0, 0, 0];
              xx.Va.aPx(cx, null, vx), Ix = sx(vx, zx), Zx.blocks.push(Ix), Ux[lx] = Ix, Ix.szx = lx
            }
            Px.Ibx(px, bx), Px.Fzx(Ix, px), Ix.azx = (Ix.azx || 0) + 1, px.metadata[Ax.o] = Ix, px.metadata[Ax.j] = !0, px.iN = !0
          }
        }, this.nG = xx => {
          if (xx.metadata) {
            xx.metadata[Ax.i] && ((0, Rx.t)(xx.metadata[Ax.f], xx), xx.metadata[Ax.i] = !1), xx.metadata[Ax.f] === Fx && (xx.iN = !1), xx.metadata[Ax.f] = void 0, xx.metadata[Ax.C] = void 0;
            var px = xx.metadata[Ax.o];
            px && px.entries && (xx.metadata[Ax.j] && Px.removeEntry(px, xx), px.azx--, px.azx <= 0 && (delete Ux[px.szx], (0, Rx.t)(Zx.blocks, px))), Px.nG(xx), xx.metadata[Ax.o] = null, xx.metadata[Ax.j] = !1
          }
        }, this.Hgx = function(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (xx.metadata[Ax.o]) {
            if (xx.metadata[Ax.j] === px) return;
            var gx = xx.metadata[Ax.o];
            gx && gx.entries && (px ? Px.Fzx(gx, xx) : Px.removeEntry(gx, xx)), xx.metadata[Ax.j] = px
          } else {
            if (xx.metadata[Ax.i] === px) return;
            var Ux = xx.metadata[Ax.f] || Zx.fzx;
            px ? Ux.push(xx) : (0, Rx.t)(Ux, xx), xx.metadata[Ax.i] = px
          }
        };
        var fx = () => {},
          zx = px * xx.Va.ys.cs,
          kx = (xx, px) => {
            xx.blocks.forEach((xx => {
              xx.pzx.wzx(px), xx.xzx.wzx(px), xx.zzx.forEach((xx => xx.wzx(px))), xx.blocks && kx(xx, px)
            }))
          },
          sx = (xx, px) => {
            var gx = new bx.rN(xx[0], xx[1], xx[2]),
              Zx = new bx.rN(xx[0] + px, xx[1] + px, xx[2] + px);
            return new mx.d(gx, Zx, void 0, void 0, void 0, fx)
          };
        Px = Yp(gx, Zx, xx.Va, sx, ((xx, px) => {
          for (var gx = 0; gx < Fx.length; gx++) {
            var Zx = Fx[gx];
            Zx.isEnabled(!1) && ((0, np.d)(Zx, px) && jx.i.prototype.push.call(xx, Zx))
          }
        }))
      }
    }

    function Lp(xx) {
      const {
        holderPosition: px,
        holderRotation: gx,
        fpx: Zx,
        fov: Px,
        near: Ux,
        far: bx
      } = xx.model.Fpx, Fx = xx.Tzx;
      Fx.position.Egx(px[0], px[1], px[2]), Fx.rotation.Egx(gx[0], gx[1], gx[2]);
      const fx = xx.camera;
      fx.position.Egx(Zx[0], Zx[1], Zx[2]), fx.fov = Px, fx.minZ = Ux, fx.maxZ = bx
    }

    function Tp(xx) {
      const px = xx.uN(),
        gx = px,
        Zx = gx._gl;
      if (!Zx || gx.dl < 2 || px.cbx || Zx.getParameter(Zx.DEPTH_BITS) < 24) return !1;
      const Px = xx._renderingManager,
        Ux = Px.getRenderingGroup(-1),
        bx = Px.getRenderingGroup(0),
        Fx = Mx.d.prototype.render;
      return Ux.render = function(xx, px, gx, Zx, Px, Ux, fx, zx, kx) {
        (xx || bx._empty) && Fx.call(this, xx, px, gx, Zx, Px, Ux, fx, zx, kx)
      }, bx.render = function(xx, gx, Px, bx) {
        let fx = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          zx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          sx = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          ax = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
          wx = arguments.length > 8 ? arguments[8] : void 0;
        xx ? Fx.call(this, xx, gx, Px, bx, fx, zx, sx, ax, wx) : (px.setAlphaMode(kx.e.ALPHA_DISABLE), Fx.call(this, null, !1, !1, bx, fx, zx, sx, !1), Ux._empty || (Zx.depthRange(1, 1), Fx.call(Ux, null, gx, Px, bx, fx, zx, sx, ax, wx), Zx.depthRange(0, 1)), Fx.call(this, null, gx, Px, bx, !1, !1, !1, ax, wx))
      }, !0
    }

    function Cp(xx, px) {
      return [px, ix.h].map(((px, gx) => {
        const Zx = new Px.d("light", bx.rN.FromArray(px), xx);
        return Zx.diffuse = Ux.Color3.FromArray([1, 1, 1]), Zx.specular = Ux.Color3.FromArray([1, 1, 1]), Zx.intensity = ix.d[gx], Zx
      }))
    }
    class Hp extends fx.e {
      constructor() {
        super(...arguments), this.heldTexture = null
      }
      get texture() {
        return this.heldTexture
      }
      set texture(xx) {
        var px;
        this.heldTexture = xx, this.particleTexture = null !== (px = null === xx || void 0 === xx ? void 0 : xx.mirror) && void 0 !== px ? px : null
      }
      isEmitting() {
        return this.isStarted() && !this._stopped
      }
      dispose() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
          px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        xx && (this.particleTexture = null, (0, zx.B)(this.heldTexture), this.heldTexture = null), super.dispose(xx, px, gx)
      }
    }

    function Bp(xx, px, gx, Zx) {
      return px && !px.failed ? px.kS(gx, Zx) : new Hp(gx, Zx, xx)
    }
    const ep = new WeakMap;

    function Xp(xx, px, gx) {
      var Zx;
      let Px = null !== (Zx = ep.get(xx)) && void 0 !== Zx ? Zx : null;
      return !Px && xx.uN().dl >= 2 && (Px = new Dx(xx, (px => {
        console.error(`Particle programs failed in scene ${xx.uid}: ${px}`)
      })), ep.set(xx, Px)), Bp(xx, Px, px, gx)
    }
    const yp = Zx.c.Zero();
    const Dp = {
      YUx: function(xx, px) {
        return new Qx(xx, px.yV, {
          preserveDrawingBuffer: px.preserveDrawingBuffer,
          powerPreference: "high-performance",
          alpha: !1,
          stencil: !1
        })
      },
      ezx: function(xx, px) {
        ! function(xx, px, gx) {
          const Zx = new Sx.c(xx.engine);
          xx.Rl = Zx, Zx.detachControl(), Zx.autoClear = !1, Gx.d.MIN_RENDERINGGROUPS = -1;
          for (let Ux = Gx.d.MIN_RENDERINGGROUPS; Ux <= 1; Ux++) Zx.setRenderingOrder(Ux, Mx.d.PainterSortCompare, Mx.d.PainterSortCompare, Mx.d.PainterSortCompare);
          Zx.setRenderingAutoClearDepthStencil(0, !1), Vx.c.Enabled = !1, xx.nzx = new op(xx, Math.round(px.ozx)), xx.Tzx = new Ox.d("camHolder", Zx), xx.camera = new tx.e("camera", new bx.rN(0, 0, 0), Zx), xx.camera.parent = xx.Tzx, Lp(xx), (0, ix.l)(xx, ((xx, px, gx) => (0, ux.g)(px, gx, xx.Rl))), Zx.clearColor = Ux.b.FromArray(px.clearColor), Zx.ambientColor = Ux.Color3.FromArray(px.ambientColor);
          const Px = gx(Zx, px.Bzx);
          Zx.onNewLightAddedObservable.add((xx => {
            Px.some((px => px === xx)) || console.error(`Light "${xx.name}" was added to the scene after startup; terrain, block models and Lite will ignore it. Add it in addNoaLights (renderingCamera.ts) and addBabylonLights (babylonBackend.ts).`)
          })), Zx.skipPointerMovePicking = !0
        }(xx, px, Cp), Tp(xx.Rl)
      },
      Lzx: Lp,
      setBabylonFog: function(xx, px, gx, Zx) {
        const Px = xx.Rl;
        Px.fogMode = 3, Px.fogStart = px, Px.fogEnd = gx, Px.fogColor.set(Zx[0], Zx[1], Zx[2])
      },
      Dzx: function(xx, px, gx) {
        return xx.engine.dl >= 2 && !xx.Jzx && (xx.Jzx = new Dx(xx.Rl, xx.Qzx)), Bp(xx.Rl, xx.Jzx, px, gx)
      },
      Wzx: function(xx, px) {
        xx.Rl.jH.forEach((gx => {
          if (gx instanceof Xx) return void gx.mgx(px, xx.Va.Pw);
          const Zx = gx;
          if (Zx.emitter.getConnectedParticleSystems)
            for (const xx of Zx._particles) xx.position.set(xx.position.x - px[0], xx.position.y - px[1], xx.position.z - px[2]);
          else {
            if (!Zx.worldOffset) throw new Error("Particle system has no world offset");
            Zx.worldOffset.x = -xx.Va.Pw[0], Zx.worldOffset.y = -xx.Va.Pw[1], Zx.worldOffset.z = -xx.Va.Pw[2]
          }
        }))
      },
      linesFromArrays: function(xx, px, gx) {
        const Zx = new Fx.b(px, xx.Rl, null, void 0, void 0, !1);
        return (0, ux.e)(px, gx, xx.Rl, Zx), Zx
      },
      Al: lp,
      Kzx: function(xx, px) {
        return yp.origin.iJ(px.origin), yp.direction.iJ(px.direction), yp.length = px.length, yp.epsilon = px.epsilon, yp.Kzx(xx, !1, void 0, !1, void 0, !0).pickedPoint
      }
    }
  },
  45202: (xx, px, gx) => {
    gx.d(px, {
      b: () => Mx,
      c: () => dx,
      e: () => Ex
    });
    var Zx = gx(44367),
      Px = gx(45208),
      Ux = gx(45262),
      bx = gx(45213),
      Fx = gx(41434),
      fx = gx(41442),
      zx = gx(41447),
      kx = gx(41455),
      sx = gx(40881),
      ax = gx(40833),
      wx = gx(40835),
      Nx = gx(45219),
      lx = gx(40803),
      Ix = gx(40822),
      cx = gx(40791);

    function vx(xx, px) {
      return Object.assign((function(xx, gx, Zx, Px) {
        return px(this.featureState, xx, gx, Zx, Px)
      }), {
        bs: xx
      })
    }

    function dx(xx) {
      const px = class extends Nx.d {
          constructor(px, gx) {
            const Zx = (0, Ix.db)(px),
              Px = Zx && (0, Ix.z)(Zx, xx.name);
            for (var Ux = arguments.length, bx = new Array(Ux > 2 ? Ux - 2 : 0), Fx = 2; Fx < Ux; Fx++) bx[Fx - 2] = arguments[Fx];
            super(px, xx.name, xx.priority, Px ? Px.defines : xx.defines(...bx), !1), this.featureState = void 0, this.featureState = gx, this._pluginManager._addPlugin(this), this._enable(!0), (0, Ix.C)(this._material, xx, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return xx.className
          }
          isCompatible(xx) {
            return xx === cx.e.GLSL || xx === cx.e.WGSL
          }
        },
        gx = (0, lx.h)(xx);
      for (const [Zx, Px] of Object.entries(lx.c)) {
        const Ux = xx[Zx];
        if (Ux) {
          const xx = gx[Zx];
          Object.defineProperty(px.prototype, Px, {
            value: vx(Ux, xx),
            writable: !0,
            configurable: !0
          })
        }
      }
      return px
    }
    class Yx extends(dx(Fx.d)) {}
    var qx = gx(43953),
      hx = gx(45228),
      nx = gx(45235);

    function ox(xx, px, gx) {
      return (0, nx.f)(gx, px.urls, (() => async function(xx, px, gx) {
        const {
          width: Zx
        } = xx[0].getSize(), Px = xx.map(((xx, gx) => {
          var Px;
          const Ux = Math.round(xx.getSize().height / Zx),
            bx = null === px || void 0 === px ? void 0 : px[gx];
          return {
            pixels: bx && bx.byteLength === Zx * Zx * Ux * 4 ? bx : null !== (Px = Lx.get(xx.getInternalTexture())) && void 0 !== Px ? Px : xx._readPixelsSync(),
            layers: Ux
          }
        })), Ux = Math.min(gx.uN().getCaps().texture2DArrayMaxLayerCount, 256), Fx = (0, nx.e)(Px, Zx, Ux).map((xx => {
          let {
            pixels: px,
            layers: Px
          } = xx;
          return {
            atlas: new hx.d(px, Zx, Zx, Px, qx.c.TEXTUREFORMAT_RGBA, gx, !0, !1, bx.b.NEAREST_NEAREST_MIPLINEAR),
            layers: Px
          }
        }));
        return xx.forEach(((xx, px) => {
          const Zx = xx.getInternalTexture();
          Lx.has(Zx) || (! function(xx, px) {
            const gx = px.createRawTexture(new Uint8Array(4), 1, 1, qx.c.TEXTUREFORMAT_RGBA, !1, !1, bx.b.NEAREST_SAMPLINGMODE);
            xx._hardwareTexture.release(), px.unbindAllTextures(), gx._swapAndDie(xx, !1)
          }(Zx, gx.uN()), Lx.set(Zx, Px[px].pixels))
        })), Fx
      }(xx, px.pixels, gx)))
    }
    const Lx = new WeakMap;
    var Tx = gx(41460);
    class Cx extends(dx(fx.g)) {
      constructor(xx, px) {
        super(xx, px), this.loaded = new Set, this.mirrors = void 0, this.mirrors = px.textures.map((xx => xx.mirror)), px.useWebGL2 && !px.imagesPerAtlas.length && px.textureAtlases.splice(0, px.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((xx, px) => {
          xx.onLoadObservable.add((xx => {
            this.setTextureArrayData(xx, px).catch((xx => {
              console.error(`Failed to build the texture arrays, at atlas ${px}`, xx)
            }))
          }))
        })), (0, Tx.i)(px, xx.shaderLanguage)
      }
      async setTextureArrayData(xx, px) {
        const gx = this.featureState,
          {
            width: Zx,
            height: Px
          } = xx.getSize(),
          Ux = this._material.shaderLanguage;
        if (!gx.useWebGL2) return void(0, Tx.f)(this._material, gx, px, Zx, Math.round(Px / Zx), Ux);
        if (this.loaded.add(px), this.loaded.size < this.mirrors.length) return;
        const bx = await ox(this.mirrors, gx.sources, this._material.pG());
        (0, Tx.d)(this._material, gx, bx, Zx, Ux)
      }
    }
    var Hx = gx(45242),
      Bx = gx(44403),
      ex = gx(40660),
      Xx = gx(45247),
      yx = gx(44517),
      Dx = gx(44397),
      Jx = gx(45179),
      Qx = gx(41103),
      Kx = gx(45256);
    class Wx extends Hx.d {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const tx = {
      Mesh: Xx.d,
      TransformNode: Jx.d,
      xs: Hx.d,
      VertexBuffer: Hx.g,
      BoundingInfo: Bx.d,
      rN: ex.rN,
      ArenaBuffer: Wx,
      SubMesh: Dx.e,
      VertexData: yx.b,
      MirroredGeometry: Kx.d,
      meshFromArrays: Kx.e,
      plainMeshFromArrays: Kx.g
    };
    (0, Qx.i)(tx);
    var Ox = gx(40926);
    class Vx extends(dx(kx.j)) {
      constructor(xx, px) {
        if (super(xx, px), xx instanceof Zx.StandardMaterial && px.dirLightCount > 0) {
          const px = xx,
            gx = px._blockDirtyMechanism;
          px._blockDirtyMechanism = !0, xx.disableLighting = !0, px._blockDirtyMechanism = gx;
          const Zx = (0, Ix.db)(xx);
          Zx && (Zx.disableLighting = !0, (0, Ix.$)(Zx))
        }(0, Ox.k)(xx)
      }
      dispose(xx) {
        (0, Ox.n)(this._material), super.dispose(xx)
      }
    }

    function Mx(xx, px) {
      if (!(px instanceof Zx.StandardMaterial) || px.specularTexture) return;
      const {
        r: gx,
        g: Px,
        b: Ux
      } = px.specularColor;
      0 === gx && 0 === Px && 0 === Ux && (xx.SPECULARTERM = !1)
    }(0, kx.h)({
      disableUnusedSpecularTerm: Mx
    });
    var Gx = gx(40844),
      Sx = gx(41115);
    const ux = new RegExp(`^#define ${zx.b}\\s*$`, "m");
    class ix extends(dx(zx.g)) {
      constructor(xx, px) {
        super(xx, px), this.DN = !1, px.ditherOnlyWhileFading && (Sx.g.add(xx), this.prewarmDitherTwins(xx))
      }
      prewarmDitherTwins(xx) {
        const px = new WeakSet;
        xx.onEffectCreatedObservable.add((gx => {
          let {
            effect: Zx,
            subMesh: Px
          } = gx;
          if (this.featureState.prewarmingDither || px.has(Zx)) return;
          px.add(Zx);
          const Ux = null === Px || void 0 === Px ? void 0 : Px.getMesh();
          Ux && !ux.test(Zx.defines) && xx.pG().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(Ux) || px.delete(Zx)
          }))
        }))
      }
      prewarmDither(xx) {
        if (this.DN || xx.Iy()) return !1;
        const px = new Dx.e(0, 0, 0, 0, 0, xx, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(xx, px)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== px.effect
      }
      dispose(xx) {
        this.DN = !0, super.dispose(xx)
      }
    }
    class rx extends(dx(sx.c)) {}
    const mx = new Map;

    function Ex(xx, px) {
      mx.set(xx, px)
    }
    Ex(Fx.d, Yx), Ex(fx.g, Cx), Ex(zx.g, ix), Ex(kx.j, Vx), Ex(sx.c, rx), (0, ax.d)({
      create: (xx, px) => {
        const gx = new Zx.StandardMaterial(xx.name, px);
        return (0, Gx.p)(xx, gx), gx.detailMap._pluginDefineNames
      },
      write: (xx, px, gx) => {
        (0, Gx.Q)(xx.mirror, px, gx)
      },
      addFeature: (xx, px, gx) => {
        const Zx = mx.get(px.feature);
        if (!Zx) throw new Error(`${px.feature.name} has no plugin class (registerPluginClass)`);
        new Zx(xx.mirror, px.state, ...gx)
      },
      texture: (xx, px, gx) => {
        let {
          url: Zx,
          noMipmap: Px,
          invertY: Ux,
          samplingMode: Fx,
          data: fx,
          sets: zx
        } = gx;
        if (!fx) {
          const gx = new bx.b(Zx, px, Px, Ux, Fx, null, ((xx, px) => {
            (0, wx.Y)(Zx, (0, wx.jb)(xx, px))
          }));
          return Object.assign(gx, zx), void(0, wx.L)(xx, gx)
        }
        const kx = {},
          sx = new Promise(((xx, px) => {
            kx.onLoad = xx, kx.onError = (xx, gx) => {
              px(new Error(`${fx.context}: ${(null===gx||void 0===gx?void 0:gx.message)||xx||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: ax,
            bytes: Nx,
            label: lx
          } = fx,
          Ix = {
            noMipmap: Px,
            invertY: !1,
            samplingMode: Fx,
            ...kx,
            mimeType: ax,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          cx = new bx.b(null, px, Ix);
        Gx.s.set(cx, sx), Object.assign(cx, zx), cx.updateURL(Zx, Nx);
        const vx = cx.getInternalTexture();
        vx && (vx.label = lx), xx.uvSet = cx.coordinatesIndex, xx.matrix.set((0, Gx.J)(cx)), (0, wx.L)(xx, cx)
      },
      cube: (xx, px, gx) => {
        let {
          rootUrl: Zx,
          files: Ux,
          noMipmap: Fx,
          luminance: fx
        } = gx;
        const {
          samplingMode: zx
        } = xx.sampler, kx = zx === (0, wx.A)(Fx) ? null : () => {
          (0, Gx.G)(sx, zx)
        }, sx = new Px.d(Zx, px, null, Fx, Ux, kx, null, (0, wx.w)(fx));
        sx.coordinatesMode = bx.b.SKYBOX_MODE, (0, wx.L)(xx, sx)
      },
      canvas: (xx, px, gx) => {
        let {
          width: Zx,
          height: Px,
          mipmaps: Fx,
          samplingMode: fx,
          hasAlpha: zx = !1,
          wrap: kx = bx.b.CLAMP_ADDRESSMODE
        } = gx;
        const sx = new Ux.c(px, {
          width: Zx,
          height: Px
        }, xx, Fx, fx);
        sx.hasAlpha = zx, sx.wrapU = kx, sx.wrapV = kx;
        const ax = (0, Gx.y)(sx);
        return (0, Gx.z)(ax, sx), ax
      }
    })
  },
  45256: (xx, px, gx) => {
    gx.d(px, {
      d: () => kx,
      e: () => sx,
      g: () => ax
    });
    var Zx = gx(45242),
      Px = gx(44181),
      Ux = gx(44403),
      bx = gx(44521),
      Fx = gx(45247),
      fx = gx(44517),
      zx = gx(40989);
    class kx extends bx.c {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (xx, px) => {
          this.releaseUnlessInstanced(px)
        }, this.onLinked = null
      }
      link(xx) {
        var px;
        (0, zx.n)(xx), this.model = xx, null === (px = this.onLinked) || void 0 === px || px.call(this, xx)
      }
      relink() {
        this.release();
        const xx = [];
        for (const Px of Object.values(this._vertexBuffers))
          if (!Px.getIsInstanced()) {
            const {
              byteOffset: px,
              byteStride: gx,
              type: Zx,
              normalized: Ux
            } = Px;
            xx.push({
              kind: Px.getKind(),
              data: Px.getData(),
              offset: px,
              stride: gx,
              components: Px.getSize(),
              glType: Zx,
              isNormalized: Ux
            })
          } const px = this._indices.length ? this._indices : null,
          {
            minimum: gx,
            maximum: Zx
          } = this.extend;
        this.link(new zx.i(xx, px, this.getTotalVertices(), new Float64Array(gx.dbx()), new Float64Array(Zx.dbx())))
      }
      copy(xx) {
        if (!this.model) return super.copy(xx);
        const px = new kx(xx, this.pG()),
          gx = this.qbx(void 0, !0);
        gx && px.setIndices(gx);
        let bx = !1;
        for (const Ux in this._vertexBuffers) {
          const xx = this._vertexBuffers[Ux],
            gx = xx.getData();
          if (!gx) continue;
          const Fx = xx.getSize(),
            {
              type: fx,
              byteOffset: zx,
              byteStride: kx,
              normalized: sx
            } = xx;
          bx ||= xx.isUpdatable();
          const ax = xx.getIsInstanced() ? (gx instanceof Array ? 4 * gx.length : gx.byteLength) / kx : this.getTotalVertices(),
            wx = (0, Px.p)(gx, Fx, fx, zx, kx, ax, !0),
            Nx = {
              updatable: xx.isUpdatable(),
              stride: Fx,
              type: fx,
              normalized: sx,
              takeBufferOwnership: !0,
              instanced: xx.getIsInstanced()
            };
          px.setVerticesBuffer(new Zx.g(this.uN(), wx, Ux, Nx), ax)
        }
        return px._updatable = bx, px._boundingInfo = new Ux.d(this.extend.minimum, this.extend.maximum), px.relink(), px
      }
      static mergeMeshes(xx, px, gx, Zx, Px, Ux) {
        const fx = xx[0].pG(),
          zx = new Fx.d(xx[0].name + "_merged", fx),
          sx = new kx(bx.c.RandomId(), fx, void 0, !1, zx);
        try {
          if (!Fx.d.MergeMeshes(xx, px, gx, zx, Px, Ux)) return zx.dispose(), null
        } catch (ax) {
          throw zx.dispose(), ax
        }
        return sx.relink(), zx
      }
      removeVerticesData(xx) {
        this.releaseUnlessInstanced(xx), super.removeVerticesData(xx)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(xx) {
        var px;
        xx && null !== (px = this.getVertexBuffer(xx)) && void 0 !== px && px.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, zx.s)(this.model), this.model = null)
      }
    }

    function sx(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Fx.d(xx, gx);
      const Px = (0, zx.m)(px),
        {
          positions: Ux,
          normals: sx,
          uvs: ax,
          indices: wx,
          named: Nx = {}
        } = px,
        lx = new fx.b;
      lx.positions = Ux, lx.normals = null !== sx && void 0 !== sx ? sx : null, lx.uvs = null !== ax && void 0 !== ax ? ax : null, lx.indices = wx;
      const Ix = new kx(bx.c.RandomId(), gx, lx, !1, Zx);
      for (const {
          kind: bx,
          components: Fx
        }
        of Px.vertexAttributes) bx in Nx && Zx.setVerticesData(bx, Nx[bx], !1, Fx);
      return Ix.link(Px), Zx
    }

    function ax(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Px = new Fx.d(xx, gx),
        {
          positions: Ux,
          normals: bx,
          uvs: zx,
          indices: kx
        } = px;
      return Object.assign(new fx.b, {
        positions: Ux,
        normals: bx,
        uvs: zx,
        indices: kx
      }).applyToMesh(Px, Zx), Px
    }
  },
  42435: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx,
      g: () => bx,
      h: () => Ux,
      k: () => Px,
      l: () => Fx,
      n: () => zx,
      p: () => kx,
      t: () => fx
    });
    const Zx = 16,
      Px = 256,
      Ux = {
        position: 0,
        time: 3,
        direction: 4,
        lifeTime: 7,
        size: 8,
        seed: 9,
        colour: 12
      },
      bx = 16,
      Fx = 256,
      fx = {
        gravity: 0,
        colorCount: 3,
        colorDead: 4,
        velocityCount: 8,
        remapCount: 9,
        ramp: 10,
        colorPositions: 12,
        color1: 12 + Zx,
        color2: 12 + 5 * Zx,
        TI: 12 + 9 * Zx,
        remap: 12 + 13 * Zx
      },
      zx = 12 + 17 * Zx,
      kx = [fx.colorCount, fx.velocityCount, fx.remapCount, fx.ramp]
  },
  42432: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ix,
      h: () => dx
    });
    var Zx = gx(40700),
      Px = gx(40660),
      Ux = gx(40835),
      bx = gx(42435);
    class Fx {
      constructor(xx) {
        this.capacity = xx, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
        const px = Math.max(1, xx);
        this.records = new Float32Array(px * bx.g), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(px).fill(-1 / 0)
      }
      restart() {
        this.cursor = 0, this.highWater = 0
      }
      clear() {
        this.deaths.fill(-1 / 0), this.restart(), this.uploadFrom = -1, this.wrapTo = 0
      }
      freeSlot(xx) {
        const px = this.capacity;
        for (let gx = 0; gx < px; gx++) {
          const gx = this.cursor;
          if (this.cursor = gx + 1 === px ? 0 : gx + 1, this.deaths[gx] <= xx) return gx
        }
        return -1
      }
      written(xx, px) {
        this.deaths[xx] = px, xx >= this.highWater && (this.highWater = xx + 1), this.uploadFrom < 0 ? (this.uploadFrom = xx, this.uploadTo = xx + 1) : xx >= this.uploadFrom && 0 === this.wrapTo ? this.uploadTo = Math.max(this.uploadTo, xx + 1) : this.wrapTo = Math.max(this.wrapTo, xx + 1)
      }
      shiftTimes(xx) {
        const px = this.records,
          gx = this.highWater * bx.g;
        for (let Zx = bx.h.time; Zx < gx; Zx += bx.g) px[Zx] -= xx;
        this.highWater > 0 && (this.uploadFrom = 0, this.uploadTo = this.highWater, this.wrapTo = 0)
      }
      takeUploads(xx) {
        this.uploadFrom >= 0 && (xx(this.uploadFrom, this.uploadTo), this.wrapTo > 0 && xx(0, this.wrapTo)), this.uploadFrom = -1, this.wrapTo = 0
      }
      liveCount(xx) {
        let px = 0;
        for (let gx = 0; gx < this.highWater; gx++) this.deaths[gx] > xx && px++;
        return px
      }
      drawCount() {
        return this.highWater
      }
      drawStart() {
        return this.cursor < this.highWater ? this.cursor : 0
      }
    }
    var fx = gx(40777),
      zx = gx(42442),
      kx = gx(42449),
      sx = gx(42454);
    class ax {
      constructor() {
        this.particleEmitterType = new kx.b, this.texture = null, this.blendMode = sx.d, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = .01, this.gravity = Px.rN.Zero(), this.worldOffset = new Px.rN(0, 0, 0), this.color1 = new fx.b(1, 1, 1, 1), this.color2 = new fx.b(1, 1, 1, 1), this.colorDead = new fx.b(0, 0, 0, 1), this.useRampGradients = !1, this.disposeOnStop = !1, this.colorGradients = null, this.velocityGradients = null, this.colorRemapGradients = null, this.rampGradients = null
      }
      get direction1() {
        var xx;
        return null !== (xx = wx(this).direction1) && void 0 !== xx ? xx : Px.rN.Zero()
      }
      set direction1(xx) {
        const px = wx(this);
        px.direction1 && (px.direction1 = xx)
      }
      get direction2() {
        var xx;
        return null !== (xx = wx(this).direction2) && void 0 !== xx ? xx : Px.rN.Zero()
      }
      set direction2(xx) {
        const px = wx(this);
        px.direction2 && (px.direction2 = xx)
      }
      get minEmitBox() {
        var xx;
        return null !== (xx = wx(this).minEmitBox) && void 0 !== xx ? xx : Px.rN.Zero()
      }
      set minEmitBox(xx) {
        const px = wx(this);
        px.minEmitBox && (px.minEmitBox = xx)
      }
      get maxEmitBox() {
        var xx;
        return null !== (xx = wx(this).maxEmitBox) && void 0 !== xx ? xx : Px.rN.Zero()
      }
      set maxEmitBox(xx) {
        const px = wx(this);
        px.maxEmitBox && (px.maxEmitBox = xx)
      }
      createBoxEmitter(xx, px, gx, Zx) {
        const Px = new kx.b;
        return this.particleEmitterType = Px, Px.direction1 = xx, Px.direction2 = px, Px.minEmitBox = gx, Px.maxEmitBox = Zx, Px
      }
      addColorGradient(xx, px, gx) {
        return this.colorGradients ??= [], this.colorGradients.push(new zx.c(xx, px, gx)), this.colorGradients.sort(Nx), this
      }
      removeColorGradient(xx) {
        return lx(this.colorGradients, xx), this
      }
      getColorGradients() {
        return this.colorGradients
      }
      addVelocityGradient(xx, px, gx) {
        return this.velocityGradients ??= [], this.velocityGradients.push(new zx.h(xx, px, gx)), this.velocityGradients.sort(Nx), this
      }
      getVelocityGradients() {
        return this.velocityGradients
      }
      addColorRemapGradient(xx, px, gx) {
        return this.colorRemapGradients ??= [], this.colorRemapGradients.push(new zx.h(xx, px, gx)), this.colorRemapGradients.sort(Nx), this
      }
      getColorRemapGradients() {
        return this.colorRemapGradients
      }
      addRampGradient(xx, px) {
        return this.rampGradients ??= [], this.rampGradients.push(new zx.d(xx, px)), this.rampGradients.sort(Nx), this
      }
      removeRampGradient(xx) {
        return lx(this.rampGradients, xx), this
      }
      getRampGradients() {
        return this.rampGradients
      }
    }

    function wx(xx) {
      return xx.particleEmitterType
    }

    function Nx(xx, px) {
      return xx.gradient < px.gradient ? -1 : xx.gradient > px.gradient ? 1 : 0
    }

    function lx(xx, px) {
      const gx = xx ? xx.findIndex((xx => xx.gradient === px)) : -1;
      gx >= 0 && xx.splice(gx, 1)
    }
    class Ix extends ax {
      constructor(xx, px, gx) {
        super(), this.name = xx, this.host = gx, this.onDispose = cx, this.onAnimationEnd = null, this.ring = void 0, this.emitterValue = Px.rN.Zero(), this.emitterDisposed = null, this.time = 0, this.epoch = 0, this.anchor = [0, 0, 0], this.shift = [0, 0, 0], this.liveUntil = -1 / 0, this.newPartsExcess = 0, this.started = !1, this.stopped = !1, this.alive = !1, this.DN = !1, this.emitterMatrix = new Px.Matrix, this.inverseEmitterMatrix = new Px.Matrix, this.spawned = {
          position: new Px.rN,
          direction: new Px.rN
        }, this.ring = new Fx(px)
      }
      get emitter() {
        return this.emitterValue
      }
      set emitter(xx) {
        var px;
        null === (px = this.emitterDisposed) || void 0 === px || px.remove(), this.emitterDisposed = null, this.emitterValue = xx, xx && Yx(xx) && (this.emitterDisposed = xx.sG.add((() => {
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
        return !this.DN && null !== this.emitterValue && this.host.canDraw(this)
      }
      dispose() {
        var xx;
        let px = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this.DN || (this.DN = !0, null === (xx = this.emitterDisposed) || void 0 === xx || xx.remove(), this.emitterDisposed = null, px && ((0, Ux.B)(this.texture), this.texture = null), this.host.remove(this), this.onDispose())
      }
      reset() {
        this.liveUntil = -1 / 0, this.alive = !1, this.ring.clear()
      }
      getActiveCount() {
        return this.ring.liveCount(this.time)
      }
      animateIfActive(xx) {
        const px = this.emitter;
        return !!px && !(Yx(px) && !px.isEnabled()) && this.animate(xx)
      }
      animate(xx) {
        if (!this.started) return !1;
        if (!this.isReady()) return this.endIfSpent(), !1;
        const px = this.updateSpeed * xx;
        let gx;
        return this.manualEmitCount > -1 ? (gx = this.manualEmitCount, this.newPartsExcess = 0, this.manualEmitCount = 0) : (gx = this.emitRate * px | 0, this.newPartsExcess += this.emitRate * px - gx), this.newPartsExcess > 1 && (gx += this.newPartsExcess | 0, this.newPartsExcess -= this.newPartsExcess | 0), this.stopped && (gx = 0), this.alive = this.liveUntil > this.time, this.time += px, this.time - this.epoch > 4096 && (this.ring.shiftTimes(this.time - this.epoch), this.epoch = this.time), gx > 0 && this.spawn(gx), !(this.stopped && !this.alive && this.end()) && (0 === this.manualEmitCount && this.disposeOnStop && (this.stopped = !0), !0)
      }
      endIfSpent() {
        this.started && this.stopped && !this.DN && !this.hasLiveParticles() && (this.manualEmitCount > 0 && (this.manualEmitCount = 0), this.end())
      }
      end() {
        var xx;
        return this.started = !1, null === (xx = this.onAnimationEnd) || void 0 === xx || xx.call(this), !!this.DN || !!this.disposeOnStop && (this.host.disposeStopped(this), !0)
      }
      hasLiveParticles() {
        return this.liveUntil > this.time
      }
      drawOffset(xx, px) {
        xx[px] = this.anchor[0] + this.shift[0] + this.worldOffset.x, xx[px + 1] = this.anchor[1] + this.shift[1] + this.worldOffset.y, xx[px + 2] = this.anchor[2] + this.shift[2] + this.worldOffset.z
      }
      drawTime() {
        return this.time - this.epoch
      }
      mgx(xx, px) {
        this.emitterValue && Yx(this.emitterValue) ? (this.shift[0] -= xx[0], this.shift[1] -= xx[1], this.shift[2] -= xx[2]) : this.worldOffset.set(-px[0], -px[1], -px[2])
      }
      spawn(xx) {
        var px, gx;
        const Ux = this.emitterValue,
          Fx = Yx(Ux) ? Ux.getWorldMatrix() : Px.Matrix.TranslationToRef(Ux.x, Ux.y, Ux.z, this.emitterMatrix);
        Fx.invertToRef(this.inverseEmitterMatrix);
        const {
          position: fx,
          direction: zx
        } = this.spawned, kx = this.spawned, sx = this.ring, ax = this.liveUntil <= this.time;
        ax && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, sx.restart());
        const {
          records: wx,
          recordBits: Nx
        } = sx, lx = bx.h, Ix = null === (px = this.getColorGradients()) || void 0 === px ? void 0 : px[0], cx = Ix ? Ix.color1 : this.color1, vx = Ix ? null !== (gx = Ix.color2) && void 0 !== gx ? gx : Ix.color1 : this.color2;
        for (let Px = 0; Px < xx; Px++) {
          const xx = sx.freeSlot(this.time);
          if (xx < 0) break;
          const px = (0, Zx.RandomRange)(this.minLifeTime, this.maxLifeTime),
            gx = (0, Zx.RandomRange)(this.minEmitPower, this.maxEmitPower);
          this.particleEmitterType.startPositionFunction(Fx, fx, kx, !1), this.particleEmitterType.startDirectionFunction(Fx, zx, kx, !1, this.inverseEmitterMatrix), 0 === gx ? zx.set(0, 0, 0) : zx.scaleInPlace(gx);
          const Ux = (0, Zx.RandomRange)(this.minSize, this.maxSize);
          ax && 0 === Px && (this.anchor[0] = fx.x, this.anchor[1] = fx.y, this.anchor[2] = fx.z);
          const Ix = xx * bx.g;
          wx[Ix + lx.position] = fx.x - this.anchor[0] - this.shift[0], wx[Ix + lx.position + 1] = fx.y - this.anchor[1] - this.shift[1], wx[Ix + lx.position + 2] = fx.z - this.anchor[2] - this.shift[2], wx[Ix + lx.time] = this.time - this.epoch, wx[Ix + lx.direction] = zx.x, wx[Ix + lx.direction + 1] = zx.y, wx[Ix + lx.direction + 2] = zx.z, wx[Ix + lx.lifeTime] = px, wx[Ix + lx.size] = Ux, Nx[Ix + lx.seed] = 4294967296 * Math.random() >>> 0;
          const dx = Math.random();
          wx[Ix + lx.colour] = cx.r + (vx.r - cx.r) * dx, wx[Ix + lx.colour + 1] = cx.g + (vx.g - cx.g) * dx, wx[Ix + lx.colour + 2] = cx.b + (vx.b - cx.b) * dx, wx[Ix + lx.colour + 3] = cx.a + (vx.a - cx.a) * dx;
          const Yx = this.time + px;
          Yx > this.liveUntil && (this.liveUntil = Yx), sx.written(xx, Yx)
        }
      }
    }

    function cx() {}
    const vx = 5;

    function dx(xx, px) {
      const gx = [];
      let Zx = 0;
      for (const Px of xx) Px.isReady() || (Zx++, gx.length < vx && gx.push(`${px} particle system ${Px.name}`));
      return Zx > gx.length && gx.push(`${Zx-gx.length} more ${px} particle systems`), gx
    }

    function Yx(xx) {
      return void 0 !== xx.position
    }
  },
  57036: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ix,
      e: () => Fx,
      h: () => bx,
      i: () => zx
    });
    var Zx = gx(40777),
      Px = gx(42442),
      Ux = gx(42435);

    function bx(xx, px, gx, Zx) {
      const Px = Ux.t;
      px.fill(0), xx.gravity.toArray(px, Px.gravity), xx.colorDead.toArray(px, Px.colorDead), gx[Px.ramp] = xx.useRampGradients ? 1 : 0;
      const bx = xx.getColorGradients(),
        Fx = ax(xx, bx, "colour", Zx);
      gx[Px.colorCount] = Fx;
      for (let Ux = 0; Ux < Fx; Ux++) {
        var fx;
        const xx = bx[wx(bx, Ux)];
        px[Px.colorPositions + Ux] = xx.gradient, xx.color1.toArray(px, Px.color1 + 4 * Ux), (null !== (fx = xx.color2) && void 0 !== fx ? fx : xx.color1).toArray(px, Px.color2 + 4 * Ux)
      }
      const zx = xx.getVelocityGradients(),
        kx = ax(xx, zx, "TI", Zx);
      gx[Px.velocityCount] = kx;
      for (let Ux = 0; Ux < kx; Ux++) vx(px, Px.TI + 4 * Ux, zx[wx(zx, Ux)]);
      const sx = xx.useRampGradients ? xx.getColorRemapGradients() : null,
        Nx = ax(xx, sx, "colour remap", Zx);
      gx[Px.remapCount] = Nx;
      for (let Ux = 0; Ux < Nx; Ux++) vx(px, Px.remap + 4 * Ux, sx[wx(sx, Ux)])
    }

    function Fx() {
      return {
        key: [],
        texels: new Uint8Array(4 * Ux.k)
      }
    }
    const fx = [];

    function zx(xx, px) {
      return kx(xx, fx), !cx(fx, px.key) && (px.key.length = 0, px.key.push(...fx), px.key.length > 0 && function(xx, px) {
        for (let gx = 0; gx < Ux.k; gx++) Px.i.GetCurrentGradient(gx / Ux.k, xx, ((xx, px, gx) => {
          Zx.Color3.LerpToRef(xx.color, px.color, gx, sx)
        })), px[4 * gx] = 255 * sx.r, px[4 * gx + 1] = 255 * sx.g, px[4 * gx + 2] = 255 * sx.b, px[4 * gx + 3] = 255
      }(xx.getRampGradients(), px.texels), !0)
    }

    function kx(xx, px) {
      px.length = 0;
      const gx = xx.useRampGradients ? xx.getRampGradients() : null;
      if (null !== gx && void 0 !== gx && gx.length) {
        px.push(gx.length);
        for (const xx of gx) px.push(xx.gradient, xx.color.r, xx.color.g, xx.color.b)
      }
    }
    const sx = new Zx.Color3;

    function ax(xx, px, gx, Zx) {
      return px ? px.length > Ux.c ? (Zx(`particleStops:${gx}`, `GPU particles use the first 2 and last ${Ux.c-2} of more than ${Ux.c} ${gx} gradient stops (${xx.name})`), Ux.c) : px.length : 0
    }

    function wx(xx, px) {
      return px < 2 || xx.length <= Ux.c ? px : xx.length - Ux.c + px
    }
    const Nx = new Float32Array(Ux.n),
      lx = new Uint32Array(Nx.buffer);

    function Ix(xx, px, gx) {
      return bx(xx, Nx, lx, gx), px && cx(lx, px) ? null : lx.slice()
    }

    function cx(xx, px) {
      if (xx.length !== px.length) return !1;
      for (let gx = 0; gx < xx.length; gx++)
        if (xx[gx] !== px[gx]) return !1;
      return !0
    }

    function vx(xx, px, gx) {
      var Zx;
      xx[px] = gx.gradient, xx[px + 1] = gx.factor1, xx[px + 2] = null !== (Zx = gx.factor2) && void 0 !== Zx ? Zx : gx.factor1
    }
  },
  45235: (xx, px, gx) => {
    function Zx(xx, px, gx) {
      const Zx = px * px * 4,
        Px = xx[0].layers,
        Ux = Px * (xx.length - 1) + xx[xx.length - 1].layers,
        bx = new Uint8Array(Ux * Zx);
      xx.forEach(((px, gx) => {
        const Ux = gx + 1 < xx.length ? Math.min(px.layers, Px) : px.layers;
        bx.set(new Uint8Array(px.pixels.buffer, px.pixels.byteOffset, Ux * Zx), gx * Px * Zx)
      }));
      const Fx = Math.max(1, Math.min(Ux, gx || Ux));
      if (Fx === Ux) return [{
        pixels: bx,
        layers: Ux
      }];
      const fx = [];
      for (let zx = 0; zx < Ux; zx += Fx) {
        const xx = Math.min(Ux, zx + Fx);
        fx.push({
          pixels: bx.slice(zx * Zx, xx * Zx),
          layers: xx - zx
        })
      }
      return fx
    }
    gx.d(px, {
      e: () => Zx,
      f: () => Ux
    });
    const Px = new WeakMap;

    function Ux(xx, px, gx) {
      var Zx, Ux;
      const bx = null !== (Zx = Px.get(xx)) && void 0 !== Zx ? Zx : new Map;
      Px.set(xx, bx);
      const Fx = null !== (Ux = bx.get(px[0])) && void 0 !== Ux ? Ux : [];
      bx.set(px[0], Fx);
      const fx = Fx.find((xx => xx.urls.length === px.length && xx.urls.every(((xx, gx) => xx === px[gx]))));
      if (fx) return fx.built;
      const zx = {
        urls: [...px],
        built: gx()
      };
      return Fx.push(zx), zx.built.catch((() => {
        Fx.splice(Fx.indexOf(zx), 1)
      })), zx.built
    }
  },
  42454: (xx, px, gx) => {
    gx.d(px, {
      c: () => Ux,
      d: () => Px,
      g: () => fx,
      j: () => sx
    });
    var Zx = gx(40775);
    const Px = 0,
      Ux = 3,
      bx = 4,
      Fx = new Map([
        [Px, Zx.b.ALPHA_ONEONE],
        [1, Zx.b.ALPHA_COMBINE],
        [2, Zx.b.ALPHA_ADD],
        [Ux, Zx.b.ALPHA_MULTIPLY],
        [-1, Zx.b.ALPHA_SUBTRACT]
      ]);

    function fx(xx) {
      var px;
      return null !== (px = Fx.get(xx)) && void 0 !== px ? px : xx
    }
    const zx = [Ux, 2],
      kx = new Map;

    function sx(xx) {
      if (xx === bx) return zx;
      let px = kx.get(xx);
      return px || (px = [xx], kx.set(xx, px)), px
    }
  },
  57027: (xx, px, gx) => {
    function Zx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const px = new Set;
      return (gx, Zx) => {
        px.has(gx) || (px.add(gx), console.warn(xx + Zx))
      }
    }
    gx.d(px, {
      b: () => Zx
    })
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);